import { dirname, relative } from 'node:path';
import { K, ts, walk } from './compiler.mjs';

function members(file) {
    return file.statements.filter(ts.isInterfaceDeclaration).flatMap((decl) => [...decl.members]);
}

// A registry whose add method returns the input preserves the concrete
// settings object. Its local getID-only parameter is not the public result.
export function registryEntries(program, files) {
    const checker = program.getTypeChecker();
    const passthrough = new Set();
    const groups = [];
    const fields = new Map();
    const registries = new Map();
    for (const file of files) {
        // These methods come directly from object lifting, before formatting.
        // Let the syntax tree handle whitespace and comments around "add".
        if (!file.text.includes('add')) continue;
        walk(file, (fn) => {
            if (!ts.isMethodDeclaration(fn) || fn.name.text !== 'add' || fn.parameters.length !== 1 || !fn.body) return;
            const parameter = fn.parameters[0];
            const last = fn.body.statements.at(-1);
            if (
                !last ||
                !ts.isReturnStatement(last) ||
                !last.expression ||
                !ts.isIdentifier(last.expression) ||
                checker.getSymbolAtLocation(last.expression)?.valueDeclaration !== parameter
            )
                return;
            let different = false;
            walk(fn.body, (node) => {
                if (
                    (ts.isReturnStatement(node) && node !== last) ||
                    (ts.isIdentifier(node) &&
                        ts.isAssignmentTarget(node) &&
                        checker.getSymbolAtLocation(node)?.valueDeclaration === parameter)
                )
                    different = true;
            });
            if (different || !ts.isObjectLiteralExpression(fn.parent)) return;
            const owner = checker.getContextualType(fn.parent);
            const api = owner?.getProperty('add')?.valueDeclaration?.type;
            if (
                !api ||
                !ts.isFunctionTypeNode(api) ||
                !ts.isTypeLiteralNode(api.type) ||
                api.parameters.length !== 1 ||
                !api.parameters[0].type ||
                !ts.isTypeReferenceNode(api.parameters[0].type) ||
                api.getSourceFile() !== file
            )
                return;
            passthrough.add(api);
            const type = api.parameters[0].type.getText();
            const edits = [[api.type.getStart(), api.type.end, type]];
            if (parameter.type && parameter.type.getText() !== type) edits.push([parameter.type.getStart(), parameter.type.end, type]);
            groups.push({ file, name: 'registry result', edits });
        });
    }
    for (const file of files) {
        const changes = new Map();
        for (const statement of file.statements) {
            if (!ts.isExpressionStatement(statement) || !ts.isBinaryExpression(statement.expression)) continue;
            const { left, right, operatorToken } = statement.expression;
            if (
                operatorToken.kind !== K.EqualsToken ||
                !ts.isPropertyAccessExpression(left) ||
                !ts.isCallExpression(right) ||
                right.arguments.length !== 1 ||
                !passthrough.has(checker.getResolvedSignature(right)?.declaration)
            )
                continue;
            const type = checker.getSymbolAtLocation(left.name)?.valueDeclaration?.type;
            if (!type || !ts.isTypeLiteralNode(type) || type.getSourceFile() !== file) continue;
            const input = checker.getTypeAtLocation(right.arguments[0]);
            if (!input.symbol || !checker.isTypeAssignableTo(input, checker.getTypeFromTypeNode(type))) continue;
            const text = checker.typeToString(input, type, ts.TypeFormatFlags.NoTruncation);
            if (ts.isIdentifierText(text, ts.ScriptTarget.Latest)) {
                changes.set(type, [type.getStart(), type.end, text]);
                fields.set(type, type.getText());
                const owner = checker.getTypeAtLocation(left.expression);
                const literal = type.parent.parent;
                if (ts.isTypeLiteralNode(literal)) {
                    if (!registries.has(owner)) registries.set(owner, { file, literal, types: new Set(), missing: new Set() });
                    registries.get(owner).types.add(text);
                }
            }
        }
        if (changes.size) groups.push({ file, name: 'registered constants', edits: [...changes.values()] });
    }
    // A mutable selection can be initialized with a concrete constant and
    // later receive an option implementing only the prior structural contract.
    if (fields.size)
        for (const file of files) {
            if (!file.text.includes('let ') && !file.text.includes(' as typeof ')) continue;
            walk(file, (node) => {
                // Some builds consult optional entries absent from their own
                // registry. Keep their absence explicit on the registry itself.
                if (
                    ts.isPropertyAccessExpression(node) &&
                    ts.isParenthesizedExpression(node.expression) &&
                    ts.isCallExpression(node.parent)
                ) {
                    const cast = ts.skipParentheses(node.expression);
                    if (!ts.isAsExpression(cast) || !ts.isIntersectionTypeNode(cast.type)) return;
                    const owner = checker.getTypeAtLocation(cast.expression);
                    const registry = registries.get(owner);
                    if (!registry || owner.getProperty(node.name.text) || checker.getTypeAtLocation(node).flags !== ts.TypeFlags.Unknown)
                        return;
                    if (node.parent.arguments.includes(node)) registry.missing.add(node.name.text);
                    return;
                }
                if (
                    !ts.isVariableDeclaration(node) ||
                    node.type ||
                    !(node.parent.flags & ts.NodeFlags.Let) ||
                    !node.initializer ||
                    !ts.isPropertyAccessExpression(node.initializer)
                )
                    return;
                const type = checker.getSymbolAtLocation(node.initializer.name)?.valueDeclaration?.type;
                if (fields.has(type))
                    groups.push({
                        file,
                        name: 'mutable registry selection',
                        edits: [[node.name.end, node.name.end, ': ' + fields.get(type)]]
                    });
            });
        }
    for (const { file, literal, types, missing } of registries.values()) {
        if (types.size !== 1 || !missing.size) continue;
        const [type] = types;
        const start = literal.getStart() + 1;
        groups.push({
            file,
            name: 'optional registry entries',
            edits: [[start, start, [...missing].map((key) => key + '?: ' + type + ';').join('\n')]]
        });
    }
    return groups;
}

// The optional fetch flag and readiness priority are forwarded to the
// request queue. The public API must also support clients that omit them.
export function resourceContracts(program, files) {
    const file = files.find((f) => f.fileName.endsWith('/Js5ResourceProvider.ts'));
    if (!file) return [];
    const api = members(file).find(
        (m) =>
            m.name?.text === 'getFile' &&
            m.type &&
            ts.isFunctionTypeNode(m.type) &&
            m.type.parameters.length === 6 &&
            m.type.type.getText().includes('Packet')
    );
    if (!api) return [];
    const edits = [];
    function optional(p) {
        if (p && !p.questionToken && !p.initializer && !p.dotDotDotToken) edits.push([p.name.end, p.name.end, '?']);
    }
    const archive = api.type.parameters[0].type.getText();
    for (const member of api.parent.members) {
        const fn = member.type;
        if (!fn || !ts.isFunctionTypeNode(fn) || fn.parameters[0]?.type?.getText() !== archive) continue;
        if (fn.parameters.at(-1).type?.kind !== K.BooleanKeyword) continue;
        if (member === api) optional(fn.parameters[5]);
        else if ([4, 5].includes(fn.parameters.length) && fn.type.getText().includes('boolean')) {
            optional(fn.parameters.at(-2));
            optional(fn.parameters.at(-1));
        }
    }
    walk(file, (node) => {
        if (
            !ts.isBinaryExpression(node) ||
            node.operatorToken.kind !== K.EqualsToken ||
            !ts.isPropertyAccessExpression(node.left) ||
            node.left.name.text !== 'getFile' ||
            !ts.isArrowFunction(node.right) ||
            node.right.parameters.length !== 6
        )
            return;
        if (program.getTypeChecker().getSymbolAtLocation(node.left.name)?.valueDeclaration === api) optional(node.right.parameters[5]);
    });
    return edits.length ? [{ file, name: 'resource provider arguments', edits }] : [];
}

// Follow the captured provider, not an obfuscated getter name. A public
// getter can only promise an initialized provider when the factory rejects
// a missing option before it publishes the list.
export function resourceGetters(program, files) {
    const provider = files.find((f) => f.fileName.endsWith('/Js5ResourceProvider.ts'));
    if (!provider) return [];
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        if (file === provider || !file.text.includes('js5ResourceProvider')) continue;
        const slots = new Map();
        const inputs = new Set();
        walk(file, (node) => {
            if (ts.isPropertyAssignment(node) && node.name.text === 'js5ResourceProvider' && ts.isIdentifier(node.initializer)) {
                const type = checker.getNonNullableType(checker.getTypeAtLocation(node.initializer));
                const decl = type.symbol?.valueDeclaration ?? type.symbol?.declarations?.[0];
                if (
                    decl &&
                    ts.isInterfaceDeclaration(decl) &&
                    !decl.modifiers &&
                    decl.getSourceFile() === file &&
                    decl.name.text.endsWith('Options') &&
                    decl.members.length &&
                    decl.members.every((m) => members(provider).some((v) => v.name?.text === m.name?.text))
                )
                    inputs.add(type.symbol);
            }
            if (
                !ts.isBinaryExpression(node) ||
                node.operatorToken.kind !== K.EqualsToken ||
                !ts.isPropertyAccessExpression(node.right) ||
                node.right.name.text !== 'js5ResourceProvider'
            )
                return;
            const guard = ts.findAncestor(node, ts.isIfStatement);
            if (!guard?.elseStatement || !ts.isBlock(guard.elseStatement) || !guard.elseStatement.statements.some(ts.isThrowStatement))
                return;
            const required = (test) => {
                if (!ts.isBinaryExpression(test)) return false;
                if (test.operatorToken.kind === K.AmpersandAmpersandToken) return required(test.left) || required(test.right);
                return (
                    test.operatorToken.kind === K.ExclamationEqualsEqualsToken &&
                    test.left.getText() === node.right.getText() &&
                    test.right.kind === K.NullKeyword
                );
            };
            if (node.pos < guard.thenStatement.pos || node.end > guard.thenStatement.end || !required(guard.expression)) return;
            const left = ts.skipOuterExpressions(node.left);
            if (!ts.isIdentifier(left)) return;
            const symbol = checker.getSymbolAtLocation(left);
            if (symbol) slots.set(symbol, node);
        });
        if (!slots.size && !inputs.size) continue;
        const edits = [];
        const used = new Set();
        walk(file, (node) => {
            if (ts.isTypeReferenceNode(node) && inputs.has(checker.getSymbolAtLocation(node.typeName))) {
                edits.push([node.getStart(), node.end, 'typeof Js5ResourceProvider']);
                return;
            }
            if (
                (!ts.isMethodDeclaration(node) && !ts.isArrowFunction(node)) ||
                node.parameters.length ||
                node.body?.statements?.length !== 1
            )
                return;
            const statement = node.body.statements[0];
            if (
                !ts.isReturnStatement(statement) ||
                !statement.expression ||
                !ts.isIdentifier(statement.expression) ||
                !slots.has(checker.getSymbolAtLocation(statement.expression))
            )
                return;
            const property = ts.isObjectLiteralExpression(node.parent)
                ? checker.getContextualType(node.parent)?.getProperty(node.name.text)
                : ts.isBinaryExpression(node.parent) && ts.isPropertyAccessExpression(node.parent.left)
                  ? checker.getSymbolAtLocation(node.parent.left.name)
                  : undefined;
            const type = property?.valueDeclaration?.type;
            if (
                !type ||
                !ts.isFunctionTypeNode(type) ||
                type.getSourceFile() !== file ||
                !/\b(?:getFile|Js5ResourceProvider)\b/.test(type.type.getText())
            )
                return;
            edits.push([type.type.getStart(), type.type.end, 'typeof Js5ResourceProvider']);
            used.add(checker.getSymbolAtLocation(statement.expression));
        });
        for (const slot of used) {
            const assignment = slots.get(slot);
            const decl = slot.valueDeclaration;
            const input = checker.getSymbolAtLocation(assignment.right.name)?.valueDeclaration?.type;
            if (!decl?.type || !input || input.getSourceFile() !== file) continue;
            edits.push([decl.type.getStart(), decl.type.end, 'typeof Js5ResourceProvider | null']);
            edits.push([assignment.left.getStart(), assignment.left.end, slot.name]);
            edits.push([input.getStart(), input.end, 'typeof Js5ResourceProvider']);
        }
        if (!edits.length) continue;
        let path = relative(dirname(file.fileName), provider.fileName).replaceAll('\\', '/').replace(/\.ts$/, '');
        if (!path.startsWith('.')) path = './' + path;
        const existing = checker.resolveName('Js5ResourceProvider', file, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true);
        groups.push({
            file,
            name: 'resource provider getter',
            edits,
            dependency: existing ? undefined : { name: 'Js5ResourceProvider', path }
        });
    }
    return groups;
}
