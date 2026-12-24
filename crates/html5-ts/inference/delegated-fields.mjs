import { ts, K, walk } from './compiler.mjs';
import { identities } from './identities.mjs';

const self = (n) => ts.isPropertyAccessExpression(n) && n.expression.kind === K.ThisKeyword;
const owner = (c, n) => c.getSymbolAtLocation(n)?.valueDeclaration;

function assignments(c, cls) {
    const ctor = cls.members.find((n) => ts.isConstructorDeclaration(n) && n.body);
    const fields = new Map();
    if (!ctor || ctor.body.statements.some(ts.isReturnStatement)) return fields;
    for (const stmt of ctor.body.statements) {
        if (!ts.isExpressionStatement(stmt) || !ts.isCallExpression(stmt.expression)) continue;
        const target = stmt.expression.expression;
        if (!self(target)) continue;
        const method = owner(c, target.name);
        if (
            !method ||
            !ts.isMethodDeclaration(method) ||
            method.parent !== cls ||
            !method.body ||
            method.modifiers?.some((m) => m.kind === K.AsyncKeyword) ||
            method.asteriskToken
        )
            continue;
        for (const statement of method.body.statements) {
            if (!ts.isExpressionStatement(statement)) {
                if (!ts.isVariableStatement(statement)) break;
                continue;
            }
            const s = statement.expression;
            if (
                !ts.isBinaryExpression(s) ||
                s.operatorToken.kind !== K.EqualsToken ||
                !self(s.left) ||
                !ts.isPropertyAccessExpression(s.right)
            )
                continue;
            const field = owner(c, s.left.name);
            if (
                !field ||
                field.parent !== cls ||
                !ts.isPropertyDeclaration(field) ||
                field.initializer ||
                field.questionToken ||
                field.type?.kind !== K.UnknownKeyword
            )
                continue;
            const from = owner(c, s.right.expression);
            const input = stmt.expression.arguments[method.parameters.indexOf(from)];
            if (!input || !ts.isIdentifier(input) || !ctor.parameters.includes(owner(c, input))) continue;
            const type = c.getTypeAtLocation(s.right);
            if (type === c.getTypeOfPropertyOfType(c.getTypeAtLocation(input), s.right.name.text)) fields.set(field, type);
        }
    }
    return fields;
}

// A constructor delegates some initializations to a method. Verify both
// parameter declarations and the write, then update the trivial getter
// with its storage. No runtime initializer is inserted.
export function delegatedFields(program, files, replace, returns = new Map()) {
    const c = program.getTypeChecker(),
        changes = [],
        { byType } = identities(c, files, true);
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls)) continue;
            for (const [field, type] of assignments(c, cls)) {
                const candidate = byType.get(type);
                if (!candidate || candidate.kind !== 'instance') continue;
                const group = replace({ node: field.type, candidate }, c);
                if (!group) continue;
                const name = group.edits[0][2];
                if (!field.exclamationToken) group.edits.push([field.name.end, field.name.end, '!']);
                for (const m of cls.members) {
                    if (!ts.isMethodDeclaration(m) || m.type?.kind !== K.UnknownKeyword || !m.body || m.body.statements.length !== 1)
                        continue;
                    const [ret] = m.body.statements;
                    if (ts.isReturnStatement(ret) && ret.expression && self(ret.expression) && owner(c, ret.expression.name) === field) {
                        returns.set(m, type);
                        group.edits.push([m.type.getStart(), m.type.end, name]);
                    }
                }
                changes.push(group);
            }
        }
    }
    return changes;
}

// When a method compares the receiver with another instance by reading
// the same vector from both, use the concrete class for the peer. An
// earlier reader may have inferred number[] from just length and indexing.
export function peerReaders(program, files) {
    const c = program.getTypeChecker(),
        changes = [];
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || !cls.name || cls.typeParameters) continue;
            for (const m of cls.members) {
                if (
                    !ts.isMethodDeclaration(m) ||
                    !m.body ||
                    m.parameters.length !== 1 ||
                    ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Static
                )
                    continue;
                const [arg] = m.parameters;
                if (!arg.type || !ts.isTypeLiteralNode(arg.type) || arg.type.members.length !== 1) continue;
                const [member] = arg.type.members;
                if (
                    !member.name ||
                    !member.type ||
                    !ts.isFunctionTypeNode(member.type) ||
                    member.type.parameters.length ||
                    !ts.isArrayTypeNode(member.type.type) ||
                    member.type.type.elementType.kind !== K.NumberKeyword
                )
                    continue;
                const getter = cls.members.find(
                    (g) => ts.isMethodDeclaration(g) && g.name.text === member.name.text && !g.parameters.length
                );
                if (
                    !getter ||
                    !getter.type ||
                    !ts.isTypeReferenceNode(getter.type) ||
                    !/^(?:Uint(?:8|16|32)|Int(?:8|16|32)|Float(?:32|64))Array$/.test(getter.type.typeName.text)
                )
                    continue;
                let own = false,
                    peer = false;
                walk(m.body, (n) => {
                    if (
                        !ts.isCallExpression(n) ||
                        n.arguments.length ||
                        !ts.isPropertyAccessExpression(n.expression) ||
                        n.expression.name.text !== member.name.text
                    )
                        return;
                    if (self(n.expression)) own = true;
                    else if (owner(c, n.expression.expression) === arg) peer = true;
                });
                if (own && peer) changes.push({ file, edits: [[arg.type.getStart(), arg.type.end, cls.name.text]] });
            }
        }
    }
    return changes;
}
