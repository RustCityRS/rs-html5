import { ts, K } from './compiler.mjs';
import { identities } from './identities.mjs';

// A getter can return the same service in multiple modules, each with
// a different subset of its methods. Prefer the unique exported owner
// when the result of one of those methods is itself a partial record.
export function nestedOwners(program, files, replace) {
    const checker = program.getTypeChecker();
    const { byMember } = identities(checker, files, true);
    const changes = [];
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        function match(node) {
            const parent = node.parent;
            if (!ts.isPropertySignature(parent) && !(ts.isFunctionTypeNode(parent) && ts.isPropertySignature(parent.parent))) return;
            const methods = node.members;
            if (
                methods.length < 2 ||
                methods.some(
                    (m) =>
                        !ts.isPropertySignature(m) ||
                        !m.type ||
                        !ts.isFunctionTypeNode(m.type) ||
                        !ts.isIdentifier(m.name) ||
                        m.questionToken
                )
            )
                return;
            if (
                !methods.some(
                    (m) =>
                        ts.isTypeLiteralNode(m.type.type) ||
                        (ts.isUnionTypeNode(m.type.type) && m.type.type.types.some(ts.isTypeLiteralNode))
                )
            )
                return;
            const keys = methods.map((m) => m.name.text);
            const [candidate, conflict] = [...(byMember.get(keys[0]) ?? [])].filter((c) => keys.every((k) => c.members.has(k)));
            if (!candidate || conflict || candidate.kind === 'factory') return;
            if (candidate.kind === 'instance' && !candidate.type.symbol?.declarations?.some(ts.isClassDeclaration)) return;
            for (const m of methods) {
                const [sig, other] = checker.getTypeOfPropertyOfType(candidate.type, m.name.text)?.getCallSignatures() ?? [];
                if (!sig || other || sig.typeParameters || sig.minArgumentCount > m.type.parameters.length) return;
                const result = sig.getReturnType().getNonNullableType();
                const output = m.type.type;
                for (const part of ts.isUnionTypeNode(output) ? output.types : [output]) {
                    if (ts.isTypeLiteralNode(part) && part.members.some((p) => !p.name || !result.getProperty(p.name.text))) return;
                    if (
                        [K.StringKeyword, K.NumberKeyword, K.BooleanKeyword].includes(part.kind) &&
                        !ts.isUnionTypeNode(output) &&
                        !checker.isTypeAssignableTo(result, checker.getTypeFromTypeNode(part))
                    )
                        return;
                }
            }
            return replace({ node, candidate, traced: true }, checker);
        }
        function visit(n) {
            if (ts.isTypeLiteralNode(n)) {
                const group = match(n);
                if (group) {
                    changes.push(group);
                    return;
                }
            }
            ts.forEachChild(n, visit);
        }
        visit(file);
    }
    return changes;
}
