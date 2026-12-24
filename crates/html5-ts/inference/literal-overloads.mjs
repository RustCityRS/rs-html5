import { K, ts, walk } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const variable = (checker, n) => {
    const d = checker.getSymbolAtLocation(raw(n))?.valueDeclaration;
    if (d && ts.isVariableDeclaration(d) && d.initializer && !d.type && ts.isIdentifier(d.name) && d.parent.flags & ts.NodeFlags.Const)
        return d;
};

// A nullable list is dereferenced unconditionally in the next for test.
// Recover the real key type before removing an incorrect numeric view.
// A table populated by string keys is a dictionary, not an array.
function keys(checker, block, object, result, edits) {
    const tables = new Set();
    for (const [i, s] of block.statements.entries()) {
        if (!ts.isVariableStatement(s) || s.declarationList.declarations.length !== 1) continue;
        const [d] = s.declarationList.declarations;
        const call = d.initializer;
        if (!call || d.type || !ts.isCallExpression(call) || call.arguments.length || variable(checker, d.name) !== d) continue;
        const access = call.expression;
        if (!ts.isPropertyAccessExpression(access) || variable(checker, access.expression) !== object) continue;
        const signatures = checker.getTypeOfPropertyOfType(result, access.name.text)?.getCallSignatures();
        if (signatures?.length !== 1 || signatures[0].minArgumentCount) continue;
        const output = signatures[0].getReturnType(),
            list = output.getNonNullableType();
        if (!checker.isArrayType(list) || !(list.getNumberIndexType()?.flags & ts.TypeFlags.String)) continue;
        const loop = block.statements[i + 1];
        if (
            !loop ||
            !ts.isForStatement(loop) ||
            !loop.condition ||
            !ts.isBinaryExpression(loop.condition) ||
            loop.condition.operatorToken.kind !== K.LessThanToken ||
            !ts.isBlock(loop.statement)
        )
            continue;
        const end = loop.condition.right;
        if (
            !ts.isPropertyAccessExpression(end) ||
            end.name.text !== 'length' ||
            variable(checker, end.expression) !== d ||
            !ts.isAsExpression(ts.skipParentheses(end.expression))
        )
            continue;
        const [stmt, extra] = loop.statement.statements;
        if (
            !stmt ||
            extra ||
            !ts.isExpressionStatement(stmt) ||
            !ts.isBinaryExpression(stmt.expression) ||
            stmt.expression.operatorToken.kind !== K.EqualsToken
        )
            continue;
        const { left, right } = stmt.expression;
        if (!ts.isElementAccessExpression(left) || right.kind !== K.TrueKeyword) continue;
        const key = left.argumentExpression;
        if (
            !ts.isElementAccessExpression(key) ||
            variable(checker, key.expression) !== d ||
            !ts.isAsExpression(ts.skipParentheses(key.expression))
        )
            continue;
        if (
            !ts.isIdentifier(key.argumentExpression) ||
            checker.getSymbolAtLocation(key.argumentExpression) !== checker.getSymbolAtLocation(loop.condition.left)
        )
            continue;
        const table = variable(checker, left.expression);
        if (
            !table ||
            table.parent.parent.parent !== block ||
            !ts.isObjectLiteralExpression(table.initializer) ||
            table.initializer.properties.length ||
            !ts.isAsExpression(ts.skipParentheses(left.expression))
        )
            continue;
        if ([access.expression, end.expression, key.expression, left.expression].some((n) => /\/[*/]/.test(n.getText()))) continue;
        edits.push(
            [access.expression.getStart(), access.expression.end, object.name.text],
            [end.expression.getStart(), end.expression.end, d.name.text],
            [key.expression.getStart(), key.expression.end, d.name.text],
            [left.expression.getStart(), left.expression.end, table.name.text]
        );
        tables.add(table);
        if (output !== list) edits.push([call.end, call.end, '!']);
    }
    if (!tables.size) return;
    for (const table of tables) edits.push([table.name.end, table.name.end, ': Record<string, boolean | undefined>']);
    // Reads of fixed keys on the same dictionary can use dot notation.
    walk(block, (node) => {
        if (!ts.isPropertyAccessExpression(node)) return;
        const cast = ts.skipParentheses(node.expression);
        if (!ts.isAsExpression(cast) || !ts.isIdentifier(cast.expression) || !ts.isIntersectionTypeNode(cast.type)) return;
        const table = variable(checker, cast);
        if (!tables.has(table) || /\/[*/]/.test(node.expression.getText())) return;
        const [query, shape, extra] = cast.type.types;
        if (extra || !ts.isTypeQueryNode(query) || variable(checker, query.exprName) !== table || !ts.isTypeLiteralNode(shape)) return;
        const [field, other] = shape.members;
        if (!field || other || field.name?.text !== node.name.text || ![K.BooleanKeyword, K.UnknownKeyword].includes(field.type?.kind))
            return;
        edits.push([node.expression.getStart(), node.expression.end, table.name.text]);
    });
}

// Unknown options can force the general overload instead of the one
// selected by the literal first argument. Require a unique declared match
// and a fallback returning that same product.
export function literalOverloads(program, files) {
    const checker = program.getTypeChecker(),
        groups = [];
    for (const file of files) {
        if (!file.text.includes(' as typeof ')) continue;
        const seen = new Set(),
            positions = new Set();
        walk(file, (n) => {
            if (
                !ts.isVariableDeclaration(n) ||
                !n.initializer ||
                !ts.isIdentifier(n.name) ||
                !ts.isBinaryExpression(n.initializer) ||
                variable(checker, n.name) !== n
            )
                return;
            const init = n.initializer,
                block = n.parent.parent.parent;
            if (!ts.isBlock(block) || init.operatorToken.kind !== K.BarBarToken || !ts.isCallExpression(init.left)) return;
            const call = init.left;
            const [key, options, extra] = call.arguments;
            if (extra || !key || !ts.isStringLiteral(key) || !options || !ts.isIdentifier(options)) return;
            const input = checker.getSymbolAtLocation(options)?.valueDeclaration;
            if (
                !input ||
                !ts.isParameter(input) ||
                input.type?.kind !== K.UnknownKeyword ||
                input.getSourceFile() !== file ||
                seen.has(input)
            )
                return;
            const choices = checker
                .getTypeAtLocation(call.expression)
                .getCallSignatures()
                .filter((sig) => {
                    const p = sig.declaration?.parameters;
                    return (
                        p?.length === 2 &&
                        p[0].type &&
                        ts.isLiteralTypeNode(p[0].type) &&
                        p[0].type.literal.text === key.text &&
                        p[1].type &&
                        ts.isTypeReferenceNode(p[1].type) &&
                        ts.isIdentifier(p[1].type.typeName) &&
                        !p[1].type.typeArguments
                    );
                });
            if (choices.length !== 1) return;
            const sig = choices[0],
                p = sig.declaration.parameters[1],
                result = sig.getReturnType();
            if (
                !checker.isTypeAssignableTo(checker.getTypeAtLocation(init.right), result) ||
                checker.isTypeAssignableTo(checker.getTypeAtLocation(call), result)
            )
                return;
            const symbol = checker.getSymbolAtLocation(p.type.typeName);
            if (!symbol || checker.resolveName(p.type.typeName.text, input, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false) !== symbol)
                return;
            const edits = [
                [input.type.getStart(), input.type.end, p.type.getText() + (p.questionToken && !input.questionToken ? ' | undefined' : '')]
            ];
            keys(checker, block, n, result.getNonNullableType(), edits);
            // Several overloaded products can populate the same dictionary.
            // Submit only one change for any shared declaration and reads.
            if (edits.some(([start]) => positions.has(start))) return;
            for (const [start] of edits) positions.add(start);
            seen.add(input);
            groups.push({ file, edits });
        });
    }
    return groups;
}
