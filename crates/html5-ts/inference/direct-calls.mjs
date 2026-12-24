import { ts, walk } from './compiler.mjs';

function known(type) {
    return type && !(type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Never | ts.TypeFlags.Unknown | ts.TypeFlags.TypeParameter));
}

// Avoid changing overload selection or contextual typing. Only remove a
// generated call signature when the real declaration already accepts each
// argument and supplies the result used by the surrounding expression.
function accepts(checker, call, signature) {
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
export function directReceivers(program, files) {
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
            for (const key of path.reverse()) {
                if (!known(type) || type !== type.getNonNullableType()) return;
                type = checker.getTypeOfPropertyOfType(type, key);
            }
            if (!known(type) || type.isUnionOrIntersection()) return;
            const [signature, extra] = type.getCallSignatures();
            if (!signature || extra || !accepts(checker, call, signature)) return;
            changes.push({ file, edits: [[receiver.expression.end, receiver.end, '']] });
        });
    }
    return changes;
}

export function directCalls(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        if (!file.text.includes(' as ') || file.fileName.includes('/host/')) continue;
        const edits = [];
        walk(file, (node) => {
            if ((!ts.isCallExpression(node) && !ts.isNewExpression(node)) || node.typeArguments || !node.arguments || node.questionDotToken)
                return;
            const callee = ts.skipParentheses(node.expression);
            if (!ts.isAsExpression(callee)) return;
            const value = unwrap(callee);
            if (!ts.isIdentifier(value) && !ts.isPropertyAccessExpression(value)) return;
            const type = checker.getTypeAtLocation(value);
            if (!known(type) || type.isUnion() || type.isIntersection()) return;
            const [sig, extra] = ts.isNewExpression(node) ? type.getConstructSignatures() : type.getCallSignatures();
            if (!sig || extra || !sig.declaration || !accepts(checker, node, sig)) return;
            const start = node.expression.getStart();
            if (edits.some(([a, b]) => start < b && node.expression.end > a)) return;
            edits.push([start, node.expression.end, value.getText()]);
        });
        if (edits.length) changes.push({ file, edits });
    }
    return changes;
}
