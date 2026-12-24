import { ts } from './compiler.mjs';

function publicMembers(checker, type, staticSide) {
    const members = new Set();
    for (const property of checker.getPropertiesOfType(type)) {
        const key = property.getName();
        if (key === '__proto__' || key === 'constructor' || key.startsWith('__@') || (staticSide && key === 'prototype')) continue;
        if (
            property.declarations?.some(
                (d) =>
                    (d.name && ts.isPrivateIdentifier(d.name)) ||
                    ts.getCombinedModifierFlags(d) & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected) ||
                    (!staticSide && ts.getCombinedModifierFlags(d) & ts.ModifierFlags.Static)
            )
        )
            continue;
        members.add(key);
    }
    return members;
}

function exportedBindings(checker, files) {
    const bindings = [];
    for (const file of files) {
        const module = checker.getSymbolAtLocation(file);
        if (!module) continue;
        for (const exported of checker.getExportsOfModule(module)) {
            const name = exported.getName();
            if (name === 'default' || !ts.isIdentifierText(name, ts.ScriptTarget.Latest)) continue;
            const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
            // Prefer the defining module over barrel re-exports. A worker
            // must not acquire the client's similarly named implementation.
            if (symbol.declarations?.some((d) => d.getSourceFile() === file)) bindings.push({ file, name, symbol });
        }
    }
    return bindings;
}

function requiredParameters(decl) {
    return decl.typeParameters?.some((p) => !p.default);
}

// A local alias for a library type is still a library type. Inspect the
// resolved object's declarations, not just the public alias's declaration.
function owned(checker, type, files) {
    if (
        !(type.flags & ts.TypeFlags.Object) ||
        type.objectFlags & ts.ObjectFlags.Mapped ||
        type.getCallSignatures().length ||
        type.getConstructSignatures().length ||
        checker.getIndexInfosOfType(type).length
    )
        return false;
    const declarations = type.getSymbol()?.declarations;
    return declarations?.length && declarations.every((d) => files.has(d.getSourceFile()) && !requiredParameters(d));
}

// Index each script independently. A declaration merged with a factory,
// another export alias and a function returning the same type should all
// resolve to the same identity. Equal member lists alone do not imply identity.
export function identities(checker, files, includeValues = false) {
    const local = new Set(files);
    const bindings = exportedBindings(checker, files);
    const byType = new Map();
    const byMember = new Map();
    const candidates = new Set();
    const instances = new Map();

    function add({ file, name }, type, kind) {
        if (byType.has(type) || (kind !== 'static' && !owned(checker, type, local))) return;
        const members = publicMembers(checker, type, kind === 'static');
        if (!members.size) return;
        const candidate = { file, name, type, kind, members };
        candidates.add(candidate);
        byType.set(type, candidate);
        for (const key of members) {
            if (!byMember.has(key)) byMember.set(key, new Set());
            byMember.get(key).add(candidate);
        }
    }

    for (const binding of bindings) {
        const { symbol, name } = binding;
        if (!(symbol.flags & (ts.SymbolFlags.Class | ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias))) continue;
        if (!(symbol.flags & ts.SymbolFlags.Value) && /(?:Arg\d+|Options\d*|Constructor|Factory)$/.test(name)) continue;
        if (symbol.declarations.some(requiredParameters)) continue;
        const type = checker.getDeclaredTypeOfSymbol(symbol);
        add(binding, type, 'instance');
        if (byType.has(type)) instances.set(symbol, byType.get(type));
    }

    const singletons = [];
    for (const binding of bindings) {
        const { symbol, file } = binding;
        if (!(symbol.flags & ts.SymbolFlags.Value) || !symbol.valueDeclaration) continue;
        const value = checker.getTypeOfSymbolAtLocation(symbol, symbol.valueDeclaration);
        // The value exported by a class has a separate public surface from
        // its instances. A reference to it is spelled typeof <export>.
        if (includeValues && ts.isClassDeclaration(symbol.valueDeclaration)) add(binding, value, 'static');
        const calls = value.getCallSignatures();
        const instance = instances.get(symbol);
        if (instance) {
            // A merged Foo factory can return a private FooImpl extending Foo.
            // Resolve inferred FooImpl uses to Foo without adding a competing
            // ReturnType<typeof Foo> candidate for exactly the same export.
            for (const signature of [...calls, ...value.getConstructSignatures()]) {
                const result = checker.getReturnTypeOfSignature(signature);
                if (!byType.has(result) && owned(checker, result, local) && checker.isTypeAssignableTo(result, instance.type)) {
                    byType.set(result, instance);
                }
            }
            continue;
        }
        if (!calls.length) {
            if (ts.isVariableDeclaration(symbol.valueDeclaration)) singletons.push({ binding, value });
            continue;
        }
        if (calls.length !== 1 || calls[0].typeParameters?.length) continue;
        const result = checker.getReturnTypeOfSignature(calls[0]);
        const declaration = (result.aliasSymbol ?? result.getSymbol())?.declarations?.find(
            (d) => ts.isClassDeclaration(d) || ts.isInterfaceDeclaration(d) || ts.isTypeAliasDeclaration(d)
        );
        if (!declaration?.name || declaration.getSourceFile() !== file) continue;
        add(binding, result, 'factory');
    }

    for (const { binding, value } of singletons) {
        if (byType.has(value) || !owned(checker, value, local)) continue;
        // Literal tables of constants are not singleton services. A declared
        // API can also be state-only, with no callable properties.
        const named = (value.aliasSymbol ?? value.getSymbol())?.declarations?.some(
            (d) => ts.isInterfaceDeclaration(d) || ts.isTypeAliasDeclaration(d)
        );
        if (
            !includeValues &&
            !named &&
            !checker
                .getPropertiesOfType(value)
                .some(
                    (member) =>
                        checker.getTypeOfSymbolAtLocation(member, member.valueDeclaration ?? binding.file).getCallSignatures().length
                )
        )
            continue;
        add(binding, value, 'singleton');
    }
    return { byType, byMember, candidates };
}
