import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

const symbol = (checker, n) => checker.getSymbolAtLocation(n)?.valueDeclaration;
const assign = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const local = (s) =>
    ts.isVariableStatement(s) && s.declarationList.declarations.length === 1 ? s.declarationList.declarations[0] : undefined;
const method = (n) => ts.isPropertyAccessExpression(n) && n.expression.kind === K.ThisKeyword;
const input = (n, ctor, c) =>
    ts.isPropertyAccessExpression(n) && ts.isIdentifier(n.expression) && ctor.parameters.includes(symbol(c, n.expression));

// Only a straight run of closure installation and direct local stores can
// precede the final value. A call could observe the original null slot.
function stagedStatement(s, ctor, checker) {
    const d = local(s);
    if (d) {
        if (!d.initializer || d.initializer.kind === K.NullKeyword) return true;
        if (!method(d.initializer)) return false;
        const value = symbol(checker, d.initializer.name);
        return value && ts.isPropertyDeclaration(value) && value.parent === ctor.parent;
    }
    if (!ts.isExpressionStatement(s) || !assign(s.expression)) return false;
    const { left, right } = s.expression;
    return (method(left) && ts.isArrowFunction(right)) || (ts.isIdentifier(left) && input(right, ctor, checker));
}

function storedGetter(n, checker) {
    if (!ts.isExpressionStatement(n) || !assign(n.expression)) return;
    const { left, right } = n.expression;
    if (!method(left) || !ts.isArrowFunction(right) || right.parameters.length) return;
    let body = right.body;
    if (ts.isBlock(body)) {
        const [s, extra] = body.statements;
        if (!s || extra || !ts.isReturnStatement(s) || !s.expression) return;
        body = s.expression;
    }
    if (!ts.isIdentifier(body)) return;
    const field = symbol(checker, left.name);
    if (!field || !ts.isPropertyDeclaration(field) || !field.type || !ts.isFunctionTypeNode(field.type)) return;
    return { decl: symbol(checker, body), node: field.type.type };
}

export function capturedProviders(program, files, replacement) {
    const checker = program.getTypeChecker(),
        groups = [];
    let index;
    for (const file of files) {
        if (!file.text.includes('null') || file.fileName.includes('/host/')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || cls.heritageClauses) continue;
            const ctor = cls.members.find((n) => ts.isConstructorDeclaration(n) && n.body);
            if (!ctor) continue;
            const statements = ctor.body.statements;
            const slots = new Map();
            for (const s of statements) {
                const d = local(s);
                if (d?.initializer?.kind === K.NullKeyword && ts.isIdentifier(d.name) && d.parent.flags & ts.NodeFlags.Let)
                    slots.set(d, { writes: [], reads: [] });
            }
            if (!slots.size) continue;
            walk(ctor.body, (n) => {
                if (!ts.isIdentifier(n)) return;
                const d = ts.isShorthandPropertyAssignment(n.parent)
                    ? checker.getShorthandAssignmentValueSymbol(n.parent)?.valueDeclaration
                    : symbol(checker, n);
                const slot = slots.get(d);
                if (!slot || n === d.name) return;
                if (ts.isAssignmentTarget(n)) slot.writes.push(n);
                else slot.reads.push(n);
            });
            for (const s of statements) {
                const read = storedGetter(s, checker);
                const slot = read && slots.get(read.decl);
                if (!slot || slot.writes.length !== 1) continue;
                const { decl, node } = read;
                const write = slot.writes[0].parent;
                if (
                    !assign(write) ||
                    !ts.isExpressionStatement(write.parent) ||
                    write.parent.parent !== ctor.body ||
                    !input(write.right, ctor, checker)
                )
                    continue;
                const start = statements.indexOf(decl.parent.parent),
                    end = statements.indexOf(write.parent);
                if (
                    start >= end ||
                    !statements
                        .slice(0, end)
                        .every((t, i) => i < Math.min(start, statements.indexOf(s)) || stagedStatement(t, ctor, checker))
                )
                    continue;
                if (slot.reads.some((n) => n.pos < write.pos && ts.findAncestor(n, ts.isFunctionLike) === ctor)) continue;
                if (/\/[*/]/.test(decl.parent.parent.getFullText())) continue;
                const actual = checker.getTypeAtLocation(write.right);
                if (actual !== actual.getNonNullableType()) continue;
                index ??= identities(checker, files, true);
                const candidate = index.byType.get(actual);
                if (!candidate) continue;
                const group = replacement({ node, candidate }, checker);
                if (!group) continue;
                group.edits.push(
                    [decl.parent.parent.getStart(), decl.parent.parent.end, ''],
                    [write.getStart(), write.getStart(), 'const ']
                );
                for (const n of slot.reads) if (ts.isNonNullExpression(n.parent)) group.edits.push([n.end, n.parent.end, '']);
                groups.push(group);
                slots.delete(decl);
            }
        }
    }
    return groups;
}
