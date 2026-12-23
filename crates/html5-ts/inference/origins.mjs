import { K, ts, walk } from './compiler.mjs';

function core(node) {
    while (
        ts.isAsExpression(node) ||
        ts.isParenthesizedExpression(node) ||
        ts.isNonNullExpression(node) ||
        ts.isTypeAssertionExpression(node)
    )
        node = node.expression;
    return node;
}

function append(map, key, value) {
    if (!key) return;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(value);
}

// Interface signatures and casts at a call site have no parameter bindings
// in the actual body. Connect them to implementations using the owning API.
function register(checker, index, methods, fn) {
    let owner, key;
    if (ts.isMethodDeclaration(fn) && fn.body && ts.isIdentifier(fn.name)) {
        key = fn.name.text;
        if (ts.isClassDeclaration(fn.parent) && fn.parent.name) {
            const self = fn.parameters[0];
            owner = checker.getTypeAtLocation(self?.name.text === 'this' && self.type ? self.type : fn.parent.name);
        } else if (ts.isObjectLiteralExpression(fn.parent)) {
            owner = checker.getContextualType(fn.parent) ?? checker.getTypeAtLocation(fn.parent);
        }
    } else if (ts.isBinaryExpression(fn) && fn.operatorToken.kind === K.EqualsToken && ts.isPropertyAccessExpression(fn.left)) {
        if (!ts.isFunctionExpression(fn.right) && !ts.isArrowFunction(fn.right)) return;
        key = fn.left.name.text;
        owner = checker.getTypeAtLocation(fn.left.expression);
        fn = fn.right;
    }
    const actual = index.byType.get(owner);
    if (!actual) return;
    if (!methods.has(key)) methods.set(key, new Map());
    const table = methods.get(key);
    table.set(actual, table.has(actual) ? undefined : fn);
}

function implementation(checker, index, methods, call) {
    const access = core(call.expression);
    if (!ts.isPropertyAccessExpression(access)) return;
    const key = access.name.text;
    const table = methods.get(key);
    if (!table) return;
    const type = checker.getNonNullableType(checker.getTypeAtLocation(core(access.expression)));
    const exact = index.byType.get(type) ?? index.byType.get(type.target);
    if (exact) return table.get(exact);
    const resolved = checker.getResolvedSignature(call)?.declaration;
    if (core(access.expression) === access.expression && resolved?.body && ts.isMethodDeclaration(resolved)) return resolved;
    if (ts.isObjectLiteralExpression(core(access.expression))) return;
    const members = type.getProperties();
    if (members.length < 2 || type.isUnionOrIntersection()) return;
    const matches = [...(index.byMember.get(key) ?? [])].filter((candidate) => {
        if (!members.every((m) => candidate.members.has(m.name))) return false;
        const signatures = checker.getTypeOfPropertyOfType(candidate.type, key)?.getCallSignatures();
        return signatures?.some((s) => s.minArgumentCount <= call.arguments.length && call.arguments.length <= s.parameters.length);
    });
    if (matches.length === 1) return table.get(matches[0]);
}

// Keep writes to an array's elements separate from bindings to the array
// itself. A guessed annotation such as (number | undefined)[] must not turn
// an observed factory result into a number at the next read.
export function origins(checker, files, index) {
    const writes = new Map();
    const aliases = new Map();
    const elements = new Map();
    const methods = new Map();
    const calls = [];
    function binding(node) {
        node = core(node);
        if (ts.isPropertyAccessExpression(node)) node = node.name;
        if (ts.isIdentifier(node)) return checker.getSymbolAtLocation(node)?.valueDeclaration;
    }
    // A cached element can be reset to a sentinel between transfers. A
    // guarded restore "if (x !== sentinel) { a[i] = x; }" never stores it.
    function excluded(node) {
        if (!ts.isIdentifier(node) || !ts.isBinaryExpression(node.parent) || !ts.isElementAccessExpression(node.parent.left)) return;
        let stmt = node.parent.parent;
        if (!ts.isExpressionStatement(stmt)) return;
        if (ts.isBlock(stmt.parent) && stmt.parent.statements[0] === stmt) stmt = stmt.parent;
        if (!ts.isIfStatement(stmt.parent) || stmt.parent.thenStatement !== stmt) return;
        const test = stmt.parent.expression;
        if (
            !ts.isBinaryExpression(test) ||
            test.operatorToken.kind !== K.ExclamationEqualsEqualsToken ||
            binding(test.left) !== binding(node)
        )
            return;
        const sentinel = binding(test.right);
        if (sentinel && ts.isVariableDeclaration(sentinel) && sentinel.parent.flags & ts.NodeFlags.Const) return sentinel;
    }
    for (const file of files)
        walk(file, (node) => {
            if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer) {
                append(writes, node, node.initializer);
                // For immutable aliases, writes through either name mutate the same array.
                if (node.parent.flags & ts.NodeFlags.Const && ts.isIdentifier(core(node.initializer))) {
                    const original = binding(node.initializer);
                    if (original && ts.isVariableDeclaration(original) && original.parent.flags & ts.NodeFlags.Const)
                        append(aliases, original, node.name);
                }
            }
            if (ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken) {
                const left = core(node.left);
                if (ts.isElementAccessExpression(left)) append(elements, binding(left.expression), node.right);
                else append(writes, binding(left), node.right);
            }
            if (ts.isMethodDeclaration(node) || ts.isBinaryExpression(node)) register(checker, index, methods, node);
            if (!ts.isCallExpression(node) || !node.arguments.length) return;
            const member = core(node.expression);
            if (!ts.isPropertyAccessExpression(member)) return;
            if (member.name.text === 'push') {
                for (const arg of node.arguments) append(elements, binding(member.expression), arg);
            } else calls.push(node);
        });
    const targets = new Map();
    for (const call of calls) {
        const fn = implementation(checker, index, methods, call);
        if (!fn || call.arguments.some(ts.isSpreadElement)) continue;
        const args = fn.parameters.filter((p) => p.name.text !== 'this');
        for (const [i, param] of args.entries()) {
            if (!call.arguments[i] || param.dotDotDotToken) continue;
            append(writes, param, call.arguments[i]);
            if (!param.type) continue;
            const type = checker.getNonNullableType(checker.getTypeFromTypeNode(param.type));
            if (type.flags & ts.TypeFlags.Object && !checker.isArrayType(type) && !index.byType.has(type) && type.getProperties().length)
                append(targets, type, param);
        }
    }
    const result = new Map();
    for (const [type, params] of targets) {
        const sources = new Set();
        const seen = new Set(),
            arrays = new Set(),
            values = new Set();
        let indexed = false,
            conflict = false;
        function visit(expr, array = false, throughArray = false) {
            const node = core(expr);
            if (ts.isConditionalExpression(node)) {
                visit(node.whenTrue, array, throughArray);
                visit(node.whenFalse, array, throughArray);
                return;
            }
            if (node.kind === K.NullKeyword || (ts.isIdentifier(node) && node.text === 'undefined')) return;
            if (ts.isElementAccessExpression(node) && !array) return visit(node.expression, true, true);
            if (ts.isArrayLiteralExpression(node) && array) {
                for (const value of node.elements) visit(value, false, true);
                return;
            }
            const key = binding(node);
            if (key) {
                const visited = array ? arrays : throughArray ? values : seen;
                const skip = array ? undefined : excluded(node);
                const path = skip ? node : key;
                if (visited.has(path)) return;
                visited.add(path);
                if (array) {
                    for (const alias of aliases.get(key) ?? []) visit(alias, true, true);
                    for (const value of elements.get(key) ?? []) visit(value, false, true);
                }
                for (const value of writes.get(key) ?? []) if (!skip || binding(value) !== skip) visit(value, array, throughArray);
                if (writes.has(key) || array) return;
            }
            if (array) return;
            const value = checker.getNonNullableType(checker.getTypeAtLocation(node));
            const source = index.byType.get(value) ?? index.byType.get(value.target);
            if (source) {
                sources.add(source);
                if (throughArray) indexed = true;
            } else if (
                ts.isObjectLiteralExpression(node) ||
                value.flags &
                    (ts.TypeFlags.StringLike |
                        ts.TypeFlags.NumberLike |
                        ts.TypeFlags.BooleanLike |
                        ts.TypeFlags.BigIntLike |
                        ts.TypeFlags.ESSymbolLike)
            )
                conflict = true;
        }
        for (const param of new Set(params)) for (const expr of writes.get(param) ?? []) visit(expr);
        if (indexed && !conflict && sources.size && type.getProperties().every((p) => [...sources].every((s) => s.members.has(p.name))))
            result.set(type, sources);
    }
    return result;
}
