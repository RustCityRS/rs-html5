import { ts, walk } from './compiler.mjs';

// Trace a packet constructed in one module into its options record in
// another. Use the parameter declaration, not a cast on the call site.
export function packetRecords(program, files) {
    const packet = files.find((f) => f.fileName.endsWith('/Packet.ts'));
    if (!packet) return [];
    const checker = program.getTypeChecker();
    const declaration = (node) => checker.getSymbolAtLocation(node)?.valueDeclaration;
    const inputs = new Map();
    for (const source of files) {
        if (!source.text.includes('packet: Packet(')) continue;
        walk(source, (n) => {
            if (!ts.isPropertyAssignment(n) || n.name.getText() !== 'packet' || !ts.isCallExpression(n.initializer)) return;
            const producer = checker.getTypeAtLocation(n.initializer).getSymbol();
            if (producer?.name !== 'Packet' || !producer.declarations.some((d) => d.getSourceFile() === packet)) return;
            const call = n.parent.parent;
            if (!ts.isCallExpression(call) || call.arguments[0] !== n.parent) return;
            const parameter = checker.getResolvedSignature(call)?.declaration?.parameters[0];
            if (!parameter?.type) return;
            const field = checker.getTypeAtLocation(parameter).getProperty('packet')?.valueDeclaration;
            if (!field?.type || !ts.isTypeLiteralNode(field.type) || !field.type.members.some((m) => m.name?.getText() === 'getData'))
                return;
            const file = field.getSourceFile();
            if (
                !files.includes(file) ||
                !file.statements.some((s) => ts.isImportDeclaration(s) && s.moduleSpecifier.text.endsWith('/Packet'))
            )
                return;
            if (!inputs.has(file)) inputs.set(file, new Set());
            inputs.get(file).add(field);
        });
    }
    const changes = [];
    for (const [file, fields] of inputs) {
        const edits = [...fields].map(({ type }) => [type.getStart(), type.end, 'Packet']);
        walk(file, (n) => {
            if (!ts.isAsExpression(n) || !ts.isCallExpression(n.expression) || !ts.isPropertyAccessExpression(n.expression.expression))
                return;
            const access = n.expression.expression;
            const alias = declaration(access.expression)?.initializer;
            if (!alias || !ts.isPropertyAccessExpression(alias) || !fields.has(declaration(alias.name))) return;
            if (
                (access.name.text === 'getData' && n.type.getText() === 'ArrayBuffer') ||
                (access.name.text === 'getArray' &&
                    (n.type.getText().startsWith('Uint8Array') ||
                        ts.isElementAccessExpression(ts.isParenthesizedExpression(n.parent) ? n.parent.parent : n.parent)))
            )
                edits.push([n.expression.end, n.end, '']);
        });
        changes.push({ file, edits });
    }
    return changes;
}
