import { K, ts, walk } from './compiler.mjs';

const opaque = ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.Never | ts.TypeFlags.TypeParameter;

function signatures(checker, call) {
    const kind = ts.isCallExpression(call) ? ts.SignatureKind.Call : ts.SignatureKind.Construct;
    return checker.getSignaturesOfType(checker.getTypeAtLocation(call.expression), kind);
}

// Checking an assertion can itself supply a contextual type, e.g. for
// an empty array, a function parameter or the result of a generic call.
// Only compare types of expressions with an independent source of evidence.
function independent(checker, node, input) {
    while (ts.isParenthesizedExpression(node) || ts.isNonNullExpression(node)) node = node.expression;
    if (ts.isCallExpression(node) || ts.isNewExpression(node)) {
        const signature = checker.getResolvedSignature(node);
        if (!signature || checker.getReturnTypeOfSignature(signature) !== input) return false;
        // A generic class places type parameters on its construct signature,
        // even when the constructor declaration has none of its own.
        const available = signatures(checker, node);
        return available.length > 0 && available.every((s) => !s.typeParameters || s.typeParameters.length === node.typeArguments?.length);
    }
    if (ts.isBinaryExpression(node)) {
        const kind = node.operatorToken.kind;
        return kind !== K.CommaToken && !ts.isAssignmentOperator(kind) && !ts.isLogicalOrCoalescingBinaryOperator(kind);
    }
    return (
        ts.isIdentifier(node) ||
        ts.isPropertyAccessExpression(node) ||
        ts.isElementAccessExpression(node) ||
        ts.isAsExpression(node) ||
        node.kind === K.ThisKeyword ||
        ts.isPrefixUnaryExpression(node) ||
        ts.isTypeOfExpression(node)
    );
}

function redundant(checker, node) {
    const input = checker.getTypeAtLocation(node.expression);
    if (input.flags & opaque || !independent(checker, node.expression, input)) return false;
    if (ts.isNonNullExpression(node)) {
        // A non-null assertion can also suppress a definite-assignment
        // diagnostic, even on a local declared with a non-nullable type.
        const value = ts.skipParentheses(node.expression);
        if (
            ts.isIdentifier(value) &&
            checker.getSymbolAtLocation(value)?.declarations?.some((decl) => ts.isVariableDeclaration(decl) && !decl.initializer)
        )
            return false;
        return input === checker.getTypeAtLocation(node);
    }
    if (ts.isTypeReferenceNode(node.type) && node.type.typeName.text === 'const') return false;
    const output = checker.getTypeFromTypeNode(node.type);
    if (output.flags & opaque) return false;
    if (input === output) return true;

    let value = node;
    while (ts.isParenthesizedExpression(value.parent)) value = value.parent;
    const use = value.parent;
    // Intersections added before inference can now describe a property
    // the original receiver already exposes with exactly the same type.
    if (ts.isPropertyAccessExpression(use) && use.expression === value && !ts.isAssignmentTarget(use)) {
        const name = use.name.text;
        const field = checker.getTypeOfPropertyOfType(input, name);
        return field && field === checker.getTypeOfPropertyOfType(output, name);
    }

    // A destination can already provide the wider type. Keep widening
    // assertions on inferred declarations and overload selection intact.
    if (
        ts.isBinaryExpression(use) &&
        use.operatorToken.kind === K.EqualsToken &&
        use.right === value &&
        ts.isExpressionStatement(use.parent)
    ) {
        const target = checker.getTypeAtLocation(use.left);
        if (target === output) return checker.isTypeAssignableTo(input, target);
        // A store into an array does not need to narrow an optional value
        // when the declared element type already accepts it.
        return (
            ts.isElementAccessExpression(use.left) &&
            checker.isArrayType(checker.getTypeAtLocation(use.left.expression)) &&
            !(target.flags & opaque) &&
            checker.isTypeAssignableTo(input, target) &&
            checker.isTypeAssignableTo(output, target)
        );
    }
    if ((ts.isCallExpression(use) || ts.isNewExpression(use)) && use.arguments?.includes(value)) {
        const available = signatures(checker, use);
        return (
            available.length === 1 &&
            !available[0].typeParameters &&
            checker.getContextualType(value) === output &&
            checker.isTypeAssignableTo(input, output)
        );
    }
    return false;
}

// Delete only assertion suffixes. Parentheses and other nested assertions
// survive independently, and the caller validates edits against the script.
export function redundantAssertions(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        walk(file, (node) => {
            if (!ts.isAsExpression(node) && !ts.isNonNullExpression(node)) return;
            const start = node.expression.end;
            if (/\/[*\/]/.test(file.text.slice(start, node.end)) || !redundant(checker, node)) return;
            groups.push({ file, edits: [[start, node.end, '']], name: 'redundant assertion' });
        });
    }
    return groups;
}
