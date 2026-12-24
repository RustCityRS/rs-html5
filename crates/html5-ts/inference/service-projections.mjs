import { ts, K, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

const simple = (m) => ts.isPropertySignature(m) && ts.isIdentifier(m.name) && m.type && !m.questionToken;
const one = (t) => {
    const [first, other] = t?.getCallSignatures() ?? [];
    if (first && !other && !first.typeParameters) return first;
};
function owner(c, index, union) {
    const fn = union.parent;
    if (!ts.isFunctionTypeNode(fn) || fn.type !== union || !simple(fn.parent) || !ts.isTypeLiteralNode(fn.parent.parent)) return;
    const key = fn.parent.name.text,
        members = fn.parent.parent.members;
    const matches = [...(index.byMember.get(key) ?? [])].filter((o) => members.every((m) => simple(m) && o.members.has(m.name.text)));
    const [target, extra] = matches;
    if (!target || extra) return;
    const signature = one(c.getTypeOfPropertyOfType(target.type, key));
    if (!signature) return;
    const result = index.byType.get(c.getReturnTypeOfSignature(signature));
    if (result?.kind !== 'instance' || !result.type.symbol?.declarations?.some(ts.isClassDeclaration)) return;
    if (
        !union.types.every(
            (t) => ts.isTypeLiteralNode(t) && t.members.length && t.members.every((m) => simple(m) && result.members.has(m.name.text))
        )
    )
        return;
    return result;
}

function outside(n) {
    while (ts.isParenthesizedExpression(n.parent)) n = n.parent;
    return n;
}

// If the default element type of a generic stack forced a result to
// string, retain the default and include the actual value written by this
// handler. Leave all other users of the generic declaration alone.
function stackWrite(c, index, replace, call, signature, group) {
    const value = outside(call),
        store = value.parent;
    if (
        !ts.isBinaryExpression(store) ||
        store.right !== value ||
        store.operatorToken.kind !== K.EqualsToken ||
        !ts.isElementAccessExpression(store.left)
    )
        return;
    const array = store.left.expression;
    if (!ts.isPropertyAccessExpression(array) || !ts.isIdentifier(array.expression)) return;
    const arg = c.getSymbolAtLocation(array.expression)?.valueDeclaration;
    if (!arg || !ts.isParameter(arg) || !arg.type || !ts.isTypeReferenceNode(arg.type) || arg.type.typeArguments) return;
    const member = c.getSymbolAtLocation(array.name)?.declarations?.[0];
    if (!member || !simple(member) || !ts.isArrayTypeNode(member.type) || !ts.isTypeReferenceNode(member.type.elementType)) return;
    const alias = member.parent.parent;
    if (!ts.isTypeAliasDeclaration(alias) || c.getTypeAtLocation(arg).aliasSymbol !== c.getSymbolAtLocation(alias.name)) return;
    const first = alias.typeParameters?.[0];
    if (
        first?.default?.kind !== K.StringKeyword ||
        c.getSymbolAtLocation(member.type.elementType.typeName) !== c.getSymbolAtLocation(first.name)
    )
        return;
    if (!(c.getTypeAtLocation(call).flags & ts.TypeFlags.String)) return;
    const candidate = index.byType.get(c.getReturnTypeOfSignature(signature));
    if (candidate?.kind !== 'instance') return;
    const change = replace({ node: arg.type, candidate }, c);
    if (!change) return;
    if (group.stacks.has(arg.type)) return;
    group.stacks.add(arg.type);
    group.edits.push([arg.type.end, arg.type.end, '<string | ' + change.edits[0][2] + '>']);
    if (change.dependency) group.dependencies.push(change.dependency);
    return true;
}

function floatType(program, type, name) {
    const symbol = type.getSymbol();
    return symbol?.name === name && symbol.declarations?.every((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()));
}

// A getter projected as a union of individual method views can hide
// that its result is always the same exported class. Resolve the getter
// against the entire service, including the other fields at the use site.
// Check both the recovered method declaration and the installed arrow
// against real argument types before publishing the simpler return type.
export function serviceProjections(program, files, replace) {
    const c = program.getTypeChecker(),
        index = identities(c, files, true);
    const targets = new Map(),
        pending = new Map(),
        groups = [],
        updates = new Map();
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes('|')) continue;
        walk(file, (n) => {
            if (!ts.isUnionTypeNode(n) || n.types.length < 2 || !n.types.every(ts.isTypeLiteralNode)) return;
            const candidate = owner(c, index, n);
            if (!candidate) return;
            const change = replace({ node: n, candidate }, c);
            if (!change) return;
            const group = {
                file,
                edits: change.edits,
                dependencies: change.dependency ? [change.dependency] : [],
                stacks: new Set(),
                candidate
            };
            targets.set(n.parent, group);
            groups.push(group);
        });
    }
    if (!groups.length) return [];
    for (const file of new Set(groups.map((g) => g.file))) {
        walk(file, (cast) => {
            if (!ts.isAsExpression(cast) || !ts.isCallExpression(cast.expression)) return;
            const group = targets.get(c.getResolvedSignature(cast.expression)?.declaration);
            if (!group) return;
            const prop = outside(cast).parent,
                call = prop.parent;
            if (
                !ts.isPropertyAccessExpression(prop) ||
                !ts.isCallExpression(call) ||
                call.expression !== prop ||
                call.arguments.some(ts.isSpreadElement)
            )
                return;
            const key = prop.name.text;
            const fn = one(c.getTypeOfPropertyOfType(group.candidate.type, key));
            if (!fn || !fn.declaration || fn.declaration.getSourceFile() !== group.candidate.file) return;
            if (stackWrite(c, index, replace, call, fn, group)) group.edits.push([cast.expression.end, cast.end, '']);
            for (const [i, p] of fn.declaration.parameters.entries()) {
                if (!p.type || p.dotDotDotToken || p.initializer) continue;
                const arg = call.arguments[i];
                let update;
                if (!arg && !p.questionToken && p.type.kind === K.UnknownKeyword && i === fn.declaration.parameters.length - 1)
                    update = 'optional';
                if (arg && floatType(program, c.getTypeAtLocation(arg), 'Float64Array')) {
                    const type = c.getTypeAtLocation(p);
                    if (
                        !c.isTypeAssignableTo(c.getTypeAtLocation(arg), type) &&
                        (type.isUnion() ? type.types : [type]).some((t) => floatType(program, t, 'Float32Array'))
                    )
                        update = 'float';
                }
                if (!update) continue;
                updates.set(p, update);
                const symbol = group.candidate.type.getProperty(key)?.valueDeclaration;
                if (!symbol) continue;
                if (!pending.has(symbol)) pending.set(symbol, new Map());
                pending.get(symbol).set(i, update);
            }
        });
    }
    for (const file of new Set([...updates.keys()].map((p) => p.getSourceFile())))
        walk(file, (n) => {
            if (
                !ts.isBinaryExpression(n) ||
                n.operatorToken.kind !== K.EqualsToken ||
                !ts.isPropertyAccessExpression(n.left) ||
                !ts.isArrowFunction(n.right)
            )
                return;
            const extra = pending.get(c.getSymbolAtLocation(n.left.name)?.valueDeclaration);
            if (!extra) return;
            for (const [i, update] of extra) {
                const p = n.right.parameters[i];
                if (p?.type && !p.questionToken && !p.initializer && !p.dotDotDotToken) updates.set(p, update);
            }
        });
    for (const [p, kind] of updates) {
        if (kind === 'float') {
            const symbol = c.resolveName('Float64Array', p, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false);
            if (!symbol?.declarations?.every((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()))) continue;
        }
        const edit = kind === 'optional' ? [p.name.end, p.name.end, '?'] : [p.type.end, p.type.end, ' | Float64Array'];
        groups.push({ file: p.getSourceFile(), edits: [edit] });
    }
    return groups;
}
