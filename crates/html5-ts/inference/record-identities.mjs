import { ts } from './compiler.mjs';

// Check established method owners independently of speculative field and
// singleton matches. Otherwise a conflict elsewhere in a large module can
// cause all of its unrelated parameter substitutions to be discarded.
export function establishedShapes(program, files, propose) {
    const checker = program.getTypeChecker();
    return propose(program, files, (slot) => {
        const { candidate, node, type, sources, requirements } = slot;
        if (candidate.kind !== 'instance' || slot.literal) return false;
        // Include anonymous parameters in published signatures as well as
        // their implementations' private interfaces. Check both together.
        if (!ts.isInterfaceDeclaration(node) && !ts.isParameter(node.parent)) return false;
        if (sources.size && (sources.size !== 1 || !sources.has(candidate))) return false;
        if (requirements.size && (requirements.size !== 1 || !requirements.has(candidate))) return false;
        if (!checker.isTypeAssignableTo(candidate.type, type)) return false;

        // A known producer may be consumed through just one of its methods.
        // Without one, require a unique owner and a set of matching methods.
        // Data-only options and callbacks in object literals are not classes.
        const methods = node.members.filter((field) => {
            if (field.questionToken || !field.type || !ts.isFunctionTypeNode(field.type)) return false;
            const member = candidate.type.getProperty(field.name.text);
            return member?.declarations?.some((decl) => ts.isMethodSignature(decl) || ts.isMethodDeclaration(decl));
        });
        if (sources.size || requirements.size) return methods.length > 0;
        return slot.candidates.length === 1 && methods.length >= 2 && methods.length === node.members.length;
    });
}
