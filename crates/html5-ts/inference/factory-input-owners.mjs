import { K, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

// Follow the owner supplied to a factory through its options record and
// the local captured by its methods. Require agreement at every call,
// including callers that currently assert a different function type.
export function factoryInputOwners(program, files, replacement) {
    const checker = program.getTypeChecker();
    const calls = new Map(),
        groups = [];
    const local = new Set(files);
    for (const file of files) {
        walk(file, (n) => {
            if (!ts.isCallExpression(n)) return;
            const id = ts.skipOuterExpressions(n.expression);
            if (!ts.isIdentifier(id)) return;
            const [sig, more] = checker.getTypeAtLocation(id).getCallSignatures();
            const fn = sig?.declaration;
            if (
                !fn ||
                more ||
                !ts.isArrowFunction(fn) ||
                !local.has(fn.getSourceFile()) ||
                !ts.isVariableDeclaration(fn.parent) ||
                fn.parameters.length !== 1
            )
                return;
            const p = fn.parameters[0];
            if (!p.type || !ts.isTypeLiteralNode(p.type) || !ts.isIdentifier(p.name)) return;
            if (!calls.has(fn)) calls.set(fn, []);
            calls.get(fn).push(n);
        });
    }
    const index = identities(checker, files, true);
    for (const [fn, sites] of calls) {
        if (sites.some((n) => n.arguments.length !== 1) || !sites.some((n) => ts.isAsExpression(ts.skipParentheses(n.expression))))
            continue;
        const assigned = new Set();
        const repeated = new Set();
        walk(fn.body, (n) => {
            if (!ts.isIdentifier(n) || !ts.isAssignmentTarget(n)) return;
            const slot = checker.getSymbolAtLocation(n)?.valueDeclaration;
            if (!slot || !ts.isVariableDeclaration(slot)) return;
            if (slot.initializer || assigned.has(slot)) repeated.add(slot);
            assigned.add(slot);
        });
        for (const property of fn.parameters[0].type.members) {
            if (
                !ts.isPropertySignature(property) ||
                !property.type ||
                !ts.isTypeLiteralNode(property.type) ||
                property.type.members.length < 2 ||
                !ts.isIdentifier(property.name)
            )
                continue;
            const owners = new Set(
                sites.map((n) => {
                    const arg = n.arguments[0];
                    if (!ts.isObjectLiteralExpression(arg) || arg.properties.some(ts.isSpreadAssignment)) return;
                    const option = arg.properties.find((p) => p.name?.text === property.name.text);
                    if (!option || !ts.isPropertyAssignment(option) || option.initializer.kind !== K.ThisKeyword) return;
                    const t = checker.getTypeAtLocation(option.initializer);
                    return index.byType.get(t.getConstraint() ?? t);
                })
            );
            const [candidate] = owners;
            if (
                owners.size !== 1 ||
                candidate?.kind !== 'instance' ||
                !property.type.members.every((m) => m.name && candidate.members.has(m.name.text))
            )
                continue;
            const group = replacement({ node: property.type, candidate }, checker);
            if (!group) continue;
            const copies = new Set();
            walk(fn.body, (n) => {
                if (!ts.isPropertyAccessExpression(n) || checker.getSymbolAtLocation(n.name)?.valueDeclaration !== property) return;
                const stmt = n.parent;
                let slot;
                if (ts.isVariableDeclaration(stmt) && stmt.initializer === n) slot = stmt;
                if (
                    ts.isBinaryExpression(stmt) &&
                    stmt.operatorToken.kind === K.EqualsToken &&
                    stmt.right === n &&
                    ts.isIdentifier(stmt.left)
                )
                    slot = checker.getSymbolAtLocation(stmt.left)?.valueDeclaration;
                if (
                    !slot ||
                    !ts.isVariableDeclaration(slot) ||
                    repeated.has(slot) ||
                    slot.getSourceFile() !== fn.getSourceFile() ||
                    !slot.type ||
                    !ts.isTypeLiteralNode(slot.type)
                )
                    return;
                if (slot.type.members.every((m) => m.name && candidate.members.has(m.name.text))) copies.add(slot.type);
            });
            for (const type of copies) group.edits.push([type.getStart(), type.end, group.edits[0][2]]);
            groups.push(group);
        }
    }
    return groups;
}
