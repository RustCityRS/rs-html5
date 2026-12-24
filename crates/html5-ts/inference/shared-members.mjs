import { ts, walk } from './compiler.mjs';

// Indexed use can infer number[] even when the owner allocates a typed array.
// Only correct the storage type for matching elements, never unknown[].
function storage(checker, actual, expected) {
    if (!checker.isArrayType(expected)) return;
    const index = (type) => checker.getIndexTypeOfType(type, ts.IndexKind.Number);
    const element = index(actual);
    if (!element) return;
    if (checker.isArrayType(actual)) {
        const nested = storage(checker, element, index(expected));
        if (nested) return nested + '[]';
    }
    const symbol = actual.getSymbol();
    if (
        symbol?.declarations?.some((d) => d.getSourceFile().isDeclarationFile) &&
        actual.getProperty('BYTES_PER_ELEMENT') &&
        element === index(expected)
    )
        return symbol.name;
}

function duplicates(checker, param) {
    const type = param.type;
    if (!type || !ts.isIntersectionTypeNode(type) || type.types.length !== 2) return;
    const base = type.types.find(ts.isTypeReferenceNode);
    const extra = type.types.find(ts.isTypeLiteralNode);
    if (!base || !extra) return;
    const owner = checker.getTypeFromTypeNode(base);
    const drop = new Set();
    const buffers = new Map();
    for (const m of extra.members) {
        if (!ts.isPropertySignature(m) || !ts.isIdentifier(m.name) || !m.type || m.modifiers || m.questionToken) continue;
        const key = m.name.text;
        const member = owner.getProperty(key);
        if (!member || member.flags & ts.SymbolFlags.Optional) continue;
        const actual = checker.getTypeOfPropertyOfType(owner, key);
        const expected = checker.getTypeFromTypeNode(m.type);
        if (!actual || actual.flags & (ts.TypeFlags.Any | ts.TypeFlags.Never)) continue;
        if (checker.isTypeAssignableTo(actual, expected)) {
            if (expected.getCallSignatures().length && !checker.isTypeAssignableTo(expected, actual)) continue;
        } else {
            const name = storage(checker, actual, expected);
            if (!name) continue;
            buffers.set(key, { name, expected, field: m });
        }
        drop.add(m);
    }
    if (drop.size) return { type, base, extra, drop, buffers };
}

function collect(file, checker) {
    const slots = new Map();
    walk(file, (node) => {
        if (!ts.isParameter(node) || !node.parent.body || !ts.isIdentifier(node.name)) return;
        const slot = duplicates(checker, node);
        if (slot) slots.set(node, slot);
    });
    if (!slots.size) return [];
    const groups = [];
    const helpers = new Map();
    const forwards = new Map();
    const declaration = (node) => checker.getSymbolAtLocation(node)?.valueDeclaration;
    function forward(from, to) {
        if (!from || !ts.isParameter(from) || !to?.type || to.getSourceFile() !== file) return;
        if (!forwards.has(from)) forwards.set(from, new Set());
        forwards.get(from).add(to);
    }
    // The same helper can be exposed as a property or passed as a callback.
    // Follow those declarations by signature instead of matching field names
    // across unrelated parameters.
    function publish(fn, alias) {
        for (const [i, param] of fn.parameters.entries()) {
            const other = alias.parameters[i];
            forward(param, other);
            if (param.type && ts.isFunctionTypeNode(param.type) && other?.type && ts.isFunctionTypeNode(other.type))
                publish(param.type, other.type);
        }
    }
    walk(file, (node) => {
        if (ts.isPropertyAccessExpression(node) && ts.isIdentifier(node.expression)) {
            const slot = slots.get(declaration(node.expression));
            const buffer = slot?.buffers.get(node.name.text);
            if (!buffer) return;
            const use = node.parent;
            if (
                use.expression === node &&
                (ts.isElementAccessExpression(use) || (ts.isPropertyAccessExpression(use) && use.name.text === 'length'))
            )
                return;
            // Keep real Array contracts, including when the value escapes.
            slot.drop.delete(buffer.field);
            slot.buffers.delete(node.name.text);
        }
        if (
            (ts.isPropertyDeclaration(node) || ts.isVariableDeclaration(node)) &&
            node.type &&
            ts.isFunctionTypeNode(node.type) &&
            node.initializer &&
            ts.isIdentifier(node.initializer)
        ) {
            const sig = checker.getTypeAtLocation(node.initializer).getCallSignatures();
            if (sig.length === 1 && sig[0].declaration) publish(sig[0].declaration, node.type);
        }
        if (!ts.isCallExpression(node)) return;
        for (const [i, arg] of node.arguments.entries()) {
            if (!ts.isIdentifier(arg)) continue;
            const from = declaration(arg);
            const to = checker.getResolvedSignature(node)?.declaration?.parameters[i];
            forward(from, to);
            if (to?.type && ts.isFunctionTypeNode(to.type)) {
                const sig = checker.getTypeAtLocation(arg).getCallSignatures();
                if (sig.length === 1 && sig[0].declaration) publish(to.type, sig[0].declaration);
            }
        }
    });
    for (const [param, slot] of slots) {
        if (slot.buffers.size) helpers.set(param, slot);
    }
    // Iterating the map also visits forwarded inputs added here. accept()
    // checks all callers together, including those in other modules.
    for (const [param, slot] of helpers) {
        for (const next of forwards.get(param) ?? []) if (!helpers.has(next)) helpers.set(next, slot);
    }
    for (const { type, base, extra, drop } of slots.values()) {
        if (!drop.size) continue;
        const edits =
            drop.size === extra.members.length ? [[type.getStart(), type.end, base.getText()]] : [...drop].map((m) => [m.pos, m.end, '']);
        groups.push({ file, edits });
    }
    for (const [param, { buffers }] of helpers) {
        const edits = [];
        const shapes = ts.isUnionTypeNode(param.type) ? param.type.types : [param.type];
        for (const shape of shapes) {
            if (!ts.isTypeLiteralNode(shape)) continue;
            for (const m of shape.members) {
                const buffer = buffers.get(m.name?.text);
                if (buffer && m.type && checker.getTypeFromTypeNode(m.type) === buffer.expected)
                    edits.push([m.type.getStart(), m.type.end, buffer.name]);
            }
        }
        if (edits.length) groups.push({ file, edits });
    }
    return groups;
}

export function sharedMembers(program, files) {
    const checker = program.getTypeChecker();
    return files.flatMap((file) => (file.text.includes('&') ? collect(file, checker) : []));
}
