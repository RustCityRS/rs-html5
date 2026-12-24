import { K, parameters, relatedSignatures, ts, walk } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const binding = (c, n) => ts.isIdentifier(n) && c.getSymbolAtLocation(n)?.valueDeclaration;
const comparisons = new Set([K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken, K.EqualsEqualsToken, K.ExclamationEqualsToken]);
function single(type) {
    if (!type) return;
    while (ts.isParenthesizedTypeNode(type)) type = type.type;
    if (!ts.isUnionTypeNode(type)) return type;
    const [part, extra] = type.types.filter(
        (t) => t.kind !== K.UndefinedKeyword && !(ts.isLiteralTypeNode(t) && t.literal.kind === K.NullKeyword)
    );
    if (part && !extra) return single(part);
}
function sliceRecord(n) {
    if (!n || !ts.isTypeLiteralNode(n) || n.members.length !== 1) return false;
    const m = n.members[0];
    const signature = ts.isPropertySignature(m) && m.type;
    return (
        m.name?.text === 'slice' &&
        signature &&
        ts.isFunctionTypeNode(signature) &&
        signature.type.kind === K.UnknownKeyword &&
        signature.parameters.length === 2 &&
        signature.parameters.every((p) => p.type?.kind === K.NumberKeyword)
    );
}
function nativeBuffer(type, program) {
    const symbol = type.getNonNullableType().getSymbol();
    return symbol?.name === 'ArrayBuffer' && symbol.declarations?.every((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()));
}

function slot(decl, checker) {
    if (!decl) return false;
    if (decl.type) return sliceRecord(single(decl.type));
    if (!ts.isVariableDeclaration(decl) || !decl.initializer || !ts.isIdentifier(raw(decl.initializer))) return false;
    return checker.getTypeAtLocation(decl).getNonNullableType().getSymbol()?.declarations?.some(sliceRecord);
}

// Read the actual callable or constructor, never the replacement signature
// on the call. A structural slice alone could also be an array or string.
function consumer(node, checker, program, roots) {
    const fn = ts.skipParentheses(node.expression);
    if (!ts.isAsExpression(fn) || !node.arguments || node.arguments.some(ts.isSpreadElement)) return;
    const callee = raw(fn);
    if (!ts.isIdentifier(callee) && !ts.isPropertyAccessExpression(callee)) return;
    const target = checker.getTypeAtLocation(callee);
    const [sig, other] = ts.isCallExpression(node) ? target.getCallSignatures() : target.getConstructSignatures();
    if (
        !sig ||
        other ||
        sig.typeParameters ||
        node.arguments.length < sig.minArgumentCount ||
        node.arguments.length > sig.parameters.length
    )
        return;
    for (const [i, arg] of node.arguments.entries()) {
        const decl = binding(checker, raw(arg));
        if (!slot(decl, checker)) continue;
        const t = checker.getTypeOfSymbolAtLocation(sig.parameters[i], node);
        if (!nativeBuffer(t, program)) continue;
        if (!roots.has(node)) roots.set(node, []);
        roots.get(node).push(decl);
    }
}

// An options object can be passed on to a service which retained a second
// structural description of the very same factory. Trace the service
// assignment and its contextual signature before changing those copies.
function forwarded(file, checker, values, stores) {
    const owners = new Map();
    for (const d of values) {
        if (!ts.isParameter(d) || !ts.isMethodDeclaration(d.parent) || !ts.isObjectLiteralExpression(d.parent.parent)) continue;
        const obj = d.parent.parent;
        let init = obj;
        while (ts.isParenthesizedExpression(init.parent) || ts.isAsExpression(init.parent)) init = init.parent;
        const owner = init.parent;
        if (!ts.isVariableDeclaration(owner) || owner.initializer !== init) continue;
        const type = checker.getTypeAtLocation(owner);
        if (type.symbol?.declarations?.some((n) => ts.isInterfaceDeclaration(n) && n.getSourceFile() === file)) {
            owners.set(owner, { name: type.symbol.name, key: d.parent.name.text, type });
        }
    }
    const changes = new Map();
    if (!owners.size) return [];
    walk(file, (n) => {
        if (!ts.isCallExpression(n) || !ts.isAsExpression(ts.skipParentheses(n.expression))) return;
        const call = raw(n.expression);
        if (!ts.isPropertyAccessExpression(call)) return;
        const receiver = binding(checker, raw(call.expression));
        if (!receiver) return;
        for (const [i, arg] of n.arguments.entries()) {
            const source = binding(checker, raw(arg));
            const owner = owners.get(source);
            if (!values.has(source) && !owner) continue;
            const linked = new Set([receiver]);
            for (const d of linked) {
                const type = single(d.type);
                if (!type || !ts.isTypeLiteralNode(type) || d.getSourceFile() !== file) continue;
                const property = type.members.find((m) => m.name?.text === call.name.text);
                if (!property?.type || !ts.isFunctionTypeNode(property.type)) continue;
                const target = property.type.parameters[i]?.type;
                if (!target) continue;
                if (owner) {
                    if (
                        ts.isTypeLiteralNode(target) &&
                        target.members.some((p) => p.name?.text === owner.key) &&
                        target.members.every((p) => p.name && owner.type.getProperty(p.name.text))
                    )
                        changes.set(target, owner.name);
                } else {
                    for (const part of ts.isUnionTypeNode(target) ? target.types : [target])
                        if (sliceRecord(part)) changes.set(part, 'ArrayBuffer');
                }
                for (const expr of stores.get(d) ?? []) {
                    const alias = binding(checker, expr);
                    if (alias) linked.add(alias);
                }
                if (ts.isParameter(d))
                    for (const fn of relatedSignatures(d.parent, checker)) {
                        const p = parameters(fn)[parameters(d.parent).indexOf(d)];
                        if (p) linked.add(p);
                    }
            }
        }
    });
    return [...changes].map(([node, text]) => [node.getStart(), node.end, text]);
}
function analyze(file, checker, program) {
    const roots = new Map(),
        stores = new Map(),
        checks = new Set(),
        optional = new Set(),
        derived = new Map();
    function write(decl, expr) {
        if (!decl) return;
        if (!stores.has(decl)) stores.set(decl, []);
        stores.get(decl).push(expr);
        const value = raw(expr);
        if (
            !sliceRecord(single(decl.type)) ||
            !ts.isCallExpression(value) ||
            !ts.isPropertyAccessExpression(value.expression) ||
            value.expression.name.text !== 'slice'
        )
            return;
        const receiver = binding(checker, raw(value.expression.expression));
        if (!receiver) return;
        if (!derived.has(receiver)) derived.set(receiver, new Set());
        derived.get(receiver).add(decl);
    }
    walk(file, (n) => {
        if (ts.isCallExpression(n) || ts.isNewExpression(n)) consumer(n, checker, program, roots);
        if (ts.isVariableDeclaration(n) && n.initializer) write(n, n.initializer);
        if (ts.isBinaryExpression(n)) {
            const decl = binding(checker, n.left);
            if (n.operatorToken.kind === K.EqualsToken) write(decl, n.right);
            if (decl && comparisons.has(n.operatorToken.kind)) {
                if (n.right.kind === K.NullKeyword) checks.add(decl);
                else if (checker.getTypeAtLocation(n.right).flags & ts.TypeFlags.Undefined) optional.add(decl);
            }
        }
    });
    if (!roots.size) return;
    const values = new Set([...roots.values()].flat()),
        callbacks = new Set(),
        casts = new Set();
    for (const d of values) {
        if (d.getSourceFile() !== file || !slot(d, checker)) return;
        for (const other of derived.get(d) ?? []) values.add(other);
        if (ts.isParameter(d)) {
            const i = parameters(d.parent).indexOf(d);
            for (const fn of relatedSignatures(d.parent, checker)) {
                const p = parameters(fn)[i];
                if (p && sliceRecord(single(p.type))) values.add(p);
            }
        }
        for (const expr of stores.get(d) ?? []) {
            const value = raw(expr);
            const type = checker.getTypeAtLocation(value);
            if (type.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null) || nativeBuffer(type, program)) continue;
            const id = binding(checker, value);
            if (id) {
                values.add(id);
                if (ts.isParameter(id) && checks.has(d) && optional.has(d)) {
                    for (const fn of relatedSignatures(id.parent, checker)) {
                        const p = parameters(fn)[parameters(id.parent).indexOf(id)];
                        if (p) {
                            checks.add(p);
                            optional.add(p);
                        }
                    }
                }
                if (ts.isAsExpression(expr) && sliceRecord(single(expr.type))) casts.add(expr);
                continue;
            }
            if (!ts.isCallExpression(value)) return;
            const target = raw(value.expression);
            if (ts.isPropertyAccessExpression(target) && target.name.text === 'slice') {
                if (!values.has(binding(checker, raw(target.expression)))) return;
            } else {
                const provider = binding(checker, target);
                if (!provider || !ts.isAsExpression(expr) || !sliceRecord(single(expr.type)) || !checks.has(d)) return;
                callbacks.add(provider);
            }
            if (ts.isAsExpression(expr) && sliceRecord(single(expr.type))) casts.add(expr);
        }
    }
    const edits = forwarded(file, checker, values, stores);
    for (const d of callbacks) {
        const type = single(d.type);
        if (!type || !ts.isFunctionTypeNode(type) || type.type.kind !== K.UnknownKeyword || d.getSourceFile() !== file) return;
        const result = 'ArrayBuffer | null | undefined';
        edits.push([type.type.getStart(), type.type.end, result]);
        if (ts.isParameter(d)) {
            const i = parameters(d.parent).indexOf(d);
            for (const fn of relatedSignatures(d.parent, checker)) {
                const p = parameters(fn)[i];
                if (!p?.type || p.type.kind !== K.UnknownKeyword || p.getSourceFile() !== file) continue;
                const start = d.type.getStart();
                const full = file.text.slice(start, type.type.getStart()) + result + file.text.slice(type.type.end, d.type.end);
                edits.push([p.type.getStart(), p.type.end, full]);
            }
        }
        for (const expr of stores.get(d) ?? []) {
            if (checker.getTypeAtLocation(expr).flags & ts.TypeFlags.Undefined) continue;
            const id = binding(checker, expr);
            if (!id) return;
            callbacks.add(id);
        }
    }
    for (const d of values) {
        if (!d.type) continue;
        const node = single(d.type);
        // At a join between a guarded callback result and an unassigned
        // branch, make the existing initial undefined explicit. Otherwise
        // the checker retains null even after the callback's null guard.
        if (derived.get(d)?.has(d) && checks.has(d) && ts.isVariableDeclaration(d) && !d.initializer)
            edits.push([d.end, d.end, ' = undefined']);
        const parts = checker.getTypeFromTypeNode(d.type).types ?? [];
        const nullable = checks.has(d) && !parts.some((t) => t.flags & ts.TypeFlags.Null);
        const absent = optional.has(d) && ts.isParameter(d) && !parts.some((t) => t.flags & ts.TypeFlags.Undefined);
        edits.push([node.getStart(), node.end, 'ArrayBuffer' + (nullable ? ' | null' : '') + (absent ? ' | undefined' : '')]);
    }
    for (const expr of casts) edits.push([expr.expression.end, expr.end, '']);
    for (const n of roots.keys()) edits.push([n.expression.getStart(), n.expression.end, raw(n.expression).getText()]);
    edits.sort((a, b) => a[0] - b[0]);
    if (edits.some(([start], i) => i && edits[i - 1][1] > start)) return;
    return { file, edits };
}

export function bufferConsumers(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        if (!file.text.includes('slice') || !file.text.includes(' as ') || file.fileName.includes('/host/')) continue;
        const g = analyze(file, checker, program);
        if (g) groups.push(g);
    }
    return groups;
}
