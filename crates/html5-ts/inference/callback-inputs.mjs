import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

// An implementation gets its parameter contract from the slot to which
// it is assigned, never from a type assertion around a consumer.
export function callbackInputs(program, files, replace) {
    const c = program.getTypeChecker();
    const changes = [];
    let index;
    for (const file of files) {
        if (!file.text.includes('unknown') || file.fileName.includes('/host/')) continue;
        walk(file, (fn) => {
            if (
                !(ts.isArrowFunction(fn) || ts.isFunctionExpression(fn)) ||
                fn.typeParameters ||
                !fn.parameters.some((p) => p.type?.kind === K.UnknownKeyword)
            )
                return;
            const p = fn.parent;
            if (
                !(
                    ts.isBinaryExpression(p) &&
                    p.operatorToken.kind === K.EqualsToken &&
                    p.right === fn &&
                    !ts.isAsExpression(ts.skipParentheses(p.left))
                ) &&
                !(ts.isVariableDeclaration(p) && p.type) &&
                !ts.isPropertyAssignment(p) &&
                !(ts.isPropertyDeclaration(p) && p.type)
            )
                return;
            const type = c.getContextualType(fn);
            if (!type || type.isUnionOrIntersection()) return;
            const [sig, extra] = type.getCallSignatures();
            if (
                !sig ||
                extra ||
                sig.typeParameters ||
                sig.declaration === fn ||
                (sig.declaration && ts.findAncestor(sig.declaration, ts.isAsExpression))
            )
                return;
            for (const [i, input] of fn.parameters.entries()) {
                if (input.type?.kind !== K.UnknownKeyword || input.dotDotDotToken || input.initializer) continue;
                const expected = sig.parameters[i];
                if (!expected?.valueDeclaration || expected.valueDeclaration.dotDotDotToken) continue;
                const value = c.getTypeOfSymbolAtLocation(expected, fn);
                const concrete = value.getNonNullableType();
                let group;
                if ([c.getNumberType(), c.getStringType(), c.getBooleanType()].includes(concrete)) {
                    group = { file, edits: [[input.type.getStart(), input.type.end, c.typeToString(concrete)]] };
                } else {
                    index ??= identities(c, files, true);
                    const candidate = index.byType.get(concrete);
                    if (!candidate || candidate.kind === 'factory') continue;
                    group = replace({ node: input.type, candidate }, c);
                    if (!group) continue;
                }
                if (value.isUnion()) {
                    if (value.types.some((t) => t.flags & ts.TypeFlags.Null)) group.edits[0][2] += ' | null';
                    if (!input.questionToken && value.types.some((t) => t.flags & ts.TypeFlags.Undefined))
                        group.edits[0][2] += ' | undefined';
                }
                changes.push(group);
            }
        });
    }
    return changes;
}
