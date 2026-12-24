import { ts } from './compiler.mjs';

// A constructor result sometimes has both a declared record and a cast
// repeating that same record on the local being built. Publish that real
// result once, including optional keys written only by a branch.
export function recordResult(checker, files, fields) {
    if (fields.length < 2) return;
    const matches = [];
    for (const file of files) {
        if (!file.text.includes(fields[0].name)) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || !cls.name || cls.typeParameters) continue;
            for (const fn of cls.members) {
                if (
                    !ts.isMethodDeclaration(fn) ||
                    !fn.body ||
                    !fn.type ||
                    !ts.isTypeLiteralNode(fn.type) ||
                    fn.type.members.length !== fields.length
                )
                    continue;
                const last = fn.body.statements.at(-1);
                if (!last || !ts.isReturnStatement(last) || !last.expression || !ts.isIdentifier(last.expression)) continue;
                const d = checker.getSymbolAtLocation(last.expression)?.valueDeclaration;
                if (
                    !d ||
                    !ts.isVariableDeclaration(d) ||
                    d.type ||
                    !d.initializer ||
                    d.parent.parent.parent !== fn.body ||
                    !ts.isAsExpression(d.initializer)
                )
                    continue;
                const cast = d.initializer;
                if (
                    !ts.isTypeLiteralNode(cast.type) ||
                    !ts.isObjectLiteralExpression(cast.expression) ||
                    cast.type.members.length !== fields.length
                )
                    continue;
                if (
                    !fields.every((f) =>
                        [fn.type, cast.type].every((t) =>
                            t.members.some(
                                (m) =>
                                    ts.isPropertySignature(m) &&
                                    m.name.text === f.name &&
                                    m.type &&
                                    checker.getTypeFromTypeNode(m.type) === f.candidate.type
                            )
                        )
                    )
                )
                    continue;
                const name = cls.name.text + 'Result';
                if (checker.resolveName(name, cls, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, true)) continue;
                const members = [];
                for (const m of cast.type.members) {
                    const field = fields.find((f) => f.name === m.name.text);
                    const prefix = m.getFullText().slice(0, m.getLeadingTriviaWidth());
                    members.push(prefix + field.name + (field.optional ? '?' : '') + ': ' + m.type.getText() + ';');
                }
                const text = '\nexport type ' + name + ' = {' + members.join('\n') + '\n};\n';
                const edits = [
                    [cls.pos, cls.pos, text],
                    [fn.type.getStart(), fn.type.end, name],
                    [d.name.end, d.name.end, ': ' + name],
                    [cast.expression.end, cast.end, '']
                ];
                matches.push({ file, edits, candidate: { type: checker.getTypeFromTypeNode(fn.type), file, name, kind: 'instance' } });
            }
        }
    }
    if (matches.length === 1) return matches[0];
}
