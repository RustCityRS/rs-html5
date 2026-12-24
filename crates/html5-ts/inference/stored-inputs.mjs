import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { publicUnions } from './value-flow.mjs';
import { compatibleOrigins } from './member-owners.mjs';

function record(decl) {
    if (!decl.type || (decl.initializer && decl.initializer.kind !== K.NullKeyword)) return;
    const parts = ts.isUnionTypeNode(decl.type) ? decl.type.types : [decl.type];
    const shape = parts.find(ts.isTypeLiteralNode);
    return shape?.members.length &&
        parts.every((p) => p === shape || p.kind === K.UndefinedKeyword || (ts.isLiteralTypeNode(p) && p.literal.kind === K.NullKeyword))
        ? shape
        : undefined;
}

// Once a constructor has real input types, its locals can use the same
// declarations. Do not keep a truncated copy of a class on either side
// of the assignment. Validate all consumers with the updated local type.
export function storedInputs(program, files, replacement) {
    const checker = program.getTypeChecker();
    const { byType } = identities(checker, files, true);
    const unions = publicUnions(checker, files);
    const changes = [];
    for (const file of files) {
        const writes = new Map();
        walk(file, (n) => {
            if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || !ts.isExpressionStatement(n.parent)) return;
            const left = ts.skipOuterExpressions(n.left);
            if (!ts.isIdentifier(left) && !(ts.isPropertyAccessExpression(left) && left.expression.kind === K.ThisKeyword)) return;
            const decl = checker.getSymbolAtLocation(left)?.valueDeclaration;
            if (!decl || !(ts.isVariableDeclaration(decl) || ts.isPropertyDeclaration(decl)) || decl.getSourceFile() !== file || !decl.type)
                return;
            const target = checker.getTypeFromTypeNode(decl.type);
            if (target.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)) return;
            const value = ts.skipOuterExpressions(n.right);
            const input = checker.getTypeAtLocation(value);
            const known = !(input.flags & (ts.TypeFlags.Never | ts.TypeFlags.Any | ts.TypeFlags.Unknown));
            if (
                ts.isAsExpression(ts.skipParentheses(n.left)) &&
                known &&
                checker.isTypeAssignableTo(checker.getTypeAtLocation(n.right), target)
            ) {
                changes.push({ file, edits: [[n.left.getStart(), n.left.end, left.getText()]] });
            }
            const shape = record(decl);
            const direct = ts.isIdentifier(value) || ts.isPropertyAccessExpression(value);
            if (!known || !direct || !checker.isTypeAssignableTo(input, target)) {
                if (shape) writes.set(decl, null);
                return;
            }
            const cast = ts.skipParentheses(n.right);
            const edits = [];
            if (ts.isAsExpression(cast) && !/\/\*|\/\/(?!\s*\d+ obf:)/.test(cast.getText()))
                edits.push([cast.expression.end, cast.end, '']);
            const actual = checker.getNonNullableType(input);
            const candidate = shape && (byType.get(actual) ?? unions.get(actual));
            if (candidate && !writes.has(decl)) {
                const group = replacement({ node: shape, candidate }, checker);
                if (group) {
                    group.edits.push(...edits);
                    writes.set(decl, group);
                    return;
                }
            }
            if (shape) writes.set(decl, null);
            if (edits.length) changes.push({ file, edits });
        });
        for (const group of writes.values()) if (group) changes.push(group);
    }
    return changes;
}

// A constructor can capture a provider in a local or store it in a class
// field. Its getter and storage must change together when the old method
// signatures incorrectly claimed that a nullable lookup always succeeds.
export function constructorStores(program, files, replacement) {
    const checker = program.getTypeChecker();
    const { byType } = identities(checker, files, true);
    const groups = [];
    for (const file of files) {
        if (!file.text.includes('constructor') || !file.text.includes(' as ')) continue;
        const writes = new Map();
        const resolve = (n) => checker.getSymbolAtLocation(ts.skipOuterExpressions(n))?.valueDeclaration;
        walk(file, (n) => {
            if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken) return;
            const decl = resolve(n.left);
            if (!decl || !decl.type || decl.getSourceFile() !== file || !(ts.isVariableDeclaration(decl) || ts.isPropertyDeclaration(decl)))
                return;
            if (writes.has(decl)) {
                writes.set(decl, null);
                return;
            }
            const shape = record(decl);
            const input = ts.skipOuterExpressions(n.right);
            if (!shape || !ts.isPropertyAccessExpression(input) || !ts.isIdentifier(input.expression)) return;
            const ctor = ts.findAncestor(n, ts.isFunctionLike);
            if (!ctor || !ts.isConstructorDeclaration(ctor) || !ctor.parameters.includes(resolve(input.expression))) return;
            if (!ts.isAsExpression(ts.skipParentheses(n.left)) && !ts.isAsExpression(ts.skipParentheses(n.right))) return;
            const candidate = byType.get(checker.getTypeAtLocation(input));
            if (
                !candidate ||
                !['static', 'singleton'].includes(candidate.kind) ||
                !shape.members.every((m) => m.name && candidate.members.has(m.name.text)) ||
                !compatibleOrigins(shape, candidate)
            )
                return;
            const group = replacement({ node: decl.type, candidate }, checker);
            if (!group) return;
            const left = ts.skipOuterExpressions(n.left);
            if (ts.isVariableDeclaration(decl)) {
                const stmt = decl.parent.parent;
                if (
                    !ts.isVariableStatement(stmt) ||
                    decl.parent.declarations.length !== 1 ||
                    !ts.isIdentifier(left) ||
                    stmt.parent !== n.parent.parent ||
                    !ts.isExpressionStatement(n.parent) ||
                    stmt.end > n.pos ||
                    !(decl.parent.flags & ts.NodeFlags.Let)
                )
                    return;
                let referenced = false;
                walk(ctor.body, (id) => {
                    if (!ts.isIdentifier(id) || id === left || id === decl.name || id.text !== decl.name.text) return;
                    const symbol = ts.isShorthandPropertyAssignment(id.parent)
                        ? checker.getShorthandAssignmentValueSymbol(id.parent)
                        : checker.getSymbolAtLocation(id);
                    if (symbol?.valueDeclaration === decl && (id.pos < n.end || ts.isAssignmentTarget(id))) referenced = true;
                });
                if (referenced || ctor.body.getText().includes('eval(')) return;
                group.edits = [
                    [stmt.getStart(), stmt.end, ''],
                    [n.left.getStart(), n.left.end, 'const ' + left.getText()]
                ];
                delete group.dependency;
            } else if (n.left !== left) group.edits.push([n.left.getStart(), n.left.end, left.getText()]);
            if (n.right !== input) group.edits.push([n.right.getStart(), n.right.end, input.getText()]);
            writes.set(decl, { group, cls: ctor.parent, candidate });
        });
        for (const [decl, info] of writes) {
            if (!info) continue;
            const { group, cls, candidate } = info;
            const returns = new Map();
            walk(cls, (n) => {
                if (ts.isPropertyDeclaration(decl) && ts.isMethodDeclaration(n) && n.type && n.body?.statements.length === 1) {
                    const stmt = n.body.statements[0];
                    if (ts.isReturnStatement(stmt) && stmt.expression && resolve(stmt.expression) === decl)
                        group.edits.push([n.type.getStart(), n.type.end, group.edits[0][2]]);
                }
                if (
                    !ts.isVariableDeclaration(n) ||
                    n.type ||
                    !n.initializer ||
                    !ts.isCallExpression(n.initializer) ||
                    !(n.parent.flags & ts.NodeFlags.Const)
                )
                    return;
                const method = n.initializer.expression;
                if (!ts.isPropertyAccessExpression(method) || resolve(method.expression) !== decl) return;
                const [sig, extra] = checker.getTypeOfPropertyOfType(candidate.type, method.name.text)?.getCallSignatures() ?? [];
                if (!sig || extra || sig.typeParameters) return;
                const actual = sig.getReturnType();
                const old = checker.getTypeAtLocation(n.initializer);
                if (actual !== actual.getNonNullableType() && old === old.getNonNullableType() && old.flags & ts.TypeFlags.Object)
                    returns.set(n, actual.getNonNullableType());
            });
            // Keep the original unchecked dereference, including its failure
            // on null, without narrowing the value at its source. Explicit
            // presence checks on the same local retain their original type.
            if (returns.size)
                walk(cls, (n) => {
                    if (!ts.isPropertyAccessExpression(n) || n.questionDotToken || !ts.isIdentifier(n.expression)) return;
                    const receiver = returns.get(resolve(n.expression));
                    if (receiver?.getProperty(n.name.text)) group.edits.push([n.expression.end, n.expression.end, '!']);
                });
            groups.push(group);
        }
    }
    return groups;
}
