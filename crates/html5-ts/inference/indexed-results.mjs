import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

function concrete(signature, checker, index, program) {
    const property = signature.parent;
    if (!ts.isPropertySignature(property) || !ts.isIdentifier(property.name) || !ts.isTypeLiteralNode(property.parent)) return;
    const shape = property.parent;
    if (shape.members.length < 2 || !shape.members.every((m) => ts.isPropertySignature(m) && ts.isIdentifier(m.name) && !m.questionToken))
        return;
    const owners = index.byMember.get(property.name.text);
    if (!owners) return;
    const [owner, other] = [...owners].filter((c) => shape.members.every((m) => c.members.has(m.name.text)));
    if (!owner || other) return;
    const [sig, more] = checker.getTypeOfPropertyOfType(owner.type, property.name.text)?.getCallSignatures() ?? [];
    if (!sig || more || sig.parameters.length || sig.typeParameters) return;
    const type = sig.getReturnType();
    if (
        !type.getProperty('BYTES_PER_ELEMENT') ||
        !(type.getNumberIndexType()?.flags & ts.TypeFlags.Number) ||
        !type.symbol?.declarations?.some((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()))
    )
        return;
    return checker.typeToString(type, signature, ts.TypeFormatFlags.NoTruncation);
}

// Numeric indexing on a returned typed array does not require a cast
// to Array. Use the actual producer's view, retaining its element type.
export function indexedResults(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    const signatures = new Map();
    const inferred = new Map();
    let index;
    for (const file of files) {
        if (!file.text.includes('unknown') || file.fileName.includes('/host/')) continue;
        const calls = new Map();
        walk(file, (n) => {
            if (ts.isTypeLiteralNode(n) && n.members.length >= 2) {
                for (const member of n.members) {
                    if (
                        !ts.isPropertySignature(member) ||
                        !ts.isIdentifier(member.name) ||
                        !member.type ||
                        !ts.isFunctionTypeNode(member.type) ||
                        member.type.type.kind !== K.UnknownKeyword ||
                        member.type.parameters.length ||
                        member.type.typeParameters
                    )
                        continue;
                    const key = member.name.text;
                    if (!signatures.has(key)) signatures.set(key, []);
                    signatures.get(key).push(member.type);
                }
            }
            if (
                !ts.isAsExpression(n) ||
                !ts.isIdentifier(n.expression) ||
                !ts.isParenthesizedExpression(n.parent) ||
                !ts.isElementAccessExpression(n.parent.parent) ||
                n.parent.parent.expression !== n.parent ||
                ts.isAssignmentTarget(n.parent.parent) ||
                !checker.isArrayType(checker.getTypeFromTypeNode(n.type)) ||
                /\/[*/]/.test(n.getText())
            )
                return;
            const decl = checker.getSymbolAtLocation(n.expression)?.valueDeclaration;
            if (
                !decl ||
                !ts.isVariableDeclaration(decl) ||
                !(decl.parent.flags & ts.NodeFlags.Const) ||
                !decl.initializer ||
                !ts.isCallExpression(decl.initializer)
            )
                return;
            const sig = checker.getResolvedSignature(decl.initializer)?.declaration;
            if (
                !sig ||
                !ts.isFunctionTypeNode(sig) ||
                sig.parameters.length ||
                sig.typeParameters ||
                sig.type.kind !== K.UnknownKeyword ||
                sig.getSourceFile() !== file ||
                ts.findAncestor(sig, ts.isAsExpression)
            )
                return;
            if (!calls.has(sig)) calls.set(sig, []);
            calls.get(sig).push([n.parent.getStart(), n.parent.end, n.expression.text]);
        });
        for (const [sig, edits] of calls) {
            index ??= identities(checker, files, true);
            const type = concrete(sig, checker, index, program);
            if (!type) continue;
            changes.push({ file, edits });
            inferred.set(sig, type);
        }
    }
    // The same record can appear on the base, inherited declarations and
    // initializer assignments. Only update mutually assignable copies.
    const seen = new Set();
    for (const [sig, type] of inferred) {
        const shape = sig.parent.parent;
        const input = checker.getTypeFromTypeNode(shape);
        for (const copy of signatures.get(sig.parent.name.text) ?? []) {
            if (seen.has(copy) || copy.parent.parent.members.length !== shape.members.length) continue;
            const mirror = checker.getTypeFromTypeNode(copy.parent.parent);
            if (!checker.isTypeAssignableTo(input, mirror) || !checker.isTypeAssignableTo(mirror, input)) continue;
            seen.add(copy);
            changes.push({ file: copy.getSourceFile(), edits: [[copy.type.getStart(), copy.type.end, type]] });
        }
    }
    return changes;
}
