import { K, ts, walk } from './compiler.mjs';

function field(node, checker) {
    if (!ts.isPropertyAccessExpression(node) || node.expression.kind !== K.ThisKeyword || node.questionDotToken) return;
    const symbol = checker.getSymbolAtLocation(node.name);
    const decl = symbol?.valueDeclaration;
    if (!decl?.type || !(ts.isPropertyDeclaration(decl) || ts.isPropertySignature(decl)) || decl.initializer || decl.questionToken) return;
    const type = checker.getTypeFromTypeNode(decl.type);
    if (!type.isUnion() || type.types.length !== 2 || !type.types.some((t) => t.flags & ts.TypeFlags.Null)) return;
    if (checker.isArrayType(type.getNonNullableType())) return decl;
}

function candidate(call, checker) {
    if (!ts.isExpressionStatement(call.parent) || call.arguments.length !== 2 || !ts.isPropertyAccessExpression(call.expression)) return;
    const receiver = call.expression.expression;
    const cast = ts.skipParentheses(receiver);
    if (!ts.isAsExpression(cast) || !ts.isIntersectionTypeNode(cast.type)) return;
    const base = ts.skipOuterExpressions(cast.expression);
    if (!ts.isIdentifier(base) || /\/[*\/]/.test(receiver.getText())) return;
    const [left, right] = call.arguments;
    const first = field(left, checker);
    const second = field(right, checker);
    if (!first || !second || first === second || first.parent !== second.parent) return;
    const type = checker.getTypeAtLocation(base);
    if (type !== type.getNonNullableType()) return;
    const method = checker.getTypeOfPropertyOfType(type, call.expression.name.text);
    const [sig, extra] = method?.getCallSignatures() ?? [];
    if (!sig || extra || sig.typeParameters || sig.parameters.length !== 2) return;
    const [a, b] = sig.parameters.map((p) => checker.getTypeOfSymbolAtLocation(p, call));
    const source = checker.getTypeAtLocation(left);
    const dest = checker.getTypeAtLocation(right);
    if (
        source !== source.getNonNullableType() ||
        !checker.isTypeAssignableTo(source, a) ||
        checker.isTypeAssignableTo(dest, b) ||
        !checker.isTypeAssignableTo(dest.getNonNullableType(), b)
    )
        return;
    const block = call.parent.parent;
    if (!ts.isBlock(block) || block.statements.length !== 1 || !ts.isIfStatement(block.parent)) return;
    const guard = block.parent;
    const check = right.getText() + ' !== null';
    const edits = [[receiver.getStart(), receiver.end, base.text]];
    // Preserve an earlier validation branch even when a malformed object
    // reaches the method. Only the branch performing the call is guarded.
    if (guard.elseStatement === block) {
        edits.push([block.getStart(), block.getStart(), 'if (' + check + ') ']);
    } else {
        const test = guard.expression;
        if (
            guard.elseStatement ||
            !ts.isBinaryExpression(test) ||
            test.operatorToken.kind !== K.ExclamationEqualsEqualsToken ||
            test.right.kind !== K.NullKeyword ||
            field(test.left, checker) !== first
        )
            return;
        edits.push([test.end, test.end, ' && ' + check]);
    }
    return { file: call.getSourceFile(), first, second, edits, name: 'paired array arguments' };
}

function paired(first, second, writes, checker) {
    const a = writes.get(first);
    const b = writes.get(second);
    if (!a.length || a.length !== b.length) return false;
    let initialized = false,
        allocated = false;
    for (const [i, x] of a.entries()) {
        const y = b[i];
        if (!x || !y || x.parent.parent !== y.parent.parent) return false;
        const statements = x.parent.parent.statements;
        if (!statements || statements[statements.indexOf(x.parent) + 1] !== y.parent) return false;
        const l = x.right,
            r = y.right;
        if (l.kind === K.NullKeyword && r.kind === K.NullKeyword) {
            if (ts.isConstructorDeclaration(x.parent.parent.parent)) initialized = true;
        } else if (ts.isNewExpression(l) && ts.isNewExpression(r)) {
            if (
                !ts.isIdentifier(l.expression) ||
                l.expression.text !== 'Array' ||
                !checker.getSymbolAtLocation(l.expression)?.valueDeclaration?.getSourceFile().isDeclarationFile ||
                l.arguments?.length !== 1 ||
                !ts.isIdentifier(l.arguments[0]) ||
                l.getText() !== r.getText()
            )
                return false;
            allocated = true;
        } else if (ts.isPropertyAccessExpression(l) && ts.isPropertyAccessExpression(r)) {
            if (
                !ts.isIdentifier(l.expression) ||
                !ts.isIdentifier(r.expression) ||
                checker.getSymbolAtLocation(l.expression) !== checker.getSymbolAtLocation(r.expression) ||
                checker.getSymbolAtLocation(l.name)?.valueDeclaration !== first ||
                checker.getSymbolAtLocation(r.name)?.valueDeclaration !== second
            )
                return false;
        } else return false;
    }
    return initialized && allocated;
}

// Array pairs are allocated from one decoded count and copied together.
// TypeScript narrows one field at a time. Make the companion's precondition
// explicit at the call instead of asserting a different receiver signature.
export function pairedFields(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    const writes = new Map();
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        walk(file, (node) => {
            if (!ts.isCallExpression(node)) return;
            const group = candidate(node, checker);
            if (!group) return;
            groups.push(group);
            writes.set(group.first, []);
            writes.set(group.second, []);
        });
    }
    if (!groups.length) return [];
    const keys = new Set([...writes.keys()].map((d) => d.name.text));
    function reject(owner, names) {
        const type = checker.getTypeAtLocation(ts.skipOuterExpressions(owner)).getNonNullableType();
        for (const key of names) {
            const field = type.getProperty(key)?.valueDeclaration;
            writes.get(field)?.push(null);
        }
    }
    for (const file of files) {
        walk(file, (node) => {
            if (ts.isCallExpression(node) && node.arguments.length && ts.isPropertyAccessExpression(node.expression)) {
                const method = node.expression.name.text;
                if (['assign', 'defineProperties'].includes(method)) return reject(node.arguments[0], keys);
                if (['set', 'defineProperty', 'deleteProperty'].includes(method) && node.arguments.length > 1) {
                    const descriptor = node.arguments[2];
                    if (
                        method === 'defineProperty' &&
                        descriptor &&
                        ts.isObjectLiteralExpression(descriptor) &&
                        descriptor.properties.every((p) => ts.isPropertyAssignment(p) && p.name.text === 'enumerable')
                    )
                        return;
                    const key = node.arguments[1];
                    return reject(node.arguments[0], ts.isStringLiteralLike(key) ? [key.text] : keys);
                }
            }
            if (!ts.isPropertyAccessExpression(node) && !ts.isElementAccessExpression(node)) return;
            const key = ts.isPropertyAccessExpression(node) ? node.name : node.argumentExpression;
            if (!ts.isAssignmentTarget(node) && !ts.isDeleteExpression(node.parent)) return;
            if (ts.isElementAccessExpression(node) && !ts.isStringLiteralLike(key)) {
                if (!(checker.getTypeAtLocation(key).flags & ts.TypeFlags.NumberLike)) reject(node.expression, keys);
                return;
            }
            if (!keys.has(key.text)) return;
            const owner = checker.getTypeAtLocation(ts.skipOuterExpressions(node.expression)).getNonNullableType();
            const decl = owner.getProperty(key.text)?.valueDeclaration;
            if (!writes.has(decl)) return;
            const expr = node.parent;
            const direct =
                ts.isBinaryExpression(expr) &&
                expr.operatorToken.kind === K.EqualsToken &&
                expr.left === node &&
                ts.isExpressionStatement(expr.parent) &&
                node.expression.kind === K.ThisKeyword &&
                ts.isPropertyAccessExpression(node);
            writes.get(decl).push(direct ? expr : null);
        });
    }
    return groups.filter((g) => paired(g.first, g.second, writes, checker));
}
