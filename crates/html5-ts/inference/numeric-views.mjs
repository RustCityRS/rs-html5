import { K, isFunction, ts, walk } from './compiler.mjs';

function raw(node) {
    node = ts.skipParentheses(node);
    while (ts.isAsExpression(node)) node = ts.skipParentheses(node.expression);
    return node;
}

// An operation on numeric vectors can be hidden behind a cast on the
// operation, a cast on its input, or both. Resolve the actual operation
// first. Its parameter is the constraint, not the asserted argument.
export function numericViews(program, files) {
    const checker = program.getTypeChecker();
    const local = new Set(files);
    const groups = [];
    const installed = new Map();
    const claimed = new Set();
    const params = new Map();
    const views = new Map();
    function numeric(type) {
        if (views.has(type)) return views.get(type);
        views.set(type, undefined);
        const names = new Set();
        for (const t of type.isUnion() ? type.types : [type]) {
            if (t.flags & ts.TypeFlags.Undefined) continue;
            if (!(t.flags & ts.TypeFlags.Object) || t.getNumberIndexType() !== checker.getNumberType()) return;
            if (checker.isArrayType(t) && t.getProperty('push')) names.add('number[]');
            else {
                const symbol = t.getSymbol();
                if (
                    !symbol?.declarations?.some((d) => program.isSourceFileDefaultLibrary(d.getSourceFile())) ||
                    !t.getProperty('BYTES_PER_ELEMENT')
                )
                    return;
                names.add(symbol.name);
            }
        }
        if (!names.size) return;
        views.set(type, names);
        return names;
    }
    function slot(p) {
        if (
            !p ||
            !ts.isParameter(p) ||
            !p.type ||
            p.dotDotDotToken ||
            !ts.isIdentifier(p.name) ||
            !isFunction(p.parent) ||
            !p.parent.body ||
            p.parent.typeParameters ||
            !local.has(p.getSourceFile())
        )
            return;
        if (!params.has(p)) {
            const declared = numeric(checker.getTypeAtLocation(p));
            params.set(
                p,
                declared || p.type.kind === K.UnknownKeyword
                    ? { p, declared, inputs: new Set(), forwards: new Set(), casts: [] }
                    : undefined
            );
        }
        return params.get(p);
    }
    const input = (e) => (ts.isIdentifier(e) ? slot(checker.getSymbolAtLocation(e)?.valueDeclaration) : undefined);
    const vector = (names) => names && (names.size > 1 || !names.has('number[]'));
    for (const file of files)
        walk(file, (n) => {
            if (
                n.type?.kind === K.UnknownKeyword &&
                n.initializer &&
                ((ts.isPropertyDeclaration(n) && ts.getCombinedModifierFlags(n) & ts.ModifierFlags.Readonly) ||
                    (ts.isVariableDeclaration(n) && n.parent.flags & ts.NodeFlags.Const))
            ) {
                const actual = checker.getTypeAtLocation(raw(n.initializer));
                const value = numeric(actual);
                if (actual === actual.getNonNullableType() && vector(value))
                    groups.push({ file, edits: [[n.type.getStart(), n.type.end, [...value].sort().join(' | ')]] });
            }
            if (
                ts.isBinaryExpression(n) &&
                n.operatorToken.kind === K.EqualsToken &&
                ts.isPropertyAccessExpression(n.left) &&
                ts.isIdentifier(n.right)
            ) {
                const def = checker.getSymbolAtLocation(n.right)?.valueDeclaration;
                if (def && ts.isVariableDeclaration(def) && def.initializer && ts.isArrowFunction(def.initializer))
                    installed.set(def.initializer, n.left);
            }
            if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken && ts.isIdentifier(n.left) && ts.isIdentifier(n.right)) {
                const from = input(n.right),
                    to = input(n.left);
                if (from && to && from.p.parent === to.p.parent && vector(to.declared)) from.forwards.add(to);
            }
            if (!ts.isCallExpression(n) || !n.arguments.length || n.arguments.some(ts.isSpreadElement)) return;
            const [sig, more] = checker.getTypeAtLocation(raw(n.expression)).getCallSignatures();
            if (!sig || more || sig.typeParameters || sig.parameters.length < n.arguments.length) return;
            for (const [i, a] of n.arguments.entries()) {
                const to = slot(sig.parameters[i].valueDeclaration);
                if (!to) continue;
                const arg = raw(a);
                const actual = checker.getTypeAtLocation(arg);
                const value = numeric(actual);
                if (!to.declared && actual !== actual.getNonNullableType() && !to.p.questionToken) to.blocked = true;
                if (value) for (const name of value) to.inputs.add(name);
                else if (!to.declared && !ts.isAsExpression(ts.skipParentheses(a))) to.blocked = true;
                if (!vector(to.declared)) continue;
                const from = input(arg);
                if (from) {
                    from.forwards.add(to);
                    const cast = ts.skipParentheses(a);
                    if (ts.isAsExpression(cast) && numeric(checker.getTypeAtLocation(cast))) from.casts.push(cast);
                }
            }
        });
    for (const item of params.values()) {
        if (!item || item.declared || item.blocked || !item.forwards.size) continue;
        let common;
        for (const { declared } of item.forwards) common = common ? common.filter((name) => declared.has(name)) : [...declared];
        if (!common.length) continue;
        item.required = item.inputs.size ? item.inputs : new Set(common);
    }
    // A destination can fall back to the first input. Keep both parameter
    // types consistent when the caller supplies a different array view.
    for (let changed = true; changed;) {
        changed = false;
        for (const item of params.values()) {
            if (!item) continue;
            for (const target of item.forwards)
                for (const name of item.required ?? item.inputs) {
                    if (target.declared.has(name) || target.inputs.has(name)) continue;
                    target.inputs.add(name);
                    changed = true;
                }
        }
    }
    for (const item of params.values()) {
        if (!item) continue;
        const { p, declared, inputs, required } = item;
        const edits = [];
        if (required) {
            const text = [...required].sort().join(' | ');
            edits.push([p.type.getStart(), p.type.end, text]);
            for (const cast of item.casts) edits.push([cast.expression.end, cast.end, '']);
            const fn = p.parent;
            if (ts.isArrowFunction(fn) || ts.isFunctionExpression(fn)) {
                const published = installed.has(fn) ? checker.getTypeAtLocation(installed.get(fn)) : checker.getContextualType(fn);
                const [sig, more] = published?.getCallSignatures() ?? [];
                const linked = sig?.parameters[fn.parameters.indexOf(p)]?.valueDeclaration;
                if (
                    !more &&
                    linked?.type?.kind === K.UnknownKeyword &&
                    ts.isFunctionTypeNode(linked.parent) &&
                    linked.getSourceFile() === p.getSourceFile()
                ) {
                    if (claimed.has(linked) || (linked.questionToken && !p.questionToken)) continue;
                    claimed.add(linked);
                    edits.push([linked.type.getStart(), linked.type.end, text]);
                }
            }
        } else if (declared && declared.has('number[]') && (vector(declared) || item.forwards.size)) {
            const extras = [...inputs].filter((name) => !declared.has(name));
            if (!extras.length) continue;
            const constraint = p.type.getText() + ' | ' + extras.sort().join(' | ');
            const fn = p.parent;
            // Returning the destination preserves its exact type at each call.
            // A wider union here would change unrelated callers' results.
            const body = fn.body;
            if (
                ts.isArrowFunction(fn) &&
                !fn.type &&
                ts.isBlock(body) &&
                body.statements.length &&
                ts.isReturnStatement(body.statements.at(-1)) &&
                body.statements.at(-1).expression?.getText() === p.name.text &&
                body.statements
                    .slice(0, -1)
                    .every(
                        (s) =>
                            ts.isExpressionStatement(s) &&
                            ts.isBinaryExpression(s.expression) &&
                            ts.isElementAccessExpression(s.expression.left)
                    ) &&
                !checker.resolveName('T', fn, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, true)
            ) {
                edits.push(
                    [fn.parameters.pos - 1, fn.parameters.pos - 1, '<T extends ' + constraint + '>'],
                    [p.type.getStart(), p.type.end, 'T']
                );
            } else edits.push([p.type.getStart(), p.type.end, constraint]);
        }
        if (edits.length) groups.push({ file: p.getSourceFile(), edits, proven: !!declared });
    }
    return groups;
}
