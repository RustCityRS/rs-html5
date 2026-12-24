import { ts, walk } from './compiler.mjs';

// TypeScript recognises the string keys of a for-in loop as valid numeric
// indices when the lookup is on the exact same array or numeric dictionary.
// Leave the key untouched. Converting it to a number would change "01".
function loopKey(checker, target, key) {
    if (!ts.isIdentifier(key)) return false;
    const decl = checker.getSymbolAtLocation(key)?.valueDeclaration;
    const loop = decl && ts.isVariableDeclaration(decl) && decl.parent.parent;
    if (!loop || !ts.isForInStatement(loop) || loop.initializer !== decl.parent) return false;
    const source = ts.skipOuterExpressions(loop.expression);
    return ts.isIdentifier(source) && checker.getSymbolAtLocation(source) === target;
}

export function recordAccess(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        if (!file.text.includes('Record<')) continue;
        walk(file, (node) => {
            if (!ts.isAsExpression(node) || !ts.isIntersectionTypeNode(node.type)) return;
            const [query, table, extra] = node.type.types;
            if (extra || !ts.isTypeQueryNode(query) || !ts.isTypeReferenceNode(table) || table.typeName.getText() !== 'Record') return;
            const base = ts.isNonNullExpression(node.expression) ? node.expression.expression : node.expression;
            if (!ts.isIdentifier(base)) return;
            const target = checker.getSymbolAtLocation(base);
            if (!target || checker.getSymbolAtLocation(query.exprName) !== target) return;
            let use = node;
            while (ts.isParenthesizedExpression(use.parent)) use = use.parent;
            const parent = use.parent;
            const type = checker.getTypeAtLocation(node.expression);
            if (ts.isForInStatement(parent) && parent.expression === use) {
                if (!(type.flags & ts.TypeFlags.Object)) return;
            } else if (ts.isElementAccessExpression(parent) && parent.expression === use) {
                const key = parent.argumentExpression;
                const keyType = checker.getTypeAtLocation(key);
                const indexed =
                    checker.getIndexTypeOfType(type, ts.IndexKind.String) ||
                    (checker.getIndexTypeOfType(type, ts.IndexKind.Number) &&
                        (keyType.flags & ts.TypeFlags.NumberLike || loopKey(checker, target, key)));
                if (!indexed && !((keyType.isStringLiteral() || keyType.isNumberLiteral()) && type.getProperty(String(keyType.value))))
                    return;
            } else return;
            if (/\/\*|\/\//.test(use.getText())) return;
            groups.push({ file, edits: [[use.getStart(), use.end, node.expression.getText()]] });
        });
    }
    return groups;
}
