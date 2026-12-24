import { ts, walk, parameters, K } from './compiler.mjs';
import { identities } from './identities.mjs';

// A structural caller may stand for more than one implementation. Match
// its complete receiver shape before following the argument into a method.
function matches(checker, call, target, method) {
    const resolved = checker.getSymbolAtLocation(target.name)?.valueDeclaration;
    if (resolved === method) return true;
    if (!resolved || !ts.isPropertySignature(resolved) || !ts.isTypeLiteralNode(resolved.parent)) return false;
    const receiver = checker.getTypeAtLocation(target.expression);
    const actual = checker.getTypeAtLocation(method.parent);
    const members = receiver.getProperties();
    return members.length >= 2 && members.every((m) => actual.getProperty(m.name)) && call.arguments.length <= parameters(method).length;
}

export function dispatchedInputs(program, files, replacement) {
    const checker = program.getTypeChecker();
    const index = identities(checker, files);
    const methods = new Map(),
        parametersByDecl = new Map();
    for (const file of files)
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls)) continue;
            for (const fn of cls.members) {
                if (
                    !ts.isMethodDeclaration(fn) ||
                    !fn.body ||
                    !ts.isIdentifier(fn.name) ||
                    fn.typeParameters ||
                    ts.getCombinedModifierFlags(fn) & ts.ModifierFlags.Static
                )
                    continue;
                for (const [position, param] of parameters(fn).entries()) {
                    const node = param.type;
                    if (
                        !node ||
                        !ts.isTypeLiteralNode(node) ||
                        node.members.length < 2 ||
                        !node.members.every((m) => ts.isPropertySignature(m) && m.type && ts.isFunctionTypeNode(m.type))
                    )
                        continue;
                    const slot = { fn, position, node, sources: new Set(), outputs: new Set() };
                    if (!methods.has(fn.name.text)) methods.set(fn.name.text, []);
                    methods.get(fn.name.text).push(slot);
                    parametersByDecl.set(param, slot);
                }
            }
        }
    for (const file of files)
        walk(file, (node) => {
            if (!ts.isCallExpression(node)) return;
            const target = ts.skipOuterExpressions(node.expression);
            if (!ts.isPropertyAccessExpression(target)) return;
            const slots = methods.get(target.name.text);
            if (!slots) return;
            for (const slot of slots) {
                if (!matches(checker, node, target, slot.fn)) continue;
                if (checker.getSymbolAtLocation(target.name)?.valueDeclaration !== slot.fn) slot.dispatched = true;
                const arg = node.arguments[slot.position];
                if (!arg) continue;
                const value = ts.skipOuterExpressions(arg);
                const from = parametersByDecl.get(checker.getSymbolAtLocation(value)?.valueDeclaration);
                if (from) from.outputs.add(slot);
                else slot.sources.add(index.byType.get(checker.getTypeAtLocation(value)));
            }
        });
    // The same writer may be invoked both directly and through a local
    // helper. A forwarding call contributes all of its observed inputs.
    const queue = new Set(parametersByDecl.values());
    for (const slot of queue) {
        queue.delete(slot);
        for (const out of slot.outputs)
            for (const source of slot.sources) {
                if (out.sources.has(source) && (!slot.dispatched || out.dispatched)) continue;
                if (slot.dispatched) out.dispatched = true;
                out.sources.add(source);
                queue.add(out);
            }
    }
    const groups = [];
    for (const { node, sources, dispatched } of parametersByDecl.values()) {
        if (!dispatched || !sources.size || sources.has(undefined)) continue;
        const expected = checker.getTypeFromTypeNode(node);
        if (![...sources].every((s) => s.kind === 'instance' && checker.isTypeAssignableTo(s.type, expected))) continue;
        const changes = [...sources]
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((candidate) => replacement({ node, candidate }, checker));
        if (changes.some((c) => !c)) continue;
        const text = changes.map((c) => c.edits[0][2]).join(' | ');
        groups.push({
            file: node.getSourceFile(),
            edits: [[node.getStart(), node.end, text]],
            dependencies: changes.map((c) => c.dependency).filter(Boolean)
        });
    }
    return groups;
}

// The result of a void call can pollute an input parameter's inferred
// type. Only discard the reassignment if this is its final and sole use.
export function discardedResults(program, files) {
    const checker = program.getTypeChecker();
    const groups = [];
    for (const file of files) {
        if (!file.text.includes('void')) continue;
        walk(file, (node) => {
            if (
                !ts.isParameter(node) ||
                node.type?.kind !== K.VoidKeyword ||
                !ts.isIdentifier(node.name) ||
                node.initializer ||
                node.questionToken
            )
                return;
            const body = node.parent.body;
            if (!body || !ts.isBlock(body)) return;
            const symbol = checker.getSymbolAtLocation(node.name);
            if (!symbol) return;
            const matches = (n) =>
                ts.isIdentifier(n) &&
                (ts.isShorthandPropertyAssignment(n.parent)
                    ? checker.getShorthandAssignmentValueSymbol(n.parent)
                    : checker.getSymbolAtLocation(n)) === symbol;
            for (const stmt of body.statements) {
                if (!ts.isExpressionStatement(stmt) || !ts.isBinaryExpression(stmt.expression)) continue;
                const { left, right, operatorToken } = stmt.expression;
                if (operatorToken.kind !== K.EqualsToken || !matches(left) || !ts.isCallExpression(right)) continue;
                const cast = ts.skipParentheses(right.expression);
                if (!ts.isAsExpression(cast) || right.questionDotToken) continue;
                const callee = ts.skipOuterExpressions(cast.expression);
                if (!ts.isPropertyAccessExpression(callee)) continue;
                const [signature, extra] = checker.getTypeAtLocation(callee).getCallSignatures();
                if (!signature || extra || signature.typeParameters || !(signature.getReturnType().flags & ts.TypeFlags.Void)) continue;
                const position = right.arguments.findIndex(matches);
                const input = signature.parameters[position];
                if (!input || right.arguments.length < signature.minArgumentCount || right.arguments.length > signature.parameters.length)
                    continue;
                const type = checker.getTypeOfSymbolAtLocation(input, right);
                if (!(type.flags & (ts.TypeFlags.Number | ts.TypeFlags.String | ts.TypeFlags.Boolean))) continue;
                let conflict = false;
                walk(body, (n) => {
                    if (!matches(n) || n === left || n === right.arguments[position]) return;
                    if (
                        n.getStart() >= right.expression.getStart() &&
                        n.end <= right.expression.end &&
                        ts.findAncestor(n, ts.isTypeQueryNode)
                    )
                        return;
                    conflict = true;
                });
                if (
                    conflict ||
                    right.arguments.some(
                        (arg, i) =>
                            i !== position &&
                            !checker.isTypeAssignableTo(
                                checker.getTypeAtLocation(arg),
                                checker.getTypeOfSymbolAtLocation(signature.parameters[i], right)
                            )
                    )
                )
                    continue;
                groups.push({
                    file,
                    edits: [
                        [node.type.getStart(), node.type.end, checker.typeToString(type)],
                        [left.getStart(), right.expression.end, callee.getText()]
                    ]
                });
            }
        });
    }
    return groups;
}
