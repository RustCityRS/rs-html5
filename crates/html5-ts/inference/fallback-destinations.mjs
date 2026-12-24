import { K, parameters, ts, walk } from './compiler.mjs';

function numeric(checker, program, type) {
    if (!type || type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.Never)) return false;
    return (type.isUnion() ? type.types : [type]).every((part) => {
        if (part.getNumberIndexType() !== checker.getNumberType()) return false;
        if (checker.isArrayType(part)) return !!part.getProperty('push');
        return (
            !!part.getProperty('BYTES_PER_ELEMENT') &&
            part.getSymbol()?.declarations?.every((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()))
        );
    });
}

// Accept an empty destination only where the operation itself replaces it
// before the first read. A default argument handles undefined alone.
function fallback(checker, fn, p) {
    if (!p?.type || !ts.isIdentifier(p.name) || p.initializer || p.dotDotDotToken || !fn.body || !ts.isBlock(fn.body)) return;
    const first = fn.body.statements[0];
    if (!first || !ts.isIfStatement(first) || first.elseStatement) return;
    const isParam = (n) => ts.isIdentifier(n) && checker.getSymbolAtLocation(n)?.valueDeclaration === p;
    const test = ts.skipParentheses(first.expression);
    if (!ts.isPrefixUnaryExpression(test) || test.operator !== K.ExclamationToken || !isParam(test.operand)) return;
    const [stmt, extra] = ts.isBlock(first.thenStatement) ? first.thenStatement.statements : [first.thenStatement];
    if (!stmt || extra || !ts.isExpressionStatement(stmt)) return;
    const set = stmt.expression;
    if (!ts.isBinaryExpression(set) || set.operatorToken.kind !== K.EqualsToken || !isParam(set.left)) return;
    let circular = false;
    walk(set.right, (n) => {
        if (isParam(n) || ts.isAsExpression(n) || ts.isNonNullExpression(n)) circular = true;
    });
    if (circular) return;
    const supplied = checker.getTypeAtLocation(set.right);
    const declared = checker.getTypeAtLocation(p).getNonNullableType();
    if (supplied.flags & (ts.TypeFlags.Any | ts.TypeFlags.Never) || !checker.isTypeAssignableTo(supplied, declared)) return;
    return set;
}

export function fallbackDestinations(program, files) {
    const checker = program.getTypeChecker();
    const local = new Set(files);
    const found = new Map(),
        groups = [];
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        walk(file, (n) => {
            if (!ts.isCallExpression(n) || n.questionDotToken || n.typeArguments || n.arguments.some(ts.isSpreadElement)) return;
            const cast = ts.skipParentheses(n.expression);
            if (!ts.isAsExpression(cast) || !ts.isIntersectionTypeNode(cast.type)) return;
            const target = checker.getTypeAtLocation(cast.expression);
            const [sig, more] = target.getCallSignatures();
            const fn = sig?.declaration;
            if (!fn?.body || more || fn.typeParameters || target !== target.getNonNullableType() || !local.has(fn.getSourceFile())) return;
            const params = parameters(fn);
            if (n.arguments.length > params.length || n.arguments.length < sig.minArgumentCount || params.some((p) => p.dotDotDotToken))
                return;
            const updates = [];
            for (const [i, arg] of n.arguments.entries()) {
                const p = params[i];
                const expected = checker.getTypeAtLocation(p);
                const actual = checker.getTypeAtLocation(arg);
                if (checker.isTypeAssignableTo(actual, expected)) continue;
                if (
                    !numeric(checker, program, expected.getNonNullableType()) ||
                    ts.isAsExpression(ts.skipParentheses(arg)) ||
                    !fallback(checker, fn, p)
                )
                    return;
                const parts = actual.isUnion() ? actual.types : [actual];
                for (const part of parts) {
                    if (checker.isTypeAssignableTo(part, expected)) continue;
                    if (part.flags & ts.TypeFlags.Null) updates.push([p, 'null']);
                    else if (part.flags & ts.TypeFlags.Undefined) updates.push([p, 'undefined']);
                    else return;
                }
            }
            if (!updates.length || /\/\/|\/\*/.test(file.text.slice(cast.expression.end, cast.end))) return;
            for (const [p, sentinel] of updates) {
                if (!found.has(p)) found.set(p, new Set());
                found.get(p).add(sentinel);
            }
            groups.push({ file, edits: [[n.expression.getStart(), n.expression.end, cast.expression.getText()]] });
        });
    }
    for (const [p, sentinels] of found) {
        const position =
            sentinels.has('null') && ts.isUnionTypeNode(p.type) && p.type.types.at(-1).kind === K.UndefinedKeyword
                ? p.type.types.at(-2).end
                : p.type.end;
        groups.push({ file: p.getSourceFile(), edits: [[position, position, ' | ' + [...sentinels].sort().join(' | ')]], proven: true });
    }
    return groups;
}

// An operation writing to a destination and returning only that destination
// preserves its concrete view. Include the actual fallback when the output
// is optional. In particular, keep typed array buffer parameters intact.
export function destinationResults(program, files) {
    const checker = program.getTypeChecker();
    const local = new Set(files),
        seen = new Set(),
        groups = [];
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        walk(file, (n) => {
            if (!ts.isAsExpression(n) || !ts.isCallExpression(n.expression) || !ts.isTypeReferenceNode(n.type)) return;
            const call = n.expression;
            const result = checker.getTypeAtLocation(n);
            const before = checker.getTypeAtLocation(call);
            if (!numeric(checker, program, result) || !numeric(checker, program, before) || checker.isTypeAssignableTo(before, result))
                return;
            const fn = checker.getResolvedSignature(call)?.declaration;
            if (
                !fn?.body ||
                seen.has(fn) ||
                !local.has(fn.getSourceFile()) ||
                fn.typeParameters ||
                fn.type ||
                !ts.isBlock(fn.body) ||
                (!ts.isArrowFunction(fn) && !ts.isFunctionExpression(fn))
            )
                return;
            const last = fn.body.statements.at(-1);
            if (!last || !ts.isReturnStatement(last) || !last.expression || !ts.isIdentifier(last.expression)) return;
            const d = checker.getSymbolAtLocation(last.expression)?.valueDeclaration;
            if (!d?.type || d.parent !== fn || !ts.isParameter(d) || !ts.isIdentifier(d.name) || d.dotDotDotToken || d.initializer) return;
            const output = checker.getTypeAtLocation(d);
            const limit = output.getNonNullableType();
            if (!numeric(checker, program, limit) || !limit.isUnion()) return;
            const set = fallback(checker, fn, d);
            if (output !== limit && !set) return;
            let valid = true;
            walk(fn.body, (x) => {
                if (ts.isFunctionLike(x) || ts.isClassLike(x)) valid = false;
                if (
                    ts.isReturnStatement(x) &&
                    (!x.expression || !ts.isIdentifier(x.expression) || checker.getSymbolAtLocation(x.expression)?.valueDeclaration !== d)
                )
                    valid = false;
                if (
                    ts.isIdentifier(x) &&
                    x !== set?.left &&
                    checker.getSymbolAtLocation(x)?.valueDeclaration === d &&
                    ts.isAssignmentTarget(x)
                )
                    valid = false;
            });
            if (!valid) return;
            const owner = fn.getSourceFile();
            const pos = fn.parameters.pos - 1;
            if (owner.text[pos] !== '(' || checker.resolveName('T', fn, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false)) return;
            const edits = [];
            const parts = ts.isUnionTypeNode(d.type) ? d.type.types : [d.type];
            const missing = (t) => t.kind === K.UndefinedKeyword || (ts.isLiteralTypeNode(t) && t.literal.kind === K.NullKeyword);
            const bound = parts
                .filter((t) => !missing(t))
                .map((t) => t.getText())
                .join(' | ');
            const dest = ['T'];
            let generic = 'T extends ' + bound;
            if (set) {
                const source = checker.getSymbolAtLocation(set.right)?.valueDeclaration;
                const supplied = checker.getTypeAtLocation(set.right);
                if (source?.parent === fn && ts.isParameter(source) && source.type && ts.isIdentifier(set.right)) {
                    if (
                        checker.resolveName('U', fn, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false) ||
                        source.questionToken ||
                        source.initializer ||
                        !numeric(checker, program, supplied)
                    )
                        return;
                    generic = 'T extends ' + source.type.getText() + ', U extends ' + bound + ' = T';
                    edits.push([source.type.getStart(), source.type.end, 'T']);
                    dest.push('U');
                } else {
                    if (
                        (!ts.isCallExpression(set.right) && !ts.isNewExpression(set.right)) ||
                        !numeric(checker, program, supplied) ||
                        supplied.isUnion()
                    )
                        return;
                    const type = checker.typeToString(supplied, fn);
                    generic += ' = ' + type;
                    // Infer from the supplied destination, not from the view
                    // the implementation creates when no destination exists.
                    dest.push('NoInfer<' + type + '>');
                }
            }
            dest.push(...parts.filter(missing).map((t) => t.getText()));
            edits.push([pos, pos, '<' + generic + '>'], [d.type.getStart(), d.type.end, dest.join(' | ')]);
            seen.add(fn);
            groups.push({ file: owner, edits });
        });
    }
    return groups;
}
