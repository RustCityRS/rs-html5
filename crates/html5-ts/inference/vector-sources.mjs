import { K, parameters, relatedSignatures, ts, walk } from './compiler.mjs';

function raw(node) {
    node = ts.skipParentheses(node);
    while (ts.isAsExpression(node)) node = ts.skipParentheses(node.expression);
    return node;
}

// Follow inputs of numeric operations through storage and local forwarding
// calls. A cast can point to a use, but the operation's original signature
// supplies the type. Never infer a vector from the cast alone.
export function vectorSources(program, files) {
    const checker = program.getTypeChecker();
    const local = new Set(files);
    const groups = [];
    const slots = new Map();
    const sources = new Map();
    const candidates = new Map();
    const unknown = (d) => d?.type?.kind === K.UnknownKeyword && local.has(d.getSourceFile());

    function vector(type) {
        if (!type?.isUnion()) return;
        const names = new Set();
        for (const t of type.types) {
            if (t.flags & ts.TypeFlags.Undefined) continue;
            if (t.getNumberIndexType() !== checker.getNumberType()) return;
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
        if (names.size > 1) return [...names].sort().join(' | ');
    }

    function origin(node, seen = new Set()) {
        if (seen.has(node)) return;
        seen.add(node);
        if (ts.isCallExpression(node)) return checker.getResolvedSignature(node)?.declaration;
        if (!ts.isIdentifier(node) && !ts.isPropertyAccessExpression(node)) return;
        const d = checker.getSymbolAtLocation(node)?.valueDeclaration;
        if (d && ts.isVariableDeclaration(d) && !d.type && d.initializer && d.parent.flags & ts.NodeFlags.Const)
            return origin(raw(d.initializer), seen);
        return d;
    }

    function signature(call) {
        const fn = raw(call.expression);
        const [sig, more] = checker.getTypeAtLocation(fn).getCallSignatures();
        if (!sig || more || call.arguments.some(ts.isSpreadElement)) return;
        return sig;
    }

    const links = new Map();
    function link(to, from) {
        if (!unknown(to) || !unknown(from)) return;
        if (!links.has(to)) links.set(to, new Set());
        links.get(to).add(from);
    }

    // Connect corresponding members only when their records actually flow
    // into each other. Callback parameters flow in the opposite direction.
    function pair(to, from) {
        if (!to || !from || !local.has(to.getSourceFile())) return;
        if (ts.isIntersectionTypeNode(to)) {
            for (const part of to.types) pair(part, from);
            return;
        }
        if (ts.isArrayTypeNode(to)) return pair(to.elementType, from.getNonNullableType().getNumberIndexType());
        if (ts.isParenthesizedTypeNode(to)) return pair(to.type, from);
        if (ts.isUnionTypeNode(to)) {
            const alternatives = to.types.filter(
                (t) => t.kind !== K.UndefinedKeyword && !(ts.isLiteralTypeNode(t) && t.literal.kind === K.NullKeyword)
            );
            if (alternatives.length === 1) pair(alternatives[0], from.getNonNullableType());
            return;
        }
        if (!ts.isTypeLiteralNode(to)) return;
        for (const member of to.members) {
            if (!ts.isPropertySignature(member) || !member.name || !ts.isIdentifier(member.name) || !member.type) continue;
            const source = from.getNonNullableType().getProperty(member.name.text)?.valueDeclaration;
            if (!source || source === member || !local.has(source.getSourceFile())) continue;
            const callable = ts.isFunctionTypeNode(member.type);
            const target = callable ? member.type : member;
            if (callable && source.type && ts.isFunctionTypeNode(source.type)) {
                const args = parameters(target);
                parameters(source.type).forEach((p, i) => link(p, args[i]));
                link(target, source.type);
            } else if (!callable) {
                if (unknown(target)) link(target, source);
                else pair(member.type, checker.getTypeAtLocation(source));
            }
        }
    }
    function bind(d, value) {
        if (unknown(d)) {
            if (!sources.has(d)) sources.set(d, []);
            sources.get(d).push(value);
            return;
        }
        if (
            !d?.type ||
            (!ts.isIntersectionTypeNode(d.type) &&
                !ts.isTypeLiteralNode(d.type) &&
                !ts.isUnionTypeNode(d.type) &&
                !ts.isArrayTypeNode(d.type))
        )
            return;
        pair(d.type, checker.getTypeAtLocation(value));
    }
    for (const file of files) {
        walk(file, (n) => {
            if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken) {
                const left = raw(n.left);
                if (ts.isIdentifier(left) || ts.isPropertyAccessExpression(left)) {
                    const d = checker.getSymbolAtLocation(left)?.valueDeclaration;
                    bind(d, n.right);
                }
            }
            if (ts.isVariableDeclaration(n) && n.initializer && !unknown(n)) bind(n, n.initializer);
            if (!ts.isCallExpression(n)) return;
            const sig = signature(n);
            if (!sig) return;
            for (const [i, arg] of n.arguments.entries()) {
                const param = sig.parameters[i];
                if (!param) continue;
                const p = param.valueDeclaration;
                bind(p, arg);
                const cast = ts.skipParentheses(arg);
                if (!ts.isAsExpression(cast) || !ts.isUnionTypeNode(cast.type)) continue;
                const type = checker.getTypeOfSymbolAtLocation(param, n);
                const text = vector(type);
                if (!text || !vector(checker.getTypeAtLocation(cast)) || !checker.isTypeAssignableTo(checker.getTypeAtLocation(cast), type))
                    continue;
                const d = origin(raw(cast));
                if (!unknown(d)) continue;
                if (!candidates.has(d)) candidates.set(d, []);
                candidates.get(d).push({ cast, type, text });
            }
        });
    }

    function trace(d, type, text, seen) {
        if (seen.has(d)) return true;
        if (!unknown(d)) return false;
        for (const part of type.types) {
            if (part.flags & ts.TypeFlags.Undefined || checker.isArrayType(part)) continue;
            const symbol = part.getSymbol();
            if (checker.resolveName(symbol.name, d, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false) !== symbol) return false;
        }
        seen.set(d, text);
        for (const dep of links.get(d) ?? []) if (!trace(dep, type, text, seen)) return false;
        if (ts.isParameter(d)) {
            if (d.dotDotDotToken || !ts.isIdentifier(d.name)) return false;
            const i = parameters(d.parent).indexOf(d);
            for (const fn of relatedSignatures(d.parent, checker)) {
                const other = parameters(fn)[i];
                if (other && unknown(other) && !trace(other, type, text, seen)) return false;
            }
        }
        const inputs = sources.get(d) ?? [];
        for (const source of d.initializer ? [...inputs, d.initializer] : inputs) {
            const value = raw(source);
            const actual = checker.getTypeAtLocation(value);
            if (actual.flags & ts.TypeFlags.Undefined) {
                if (!d.questionToken) seen.set(d, text + ' | undefined');
            } else if (actual.flags & ts.TypeFlags.Unknown) {
                if (!trace(origin(value), type, text, seen)) return false;
            } else if (actual.flags & ts.TypeFlags.Any || !checker.isTypeAssignableTo(actual, type)) return false;
        }
        return true;
    }

    for (const [d, uses] of candidates) {
        const { type, text } = uses[0];
        if (uses.some((u) => u.text !== text)) continue;
        const seen = new Map();
        if (!trace(d, type, text, seen)) continue;
        for (const [slot, name] of seen) {
            if (!slots.has(slot)) slots.set(slot, name);
            if (slots.get(slot) !== name) slots.set(slot, undefined);
        }
    }
    for (const [d, text] of slots) {
        if (!text) continue;
        const file = d.getSourceFile();
        const edits = [[d.type.getStart(), d.type.end, text]];
        for (const { cast } of candidates.get(d) ?? []) {
            if (cast.getSourceFile() === file) edits.push([cast.expression.end, cast.end, '']);
        }
        groups.push({ file, edits });
    }
    return groups;
}
