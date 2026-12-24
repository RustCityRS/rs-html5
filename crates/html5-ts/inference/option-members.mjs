import { ts, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { compatibleOrigins, origin } from './member-owners.mjs';

// Follow a value packed into an options object across forwarding functions.
// Include the synthetic call signature and the actual declaration, since a
// constructor assertion can otherwise hide the typed argument from the latter.
export function optionMembers(program, files, replacement) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files, true);
    const slots = new Map();
    const calls = [];
    for (const file of files)
        walk(file, (n) => {
            if (ts.isCallExpression(n) || ts.isNewExpression(n)) {
                if (n.arguments?.length) calls.push(n);
                return;
            }
            if (
                !ts.isTypeLiteralNode(n) ||
                !n.members.length ||
                !n.members.every((m) => ts.isPropertySignature(m) && ts.isIdentifier(m.name) && m.type && ts.isFunctionTypeNode(m.type))
            )
                return;
            const type = checker.getTypeFromTypeNode(n);
            slots.set(type, { node: n, owners: new Set(), out: new Set() });
        });
    if (!slots.size) return [];
    const connect = (from, to) => {
        const target = slots.get(to?.getNonNullableType());
        if (!from || !target) return;
        const input = from.getNonNullableType();
        const source = slots.get(input);
        if (source) source.out.add(target);
        else if (index.byType.has(input)) target.owners.add(index.byType.get(input));
        else if (input.isUnion() || input.symbol?.declarations?.some(ts.isObjectLiteralExpression)) target.owners.add(undefined);
    };
    function argument(arg, param) {
        const actual = ts.skipOuterExpressions(arg);
        const receiver = param.getNonNullableType();
        if (!(receiver.flags & ts.TypeFlags.Object)) return;
        const from = checker.getTypeAtLocation(actual).getNonNullableType();
        if (slots.has(receiver)) connect(from, receiver);
        if (!receiver.symbol?.declarations?.some(ts.isTypeLiteralNode)) return;
        if (ts.isObjectLiteralExpression(actual)) {
            for (const field of actual.properties) {
                if (!ts.isPropertyAssignment(field) && !ts.isShorthandPropertyAssignment(field)) continue;
                const to = checker.getTypeOfPropertyOfType(receiver, field.name.text);
                if (!to || !slots.has(to.getNonNullableType())) continue;
                const value = ts.isPropertyAssignment(field) ? field.initializer : field.name;
                connect(checker.getTypeAtLocation(ts.skipOuterExpressions(value)), to);
            }
        } else if (ts.isIdentifier(actual) || ts.isPropertyAccessExpression(actual)) {
            for (const property of receiver.getProperties()) {
                const to = checker.getTypeOfPropertyOfType(receiver, property.name);
                if (to && slots.has(to.getNonNullableType())) connect(checker.getTypeOfPropertyOfType(from, property.name), to);
            }
        }
    }
    // Some methods are installed after class creation. Join each body
    // with its public signature by receiver and original member identity.
    function installed(call) {
        if (
            !ts.isCallExpression(call) ||
            !ts.isPropertyAccessExpression(call.expression) ||
            call.expression.name.text !== 'assign' ||
            !ts.isIdentifier(call.expression.expression) ||
            call.expression.expression.text !== 'Object' ||
            !checker
                .getSymbolAtLocation(call.expression.name)
                ?.declarations?.some((d) => program.isSourceFileDefaultLibrary(d.getSourceFile()))
        )
            return;
        const [target, ...bodies] = call.arguments;
        const owner = index.byType.get(checker.getTypeAtLocation(target));
        if (!owner) return;
        for (const body of bodies) {
            if (!ts.isObjectLiteralExpression(body)) continue;
            for (const fn of body.properties) {
                if (!ts.isMethodDeclaration(fn) || !ts.isIdentifier(fn.name)) continue;
                const decl = owner.type.getProperty(fn.name.text)?.valueDeclaration;
                if (!decl?.type || !ts.isFunctionTypeNode(decl.type)) continue;
                const path = origin(decl);
                if (!path || path.length < 3 || path.join('.') !== origin(fn)?.join('.')) continue;
                if (fn.parameters.length !== decl.type.parameters.length) continue;
                for (const [i, p] of fn.parameters.entries()) {
                    const other = decl.type.parameters[i];
                    if (!p.type || !other.type) continue;
                    const a = checker.getTypeFromTypeNode(p.type),
                        b = checker.getTypeFromTypeNode(other.type);
                    connect(a, b);
                    connect(b, a);
                }
            }
        }
    }
    for (const call of calls) {
        installed(call);
        const signatures = new Set([checker.getResolvedSignature(call)]);
        const callee = ts.skipOuterExpressions(call.expression);
        if (callee !== call.expression) {
            const type = checker.getTypeAtLocation(callee);
            const real = ts.isNewExpression(call) ? type.getConstructSignatures() : type.getCallSignatures();
            if (real.length === 1) signatures.add(real[0]);
        }
        for (const sig of signatures) {
            if (!sig?.declaration || sig.declaration.getSourceFile().isDeclarationFile || sig.typeParameters) continue;
            for (const [i, param] of sig.parameters.entries()) {
                const arg = call.arguments[i];
                if (!arg || ts.isSpreadElement(arg) || param.valueDeclaration?.dotDotDotToken) break;
                argument(arg, checker.getTypeOfSymbolAtLocation(param, call));
            }
        }
    }
    const pending = new Set(slots.values());
    for (const slot of pending) {
        pending.delete(slot);
        for (const next of slot.out)
            for (const value of slot.owners)
                if (!next.owners.has(value)) {
                    next.owners.add(value);
                    pending.add(next);
                }
    }
    const changes = [];
    const end = new Map();
    for (const [type, { node, owners }] of slots) {
        if (node.pos < (end.get(node.getSourceFile()) ?? 0)) continue;
        const [candidate] = owners;
        if (owners.size !== 1 || !candidate || candidate.kind === 'factory' || !compatibleOrigins(node, candidate)) continue;
        if (!node.members.every((m) => candidate.members.has(m.name.text)) || !checker.isTypeAssignableTo(candidate.type, type)) continue;
        const edit = replacement({ node, candidate }, checker);
        if (edit) {
            changes.push(edit);
            end.set(edit.file, node.end);
        }
    }
    return changes;
}

// Replace the indirect type of a factory call only when the checker resolves
// it to the exact public instance. Ignore lookalike user-defined helpers.
function utility(checker, node, name) {
    return (
        ts.isTypeReferenceNode(node) &&
        node.typeName.text === name &&
        node.typeArguments?.length === 1 &&
        checker.getSymbolAtLocation(node.typeName)?.declarations?.every((d) => d.getSourceFile().isDeclarationFile)
    );
}

export function resultReferences(program, files, replacement) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files, true);
    const changes = [];
    for (const file of files) {
        if (!file.text.includes('ReturnType')) continue;
        let end = 0;
        walk(file, (node) => {
            if (node.pos < end || !utility(checker, node, 'ReturnType')) return;
            const type = checker.getTypeFromTypeNode(node);
            const candidate = index.byType.get(type);
            if (candidate?.type === type && candidate.kind !== 'factory') {
                const group = replacement({ node, candidate }, checker);
                if (group) {
                    changes.push(group);
                    end = node.end;
                    return;
                }
            }
            const arg = node.typeArguments[0];
            const source = utility(checker, arg, 'NonNullable') ? arg.typeArguments[0] : arg;
            const parts = ts.isIntersectionTypeNode(source) ? source.types : [source];
            const [original, other] = parts.filter(ts.isTypeQueryNode);
            if (!original || other || arg === original || original.typeArguments) return;
            const value = checker.getTypeFromTypeNode(original);
            if (value !== value.getNonNullableType() || value.isUnionOrIntersection()) return;
            const [sig, overload] = value.getCallSignatures();
            if (!sig || overload || sig.typeParameters || sig.getReturnType() !== type) return;
            changes.push({ file, edits: [[arg.getStart(), arg.end, original.getText()]] });
            end = node.end;
        });
    }
    return changes;
}
