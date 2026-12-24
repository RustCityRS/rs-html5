import { K, ts, parameters, walk } from './compiler.mjs';

// Follow the runtime receiver from its narrowed binding. Looking up the
// outer property directly would resolve the asserted signature instead.
function target(expression, checker, edits) {
    let n = expression;
    while (ts.isParenthesizedExpression(n) || ts.isAsExpression(n)) n = n.expression;
    if (ts.isPropertyAccessExpression(n)) {
        if (n.questionDotToken || ts.isPrivateIdentifier(n.name)) return;
        const owner = target(n.expression, checker, edits);
        if (!owner || owner !== checker.getNonNullableType(owner)) return;
        if (n !== expression) strip(expression, n, edits);
        return checker.getTypeOfPropertyOfType(owner, n.name.text);
    }
    if (
        !ts.isIdentifier(n) &&
        n.kind !== K.ThisKeyword &&
        !ts.isCallExpression(n) &&
        !ts.isElementAccessExpression(n) &&
        !ts.isNonNullExpression(n)
    )
        return;
    if (n !== expression) strip(expression, n, edits);
    return checker.getTypeAtLocation(n);
}

function strip(outer, inner, edits) {
    if (!ts.isAsExpression(ts.skipParentheses(outer))) return;
    edits.push([outer.getStart(), inner.getStart(), ''], [inner.end, outer.end, '']);
}

function checked(ref) {
    let n = ref;
    while (ts.isParenthesizedExpression(n.parent)) n = n.parent;
    const parent = n.parent;
    if (ts.isPrefixUnaryExpression(parent) && parent.operator === K.ExclamationToken) return true;
    if ((ts.isIfStatement(parent) && parent.expression === n) || (ts.isConditionalExpression(parent) && parent.condition === n))
        return true;
    if (!ts.isBinaryExpression(parent)) return false;
    if (parent.operatorToken.kind === K.AmpersandAmpersandToken || parent.operatorToken.kind === K.BarBarToken) return checked(parent);
    if (![K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken].includes(parent.operatorToken.kind)) return false;
    const other = parent.left === n ? parent.right : parent.left;
    return [K.TrueKeyword, K.FalseKeyword, K.NullKeyword].includes(other.kind) || (ts.isIdentifier(other) && other.text === 'undefined');
}

function optional(p, fn, checker) {
    if (!ts.isIdentifier(p.name) || p.dotDotDotToken || p.initializer || p.questionToken || !p.type) return false;
    const symbol = checker.getSymbolAtLocation(p.name);
    if (!symbol) return false;
    let safe = true;
    walk(fn, (n) => {
        if (!ts.isIdentifier(n) || n === p.name || n.text !== p.name.text) return;
        const binding = ts.isShorthandPropertyAssignment(n.parent)
            ? checker.getShorthandAssignmentValueSymbol(n.parent)
            : checker.getSymbolAtLocation(n);
        if (binding !== symbol) return;
        if (!checked(n)) safe = false;
        // An omitted input can be an intentional error case. Retain a
        // required parameter when its guard explicitly rejects the call.
        const guard = ts.findAncestor(n, (s) => ts.isIfStatement(s) && n.pos >= s.expression.pos && n.end <= s.expression.end);
        for (const branch of [guard?.thenStatement, guard?.elseStatement]) {
            if (branch && (ts.isThrowStatement(branch) || (ts.isBlock(branch) && branch.statements.some(ts.isThrowStatement))))
                safe = false;
        }
    });
    return safe;
}

export function omittedInputs(program, files) {
    const checker = program.getTypeChecker();
    const inputs = new Map();
    const changes = [];
    const available = new Set(files);
    for (const file of files) {
        if (!/\bas\s/.test(file.text) || file.fileName.includes('/host/')) continue;
        walk(file, (n) => {
            if (!ts.isCallExpression(n) || n.typeArguments || n.questionDotToken || n.arguments.some(ts.isSpreadElement)) return;
            const callee = ts.skipParentheses(n.expression);
            if (!ts.isAsExpression(callee) && !ts.isPropertyAccessExpression(callee)) return;
            if (!/\bas\s/.test(n.expression.getText())) return;
            const edits = [];
            const type = target(n.expression, checker, edits);
            if (!type || !edits.length) return;
            const [signature, extra] = type.getCallSignatures();
            const fn = signature?.declaration;
            if (
                !fn ||
                extra ||
                fn.typeParameters ||
                !fn.body ||
                !available.has(fn.getSourceFile()) ||
                !(ts.isMethodDeclaration(fn) || ts.isFunctionDeclaration(fn) || ts.isArrowFunction(fn) || ts.isFunctionExpression(fn))
            )
                return;
            const args = parameters(fn);
            if (
                n.arguments.length >= args.length ||
                args.some((p) => p.dotDotDotToken) ||
                !n.arguments.every((arg, i) =>
                    checker.isTypeAssignableTo(
                        checker.getTypeAtLocation(arg),
                        checker.getTypeOfSymbolAtLocation(signature.parameters[i], arg)
                    )
                )
            )
                return;
            const missing = args.slice(n.arguments.length).filter((p) => !p.questionToken && !p.initializer);
            if (!missing.length || !missing.every((p) => optional(p, fn, checker))) return;
            if (!inputs.has(fn)) inputs.set(fn, new Set());
            for (const p of missing) inputs.get(fn).add(p);
            changes.push({ file, edits });
        });
    }
    for (const [fn, params] of inputs)
        changes.push({ file: fn.getSourceFile(), edits: [...params].map((p) => [p.name.end, p.name.end, '?']) });
    return changes;
}

// Methods installed by assignment have a public function type and a
// separate implementation. A flag omitted at actual calls can be optional
// on both declarations if all uses in the body are boolean tests.
export function installedFlags(program, files) {
    const c = program.getTypeChecker(),
        bindings = new Map(),
        groups = [];
    function signature(expr) {
        const [s, extra] = c.getTypeAtLocation(expr).getCallSignatures();
        if (s && !extra && !s.typeParameters && s.declaration && ts.isFunctionTypeNode(s.declaration)) return s.declaration;
    }
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        walk(file, (n) => {
            if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || !ts.isPropertyAccessExpression(n.left)) return;
            const fn = n.right;
            const api = signature(n.left);
            if (!api || api.getSourceFile() !== file) return;
            if (bindings.has(api) || !ts.isArrowFunction(fn) || fn.typeParameters || api.parameters.length !== fn.parameters.length) {
                bindings.set(api, undefined);
                return;
            }
            const actual = fn.parameters.at(-1),
                publicParam = api.parameters.at(-1);
            if (
                !actual ||
                actual.type?.kind !== K.BooleanKeyword ||
                publicParam?.type?.kind !== K.BooleanKeyword ||
                publicParam.questionToken ||
                publicParam.dotDotDotToken ||
                !optional(actual, fn, c)
            )
                return;
            bindings.set(api, { file, actual, publicParam });
        });
    }
    if (!bindings.size) return groups;
    const used = new Set();
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes(' as ')) continue;
        walk(file, (call) => {
            if (!ts.isCallExpression(call) || call.typeArguments || call.arguments.some(ts.isSpreadElement)) return;
            const cast = ts.skipParentheses(call.expression);
            if (!ts.isAsExpression(cast) || !ts.isPropertyAccessExpression(cast.expression)) return;
            const api = signature(cast.expression),
                slot = bindings.get(api);
            if (!slot || api.parameters.length !== call.arguments.length + 1) return;
            if (!call.arguments.every((n, i) => c.isTypeAssignableTo(c.getTypeAtLocation(n), c.getTypeAtLocation(api.parameters[i]))))
                return;
            used.add(slot);
            groups.push({ file, edits: [[cast.expression.end, cast.end, '']] });
        });
    }
    for (const { file, actual, publicParam } of used)
        groups.push({ file, edits: [actual, publicParam].map((p) => [p.name.end, p.name.end, '?']) });
    return groups;
}
