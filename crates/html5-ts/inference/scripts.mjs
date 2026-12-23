import { posix } from 'node:path';
import { applyEdits, K, ts, walk } from './compiler.mjs';

const operands = ['instructions', 'intOperands', 'objectOperands'];
const assignment = (stmt) => {
    const expr = stmt.expression;
    if (expr && ts.isBinaryExpression(expr) && expr.operatorToken.kind === K.EqualsToken && ts.isPropertyAccessExpression(expr.left))
        return expr;
};
const one = (list) => (list.length === 1 ? list[0] : undefined);
const interfaces = (unit) => unit.statements.filter(ts.isInterfaceDeclaration);
const member = (type, key) => one(type.members.filter((m) => m.name?.text === key));

// Match state.script = script followed by all three calls on that same
// parameter. Neither the local names nor the ordinal of its interface is stable.
function initializer(unit) {
    const matches = [];
    walk(unit, (fn) => {
        if (!ts.isFunctionExpression(fn)) return;
        const statements = fn.body.statements.map(assignment);
        for (const [index, start] of statements.entries()) {
            if (start?.left.name.text !== 'script' || !ts.isIdentifier(start.right)) continue;
            const state = start.left.expression.text;
            const script = start.right.text;
            const param = (name) => fn.parameters.find((p) => p.name.text === name)?.type?.typeName?.text;
            if (!state || param(state) !== 'ClientScriptState') continue;
            const options = one(interfaces(unit).filter((d) => d.name.text === param(script)));
            if (!options) continue;
            const getters = new Map();
            for (const [offset, field] of operands.entries()) {
                const expr = statements[index + offset + 1];
                if (expr?.left.name.text !== field || expr.left.expression.text !== state) break;
                const call = expr.right;
                if (
                    !ts.isCallExpression(call) ||
                    call.arguments.length ||
                    !ts.isPropertyAccessExpression(call.expression) ||
                    call.expression.expression.text !== script
                )
                    break;
                getters.set(field, call.expression.name.text);
            }
            if (getters.size === operands.length) matches.push({ options, getters });
        }
    });
    return one(matches);
}

// Verify that each getter really reads the same instance field, and that
// both declarations agree. Retain the original nullability and element types.
function instanceType(unit, getters) {
    const found = new Map();
    const owners = new Set();
    walk(unit, (node) => {
        if (!ts.isExpressionStatement(node)) return;
        const expr = assignment(node);
        if (
            !expr ||
            !ts.isPropertyAccessExpression(expr.left.expression) ||
            expr.left.expression.name.text !== 'prototype' ||
            !ts.isFunctionExpression(expr.right)
        )
            return;
        const fn = expr.right;
        const stmt = one(fn.body.statements);
        const self = one(fn.parameters);
        if (
            !stmt ||
            !ts.isReturnStatement(stmt) ||
            !stmt.expression ||
            !ts.isPropertyAccessExpression(stmt.expression) ||
            stmt.expression.expression.kind !== K.ThisKeyword ||
            self?.name.text !== 'this'
        )
            return;
        const field = stmt.expression.name.text;
        if (getters.get(field) !== expr.left.name.text) return;
        owners.add(expr.left.expression.expression.getText());
        found.set(field, found.has(field) ? undefined : self.type?.typeName?.text);
    });
    if (owners.size !== 1) return;
    const type = one(interfaces(unit).filter((d) => operands.every((field) => found.get(field) === d.name.text)));
    if (!type) return;
    for (const [field, getter] of getters) {
        const method = member(type, getter);
        const property = member(type, field);
        if (
            !method ||
            !ts.isMethodSignature(method) ||
            method.parameters.length ||
            !method.type ||
            !property ||
            !ts.isPropertySignature(property) ||
            property.type?.getText() !== method.type.getText() ||
            !ts.isUnionTypeNode(method.type) ||
            !method.type.types.some((t) => t.getText() === 'null') ||
            /\b(?:any|unknown)\b/.test(method.type.getText())
        )
            return;
    }
    return type;
}

function typeImport(from, to, types) {
    const path = posix.relative(posix.dirname(from), to).replace(/\.js$/, '');
    return 'import type { ' + types + " } from '" + (path.startsWith('.') ? path : './' + path) + "';\n";
}

export function scriptState(names, recovered) {
    const paths = ['ClientScript', 'ClientScriptState', 'ScriptRunner'].map((key) => names.get(key));
    const entries = paths.map((path) => recovered.get(path));
    if (entries.some((entry) => !entry)) return;
    const [script, state, runner] = entries.map(({ source }, i) =>
        ts.createSourceFile(paths[i], source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
    );
    const init = initializer(runner);
    if (!init) return;
    const instance = instanceType(script, init.getters);
    const target = one(interfaces(state).filter((d) => d.name.text === 'ClientScriptState'));
    if (!instance || !target || target.heritageClauses || init.options.heritageClauses) return;
    if (
        !init.options.members.every(
            (m) =>
                ts.isPropertySignature(m) && ts.isIdentifier(m.name) && m.type && ts.isFunctionTypeNode(m.type) && !m.type.parameters.length
        )
    )
        return;
    const methods = init.options.members.map((m) => m.name?.text);
    if (
        ![...init.getters.values()].every((name) => methods.includes(name)) ||
        !methods.every((name) => name && member(instance, name)?.kind === K.MethodSignature)
    )
        return;
    const edits = [[target.name.end, target.name.end, ' extends ScriptOperands']];
    for (const field of ['script', ...operands]) {
        const prop = member(target, field);
        if (!prop || !ts.isPropertySignature(prop) || !['unknown', 'null'].includes(prop.type?.getText())) return;
        if (field === 'script') edits.push([prop.type.getStart(), prop.type.end, 'LoadedClientScript | null']);
        else edits.push([prop.pos, prop.end, '']);
    }
    const pick = (keys) => 'Pick<' + instance.name.text + ', ' + keys.map((k) => "'" + k + "'").join(' | ') + '>';
    const types = '\nexport type LoadedClientScript = ' + pick(methods) + ';\nexport type ScriptOperands = ' + pick(operands) + ';\n';
    entries[0].source = script.text + types;
    entries[1].source = typeImport(paths[1], paths[0], 'LoadedClientScript, ScriptOperands') + applyEdits(state.text, edits);
    entries[2].source =
        typeImport(paths[2], paths[0], 'LoadedClientScript as ' + init.options.name.text) +
        applyEdits(runner.text, [[init.options.getStart(), init.options.end, '']]);
}
