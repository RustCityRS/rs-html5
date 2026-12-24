import { K, ts, walk } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const assign = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const sole = (set) => (set?.size === 1 ? [...set][0] : undefined);

function add(table, key, value) {
    if (!key) return;
    if (!table.has(key)) table.set(key, new Set());
    table.get(key).add(value);
}

function declaration(checker, expr) {
    const node = raw(expr);
    if (!ts.isPropertyAccessExpression(node) && !ts.isIdentifier(node) && !ts.isPrivateIdentifier(node)) return;
    const symbol = checker.getSymbolAtLocation(ts.isPropertyAccessExpression(node) ? node.name : node);
    return (symbol?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol)?.valueDeclaration;
}

// An insertion can require bookkeeping in addition to the stored value.
// Bind the item position by the collection's own type parameter.
function insertions(cls, checker) {
    const parameter = checker.getTypeAtLocation(cls.typeParameters[0]);
    const methods = new Map();
    for (const method of cls.members) {
        if (!ts.isMethodDeclaration(method) || !method.body || !ts.isIdentifier(method.name)) continue;
        const parameters = method.parameters.filter((p) => p.name.getText() !== 'this');
        const items = parameters.filter((p) => {
            if (!p.type) return false;
            const type = checker.getTypeAtLocation(p.type);
            return (
                type === parameter ||
                (type.isIntersection() &&
                    type.types.includes(parameter) &&
                    type.types.every((t) => t === parameter || t.aliasSymbol?.name === 'Partial'))
            );
        });
        if (items.length === 1) methods.set(method.name.text, parameters.indexOf(items[0]));
    }
    return methods;
}

function enclosingMember(fn) {
    if (!fn) return;
    if (ts.isMethodDeclaration(fn) || ts.isGetAccessorDeclaration(fn)) return fn;
    const p = fn.parent;
    if (assign(p) && ts.isPropertyAccessExpression(p.left)) return p.left;
    if (ts.isPropertyAssignment(p) || ts.isPropertyDeclaration(p)) return p;
}

// Record the concrete object passed into a constructor/factory option.
// Different lists can expose the same structural method name.
function injectedOptions(call, checker, identity, options, positional) {
    if (
        !call.arguments?.length ||
        (!ts.isNewExpression(call) && !call.arguments.some((a) => ts.isObjectLiteralExpression(a) || raw(a).kind === K.ThisKeyword))
    )
        return;
    let fn = declaration(checker, call.expression);
    if (!fn) return;
    if (ts.isClassDeclaration(fn)) fn = fn.members.find((m) => ts.isConstructorDeclaration(m) && m.body);
    if (fn && ts.isVariableDeclaration(fn)) fn = fn.initializer;
    if (!fn || !ts.isFunctionLike(fn)) return;
    for (const [i, arg] of call.arguments.entries()) {
        const param = fn.parameters[i];
        if (!param) continue;
        if (!ts.isObjectLiteralExpression(arg)) {
            add(positional, param, identity(raw(arg)));
            continue;
        }
        for (const p of arg.properties) {
            if (!ts.isPropertyAssignment(p) || !ts.isIdentifier(p.name)) continue;
            if (!options.has(param)) options.set(param, new Map());
            add(options.get(param), p.name.text, identity(p.initializer));
        }
    }
}

export function callbackItems(program, files, index) {
    const checker = program.getTypeChecker();
    function identity(expr) {
        const type = checker.getTypeAtLocation(expr).getNonNullableType();
        return index.byType.get(type) ?? (type.isThisType ? index.byType.get(type.getConstraint()) : undefined);
    }
    const slots = new Map(),
        classes = new Map(),
        locals = new Set(),
        methods = new Set();
    for (const file of files) {
        if (!file.text.includes('new ')) continue;
        walk(file, (n) => {
            if (!ts.isNewExpression(n) || n.typeArguments?.length) return;
            const cls = checker.getTypeAtLocation(n).getSymbol()?.valueDeclaration;
            if (!cls || !ts.isClassDeclaration(cls) || cls.typeParameters?.length !== 1) return;
            if (!classes.has(cls)) classes.set(cls, insertions(cls, checker));
            const insert = classes.get(cls);
            if (!insert.size) return;
            const p = n.parent;
            const key = assign(p)
                ? declaration(checker, p.left)
                : ts.isVariableDeclaration(p) || ts.isPropertyDeclaration(p)
                  ? p
                  : undefined;
            if (!key) return;
            for (const name of insert.keys()) methods.add(name);
            locals.add(file);
            slots.set(key, slots.has(key) ? null : { node: n, insert, items: new Set() });
        });
    }
    if (!slots.size) return new Map();
    const routes = new Map(),
        options = new Map(),
        positional = new Map();
    function route(fn, slot, position) {
        const member = enclosingMember(fn);
        if (!member || !ts.isIdentifier(member.name)) return;
        let owner = ts.isPropertyAccessExpression(member) ? member.expression : member.parent;
        if (ts.isObjectLiteralExpression(owner) && ts.isAsExpression(owner.parent)) owner = owner.parent;
        const type = identity(owner);
        if (type) add(routes, member.name.text, { slot, type, position });
        else slot.items.add(undefined);
    }
    function use(slot, argument, forward = false) {
        if (!argument) {
            slot.items.add(undefined);
            return;
        }
        const value = raw(argument);
        const decl = declaration(checker, value);
        let item = identity(value);
        if (forward && !item && decl && ts.isParameter(decl) && ts.isFunctionLike(decl.parent) && enclosingMember(decl.parent)) {
            const position = decl.parent.parameters.filter((p) => p.name.getText() !== 'this').indexOf(decl);
            route(decl.parent, slot, position);
            return;
        }
        if (!item && decl && ts.isVariableDeclaration(decl)) {
            const block = ts.findAncestor(value, ts.isBlock);
            for (const step of block?.statements ?? []) {
                if (step.end > value.getStart()) break;
                const assignment = (statement) => {
                    const s = ts.isBlock(statement) && statement.statements.length === 1 ? statement.statements[0] : statement;
                    if (ts.isExpressionStatement(s) && assign(s.expression) && declaration(checker, s.expression.left) === decl)
                        return s.expression.right;
                };
                const rhs = assignment(step);
                if (rhs) item = identity(raw(rhs));
                else if (ts.isIfStatement(step) && step.elseStatement && assignment(step.thenStatement) && assignment(step.elseStatement)) {
                    // Some constructors merge multiple values only when needed.
                    item = sole(new Set([step.thenStatement, step.elseStatement].map((branch) => identity(raw(assignment(branch))))));
                } else if (item) {
                    // A conditional write between construction and insertion
                    // invalidates the earlier producer.
                    walk(step, (n) => {
                        if (ts.isIdentifier(n) && ts.isAssignmentTarget(n) && declaration(checker, n) === decl) item = undefined;
                    });
                }
            }
        }
        slot.items.add(item);
    }
    for (const file of locals)
        walk(file, (n) => {
            if ((ts.isReturnStatement(n) && n.expression) || (ts.isArrowFunction(n) && !ts.isBlock(n.body))) {
                const arrow = ts.isArrowFunction(n);
                const slot = slots.get(declaration(checker, arrow ? n.body : n.expression));
                if (slot) route(arrow ? n : ts.findAncestor(n, ts.isFunctionLike), slot);
            }
        });
    // Match a forwarding method by the identity of its receiver, including
    // properties injected via an options record and captured in a closure.
    const calls = [];
    for (const file of files)
        walk(file, (n) => {
            if (ts.isNewExpression(n) || ts.isCallExpression(n)) injectedOptions(n, checker, identity, options, positional);
            if (!ts.isCallExpression(n)) return;
            const target = raw(n.expression);
            if (!ts.isPropertyAccessExpression(target)) return;
            const name = target.name.text;
            const receiver = raw(target.expression);
            if (methods.has(name)) {
                const slot = slots.get(declaration(checker, receiver));
                if (slot?.insert.has(name)) {
                    use(slot, n.arguments[slot.insert.get(name)], true);
                    return;
                }
            }
            calls.push({ n, target, receiver });
        });
    const writes = new Map();
    for (const file of files) {
        if (![...routes.keys()].some((name) => file.text.includes(name))) continue;
        walk(file, (n) => {
            if (assign(n)) add(writes, declaration(checker, n.left), raw(n.right));
            if (ts.isVariableDeclaration(n) && n.initializer) add(writes, n, raw(n.initializer));
        });
    }
    function owner(node) {
        const direct = identity(node);
        if (direct) return direct;
        const value = sole(writes.get(declaration(checker, node))) ?? node;
        if (ts.isIdentifier(value)) return sole(positional.get(declaration(checker, value)));
        if (!ts.isPropertyAccessExpression(value)) return;
        const param = declaration(checker, value.expression);
        return sole(options.get(param)?.get(value.name.text));
    }
    // A getter result can also be handed directly to a method that fills
    // the collection. Bind the exact formal and inspect its actual writes.
    function handedOff(getter, slot) {
        const consumer = ts.findAncestor(getter.parent, ts.isCallExpression);
        const position = consumer?.arguments.findIndex((arg) => raw(arg) === getter);
        if (position === undefined || position < 0) return;
        const fn = declaration(checker, consumer.expression);
        if (!fn || !ts.isFunctionLike(fn) || !fn.body) return;
        const param = fn.parameters.filter((p) => p.name.getText() !== 'this')[position];
        if (!param) return;
        walk(fn.body, (n) => {
            if (!ts.isCallExpression(n)) return;
            const target = raw(n.expression);
            if (!ts.isPropertyAccessExpression(target) || declaration(checker, target.expression) !== param) return;
            const item = slot.insert.get(target.name.text);
            if (item !== undefined) use(slot, n.arguments[item]);
        });
    }
    for (const { n, target, receiver } of calls) {
        const getter = (ts.isCallExpression(receiver) || ts.isPropertyAccessExpression(receiver)) && methods.has(target.name.text);
        const member = getter ? (ts.isCallExpression(receiver) ? raw(receiver.expression) : receiver) : target;
        if (!ts.isPropertyAccessExpression(member) || !routes.has(member.name.text)) continue;
        const source = owner(raw(member.expression));
        for (const { slot, type, position } of routes.get(member.name.text)) {
            if (source !== type) continue;
            if (!getter && position === undefined) {
                handedOff(n, slot);
                continue;
            }
            if (getter && position !== undefined) continue;
            const item = getter ? slot.insert.get(target.name.text) : position;
            if (item !== undefined) use(slot, n.arguments[item]);
        }
    }
    const result = new Map();
    for (const slot of slots.values()) {
        const item = sole(slot?.items);
        if (item) result.set(slot.node, item);
    }
    return result;
}
