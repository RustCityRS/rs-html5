import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

// A method saved during module initialization keeps its declared signature.
// Verify that every write targets the same exported static member before
// propagating its type to the local binding.
export function boundMethods(program, files) {
    const c = program.getTypeChecker(),
        groups = [];
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes('unknown')) continue;
        const slots = new Map();
        for (const stmt of file.statements) {
            if (!ts.isVariableStatement(stmt) || stmt.modifiers) continue;
            for (const d of stmt.declarationList.declarations)
                if (d.type?.kind === K.UnknownKeyword && !d.initializer && ts.isIdentifier(d.name)) slots.set(d, {});
        }
        if (!slots.size) continue;
        walk(file, (n) => {
            if (!ts.isIdentifier(n) || !ts.isAssignmentTarget(n)) return;
            const slot = slots.get(c.getSymbolAtLocation(n)?.valueDeclaration);
            if (!slot || slot.skip) return;
            const s = n.parent;
            if (
                !ts.isBinaryExpression(s) ||
                s.operatorToken.kind !== K.EqualsToken ||
                !ts.isPropertyAccessExpression(s.right) ||
                !ts.isIdentifier(s.right.expression)
            ) {
                slot.skip = true;
                return;
            }
            const method = c.getSymbolAtLocation(s.right.name)?.valueDeclaration;
            const symbol = c.getSymbolAtLocation(s.right.expression);
            if (
                !method ||
                !ts.isMethodDeclaration(method) ||
                !(ts.getCombinedModifierFlags(method) & ts.ModifierFlags.Static) ||
                !symbol ||
                c.resolveName(s.right.expression.text, file, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, true) !== symbol ||
                (slot.method && slot.method !== method)
            ) {
                slot.skip = true;
                return;
            }
            slot.method = method;
            slot.value = s.right.getText();
        });
        for (const [d, slot] of slots) {
            if (slot.skip || !slot.method) continue;
            groups.push({ file, edits: [[d.type.getStart(), d.type.end, 'typeof ' + slot.value]] });
        }
    }
    return groups;
}

// Equivalent dispatchers on one owner may expose a subset and a named
// version of the same argument. Check the other parameters, including a
// concrete peer argument, before sharing the named component.
export function peerCallbacks(program, files, replace) {
    const c = program.getTypeChecker(),
        index = identities(c, files, true),
        groups = [];
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls)) continue;
            const methods = cls.members.filter(
                (n) =>
                    ts.isMethodDeclaration(n) &&
                    n.body &&
                    !n.typeParameters &&
                    n.parameters.length === 2 &&
                    n.parameters[0].type &&
                    ts.isTypeReferenceNode(n.parameters[0].type) &&
                    n.parameters[1].type &&
                    ts.isFunctionTypeNode(n.parameters[1].type)
            );
            for (const m of methods) {
                const [input, fn] = m.parameters,
                    params = fn.type.parameters;
                const state = c.getTypeAtLocation(input);
                if (
                    params.length < 3 ||
                    !params.some((p) => c.getTypeAtLocation(p) === state) ||
                    !params.some((p) => c.getTypeAtLocation(p) !== state && index.byType.has(c.getTypeAtLocation(p)))
                )
                    continue;
                for (const [i, param] of params.entries()) {
                    const node = param.type;
                    if (
                        !node ||
                        !ts.isTypeLiteralNode(node) ||
                        node.members.length < 2 ||
                        !node.members.every((a) => ts.isPropertySignature(a) && a.type && ts.isFunctionTypeNode(a.type))
                    )
                        continue;
                    const candidates = new Set();
                    for (const other of methods) {
                        if (other === m || c.getTypeAtLocation(other.parameters[0]) !== state) continue;
                        const peers = other.parameters[1].type.parameters;
                        if (
                            peers.length !== params.length ||
                            !peers.every((p, j) => j === i || c.getTypeAtLocation(p) === c.getTypeAtLocation(params[j]))
                        )
                            continue;
                        const candidate = index.byType.get(c.getTypeAtLocation(peers[i]));
                        if (candidate?.kind === 'instance' && node.members.every((a) => candidate.members.has(a.name.text)))
                            candidates.add(candidate);
                    }
                    if (candidates.size !== 1) continue;
                    const group = replace({ node, candidate: [...candidates][0] }, c);
                    if (group) groups.push(group);
                }
            }
        }
    }
    return groups;
}
