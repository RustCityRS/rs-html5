import { ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { compatibleOrigins, origin } from './member-owners.mjs';

// A field has an identity of its own even when the enclosing object only
// exposes a subset of a module. Resolve it by script, original key and
// emitted field, not by the handful of methods used on the value.
export function mappedFields(program, files, replacement) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files, true);
    const fields = new Map();
    for (const owner of index.candidates) {
        for (const key of owner.members) {
            const member = owner.type.getProperty(key);
            const decl = member?.valueDeclaration;
            if (!decl || (!ts.isPropertyDeclaration(decl) && !ts.isPropertySignature(decl) && !ts.isPropertyAssignment(decl))) continue;
            const raw = origin(decl);
            if (!raw || raw.length < 3) continue;
            const value = checker.getTypeOfPropertyOfType(owner.type, key);
            if (!value) continue;
            const target = index.byType.get(value.getNonNullableType());
            const id = [raw[0], raw.at(-1), key].join('.');
            if (!fields.has(id)) fields.set(id, new Map());
            fields.get(id).set(decl, target === owner ? undefined : target);
        }
    }
    const changes = [];
    for (const file of files) {
        let end = 0;
        const linked = new Map();
        walk(file, (prop) => {
            if (
                prop.pos < end ||
                !ts.isPropertySignature(prop) ||
                !ts.isIdentifier(prop.name) ||
                !prop.type ||
                !ts.isTypeLiteralNode(prop.parent)
            )
                return;
            const node = prop.type;
            if (!ts.isTypeLiteralNode(node) || !node.members.length) return;
            const raw = origin(prop);
            if (raw?.length !== 2) return;
            const matches = fields.get([...raw, prop.name.text].join('.'));
            if (!matches) return;
            const owners = new Set(matches.values());
            const [candidate] = owners;
            if (owners.size !== 1 || !candidate || candidate.kind === 'factory' || candidate.file === file) return;
            if (
                !node.members.every((m) => m.name && ts.isIdentifier(m.name) && candidate.members.has(m.name.text)) ||
                !compatibleOrigins(node, candidate)
            )
                return;
            const group = replacement({ node, candidate }, checker);
            if (!group) return;
            // An input parameter and the field it initializes often repeat
            // the same module contract. Validate those copies together.
            if (!linked.has(matches)) {
                group.field = true;
                linked.set(matches, group);
                changes.push(group);
            } else linked.get(matches).edits.push(...group.edits);
            end = node.end;
        });
    }
    return changes;
}
