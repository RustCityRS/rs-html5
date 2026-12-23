import { dirname, relative } from 'node:path';
import { K, ts, walk, relatedSignatures } from './compiler.mjs';

function unwrap(node) {
    while (ts.isAsExpression(node) || ts.isParenthesizedExpression(node) || ts.isNonNullExpression(node)) node = node.expression;
    return node;
}

function member(call, name) {
    if (!ts.isCallExpression(call) || call.questionDotToken) return;
    const target = unwrap(call.expression);
    if (ts.isPropertyAccessExpression(target) && !target.questionDotToken && target.name.text === name) return unwrap(target.expression);
}

function same(a, b, checker) {
    a = unwrap(a);
    b = unwrap(b);
    if (ts.isIdentifier(a) && ts.isIdentifier(b)) {
        const symbol = checker.getSymbolAtLocation(a);
        return symbol && symbol === checker.getSymbolAtLocation(b);
    }
    if (ts.isPropertyAccessExpression(a) && ts.isPropertyAccessExpression(b))
        return a.name.text === b.name.text && same(a.expression, b.expression, checker);
    if (ts.isCallExpression(a) && ts.isCallExpression(b) && !a.arguments.length && !b.arguments.length)
        return same(a.expression, b.expression, checker);
    return a.kind === K.ThisKeyword && b.kind === K.ThisKeyword;
}

function coarse(node) {
    if (node.kind === K.UnknownKeyword || (ts.isTypeLiteralNode(node) && !node.members.length)) return true;
    return ts.isUnionTypeNode(node) && node.types.every((t) => (ts.isLiteralTypeNode(t) && t.literal.kind === K.NullKeyword) || coarse(t));
}

// The cache mutates recency metadata on insertion. It is not a prerequisite
// of a newly constructed value. Keep bookkeeping local to the implementation.
function storage(checker, cls) {
    const type = checker.getTypeAtLocation(cls);
    const find = type.getProperty('find')?.valueDeclaration;
    const put = type.getProperty('put')?.valueDeclaration;
    if (!find?.body || !put?.body || !find.type || !coarse(find.type) || find.parameters.length !== 1 || put.parameters.length !== 3)
        return;
    const slot = find.body.statements[0]?.declarationList?.declarations[0]?.initializer;
    if (
        !slot ||
        !ts.isElementAccessExpression(slot) ||
        !ts.isPropertyAccessExpression(slot.expression) ||
        !same(slot.argumentExpression, find.parameters[0].name, checker)
    )
        return;
    const field = checker.getSymbolAtLocation(slot.expression.name)?.valueDeclaration;
    const value = put.parameters[0];
    if (!field?.type || !ts.isArrayTypeNode(field.type) || field.type.elementType.kind !== K.UnknownKeyword || !value.type) return;
    const stores = put.body.statements.some((stmt) => {
        const e = stmt.expression;
        return (
            e &&
            ts.isBinaryExpression(e) &&
            e.operatorToken.kind === K.EqualsToken &&
            ts.isElementAccessExpression(e.left) &&
            same(slot.expression, e.left.expression, checker) &&
            same(e.right, value.name, checker) &&
            same(e.left.argumentExpression, put.parameters[2].name, checker)
        );
    });
    if (!stores) return;
    const file = find.getSourceFile();
    const edits = [];
    for (const decl of type.symbol.declarations) {
        if ((!ts.isClassDeclaration(decl) && !ts.isInterfaceDeclaration(decl)) || decl.typeParameters || decl.getSourceFile() !== file)
            return;
        edits.push([decl.name.end, decl.name.end, '<T extends {} = {}>']);
    }
    if (field.getSourceFile() !== file || put.getSourceFile() !== file) return;
    let input = 'T';
    if (!coarse(value.type)) {
        if (!ts.isTypeReferenceNode(value.type)) return;
        const props = checker.getTypeAtLocation(value.type).getProperties();
        const writes = new Set();
        for (const stmt of put.body.statements) {
            const expr = stmt.expression;
            if (
                expr &&
                ts.isBinaryExpression(expr) &&
                expr.operatorToken.kind === K.EqualsToken &&
                ts.isPropertyAccessExpression(expr.left) &&
                same(expr.left.expression, value.name, checker)
            )
                writes.add(expr.left.name.text);
        }
        if (!props.length || props.some((p) => !writes.has(p.name))) return;
        const signature =
            file.text.slice(put.getStart(), value.type.getStart()) + 'T' + file.text.slice(value.type.end, put.body.getStart()).trimEnd();
        edits.push([put.getStart(), put.getStart(), signature + ';\n']);
        input = 'T & Partial<' + value.type.getText() + '>';
    }
    let data = '(T | null | undefined)[]';
    for (const ctor of cls.members.filter(ts.isConstructorDeclaration)) {
        for (const stmt of ctor.body?.statements ?? []) {
            const expr = stmt.expression;
            if (
                !expr ||
                !ts.isBinaryExpression(expr) ||
                expr.operatorToken.kind !== K.EqualsToken ||
                !ts.isObjectLiteralExpression(expr.right) ||
                expr.right.properties.length ||
                !same(expr.left, slot.expression, checker)
            )
                continue;
            data = 'Record<number, T | null | undefined>';
            if (expr.left !== unwrap(expr.left)) edits.push([expr.left.getStart(), expr.left.end, unwrap(expr.left).getText()]);
        }
    }
    edits.push(
        [field.type.getStart(), field.type.end, data],
        [find.type.getStart(), find.type.end, 'T | null'],
        [value.type.getStart(), value.type.end, input]
    );
    return { file, edits, name: 'cache storage ' + type.symbol.name, proven: true };
}

export function cacheStorage(program, files) {
    const checker = program.getTypeChecker();
    const changes = [];
    for (const file of files) {
        if (!file.text.includes('find') || !file.text.includes('put')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || !cls.name || cls.typeParameters) continue;
            const change = storage(checker, cls);
            if (change) changes.push(change);
        }
    }
    return changes;
}

function allocation(node, checker) {
    if (!ts.isIdentifier(node)) return;
    const decl = checker.getSymbolAtLocation(node)?.valueDeclaration;
    if (
        decl &&
        ts.isVariableDeclaration(decl) &&
        decl.parent.flags & ts.NodeFlags.Const &&
        decl.initializer &&
        ts.isNewExpression(decl.initializer) &&
        !decl.initializer.typeArguments &&
        !decl.type
    )
        return decl.initializer;
}

function resultType(decl, receiver, checker, puts) {
    const statement = decl.parent.parent;
    const block = statement.parent;
    if (!ts.isVariableStatement(statement) || !ts.isBlock(block) || !ts.isFunctionLike(block.parent)) return;
    const branch = block.statements[block.statements.indexOf(statement) + 1];
    if (!branch || !ts.isIfStatement(branch) || !ts.isBlock(branch.thenStatement)) return;
    const condition = ts.skipParentheses(branch.expression);
    const local = (n) => same(n, decl.name, checker);
    if (
        !ts.isBinaryExpression(condition) ||
        condition.operatorToken.kind !== K.EqualsEqualsEqualsToken ||
        !(
            (condition.right.kind === K.NullKeyword && local(condition.left)) ||
            (condition.left.kind === K.NullKeyword && local(condition.right))
        )
    )
        return;
    const writes = [];
    const returns = [];
    const members = [];
    walk(block, (node) => {
        if (ts.isIdentifier(node) && ts.isAssignmentTarget(node) && local(node)) writes.push(node.parent);
        if (ts.isReturnStatement(node) && ts.findAncestor(node, ts.isFunctionLike) === block.parent) returns.push(node.expression);
        if (ts.isPropertyAccessExpression(node) && local(node.expression)) members.push(node);
    });
    const [store, extra] = writes;
    if (
        !store ||
        extra ||
        !ts.isBinaryExpression(store) ||
        store.operatorToken.kind !== K.EqualsToken ||
        store.parent.parent !== branch.thenStatement ||
        (!ts.isNewExpression(store.right) && !ts.isCallExpression(store.right))
    )
        return;
    const type = checker.getTypeAtLocation(store.right).getNonNullableType();
    if (!type.symbol?.declarations?.some((d) => ts.isClassDeclaration(d) || ts.isInterfaceDeclaration(d))) return;
    const [put, conflict] = puts.filter((call) => same(receiver, member(call, 'put'), checker));
    if (
        !put ||
        conflict ||
        put.arguments.length !== 3 ||
        put.pos < store.end ||
        put.parent.parent !== branch.thenStatement ||
        !local(put.arguments[0]) ||
        !same(put.arguments[2], decl.initializer.arguments[0], checker)
    )
        return;
    // Narrow receiver shims only where the real member accepts the call.
    // In particular a clone returning the same model must not keep an
    // artificial 'unknown' result from a synthetic receiver signature.
    const edits = [];
    const copies = new Set();
    for (const access of members) {
        const actual = checker.getTypeOfPropertyOfType(type, access.name.text);
        if (!actual) return;
        if (ts.isAssignmentTarget(access)) continue;
        const call = access.parent;
        if (ts.isCallExpression(call) && call.expression === access) {
            const [sig, other] = actual.getCallSignatures();
            if (!sig || other || sig.typeParameters || sig.parameters.length !== call.arguments.length) continue;
            const incompatible = sig.parameters.findIndex(
                (p, i) =>
                    !checker.isTypeAssignableTo(checker.getTypeAtLocation(call.arguments[i]), checker.getTypeOfSymbolAtLocation(p, call))
            );
            if (incompatible >= 0) {
                // A structural callback taking {} can cease to overlap when
                // the receiver is concrete. Resolve the source argument first.
                const original = checker.getResolvedSignature(call)?.parameters[incompatible]?.valueDeclaration?.type;
                if (original && ts.isTypeLiteralNode(original) && !original.members.length) return;
                continue;
            }
            if (sig.getReturnType() === type) copies.add(call);
        } else if (!checker.isTypeAssignableTo(actual, checker.getTypeAtLocation(access))) continue;
        if (access.expression !== unwrap(access.expression))
            edits.push([access.expression.getStart(), access.expression.end, decl.name.text]);
    }
    if (!returns.some((n) => n && local(n))) return;
    for (const n of returns) {
        if (!n) return;
        if (n.kind === K.NullKeyword || local(n) || copies.has(n)) continue;
        const alias = ts.isIdentifier(n) && checker.getSymbolAtLocation(n)?.valueDeclaration;
        if (!alias || !ts.isVariableDeclaration(alias) || !(alias.parent.flags & ts.NodeFlags.Const) || !copies.has(alias.initializer))
            return;
    }
    const method = unwrap(put.expression);
    const key = checker.getTypeAtLocation(put.arguments[2]);
    const keyType = checker.getTypeAtLocation(decl.initializer.arguments[0]);
    if (
        checker.isTypeAssignableTo(key, keyType) &&
        (ts.isAsExpression(ts.skipParentheses(put.expression)) || ts.isAsExpression(ts.skipParentheses(method.expression)))
    )
        edits.push([put.expression.getStart(), put.expression.end, unwrap(method.expression).getText() + '.put']);
    return {
        type,
        edits,
        fn: block.parent,
        nullable: returns.some((n) => n.kind === K.NullKeyword) || type !== checker.getTypeAtLocation(store.right)
    };
}

export function cacheResults(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    const getters = new Map();
    const links = new Map();
    const reads = [];
    const puts = [];
    for (const file of files) {
        if (!file.text.includes('.find') && !file.text.includes('.put') && !file.text.includes('new ')) continue;
        walk(file, (node) => {
            if (ts.isCallExpression(node) && member(node, 'put')) puts.push(node);
            if (
                ts.isVariableDeclaration(node) &&
                ts.isIdentifier(node.name) &&
                node.initializer &&
                member(node.initializer, 'find') &&
                node.initializer.arguments.length === 1 &&
                !node.type
            )
                reads.push(node);
            if (!ts.isBinaryExpression(node) || node.operatorToken.kind !== K.EqualsToken || !ts.isPropertyAccessExpression(node.left))
                return;
            const rhs = node.right;
            if (ts.isIdentifier(rhs)) {
                const key = checker.getSymbolAtLocation(rhs);
                if (!links.has(key)) links.set(key, []);
                links.get(key).push(node.left);
            }
            if (!ts.isArrowFunction(rhs) || rhs.parameters.length) return;
            const body = rhs.body;
            const returned = !ts.isBlock(body)
                ? body
                : body.statements.length === 1 && ts.isReturnStatement(body.statements[0]) && body.statements[0].expression;
            const ctor = returned && allocation(returned, checker);
            if (!ctor) return;
            for (const sig of checker.getTypeAtLocation(node.left).getCallSignatures()) {
                if (sig.declaration?.type) getters.set(sig.declaration, getters.has(sig.declaration) ? null : ctor);
            }
        });
    }
    const used = new Set();
    for (const decl of reads) {
        const receiver = member(decl.initializer, 'find');
        const getter = ts.isCallExpression(receiver) && checker.getResolvedSignature(receiver)?.declaration;
        const ctor = getter ? getters.get(getter) : allocation(receiver, checker);
        if (!ctor || used.has(ctor)) continue;
        const result = resultType(decl, receiver, checker, puts);
        if (!result) continue;
        const symbol = checker.getTypeAtLocation(ctor).symbol;
        if (!symbol?.declarations?.some((d) => ts.isClassDeclaration(d) && d.typeParameters?.length === 1)) continue;
        const { fn, type, edits, nullable } = result;
        const name = checker.typeToString(type, fn);
        if (name !== type.symbol.name) continue;
        const file = decl.getSourceFile();
        const target = ts.isVariableDeclaration(fn.parent) ? fn.parent.name : ts.isBinaryExpression(fn.parent) ? fn.parent.left : undefined;
        const slots = target && links.get(checker.getSymbolAtLocation(target));
        const published = slots && new Map([[fn, slots.map((n) => checker.getTypeAtLocation(n))]]);
        for (const sig of relatedSignatures(fn, checker, published)) {
            if (sig.type && sig.getSourceFile() === file && coarse(sig.type))
                edits.push([sig.type.getStart(), sig.type.end, name + (nullable ? ' | null' : '')]);
        }
        const owner = ctor.getSourceFile();
        const binding = [[ctor.expression.end, ctor.expression.end, '<' + name + '>']];
        let dependency;
        if (getter) {
            if (getter.getSourceFile() !== owner || !ts.isTypeReferenceNode(getter.type) || getter.type.typeArguments) continue;
            binding.push([getter.type.end, getter.type.end, '<' + name + '>']);
            if (owner !== file) {
                const existing = checker.resolveName(name, ctor, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, true);
                if (existing && (existing.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(existing) : existing) !== type.symbol)
                    continue;
                if (!existing) {
                    let path = relative(dirname(owner.fileName), type.symbol.declarations[0].getSourceFile().fileName)
                        .replaceAll('\\', '/')
                        .replace(/\.ts$/, '');
                    if (!path.startsWith('.')) path = './' + path;
                    dependency = { name, path };
                }
            }
        }
        used.add(ctor);
        if (owner !== file) groups.push({ file: owner, edits: binding, dependency, name: 'cache allocation ' + name, proven: true });
        else edits.push(...binding);
        groups.push({ file, edits, name: 'cache result ' + name });
    }
    return groups;
}
