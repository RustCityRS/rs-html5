import { K, ts, walk, relatedSignatures } from './compiler.mjs';
import { identities } from './identities.mjs';

function source(c, n) {
    n = ts.skipOuterExpressions(n);
    if (!ts.isIdentifier(n) && !(ts.isPropertyAccessExpression(n) && n.expression.kind === K.ThisKeyword)) return;
    const d = c.getSymbolAtLocation(ts.isPropertyAccessExpression(n) ? n.name : n)?.valueDeclaration;
    if (d && (ts.isPropertyDeclaration(d) || ts.isVariableDeclaration(d) || ts.isParameter(d)) && d.type) return d;
}
const unknown = (d) => d?.type?.kind === K.UnknownKeyword;

// A setter often still accepts unknown because its caller forwarded an
// untyped field. Follow that field to the parameter that initialized it.
// Only the actual storage annotation can supply the concrete class.
export function declaredInputs(program, files, replace) {
    const c = program.getTypeChecker(),
        index = identities(c, files, true);
    const links = new Map(),
        slots = new Map(),
        groups = [];
    function link(to, from) {
        if (!unknown(to) || !unknown(from)) return;
        if (!links.has(to)) links.set(to, new Set());
        links.get(to).add(from);
    }
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes('unknown')) continue;
        walk(file, (n) => {
            if (ts.isMethodDeclaration(n) && ts.isObjectLiteralExpression(n.parent)) {
                for (const sig of relatedSignatures(n, c)) {
                    if (sig === n || sig.getSourceFile() !== file) continue;
                    for (const [i, p] of n.parameters.entries()) link(p, sig.parameters[i]);
                }
            }
            if (
                ts.isPropertyDeclaration(n) &&
                n.type &&
                ts.isFunctionTypeNode(n.type) &&
                n.initializer &&
                ts.isPropertyAccessExpression(n.initializer)
            ) {
                const [sig, extra] = c.getTypeAtLocation(n.initializer).getCallSignatures();
                if (sig?.declaration && !extra && sig.declaration.getSourceFile() === file)
                    for (const [i, p] of sig.declaration.parameters.entries()) link(p, n.type.parameters[i]);
            }
            if ((ts.isCallExpression(n) || ts.isNewExpression(n)) && n.arguments?.length && !n.arguments.some(ts.isSpreadElement)) {
                const target = ts.skipOuterExpressions(n.expression);
                if (!ts.isPropertyAccessExpression(target) && !ts.isIdentifier(target)) return;
                const inputs = n.arguments.map((a) => source(c, a));
                if (!inputs.some(unknown)) return;
                const callable = c.getTypeAtLocation(target);
                const [sig, extra] = ts.isNewExpression(n) ? callable.getConstructSignatures() : callable.getCallSignatures();
                if (!sig?.declaration || extra || sig.typeParameters || sig.declaration.getSourceFile().isDeclarationFile) return;
                for (const [i, arg] of inputs.entries()) link(sig.declaration.parameters[i], arg);
                return;
            }
            if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken) return;
            const from = source(c, n.right);
            if (!unknown(from)) return;
            const to = source(c, n.left);
            if (unknown(to)) {
                link(to, from);
                return;
            }
            if (!to || !ts.isPropertyDeclaration(to) || !ts.isParameter(from) || !ts.isAsExpression(n.right) || to.getSourceFile() !== file)
                return;
            // Standalone initializers may have a different published
            // signature and receive an arbitrary receiver through call().
            if (!ts.isConstructorDeclaration(from.parent) && !ts.isMethodDeclaration(from.parent)) return;
            const type = c.getTypeFromTypeNode(to.type),
                real = type.getNonNullableType();
            const candidate = index.byType.get(real);
            if (
                candidate?.kind !== 'instance' ||
                !candidate.type.symbol?.declarations?.some((d) => ts.isClassDeclaration(d) || ts.isInterfaceDeclaration(d))
            )
                return;
            const view = c.getTypeAtLocation(n.right).getNonNullableType();
            if (
                !view.getProperties().length ||
                !view.getProperties().every((m) => candidate.members.has(m.name)) ||
                !c.isTypeAssignableTo(real, view)
            )
                return;
            const missing = type.isUnion()
                ? type.types.filter((t) => t.flags & (ts.TypeFlags.Null | ts.TypeFlags.Undefined)).map((t) => c.typeToString(t))
                : [];
            slots.set(n, { from, candidate, missing });
        });
    }
    const inferred = new Map();
    for (const { from, candidate, missing } of slots.values()) {
        const seen = new Set([from]);
        for (const slot of seen) {
            for (const other of links.get(slot) ?? []) seen.add(other);
            if (inferred.has(slot)) {
                const prev = inferred.get(slot);
                if (prev?.candidate !== candidate || missing.join() !== prev.missing.join()) inferred.set(slot, null);
            } else inferred.set(slot, { candidate, missing });
        }
    }
    for (const [slot, info] of inferred) {
        if (!info || slot.dotDotDotToken) continue;
        const change = replace({ node: slot.type, candidate: info.candidate }, c);
        if (!change) continue;
        const absent = info.missing.filter((k) => k !== 'undefined' || !slot.questionToken);
        if (absent.length) change.edits[0][2] += ' | ' + absent.join(' | ');
        for (const [write, { from }] of slots)
            if (from === slot) {
                change.edits.push([write.right.expression.end, write.right.end, '']);
            }
        groups.push(change);
    }
    return groups;
}

// Both plain arrays and typed arrays satisfy a reader that only uses
// numeric indexes and length. Do not broaden methods that mutate, pass
// on or return the input.
export function arrayReaders(program, files) {
    const c = program.getTypeChecker(),
        groups = [],
        changed = new Set();
    for (const file of files) {
        if (file.fileName.includes('/host/') || !file.text.includes(' as ')) continue;
        walk(file, (call) => {
            if (!ts.isCallExpression(call) || call.arguments.some(ts.isSpreadElement)) return;
            const cast = ts.skipParentheses(call.expression);
            if (!ts.isAsExpression(cast) || !ts.isPropertyAccessExpression(cast.expression)) return;
            const [sig, other] = c.getTypeAtLocation(cast.expression).getCallSignatures();
            if (!sig || other || !sig.declaration?.body || sig.typeParameters || !ts.isMethodDeclaration(sig.declaration)) return;
            for (const [i, arg] of call.arguments.entries()) {
                const p = sig.declaration.parameters[i];
                if (
                    !p ||
                    p.dotDotDotToken ||
                    p.initializer ||
                    !p.type ||
                    !ts.isArrayTypeNode(p.type) ||
                    p.type.elementType.kind !== K.NumberKeyword ||
                    !ts.isIdentifier(p.name)
                )
                    continue;
                const actual = c.getTypeAtLocation(arg);
                const symbol = actual.getSymbol();
                if (
                    !symbol ||
                    !symbol.declarations?.every((d) => program.isSourceFileDefaultLibrary(d.getSourceFile())) ||
                    !actual.getProperty('BYTES_PER_ELEMENT') ||
                    actual.getNumberIndexType() !== c.getNumberType()
                )
                    continue;
                const library = c.resolveName('ArrayLike', p, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false);
                if (!library?.declarations?.every((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()))) continue;
                if (!changed.has(p)) {
                    let valid = true,
                        read = false;
                    walk(sig.declaration.body, (n) => {
                        if (!ts.isIdentifier(n) || n.text !== p.name.text) return;
                        const owner = ts.isShorthandPropertyAssignment(n.parent)
                            ? c.getShorthandAssignmentValueSymbol(n.parent)
                            : c.getSymbolAtLocation(n);
                        if (owner?.valueDeclaration !== p) return;
                        const use = n.parent;
                        if (
                            ((ts.isPropertyAccessExpression(use) && use.name.text === 'length') ||
                                (ts.isElementAccessExpression(use) &&
                                    c.isTypeAssignableTo(c.getTypeAtLocation(use.argumentExpression), c.getNumberType()))) &&
                            use.expression === n &&
                            !ts.isAssignmentTarget(use) &&
                            !ts.isDeleteExpression(use.parent)
                        )
                            read = true;
                        else valid = false;
                    });
                    if (!valid || !read) continue;
                    groups.push({ file: p.getSourceFile(), edits: [[p.type.getStart(), p.type.end, 'ArrayLike<number>']] });
                    changed.add(p);
                }
                groups.push({ file, edits: [[cast.expression.end, cast.end, '']] });
                break;
            }
        });
    }
    return groups;
}

// A call with one non-generic signature does not need an assertion to
// pass a nullable input to a parameter that accepts the full input.
export function contextualArguments(program, files) {
    const c = program.getTypeChecker(),
        groups = [];
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        const edits = [];
        walk(file, (n) => {
            if (!ts.isNonNullExpression(n) && !ts.isAsExpression(n)) return;
            const container = n.parent;
            if (!ts.isCallExpression(container) && !ts.isNewExpression(container)) return;
            if (!container.arguments?.includes(n) || container.arguments.some(ts.isSpreadElement)) return;
            const callType = c.getTypeAtLocation(container.expression);
            const [sig, extra] = ts.isNewExpression(container) ? callType.getConstructSignatures() : callType.getCallSignatures();
            if (!sig || extra || sig.typeParameters || sig.declaration?.typeParameters) return;
            const input = c.getTypeAtLocation(n.expression),
                expected = c.getContextualType(n);
            if (
                !expected ||
                input.flags & (ts.TypeFlags.Any | ts.TypeFlags.Never) ||
                expected.flags & ts.TypeFlags.Any ||
                !c.isTypeAssignableTo(input, expected)
            )
                return;
            if (
                ts.isAsExpression(n) &&
                (ts.isLiteralExpression(n.expression) ||
                    ts.isObjectLiteralExpression(n.expression) ||
                    ts.isArrayLiteralExpression(n.expression) ||
                    ts.isFunctionLike(n.expression) ||
                    n.type.getText() === 'const')
            )
                return;
            if (!/\/[*/]/.test(file.text.slice(n.expression.end, n.end))) edits.push([n.expression.end, n.end, '']);
        });
        if (edits.length) groups.push({ file, edits });
    }
    return groups;
}

// A literal method can be contextually typed by its factory's return
// record. Keep its public and implementation signatures synchronized.
export function literalMethodInputs(program, files, replace) {
    const c = program.getTypeChecker(),
        index = identities(c, files, true);
    const groups = [],
        seen = new Set();
    for (const file of files) {
        if (file.fileName.includes('/host/')) continue;
        walk(file, (p) => {
            if (!ts.isParameter(p) || p.type || p.initializer || p.dotDotDotToken || !ts.isIdentifier(p.name)) return;
            const method = p.parent;
            if (!ts.isMethodDeclaration(method) || !ts.isObjectLiteralExpression(method.parent) || !ts.isIdentifier(method.name)) return;
            const input = c.getTypeAtLocation(p),
                type = p.questionToken ? input.getNonNullableType() : input;
            if (p.questionToken && input.isUnion() && input.types.some((t) => t.flags & ts.TypeFlags.Null)) return;
            const at = p.questionToken?.end ?? p.name.end;
            if (type.flags & (ts.TypeFlags.Number | ts.TypeFlags.String | ts.TypeFlags.Boolean)) {
                groups.push({ file, edits: [[at, at, ': ' + c.typeToString(type)]] });
                return;
            }
            let candidate = index.byType.get(type),
                slot;
            if (!candidate) {
                const context = c.getContextualType(method.parent);
                if (!context) return;
                const [sig, other] = c.getTypeOfPropertyOfType(context, method.name.text)?.getCallSignatures() ?? [];
                if (!sig || other || !sig.declaration || sig.declaration.getSourceFile() !== file) return;
                slot = sig.declaration.parameters[method.parameters.indexOf(p)]?.type;
                if (
                    !slot ||
                    !ts.isTypeLiteralNode(slot) ||
                    slot.members.length < 2 ||
                    seen.has(slot) ||
                    !slot.members.every(
                        (m) => ts.isPropertySignature(m) && ts.isIdentifier(m.name) && m.type && ts.isFunctionTypeNode(m.type)
                    )
                )
                    return;
                const names = slot.members.map((m) => m.name.text);
                const matches = [...(index.byMember.get(names[0]) ?? [])].filter(
                    (o) => o.kind === 'instance' && o.type.isClass() && names.every((k) => o.members.has(k))
                );
                if (matches.length !== 1 || !c.isTypeAssignableTo(matches[0].type, type)) return;
                candidate = matches[0];
            }
            if (candidate.kind !== 'instance') return;
            const item = replace({ node: slot ?? p, candidate }, c);
            if (!item) return;
            const text = item.edits[0][2];
            if (!slot) item.edits = [];
            else seen.add(slot);
            item.edits.push([at, at, ': ' + text]);
            groups.push(item);
        });
    }
    return groups;
}
