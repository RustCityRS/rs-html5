import { K, ts, walk } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const decl = (c, n) => c.getSymbolAtLocation(ts.isPropertyAccessExpression(n) ? n.name : n)?.valueDeclaration;
const assign = (n) => n && ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const unk = (n) => n?.kind === K.UnknownKeyword;
const missing = (n) => n && ts.isIdentifier(n) && n.text === 'undefined';
const variable = (s) =>
    s && ts.isVariableStatement(s) && s.declarationList.declarations.length === 1 ? s.declarationList.declarations[0] : undefined;
const expression = (s) => (s && ts.isExpressionStatement(s) ? s.expression : undefined);
const one = (s) => (s && ts.isBlock(s) && s.statements.length === 1 ? s.statements[0] : undefined);
const empty = (n) => ts.isObjectLiteralExpression(n) && !n.properties.length;
const eq = (n, v, op) => ts.isBinaryExpression(n) && n.operatorToken.kind === op && n.left.getText() === v.name.text && missing(n.right);
const miss = (s, v) =>
    s &&
    ts.isIfStatement(s) &&
    !s.elseStatement &&
    (eq(s.expression, v, K.EqualsEqualsEqualsToken) || eq(s.expression, v, K.EqualsEqualsToken)) &&
    missing(one(s.thenStatement)?.expression) &&
    ts.isReturnStatement(one(s.thenStatement));
const change = (n, text) => [n.getStart(), n.end, text];

function traversal(c, fn, root, keys, loop, write) {
    const slot = root?.initializer,
        get = keys?.initializer;
    if (
        !slot ||
        !ts.isElementAccessExpression(slot) ||
        !ts.isPropertyAccessExpression(slot.expression) ||
        slot.expression.expression.kind !== K.ThisKeyword ||
        decl(c, slot.argumentExpression) !== fn.parameters[0] ||
        !get ||
        !ts.isCallExpression(get) ||
        get.arguments.length ||
        !ts.isPropertyAccessExpression(get.expression) ||
        decl(c, get.expression.expression) !== fn.parameters[1] ||
        !loop ||
        !ts.isForStatement(loop) ||
        !ts.isBlock(loop.statement)
    )
        return;
    const init = loop.initializer,
        test = loop.condition,
        inc = loop.incrementor;
    if (
        !init ||
        !test ||
        !ts.isBinaryExpression(test) ||
        test.operatorToken.kind !== K.LessThanToken ||
        !inc ||
        !ts.isPostfixUnaryExpression(inc) ||
        inc.operator !== K.PlusPlusToken
    )
        return;
    const index = decl(c, test.left);
    if (
        !index ||
        decl(c, inc.operand) !== index ||
        (write
            ? !assign(init) || decl(c, init.left) !== index || init.right.getText() !== '0'
            : !ts.isVariableDeclarationList(init) ||
              init.declarations.length !== 1 ||
              init.declarations[0] !== index ||
              index.initializer?.getText() !== '0')
    )
        return;
    const length = write ? test.right.left : test.right;
    if (
        write &&
        (!ts.isBinaryExpression(test.right) || test.right.operatorToken.kind !== K.MinusToken || test.right.right.getText() !== '1')
    )
        return;
    if (!ts.isPropertyAccessExpression(length) || length.name.text !== 'length' || decl(c, length.expression) !== keys) return;
    const access = (n) =>
        ts.isElementAccessExpression(n) &&
        decl(c, raw(n.expression)) === root &&
        ts.isElementAccessExpression(n.argumentExpression) &&
        decl(c, n.argumentExpression.expression) === keys &&
        decl(c, n.argumentExpression.argumentExpression) === index;
    return { field: decl(c, slot.expression), get: decl(c, get.expression), access };
}

// Both routes must traverse the same key sequence from the same root.
// The writer builds dictionaries up to length - 1, and stores only the
// typed parameter at the last key. A reader can miss at every depth.
function trie(c, cls, read, write) {
    const [keys, root, first, loop, ret, more] = read.body.statements;
    const [idx, path, node, init, insert, final, ...tail] = write.body.statements;
    const link = traversal(c, read, variable(root), variable(keys), loop, false);
    const store = traversal(c, write, variable(node), variable(path), insert, true);
    if (
        !link?.field ||
        !link.get ||
        link.field !== store?.field ||
        link.get !== store.get ||
        more ||
        !variable(idx) ||
        !fixedPath(c, link.get)
    )
        return;
    if (
        tail.some(
            (s) =>
                !ts.isExpressionStatement(s) ||
                !ts.isCallExpression(s.expression) ||
                !ts.isPropertyAccessExpression(s.expression.expression) ||
                s.expression.expression.name.text !== 'push' ||
                s.expression.arguments.length !== 1 ||
                decl(c, s.expression.arguments[0]) !== write.parameters[2]
        )
    )
        return;
    const field = link.field,
        a = variable(root),
        b = variable(node);
    if (
        !field.type ||
        !ts.isArrayTypeNode(field.type) ||
        !unk(field.type.elementType) ||
        !miss(first, a) ||
        !ret ||
        !ts.isReturnStatement(ret) ||
        !ret.expression ||
        decl(c, ret.expression) !== a
    )
        return;
    const [step, test, extra] = loop.statement.statements,
        next = expression(step);
    if (extra || !assign(next) || decl(c, next.left) !== a || !link.access(next.right) || !miss(test, a)) return;
    const setup = expression(one(init?.thenStatement)),
        branch = one(insert.statement);
    if (
        !init ||
        !ts.isIfStatement(init) ||
        init.elseStatement ||
        !eq(init.expression, b, K.EqualsEqualsEqualsToken) ||
        !assign(setup) ||
        decl(c, setup.left) !== b ||
        !assign(setup.right) ||
        setup.right.left.getText() !== b.initializer.getText() ||
        !empty(setup.right.right) ||
        !branch ||
        !ts.isIfStatement(branch)
    )
        return;
    const absent = branch.expression,
        create = expression(one(branch.thenStatement)),
        load = expression(one(branch.elseStatement)),
        put = expression(final);
    if (
        !ts.isBinaryExpression(absent) ||
        !store.access(absent.left) ||
        absent.operatorToken.kind !== K.EqualsEqualsEqualsToken ||
        !missing(absent.right) ||
        !assign(create) ||
        decl(c, create.left) !== b ||
        !assign(create.right) ||
        !store.access(create.right.left) ||
        !empty(create.right.right) ||
        !assign(load) ||
        decl(c, load.left) !== b ||
        !store.access(load.right) ||
        !assign(put) ||
        !store.access(put.left) ||
        decl(c, put.right) !== write.parameters[2]
    )
        return;
    const item = write.parameters[2].type;
    if (!item || !ts.isTypeReferenceNode(item) || !ts.isIdentifier(item.typeName) || item.typeArguments) return;
    const product = c.getTypeFromTypeNode(item).symbol?.valueDeclaration;
    if (!product || !ts.isClassDeclaration(product) || a.type || !ts.isIdentifier(a.name) || !ts.isIdentifier(b.name)) return;
    let other = false;
    const dict = 'Record<number, unknown>';
    const edits = [];
    walk(cls, (n) => {
        if (
            !ts.isPropertyAccessExpression(n) ||
            decl(c, n) !== field ||
            n === a.initializer.expression ||
            n === b.initializer.expression ||
            n === setup.right.left.expression
        )
            return;
        const op = n.parent;
        if (
            !assign(op) ||
            op.left !== n ||
            !ts.isNewExpression(op.right) ||
            op.right.expression.getText() !== 'Array' ||
            !unk(op.right.typeArguments?.[0])
        )
            other = true;
        else edits.push(change(op.right.typeArguments[0], dict));
    });
    if (other || field.initializer || !edits.length) return;
    const name = item.getText();
    // Keep dynamic indexing internal. No recursive synthetic node alias,
    // and no assumption that an intermediate dictionary is a product.
    edits.push(
        change(field.type.elementType, dict),
        change(read.type, name + ' | undefined'),
        [a.name.end, a.name.end, ': unknown'],
        change(next.right.expression, '(' + a.name.text + ' as ' + dict + ')'),
        change(ret.expression, a.name.text + ' as ' + name)
    );
    for (const access of [absent.left, create.right.left, load.right, put.left]) edits.push(change(access.expression, b.name.text));
    edits.push([load.right.end, load.right.end, ' as ' + dict]);
    return { read, write, product, field, file: cls.getSourceFile(), edits };
}

// A separate most-recent entry is valid on the key-equality branch only
// when the key and value are invalidated and installed as a pair.
function paired(c, file, key, value) {
    if (
        !key ||
        !value ||
        !ts.isVariableDeclaration(key) ||
        !ts.isVariableDeclaration(value) ||
        !missing(key.initializer) ||
        !missing(value.initializer)
    )
        return false;
    const updates = new Map();
    let conflict = false;
    walk(file, (n) => {
        if (!ts.isIdentifier(n) || (n.text !== key.name.text && n.text !== value.name.text) || !ts.isAssignmentTarget(n)) return;
        const d = decl(c, n);
        if (d !== key && d !== value) return;
        const op = n.parent,
            block = op.parent.parent;
        if (!assign(op) || !ts.isExpressionStatement(op.parent) || !ts.isBlock(block)) {
            conflict = true;
            return;
        }
        if (!updates.has(block)) updates.set(block, new Map());
        const pair = updates.get(block);
        if (pair.has(d)) conflict = true;
        pair.set(d, op.right);
    });
    let installed = false;
    for (const pair of updates.values()) {
        const k = pair.get(key),
            v = pair.get(value);
        if (!k || !v) return false;
        if (missing(k) && missing(v)) continue;
        if (
            !ts.isCallExpression(k) ||
            !ts.isPropertyAccessExpression(k.expression) ||
            !ts.isIdentifier(v) ||
            decl(c, k.expression.expression) !== decl(c, v)
        )
            return false;
        const type = c.getTypeAtLocation(v);
        if (type !== type.getNonNullableType() || type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)) return false;
        installed = true;
    }
    return !conflict && installed;
}

function dispatch(c, file, op, entries) {
    const publish = decl(c, op.left),
        local = decl(c, op.right);
    if (
        !publish ||
        publish.getSourceFile() !== file ||
        !ts.isPropertyDeclaration(publish) ||
        !publish.type ||
        !ts.isFunctionTypeNode(publish.type) ||
        !unk(publish.type.type) ||
        !local ||
        local.getSourceFile() !== file ||
        !ts.isVariableDeclaration(local) ||
        !local.initializer ||
        !ts.isArrowFunction(local.initializer)
    )
        return;
    const fn = local.initializer;
    const branch = ts.isBlock(fn.body) && fn.body.statements.at(-1);
    if (!branch || !ts.isIfStatement(branch) || !ts.isBlock(branch.thenStatement) || !ts.isBinaryExpression(branch.expression)) return;
    const [first, fill, ret, extra] = branch.thenStatement.statements,
        slot = variable(first),
        hit = one(branch.elseStatement);
    const lookup = slot?.initializer;
    if (
        !lookup ||
        !ts.isCallExpression(lookup) ||
        !ts.isPropertyAccessExpression(lookup.expression) ||
        extra ||
        !fill ||
        !ts.isIfStatement(fill) ||
        fill.elseStatement ||
        !eq(fill.expression, slot, K.EqualsEqualsEqualsToken) ||
        !ret ||
        !ts.isReturnStatement(ret) ||
        !ret.expression ||
        decl(c, ret.expression) !== slot ||
        !hit ||
        !ts.isReturnStatement(hit) ||
        !hit.expression ||
        !ts.isIdentifier(hit.expression)
    )
        return;
    const entry = entries.get(decl(c, lookup.expression));
    if (!entry) return;
    const set = expression(one(fill.thenStatement));
    if (!assign(set) || decl(c, set.left) !== slot || !ts.isCallExpression(set.right)) return;
    const maker = decl(c, set.right.expression),
        current = decl(c, hit.expression);
    if (
        !maker?.type ||
        maker.getSourceFile() !== file ||
        !ts.isFunctionTypeNode(maker.type) ||
        !current?.type ||
        c.getTypeFromTypeNode(current.type).getNonNullableType().symbol?.valueDeclaration !== entry.product
    )
        return;
    const make = file.statements.map(expression).filter((s) => assign(s) && decl(c, s.left) === maker);
    if (make.length !== 1 || !ts.isArrowFunction(make[0].right)) return;
    let alloc = false,
        stored = false;
    walk(make[0].right, (n) => {
        if (ts.isNewExpression(n) && c.getTypeAtLocation(n).symbol?.valueDeclaration === entry.product) alloc = true;
        if (
            ts.isCallExpression(n) &&
            ts.isPropertyAccessExpression(n.expression) &&
            decl(c, n.expression) === entry.write &&
            decl(c, n.expression.expression) === decl(c, lookup.expression.expression)
        )
            stored = true;
    });
    if (!alloc || !stored) return;
    const id = branch.expression.operatorToken.kind === K.BarBarToken ? branch.expression.left : branch.expression;
    if (
        !ts.isBinaryExpression(id) ||
        id.operatorToken.kind !== K.ExclamationEqualsEqualsToken ||
        !ts.isIdentifier(id.right) ||
        decl(c, id.left) !== fn.parameters[0] ||
        !(c.getTypeAtLocation(id.left).flags & ts.TypeFlags.Number) ||
        !paired(c, file, decl(c, id.right), current)
    )
        return;
    const type = c.typeToString(c.getTypeFromTypeNode(current.type).getNonNullableType(), publish);
    if (!ts.isIdentifierText(type, ts.ScriptTarget.Latest)) return;
    const edits = [change(publish.type.type, type), [hit.expression.end, hit.expression.end, '!']];
    if (maker.type.type.getText() !== type) edits.push(change(maker.type.type, type));
    return { file, edits };
}

export function trieResults(program, files) {
    const c = program.getTypeChecker(),
        entries = new Map(),
        groups = [];
    for (const file of files) {
        if (!file.text.includes('Array<unknown>')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls)) continue;
            const methods = cls.members.filter((m) => ts.isMethodDeclaration(m) && m.body);
            for (const read of methods) {
                if (read.parameters.length !== 2 || !unk(read.type) || read.body.statements.length !== 5) continue;
                for (const write of methods) {
                    if (write.parameters.length !== 3 || write.body.statements.length < 6) continue;
                    const entry = trie(c, cls, read, write);
                    if (entry) entries.set(read, entry);
                }
            }
        }
    }
    if (entries.size) {
        // A public root used outside its class has no closed set of writers.
        for (const [read, { field }] of entries) {
            for (const file of files) {
                if (!file.text.includes(field.name.text)) continue;
                walk(file, (n) => {
                    if (
                        ts.isPropertyAccessExpression(n) &&
                        n.name.text === field.name.text &&
                        decl(c, n) === field &&
                        ts.findAncestor(n, ts.isClassLike) !== field.parent
                    )
                        entries.delete(read);
                });
            }
        }
        for (const product of new Set([...entries.values()].map((entry) => entry.product))) groups.push(...platformResults(c, product));
        for (const entry of entries.values()) groups.push(entry);
        for (const file of files)
            for (const s of file.statements) {
                const op = expression(s);
                if (!assign(op) || !ts.isPropertyAccessExpression(op.left) || !ts.isIdentifier(op.right)) continue;
                const change = dispatch(c, file, op, entries);
                if (change) groups.push(change);
            }
    }
    // Distinct accessors can share a declaration. Avoid editing the same
    // annotation twice when more than one path led to it.
    const occupied = new Map();
    const included = new Set(files);
    return groups.filter(({ file, edits }) => {
        if (!included.has(file)) return false;
        if (!occupied.has(file)) occupied.set(file, new Set());
        const starts = occupied.get(file);
        const unique = new Set(edits.map(([start]) => start));
        if (unique.size !== edits.length || edits.some(([start]) => starts.has(start))) return false;
        for (const start of unique) starts.add(start);
        return true;
    });
}

// A record property can come straight from a platform call. Match a
// receiver's full set of members to the DOM declaration before propagating
// its result through a guarded indexed getter.
function platformResults(c, product) {
    const context = c.resolveName('WebGLRenderingContext', product, ts.SymbolFlags.Type, false);
    if (!context || !context.declarations?.some((d) => d.getSourceFile().isDeclarationFile)) return [];
    const dom = c.getDeclaredTypeOfSymbol(context);
    const compatible = (t) => {
        const names = t.getProperties();
        return names.length >= 5 && names.every((k) => dom.getProperty(k.name));
    };
    const changes = [];
    for (const method of product.members) {
        if (!ts.isMethodDeclaration(method) || !unk(method.type) || method.body?.statements.length !== 1) continue;
        const [guard] = method.body.statements;
        if (
            !ts.isIfStatement(guard) ||
            !ts.isBinaryExpression(guard.expression) ||
            guard.expression.operatorToken.kind !== K.EqualsEqualsEqualsToken ||
            !missing(guard.expression.right)
        )
            continue;
        const miss = one(guard.thenStatement),
            hit = one(guard.elseStatement);
        if (
            !miss ||
            !ts.isReturnStatement(miss) ||
            !missing(miss.expression) ||
            !hit ||
            !ts.isReturnStatement(hit) ||
            !hit.expression ||
            !ts.isPropertyAccessExpression(hit.expression)
        )
            continue;
        const access = hit.expression.expression;
        if (
            !ts.isElementAccessExpression(access) ||
            access.getText() !== guard.expression.left.getText() ||
            !ts.isPropertyAccessExpression(access.expression)
        )
            continue;
        const field = decl(c, access.expression),
            member = hit.expression.name.text;
        if (!field?.type || !ts.isArrayTypeNode(field.type) || !ts.isTypeLiteralNode(field.type.elementType)) continue;
        const edits = [],
            slots = [field.type.elementType],
            calls = new Set(),
            types = new Set();
        let bad = false;
        walk(product, (n) => {
            if (!assign(n)) return;
            const target = raw(n.left);
            if (ts.isPropertyAccessExpression(target) && decl(c, target) === field) {
                const t = ts.isNewExpression(n.right) && n.right.typeArguments?.[0];
                if (!t || !ts.isTypeLiteralNode(t)) bad = true;
                else slots.push(t);
                return;
            }
            if (!ts.isElementAccessExpression(target) || decl(c, target.expression) !== field) return;
            const prop = ts.isObjectLiteralExpression(n.right) && n.right.properties.find((m) => m.name?.text === member);
            const v = prop && ts.isPropertyAssignment(prop) && decl(c, prop.initializer);
            const call = v && ts.isVariableDeclaration(v) && v.initializer;
            if (
                !call ||
                !ts.isCallExpression(call) ||
                !ts.isPropertyAccessExpression(call.expression) ||
                !compatible(c.getTypeAtLocation(call.expression.expression)) ||
                !unk(v.type)
            ) {
                bad = true;
                return;
            }
            const key = call.expression.name.text;
            const sig = c.getTypeOfPropertyOfType(dom, key)?.getCallSignatures();
            if (sig?.length !== 1 || sig[0].parameters.length !== call.arguments.length) {
                bad = true;
                return;
            }
            calls.add(key);
            types.add(c.typeToString(sig[0].getReturnType(), method));
            edits.push([v.name.end, v.type.end, '']);
        });
        if (bad || calls.size !== 1 || types.size !== 1) continue;
        const [name] = calls,
            [type] = types;
        if (type.includes('undefined') || type.includes('any') || type.includes('unknown')) continue;
        walk(product, (n) => {
            if (!ts.isTypeLiteralNode(n) || !compatible(c.getTypeFromTypeNode(n))) return;
            const m = n.members.find((m) => m.name?.text === name);
            if (m?.type && ts.isFunctionTypeNode(m.type) && unk(m.type.type)) edits.push(change(m.type.type, type));
        });
        for (const slot of slots) {
            const prop = slot.members.find((m) => m.name?.text === member);
            if (!unk(prop?.type)) bad = true;
            else edits.push(change(prop.type, type));
        }
        if (!bad) changes.push({ file: product.getSourceFile(), edits: [...edits, change(method.type, type + ' | undefined')] });
    }
    return changes;
}

// A variable-length path could end on an intermediate dictionary. Accept
// only nonempty fixed-width numeric views, allocated once per key object.
function fixedPath(c, method) {
    if (!ts.isMethodDeclaration(method) || !method.body) return false;
    const exits = [];
    walk(method.body, (n) => {
        if (ts.isReturnStatement(n)) exits.push(n.expression);
    });
    const [result, extra] = exits;
    if (!result || extra || !ts.isPropertyAccessExpression(result) || result.expression.kind !== K.ThisKeyword) return false;
    const field = decl(c, result);
    if (!field || !ts.isPropertyDeclaration(field) || field.parent !== method.parent) return false;
    const values = field.initializer ? [field.initializer] : [];
    walk(method.parent, (n) => {
        if (assign(n) && ts.isPropertyAccessExpression(n.left) && decl(c, n.left) === field) values.push(n.right);
    });
    const [value] = values;
    if (
        values.length !== 1 ||
        !ts.isNewExpression(value) ||
        value.arguments?.length !== 1 ||
        !/^Uint(8|16|32)Array$/.test(value.expression.getText())
    )
        return false;
    function number(n) {
        n = ts.skipParentheses(n);
        const t = c.getTypeAtLocation(n);
        if (t.isNumberLiteral()) return t.value;
        if (!ts.isBinaryExpression(n)) return NaN;
        const a = number(n.left),
            b = number(n.right);
        if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN;
        if (n.operatorToken.kind === K.PlusToken) return a + b;
        if (n.operatorToken.kind === K.BarToken) return a | b;
        if (n.operatorToken.kind === K.SlashToken) return a / b;
        return NaN;
    }
    return number(value.arguments[0]) >= 1;
}
