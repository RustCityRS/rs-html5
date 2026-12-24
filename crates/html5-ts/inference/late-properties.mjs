import { K, ts, walk } from './compiler.mjs';

function primitive(t) {
    if (t.flags & ts.TypeFlags.NumberLike) return 'number';
    if (t.flags & ts.TypeFlags.BooleanLike) return 'boolean';
    if (t.flags & ts.TypeFlags.StringLike) return 'string';
}

// These objects start with a few allocated buffers and acquire their
// scalar fields later. Annotate the actual literal, retaining absent keys
// until the original writes. Require every simple store to agree, following
// copies from the same record even if their old view only said "unknown".
function annotate(record, checker) {
    const { decl, fields } = record;
    const members = [],
        edits = [];
    const type = checker.getTypeAtLocation(decl);
    for (const p of decl.initializer.properties) {
        if (!ts.isPropertyAssignment(p) || !ts.isIdentifier(p.name)) return;
        const t = checker.getTypeOfPropertyOfType(type, p.name.text);
        if (!t) return;
        const text = checker.typeToString(t, decl, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.InTypeAlias);
        if (/[{}()]|\b(?:import|unknown|any)\b/.test(text)) return;
        members.push(p.name.text + ': ' + text);
    }
    function resolve(field, pending = new Set()) {
        if (!field?.writes.length || pending.has(field)) return;
        pending.add(field);
        const types = new Set(
            field.writes.map((expr) => {
                if (
                    ts.isPropertyAccessExpression(expr) &&
                    checker.getSymbolAtLocation(ts.skipOuterExpressions(expr.expression)) === record.symbol
                ) {
                    const source = fields.get(expr.name.text);
                    if (source) return resolve(source, pending);
                }
                return primitive(checker.getTypeAtLocation(expr));
            })
        );
        pending.delete(field);
        if (types.size === 1) return [...types][0];
    }
    for (const [key, field] of fields) {
        const kind = resolve(field);
        if (!kind || field.blocked || field.views.some(({ type }) => type.kind !== K.UnknownKeyword && type.getText() !== kind)) continue;
        members.push(key + '?: ' + kind);
        for (const { receiver } of field.views) edits.push([receiver.getStart(), receiver.end, decl.name.text]);
    }
    if (!edits.length) return;
    edits.push([decl.name.end, decl.name.end, ': {' + members.join('; ') + '}']);
    return { file: decl.getSourceFile(), edits };
}

export function lateProperties(program, files) {
    const checker = program.getTypeChecker(),
        changes = [];
    for (const file of files) {
        if (!file.text.includes(' as typeof ')) continue;
        const records = new Map();
        walk(file, (node) => {
            if (!ts.isPropertyAccessExpression(node)) return;
            const receiver = node.expression,
                cast = ts.skipParentheses(receiver);
            if (!ts.isAsExpression(cast) || !ts.isIdentifier(cast.expression) || !ts.isIntersectionTypeNode(cast.type)) return;
            const [query, literal, extra] = cast.type.types;
            if (extra || !ts.isTypeQueryNode(query) || !ts.isTypeLiteralNode(literal) || literal.members.length !== 1) return;
            const member = literal.members[0];
            if (!ts.isPropertySignature(member) || !member.type || !ts.isIdentifier(member.name) || member.name.text !== node.name.text)
                return;
            const symbol = checker.getSymbolAtLocation(cast.expression);
            const decl = symbol?.valueDeclaration;
            if (
                !decl ||
                !ts.isVariableDeclaration(decl) ||
                decl.getSourceFile() !== file ||
                decl.type ||
                !decl.initializer ||
                !ts.isObjectLiteralExpression(decl.initializer) ||
                !ts.isIdentifier(decl.name) ||
                !(decl.parent.flags & ts.NodeFlags.Const)
            )
                return;
            if (checker.getSymbolAtLocation(query.exprName) !== symbol || checker.getTypeAtLocation(decl).getProperty(node.name.text))
                return;
            if (!records.has(decl)) records.set(decl, { decl, symbol, fields: new Map() });
            const { fields } = records.get(decl),
                key = node.name.text;
            if (!fields.has(key)) fields.set(key, { views: [], writes: [] });
            const field = fields.get(key);
            if (/\/[*/]/.test(receiver.getText())) field.blocked = true;
            field.views.push({ receiver, type: member.type });
            const parent = node.parent;
            if (ts.isBinaryExpression(parent) && parent.left === node && parent.operatorToken.kind === K.EqualsToken)
                field.writes.push(parent.right);
        });
        for (const record of records.values()) {
            const change = annotate(record, checker);
            if (change) changes.push(change);
        }
    }
    return changes;
}
