import { ts, K, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { compatibleOrigins } from './member-owners.mjs';

function observed(c, byType, files) {
    const owners = new Set();
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        walk(file, (n) => {
            if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || !ts.isPropertyAccessExpression(n.left)) return;
            const decl = c.getSymbolAtLocation(n.left.name)?.valueDeclaration;
            if (!decl?.type || !ts.isPropertyDeclaration(decl) || !ts.isPrivateIdentifier(decl.name)) return;
            const shape = c.getTypeFromTypeNode(decl.type).getNonNullableType();
            if (!shape.symbol?.declarations?.some(ts.isTypeLiteralNode)) return;
            const value = byType.get(c.getTypeAtLocation(n.right));
            if (value?.kind === 'instance' && c.isTypeAssignableTo(value.type, shape)) owners.add(value);
        });
    }
    return owners;
}

function contract(c, index, node) {
    if (
        node.members.length < 2 ||
        !node.members.every(
            (m) => ts.isPropertySignature(m) && ts.isIdentifier(m.name) && !m.questionToken && m.type && ts.isFunctionTypeNode(m.type)
        )
    )
        return;
    const [value, extra] = [...(index.byMember.get(node.members[0].name.text) ?? [])].filter(
        (owner) => owner.kind === 'instance' && node.members.every((m) => owner.members.has(m.name.text)) && compatibleOrigins(node, owner)
    );
    if (value && !extra) return value;
}

// Replace copies of a partial service signature together. The private
// store must actually receive an instance from the exported producer.
export function serviceContracts(program, files, replace) {
    const c = program.getTypeChecker(),
        index = identities(c, files, true),
        owners = observed(c, index.byType, files),
        groups = [];
    if (!owners.size) return groups;
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        function visit(n) {
            if (ts.isTypeLiteralNode(n)) {
                const candidate = contract(c, index, n);
                if (owners.has(candidate) && c.isTypeAssignableTo(candidate.type, c.getTypeFromTypeNode(n))) {
                    let outer = n;
                    while (ts.isParenthesizedTypeNode(outer.parent) || ts.isUnionTypeNode(outer.parent)) outer = outer.parent;
                    const parent = outer.parent;
                    if (
                        ts.isParameter(parent) ||
                        ts.isPropertyDeclaration(parent) ||
                        ts.isMethodDeclaration(parent) ||
                        (ts.isAsExpression(parent) && ts.isCallExpression(parent.parent) && parent.parent.arguments.includes(parent))
                    ) {
                        const group = replace({ node: n, candidate }, c);
                        if (group) {
                            groups.push(group);
                            return;
                        }
                    }
                }
            }
            ts.forEachChild(n, visit);
        }
        visit(file);
    }
    return groups;
}

// Property descriptors carry the implementation signature even when
// the public type still describes only the methods called on one input.
export function descriptorInputs(program, files, replace) {
    const c = program.getTypeChecker(),
        index = identities(c, files, true),
        groups = [],
        seen = new Set();
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes('Object.defineProperty')) continue;
        walk(file, (n) => {
            if (
                !ts.isCallExpression(n) ||
                n.arguments.length !== 3 ||
                !ts.isPropertyAccessExpression(n.expression) ||
                n.expression.name.text !== 'defineProperty' ||
                !c.getSymbolAtLocation(n.expression.name)?.declarations?.some((d) => d.getSourceFile().isDeclarationFile)
            )
                return;
            const [object, key, desc] = n.arguments;
            if (!ts.isStringLiteral(key) || !ts.isObjectLiteralExpression(desc)) return;
            const value = desc.properties.find((p) => ts.isPropertyAssignment(p) && p.name.text === 'value')?.initializer;
            if (!value || !ts.isArrowFunction(value) || value.typeParameters) return;
            const slot = c.getTypeAtLocation(object).getProperty(key.text)?.valueDeclaration;
            if (
                !slot?.type ||
                !ts.isFunctionTypeNode(slot.type) ||
                slot.getSourceFile() !== file ||
                slot.type.parameters.length !== value.parameters.length
            )
                return;
            for (const [i, input] of value.parameters.entries()) {
                const node = slot.type.parameters[i].type;
                if (!node || !ts.isTypeLiteralNode(node) || !input.type || !ts.isTypeReferenceNode(input.type) || seen.has(node)) continue;
                const candidate = index.byType.get(c.getTypeFromTypeNode(input.type));
                if (
                    candidate?.kind !== 'instance' ||
                    node.members.length < 2 ||
                    !node.members.every((m) => m.name && candidate.members.has(m.name.text)) ||
                    !compatibleOrigins(node, candidate)
                )
                    continue;
                const group = replace({ node, candidate }, c);
                if (group) {
                    groups.push(group);
                    seen.add(node);
                }
            }
        });
    }
    return groups;
}

// A handler receiving a mapped object can have the exact same abbreviated
// signature duplicated in a receiver assertion. Change both ends of the call.
export function receiverInputs(program, files, replace) {
    const c = program.getTypeChecker(),
        index = identities(c, files, true),
        changes = new Map();
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes(' as ')) continue;
        walk(file, (n) => {
            if (!ts.isCallExpression(n) || !ts.isPropertyAccessExpression(n.expression)) return;
            const receiver = ts.skipParentheses(n.expression.expression);
            if (!ts.isAsExpression(receiver) || !ts.isTypeLiteralNode(receiver.type)) return;
            const owners = index.byMember.get(n.expression.name.text);
            if (owners?.size !== 1) return;
            const [owner] = owners;
            const [sig, extra] = c.getTypeOfPropertyOfType(owner.type, n.expression.name.text)?.getCallSignatures() ?? [];
            if (!sig || extra || sig.typeParameters || sig.parameters.length !== n.arguments.length) return;
            for (const [i, arg] of n.arguments.entries()) {
                if (!ts.isIdentifier(arg)) continue;
                const decl = c.getSymbolAtLocation(arg)?.valueDeclaration;
                const node = decl?.type;
                if (!decl || !ts.isParameter(decl) || !node || !ts.isTypeLiteralNode(node) || node.getSourceFile() !== file) continue;
                const candidate = contract(c, index, node);
                if (!candidate || c.getTypeOfSymbolAtLocation(sig.parameters[i], n) !== candidate.type) continue;
                if (!changes.has(node)) {
                    const group = replace({ node, candidate }, c);
                    if (!group) continue;
                    changes.set(node, group);
                }
                const group = changes.get(node);
                if (!group.edits.some((e) => e[0] === receiver.expression.end))
                    group.edits.push([receiver.expression.end, receiver.end, '']);
            }
        });
    }
    return [...changes.values()];
}
