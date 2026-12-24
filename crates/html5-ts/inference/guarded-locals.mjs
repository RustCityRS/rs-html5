import { K, ts, walk } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const F = ts.TypeFlags;
function simple(checker, t, args) {
    if (!t || t.flags & (F.Any | F.Unknown | F.Never | F.TypeParameter)) return;
    const base = t.getNonNullableType();
    const arg = args.find((n) => checker.getTypeFromTypeNode(n) === base && ts.isTypeReferenceNode(n) && ts.isIdentifier(n.typeName));
    const type = arg?.getText() ?? (base.flags & (F.Number | F.Boolean | F.String) ? checker.typeToString(base) : undefined);
    if (!type) return;
    return (
        type +
        (t.types?.some((p) => p.flags & F.Null) ? ' | null' : '') +
        (t.types?.some((p) => p.flags & F.Undefined) ? ' | undefined' : '')
    );
}

// Follow methods installed on a returned object to the instantiated
// signatures of the storage they delegate to. Keep the public signature
// and its implementation together.
export function forwardedStorage(program, files) {
    const checker = program.getTypeChecker(),
        groups = [],
        seen = new Set();
    for (const file of files) {
        if (!file.text.includes(' as ') || !file.text.includes('unknown')) continue;
        walk(file, (m) => {
            if (
                !ts.isMethodDeclaration(m) ||
                !ts.isIdentifier(m.name) ||
                !ts.isObjectLiteralExpression(m.parent) ||
                !ts.isAsExpression(m.parent.parent) ||
                m.body?.statements.length !== 1 ||
                m.modifiers ||
                m.asteriskToken
            )
                return;
            const member = checker.getTypeAtLocation(m.parent.parent).getProperty(m.name.text)?.valueDeclaration;
            if (
                !member ||
                member.getSourceFile() !== file ||
                !ts.isPropertySignature(member) ||
                !member.type ||
                !ts.isFunctionTypeNode(member.type) ||
                member.type.parameters.length !== m.parameters.length ||
                seen.has(member)
            )
                return;
            const stmt = m.body.statements[0],
                call = stmt.expression;
            if (!call || !ts.isCallExpression(call) || call.questionDotToken) return;
            const target = raw(call.expression);
            if (!ts.isPropertyAccessExpression(target) || !ts.isIdentifier(target.expression) || target.questionDotToken) return;
            const owner = checker.getSymbolAtLocation(target.expression)?.valueDeclaration;
            if (
                !owner ||
                !ts.isVariableDeclaration(owner) ||
                !owner.initializer ||
                !ts.isNewExpression(owner.initializer) ||
                !(owner.parent.flags & ts.NodeFlags.Const) ||
                !owner.initializer.typeArguments?.length
            )
                return;
            const edits = [];
            if (ts.isReturnStatement(stmt) && member.type.type.kind === K.UnknownKeyword && call.expression === target) {
                const result = checker.getTypeAtLocation(call);
                const type = simple(checker, result, owner.initializer.typeArguments);
                if (!type || result.getNonNullableType() === result) return;
                edits.push([member.type.type.getStart(), member.type.type.end, type]);
                if (m.type?.kind === K.UnknownKeyword) edits.push([m.type.getStart(), m.type.end, type]);
            } else if (ts.isExpressionStatement(stmt) && ts.isAsExpression(ts.skipParentheses(call.expression))) {
                const signatures = checker.getTypeAtLocation(target).getCallSignatures();
                if (signatures.length !== 1 || signatures[0].parameters.length !== call.arguments.length) return;
                const changed = new Set();
                for (const [i, arg] of call.arguments.entries()) {
                    if (!ts.isIdentifier(arg)) continue;
                    const param = checker.getSymbolAtLocation(arg)?.valueDeclaration;
                    const index = m.parameters.indexOf(param);
                    if (index < 0 || param.type?.kind !== K.UnknownKeyword) continue;
                    const outer = member.type.parameters[index].type;
                    if (outer?.kind !== K.UnknownKeyword || changed.has(param)) return;
                    const type = simple(
                        checker,
                        checker.getTypeOfSymbolAtLocation(signatures[0].parameters[i], target),
                        owner.initializer.typeArguments
                    );
                    if (!type) return;
                    for (const t of [param.type, outer]) edits.push([t.getStart(), t.end, type]);
                    changed.add(param);
                }
                if (!edits.length || /\/[*/]/.test(call.expression.getText())) return;
                edits.push([call.expression.getStart(), call.expression.end, target.getText()]);
            } else return;
            seen.add(member);
            groups.push({ file, edits });
        });
    }
    return groups;
}

// A lookup can miss. Retain that case on the local and let the original
// branch narrow the value, without asserting a successful lookup.
export function guardedLocals(program, files) {
    const checker = program.getTypeChecker(),
        groups = [];
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        const locals = new Map();
        walk(file, (n) => {
            if (!ts.isAsExpression(n) || !ts.isCallExpression(n.expression)) return;
            const p = n.parent;
            const decl =
                ts.isVariableDeclaration(p) && p.initializer === n
                    ? p
                    : ts.isBinaryExpression(p) && p.operatorToken.kind === K.EqualsToken && p.right === n && ts.isIdentifier(p.left)
                      ? checker.getSymbolAtLocation(p.left)?.valueDeclaration
                      : undefined;
            if (
                !decl ||
                !ts.isVariableDeclaration(decl) ||
                !ts.isIdentifier(decl.name) ||
                decl.getSourceFile() !== file ||
                !ts.findAncestor(decl, ts.isFunctionLike) ||
                ts.findAncestor(decl, ts.isFunctionLike) !== ts.findAncestor(n, ts.isFunctionLike)
            )
                return;
            const stmt = ts.findAncestor(n, ts.isStatement);
            if (!stmt || !ts.isBlock(stmt.parent)) return;
            const next = stmt.parent.statements[stmt.parent.statements.indexOf(stmt) + 1];
            if (!next || !ts.isIfStatement(next) || !ts.isBinaryExpression(next.expression)) return;
            const { left, right, operatorToken } = next.expression;
            if (
                ![K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken].includes(operatorToken.kind) ||
                !ts.isIdentifier(left) ||
                checker.getSymbolAtLocation(left)?.valueDeclaration !== decl
            )
                return;
            const test =
                right.kind === K.NullKeyword ? 'null' : ts.isIdentifier(right) && right.text === 'undefined' ? 'undefined' : undefined;
            const type = checker.getTypeAtLocation(n.expression),
                value = type.getNonNullableType(),
                prior = checker.getTypeFromTypeNode(n.type);
            if (
                !test ||
                (test === 'undefined' && !(checker.getTypeAtLocation(right).flags & F.Undefined)) ||
                prior.flags & (F.Any | F.Unknown | F.TypeParameter) ||
                !type.isUnion() ||
                !type.types.some((t) => t.flags & (test === 'null' ? F.Null : F.Undefined)) ||
                type.types.some((t) => t.flags & (test === 'null' ? F.Undefined : F.Null)) ||
                !checker.isTypeAssignableTo(value, prior) ||
                !checker.isTypeAssignableTo(prior, value)
            )
                return;
            if (decl.type && decl.type.getText() !== n.type.getText()) return;
            if (/\/[*/]/.test(file.text.slice(n.expression.end, n.end))) return;
            if (!locals.has(decl)) locals.set(decl, { edits: [], tests: new Set() });
            const group = locals.get(decl);
            group.tests.add(test);
            group.edits.push([n.expression.end, n.end, '']);
        });
        for (const [decl, { edits, tests }] of locals) {
            if (decl.type)
                edits.push([
                    decl.type.end,
                    decl.type.end,
                    ['null', 'undefined']
                        .filter((k) => tests.has(k))
                        .map((k) => ' | ' + k)
                        .join('')
                ]);
            groups.push({ file, edits });
        }
    }
    return groups;
}
