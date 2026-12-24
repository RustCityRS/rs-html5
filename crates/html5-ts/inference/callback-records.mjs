import { K, ts, walk } from './compiler.mjs';

function identity(checker, index, expression, wrappers) {
    const raw = ts.skipOuterExpressions(expression);
    if (wrappers) {
        const decl = ts.isIdentifier(raw) && checker.getSymbolAtLocation(raw)?.valueDeclaration;
        const call = decl && ts.isVariableDeclaration(decl) && decl.parent.flags & ts.NodeFlags.Const ? decl.initializer : raw;
        if (call && ts.isCallExpression(call)) {
            const known = wrappers.get(checker.getResolvedSignature(call)?.declaration);
            if (known) return known;
        }
    }
    const candidate = index.byType.get(checker.getTypeAtLocation(raw));
    if (candidate?.kind === 'instance' || candidate?.kind === 'factory') return candidate;
}

function accepts(checker, candidate, path, methods) {
    let type = candidate?.type;
    for (const name of path.slice(1)) {
        if (!type) return false;
        type = checker.getTypeOfPropertyOfType(type, name);
    }
    return (
        type &&
        methods.every((name) =>
            checker
                .getTypeOfPropertyOfType(type, name)
                ?.getCallSignatures()
                .some((s) => !s.minArgumentCount)
        )
    );
}

// Follow only writes that build this literal, up to the first unrelated
// statement. A subsequent assignment to a reused variable is a new record.
function additions(checker, index, literal, fields) {
    let root = literal;
    while (ts.isAsExpression(root.parent) || ts.isParenthesizedExpression(root.parent)) root = root.parent;
    const p = root.parent;
    let target, step;
    if (ts.isVariableDeclaration(p) && p.parent.declarations.length === 1) {
        target = p.name;
        step = p.parent.parent;
    } else if (
        ts.isBinaryExpression(p) &&
        p.operatorToken.kind === K.EqualsToken &&
        p.right === root &&
        ts.isExpressionStatement(p.parent)
    ) {
        target = ts.skipOuterExpressions(p.left);
        step = p.parent;
    }
    if (!target || !ts.isIdentifier(target) || !(ts.isBlock(step.parent) || ts.isSourceFile(step.parent))) return;
    const symbol = checker.getSymbolAtLocation(target);
    if (!symbol) return;
    const usesRecord = (node) =>
        (ts.isIdentifier(node) &&
            (ts.isShorthandPropertyAssignment(node.parent)
                ? checker.getShorthandAssignmentValueSymbol(node.parent)
                : checker.getSymbolAtLocation(node)) === symbol) ||
        ts.forEachChild(node, usesRecord);
    const list = step.parent.statements;
    for (let i = list.indexOf(step) + 1; i < list.length; i++) {
        let next = list[i];
        if (ts.isVariableStatement(next) && !usesRecord(next)) continue;
        const optional = ts.isIfStatement(next);
        if (optional) {
            if (next.elseStatement || usesRecord(next.expression)) break;
            next = next.thenStatement;
            if (ts.isBlock(next) && next.statements.length === 1) next = next.statements[0];
        }
        if (!ts.isExpressionStatement(next)) break;
        const write = next.expression;
        if (!ts.isBinaryExpression(write) || write.operatorToken.kind !== K.EqualsToken) break;
        const property = ts.skipOuterExpressions(write.left);
        if (
            !ts.isPropertyAccessExpression(property) ||
            checker.getSymbolAtLocation(ts.skipOuterExpressions(property.expression)) !== symbol
        )
            break;
        const name = property.name.text;
        const candidate = identity(checker, index, write.right);
        const before = fields.get(name);
        if (before && before.candidate !== candidate) before.candidate = undefined;
        else if (!before) fields.set(name, { name, candidate, optional });
    }
}

// The callback may only use one member of a larger record. Keep that
// member when producers agree, and only include sibling fields if the
// actual literal layouts and their concrete values agree as well.
export function callbackRecord(checker, files, path, methods, index, wrappers) {
    if (!path.length || !methods.length) return;
    const [key] = path;
    let common;
    for (const file of files) {
        if (!file.text.includes(key)) continue;
        walk(file, (node) => {
            if (common?.size === 0 || !ts.isObjectLiteralExpression(node) || !node.properties.some((p) => p.name?.text === key)) return;
            const fields = new Map();
            for (const property of node.properties) {
                if (!(ts.isPropertyAssignment(property) || ts.isShorthandPropertyAssignment(property)) || !ts.isIdentifier(property.name))
                    return;
                const name = property.name.text;
                const candidate = identity(checker, index, property.initializer ?? property.name, wrappers);
                fields.set(name, { name, candidate, optional: false });
            }
            if (!accepts(checker, fields.get(key)?.candidate, path, methods)) return;
            additions(checker, index, node, fields);
            if (!fields.get(key)?.candidate) return;
            if (!common) {
                common = fields;
                return;
            }
            const same = common.size === fields.size && [...common.keys()].every((name) => fields.has(name));
            for (const [name, field] of common) {
                const other = fields.get(name);
                if ((!same && name !== key) || field.candidate !== other?.candidate || field.optional !== other?.optional)
                    common.delete(name);
            }
        });
        if (common && !common.has(key)) return;
    }
    if (common?.has(key)) return { fields: [...common.values()].filter((f) => f.candidate) };
}
