import { K, ts, walk } from './compiler.mjs';

// A validated input can be absent before entering the initializer even
// though it is definite after the check. Distinguish a missing key from
// a required key whose value may be undefined.
export function guardedFields(program, files) {
    const checker = program.getTypeChecker();
    const seen = new Map();
    const local = new Set(files);
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        walk(file, (n) => {
            if (!ts.isCallExpression(n) && !ts.isNewExpression(n)) return;
            const cast = ts.skipParentheses(n.expression);
            if (!ts.isAsExpression(cast) || !ts.isIntersectionTypeNode(cast.type) || !ts.isIdentifier(cast.expression)) return;
            const target = checker.getTypeAtLocation(cast.expression);
            const [sig, extra] = ts.isNewExpression(n) ? target.getConstructSignatures() : target.getCallSignatures();
            if (!sig || extra || sig.typeParameters || !sig.declaration?.body || !local.has(sig.declaration.getSourceFile())) return;
            const fn = sig.declaration;
            for (const [i, arg] of (n.arguments ?? []).entries()) {
                const param = fn.parameters[i];
                if (
                    !param?.type ||
                    !ts.isTypeLiteralNode(param.type) ||
                    !ts.isObjectLiteralExpression(arg) ||
                    !arg.properties.every((p) => ts.isPropertyAssignment(p) && ts.isIdentifier(p.name))
                )
                    continue;
                if (!seen.has(param)) seen.set(param, new Set());
                seen.get(param).add(arg);
            }
        });
    }
    const groups = [];
    for (const [param, args] of seen) {
        const checked = new Set();
        walk(param.parent.body, (n) => {
            if (
                !ts.isBinaryExpression(n) ||
                ![K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken].includes(n.operatorToken.kind) ||
                !ts.isPropertyAccessExpression(n.left)
            )
                return;
            if (
                checker.getSymbolAtLocation(n.left.expression)?.valueDeclaration !== param ||
                !ts.isIdentifier(n.right) ||
                n.right.text !== 'undefined' ||
                !(checker.getTypeAtLocation(n.right).flags & ts.TypeFlags.Undefined)
            )
                return;
            checked.add(n.left.name.text);
        });
        for (const m of param.type.members) {
            if (!ts.isPropertySignature(m) || !m.type || m.questionToken || !checked.has(m.name.text)) continue;
            const t = checker.getTypeFromTypeNode(m.type);
            let omitted = false,
                canBeUndefined = false,
                supplied = false;
            for (const arg of args) {
                const item = arg.properties.find((p) => p.name.text === m.name.text);
                if (!item) {
                    omitted = true;
                    continue;
                }
                const value = checker.getTypeAtLocation(item.initializer);
                if (
                    value.isUnion() &&
                    value.types.some((u) => u.flags & ts.TypeFlags.Undefined) &&
                    value.types.every((u) => u.flags & ts.TypeFlags.Undefined || checker.isTypeAssignableTo(u, t))
                )
                    canBeUndefined = true;
                else if (checker.isTypeAssignableTo(value, t)) supplied = true;
            }
            if (!supplied && !canBeUndefined) continue;
            if (omitted) groups.push({ file: m.getSourceFile(), edits: [[m.name.end, m.name.end, '?']] });
            else if (canBeUndefined && !checker.isTypeAssignableTo(checker.getUndefinedType(), t) && !ts.isFunctionTypeNode(m.type))
                groups.push({ file: m.getSourceFile(), edits: [[m.type.end, m.type.end, ' | undefined']] });
        }
    }
    return groups;
}
