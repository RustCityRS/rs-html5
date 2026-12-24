import { ts, walk, K, parameters } from './compiler.mjs';

// Resolve aliases of exported functions and static members by symbol. A
// typeof annotation by itself is not evidence that two functions coincide.
function forwarding(checker, files) {
    const redirects = new Map();
    const decl = (n) => {
        const s = checker.getSymbolAtLocation(n);
        return (s?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s)?.valueDeclaration;
    };
    function link(n, value) {
        if (!n) return;
        const d = ts.isFunctionLike(value) ? value : decl(value);
        redirects.set(n, redirects.has(n) && redirects.get(n) !== d ? undefined : d);
    }
    for (const file of files)
        walk(file, (n) => {
            if ((ts.isPropertyDeclaration(n) || ts.isVariableDeclaration(n)) && n.initializer) link(n, n.initializer);
            if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken && ts.isIdentifier(n.left)) link(decl(n.left), n.right);
        });
    return (n) => {
        let fn = decl(ts.skipOuterExpressions(n));
        const seen = new Set();
        while (redirects.has(fn)) {
            if (seen.has(fn)) return;
            seen.add(fn);
            fn = redirects.get(fn);
        }
        if (fn && ts.isFunctionLike(fn) && fn.body && !fn.typeParameters && !fn.parameters.some((p) => p.dotDotDotToken || p.initializer))
            return fn;
    };
}

// Record which input is passed unchanged to a handler. Follow the precise
// argument position, even when other arguments have been prepended.
function routes(c, fn) {
    const inputs = parameters(fn);
    const params = new Map(inputs.map((p, i) => [p, i]));
    const slots = new Map(),
        changed = new Set();
    const pos = (n) => (ts.isIdentifier(n) ? params.get(c.getSymbolAtLocation(n)?.valueDeclaration) : undefined);
    walk(fn.body, (n) => {
        if (ts.isIdentifier(n) && ts.isAssignmentTarget(n)) changed.add(pos(n));
        if (!ts.isCallExpression(n)) return;
        const index = pos(n.expression);
        if (index === undefined || !inputs[index].type || !ts.isFunctionTypeNode(inputs[index].type)) return;
        const values = n.arguments.map(pos);
        if (n.arguments.some(ts.isSpreadElement)) values.length = 0;
        const prior = slots.get(index);
        slots.set(index, prior ? prior.map((v, i) => (values[i] === v ? v : undefined)) : values);
    });
    for (const [i, slotsForHandler] of slots) {
        if (changed.has(i)) slots.delete(i);
        else
            slots.set(
                i,
                slotsForHandler.map((p) => (changed.has(p) ? undefined : p))
            );
    }
    return slots;
}

export function forwardedCallbacks(program, files) {
    const c = program.getTypeChecker(),
        resolve = forwarding(c, files);
    const cache = new Map(),
        observed = new Map(),
        handlers = new Map();
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        walk(file, (n) => {
            if (!ts.isCallExpression(n) || n.arguments.length < 2 || !n.arguments.some(ts.isIdentifier)) return;
            const fn = resolve(n.expression);
            if (!fn || !fn.parameters.some((p) => p.type && ts.isFunctionTypeNode(p.type))) return;
            if (!cache.has(fn)) cache.set(fn, routes(c, fn));
            for (const [callback, forwarded] of cache.get(fn)) {
                const arg = n.arguments[callback];
                if (!arg || !ts.isIdentifier(arg)) continue;
                const handler = c.getSymbolAtLocation(arg)?.valueDeclaration;
                if (
                    !handler ||
                    !ts.isVariableDeclaration(handler) ||
                    handler.getSourceFile() !== file ||
                    !handler.initializer ||
                    !ts.isArrowFunction(handler.initializer) ||
                    !(handler.parent.flags & ts.NodeFlags.Const) ||
                    handler.parent.parent.modifiers
                )
                    continue;
                for (const [target, source] of forwarded.entries()) {
                    if (source === undefined) continue;
                    const param = handler.initializer.parameters[target];
                    if (!param?.type || !ts.isTypeLiteralNode(param.type) || param.questionToken || param.initializer) continue;
                    const input = n.arguments[source];
                    if (!input || !ts.isIdentifier(input)) continue;
                    const actual = c.getSymbolAtLocation(input)?.valueDeclaration;
                    if (!actual?.type || !ts.isTypeReferenceNode(actual.type) || actual.questionToken || actual.getSourceFile() !== file)
                        continue;
                    const value = c.getTypeAtLocation(input);
                    if (
                        value !== c.getTypeFromTypeNode(actual.type) ||
                        value.isUnionOrIntersection() ||
                        value.flags & ts.TypeFlags.TypeParameter
                    )
                        continue;
                    if (
                        !param.type.members.length ||
                        !param.type.members.every((m) => ts.isPropertySignature(m) && m.name && value.getProperty(m.name.text))
                    )
                        continue;
                    if (!observed.has(param)) observed.set(param, { handler, values: new Map(), args: new Set() });
                    const row = observed.get(param);
                    row.values.set(value, actual.type.getText());
                    row.args.add(arg);
                    if (!handlers.has(handler)) handlers.set(handler, new Set());
                    handlers.get(handler).add(arg);
                }
            }
        });
    }
    // A callback that escapes to another caller may be invoked with a different state.
    for (const file of new Set([...handlers.keys()].map((d) => d.getSourceFile()))) {
        const names = new Set([...handlers.keys()].filter((d) => d.getSourceFile() === file).map((d) => d.name.text));
        walk(file, (n) => {
            if (!ts.isIdentifier(n) || !names.has(n.text) || ts.isTypeNode(n.parent)) return;
            const sym = ts.isShorthandPropertyAssignment(n.parent)
                ? c.getShorthandAssignmentValueSymbol(n.parent)
                : c.getSymbolAtLocation(n);
            const handler = sym?.valueDeclaration;
            if (!handlers.has(handler) || handler.name === n) return;
            if (ts.findAncestor(n, ts.isTypeNode)) return;
            handlers.get(handler).add(n);
        });
    }
    const groups = [];
    for (const [param, { handler, values, args }] of observed) {
        if (values.size !== 1 || args.size !== handlers.get(handler)?.size) continue;
        const type = param.type;
        groups.push({ file: type.getSourceFile(), edits: [[type.getStart(), type.end, [...values.values()][0]]] });
    }
    return groups;
}
