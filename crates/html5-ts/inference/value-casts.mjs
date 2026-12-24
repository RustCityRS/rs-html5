import { K, ts, walk, applyEdits } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const assigned = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const symbol = (checker, node) => {
    const s = checker.getSymbolAtLocation(ts.isPropertyAccessExpression(node) ? node.name : node);
    return s?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s;
};
const returned = (fn) =>
    fn?.body && ts.isBlock(fn.body)
        ? fn.body.statements.length === 1 && ts.isReturnStatement(fn.body.statements[0])
            ? fn.body.statements[0].expression
            : undefined
        : fn?.body;

// Keep the actual array literal. Replacing it with a typed array would
// change its prototype, numeric coercion and length semantics.
export function arrayAlternatives(program, files) {
    const checker = program.getTypeChecker();
    const fields = new Map();
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        walk(file, (n) => {
            if (!assigned(n) || !ts.isArrayLiteralExpression(n.right) || !n.right.elements.length) return;
            const cast = ts.skipParentheses(n.left);
            if (!ts.isAsExpression(cast) || !ts.isUnionTypeNode(cast.type)) return;
            const target = raw(cast.expression);
            if (!ts.isPropertyAccessExpression(target) || target.expression.kind !== K.ThisKeyword) return;
            const field = symbol(checker, target)?.valueDeclaration;
            if (!field || !ts.isPropertyDeclaration(field) || !field.type || field.getSourceFile() !== file) return;
            const original = checker.getTypeAtLocation(field);
            const actual = checker.getTypeAtLocation(n.right);
            const array = cast.type.types.find(
                (t) =>
                    ts.isArrayTypeNode(t) &&
                    [K.NumberKeyword, K.StringKeyword, K.BooleanKeyword].includes(t.elementType.kind) &&
                    checker.isTypeAssignableTo(actual, checker.getTypeFromTypeNode(t))
            );
            if (!array || checker.isTypeAssignableTo(actual, original)) return;
            if (!fields.has(field)) fields.set(field, { arrays: new Set(), edits: [] });
            const slot = fields.get(field);
            slot.arrays.add(array.getText());
            slot.edits.push([n.left.getStart(), n.left.end, target.getText()]);
        });
    }
    const changes = [];
    for (const [field, { arrays, edits }] of fields) {
        const types = ts.isUnionTypeNode(field.type) ? field.type.types : [field.type];
        const parts = types.map((t) => t.getText());
        let at = parts.findIndex((t) => t === 'null' || t === 'undefined');
        parts.splice(at < 0 ? parts.length : at, 0, ...arrays);
        const next = parts.join(' | ');
        edits.push([field.type.getStart(), field.type.end, next]);
        for (const method of field.parent.members) {
            if (
                !(ts.isMethodDeclaration(method) || ts.isGetAccessorDeclaration(method)) ||
                !method.type ||
                method.type.getText() !== field.type.getText()
            )
                continue;
            const expr = returned(method);
            if (
                expr &&
                ts.isPropertyAccessExpression(expr) &&
                expr.expression.kind === K.ThisKeyword &&
                symbol(checker, expr)?.valueDeclaration === field
            )
                edits.push([method.type.getStart(), method.type.end, next]);
        }
        changes.push({ file: field.getSourceFile(), edits });
    }
    return changes;
}

// A factory can forward its parameters through a pool with an untyped
// variadic dispatch. Follow the actual constructor callback, not the
// narrower signature inferred from only its most common calls.
function forwarded(checker, fn) {
    const call = returned(fn);
    if (!call || !ts.isCallExpression(call) || !fn.parameters.length || fn.parameters.length !== call.arguments.length) return;
    if (call.arguments.some((a, i) => !ts.isIdentifier(a) || symbol(checker, a)?.valueDeclaration !== fn.parameters[i])) return;
    const member = raw(call.expression);
    if (!ts.isPropertyAccessExpression(member) || !ts.isIdentifier(member.expression)) return;
    const method = symbol(checker, member)?.valueDeclaration;
    if (!method || !ts.isMethodDeclaration(method) || !method.body || !ts.isClassDeclaration(method.parent)) return;
    const ctor = method.parent.members.find((m) => ts.isConstructorDeclaration(m) && m.body);
    if (!ctor) return;
    const fields = new Set();
    walk(method.body, (n) => {
        if (!ts.isCallExpression(n) || n.arguments.length !== 2 || !ts.isIdentifier(n.arguments[1]) || n.arguments[1].text !== 'arguments')
            return;
        const access = raw(n.expression);
        if (!ts.isPropertyAccessExpression(access) || access.name.text !== 'apply') return;
        const target = raw(access.expression);
        if (ts.isPropertyAccessExpression(target) && target.expression.kind === K.ThisKeyword)
            fields.add(symbol(checker, target)?.valueDeclaration);
    });
    const positions = [];
    walk(ctor.body, (n) => {
        if (
            !assigned(n) ||
            !ts.isPropertyAccessExpression(n.left) ||
            !ts.isIdentifier(n.right) ||
            !fields.has(symbol(checker, n.left)?.valueDeclaration)
        )
            return;
        const index = ctor.parameters.indexOf(symbol(checker, n.right)?.valueDeclaration);
        if (index >= 0) positions.push(index);
    });
    const base = symbol(checker, member.expression);
    const callbacks = [];
    for (const s of fn.getSourceFile().statements) {
        const init =
            ts.isExpressionStatement(s) && assigned(s.expression) && symbol(checker, s.expression.left) === base
                ? s.expression.right
                : ts.isVariableStatement(s)
                  ? s.declarationList.declarations.find((d) => symbol(checker, d.name) === base)?.initializer
                  : undefined;
        if (!init || !ts.isNewExpression(init)) continue;
        for (const i of positions) {
            const callback = init.arguments?.[i];
            if (callback && (ts.isArrowFunction(callback) || ts.isFunctionExpression(callback))) callbacks.push(callback);
        }
    }
    if (callbacks.length === 1) return callbacks[0];
}

export function forwardedFactories(program, files) {
    const checker = program.getTypeChecker();
    const pool = new Map(),
        types = new Map(),
        changes = [];
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        walk(file, (node) => {
            if (!ts.isCallExpression(node) || !node.arguments.some(ts.isObjectLiteralExpression)) return;
            const cast = ts.skipParentheses(node.expression);
            if (!ts.isAsExpression(cast) || !ts.isIdentifier(cast.expression) || !ts.isIntersectionTypeNode(cast.type)) return;
            const s = symbol(checker, cast.expression),
                fn = s?.valueDeclaration?.initializer;
            if (!fn || !(ts.isArrowFunction(fn) || ts.isFunctionExpression(fn)) || !files.includes(fn.getSourceFile())) return;
            if (!pool.has(fn)) pool.set(fn, forwarded(checker, fn));
            const callback = pool.get(fn);
            if (
                !callback ||
                node.arguments.length > fn.parameters.length ||
                fn.parameters.slice(node.arguments.length).some((p) => !p.questionToken && !p.initializer)
            )
                return;
            const update = [];
            for (const [i, arg] of node.arguments.entries()) {
                const param = fn.parameters[i];
                if (!param.type) return;
                const actual = checker.getTypeAtLocation(arg),
                    previous = checker.getTypeAtLocation(param);
                if (checker.isTypeAssignableTo(actual, previous)) continue;
                const next = callback.parameters[i]?.type;
                if (!next || !ts.isUnionTypeNode(next) || !ts.isObjectLiteralExpression(arg)) return;
                const target = checker.getTypeFromTypeNode(next);
                if (!checker.isTypeAssignableTo(previous, target) || !checker.isTypeAssignableTo(actual, target)) return;
                if (
                    !next.types.some(
                        (t) =>
                            ts.isTypeLiteralNode(t) &&
                            arg.properties.every((p) => p.name && t.members.some((m) => m.name?.text === p.name.text))
                    )
                )
                    return;
                update.push([param.type, next]);
            }
            if (!update.length) return;
            for (const [param, next] of update) types.set(param, next);
            changes.push({ file, edits: [[node.expression.getStart(), node.expression.end, cast.expression.getText()]] });
        });
    }
    for (const [param, next] of types)
        changes.push({ file: param.getSourceFile(), edits: [[param.getStart(), param.end, next.getText()]], proven: true });
    return changes;
}

function optional(type, keys) {
    const text = type.getText(),
        start = type.getStart(),
        edits = [];
    for (const m of type.members) {
        if (!ts.isPropertySignature(m) || !ts.isIdentifier(m.name)) return;
        if (keys.has(m.name.text) && !m.questionToken) edits.push([m.name.end - start, m.name.end - start, '?']);
    }
    return applyEdits(text, edits);
}

// Preserve absent keys. Filling an object with explicit undefined values
// would change enumeration and membership checks.
export function conditionalRecords(program, files) {
    const changes = [];
    const checker = program.getTypeChecker();
    for (const file of files) {
        if (!file.text.includes('{} as ')) continue;
        walk(file, (d) => {
            if (!ts.isVariableDeclaration(d) || d.type || !d.initializer || !ts.isAsExpression(d.initializer) || !ts.isIdentifier(d.name))
                return;
            const { expression, type } = d.initializer;
            if (
                !ts.isObjectLiteralExpression(expression) ||
                expression.properties.length ||
                !ts.isTypeLiteralNode(type) ||
                !type.members.length
            )
                return;
            const fn = ts.findAncestor(d, ts.isFunctionLike);
            if (!fn?.body || !ts.isBlock(fn.body) || d.parent.parent.parent !== fn.body) return;
            const sym = symbol(checker, d.name),
                fields = new Set(),
                always = new Set();
            let returned = false;
            walk(fn.body, (n) => {
                if (ts.isReturnStatement(n) && n.expression && ts.isIdentifier(n.expression) && symbol(checker, n.expression) === sym)
                    returned = true;
                if (
                    !assigned(n) ||
                    !ts.isPropertyAccessExpression(n.left) ||
                    !ts.isIdentifier(n.left.expression) ||
                    symbol(checker, n.left.expression) !== sym
                )
                    return;
                fields.add(n.left.name.text);
                if (n.parent.parent === fn.body) always.add(n.left.name.text);
            });
            if (!returned || !fields.size || always.size || type.members.some((m) => !fields.has(m.name?.text))) return;
            const shape = optional(type, fields);
            if (!shape) return;
            const edits = [[d.name.end, d.end, ': ' + shape + ' = {}']];
            if (fn.type) {
                const match = (ts.isUnionTypeNode(fn.type) ? fn.type.types : [fn.type]).filter(
                    (t) => ts.isTypeLiteralNode(t) && t.members.length === fields.size && t.members.every((m) => fields.has(m.name?.text))
                );
                if (match.length !== 1) return;
                const out = optional(match[0], fields);
                if (!out) return;
                edits.push([match[0].getStart(), match[0].end, out]);
            }
            changes.push({ file, edits });
        });
    }
    return changes;
}
