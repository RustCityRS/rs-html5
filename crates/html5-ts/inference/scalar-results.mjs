import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

// A structural receiver often describes only the operations used by a
// particular consumer. A shared method implementation can have a precise
// return even when the whole instance cannot yet be recovered.
export function scalarResults(program, files) {
    const checker = program.getTypeChecker();
    const names = new Map([
        [checker.getNumberType(), 'number'],
        [checker.getStringType(), 'string'],
        [checker.getBooleanType(), 'boolean']
    ]);
    const requested = new Map();
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        walk(file, (n) => {
            if (!ts.isAsExpression(n) || ![K.NumberKeyword, K.StringKeyword, K.BooleanKeyword].includes(n.type.kind)) return;
            let call = ts.skipParentheses(n.expression);
            if (ts.isIdentifier(call)) {
                const binding = checker.getSymbolAtLocation(call)?.valueDeclaration;
                if (!binding || !ts.isVariableDeclaration(binding) || !binding.initializer || !(binding.parent.flags & ts.NodeFlags.Const))
                    return;
                call = ts.skipParentheses(binding.initializer);
            }
            if (!ts.isCallExpression(call) || !ts.isPropertyAccessExpression(call.expression)) return;
            const decl = checker.getResolvedSignature(call)?.declaration;
            if (!decl || !ts.isFunctionTypeNode(decl) || decl.type.kind !== K.UnknownKeyword) return;
            const name = names.get(checker.getTypeFromTypeNode(n.type));
            requested.set(decl, requested.has(decl) && requested.get(decl) !== name ? null : name);
        });
    }
    const groups = [];
    if (!requested.size) return groups;
    const { byMember } = identities(checker, files, true);
    const sources = new Set(files);
    for (const [signature, expected] of requested) {
        const member = signature.parent;
        if (!expected || signature.typeParameters || !ts.isPropertySignature(member) || member.type !== signature) continue;
        const node = member.parent;
        if (!ts.isTypeLiteralNode(node) || node.members.length < 2 || ts.findAncestor(node, ts.isAsExpression)) continue;
        const file = node.getSourceFile();
        if (!sources.has(file) || file.fileName.includes('/host/')) continue;
        if (node.members.some((m) => !ts.isPropertySignature(m) || !ts.isIdentifier(m.name) || m.questionToken)) continue;
        const entries = node.members.map((m) => byMember.get(m.name.text));
        if (entries.some((s) => !s)) continue;
        entries.sort((a, b) => a.size - b.size);
        const owners = [...entries[0]].filter((owner) => entries.every((set) => set.has(owner)));
        if (!owners.length) continue;
        const count = signature.parameters.length;
        let shared;
        const agree = owners.every((owner) => {
            const property = checker.getTypeOfPropertyOfType(owner.type, member.name.text);
            const [sig, overload] = property?.getCallSignatures() ?? [];
            if (!sig || overload || sig.typeParameters || !sig.declaration || count < sig.minArgumentCount || count > sig.parameters.length)
                return false;
            shared ??= sig.declaration;
            return shared === sig.declaration && names.get(sig.getReturnType()) === expected;
        });
        if (agree) groups.push({ file, field: true, edits: [[signature.type.getStart(), signature.type.end, expected]] });
    }
    return groups;
}
