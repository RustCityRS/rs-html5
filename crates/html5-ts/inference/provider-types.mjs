import { K, ts, walk } from './compiler.mjs';

const unwrap = ts.skipOuterExpressions;
const declaration = (node, checker) => checker.getSymbolAtLocation(node)?.valueDeclaration;
const assign = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const replace = (n, text) => [n.getStart(), n.end, text];
const literal = (n, kind) => ts.isBinaryExpression(n) && n.operatorToken.kind === kind;
function signature(type, name, checker) {
    const [fn, extra] = checker.getTypeOfPropertyOfType(type, name)?.getCallSignatures() ?? [];
    if (fn && !extra) return fn;
}

function getter(call, field, owner, checker) {
    if (!ts.isCallExpression(call) || call.arguments.length || call.questionDotToken || !ts.isPropertyAccessExpression(call.expression))
        return;
    const access = call.expression.expression;
    if (!ts.isPropertyAccessExpression(access) || access.expression.kind !== K.ThisKeyword || declaration(access.name, checker) !== field)
        return;
    return readonlyGetter(call, owner, checker);
}

function readonlyGetter(call, owner, checker) {
    const fn = signature(owner, call.expression.name.text, checker);
    const method = fn?.declaration;
    if (!method || !ts.isMethodDeclaration(method) || method.body?.statements.length !== 1) return;
    const ret = method.body.statements[0];
    if (
        !ts.isReturnStatement(ret) ||
        !ret.expression ||
        !ts.isPropertyAccessExpression(ret.expression) ||
        ret.expression.expression.kind !== K.ThisKeyword
    )
        return;
    const storage = declaration(ret.expression.name, checker);
    if (storage && ts.isPropertyDeclaration(storage) && ts.getCombinedModifierFlags(storage) & ts.ModifierFlags.Readonly)
        return { method, type: fn.getReturnType() };
}

// Read a stable nullable provider once, after the original short-circuit
// condition. This carries the existing null guard through every later use.
export function providerReads(ctor, checker, field, candidate) {
    const edits = [];
    if (!(ts.getCombinedModifierFlags(field) & ts.ModifierFlags.Readonly)) return edits;
    for (const member of ctor.parent.members) {
        if (!ts.isMethodDeclaration(member) || !member.body) continue;
        const names = new Set();
        const guards = new Map();
        const uses = [];
        walk(member.body, (n) => {
            if (ts.isIdentifier(n)) names.add(n.text);
            if (!ts.isCallExpression(n) || ts.findAncestor(n, ts.isFunctionLike) !== member) return;
            const match = getter(n, field, candidate.type, checker);
            if (!match) return;
            const { method, type } = match;
            const parent = n.parent;
            if (literal(parent, K.EqualsEqualsEqualsToken) && parent.left === n && parent.right.kind === K.NullKeyword) {
                const test = literal(parent.parent, K.BarBarToken) && parent.parent.right === parent ? parent.parent : parent;
                const stmt = test.parent;
                if (
                    !ts.isIfStatement(stmt) ||
                    stmt.parent !== member.body ||
                    stmt.elseStatement ||
                    !ts.isBlock(stmt.thenStatement) ||
                    stmt.thenStatement.statements.length !== 1 ||
                    !ts.isReturnStatement(stmt.thenStatement.statements[0])
                )
                    return;
                guards.set(method, { stmt, call: n, test });
                return;
            }
            if (!ts.isAsExpression(parent)) return;
            let wrapper = parent;
            while (ts.isParenthesizedExpression(wrapper.parent)) wrapper = wrapper.parent;
            const read = wrapper.parent;
            if (
                !ts.isPropertyAccessExpression(read) ||
                !ts.isCallExpression(read.parent) ||
                read.parent.expression !== read ||
                !signature(checker.getNonNullableType(type), read.name.text, checker)
            )
                return;
            uses.push({ method, type, wrapper, call: n, invoke: read.parent });
        });
        let count = 1;
        for (const { method, type, wrapper, call, invoke } of uses) {
            const guard = guards.get(method);
            if (!guard) {
                const result = invoke.parent;
                if (
                    type === checker.getNonNullableType(type) &&
                    ts.isVariableDeclaration(result) &&
                    uses.some(
                        (use) =>
                            guards.has(use.method) &&
                            use.invoke.arguments.some((arg) => ts.isIdentifier(arg) && declaration(arg, checker) === result)
                    )
                )
                    edits.push(replace(wrapper, call.getText()));
                continue;
            }
            if (call.pos < guard.stmt.end) continue;
            if (!guard.name) {
                while (names.has('var' + count)) count++;
                guard.name = 'var' + count++;
                const prefix =
                    guard.test === guard.call.parent
                        ? ''
                        : 'if (' + guard.test.left.getText() + ') ' + guard.stmt.thenStatement.getText() + '\n';
                edits.push(
                    replace(
                        guard.stmt,
                        prefix +
                            'const ' +
                            guard.name +
                            ' = ' +
                            guard.call.getText() +
                            ';\nif (' +
                            guard.name +
                            ' === null) ' +
                            guard.stmt.thenStatement.getText()
                    )
                );
            }
            edits.push(replace(wrapper, guard.name));
        }
    }
    return edits;
}

// Follow nullable forwarding methods through the actual callable type.
// A generated call assertion can otherwise hide both its input and result.
function forwarding(method, checker) {
    if (
        !method.body ||
        method.type?.kind !== K.UnknownKeyword ||
        !method.parameters.length ||
        !method.modifiers?.some((m) => m.kind === K.StaticKeyword)
    )
        return;
    let nullable = false,
        bad = false,
        cls;
    const calls = [];
    walk(method.body, (n) => {
        if (!ts.isReturnStatement(n) || ts.findAncestor(n, ts.isFunctionLike) !== method) return;
        if (n.expression?.kind === K.NullKeyword) {
            nullable = true;
            return;
        }
        const call = n.expression;
        if (!call || !ts.isCallExpression(call) || call.arguments.length !== 1 || !ts.isIdentifier(call.arguments[0])) {
            bad = true;
            return;
        }
        const member = unwrap(call.expression);
        const param = declaration(call.arguments[0], checker);
        if (!ts.isPropertyAccessExpression(member) || !method.parameters.includes(param)) {
            bad = true;
            return;
        }
        const fn = signature(checker.getTypeAtLocation(member.expression), member.name.text, checker);
        const type = fn?.getReturnType();
        const owner = type && checker.getNonNullableType(type).symbol?.valueDeclaration;
        if (
            !owner ||
            !ts.isClassDeclaration(owner) ||
            !owner.name ||
            owner.typeParameters ||
            owner.getSourceFile().isDeclarationFile ||
            (cls && cls !== owner) ||
            fn.parameters.length !== 1 ||
            !(checker.getTypeOfSymbolAtLocation(fn.parameters[0], call).flags & ts.TypeFlags.Number)
        ) {
            bad = true;
            return;
        }
        cls = owner;
        calls.push({ call, member, param });
    });
    if (!cls || !nullable || bad) return;
    const inputs = new Set(calls.map((c) => c.param));
    const edits = [];
    for (const p of inputs) {
        if (p.type?.kind === K.UnknownKeyword) edits.push(replace(p.type, 'number'));
        else if (p.type?.kind !== K.NumberKeyword) return;
    }
    for (const { call, member } of calls) if (call.expression !== member) edits.push(replace(call.expression, member.getText()));
    edits.push([method.getChildren().find((c) => c.kind === K.CloseParenToken).end, method.type.end, '']);
    return { cls, edits, file: method.getSourceFile() };
}

function named(cls, node, checker, replacement, deps) {
    const candidate = { kind: 'instance', name: cls.name.text, file: cls.getSourceFile(), type: checker.getTypeAtLocation(cls) };
    const group = replacement({ node, candidate, refs: [] }, checker);
    if (!group) return;
    if (group.dependency) deps.push(group.dependency);
    return candidate.name;
}

function provider(node, methods, checker) {
    const expr = unwrap(node);
    if (!ts.isCallExpression(expr)) return;
    return methods.get(checker.getResolvedSignature(expr)?.declaration)?.cls;
}

// Stores of previously unknown results were coerced to the other array
// members. Include the real alternatives in storage and forwarding getters.
function operands(cls, methods, checker, replacement) {
    const stores = new Map();
    walk(cls, (n) => {
        if (
            !assign(n) ||
            !ts.isElementAccessExpression(n.left) ||
            !ts.isPropertyAccessExpression(n.left.expression) ||
            !ts.isAsExpression(n.right) ||
            !ts.isIdentifier(n.right.expression)
        )
            return;
        const d = declaration(n.right.expression, checker);
        if (!d || !ts.isVariableDeclaration(d) || !(d.parent.flags & ts.NodeFlags.Const) || !d.initializer) return;
        const result = provider(d.initializer, methods, checker);
        const field = declaration(n.left.expression.name, checker);
        if (!result || !field?.type || field.parent !== cls || !ts.isPropertyDeclaration(field)) return;
        if (!stores.has(field)) stores.set(field, []);
        stores.get(field).push({ result, node: n.right });
    });
    const groups = [];
    for (const [field, items] of stores) {
        const nodes = new Set();
        function array(type) {
            const element = (ts.isUnionTypeNode(type) ? type.types : [type]).find(ts.isArrayTypeNode)?.elementType;
            if (element) nodes.add(ts.isParenthesizedTypeNode(element) ? element.type : element);
        }
        array(field.type);
        if (!nodes.size) continue;
        walk(cls, (n) => {
            if (!ts.isPropertyAccessExpression(n) || declaration(n.name, checker) !== field) return;
            const parent = n.parent;
            if (
                assign(parent) &&
                parent.left === n &&
                ts.isNewExpression(parent.right) &&
                parent.right.typeArguments?.length === 1 &&
                parent.right.expression.getText() === 'Array'
            )
                nodes.add(parent.right.typeArguments[0]);
            if (ts.isReturnStatement(parent)) {
                const fn = ts.findAncestor(parent, ts.isFunctionLike);
                if (fn?.type) array(fn.type);
            }
        });
        const dependencies = [];
        const types = [...new Set(items.map((i) => i.result))].map((c) => named(c, field.type, checker, replacement, dependencies));
        if (types.some((t) => !t)) continue;
        const edits = items.map(({ node }) => [node.expression.end, node.end, '']);
        for (const n of nodes) {
            const old = n.getText();
            const names = [...types, 'null'];
            const missing = names.filter((t) => !(ts.isUnionTypeNode(n) ? n.types : [n]).some((p) => p.getText() === t));
            if (missing.length) edits.push(replace(n, old + ' | ' + missing.join(' | ')));
        }
        groups.push({ file: cls.getSourceFile(), edits, dependencies });
    }
    return groups;
}

// An accessor can read a captured slot populated later by a decoder.
// Keep both the uninitialised value and a failed lookup in its type.
function storedReads(cls, methods, checker, replacement, changes) {
    const links = new Map();
    const ctor = cls.members.find((m) => ts.isConstructorDeclaration(m) && m.body);
    if (!ctor) return links;
    const writes = new Map();
    walk(ctor.body, (n) => {
        if (!assign(n) || !ts.isIdentifier(n.left)) return;
        const d = declaration(n.left, checker);
        if (!d || !ts.isVariableDeclaration(d) || d.initializer || d.type?.kind !== K.UnknownKeyword) return;
        if (writes.has(d)) writes.set(d, undefined);
        else writes.set(d, provider(n.right, methods, checker));
    });
    for (const s of ctor.body.statements) {
        const e = ts.isExpressionStatement(s) && s.expression;
        if (!e || !assign(e) || !ts.isPropertyAccessExpression(e.left) || !ts.isArrowFunction(e.right) || e.right.parameters.length)
            continue;
        const ret = ts.isBlock(e.right.body) && e.right.body.statements.length === 1 && e.right.body.statements[0];
        if (!ret || !ts.isReturnStatement(ret) || !ret.expression || !ts.isIdentifier(ret.expression)) continue;
        const d = declaration(ret.expression, checker);
        const target = writes.get(d);
        const field = declaration(e.left.name, checker);
        if (!target || !field?.type || !ts.isFunctionTypeNode(field.type) || field.type.type.kind !== K.UnknownKeyword) continue;
        const dependencies = [];
        const name = named(target, d.type, checker, replacement, dependencies);
        if (!name) continue;
        const type = name + ' | null | undefined';
        changes.push({ file: cls.getSourceFile(), edits: [replace(field.type.type, type), replace(d.type, type)], dependencies });
        links.set(e.left.name.text, target);
    }
    return links;
}

function reader(node, cls, links, checker, replacement) {
    if (
        !ts.isMethodDeclaration(node) ||
        !ts.isObjectLiteralExpression(node.parent) ||
        node.parameters.length !== 1 ||
        node.body?.statements.length !== 1
    )
        return;
    const param = node.parameters[0],
        ret = node.body.statements[0];
    if (
        !param.type ||
        !ts.isTypeLiteralNode(param.type) ||
        !ts.isReturnStatement(ret) ||
        !ret.expression ||
        !ts.isCallExpression(ret.expression)
    )
        return;
    const fn = ret.expression.expression;
    if (!ts.isPropertyAccessExpression(fn) || declaration(fn.expression, checker) !== param) return;
    const type = checker.getTypeAtLocation(cls);
    const signatureType = signature(type, fn.name.text, checker);
    if (!signatureType || !(signatureType.getReturnType().flags & ts.TypeFlags.Number)) return;
    const field = checker.getContextualType(node.parent)?.getProperty(node.name.text)?.valueDeclaration;
    if (
        !field ||
        !ts.isPropertySignature(field) ||
        !field.type ||
        !ts.isFunctionTypeNode(field.type) ||
        field.type.type.kind !== K.UnknownKeyword ||
        field.getSourceFile() !== node.getSourceFile()
    )
        return;
    const base = param.type.members.find((m) => links.has(m.name?.text));
    if (!base || param.type.members.length !== 2 || !base.type || !ts.isFunctionTypeNode(base.type) || base.type.parameters.length) return;
    const owner = links.get(base.name.text);
    if (!checker.isTypeAssignableTo(checker.getTypeAtLocation(owner), checker.getTypeFromTypeNode(base.type.type))) return;
    const dependencies = [];
    const input = named(cls, param.type, checker, replacement, dependencies);
    const loaded = named(owner, param.type, checker, replacement, dependencies);
    if (!input || !loaded) return;
    const edits = [[field.name.end, field.type.end, '(arg0: ' + input + '): number'], replace(param.type, input)];
    // The original implementation immediately reads a member on the
    // decoded object. Keep that precondition at the read, not on the API.
    walk(ret.expression, (n) => {
        if (
            !ts.isCallExpression(n) ||
            !ts.isPropertyAccessExpression(n.expression) ||
            n.expression.name.text !== base.name.text ||
            declaration(n.expression.expression, checker) !== param ||
            !ts.isPropertyAccessExpression(n.parent) ||
            n.parent.expression !== n
        )
            return;
        edits.push([n.end, n.end, '!']);
    });
    for (const other of field.parent.members) {
        if (
            !other.type ||
            !ts.isFunctionTypeNode(other.type) ||
            other.type.type.kind !== K.NumberKeyword ||
            other.type.parameters.length !== 1
        )
            continue;
        const arg = other.type.parameters[0].type;
        if (!arg || !ts.isTypeLiteralNode(arg)) continue;
        const current = checker.getTypeFromTypeNode(arg);
        const required = checker.getTypeFromTypeNode(base.type.type);
        if (checker.isTypeAssignableTo(current, required) && checker.isTypeAssignableTo(required, current))
            edits.push(replace(arg, loaded));
    }
    return { file: node.getSourceFile(), edits, dependencies };
}

export function providerTypes(program, files, replacement) {
    const checker = program.getTypeChecker();
    const methods = new Map();
    const changes = [];
    for (const file of files)
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls)) continue;
            for (const method of cls.members)
                if (ts.isMethodDeclaration(method)) {
                    const row = forwarding(method, checker);
                    if (row) methods.set(method, row);
                }
        }
    if (!methods.size) return [];
    changes.push(...methods.values());
    for (const file of files)
        if (file.text.includes(' as '))
            for (const cls of file.statements)
                if (ts.isClassDeclaration(cls)) changes.push(...operands(cls, methods, checker, replacement));
    for (const cls of new Set([...methods.values()].map((m) => m.cls))) {
        const links = storedReads(cls, methods, checker, replacement, changes);
        if (!links.size) continue;
        for (const file of files)
            if ([...links.keys()].some((name) => file.text.includes(name)))
                walk(file, (n) => {
                    if (!ts.isMethodDeclaration(n)) return;
                    const group = reader(n, cls, links, checker, replacement);
                    if (group) changes.push(group);
                });
    }
    return changes;
}

// If an optional argument exposes a readonly field through a trivial
// getter, carry its null check through the immediately following call.
export function guardedReads(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        if (!file.text.includes(' as ') || !/!==\s*null\b/.test(file.text)) continue;
        const names = new Map();
        walk(file, (stmt) => {
            if (
                !ts.isIfStatement(stmt) ||
                !ts.isBlock(stmt.parent) ||
                !ts.isBlock(stmt.thenStatement) ||
                stmt.thenStatement.statements.length !== 1
            )
                return;
            const test = stmt.expression;
            if (!literal(test, K.AmpersandAmpersandToken)) return;
            const { left, right } = test;
            if (
                !literal(left, K.ExclamationEqualsEqualsToken) ||
                !ts.isIdentifier(left.left) ||
                left.right.getText() !== 'undefined' ||
                !(checker.getTypeAtLocation(left.right).flags & ts.TypeFlags.Undefined) ||
                !literal(right, K.ExclamationEqualsEqualsToken) ||
                right.right.kind !== K.NullKeyword
            )
                return;
            const decl = declaration(left.left, checker);
            if (!decl || !ts.isParameter(decl)) return;
            const call = right.left;
            if (
                !ts.isCallExpression(call) ||
                call.arguments.length ||
                !ts.isPropertyAccessExpression(call.expression) ||
                !ts.isIdentifier(call.expression.expression) ||
                declaration(call.expression.expression, checker) !== decl
            )
                return;
            const get = readonlyGetter(call, checker.getTypeAtLocation(call.expression.expression), checker);
            if (
                !get ||
                !get.type.isUnion() ||
                !get.type.types.some((t) => t.flags & ts.TypeFlags.Null) ||
                get.type.types.some((t) => t.flags & ts.TypeFlags.Undefined)
            )
                return;
            const [use] = stmt.thenStatement.statements;
            if (!ts.isExpressionStatement(use) || !ts.isCallExpression(use.expression)) return;
            const [arg, extra] = use.expression.arguments.filter((a) => ts.isAsExpression(a) && a.expression.getText() === call.getText());
            if (!arg || extra || !checker.isTypeAssignableTo(get.type.getNonNullableType(), checker.getTypeFromTypeNode(arg.type))) return;
            const scope = ts.findAncestor(stmt, ts.isFunctionLike);
            if (!scope) return;
            if (!names.has(scope)) {
                const used = new Set();
                walk(scope, (n) => {
                    if (ts.isIdentifier(n)) used.add(n.text);
                });
                names.set(scope, used);
            }
            const used = names.get(scope);
            let count = 1;
            while (used.has('var' + count)) count++;
            const name = 'var' + count;
            used.add(name);
            groups.push({
                file,
                edits: [
                    [
                        stmt.getStart(),
                        stmt.getStart(),
                        'const ' + name + ' = ' + left.left.text + ' === undefined ? null : ' + call.getText() + ';\n'
                    ],
                    replace(test, name + ' !== null'),
                    replace(arg, name)
                ]
            });
        });
    }
    return groups;
}
