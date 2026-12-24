import { ts, K, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { compatibleOrigins, origin } from './member-owners.mjs';

function matches(c, index, node) {
    const fields = node.members;
    if (!fields.length || fields.some((m) => !ts.isPropertySignature(m) || !m.type || !ts.isIdentifier(m.name) || m.questionToken))
        return [];
    if (fields.length === 1 && !origin(fields[0])) return [];
    const methods = fields.filter((m) => ts.isFunctionTypeNode(m.type));
    if (!methods.length) return [];
    const [lead] = methods;
    const candidates = index.byMember.get(lead.name.text);
    if (!candidates) return [];
    return [...candidates].filter((candidate) => {
        if (candidate.kind === 'factory' || !fields.every((m) => candidate.members.has(m.name.text)) || !compatibleOrigins(node, candidate))
            return false;
        for (const m of methods) {
            const signatures = c.getTypeOfPropertyOfType(candidate.type, m.name.text)?.getCallSignatures();
            if (!signatures?.some((sig) => fits(sig, m.type))) return false;
        }
        return true;
    });
}
function fits(sig, fn) {
    return (
        !sig.typeParameters &&
        !sig.parameters.some((p) => p.valueDeclaration?.dotDotDotToken) &&
        sig.minArgumentCount <= fn.parameters.length &&
        sig.parameters.length >= fn.parameters.length
    );
}

function replacement(c, index, type, node, replace) {
    const actual = type.getNonNullableType(),
        flags = ts.TypeFlags;
    let result;
    if ([c.getNumberType(), c.getBooleanType(), c.getStringType()].includes(actual))
        result = { file: node.getSourceFile(), edits: [[node.getStart(), node.end, c.typeToString(actual)]] };
    else {
        const candidate = index.byType.get(actual);
        if (candidate?.kind === 'instance' || candidate?.kind === 'static') result = replace({ node, candidate }, c);
        else if (
            actual.symbol?.declarations?.every((s) => s.getSourceFile().isDeclarationFile) &&
            /^(?:ArrayBuffer|DataView|(?:Float(?:32|64)|Uint(?:8|16|32)|Int(?:8|16|32))Array)$/.test(actual.symbol.name)
        ) {
            const text = c.typeToString(actual, node, ts.TypeFormatFlags.NoTruncation);
            if (/^[\w]+(?:<(?:ArrayBuffer|ArrayBufferLike)>)?$/.test(text))
                result = { file: node.getSourceFile(), edits: [[node.getStart(), node.end, text]] };
        }
    }
    if (!result) return;
    if (type.isUnion()) {
        if (type.types.some((p) => p.flags & flags.Null)) result.edits[0][2] += ' | null';
        if (type.types.some((p) => p.flags & flags.Undefined) && !node.parent.questionToken) result.edits[0][2] += ' | undefined';
    }
    return result;
}

// A partial receiver can refer to a whole hierarchy. Use a member's
// contract only if every applicable declaration agrees, including the
// overloads. Leave unrelated fields of the receiver alone.
export function sharedSignatures(program, files, replace) {
    const c = program.getTypeChecker(),
        index = identities(c, files, true),
        groups = [];
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes('unknown')) continue;
        walk(file, (n) => {
            if (!ts.isTypeLiteralNode(n) || ts.findAncestor(n, ts.isAsExpression)) return;
            const found = matches(c, index, n);
            if (!found.length) return;
            for (const field of n.members) {
                const fn = field.type;
                if (!ts.isFunctionTypeNode(fn) || fn.typeParameters) continue;
                const sigs = found.flatMap((owner) =>
                    c
                        .getTypeOfPropertyOfType(owner.type, field.name.text)
                        .getCallSignatures()
                        .filter((sig) => fits(sig, fn))
                );
                if (!sigs.length || sigs.some((s) => !s.declaration || (s.declaration.getSourceFile() === file && s.declaration === fn)))
                    continue;
                const add = (node, resolve) => {
                    if (node?.kind !== K.UnknownKeyword) return;
                    const [type, other] = new Set(sigs.map(resolve));
                    if (!type || other) return;
                    const group = replacement(c, index, type, node, replace);
                    if (group) groups.push(group);
                };
                add(fn.type, (s) => s.getReturnType());
                for (const [pos, input] of fn.parameters.entries())
                    if (!input.dotDotDotToken) add(input.type, (s) => c.getTypeOfSymbolAtLocation(s.parameters[pos], field));
            }
        });
    }
    return groups;
}

// Prefer an established public type over the inline signature. A method
// without mapping data must have a second independent member as evidence.
export function sharedContracts(program, files, replace) {
    const c = program.getTypeChecker(),
        index = identities(c, files, true),
        groups = [];
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        function visit(n) {
            if (ts.isAsExpression(n)) {
                visit(n.expression);
                return;
            }
            if (ts.isTypeLiteralNode(n) && n.members.length >= 2 && !ts.isTypeAliasDeclaration(n.parent)) {
                const [candidate, extra] = matches(c, index, n);
                if (
                    candidate &&
                    !extra &&
                    n.members.every((m) => ts.isFunctionTypeNode(m.type)) &&
                    c.isTypeAssignableTo(candidate.type, c.getTypeFromTypeNode(n))
                ) {
                    const group = replace({ node: n, candidate }, c);
                    if (group) {
                        groups.push(group);
                        return;
                    }
                }
            }
            ts.forEachChild(n, visit);
        }
        visit(file);
    }
    return groups;
}
