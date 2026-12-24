import { K, ts, walk } from './compiler.mjs';

const opaque = ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.Never;

// A type from a nested assignment must still mean the same thing at the
// binding. In particular, never move "typeof x" onto x's own declaration.
function visible(type, decl, checker) {
    let safe = true;
    walk(type, (node) => {
        if (ts.isTypeQueryNode(node)) safe = false;
        if (!ts.isIdentifier(node)) return;
        const symbol = checker.getSymbolAtLocation(node);
        if (!symbol || checker.resolveName(node.text, decl, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false) !== symbol) safe = false;
    });
    return safe;
}

// An assertion on the assignment target hides the write from flow analysis.
// Move only alternatives actually produced by the RHS to the local's type.
export function assignedValues(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        const slots = new Map();
        walk(file, (node) => {
            if (!ts.isBinaryExpression(node) || node.operatorToken.kind !== K.EqualsToken || !ts.isExpressionStatement(node.parent)) return;
            const cast = ts.skipParentheses(node.left);
            if (!ts.isAsExpression(cast) || !ts.isUnionTypeNode(cast.type) || !ts.isIdentifier(cast.expression)) return;
            const symbol = checker.getSymbolAtLocation(cast.expression);
            const decl = symbol?.valueDeclaration;
            if (
                !decl ||
                !ts.isVariableDeclaration(decl) ||
                !ts.isIdentifier(decl.name) ||
                decl.getSourceFile() !== file ||
                symbol.declarations.length !== 1 ||
                decl.parent.flags & ts.NodeFlags.Const ||
                !ts.findAncestor(decl, ts.isFunctionLike) ||
                /\/[*/]/.test(node.left.getText()) ||
                ts.isAsExpression(ts.skipParentheses(node.right))
            )
                return;
            const original = checker.getTypeAtLocation(decl.name);
            const actual = checker.getTypeAtLocation(node.right);
            if ((original.flags | actual.flags) & opaque) return;
            const member = (type) => cast.type.types.find((t) => checker.getTypeFromTypeNode(t) === type && visible(t, decl, checker));
            const initial = decl.type ?? member(original);
            if (!initial || ts.isFunctionTypeNode(initial) || ts.isConstructorTypeNode(initial) || ts.isConditionalTypeNode(initial))
                return;
            const added = [];
            for (const type of actual.isUnion() ? actual.types : [actual]) {
                if (checker.isTypeAssignableTo(type, original)) continue;
                const part = member(type);
                if (!part) return;
                added.push(part.getText());
            }
            if (!slots.has(decl)) slots.set(decl, { initial, types: new Set(), edits: [] });
            const slot = slots.get(decl);
            for (const type of added) slot.types.add(type);
            slot.edits.push([node.left.getStart(), node.left.end, decl.name.text]);
        });
        for (const [decl, { initial, types, edits }] of slots) {
            if (types.size) {
                if (/\/[*/]/.test(initial.getText())) continue;
                const members = ts.isUnionTypeNode(initial) ? initial.types : [initial];
                const parts = new Set([...members.map((m) => m.getText()), ...types]);
                for (const missing of ['null', 'undefined']) if (parts.delete(missing)) parts.add(missing);
                const type = [...parts].join(' | ');
                if (decl.type) edits.push([initial.getStart(), initial.end, type]);
                else edits.push([decl.name.end, decl.name.end, ': ' + type]);
            }
            changes.push({ file, edits });
        }
    }
    return changes;
}
