import { K, ts, walk, parameters, relatedSignatures } from './compiler.mjs';

function unwrap(node) {
    while (ts.isParenthesizedExpression(node) || ts.isNonNullExpression(node)) node = node.expression;
    return node;
}

// A missing key returns the caller's default. Infer its domain from the
// successful lookup *after* flow narrowing, independently of the current
// return annotation (unknown absorbs an entire union).
function lookup(checker, fn) {
    const params = parameters(fn);
    const values = [];
    let fallback;
    let invalid = false;
    function returned(expression) {
        const node = unwrap(expression);
        if (ts.isConditionalExpression(node)) {
            returned(node.whenTrue);
            returned(node.whenFalse);
            return;
        }
        if (ts.isBinaryExpression(node) && node.operatorToken.kind === K.QuestionQuestionToken) {
            returned(node.left);
            returned(node.right);
            return;
        }
        let source = node;
        if (ts.isIdentifier(node)) {
            const declaration = checker.getSymbolAtLocation(node)?.valueDeclaration;
            if (params.includes(declaration)) {
                if (fallback && fallback !== declaration) invalid = true;
                fallback = declaration;
                return;
            }
            if (
                declaration &&
                ts.isVariableDeclaration(declaration) &&
                declaration.initializer &&
                declaration.parent.flags & ts.NodeFlags.Const
            )
                source = unwrap(declaration.initializer);
        }
        if (!ts.isElementAccessExpression(source)) invalid = true;
        else values.push(node);
    }
    function visit(node) {
        if (ts.isFunctionLike(node) || ts.isClassLike(node)) return;
        if (ts.isReturnStatement(node)) {
            if (node.expression) returned(node.expression);
            else invalid = true;
        } else ts.forEachChild(node, visit);
    }
    if (ts.isBlock(fn.body)) visit(fn.body);
    else returned(fn.body);
    if (invalid || !values.length || !fallback?.type || fallback.dotDotDotToken || fallback.questionToken || fallback.initializer) return;

    const domain = new Set();
    for (const node of values) {
        const type = checker.getNonNullableType(checker.getTypeAtLocation(node));
        for (const part of type.isUnion() ? type.types : [type]) {
            if (part.flags & ts.TypeFlags.StringLike) domain.add('string');
            else if (part.flags & ts.TypeFlags.NumberLike) domain.add('number');
            else if (part.flags & ts.TypeFlags.BooleanLike) domain.add('boolean');
            else return;
        }
    }
    if (!domain.size) return;
    const text = [...domain].join(' | ');
    const edits = [];
    const index = params.indexOf(fallback);
    for (const signature of relatedSignatures(fn, checker)) {
        if (signature.getSourceFile() !== fn.getSourceFile() || parameters(signature).length !== params.length) return;
        const arg = parameters(signature)[index].type;
        if (!arg) return;
        // Keep distinct sentinels and explicitly optional defaults intact.
        if (arg.kind !== K.UnknownKeyword && !domain.has(arg.getText()) && arg.getText() !== text) return;
        if (arg.getText() !== text) edits.push([arg.getStart(), arg.end, text]);
        const result = signature.type;
        if (result?.kind === K.UnknownKeyword) edits.push([result.getStart(), result.end, text]);
    }
    if (edits.length) return { file: fn.getSourceFile(), name: 'indexed fallback at ' + fn.getStart(), edits };
}

export function lookupParameters(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        const changed = new Set();
        walk(file, (fn) => {
            if (!ts.isFunctionLike(fn) || !fn.body || fn.asteriskToken || fn.typeParameters || !fn.parameters.length) return;
            if (
                !fn.parameters.some(
                    (p) => p.type && [K.UnknownKeyword, K.NumberKeyword, K.StringKeyword, K.BooleanKeyword].includes(p.type.kind)
                )
            )
                return;
            const group = lookup(checker, fn);
            if (!group || group.edits.some(([start]) => changed.has(start))) return;
            for (const [start] of group.edits) changed.add(start);
            groups.push(group);
        });
    }
    return groups;
}
