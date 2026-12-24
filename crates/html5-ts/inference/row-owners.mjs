import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

function owner(node, index, checker) {
    if (node.members.length < 3 || /\/\/|\/\*/.test(node.getText())) return;
    if (
        !node.members.every(
            (m) => ts.isPropertySignature(m) && ts.isIdentifier(m.name) && !m.questionToken && m.type && ts.isFunctionTypeNode(m.type)
        )
    )
        return;
    const names = node.members.map((m) => m.name.text);
    const options = index.byMember.get(names[0]);
    if (!options) return;
    const [candidate, other] = [...options].filter((c) => names.every((k) => c.members.has(k)));
    if (!candidate || other || candidate.kind !== 'instance' || !candidate.type.isClass()) return;
    for (const m of node.members) {
        const [method, overload] = checker.getTypeOfPropertyOfType(candidate.type, m.name.text)?.getCallSignatures() ?? [];
        if (!method || overload || method.parameters.length !== m.type.parameters.length) return;
        const actual = method.getReturnType();
        const expected = checker.getTypeAtLocation(m.type.type);
        if (!checker.isTypeAssignableTo(actual, expected)) return;
        for (const [i, p] of m.type.parameters.entries()) {
            const t = checker.getTypeAtLocation(p);
            const u = checker.getTypeOfSymbolAtLocation(method.parameters[i], m);
            if (checker.isTypeAssignableTo(u, t) || checker.isTypeAssignableTo(t, u)) continue;
            // A callback record can expose a subset of the argument's
            // methods. Check their signatures before accepting that subset.
            if (
                !p.type ||
                !ts.isTypeLiteralNode(p.type) ||
                !p.type.members.length ||
                !p.type.members.every((s) => {
                    if (!ts.isPropertySignature(s) || !s.type || !ts.isFunctionTypeNode(s.type) || !ts.isIdentifier(s.name)) return false;
                    const concrete = checker.getTypeOfPropertyOfType(u, s.name.text);
                    if (!concrete) return false;
                    const view = checker.getTypeAtLocation(s.type);
                    if (checker.isTypeAssignableTo(view, concrete)) return true;
                    // An earlier pass can resolve the real class and its
                    // return type before this partial view catches up.
                    const [actual, extra] = concrete.getCallSignatures();
                    const [expected] = view.getCallSignatures();
                    return (
                        actual &&
                        !extra &&
                        expected &&
                        !actual.typeParameters &&
                        !expected.typeParameters &&
                        actual.parameters.length === expected.parameters.length &&
                        checker.isTypeAssignableTo(actual.getReturnType(), expected.getReturnType()) &&
                        expected.parameters.every((slot, i) => {
                            const input = checker.getTypeOfSymbolAtLocation(slot, s);
                            return (
                                input.flags & ts.TypeFlags.Unknown ||
                                checker.isTypeAssignableTo(input, checker.getTypeOfSymbolAtLocation(actual.parameters[i], s))
                            );
                        })
                    );
                })
            )
                return;
        }
    }
    return candidate;
}

// Follow repeated array-row contracts through the actual getter chain. In
// particular, a row may contain a class whose own getter returns another
// array. The declarations of both classes precede any caller-side cleanup.
function through(checker, owners, expr, seen = new Set()) {
    const n = ts.skipOuterExpressions(expr);
    if (seen.has(n)) return;
    seen.add(n);
    let type;
    if (ts.isIdentifier(n)) {
        const d = checker.getSymbolAtLocation(n)?.valueDeclaration;
        if (d && ts.isVariableDeclaration(d) && d.initializer && d.parent.flags & ts.NodeFlags.Const)
            type = through(checker, owners, d.initializer, seen);
        else type = checker.getTypeAtLocation(n);
    } else if (ts.isPropertyAccessExpression(n)) {
        const parent = through(checker, owners, n.expression, seen);
        if (parent) type = checker.getTypeOfPropertyOfType(parent, n.name.text);
    } else if (ts.isCallExpression(n)) {
        const [sig, other] = through(checker, owners, n.expression, seen)?.getCallSignatures() ?? [];
        if (sig && !other) type = sig.getReturnType();
    } else if (ts.isElementAccessExpression(n)) type = through(checker, owners, n.expression, seen)?.getNumberIndexType();
    if (!type) return;
    const value = type.getNonNullableType();
    return owners.get(value)?.type ?? value;
}

// Omitted inputs are valid for a selector which only compares its argument
// with constants and otherwise returns a field. Never broaden arithmetic,
// property reads on the input, or methods with effects.
function selector(checker, method) {
    if (!method || !ts.isMethodDeclaration(method) || !method.body || method.parameters.length !== 1) return;
    const [p] = method.parameters;
    if (!ts.isIdentifier(p.name) || p.type?.kind !== K.NumberKeyword || p.questionToken || p.initializer || p.dotDotDotToken) return;
    const [test, extra] = method.body.statements;
    if (!test || extra || !ts.isIfStatement(test) || !test.elseStatement) return;
    function compare(expr) {
        const x = ts.skipParentheses(expr);
        if (!ts.isBinaryExpression(x)) return false;
        if (x.operatorToken.kind === K.BarBarToken) return compare(x.left) && compare(x.right);
        return (
            x.operatorToken.kind === K.EqualsEqualsEqualsToken &&
            ts.isIdentifier(x.left) &&
            checker.getSymbolAtLocation(x.left)?.valueDeclaration === p &&
            ts.isNumericLiteral(x.right)
        );
    }
    function result(stmt) {
        const [r, more] = ts.isBlock(stmt) ? stmt.statements : [stmt];
        return (
            !more &&
            r &&
            ts.isReturnStatement(r) &&
            r.expression &&
            ts.isPropertyAccessExpression(r.expression) &&
            r.expression.expression.kind === K.ThisKeyword
        );
    }
    if (compare(test.expression) && result(test.thenStatement) && result(test.elseStatement)) return p;
}

// One of the repeated row descriptions may already have been resolved.
// Check that the same getter and column are on the assigned provider.
function suppliedRows(checker, file, nodes, candidate) {
    for (const node of nodes) {
        const column = node.parent;
        if (!ts.isPropertySignature(column) || !ts.isTypeLiteralNode(column.parent) || !ts.isArrayTypeNode(column.parent.parent)) continue;
        const fn = column.parent.parent.parent;
        if (!ts.isFunctionTypeNode(fn) || !ts.isPropertySignature(fn.parent)) continue;
        const target = ts.findAncestor(fn, ts.isVariableDeclaration);
        if (!target || !target.type || target.type.end < node.end) continue;
        let found = false,
            conflict = false;
        walk(file, (n) => {
            if (
                !ts.isBinaryExpression(n) ||
                n.operatorToken.kind !== K.EqualsToken ||
                !ts.isIdentifier(n.left) ||
                checker.getSymbolAtLocation(n.left)?.valueDeclaration !== target
            )
                return;
            const source = checker.getTypeAtLocation(n.right);
            if (source.flags & (ts.TypeFlags.Null | ts.TypeFlags.Undefined)) return;
            const [getter, more] = checker.getTypeOfPropertyOfType(source, fn.parent.name.text)?.getCallSignatures() ?? [];
            const row = getter?.getReturnType().getNumberIndexType();
            if (!row || more || checker.getTypeOfPropertyOfType(row, column.name.text) !== candidate.type) conflict = true;
            else found = true;
        });
        if (found && !conflict) return true;
    }
    return false;
}

export function rowOwners(program, files, replacement) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files, true);
    const owners = new Map(),
        changes = [];
    for (const file of files) {
        if (!file.text.includes('unknown') || !file.text.includes('[]')) continue;
        const groups = new Map();
        walk(file, (n) => {
            if (!ts.isTypeLiteralNode(n)) return;
            const candidate = owner(n, index, checker);
            if (!candidate) return;
            const key = n.getText().replace(/\s/g, '');
            if (!groups.has(key)) groups.set(key, { candidate, nodes: [], casts: [], rows: 0 });
            const group = groups.get(key);
            if (ts.isAsExpression(n.parent)) return;
            if (ts.isIntersectionTypeNode(n.parent) && ts.isAsExpression(n.parent.parent)) {
                const cast = n.parent.parent;
                const use = ts.isParenthesizedExpression(cast.parent) ? cast.parent.parent : cast.parent;
                if (
                    ts.isPropertyAccessExpression(use) &&
                    candidate.members.has(use.name.text) &&
                    !/\/\/|\/\*/.test(file.text.slice(cast.expression.end, cast.end))
                )
                    group.casts.push(cast);
                return;
            }
            group.nodes.push(n);
            const member = ts.isUnionTypeNode(n.parent) ? n.parent.parent : n.parent;
            if (!ts.isPropertySignature(member) || !ts.isTypeLiteralNode(member.parent) || !ts.isArrayTypeNode(member.parent.parent))
                return;
            if (!ts.isUnionTypeNode(n.parent) && !n.members.every((m) => m.type.type.kind === K.UnknownKeyword)) return;
            if (member.parent.members.filter((m) => m.type?.kind === K.NumberKeyword).length >= 2) group.rows++;
        });
        const occupied = [];
        for (const { candidate, nodes, casts, rows } of groups.values()) {
            if (rows < 2 && !(rows === 1 && suppliedRows(checker, file, nodes, candidate))) continue;
            const parts = nodes.map((node) => replacement({ node, candidate }, checker));
            if (parts.some((x) => !x)) continue;
            const edits = parts.flatMap((p) => p.edits);
            for (const cast of casts) {
                const original = checker.getTypeAtLocation(cast.expression);
                if (!nodes.some((node) => checker.getTypeAtLocation(node) === original)) {
                    if (nodes.some((node) => checker.getTypeAtLocation(node) === original.getNonNullableType())) {
                        // The existing assertion also narrowed a nullable
                        // lookup. Keep that constraint on the actual class.
                        edits.push([cast.type.getStart(), cast.type.end, parts[0].edits[0][2]]);
                    }
                    continue;
                }
                const value = ts.isNonNullExpression(cast.expression) ? cast.expression.expression : cast.expression;
                if (
                    ts.isParenthesizedExpression(cast.parent) &&
                    ts.isPropertyAccessExpression(value) &&
                    !ts.isOptionalChain(value) &&
                    !/\/\/|\/\*/.test(cast.parent.getText())
                )
                    edits.push([cast.parent.getStart(), cast.parent.end, cast.expression.getText()]);
                else edits.push([cast.expression.end, cast.end, '']);
            }
            edits.sort(([a], [b]) => a - b);
            if (edits.some(([a, b], i) => (i > 0 && edits[i - 1][1] > a) || occupied.some(([x, y]) => a < y && b > x))) continue;
            occupied.push(...edits);
            changes.push({ file, dependency: parts[0].dependency, edits });
            for (const node of nodes) owners.set(checker.getTypeAtLocation(node), candidate);
        }
    }
    if (!changes.length) return changes;
    const inputs = new Set();
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        walk(file, (n) => {
            if (!ts.isCallExpression(n) || n.arguments.length || !ts.isPropertyAccessExpression(n.expression)) return;
            const member = n.expression.expression;
            if (!ts.isPropertyAccessExpression(member) || !ts.isAsExpression(ts.skipParentheses(member.expression))) return;
            const record = through(checker, owners, member.expression);
            const field = record && checker.getTypeOfPropertyOfType(record, member.name.text);
            const candidate = field && owners.get(field.getNonNullableType());
            if (!candidate) return;
            const p = selector(checker, candidate.type.getProperty(n.expression.name.text)?.valueDeclaration);
            if (p) inputs.add(p);
        });
    }
    for (const p of inputs) changes.push({ file: p.getSourceFile(), edits: [[p.name.end, p.name.end, '?']] });
    return changes;
}
