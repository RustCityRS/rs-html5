import { resolve } from 'node:path';
import { applyEdits, identifier, K, ts, walk } from './compiler.mjs';
import { prototypeHelpers } from './prototype.mjs';

// Some runtime hooks also initialize pooled instances. Preserve those
// hooks, but create the prototype directly, without a dummy constructor.
function runtimeHooks(file, edits) {
    const js = ts.transpileModule(file.text, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    const helpers = prototypeHelpers(js);
    if (!helpers) return;
    walk(file, (expr) => {
        if (!ts.isBinaryExpression(expr) || expr.operatorToken.kind !== K.EqualsToken) return;
        const { left, right } = expr;
        if (!ts.isPropertyAccessExpression(left) || !ts.isFunctionExpression(right)) return;
        if (left.name.text === helpers.inherit && right.body.statements.length === 4) {
            edits.push([
                right.getStart(),
                right.end,
                `(parent, child) => {
                const prototype = Object.create(parent.prototype);
                Object.assign(child, { prototype });
                Object.assign(prototype, { ${helpers.constructorKey}: child });
            }`
            ]);
        }
        if (left.name.text === helpers.initialize && right.body.statements.length === 1) {
            edits.push([
                right.getStart(),
                right.end,
                `<T, Args extends unknown[]>(owner: T, base: (this: T, ...args: Args) => void, ...args: unknown[]) => {
                Reflect.apply(base, owner, args as Args);
            }`
            ]);
        }
    });
}

// A few constructors install shared defaults between two methods. These
// belong to the prototype, and remain enumerable in the original key order.
function sharedDefaults(file, edits) {
    walk(file, (statement) => {
        if (!ts.isExpressionStatement(statement) || !ts.isBinaryExpression(statement.expression)) return;
        const { left, right, operatorToken } = statement.expression;
        if (operatorToken.kind !== K.EqualsToken || !ts.isIdentifier(right) || !ts.isPropertyAccessExpression(left)) return;
        const target = left.expression;
        if (!ts.isPropertyAccessExpression(target) || target.name.text !== 'prototype' || !ts.isIdentifier(target.expression)) return;
        if (!/(?:Initializer|Impl)$/.test(target.expression.text) || left.name.text === '__proto__') return;
        edits.push([statement.getStart(), statement.end, `Object.assign(${target.getText()}, { ${left.name.text}: ${right.text} });`]);
    });
}

export function modernizePrototypes(sources) {
    for (const [path, source] of sources) {
        if (!source.includes('.prototype')) continue;
        const runtime = source.includes('Array.prototype.slice.call') && /\.prototype\s*=\s*new\b/.test(source);
        if (!runtime && !/(?:Initializer|Impl)\.prototype\./.test(source)) continue;
        const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true);
        const edits = [];
        if (runtime) runtimeHooks(file, edits);
        sharedDefaults(file, edits);
        if (edits.length) sources.set(path, applyEdits(source, edits));
    }
}

function exportedValue(statement) {
    if (!ts.isVariableStatement(statement) || !statement.modifiers?.some((m) => m.kind === K.ExportKeyword)) return;
    const list = statement.declarationList;
    const [decl, extra] = list.declarations;
    if (!extra && list.flags & ts.NodeFlags.Const && ts.isIdentifier(decl.name) && decl.initializer) return decl;
}

// An ES module already has a private lexical scope. Move the original
// initialization statements there, with the public binding at the point
// where the original wrapper returned. This also handles shared pools and
// lookup tables with side effects, without moving those effects into a class.
function moduleBody(file, stmt, item) {
    const call = ts.skipParentheses(item.initializer);
    if (!ts.isCallExpression(call) || call.arguments.length || call.questionDotToken) return;
    const fn = ts.skipParentheses(call.expression);
    if (!ts.isFunctionExpression(fn) || fn.modifiers || fn.asteriskToken || fn.typeParameters || fn.name) return;
    if (fn.type && fn.type.kind !== K.VoidKeyword) return;
    const end = fn.body.statements.at(-1);
    if (!end || ts.isPrologueDirective(fn.body.statements[0])) return;
    const result = ts.isReturnStatement(end) && end.expression;
    if (result && fn.type) return;
    const names = new Set([item.name.text]);
    for (const statement of file.statements) {
        if (statement === stmt) continue;
        if (statement.name) names.add(statement.name.text);
        if (ts.isVariableStatement(statement)) {
            for (const d of statement.declarationList.declarations) names.add(d.name.getText());
        }
        if (ts.isImportDeclaration(statement)) {
            const clause = statement.importClause;
            if (clause?.name) names.add(clause.name.text);
            const imports = clause?.namedBindings;
            if (imports && ts.isNamedImports(imports)) for (const spec of imports.elements) names.add(spec.name.text);
        }
    }
    // A parameter omitted at invocation is a real local, often the old
    // compiler's private spelling for undefined.
    const parameters = [];
    for (const p of fn.parameters) {
        if (!ts.isIdentifier(p.name) || p.initializer || p.dotDotDotToken || names.has(p.name.text)) return;
        if (p.name.text === 'this') return;
        if (new RegExp('\\b' + p.name.text.replaceAll('$', '\\$') + '\\b').test(fn.body.getText())) {
            parameters.push('let ' + p.name.text + ': ' + (p.type?.getText() ?? 'unknown') + ' = undefined;');
        }
    }
    let safe = true;
    function check(n) {
        if (!safe) return;
        if (ts.isFunctionLike(n) && !ts.isArrowFunction(n)) return;
        if (ts.isClassLike(n)) return;
        if (
            (ts.isReturnStatement(n) && n !== end) ||
            n.kind === K.ThisKeyword ||
            ts.isMetaProperty(n) ||
            (identifier(n) && ['arguments', 'eval'].includes(n.text))
        ) {
            safe = false;
            return;
        }
        if (!ts.isArrowFunction(n)) ts.forEachChild(n, check);
        else
            walk(n, (inner) => {
                if (inner.kind === K.ThisKeyword || (identifier(inner) && inner.text === 'arguments')) safe = false;
            });
    }
    for (const s of fn.body.statements) {
        if (s.name && names.has(s.name.text)) return;
        if (ts.isVariableStatement(s) && s.declarationList.declarations.some((d) => names.has(d.name.getText()))) return;
        check(s);
    }
    if (!safe) return;
    const prefix = file.text.slice(stmt.getStart(), item.initializer.getStart());
    // Side-effect modules register hooks or start a worker. Their old global
    // value was undefined, even if the last initializer returned a value.
    const tail = result || ts.isReturnStatement(end) ? end.getStart() : fn.body.end - 1;
    const body = file.text.slice(fn.body.getStart() + 1, tail);
    const value = result ? result.getText() : 'undefined';
    return parameters.join('\n') + '\n' + body + '\n' + prefix + value + ';';
}

export function liftModules(sources) {
    for (const [name, text] of sources) {
        if (!text.includes('function') || !text.includes('export const')) continue;
        const file = ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true);
        const edits = [];
        for (const statement of file.statements) {
            const item = exportedValue(statement);
            if (!item) continue;
            const replacement = moduleBody(file, statement, item);
            if (replacement) edits.push([statement.getStart(), statement.end, replacement]);
        }
        if (edits.length) sources.set(name, applyEdits(text, edits));
    }
}

// Let the TypeScript binder distinguish real uses from unrelated locals,
// property names and type references. Each worker has its own binding graph.
function bind(sources) {
    const options = { target: ts.ScriptTarget.ESNext, noLib: true, types: [], noResolve: true };
    const host = ts.createCompilerHost(options, true);
    const files = new Map([...sources].map(([path, text]) => [resolve(path), text]));
    host.readFile = (path) => files.get(resolve(path));
    return ts.createProgram([...sources.keys()], options, host);
}

function forwarded(file, value) {
    const fn = value.initializer;
    if (!ts.isFunctionExpression(fn) || fn.typeParameters || fn.asteriskToken || fn.modifiers || fn.body.statements.length !== 1) return;
    const [result] = fn.body.statements;
    if (!ts.isReturnStatement(result) || !result.expression || !ts.isNewExpression(result.expression)) return;
    const { expression: target, arguments: args } = result.expression;
    if (!args || !ts.isIdentifier(target) || args.length !== fn.parameters.length) return;
    if (
        !args.every((arg, i) => {
            const p = fn.parameters[i];
            return ts.isIdentifier(arg) && arg.text === p.name.getText() && !p.initializer && !p.dotDotDotToken;
        })
    )
        return;
    const cls = file.statements.find((s) => ts.isClassDeclaration(s) && s.name?.text === target.text);
    if (!cls || !file.statements.some((s) => ts.isInterfaceDeclaration(s) && s.name.text === value.name.text)) return;
    const ctor = cls.members.find(ts.isConstructorDeclaration);
    if (!ctor || /\barguments\b/.test(ctor.getText())) return;
    return { cls, signature: fn.parameters.map((p) => p.getText()).join(', ') };
}

// Publish the class itself when initialization finishes at its declaration.
// Subclasses with a separately inferred API, and classes registered with a
// pool after declaration, keep their structural public type and private name.
function publish(file, value, { cls, signature }) {
    const output = value.parent.parent;
    const name = value.name.text;
    const local = cls.name.text;
    const api = file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === name);
    const merge = file.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === local);
    const later = file.statements.slice(file.statements.indexOf(cls) + 1);
    if (!merge || api.heritageClauses || cls.heritageClauses || later[0] !== output) {
        return [[value.initializer.getStart(), value.initializer.end, local + ' as new (' + signature + ') => ' + name]];
    }
    const edits = [
        [merge.getStart(), merge.end, ''],
        [cls.getStart(), cls.getStart(), 'export '],
        [output.getStart(), output.end, '']
    ];
    const methods = new Set(cls.members.filter(ts.isMethodDeclaration).map((m) => m.name.getText()));
    // A public class already supplies its own receiver. Keeping the legacy
    // function's explicit this parameter would require the intersection of
    // both receivers when the same method is called on a union of classes.
    for (const method of cls.members) {
        if (!ts.isMethodDeclaration(method)) continue;
        const [receiver, next] = method.parameters;
        if (receiver?.name.getText() === 'this' && receiver.type?.getText() === name && !method.body?.getText().includes('this as ')) {
            edits.push([receiver.getStart(), next ? next.getStart() : receiver.end, '']);
        }
    }
    const fields = api.members.filter((m) => !ts.isMethodSignature(m) || !methods.has(m.name.getText()));
    if (fields.length) {
        for (const m of api.members) if (!fields.includes(m)) edits.push([m.getStart(), m.end, '']);
    } else edits.push([api.getStart(), api.end, '']);
    walk(cls, (n) => {
        if (ts.isIdentifier(n) && n.text === local && (n === cls.name || identifier(n))) {
            edits.push([n.getStart(), n.end, name]);
        }
    });
    const constructors = cls.members.filter(ts.isConstructorDeclaration);
    const [first] = constructors;
    if (constructors.length === 1 && signature !== first.parameters.map((p) => p.getText()).join(', ')) {
        edits.push([first.getStart(), first.getStart(), 'constructor(' + signature + ');\n']);
    }
    return edits;
}

function newCall(id) {
    let n = id;
    const edits = [];
    while (ts.isParenthesizedExpression(n.parent) || ts.isAsExpression(n.parent)) {
        n = n.parent;
        if (!ts.isAsExpression(n)) continue;
        let converted = false;
        for (let t of ts.isIntersectionTypeNode(n.type) ? n.type.types : [n.type]) {
            while (ts.isParenthesizedTypeNode(t)) t = t.type;
            if (!ts.isFunctionTypeNode(t)) continue;
            edits.push([t.getStart(), t.getStart(), 'new ']);
            converted = true;
        }
        if (!converted) return;
    }
    const call = n.parent;
    if (!ts.isCallExpression(call) || call.expression !== n || call.questionDotToken) return;
    edits.push([call.getStart(), call.getStart(), 'new ']);
    return edits;
}

function arrowFactory(fn) {
    if (!ts.isFunctionExpression(fn) || fn.name || fn.modifiers || fn.asteriskToken || fn.typeParameters) return;
    function dynamic(n) {
        if (ts.isFunctionLike(n) && !ts.isArrowFunction(n)) return false;
        if (n.kind === K.ThisKeyword || ts.isMetaProperty(n) || (identifier(n) && ['this', 'arguments', 'eval'].includes(n.text)))
            return true;
        return ts.forEachChild(n, dynamic);
    }
    if (ts.forEachChild(fn, dynamic)) return;
    const close = fn.type ?? fn.getChildren().find((s) => s.kind === K.CloseParenToken);
    if (close)
        return [
            [fn.getStart(), fn.getFirstToken().end, ''],
            [close.end, close.end, ' =>']
        ];
}

export function promoteConstructors(sources) {
    const program = bind(sources);
    const checker = program.getTypeChecker();
    const factories = new Map();
    const changes = new Map();
    for (const file of program.getSourceFiles()) {
        changes.set(file, []);
        for (const stmt of file.statements) {
            const value = exportedValue(stmt);
            if (!value) continue;
            const target = forwarded(file, value);
            // Skip aliases with private uses: those may still be constructed.
            const arrow = !target && arrowFactory(value.initializer);
            if (target || arrow) factories.set(value.name.text, { target, arrow, file, value, uses: [] });
        }
    }
    for (const file of program.getSourceFiles()) {
        const locals = new Map();
        for (const statement of file.statements) {
            const item = exportedValue(statement);
            if (item && factories.has(item.name.text)) locals.set(checker.getSymbolAtLocation(item.name), factories.get(item.name.text));
            if (!ts.isImportDeclaration(statement)) continue;
            const bindings = statement.importClause?.namedBindings;
            if (!bindings || !ts.isNamedImports(bindings)) continue;
            for (const spec of bindings.elements) {
                const candidate = factories.get((spec.propertyName ?? spec.name).text);
                if (candidate) locals.set(checker.getSymbolAtLocation(spec.name), candidate);
            }
        }
        if (!locals.size) continue;
        function visit(node) {
            if (ts.isImportDeclaration(node)) return;
            if (ts.isIdentifier(node) && identifier(node)) {
                const symbol = ts.isShorthandPropertyAssignment(node.parent)
                    ? checker.getShorthandAssignmentValueSymbol(node.parent)
                    : checker.getSymbolAtLocation(node);
                const item = locals.get(symbol);
                if (!item || item.skip) return;
                if (ts.isTypeQueryNode(node.parent)) {
                    if (!ts.isIntersectionTypeNode(node.parent.parent)) item.skip = true;
                    return;
                }
                if (ts.isPartOfTypeNode(node)) return;
                const edits = newCall(node);
                if (!edits || file === item.file) item.skip = true;
                else item.uses.push({ file, edits });
            }
            ts.forEachChild(node, visit);
        }
        visit(file);
    }
    for (const { file, target, arrow, value, uses, skip } of factories.values()) {
        if (skip || !uses.length) continue;
        if (arrow) {
            changes.get(file).push(...arrow);
            continue;
        }
        changes.get(file).push(...publish(file, value, target));
        for (const use of uses) changes.get(use.file).push(...use.edits);
    }
    for (const [file, edits] of changes) if (edits.length) sources.set(file.fileName, applyEdits(file.text, edits));
}
