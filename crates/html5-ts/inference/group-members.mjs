import { K, ts, walk } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const assign = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const shape = (f, name) => f.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === name);
const signature = (api, key) => api.members.find((m) => m.name?.text === key)?.type;
const result = (m) =>
    m?.body?.statements.length === 1 && ts.isReturnStatement(m.body.statements[0]) ? m.body.statements[0].expression : undefined;
const lastMethod = (n) => ts.findAncestor(n, ts.isMethodDeclaration);

function sourceOf(checker, id) {
    const symbol = checker.getSymbolAtLocation(id);
    return symbol?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol).valueDeclaration?.getSourceFile() : undefined;
}

function context(file, name, checker) {
    const api = shape(file, name);
    if (!api) return;
    const own = new Map();
    const nodes = [];
    const changes = new Map();
    walk(file, (n) => {
        nodes.push(n);
        if (ts.isMethodDeclaration(n) && ts.isObjectLiteralExpression(n.parent) && n.parent.parent.type?.getText() === name)
            own.set(n.name.text, n);
    });
    const put = (node, text) => {
        if (node && node.getText() !== text) changes.set(node, [node.getStart(), node.end, text]);
    };
    const drop = (decl) => changes.set(decl, [decl.getFullStart(), decl.end, '']);
    const local = (n) => checker.getSymbolAtLocation(n)?.valueDeclaration;
    const called = (m) => signature(api, m.name.text);
    const returnType = (method, type) => {
        put(called(method)?.type, type);
        put(method.type, type);
    };
    const argument = (method, p, type) => {
        const i = method.parameters.indexOf(p);
        if (i < 0 || !own.has(method.name.text)) return;
        const prev = called(method)?.parameters[i]?.type;
        if (prev && ts.isTypeReferenceNode(prev)) {
            const old = shape(file, prev.typeName.getText());
            if (old && old !== api && nodes.filter((n) => ts.isTypeReferenceNode(n) && n.typeName.getText() === old.name.text).length === 1)
                drop(old);
        }
        put(prev, type);
        put(p.type, type);
    };
    const getter = (decl) => [...own.values()].find((m) => result(m) && local(result(m)) === decl);
    const finish = () => ({ file, edits: [...changes.values()] });
    return { file, api, own, nodes, put, drop, local, returnType, argument, getter, finish };
}

// Store and retrieve a decoded entry with the factory's own exported type.
// Preserve explicit -1 sentinels on individual lookups, never on the array.
function collection(ctx, store, entry) {
    const { nodes, local, own, returnType, argument, put } = ctx;
    const array = local(raw(store.left).expression);
    const type = entry.api.name.text;
    const elements = new Set();
    put(array.type, type + '[]');
    put(store.left, raw(store.left).getText());
    for (const node of nodes) {
        if (assign(node) && local(node.left) === array && ts.isNewExpression(node.right)) put(node.right.typeArguments?.[0], type);
        if (
            ts.isVariableDeclaration(node) &&
            node.initializer &&
            ts.isElementAccessExpression(node.initializer) &&
            local(node.initializer.expression) === array
        )
            elements.add(node);
        if (ts.isReturnStatement(node) && node.expression) {
            const method = lastMethod(node);
            if (!method || own.get(method.name.text) !== method) continue;
            if (local(node.expression) === array) returnType(method, type + '[]');
            if (ts.isElementAccessExpression(node.expression) && local(node.expression.expression) === array) {
                const sentinel = nodes.some(
                    (n) => ts.isReturnStatement(n) && n.expression?.getText() === 'undefined' && lastMethod(n) === method
                );
                returnType(method, type + (sentinel ? ' | undefined' : ''));
            }
        }
    }
    for (const n of nodes) {
        if (!ts.isCallExpression(n) || !ts.isPropertyAccessExpression(n.expression) || n.arguments.length !== 1) continue;
        const method = lastMethod(n);
        if (!method || own.get(method.name.text) !== method) continue;
        const obj = n.expression.expression;
        const key = n.expression.name.text;
        const arg = n.arguments[0];
        if (local(obj) === array && key === 'push') argument(method, local(arg), type);
        if (!elements.has(local(obj)) && !(ts.isElementAccessExpression(obj) && local(obj.expression) === array)) continue;
        const input = signature(entry.api, key)?.parameters[0]?.type;
        if (!input) continue;
        if (ts.isConditionalExpression(arg)) argument(method, local(arg.condition), 'boolean');
        else if (ts.isIdentifier(arg)) {
            const actual = input.getText().endsWith('XpAtJoin') ? type : input.getText();
            argument(method, local(arg), actual);
        }
    }
}

function containers(ctx, checker, source) {
    const { file, put, nodes, local, getter, returnType, drop } = ctx;
    for (const n of nodes) {
        if (
            !assign(n) ||
            !ts.isIdentifier(n.left) ||
            !ts.isCallExpression(n.right) ||
            n.right.arguments.length ||
            sourceOf(checker, n.right.expression) !== source
        )
            continue;
        const decl = local(n.left);
        const method = getter(decl);
        if (!decl?.type || !method) continue;
        const old = ts.isTypeReferenceNode(decl.type) && shape(file, decl.type.typeName.getText());
        if (old && nodes.filter((n) => ts.isTypeReferenceNode(n) && n.typeName.getText() === old.name.text).length === 1) drop(old);
        const name = n.right.expression.getText();
        const type = lastMethod(n)?.parameters.length === 0 ? name + ' | undefined' : name;
        put(decl.type, type);
        returnType(method, type);
    }
}

// An update receives another decoded member. The old JavaScript tried to
// read closure-private stats and membership as properties on that object.
// Resolve the corresponding getters from the exact local each one returns.
function memberUpdate(member, vars) {
    const { own, nodes, local, getter, put, argument } = member;
    const stats = nodes.find((n) => ts.isVariableDeclaration(n) && n.type?.getText() === 'PlayerStat[]');
    const stat =
        stats &&
        [...own.values()].find((m) => {
            const value = result(m);
            return value && ts.isElementAccessExpression(value) && local(value.expression) === stats;
        });
    const read = nodes.find(
        (n) => ts.isElementAccessExpression(n) && ts.isPropertyAccessExpression(n.expression) && n.expression.name.text === 'xpAtJoin'
    );
    if (!read || !stat) return false;
    const method = lastMethod(read);
    const [param] = method.parameters;
    const copy = method.body.statements.at(-1)?.expression;
    if (!copy || !assign(copy) || !ts.isPropertyAccessExpression(copy.right) || local(copy.right.expression) !== param) return false;
    const flag = getter(local(copy.left));
    if (!flag) return false;
    const arg = param.name.text;
    argument(method, param, member.api.name.text);
    put(read, arg + '.' + stat.name.text + '(' + read.argumentExpression.getText() + ')');
    put(copy.right, arg + '.' + flag.name.text + '()');
    // Newer revisions also transfer a sparse table. Its getter returns the
    // numeric-key dictionary itself, not an array of { id, value } wrappers.
    const loop = method.body.statements.find(ts.isForInStatement);
    if (!loop) return true;
    const container = local(loop.expression);
    const access = container?.initializer?.expression;
    if (!access || !ts.isPropertyAccessExpression(access)) return false;
    const entries = vars.own.get(access.name.text);
    const table = entries && result(entries);
    const record = table && vars.local(table)?.type;
    if (record?.getText() !== 'Record<number, unknown>') return false;
    const call = loop.statement.statements[0]?.expression;
    if (!call || !ts.isCallExpression(call) || call.arguments.length !== 2) return false;
    vars.returnType(entries, record.getText());
    const key = loop.initializer.declarations[0].name.text;
    put(call.arguments[0], 'Number(' + key + ')');
    put(call.arguments[1], loop.expression.getText() + '[Number(' + key + ')]');
    return true;
}

export function groupMembers(program, files) {
    const file = files.find((f) => f.fileName.endsWith('/PlayerGroup.ts'));
    if (!file) return [];
    const checker = program.getTypeChecker();
    const group = context(file, 'PlayerGroup', checker);
    if (!group) return [];
    const decode = group.own.get('decode');
    if (!decode) return [];
    const pairs = [];
    let vars;
    for (const n of group.nodes) {
        if (!assign(n) || !ts.isCallExpression(n.right) || lastMethod(n) !== decode) continue;
        const callee = raw(n.right.expression);
        if (!ts.isIdentifier(callee)) continue;
        const source = sourceOf(checker, callee);
        const entry = source && context(source, callee.text, checker);
        if (!entry) continue;
        if (ts.isElementAccessExpression(raw(n.left))) pairs.push({ store: n, entry });
        else if (!n.right.arguments.length && ts.isIdentifier(n.left)) vars = entry;
    }
    const member = pairs.find((p) => p.entry.file.text.includes('xpAtJoin'))?.entry;
    if (!member || !vars || pairs.length !== 2 || !memberUpdate(member, vars)) return [];
    for (const { store, entry } of pairs) collection(group, store, entry);
    containers(group, checker, vars.file);
    containers(member, checker, vars.file);
    return [group, member, vars].map((c) => c.finish()).filter((c) => c.edits.length);
}
