import { ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

// Some local provider descriptions are unions of how the same value
// is used. Tie each to a unique exported producer and require every
// observed method to be present on the class it actually returns.
export function serviceResults(program, files, replacement) {
    const c = program.getTypeChecker();
    const { byType, candidates } = identities(c, files, true);
    const getters = new Map();
    for (const parent of candidates) {
        if (parent.kind !== 'static') continue;
        for (const key of parent.members) {
            const sig = c.getTypeOfPropertyOfType(parent.type, key)?.getCallSignatures();
            if (sig?.length !== 1 || sig[0].parameters.length || sig[0].typeParameters) continue;
            const returnType = sig[0].getReturnType();
            const owner = byType.get(returnType.getNonNullableType());
            if (!owner || owner.kind !== 'instance' || !owner.type.symbol?.declarations?.some(ts.isClassDeclaration)) continue;
            if (!getters.has(key)) getters.set(key, new Set());
            getters.get(key).add(returnType);
        }
    }
    const proposals = [];
    for (const file of files) {
        if (!file.text.includes('unknown') || file.fileName.includes('/host/')) continue;
        walk(file, (n) => {
            if (
                !ts.isPropertySignature(n) ||
                !ts.isIdentifier(n.name) ||
                !getters.has(n.name.text) ||
                !n.type ||
                !ts.isFunctionTypeNode(n.type) ||
                n.type.parameters.length ||
                !ts.isTypeLiteralNode(n.parent)
            )
                return;
            if (ts.findAncestor(n, ts.isAsExpression)) return;
            const node = n.type.type;
            const parts = ts.isUnionTypeNode(node) ? node.types : [node];
            const names = new Map();
            for (const part of parts) {
                if (!ts.isTypeLiteralNode(part)) return;
                for (const m of part.members) {
                    if (
                        !ts.isPropertySignature(m) ||
                        !m.type ||
                        !ts.isFunctionTypeNode(m.type) ||
                        !ts.isIdentifier(m.name) ||
                        m.questionToken
                    )
                        return;
                    if (!names.has(m.name.text)) names.set(m.name.text, new Set());
                    names.get(m.name.text).add(m.type.parameters.length);
                }
            }
            if (names.size < 2) return;
            const [type, extra] = [...getters.get(n.name.text)].filter((t) => {
                const owner = byType.get(t.getNonNullableType());
                for (const [key, counts] of names) {
                    if (!owner.members.has(key)) return false;
                    const [sig, more] = c.getTypeOfPropertyOfType(owner.type, key)?.getCallSignatures() ?? [];
                    if (!sig || more || sig.typeParameters) return false;
                    for (const count of counts) if (count < sig.minArgumentCount || count > sig.parameters.length) return false;
                }
                return true;
            });
            if (!type || extra) return;
            const candidate = byType.get(type.getNonNullableType());
            if (!n.type.type.getText().includes('unknown')) return;
            const group = replacement({ node, candidate }, c);
            if (!group) return;
            if (type.flags & ts.TypeFlags.Union) {
                if (type.types.some((t) => t.flags & ts.TypeFlags.Null)) group.edits[0][2] += ' | null';
                if (type.types.some((t) => t.flags & ts.TypeFlags.Undefined)) group.edits[0][2] += ' | undefined';
            }
            proposals.push(group);
        });
    }
    // A nested return may be included in an enclosing description.
    return proposals.filter(
        ({ file, edits: [[a, b]] }) => !proposals.some((g) => g.file === file && g.edits[0][0] < a && g.edits[0][1] >= b)
    );
}
