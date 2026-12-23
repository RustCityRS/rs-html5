import { ts, walk } from './compiler.mjs';

// Some required members are supplied by a prototype, registration callback
// or decoder. Keep strict property checking on for every ordinary constructor
// write. TypeScript can follow those writes, but not the later entry points.
export function fieldInitialization(program, files) {
    const changes = [];
    const checker = program.getTypeChecker();
    for (const file of files) {
        if (!file.text.includes('class ') && !file.text.includes('as number | undefined as number')) continue;
        const fields = new Map(),
            edits = [];
        walk(file, (n) => {
            // Older revisions can widen a packet length before immediately
            // narrowing the very same value back to its proven number type.
            if (
                ts.isAsExpression(n) &&
                n.type.kind === ts.SyntaxKind.NumberKeyword &&
                ts.isAsExpression(n.expression) &&
                ts.isIdentifier(n.expression.expression) &&
                checker.getTypeAtLocation(n.expression.expression) === checker.getNumberType() &&
                ts.isUnionTypeNode(n.expression.type) &&
                n.expression.type.types.every((t) => [ts.SyntaxKind.NumberKeyword, ts.SyntaxKind.UndefinedKeyword].includes(t.kind))
            ) {
                edits.push([n.getStart(), n.end, n.expression.expression.text]);
            }
            if (
                ts.isPropertyDeclaration(n) &&
                !n.questionToken &&
                !n.exclamationToken &&
                !n.initializer &&
                n.type &&
                ts.isIdentifier(n.name) &&
                !(ts.getCombinedModifierFlags(n) & ts.ModifierFlags.Static)
            )
                fields.set(n.name.getStart(), n);
        });
        if (fields.size)
            for (const d of program.getSemanticDiagnostics(file)) {
                if (d.code !== 2564) continue;
                const field = fields.get(d.start);
                if (field) edits.push([field.name.end, field.name.end, '!']);
            }
        if (edits.length) changes.push({ file, edits });
    }
    return changes;
}
