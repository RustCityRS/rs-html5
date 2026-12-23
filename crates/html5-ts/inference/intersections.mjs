import { identifier, ts, walk } from './compiler.mjs';

function ungroup(node) {
    while (ts.isParenthesizedTypeNode(node)) node = node.type;
    return node;
}

function outer(node) {
    while (ts.isParenthesizedTypeNode(node.parent)) node = node.parent;
    return node;
}

// Inferred stacks are frequently written as number[]. The actual storage
// may be an Int32Array. It supports indexed access and length, not the whole
// mutable Array contract. Check the observed operations before dropping it.
function indexed(checker, actual, expected) {
    if (!checker.isArrayType(expected)) return false;
    const symbol = actual.getSymbol();
    if (!symbol || !/^(?:Uint8Clamped|(?:Int|Uint)(?:8|16|32)|Float(?:32|64)|BigInt64|BigUint64)Array$/.test(symbol.name)) return false;
    if (!symbol.declarations?.some((d) => d.getSourceFile().isDeclarationFile)) return false;
    const element = checker.getIndexTypeOfType(actual, ts.IndexKind.Number);
    const required = checker.getIndexTypeOfType(expected, ts.IndexKind.Number);
    return element && required && checker.isTypeAssignableTo(element, required);
}

function compatible(checker, slot, base) {
    if (!(base.flags & ts.TypeFlags.Object)) return false;
    for (const member of slot.decl.members) {
        const key = member.name.text;
        const property = checker.getPropertyOfType(base, key);
        if (!property || (!member.questionToken && property.flags & ts.SymbolFlags.Optional)) return false;
        const actual = checker.getTypeOfPropertyOfType(base, key);
        const expected = checker.getTypeOfPropertyOfType(slot.type, key);
        if (!actual || !expected || actual.flags & (ts.TypeFlags.Any | ts.TypeFlags.Never)) return false;
        if (checker.isTypeAssignableTo(actual, expected)) continue;
        if (!indexed(checker, actual, expected)) return false;
        slot.indexed.add(key);
    }
    return true;
}

function evidence(checker, slot, node, declarations) {
    const ref = outer(node);
    const parent = ref.parent;
    if (!ts.isIntersectionTypeNode(parent)) {
        // A parameter on a separate API surface may have callers in another
        // module. A local intersection cannot justify narrowing that contract.
        if (!ts.isParameter(parent) || ts.findAncestor(parent, (n) => ts.isInterfaceDeclaration(n))) return false;
        slot.plain.push(ref);
        return true;
    }
    if (parent.types.length !== 2) return false;
    const base = ungroup(parent.types.find((part) => part !== ref));
    if (!ts.isTypeReferenceNode(base) || !ts.isIdentifier(base.typeName)) return false;
    if (declarations.has(checker.getSymbolAtLocation(base.typeName))) return false;
    const type = checker.getTypeFromTypeNode(base);
    if (type === slot.type || (slot.base && (slot.base.type !== type || slot.base.text !== base.getText()))) return false;
    if (!slot.base) {
        if (!compatible(checker, slot, type)) return false;
        slot.base = { type, node: base, text: base.getText() };
    }
    slot.mixed.push(parent);
    return true;
}

function indexedUse(node, slot) {
    const access = node.parent;
    if (!(ts.isPropertyAccessExpression(access) || ts.isElementAccessExpression(access)) || access.expression !== node) return true;
    if (ts.isElementAccessExpression(access) && !ts.isStringLiteralLike(access.argumentExpression)) return false;
    const key = ts.isPropertyAccessExpression(access) ? access.name.text : access.argumentExpression.text;
    if (key && !slot.indexed.has(key)) return true;
    const op = access.parent;
    return (
        (ts.isElementAccessExpression(op) && op.expression === access) ||
        (ts.isPropertyAccessExpression(op) && op.expression === access && op.name.text === 'length')
    );
}

function assignments(checker, file, slots) {
    const parameters = new Map();
    const names = new Set();
    const plainTypes = new Map();
    for (const slot of slots) {
        if (slot.plain.length) plainTypes.set(slot.type, slot);
        if (!slot.indexed.size) continue;
        for (const ref of [...slot.plain, ...slot.mixed]) {
            const decl = outer(ref).parent;
            if (!ts.isParameter(decl) || !ts.isIdentifier(decl.name)) {
                slot.invalid = true;
                continue;
            }
            const symbol = checker.getSymbolAtLocation(decl.name);
            if (symbol) {
                parameters.set(symbol, slot);
                names.add(decl.name.text);
            }
        }
    }
    if (!parameters.size && !plainTypes.size) return;
    walk(file, (node) => {
        if (identifier(node) && names.has(node.text)) {
            const slot = parameters.get(checker.getSymbolAtLocation(node));
            if (slot && !indexedUse(node, slot)) slot.invalid = true;
        }
        if (!ts.isCallExpression(node) || (!plainTypes.size && !node.arguments.some((arg) => ts.isIdentifier(arg) && names.has(arg.text))))
            return;
        const params = checker.getResolvedSignature(node)?.parameters;
        if (!params) return;
        for (const [i, arg] of node.arguments.entries()) {
            const param = params[i];
            if (!param) continue;
            const expected = checker.getTypeOfSymbolAtLocation(param, node);
            const slot = plainTypes.get(expected);
            // A helper can explicitly demand Array operations from the old
            // intersection. Its call must still accept the concrete object.
            if (!slot && ts.isIdentifier(arg)) {
                const source = parameters.get(checker.getSymbolAtLocation(arg));
                if (
                    source &&
                    !(expected.isIntersection() && expected.types.includes(source.type)) &&
                    !checker.isTypeAssignableTo(source.base.type, expected)
                )
                    source.invalid = true;
            }
            if (!slot) continue;
            const actual = checker.getTypeAtLocation(arg);
            if (actual === slot.type) continue;
            if (actual === slot.base.type || (actual.isIntersection() && actual.types.includes(slot.base.type))) slot.confirmed = true;
            else slot.invalid = true;
        }
    });
}

function collect(checker, file) {
    const declarations = new Map();
    for (const decl of file.statements) {
        if (
            !ts.isInterfaceDeclaration(decl) ||
            decl.modifiers ||
            decl.typeParameters ||
            decl.heritageClauses ||
            !decl.members.length ||
            !/(?:Options\d*|Arg\d+)$/.test(decl.name.text)
        )
            continue;
        if (!decl.members.every((m) => ts.isPropertySignature(m) && ts.isIdentifier(m.name))) continue;
        const symbol = checker.getSymbolAtLocation(decl.name);
        if (symbol?.declarations?.length !== 1) continue;
        declarations.set(symbol, { decl, type: checker.getDeclaredTypeOfSymbol(symbol), mixed: [], plain: [], indexed: new Set() });
    }
    if (!declarations.size) return [];
    const module = checker.getSymbolAtLocation(file);
    if (module) {
        for (const item of checker.getExportsOfModule(module)) {
            const symbol = item.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(item) : item;
            const slot = declarations.get(symbol);
            if (slot) slot.invalid = true;
        }
    }
    const names = new Set([...declarations.values()].map((slot) => slot.decl.name.text));
    walk(file, (node) => {
        if (!ts.isIdentifier(node) || !names.has(node.text)) return;
        const slot = declarations.get(checker.getSymbolAtLocation(node));
        if (!slot || node === slot.decl.name || slot.invalid) return;
        const ref = node.parent;
        if (!ts.isTypeReferenceNode(ref) || ref.typeName !== node || ref.typeArguments || !evidence(checker, slot, ref, declarations))
            slot.invalid = true;
    });
    const slots = [...declarations.values()].filter((s) => s.base && !s.invalid);
    assignments(checker, file, slots);
    const changes = [];
    for (const slot of slots) {
        const { base, decl, plain, mixed } = slot;
        if (slot.invalid) continue;
        if (plain.length) {
            // Plain helper parameters need both consistent caller evidence
            // and the same in-scope binding as the intersected parameters.
            if (!slot.confirmed || base.node.typeArguments) continue;
            const symbol = checker.getSymbolAtLocation(base.node.typeName);
            if (plain.some((ref) => checker.resolveName(base.text, ref, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, true) !== symbol))
                continue;
        }
        const edits = [[decl.getStart(), decl.end, '']];
        for (const ref of [...mixed, ...plain]) edits.push([ref.getStart(), ref.end, base.text]);
        changes.push({ file, name: decl.name.text + ' -> ' + base.text, edits });
    }
    return changes;
}

export function intersections(program, files) {
    const checker = program.getTypeChecker();
    return files.flatMap((file) => (file.text.includes('&') ? collect(checker, file) : []));
}
