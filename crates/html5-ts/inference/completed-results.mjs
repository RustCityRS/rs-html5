import { ts, K, walk, parameters } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const property = (n) => ts.isPropertyAccessExpression(n) && n.expression.kind === K.ThisKeyword;
const same = (a, b) => a.getText() === b.getText();
function returnExpr(fn) {
    if (fn.body?.statements.length !== 1) return;
    const stmt = fn.body.statements[0];
    if (ts.isReturnStatement(stmt)) return stmt.expression;
}

// Trace a value produced on a worker object and sent back through a relay
// to a method of that same object. Match both the status and value slots.
function routes(files, checker) {
    const forwards = new Map(),
        messages = [],
        results = new Map();
    for (const file of files)
        walk(file, (n) => {
            if (ts.isMethodDeclaration(n) && n.body && ts.isIdentifier(n.name)) {
                const params = parameters(n);
                if (params.length !== 3) return;
                for (const stmt of n.body.statements) {
                    if (!ts.isExpressionStatement(stmt) || !ts.isCallExpression(stmt.expression)) continue;
                    const call = stmt.expression;
                    if (!ts.isPropertyAccessExpression(call.expression) || call.arguments.length !== 2) continue;
                    if (
                        ![call.expression.expression, ...call.arguments].every(
                            (arg, i) => ts.isIdentifier(arg) && checker.getSymbolAtLocation(arg)?.valueDeclaration === params[i]
                        )
                    )
                        continue;
                    const prev = forwards.get(n.name.text);
                    const method = call.expression.name.text;
                    forwards.set(n.name.text, prev === undefined || prev === method ? method : null);
                }
            }
            if (!ts.isCallExpression(n) || n.arguments.length !== 3) return;
            const target = raw(n.expression);
            const [owner, status, value] = n.arguments;
            if (!ts.isPropertyAccessExpression(target) || !ts.isIdentifier(value) || !ts.isPropertyAccessExpression(status)) return;
            const d = checker.getSymbolAtLocation(value)?.valueDeclaration;
            if (
                !d ||
                !ts.isVariableDeclaration(d) ||
                !d.initializer ||
                !ts.isCallExpression(d.initializer) ||
                !(d.parent.flags & ts.NodeFlags.Const)
            )
                return;
            const read = d.initializer.expression;
            if (!ts.isPropertyAccessExpression(read) || !same(raw(read.expression), raw(owner))) return;
            messages.push({ relay: target.name.text, decoder: read.name.text, status: checker.getSymbolAtLocation(status.name) });
        });
    for (const { relay, decoder, status } of messages) {
        const setter = forwards.get(relay);
        if (!setter || !status) continue;
        const prev = results.get(setter);
        results.set(setter, prev === undefined || (prev?.decoder === decoder && prev.status === status) ? { decoder, status } : null);
    }
    return results;
}

// A base getter reads the completion field. The actual result type comes
// from the decoder implemented by each subclass, never from a consumer cast.
function completion(file, impl, setter, route, checker) {
    const self = setter.parameters[0];
    if (!self?.type || self.name.getText() !== 'this' || !ts.isTypeReferenceNode(self.type)) return;
    const api = checker.getTypeFromTypeNode(self.type).getSymbol()?.declarations?.find(ts.isInterfaceDeclaration);
    if (!api || api.typeParameters || api.getSourceFile() !== file) return;
    const fields = new Map();
    walk(setter.body, (n) => {
        if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || !property(n.left) || !ts.isIdentifier(n.right)) return;
        fields.set(checker.getSymbolAtLocation(n.right)?.valueDeclaration, n.left.name.text);
    });
    const [code, result] = parameters(setter);
    if (!fields.has(code) || !fields.has(result)) return;
    let getter, success;
    for (const fn of impl.members) {
        if (!ts.isMethodDeclaration(fn) || parameters(fn).length) continue;
        const e = returnExpr(fn);
        if (!e) continue;
        if (property(e) && e.name.text === fields.get(result)) getter = fn.name.text;
        if (
            ts.isBinaryExpression(e) &&
            e.operatorToken.kind === K.EqualsEqualsEqualsToken &&
            property(e.left) &&
            e.left.name.text === fields.get(code) &&
            ts.isPropertyAccessExpression(e.right) &&
            checker.getSymbolAtLocation(e.right.name) === route.status
        )
            success = fn.name.text;
    }
    if (!getter || !success) return;
    const output = api.members.find((m) => m.name?.text === getter);
    const stored = api.members.find((m) => m.name?.text === fields.get(result));
    if (
        output?.type?.kind !== K.UnknownKeyword ||
        stored?.type?.kind !== K.UnknownKeyword ||
        !api.members.some((m) => m.name?.text === route.decoder)
    )
        return;
    const guard = api.members.find((m) => m.name?.text === success);
    if (guard?.type?.kind !== K.BooleanKeyword) return;
    const signatures = [];
    for (const stmt of file.statements) {
        if (!ts.isVariableStatement(stmt)) continue;
        for (const d of stmt.declarationList.declarations) {
            if (
                d.name.getText() !== api.name.text ||
                !d.initializer ||
                !ts.isAsExpression(d.initializer) ||
                !ts.isTypeLiteralNode(d.initializer.type)
            )
                continue;
            for (const member of d.initializer.type.members) {
                if (ts.isConstructSignatureDeclaration(member) && !member.typeParameters && member.type?.getText() === api.name.text)
                    signatures.push(member);
            }
        }
    }
    if (signatures.length !== 1) return;
    return { api, output, stored, guard, signature: signatures[0], decoder: route.decoder };
}

export function completedResults(program, files) {
    const checker = program.getTypeChecker(),
        edges = routes(files, checker);
    const targets = new Map();
    for (const file of files)
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls)) continue;
            for (const fn of cls.members) {
                if (!ts.isMethodDeclaration(fn) || !fn.body) continue;
                const route = edges.get(fn.name.text);
                if (!route) continue;
                const link = completion(file, cls, fn, route, checker);
                if (link) targets.set(link.api, link);
            }
        }
    if (!targets.size) return [];
    const groups = [],
        used = new Set(),
        specialized = new Map();
    for (const file of files)
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || !cls.heritageClauses) continue;
            const base = cls.heritageClauses[0].types[0].expression;
            const ref = checker.getSymbolAtLocation(base)?.valueDeclaration?.type;
            if (
                !ref ||
                ref.getSourceFile() !== file ||
                !ts.isConstructorTypeNode(ref) ||
                !ts.isTypeReferenceNode(ref.type) ||
                ref.type.typeName.getText() !== 'Omit'
            )
                continue;
            const type = ref.type.typeArguments?.[0];
            if (!type || !ts.isTypeReferenceNode(type) || type.typeArguments) continue;
            const api = checker.getTypeFromTypeNode(type).getSymbol()?.declarations?.find(ts.isInterfaceDeclaration);
            const link = targets.get(api);
            if (!link) continue;
            const fn = cls.members.find((m) => m.name?.text === link.decoder && ts.isMethodDeclaration(m) && m.body);
            if (!fn?.type || !ts.isTypeReferenceNode(fn.type) || fn.type.typeArguments) continue;
            if (!used.has(api)) {
                used.add(api);
                const edits = [[api.name.end, api.name.end, '<TResult = unknown>']];
                // The result is absent until the worker completes successfully.
                for (const member of [link.output, link.stored])
                    edits.push([member.type.getStart(), member.type.end, 'TResult | undefined']);
                const { signature } = link;
                edits.push(
                    [signature.getStart(), signature.getStart() + 3, 'new <TResult = unknown>'],
                    [signature.type.end, signature.type.end, '<TResult>']
                );
                groups.push({ file: api.getSourceFile(), edits });
            }
            groups.push({ file, edits: [[type.end, type.end, '<' + fn.type.getText() + '>']] });
            specialized.set(cls, link);
        }
    // Across two different method calls TS cannot carry the success check
    // to a result read. Require the very next statement and same receiver.
    if (specialized.size)
        for (const file of files)
            walk(file, (n) => {
                if (
                    !ts.isCallExpression(n) ||
                    n.arguments.length ||
                    !ts.isPropertyAccessExpression(n.expression) ||
                    !ts.isIdentifier(n.expression.expression) ||
                    !ts.isBinaryExpression(n.parent) ||
                    n.parent.right !== n ||
                    n.parent.operatorToken.kind !== K.EqualsToken ||
                    !ts.isIdentifier(n.parent.left)
                )
                    return;
                const receiver = n.expression.expression;
                const link = specialized.get(checker.getTypeAtLocation(receiver).getSymbol()?.valueDeclaration);
                if (!link || n.expression.name.text !== link.output.name.text) return;
                const stmt = n.parent.parent;
                if (!ts.isExpressionStatement(stmt) || !ts.isBlock(stmt.parent)) return;
                const prev = stmt.parent.statements[stmt.parent.statements.indexOf(stmt) - 1];
                if (
                    !prev ||
                    !ts.isIfStatement(prev) ||
                    prev.elseStatement ||
                    !ts.isPrefixUnaryExpression(prev.expression) ||
                    prev.expression.operator !== K.ExclamationToken
                )
                    return;
                const test = prev.expression.operand;
                if (
                    !ts.isCallExpression(test) ||
                    !ts.isPropertyAccessExpression(test.expression) ||
                    test.expression.name.text !== link.guard.name.text ||
                    !ts.isIdentifier(test.expression.expression) ||
                    checker.getSymbolAtLocation(test.expression.expression) !== checker.getSymbolAtLocation(receiver)
                )
                    return;
                const branch = prev.thenStatement;
                if (!ts.isBlock(branch) || !terminates(branch)) return;
                groups.push({ file, edits: [[n.end, n.end, '!']] });
            });
    return groups;
}

function terminates(stmt) {
    if (ts.isBlock(stmt)) return !!stmt.statements.length && terminates(stmt.statements.at(-1));
    if (ts.isIfStatement(stmt)) return !!stmt.elseStatement && terminates(stmt.thenStatement) && terminates(stmt.elseStatement);
    return ts.isReturnStatement(stmt) || ts.isThrowStatement(stmt);
}
