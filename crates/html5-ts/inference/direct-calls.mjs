import { ts, walk } from './compiler.mjs';

function known(type) {
    return type && !(type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Never | ts.TypeFlags.Unknown | ts.TypeFlags.TypeParameter));
}

// Avoid changing overload selection or contextual typing. Only remove a
// generated call signature when the real declaration already accepts each
// argument and supplies the result used by the surrounding expression.
function accepts(checker, call, signature, checked = false) {
    if (
        signature.typeParameters?.length ||
        signature.thisParameter ||
        signature.getParameters().length < call.arguments.length ||
        signature.minArgumentCount > call.arguments.length
    )
        return false;
    const params = signature.getParameters();
    for (const [i, arg] of call.arguments.entries()) {
        if (ts.isSpreadElement(arg) || ts.isFunctionLike(arg)) return false;
        const param = params[i];
        if (param.valueDeclaration?.dotDotDotToken) return false;
        const expected = checker.getTypeOfSymbolAtLocation(param, call);
        const actual = checker.getTypeAtLocation(arg);
        // A parameter declared unknown already accepts every value. The
        // compiler needs no manufactured overload for an opaque pass-through.
        if (expected.flags & ts.TypeFlags.Unknown) continue;
        if (!known(actual) || !checker.isTypeAssignableTo(actual, expected)) return false;
        if (ts.isObjectLiteralExpression(arg)) {
            if (!known(expected) || expected.isUnion()) return false;
            if (
                arg.properties.some(
                    (p) => !p.name || !ts.isIdentifier(p.name) || !expected.getProperty(p.name.text) || ts.isMethodDeclaration(p)
                )
            )
                return false;
        }
    }
    if (ts.isExpressionStatement(call.parent)) return true;
    const inferred = signature.getReturnType();
    const asserted = checker.getTypeAtLocation(call);
    return (
        inferred === asserted ||
        (checked && known(inferred) && asserted.flags & ts.TypeFlags.Unknown) ||
        (known(inferred) &&
            known(asserted) &&
            checker.isTypeAssignableTo(inferred, asserted) &&
            checker.isTypeAssignableTo(asserted, inferred))
    );
}

function unwrap(node) {
    node = ts.skipParentheses(node);
    while (ts.isAsExpression(node)) node = ts.skipParentheses(node.expression);
    return node;
}

// A call may be hidden behind a cast on an ancestor of its receiver, as
// in (message as ...).body.read(). Resolve the entire path without the
// assertion, including the method's argument and result types.
export function directReceivers(program, files, checked = true, requiredResult = false) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        walk(file, (call) => {
            if (!ts.isCallExpression(call) || call.typeArguments || call.questionDotToken) return;
            let receiver = call.expression;
            const path = [];
            while (ts.isPropertyAccessExpression(receiver) && !receiver.questionDotToken) {
                path.push(receiver.name.text);
                receiver = ts.skipParentheses(receiver.expression);
            }
            if (!path.length || !ts.isAsExpression(receiver)) return;
            if (!ts.isTypeLiteralNode(receiver.type) && !ts.isIntersectionTypeNode(receiver.type)) return;
            let type = checker.getTypeAtLocation(receiver.expression);
            const value = receiver.expression;
            // A cast on an immediately dereferenced nullable return already
            // asserts presence. Keep only that fact, never an invented API.
            const present =
                requiredResult &&
                ts.isCallExpression(value) &&
                !ts.isOptionalChain(value) &&
                known(type) &&
                type !== type.getNonNullableType();
            if (present) type = type.getNonNullableType();
            // Inside a class, 'this' may be a polymorphic type parameter.
            if (receiver.expression.kind === ts.SyntaxKind.ThisKeyword) type = type.getConstraint() ?? type;
            for (const key of path.reverse()) {
                if (!known(type) || type !== type.getNonNullableType()) return;
                type = checker.getTypeOfPropertyOfType(type, key);
            }
            if (!dispatch(checker, call, type, receiver, checked)) return;
            const edits = [[receiver.expression.end, receiver.end, present ? '!' : '']];
            if (
                ts.isParenthesizedExpression(receiver.parent) &&
                (ts.isIdentifier(value) ||
                    value.kind === ts.SyntaxKind.ThisKeyword ||
                    (requiredResult && ts.isCallExpression(value) && !ts.isOptionalChain(value)))
            ) {
                edits.push(
                    [receiver.parent.getStart(), receiver.parent.getStart() + 1, ''],
                    [receiver.parent.end - 1, receiver.parent.end, '']
                );
            }
            changes.push({ file, edits });
        });
    }
    return changes;
}

// The checker constructs a joint signature for a union of callable values.
// For real overloads, require a generated intersection with the original
// callable, independent arguments and the same result on every alternative.
function dispatch(checker, node, type, cast, checked) {
    if (!known(type) || type.isIntersection() || type !== type.getNonNullableType()) return false;
    const signatures = ts.isNewExpression(node) ? type.getConstructSignatures() : type.getCallSignatures();
    const [first, more] = signatures;
    if (!first) return false;
    if (!more && !type.isUnion()) return first.declaration && accepts(checker, node, first, checked);
    if (!checked || node.arguments.some((arg) => ts.isObjectLiteralExpression(arg) || ts.isArrayLiteralExpression(arg))) return false;
    if (!more) return accepts(checker, node, first, true);
    if (!ts.isIntersectionTypeNode(cast.type) || !cast.type.types.some((t) => checker.getTypeFromTypeNode(t) === type)) return false;
    if (signatures.some((s) => s.typeParameters || s.thisParameter || s.getReturnType() !== first.getReturnType())) return false;
    return signatures.some((s) => accepts(checker, node, s, true));
}

// An argument can be asserted to one arm of a union, or to a smaller
// record. Compare its unasserted type to the actual parameter. Do not
// let a contextual function, literal or generic call supply its own proof.
function argumentEdits(checker, node, type) {
    if (type.isUnionOrIntersection() || !known(type) || !node.arguments.some(ts.isAsExpression)) return [];
    const [sig, extra] = ts.isNewExpression(node) ? type.getConstructSignatures() : type.getCallSignatures();
    if (!sig?.declaration || extra || sig.typeParameters || checker.getTypePredicateOfSignature(sig)) return [];
    const edits = [];
    for (const [i, arg] of node.arguments.entries()) {
        if (ts.isSpreadElement(arg)) break;
        if (!ts.isAsExpression(arg)) continue;
        const param = sig.parameters[i];
        if (!param || param.valueDeclaration?.dotDotDotToken) continue;
        const expr = ts.skipParentheses(arg.expression);
        const input = checker.getTypeAtLocation(arg.expression);
        if (ts.isCallExpression(expr) || ts.isNewExpression(expr)) {
            const source = checker.getResolvedSignature(expr);
            if (!source || source.getReturnType() !== input || source.declaration?.typeParameters?.length || source.target?.typeParameters)
                continue;
        } else if (!ts.isIdentifier(expr) && !ts.isPropertyAccessExpression(expr) && !ts.isElementAccessExpression(expr)) continue;
        const expected = checker.getTypeOfSymbolAtLocation(param, node);
        if (!(expected.flags & ts.TypeFlags.Unknown) && (!known(expected) || !known(input) || !checker.isTypeAssignableTo(input, expected)))
            continue;
        if (/\/[*\/]/.test(arg.getSourceFile().text.slice(arg.expression.end, arg.end))) continue;
        edits.push([arg.expression.end, arg.end, '']);
    }
    return edits;
}

export function directCalls(program, files, checked = false) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        if (!file.text.includes(' as ') || file.fileName.includes('/host/')) continue;
        const edits = [];
        walk(file, (node) => {
            if ((!ts.isCallExpression(node) && !ts.isNewExpression(node)) || node.typeArguments || !node.arguments || node.questionDotToken)
                return;
            const callee = ts.skipParentheses(node.expression);
            const cast = ts.isAsExpression(callee);
            if (!cast && (!checked || !node.arguments.some(ts.isAsExpression))) return;
            const value = unwrap(callee);
            if (!ts.isIdentifier(value) && !ts.isPropertyAccessExpression(value)) return;
            const type = checker.getTypeAtLocation(value);
            const next = [];
            if (cast) {
                if (!dispatch(checker, node, type, callee, checked)) return;
                next.push([node.expression.getStart(), node.expression.end, value.getText()]);
            }
            if (checked) next.push(...argumentEdits(checker, node, type));
            for (const edit of next) {
                if (edits.some(([a, b]) => edit[0] < b && edit[1] > a)) continue;
                edits.push(edit);
                if (checked) changes.push({ file, edits: [edit] });
            }
        });
        if (!checked && edits.length) changes.push({ file, edits });
    }
    return changes;
}
