import { K, parameters, relatedSignatures, ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { compatibleOrigins } from './member-owners.mjs';

function key(m) {
    const text = m.getSourceFile().text.slice(m.pos, m.getStart());
    return /\/\/ \d+ obf: ([\w$]+\.[\w$]+)\s*$/.exec(text)?.[1];
}

// A receiver can be too narrow to replace as a whole. Its provider's
// result is still identifiable by the mapped operation and sibling keys.
function resultOf(checker, index, peers, call) {
    const expr = ts.skipOuterExpressions(call.expression);
    if (!ts.isPropertyAccessExpression(expr)) return;
    const receiver = checker.getTypeAtLocation(expr.expression).getNonNullableType();
    const property = receiver.getProperty(expr.name.text)?.valueDeclaration;
    if (!property || !ts.isTypeLiteralNode(property.parent) || !key(property)) return;
    const node = property.parent;
    if (node.members.filter(key).length < 2) return;
    const providers = [...(index.byMember.get(expr.name.text) ?? [])].filter((c) => compatibleOrigins(node, c));
    let signatures = [];
    if (providers.length) {
        if (providers.length !== 1) return;
        signatures = checker.getTypeOfPropertyOfType(providers[0].type, expr.name.text)?.getCallSignatures() ?? [];
    } else {
        // Workers may only carry partial declarations for an injected
        // object. A shared spelling alone never establishes identity.
        const ids = new Map(node.members.map((m) => [m.name?.text, key(m)]));
        for (const peer of peers.get(key(property)) ?? []) {
            if (peer.name.text !== expr.name.text || peer.parent === node) continue;
            if (!peer.parent.members.some((m) => m !== peer && key(m) && ids.get(m.name?.text) === key(m))) continue;
            const sig = checker.getSignatureFromDeclaration(peer.type);
            if (sig && !(sig.getReturnType().flags & ts.TypeFlags.Unknown)) signatures.push(sig);
        }
    }
    const results = new Set();
    for (const s of signatures) {
        if (s.typeParameters || s.minArgumentCount > call.arguments.length || s.parameters.length < call.arguments.length) continue;
        results.add(index.byType.get(s.getReturnType().getNonNullableType()));
    }
    if (results.size === 1) return [...results][0];
}

// Follow all writes to a temporary, including loop-carried assignments.
// A second producer or an untraceable write vetoes the proposed identity.
function producer(checker, index, peers, writes, arg, seen = new Set()) {
    const value = ts.skipOuterExpressions(arg);
    const known = index.byType.get(checker.getTypeAtLocation(value).getNonNullableType());
    if (known) return known;
    if (ts.isCallExpression(value)) return resultOf(checker, index, peers, value);
    if (!ts.isIdentifier(value)) return;
    const symbol = checker.getSymbolAtLocation(value);
    if (!symbol?.valueDeclaration || !ts.isVariableDeclaration(symbol.valueDeclaration) || !writes.has(symbol) || seen.has(symbol)) return;
    const sources = new Set();
    seen.add(symbol);
    for (const rhs of writes.get(symbol)) sources.add(producer(checker, index, peers, writes, rhs, seen));
    seen.delete(symbol);
    if (sources.size === 1) return [...sources][0];
}

function compatible(node, candidate, checker) {
    return (
        node &&
        ts.isTypeLiteralNode(node) &&
        node.members.length &&
        node.members.some(key) &&
        node.members.every((m) => ts.isPropertySignature(m) && m.type && ts.isFunctionTypeNode(m.type)) &&
        compatibleOrigins(node, candidate) &&
        checker.isTypeAssignableTo(candidate.type, checker.getTypeFromTypeNode(node))
    );
}

// A constructor's overloads can delegate to a separately assigned
// initializer with its own explicit receiver and public signature.
function forwarded(checker, writes, ctor, param) {
    const result = new Set();
    const symbol = checker.getSymbolAtLocation(param.name);
    walk(ctor.body, (call) => {
        if (
            !ts.isCallExpression(call) ||
            !ts.isPropertyAccessExpression(call.expression) ||
            call.expression.name.text !== 'call' ||
            call.arguments[0]?.kind !== K.ThisKeyword
        )
            return;
        const fn = call.expression.expression;
        if (!ts.isIdentifier(fn)) return;
        const target = checker.getSymbolAtLocation(fn);
        const decl = target?.valueDeclaration;
        if (!decl || !decl.type || !ts.isFunctionTypeNode(decl.type) || decl.getSourceFile() !== ctor.getSourceFile()) return;
        const bodies = writes.get(target);
        if (!bodies || !bodies.every(ts.isFunctionExpression)) return;
        for (const [i, arg] of call.arguments.slice(1).entries()) {
            if (!ts.isIdentifier(arg) || checker.getSymbolAtLocation(arg) !== symbol) continue;
            for (const signature of [decl.type, ...bodies]) {
                const type = parameters(signature)[i]?.type;
                if (type) result.add(type);
            }
        }
    });
    return result;
}

function checksNull(checker, ctor, param) {
    const symbol = checker.getSymbolAtLocation(param.name);
    if (!symbol) return false;
    let found = false;
    walk(ctor.body, (node) => {
        if (!ts.isBinaryExpression(node) || ![K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken].includes(node.operatorToken.kind))
            return;
        const value = node.left.kind === K.NullKeyword ? node.right : node.right.kind === K.NullKeyword ? node.left : undefined;
        if (value && ts.isIdentifier(value) && checker.getSymbolAtLocation(value) === symbol) found = true;
    });
    return found;
}

export function producerInputs(program, files, replacement) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files, true);
    const writes = new Map();
    const peers = new Map();
    const calls = [];
    function add(map, key, item) {
        if (!key) return;
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(item);
    }
    for (const file of files)
        walk(file, (n) => {
            if (ts.isPropertySignature(n) && ts.isTypeLiteralNode(n.parent) && n.type && ts.isFunctionTypeNode(n.type))
                add(peers, key(n), n);
            if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer)
                add(writes, checker.getSymbolAtLocation(n.name), n.initializer);
            if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken && ts.isIdentifier(n.left))
                add(writes, checker.getSymbolAtLocation(n.left), n.right);
            if (ts.isNewExpression(n) && n.arguments?.length) calls.push(n);
        });
    const inputs = new Map();
    const nulls = new Set();
    for (const call of calls) {
        const target = ts.skipOuterExpressions(call.expression);
        const [sig, extra] = checker.getTypeAtLocation(target).getConstructSignatures();
        if (!sig || extra || !sig.declaration || !ts.isConstructorDeclaration(sig.declaration)) continue;
        for (const [i, arg] of call.arguments.entries()) {
            const param = sig.declaration.parameters[i];
            if (!param?.type || !ts.isTypeLiteralNode(param.type) || !param.type.members.some(key)) continue;
            if (arg.kind === K.NullKeyword) nulls.add(param);
            else add(inputs, param, producer(checker, index, peers, writes, arg));
        }
    }
    const groups = new Map();
    const nullable = new Set();
    for (const [param, values] of inputs) {
        const [candidate] = values;
        if (!candidate || candidate.kind !== 'instance' || values.some((x) => x !== candidate)) continue;
        const slot = param.parent.parameters.indexOf(param);
        const nodes = new Set();
        const signatures = new Set();
        let guarded = false;
        for (const ctor of relatedSignatures(param.parent, checker)) {
            const p = ctor.parameters[slot];
            if (!p) continue;
            nodes.add(p.type);
            signatures.add(p.type);
            if (ctor.body) {
                if (nulls.has(param)) guarded = checksNull(checker, ctor, p);
                for (const n of forwarded(checker, writes, ctor, p)) nodes.add(n);
            }
        }
        // The constructor can explicitly handle a sentinel before forwarding
        // the real value. The initializer's parameter remains non-nullable.
        if (guarded) for (const node of signatures) nullable.add(node);
        for (const node of nodes) {
            if (!compatible(node, candidate, checker)) continue;
            add(groups, node, candidate);
        }
    }
    const changes = [];
    for (const [node, candidates] of groups) {
        if (new Set(candidates).size !== 1) continue;
        const group = replacement({ node, candidate: candidates[0] }, checker);
        if (!group) continue;
        if (nullable.has(node)) group.edits[0][2] += ' | null';
        changes.push(group);
    }
    return changes;
}
