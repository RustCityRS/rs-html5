import { ts, K, walk, parameters as inputs, relatedSignatures } from './compiler.mjs';
import { origins } from './origins.mjs';

// Follow the unasserted value first. A structural assertion inserted during
// local recovery describes a consumer, not the class that created the value.
function core(expr) {
    while (
        ts.isParenthesizedExpression(expr) ||
        ts.isAsExpression(expr) ||
        ts.isNonNullExpression(expr) ||
        ts.isTypeAssertionExpression(expr)
    ) {
        expr = expr.expression;
    }
    return expr;
}

function values(type) {
    if (!type) return [];
    if (type.isUnionOrIntersection()) return type.types.flatMap(values);
    return type.flags & (ts.TypeFlags.Null | ts.TypeFlags.Undefined | ts.TypeFlags.Never) ? [] : [type];
}

function alternatives(index, members) {
    const sets = members.map((key) => index.byMember.get(key));
    if (!sets.length || sets.some((set) => !set)) return [];
    sets.sort((a, b) => a.size - b.size);
    return [...sets[0]].filter((c) => sets.every((set) => set.has(c)));
}

function record(checker, index, node, contextual) {
    if (
        !node.members.length ||
        node.members.some((m) => (!ts.isPropertySignature(m) && !(contextual && ts.isMethodSignature(m))) || !ts.isIdentifier(m.name))
    )
        return;
    const members = node.members.map((m) => m.name.text);
    const candidates = alternatives(index, members);
    if (!candidates.length) return;
    const type = ts.isInterfaceDeclaration(node) ? checker.getTypeAtLocation(node.name) : checker.getTypeFromTypeNode(node);
    if (index.byType.has(type)) return;
    return { node, type, members, candidates, refs: [], inputs: new Set(), sources: new Set(), requirements: new Set(), literal: false };
}

// Public instance declarations, construction signatures, option bags and
// type assertions aren't interchangeable. Only infer from actual typed
// parameter, field, result and local positions.
function shapes(checker, files, index, contextual) {
    const entries = new Map();
    for (const file of files) {
        for (const decl of file.statements) {
            if (!ts.isInterfaceDeclaration(decl) || decl.modifiers || decl.heritageClauses || decl.typeParameters) continue;
            if (/(Api|Constructor|Factory|Impl|Bindings|Helpers)$/.test(decl.name.text)) continue;
            const slot = record(checker, index, decl);
            if (slot) entries.set(slot.type, slot);
        }
        walk(file, (n) => {
            if (ts.isTypeLiteralNode(n)) {
                let owner = n.parent;
                while (ts.isUnionTypeNode(owner) || ts.isParenthesizedTypeNode(owner) || ts.isArrayTypeNode(owner)) owner = owner.parent;
                if (
                    !ts.isPropertySignature(owner) &&
                    !(contextual && ts.isPropertyDeclaration(owner)) &&
                    !ts.isParameter(owner) &&
                    !ts.isVariableDeclaration(owner) &&
                    !ts.isMethodSignature(owner) &&
                    !ts.isFunctionTypeNode(owner)
                )
                    return;
                for (let current = owner; current && !ts.isStatement(current); current = current.parent) {
                    if (ts.isAsExpression(current) || ts.isTypeAssertionExpression(current)) return;
                }
                const slot = record(checker, index, n, contextual);
                if (slot) entries.set(slot.type, slot);
            } else if (ts.isTypeReferenceNode(n) && !n.typeArguments) {
                const slot = entries.get(checker.getTypeFromTypeNode(n));
                if (slot) slot.refs.push(n);
            }
        });
    }
    return entries;
}

// A factory's contextual result can specify the argument types of methods on
// the object it creates. A structural parameter on the implementation loses
// that information, especially when several classes have the same methods.
function contextualMethods(checker, expression, index, entries, result, context) {
    if (!index.byType.has(result) || !context || context === result || context.isUnionOrIntersection()) return;
    for (const member of context.getProperties()) {
        const signatures = checker.getTypeOfPropertyOfType(context, member.name)?.getCallSignatures();
        if (signatures?.length !== 1 || signatures[0].typeParameters) continue;
        const methods = checker.getTypeOfPropertyOfType(result, member.name)?.getCallSignatures();
        if (methods?.length !== 1 || methods[0].typeParameters) continue;
        for (const [i, parameter] of methods[0].parameters.entries()) {
            const input = signatures[0].parameters[i];
            if (!input) continue;
            const type = checker.getTypeOfSymbolAtLocation(parameter, expression);
            const slot = entries.get(type.getNonNullableType());
            if (!slot) continue;
            const supplied = checker.getTypeOfSymbolAtLocation(input, expression);
            const candidate = index.byType.get(supplied.getNonNullableType());
            if (candidate && checker.isTypeAssignableTo(supplied, type)) {
                slot.sources.add(candidate);
                slot.traced = true;
            }
        }
    }
}

function link(checker, files, index, entries, contextual) {
    const actual = (t) => index.byType.get(t) ?? index.byType.get(t.target);
    function feed(targetType, expr) {
        if (!targetType || !expr) return;
        const targets = values(targetType);
        if (!targets.length || !targets.some((t) => entries.has(t) || actual(t))) return;
        if (ts.isConditionalExpression(expr)) {
            feed(targetType, expr.whenTrue);
            feed(targetType, expr.whenFalse);
            return;
        }
        const value = core(expr);
        const types = values(checker.getTypeAtLocation(value));
        for (const type of targets) {
            const slot = entries.get(type);
            const required = actual(type);
            if (!slot && !required) continue;
            if (slot && ts.isObjectLiteralExpression(value)) slot.literal = true;
            for (const from of types) {
                if (type === from) continue;
                const producer = actual(from);
                const source = entries.get(from);
                if (slot && producer) slot.sources.add(producer);
                if (source && slot) slot.inputs.add(source);
                if (source && required) source.requirements.add(required);
            }
        }
        if (ts.isObjectLiteralExpression(value)) {
            for (const field of value.properties) {
                if (!ts.isPropertyAssignment(field) && !ts.isShorthandPropertyAssignment(field)) continue;
                const expr = ts.isPropertyAssignment(field) ? field.initializer : field.name;
                for (const type of targets) feed(checker.getTypeOfPropertyOfType(type, field.name.text), expr);
            }
        }
    }
    function parameters(sig, args) {
        if (!sig || sig.declaration?.getSourceFile().isDeclarationFile) return;
        for (const [i, s] of sig.getParameters().entries()) {
            const p = s.valueDeclaration;
            if (args[i] && !p?.dotDotDotToken) feed(checker.getTypeOfSymbolAtLocation(s, p ?? args[i]), args[i]);
        }
    }
    // A call on an asserted 'this' may dispatch to a method supplied by a
    // derived class. Match the declared base, never unrelated methods sharing
    // a name. Keep the public signature and explicit-receiver body together.
    function dispatch(access, args) {
        const self = core(access.expression);
        if (self.kind !== K.ThisKeyword || self === access.expression) return;
        const owner = checker.getTypeAtLocation(self);
        const base = owner.getConstraint() ?? owner;
        if (!actual(base)) return;
        const name = access.name.text;
        for (const candidate of index.byMember.get(name) ?? []) {
            const parents = candidate.type.getBaseTypes() ?? [];
            if (
                !parents.some(
                    (t) =>
                        t === base ||
                        (t.aliasSymbol?.name === 'Omit' &&
                            t.aliasSymbol.declarations?.some((d) => d.getSourceFile().isDeclarationFile) &&
                            t.aliasTypeArguments?.[0] === base)
                )
            )
                continue;
            const signatures = checker.getTypeOfPropertyOfType(candidate.type, name)?.getCallSignatures();
            if (signatures?.length === 1) parameters(signatures[0], args);
        }
    }
    for (const file of files) {
        walk(file, (n) => {
            if (contextual && ts.isMethodDeclaration(n) && n.parameters[0]?.name.getText() === 'this') {
                for (const signature of relatedSignatures(n, checker)) {
                    if (signature === n) continue;
                    const args = inputs(n).map((p) => p.name);
                    parameters(checker.getSignatureFromDeclaration(signature), args);
                    parameters(
                        checker.getSignatureFromDeclaration(n),
                        inputs(signature).map((p) => p.name)
                    );
                }
            }
            if (ts.isVariableDeclaration(n) && n.type && n.initializer) feed(checker.getTypeFromTypeNode(n.type), n.initializer);
            if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken) {
                const left = core(n.left);
                if (ts.isPropertyAccessExpression(left) || ts.isIdentifier(left)) feed(checker.getTypeAtLocation(left), n.right);
            }
            if (!ts.isCallExpression(n) && !ts.isNewExpression(n)) return;
            if (!contextual && !n.arguments?.length) return;
            const sig = checker.getResolvedSignature(n);
            if (contextual) {
                const result = checker.getTypeAtLocation(n);
                if (actual(result)) contextualMethods(checker, n, index, entries, result, checker.getContextualType(n)?.getNonNullableType());
                // Successful inference can substitute the implementation for
                // T in the contextual type. Consult its original bound too.
                const params = sig?.declaration?.typeParameters;
                if (params?.length) {
                    const args = checker.getTypeArgumentsForResolvedSignature(sig);
                    for (const [i, param] of params.entries()) {
                        if (param.constraint && args?.[i])
                            contextualMethods(checker, n, index, entries, args[i], checker.getTypeFromTypeNode(param.constraint));
                    }
                }
            }
            if (!n.arguments?.length) return;
            parameters(sig, n.arguments);
            const callee = core(n.expression);
            if (ts.isPropertyAccessExpression(callee)) {
                if (contextual) dispatch(callee, n.arguments);
                // A union call has one synthetic signature. Each possible
                // implementation consumes the same argument at runtime.
                const owner = checker.getNonNullableType(checker.getTypeAtLocation(core(callee.expression)));
                if (owner.isUnion() || callee.expression !== core(callee.expression)) {
                    for (const type of values(owner)) {
                        const signatures = checker.getTypeOfPropertyOfType(type, callee.name.text)?.getCallSignatures();
                        if (signatures?.length === 1) parameters(signatures[0], n.arguments);
                    }
                }
            }
            if (callee !== n.expression) {
                const t = checker.getNonNullableType(checker.getTypeAtLocation(callee));
                const prior = ts.isNewExpression(n) ? t.getConstructSignatures() : t.getCallSignatures();
                if (prior.length === 1 && prior[0] !== sig) parameters(prior[0], n.arguments);
            }
        });
    }
    // Caller and callee are often both structural. A field assignment
    // or a chain of wrappers must preserve the actual producer identity.
    for (const item of entries.values()) item.outputs = new Set();
    for (const item of entries.values()) for (const source of item.inputs) source.outputs.add(item);
    const queue = new Set(entries.values());
    for (const item of queue) {
        queue.delete(item);
        for (const next of item.outputs) {
            for (const c of item.sources)
                if (!next.sources.has(c)) {
                    next.sources.add(c);
                    queue.add(next);
                }
            if (item.traced && !next.traced) {
                next.traced = true;
                queue.add(next);
            }
            if (item.literal && !next.literal) {
                next.literal = true;
                queue.add(next);
            }
        }
        for (const prev of item.inputs) {
            for (const c of item.requirements)
                if (!prev.requirements.has(c)) {
                    prev.requirements.add(c);
                    queue.add(prev);
                }
        }
    }
    // Solve a forwarding chain against the joint member set. This is
    // directional: the called routine may also accept unrelated producers.
    const pending = new Set(entries.values());
    for (const slot of pending) {
        pending.delete(slot);
        const possible = slot.candidates.filter((c) => [...slot.outputs].every((to) => to.candidates.includes(c)));
        if (possible.length && possible.length !== slot.candidates.length) {
            slot.candidates = possible;
            for (const producer of slot.inputs) pending.add(producer);
        }
    }
    for (const slot of entries.values()) {
        if (!slot.sources.size && slot.inputs.size && !slot.literal) {
            const possible = new Set([...slot.inputs].flatMap((s) => s.candidates));
            if (possible.size === 1 && slot.candidates.includes([...possible][0])) slot.candidates = [...possible];
        }
    }
}

function infer(slot, index, checker) {
    if (slot.literal) return;
    const { sources, requirements, members, candidates, node } = slot;
    if (sources.size) {
        // Multiple implementations can share an actual declared base.
        const possible = candidates.filter((c) => [...sources].every((s) => s === c || checker.isTypeAssignableTo(s.type, c.type)));
        if (possible.length === 1) return possible[0];
        if (sources.size === 1 && candidates.includes([...sources][0])) return [...sources][0];
        return;
    }
    if (requirements.size === 1 && candidates.includes([...requirements][0])) return [...requirements][0];
    if (requirements.size || !candidates.length) return;
    if (candidates.length > 1) {
        const compatible = candidates.filter((c) => checker.isTypeAssignableTo(c.type, slot.type));
        if (compatible.length === 1 && members.length >= 2 && node.members.every((m) => m.type && ts.isFunctionTypeNode(m.type)))
            return compatible[0];
        return;
    }
    const [c] = candidates;
    // A very small record with a common key is not a class. Require a
    // distinctive method contract or a group of jointly identifying fields.
    const methods = node.members.filter((m) => m.type && ts.isFunctionTypeNode(m.type));
    const specific = methods.some(
        (m) => index.byMember.get(m.name.text)?.size === 1 && (/^_[a-z]{3,}$/.test(m.name.text) || /[A-Z0-9]/.test(m.name.text))
    );
    if (members.length < 2 && !specific && !slot.inputs.size) return;
    if (!methods.length && (members.length < 4 || !members.some((k) => index.byMember.get(k).size === 1))) return;
    if (!methods.length && members.some((key) => !c.members.has(key))) return;
    if (methods.some((m) => !checker.getTypeOfPropertyOfType(c.type, m.name.text)?.getNonNullableType().getCallSignatures().length)) return;
    return c;
}

export function resolveShapes(checker, files, index, contextual = false) {
    const entries = shapes(checker, files, index, contextual);
    for (const [type, producers] of origins(checker, files, index)) {
        const slot = entries.get(type);
        if (slot) {
            slot.traced = true;
            for (const candidate of producers) slot.sources.add(candidate);
        }
    }
    link(checker, files, index, entries, contextual);
    const result = [];
    for (const slot of entries.values()) {
        if (ts.isInterfaceDeclaration(slot.node) && !slot.refs.length) continue;
        const candidate = infer(slot, index, checker);
        if (candidate) result.push({ ...slot, candidate });
    }
    return result;
}
