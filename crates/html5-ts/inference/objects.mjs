import { applyEdits, identifier, K, ts, walk } from './compiler.mjs';

function variable(statement) {
    if (!ts.isVariableStatement(statement)) return;
    const [decl, extra] = statement.declarationList.declarations;
    if (!extra && ts.isIdentifier(decl.name)) return decl;
}

function table(body) {
    const last = body.statements.at(-1);
    if (!last || !ts.isReturnStatement(last) || !last.expression || !ts.isIdentifier(last.expression)) return;
    const name = last.expression.text;
    for (const [index, statement] of body.statements.entries()) {
        const decl = variable(statement);
        if (decl?.name.text !== name || !decl.initializer || !ts.isAsExpression(decl.initializer)) continue;
        const value = decl.initializer.expression;
        const empty = ts.isObjectLiteralExpression(value) && !value.properties.length;
        // Some factories extend an existing object. Its identity, prototype,
        // and any properties supplied by the base factory must survive.
        if (!empty && !(ts.isCallExpression(value) && ts.isIdentifier(value.expression))) return;
        return { name, index, empty, type: decl.initializer.type };
    }
}

function references(node, name) {
    let found = false;
    walk(node, (id) => {
        if (identifier(id) && (id.text === name || id.text === 'eval')) found = true;
    });
    return found;
}

function member(statement, name, constructors, constants, uses) {
    if (!ts.isExpressionStatement(statement) || !ts.isBinaryExpression(statement.expression)) return;
    const { left, operatorToken } = statement.expression;
    let { right } = statement.expression;
    if (
        operatorToken.kind !== K.EqualsToken ||
        !ts.isPropertyAccessExpression(left) ||
        !ts.isIdentifier(left.expression) ||
        left.expression.text !== name
    )
        return;
    const key = left.name.text;
    if (key === '__proto__' || key === 'constructor' || constructors.has(key)) return;
    // Inline a private function only when the assignment is its sole use.
    // A shared callback must remain the same function at every registration.
    let alias;
    if (ts.isIdentifier(right) && constants.has(right.text) && uses.get(right.text) === 1) {
        const definition = constants.get(right.text);
        const decl = variable(definition);
        if (!decl.type && decl.initializer && ts.isFunctionExpression(decl.initializer)) {
            alias = definition;
            right = decl.initializer;
        }
    }
    let text;
    if (ts.isFunctionExpression(right)) {
        if (right.name || right.asteriskToken || right.modifiers) return;
        // Method syntax keeps the dynamic receiver, arguments and a distinct
        // function for each instance. Keep the original parameter/return types.
        text = key + right.getSourceFile().text.slice(right.getFirstToken().end, right.end);
    } else if (ts.isIdentifier(right) && constants.has(right.text)) {
        text = key === right.text ? key : key + ': ' + right.text;
    } else if (
        ts.isNumericLiteral(right) ||
        ts.isStringLiteral(right) ||
        [K.TrueKeyword, K.FalseKeyword, K.NullKeyword].includes(right.kind)
    ) {
        text = key + ': ' + right.getText();
    } else {
        return;
    }
    return { statement, key, text, right, alias };
}

function complete(type, keys) {
    if (!ts.isTypeReferenceNode(type)) return false;
    const api = type.getSourceFile().statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === type.typeName.getText());
    return api && !api.heritageClauses && api.members.length === keys.size && api.members.every((m) => keys.has(m.name?.text));
}

// The packet record templates store one private slot per option. Recover
// these fields independently of the public getters, which remain detachable.
// In particular, replacement must copy values in the original order rather
// than retaining the caller's mutable options object.
function recordFields(tree) {
    const edits = [];
    walk(tree, (fn) => {
        if (!ts.isFunctionExpression(fn) || !fn.type || fn.parameters.length !== 1 || !ts.isTypeReferenceNode(fn.type)) return;
        const options = fn.parameters[0].type;
        if (!options || !ts.isTypeReferenceNode(options) || !options.typeName.getText().endsWith('Options')) return;
        if (options.typeName.getText().slice(0, -7) + 'Api' !== fn.type.typeName.getText()) return;
        const shape = tree.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === options.typeName.getText());
        if (!shape || shape.heritageClauses || /\b(?:fields|eval)\b/.test(fn.getText())) return;
        const slots = new Map();
        for (const step of fn.body.statements) {
            const decl = variable(step);
            if (!decl?.type || decl.initializer || !(step.declarationList.flags & ts.NodeFlags.Let)) continue;
            slots.set(decl.name.text, { step, decl, refs: [] });
        }
        if (slots.size !== shape.members.length || slots.size < 2) return;
        walk(fn, (node) => {
            if (!ts.isIdentifier(node)) return;
            const slot = slots.get(node.text);
            if (!slot || node === slot.decl.name) return;
            const p = node.parent;
            if (ts.isPropertyAccessExpression(p) && p.name === node) return;
            if (!identifier(node) || ts.isShorthandPropertyAssignment(p) || ts.isPartOfTypeNode(node) || node.pos < slot.decl.end) {
                slots.delete(node.text);
                return;
            }
            if (
                ts.isBinaryExpression(p) &&
                p.left === node &&
                p.operatorToken.kind === K.EqualsToken &&
                ts.isPropertyAccessExpression(p.right)
            ) {
                const key = p.right.name.text;
                const member = shape.members.find((m) => m.name?.text === key);
                if (member?.type?.getText() === slot.decl.type.getText() && key !== '__proto__') slot.key = key;
            }
            slot.refs.push(node);
        });
        const fields = [...slots.values()];
        if (fields.some((f) => !f.key) || new Set(fields.map((f) => f.key)).size !== shape.members.length) return;
        const type = shape.members.some((m) => m.questionToken) ? 'Required<' + options.getText() + '>' : options.getText();
        const pos = fields[0].step.getStart();
        edits.push([pos, pos, 'const fields = {} as ' + type + ';\n']);
        for (const { step, refs, key } of fields) {
            edits.push([step.getStart(), step.end, '']);
            for (const ref of refs) edits.push([ref.getStart(), ref.end, 'fields.' + key]);
        }
    });
    return edits;
}

function collect(body, api, constructors) {
    const { name, index, empty, type } = api;
    const steps = body.statements;
    const edits = [];
    // A hoisted declaration can observe this table before its own source
    // position. Other earlier closures may already have escaped as callbacks.
    let initial = empty && !steps.some((step, i) => (i < index || ts.isFunctionDeclaration(step)) && references(step, name));
    const constants = new Map();
    const uses = new Map();
    walk(body, (node) => {
        if (identifier(node)) uses.set(node.text, (uses.get(node.text) ?? 0) + 1);
    });
    if (uses.has('eval')) return [];
    let group = [];
    const keys = new Set();

    function emit(entries, create, full) {
        if (!entries.length) return;
        const literal = '{\n' + entries.map((entry) => entry.text).join(',\n') + '\n}';
        const pos = entries.at(-1).statement.getStart();
        if (create) {
            const creation = steps[index];
            const keyword = creation.declarationList.getFirstToken().getText();
            const value = full ? ': ' + type.getText() + ' = ' + literal : ' = ' + literal + ' as ' + type.getText();
            edits.push([creation.getStart(), creation.end, ''], [pos, pos, keyword + ' ' + name + value + ';']);
        } else {
            const methods = entries.map((entry) => entry.right).filter(ts.isFunctionExpression);
            if (entries.length < 2 || !methods.length) return;
            const receiver = methods.some((fn) => /\bthis\b/.test(fn.getText()));
            const context = receiver || methods.some((fn) => fn.parameters.some((p) => !p.type));
            let check = context ? ' satisfies Partial<typeof ' + name + '>' : '';
            if (receiver) check += ' & ThisType<typeof ' + name + '>';
            edits.push([pos, pos, 'Object.assign(' + name + ', ' + literal + check + ');']);
        }
        for (const { statement, alias } of entries) {
            if (alias) edits.push([alias.getStart(), alias.end, '']);
            edits.push([statement.getStart(), statement.end, '']);
        }
    }

    function flush() {
        // A local alias can have a narrower signature than its public slot.
        // Keep it out of partial assertions, which check both directions.
        const full = initial && complete(type, keys);
        const alias = initial && !full ? group.findIndex((entry) => entry.alias || ts.isIdentifier(entry.right)) : -1;
        if (alias < 0) emit(group, initial, full);
        else {
            emit(group.slice(0, alias), true, false);
            emit(group.slice(alias), false, false);
        }
        group = [];
        initial = false;
        keys.clear();
    }

    for (const statement of steps.slice(index + 1)) {
        const entry = member(statement, name, constructors, constants, uses);
        if (entry && !keys.has(entry.key)) {
            group.push(entry);
            keys.add(entry.key);
            continue;
        }
        const decl = variable(statement);
        if (decl && statement.declarationList.flags & ts.NodeFlags.Const) constants.set(decl.name.text, statement);
        // Delay the literal until the last inert assignment. This keeps the
        // state declarations and narrowing guards ahead of the method bodies.
        if (initial && !entry && !references(statement, name)) continue;
        flush();
    }
    flush();
    return edits;
}

export function convertObjects(sources) {
    const constructors = new Set();
    for (const source of sources.values()) {
        for (const match of source.matchAll(/\bnew\s+\(*\s*(?:[\w$]+\.)+([\w$]+)\b/g)) constructors.add(match[1]);
        for (const match of source.matchAll(/\.([\w$]+)\.prototype\b/g)) constructors.add(match[1]);
    }
    for (let [path, source] of sources) {
        if (!/\.[\w$]+\s*=\s*(?:function\b|[\w$]+\s*;)/.test(source) || !source.includes(' as ')) continue;
        if (/\b(?:const|let|var|function|class)\s+Object\b/.test(source)) continue;
        let tree = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true);
        if (/Options(?:<\w+>)?\s*\)\s*:\s*[\w$]+Api\b/.test(source)) {
            const slots = recordFields(tree);
            if (slots.length) {
                source = applyEdits(source, slots);
                tree = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true);
            }
        }
        const edits = [];
        function visit(node) {
            if (ts.isBlock(node) && ts.isFunctionLike(node.parent)) {
                const api = table(node);
                if (api) {
                    edits.push(...collect(node, api, constructors));
                    return;
                }
            }
            ts.forEachChild(node, visit);
        }
        visit(tree);
        if (edits.length || source !== sources.get(path)) sources.set(path, applyEdits(source, edits));
    }
}
