import { ts, K, walk } from './compiler.mjs';

// A map initialized to {} and only read through keys is not an array.
// JS converts object keys with a string hint. Preserve that conversion
// explicitly for classes which implement their own string representation.
export function keyedObjects(program, files, returns = new Map()) {
    const c = program.getTypeChecker(),
        groups = [];
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes('Record<number,')) continue;
        const fields = new Map();
        walk(file, (n) => {
            if (
                !ts.isPropertyDeclaration(n) ||
                !n.type ||
                n.initializer ||
                !ts.isArrayTypeNode(n.type) ||
                n.type.elementType.kind !== K.UnknownKeyword ||
                !ts.isIdentifier(n.name)
            )
                return;
            fields.set(c.getSymbolAtLocation(n.name), { n, edits: [], writes: 0, keys: 0 });
        });
        if (!fields.size) continue;
        walk(file, (n) => {
            if (!ts.isPropertyAccessExpression(n)) return;
            const entry = fields.get(c.getSymbolAtLocation(n.name));
            if (!entry || entry.invalid) return;
            let value = n;
            while (ts.isParenthesizedExpression(value.parent) || ts.isAsExpression(value.parent)) value = value.parent;
            const p = value.parent;
            if (
                ts.isBinaryExpression(p) &&
                p.left === value &&
                p.operatorToken.kind === K.EqualsToken &&
                ts.isObjectLiteralExpression(p.right) &&
                !p.right.properties.length
            ) {
                if (value === n || !ts.isAsExpression(ts.skipParentheses(value)) || !value.getText().includes('Record<number,')) {
                    entry.invalid = true;
                    return;
                }
                entry.writes++;
                entry.edits.push([value.getStart(), value.end, n.getText()]);
            } else if (ts.isElementAccessExpression(p) && p.expression === n) {
                const index = ts.skipParentheses(p.argumentExpression);
                if (!ts.isAsExpression(index)) return;
                const key = index.expression;
                const local = c.getSymbolAtLocation(key)?.valueDeclaration;
                const call = local && ts.isVariableDeclaration(local) && local.parent.flags & ts.NodeFlags.Const && local.initializer;
                const getter = call && ts.isCallExpression(call) && c.getResolvedSignature(call)?.declaration;
                const type = returns.get(getter) ?? c.getTypeAtLocation(key);
                const parts = ts.isIntersectionTypeNode(index.type) ? index.type.types : [index.type];
                if (
                    !parts.some((t) => t.kind === K.NumberKeyword) ||
                    !parts.every((t) => ts.isTypeQueryNode(t) || t.kind === K.NumberKeyword)
                )
                    return;
                if (type.flags & (ts.TypeFlags.StringLike | ts.TypeFlags.NumberLike))
                    entry.edits.push([index.getStart(), index.end, key.getText()]);
                else if (
                    ts.isIdentifier(key) &&
                    type.flags & ts.TypeFlags.Object &&
                    type
                        .getProperty('toString')
                        ?.declarations?.some(
                            (d) => ts.isMethodDeclaration(d) && d.body && !d.parameters.length && d.type?.kind === K.StringKeyword
                        ) &&
                    c
                        .resolveName('String', index, ts.SymbolFlags.Value, false)
                        ?.declarations?.every((d) => d.getSourceFile().isDeclarationFile)
                )
                    entry.edits.push([index.getStart(), index.end, 'String(' + key.getText() + ')']);
                else return;
                entry.keys++;
            } else if (!ts.isForInStatement(p) || p.expression !== n) entry.invalid = true;
        });
        for (const { n, edits, writes, invalid, keys } of fields.values()) {
            if (!invalid && writes && keys)
                groups.push({ file, edits: [[n.type.getStart(), n.type.end, 'Record<string, unknown>'], ...edits] });
        }
    }
    return groups;
}
