import { ts, K, applyEdits, identifier, walk } from './compiler.mjs';
import { prototypeHelpers } from './prototype.mjs';
import { streamClasses } from './streams.mjs';

const parse = (path, source) => ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
const params = (fn) =>
    fn.parameters
        .filter((p) => p.name.getText() !== 'this')
        .map((p) => p.getText())
        .join(', ');

function core(expr) {
    while (ts.isParenthesizedExpression(expr) || ts.isAsExpression(expr)) expr = expr.expression;
    return expr;
}

function constructors(tree) {
    const types = new Map(tree.statements.filter(ts.isInterfaceDeclaration).map((t) => [t.name.text, t]));
    const items = [];
    walk(tree, (node) => {
        if (!ts.isVariableStatement(node) || !ts.isBlock(node.parent)) return;
        const [decl, extra] = node.declarationList.declarations;
        if (extra || !ts.isIdentifier(decl.name) || !decl.initializer || !ts.isAsExpression(decl.initializer)) return;
        const fn = decl.initializer.expression;
        if (!ts.isFunctionExpression(fn) || fn.parameters[0]?.name.getText() !== 'this') return;
        const name = fn.parameters[0].type?.getText();
        const signature = types.get(name + 'Constructor');
        if (!signature || !types.has(name) || !decl.initializer.type.getText().endsWith(signature.name.text)) return;
        items.push({ node, fn, decl, name, signature, shape: types.get(name) });
    });
    return items;
}

function helper(call, key) {
    if (!key || !ts.isCallExpression(call)) return false;
    const target = core(call.expression);
    return ts.isPropertyAccessExpression(target) && target.name.text === key && target.expression.getText().includes('RuntimeHelpers');
}

function method(statement, local) {
    if (!ts.isExpressionStatement(statement)) return;
    const expr = statement.expression;
    if (!ts.isBinaryExpression(expr) || expr.operatorToken.kind !== K.EqualsToken) return;
    const left = core(expr.left);
    if (!ts.isPropertyAccessExpression(left) || left.expression.getText() !== local + '.prototype') return;
    const fn = core(expr.right);
    if (!ts.isFunctionExpression(fn) || fn.name || fn.asteriskToken || fn.modifiers) return;
    return { statement, key: left.name.text, fn };
}

// Keep prototype extensions at the original installation site. Object.assign
// uses ordinary writes, retaining both existing descriptors and new enumerable
// keys. In particular the native ArrayBuffer.slice guard stays outside.
function installMethod(target, key, args, fn) {
    const result = fn.type ? ': ' + fn.type.getText() : '';
    return `Object.assign(${target}, { ${key}(${args})${result} ${fn.body.getText()} });`;
}

function polyfills(tree) {
    const changes = [];
    walk(tree, (stmt) => {
        if (!ts.isExpressionStatement(stmt) || !ts.isBinaryExpression(stmt.expression)) return;
        const { left, operatorToken, right } = stmt.expression;
        if (operatorToken.kind !== K.EqualsToken || !ts.isPropertyAccessExpression(left) || !ts.isFunctionExpression(right)) return;
        const target = core(left.expression).getText();
        const args = right.parameters.map((p) => p.name.getText());
        let params;
        if (target === 'String.prototype' && args.length === 1) params = 'this: string, ' + args[0] + ': string';
        else if (target === 'ArrayBuffer.prototype' && left.name.text === 'slice' && args.length === 2)
            params = 'this: ArrayBuffer, ' + args[0] + '?: number, ' + args[1] + '?: number';
        else return;
        changes.push([stmt.getStart(), stmt.end, installMethod(target, left.name.text, params, right)]);
    });
    return applyEdits(tree.text, changes);
}

function collect(item, helpers) {
    const local = item.decl.name.text;
    const block = item.node.parent;
    const methods = new Map();
    const assignments = [];
    const statements = block.statements;
    let link;
    let last;
    let observed = false;
    for (const stmt of statements.slice(statements.indexOf(item.node) + 1)) {
        if (
            ts.isExpressionStatement(stmt) &&
            helper(stmt.expression, helpers?.inherit) &&
            stmt.expression.arguments[1]?.getText() === local
        ) {
            if (last || link) return;
            link = stmt;
            continue;
        }
        // Some installers group a series of assignments inside a plain block.
        const group = ts.isBlock(stmt) ? stmt.statements : [stmt];
        const entries = group.map((s) => method(s, local));
        if (!entries.length || entries.some((m) => !m)) {
            // Declarations of callbacks may be interspersed with methods.
            // A read of the constructor itself must still see precisely the
            // methods installed at that point (including prototype aliases).
            function check(n) {
                if (ts.isFunctionLike(n)) return;
                if (ts.isIdentifier(n) && identifier(n) && n.text === local) observed = true;
                ts.forEachChild(n, check);
            }
            if (!ts.isForInStatement(stmt) && (last || !link)) check(stmt);
            continue;
        }
        if (observed) break;
        assignments.push(stmt);
        for (const m of entries) {
            if (['constructor', '__proto__'].includes(m.key)) return;
            methods.set(m.key, m);
        }
        last = stmt;
    }
    if (!last || (item.shape.heritageClauses && !link)) return;
    const base = link?.expression.arguments[0].getText();
    const direct = statements.at(-1);
    const exported = ts.isReturnStatement(direct) && direct.expression?.getText() === local;
    const mixins = statements.some((s) => ts.isForInStatement(s) && s.getText().includes(local + '.prototype'));
    return { ...item, local, methods, assignments, last, link, base, exported, mixins };
}

function eligibleSuper(item, helpers) {
    const { fn, base, shape } = item;
    if (!base || shape.heritageClauses?.[0].types[0].getText() !== base) return;
    const calls = fn.body.statements.filter((s) => ts.isExpressionStatement(s) && helper(s.expression, helpers.initialize));
    if (calls.length !== 1) return;
    const call = calls[0].expression;
    const [self, parent] = call.arguments;
    if (self?.kind !== K.ThisKeyword || parent?.getText() !== base || !ts.isPropertyAccessExpression(call.expression)) return;
    let safe = true;
    walk(fn, (node) => {
        if (node.getStart() < call.end && node !== self && (node.kind === K.ThisKeyword || ts.isReturnStatement(node))) safe = false;
    });
    if (safe) return call;
}

// Resolve all references before extracting bodies. Factory callbacks, pool
// resets, instanceof and typed references must point at the same constructor.
function rename(item, replacement, callable) {
    const changes = [];
    let safe = true;
    walk(item.node.parent, (n) => {
        if (ts.isIdentifier(n) && n.text === 'eval' && identifier(n)) safe = false;
        if (!ts.isIdentifier(n) || n.text !== item.local) return;
        if (n !== item.decl.name && !identifier(n)) {
            if (
                ts.isVariableDeclaration(n.parent) ||
                (ts.isParameter(n.parent) && ts.isFunctionLike(n.parent.parent) && n.parent.parent.body) ||
                ts.isFunctionDeclaration(n.parent)
            )
                safe = false;
            return;
        }
        if (ts.isShorthandPropertyAssignment(n.parent)) safe = false;
        if (ts.isCallExpression(n.parent) && n.parent.expression === n && !callable) safe = false;
        const test = ts.isBinaryExpression(n.parent) && n.parent.operatorToken.kind === K.InstanceOfKeyword && n.parent.right === n;
        const display = test && !callable ? '(' + replacement + ' as ' + item.signature.name.text + ')' : replacement;
        changes.push([n.getStart(), n.end, display]);
    });
    if (safe) return changes;
}

function implementation(body, name, init) {
    const start = body.getStart();
    const edits = [];
    if (init) {
        const args = init.arguments
            .slice(2)
            .map((a) => a.getText())
            .join(', ');
        edits.push([init.getStart() - start, init.end - start, 'super(' + args + ')']);
    }
    // The class receiver is polymorphic. Keep that type when the emitter
    // augments an inferred instance with extra properties at a use site.
    walk(body, (node) => {
        if (!ts.isAsExpression(node) || node.expression.kind !== K.ThisKeyword || !ts.isIntersectionTypeNode(node.type)) return;
        const [type] = node.type.types;
        if (type.getText() === name) edits.push([type.getStart() - start, type.end - start, 'this']);
    });
    return applyEdits(body.getText(), edits);
}

// A second base supplies only missing members. Keep its inherited enumerable
// keys and let the class's own methods override them in their original order.
function mixinSource(loop, local) {
    if (!loop || !ts.isForInStatement(loop) || !ts.isVariableDeclarationList(loop.initializer)) return;
    const [key] = loop.initializer.declarations;
    const source = loop.expression;
    if (!ts.isIdentifier(key.name) || !ts.isPropertyAccessExpression(source) || source.name.text !== 'prototype') return;
    if (!ts.isIdentifier(source.expression) || ['mixin', 'target', 'key'].includes(source.expression.text)) return;
    if (!ts.isBlock(loop.statement) || loop.statement.statements.length !== 1) return;
    const branch = loop.statement.statements[0];
    if (!ts.isIfStatement(branch) || branch.elseStatement || !ts.isBlock(branch.thenStatement)) return;
    const [write, extra] = branch.thenStatement.statements;
    if (!write || extra || !ts.isExpressionStatement(write)) return;
    const guard = branch.expression;
    const op = write.expression;
    if (!ts.isBinaryExpression(guard) || guard.operatorToken.kind !== K.EqualsEqualsEqualsToken || guard.right.getText() !== 'undefined')
        return;
    if (!ts.isBinaryExpression(op) || op.operatorToken.kind !== K.EqualsToken || guard.left.getText() !== op.left.getText()) return;
    const indexed = (expr, owner) =>
        ts.isElementAccessExpression(expr) &&
        core(expr.expression).getText() === owner &&
        expr.argumentExpression.getText() === key.name.text;
    if (!indexed(op.left, local + '.prototype') || !indexed(op.right, source.getText())) return;
    let shared = false;
    walk(loop.parent, (n) => {
        if (ts.isIdentifier(n) && n.text === key.name.text && (n.pos < loop.pos || n.end > loop.end)) shared = true;
    });
    if (!shared) return source.getText();
}

function recover(tree, helpers, bases, inherited) {
    const edits = [];
    const plans = new Map();
    for (const info of constructors(tree)) {
        const item = collect(info, helpers);
        if (!item) continue;
        const callable = (item.exported && bases.has(item.name)) || item.mixins || item.shape.getText().includes(item.signature.name.text);
        const name = item.name + (callable ? 'Initializer' : 'Impl');
        if (tree.text.includes(name)) continue;
        const changes = rename(item, name, callable);
        if (!changes) continue;
        plans.set(name, callable);
        edits.push(...changes);
    }
    if (!plans.size) return;
    const source = applyEdits(tree.text, edits);
    edits.length = 0;
    for (const info of constructors(parse(tree.fileName, source))) {
        if (!plans.has(info.decl.name.text)) continue;
        const item = collect(info, helpers);
        const { node, local, fn, methods, signature, name, base, link } = item;
        const callable = plans.get(local);
        const init = !callable && eligibleSuper(item, helpers);
        const lines = [];
        if (callable) {
            // The original initialization function is also applied to existing
            // receivers. Give that function the methods of a real class.
            lines.push('class ' + name + 'Methods {');
        } else {
            lines.push('interface ' + local + ' extends ' + name + ' {}', 'class ' + local + (init ? ' extends ' + base : '') + ' {');
            const api = signature.members.find(ts.isConstructSignatureDeclaration);
            if (api && params(api) !== params(fn)) lines.push('constructor(' + params(api) + ');');
            lines.push('constructor(' + params(fn) + ') ' + implementation(fn.body, name, init));
            if (source.split(signature.name.text).length === 3) edits.push([signature.getStart(), signature.end, '']);
            if (link) edits.push([link.getStart(), link.end, '']);
        }
        for (const statement of item.assignments) edits.push([statement.getStart(), statement.end, '']);
        // EntityIcon installs data properties between methods. Moving its
        // final method into the class would put it before those keys.
        const scope = node.parent.statements;
        for (const statement of scope.slice(scope.indexOf(item.last) + 1)) {
            const late = method(statement, local);
            if (!late) continue;
            const args = late.fn.parameters.map((p) => p.getText()).join(', ');
            edits.push([statement.getStart(), statement.end, installMethod(local + '.prototype', late.key, args, late.fn)]);
        }
        for (const { key, fn: method, statement } of methods.values()) {
            const member = item.shape.members.find((m) => ts.isMethodSignature(m) && m.name.text === key);
            const asserted = member && !ts.isPropertyAccessExpression(statement.expression.left);
            const type = asserted ? method.type : (member?.type ?? method.type);
            const result = type ? ': ' + type.getText() : '';
            const override = init && inherited(base, key) ? 'override ' : '';
            if (asserted) lines.push(override + member.getText());
            // Preserve the inferred receiver. A method may rebind a local
            // initialized from this to another instance of the API type.
            const args = method.parameters.map((p) => p.getText()).join(', ');
            lines.push(override + key + '(' + args + ')' + result + ' ' + method.body.getText());
        }
        lines.push('static {');
        if (callable) {
            const loop = scope[scope.indexOf(item.assignments[0]) - 1];
            const mixin = mixinSource(loop, local);
            if (mixin) {
                edits.push([loop.getStart(), loop.end, '']);
                lines.push(`const target = ${local}.prototype as Record<string, unknown>;
                    const mixin = ${mixin} as Record<string, unknown>;
                    for (const key in mixin) {
                        if (target[key] === undefined) target[key] = mixin[key];
                    }`);
            }
            lines.push(`for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
                if (key !== 'constructor') Object.defineProperty(${mixin ? 'target' : local + '.prototype'}, key, { ...descriptor, enumerable: true });
            }`);
        } else if (link) {
            if (!init) lines.push('Object.setPrototypeOf(this.prototype, ' + base + '.prototype);');
            lines.push(`Reflect.deleteProperty(this.prototype, 'constructor');
                const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
                for (const [key] of methods) Reflect.deleteProperty(this.prototype,key);
                Object.defineProperty(this.prototype, '${helpers.constructorKey}', {value:this,enumerable:true,configurable:true,writable:true});
                for (const [key, descriptor] of methods) Object.defineProperty(this.prototype,key,{...descriptor,enumerable:true});`);
        } else {
            lines.push(`for (const key of Object.getOwnPropertyNames(this.prototype)) {
                if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
            }`);
        }
        lines.push('}', '}');
        const pos = callable ? item.assignments[0].getStart() : node.getStart();
        edits.push([pos, callable ? pos : node.end, lines.join('\n')]);
    }
    return applyEdits(source, edits);
}

export function convertConstructors(sources) {
    const trees = [];
    const shapes = new Map();
    const bases = new Set();
    let helpers;
    for (const [path, source] of sources) {
        if (source.includes('interface ZlibFlateState')) {
            const code = streamClasses(parse(path, source));
            if (code) sources.set(path, code);
            continue;
        }
        if (!helpers && source.includes('Array.prototype.slice.call') && /\.prototype\s*=\s*new\b/.test(source)) {
            const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
            helpers = prototypeHelpers(js);
        }
        if (source.includes('String.prototype as String') || source.includes('ArrayBuffer.prototype.slice =')) {
            sources.set(path, polyfills(parse(path, source)));
        }
        if (!source.includes('Constructor {') || !source.includes('.prototype.')) continue;
        const tree = parse(path, source);
        trees.push(tree);
        for (const s of tree.statements) if (ts.isInterfaceDeclaration(s)) shapes.set(s.name.text, s);
    }
    for (const tree of trees) {
        walk(tree, (node) => {
            if (helper(node, helpers?.initialize)) bases.add(node.arguments[1]?.getText());
            if (ts.isPropertyAccessExpression(node) && ['apply', 'call'].includes(node.name.text)) bases.add(node.expression.getText());
        });
    }
    function inherited(name, key) {
        const shape = shapes.get(name);
        if (!shape) return false;
        if (shape.members.some((m) => m.name?.text === key)) return true;
        const parent = shape.heritageClauses?.[0]?.types[0];
        return parent && inherited(parent.expression.getText() === 'Omit' ? parent.typeArguments[0].getText() : parent.getText(), key);
    }
    for (const tree of trees) {
        const code = recover(tree, helpers, bases, inherited);
        if (code) sources.set(tree.fileName, code);
    }
}
