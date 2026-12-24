import { dirname, relative } from 'node:path';
import { ts, K, walk } from './compiler.mjs';
import { identities } from './identities.mjs';
import { compatibleOrigins } from './member-owners.mjs';

function imported(checker, expr, decl, files) {
    const root = ts.isPropertyAccessExpression(expr) ? expr.expression : expr;
    if (!ts.isIdentifier(root) || expr.questionDotToken || /\/[*/]/.test(expr.getText())) return;
    const symbol = checker.getSymbolAtLocation(root);
    if (!(symbol?.flags & ts.SymbolFlags.Alias) || !files.has(checker.getAliasedSymbol(symbol).valueDeclaration?.getSourceFile())) return;
    if (checker.resolveName(root.text, decl, ts.SymbolFlags.Value | ts.SymbolFlags.Alias, false) !== symbol) return;
    const value = checker.getSymbolAtLocation(expr)?.valueDeclaration;
    if (!value || !files.has(value.getSourceFile())) return;
    if (ts.isMethodDeclaration(value) || ts.isPropertyDeclaration(value)) {
        if (!(ts.getCombinedModifierFlags(value) & ts.ModifierFlags.Static)) return;
    } else if (!ts.isFunctionDeclaration(value) && !(ts.isVariableDeclaration(value) && value.parent.flags & ts.NodeFlags.Const)) return;
    const type = checker.getTypeAtLocation(expr);
    if (!(type.flags & ts.TypeFlags.Object) || type.getCallSignatures().length > 1) return;
    return type;
}

// Recover a parameter forwarded unchanged into a callback. The caller and
// delegate must already refer to the same named type in their own scopes.
function forwarded(checker, method, param, args) {
    const incoming = new Set(args.map((a) => checker.getTypeAtLocation(a)));
    if (incoming.size !== 1) return;
    const [type] = incoming;
    const symbol = type.aliasSymbol ?? type.getSymbol();
    if (!symbol || !ts.isIdentifierText(symbol.name, ts.ScriptTarget.Latest)) return;
    const local = checker.resolveName(symbol.name, method, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false);
    if (!local || (local.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(local) : local) !== symbol) return;
    const shape = param.type;
    if (!shape.members.length || !shape.members.every((m) => m.name && type.getProperty(m.name.text))) return;
    const forwardedInputs = new Set();
    walk(method.body, (node) => {
        if (!ts.isCallExpression(node)) return;
        const callee = ts.skipOuterExpressions(node.expression);
        if (!ts.isIdentifier(callee)) return;
        const callback = checker.getSymbolAtLocation(callee)?.valueDeclaration;
        if (!method.parameters.includes(callback) || !callback.type || !ts.isFunctionTypeNode(callback.type)) return;
        for (const [i, arg] of node.arguments.entries()) {
            if (!ts.isIdentifier(arg) || checker.getSymbolAtLocation(arg)?.valueDeclaration !== param) continue;
            const other = callback.type.parameters[i]?.type;
            if (!other || !ts.isTypeLiteralNode(other)) continue;
            const from = checker.getTypeFromTypeNode(shape),
                to = checker.getTypeFromTypeNode(other);
            if (checker.isTypeAssignableTo(from, to) && checker.isTypeAssignableTo(to, from)) forwardedInputs.add(other);
        }
    });
    if (forwardedInputs.size) {
        const edits = [shape, ...forwardedInputs].map((node) => [node.getStart(), node.end, symbol.name]);
        return { file: method.getSourceFile(), edits };
    }
}

// Different callbacks often describe disjoint methods on the same value.
// Require a single public implementation satisfying all the signatures.
function combined(checker, index, shape, others) {
    const parts = [shape, ...others];
    if (!others.length || !parts.every((p) => p.members.length && p.members.every((m) => m.name && ts.isIdentifier(m.name)))) return;
    const names = new Set(parts.flatMap((p) => p.members.map((m) => m.name.text)));
    if (names.size <= shape.members.length) return;
    const [owner, extra] = [...(index.byMember.get(shape.members[0].name.text) ?? [])].filter(
        (c) =>
            c.kind === 'instance' &&
            [...names].every((k) => c.members.has(k)) &&
            [...names].some((k) => c.type.getProperty(k)?.declarations?.some((d) => d.parent === c.type.getSymbol()?.declarations?.[0])) &&
            parts.every((p) => compatibleOrigins(p, c) && checker.isTypeAssignableTo(c.type, checker.getTypeFromTypeNode(p)))
    );
    if (!owner || extra) return;
    const file = shape.getSourceFile();
    const existing = checker.resolveName(owner.name, shape, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false);
    let dependency;
    if (existing) {
        const symbol = existing.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(existing) : existing;
        if (checker.getDeclaredTypeOfSymbol(symbol) !== owner.type) return;
    } else {
        let path = relative(dirname(file.fileName), owner.file.fileName).replaceAll('\\', '/').replace(/\.ts$/, '');
        if (!path.startsWith('.')) path = './' + path;
        dependency = { name: owner.name, path };
    }
    return { file, dependency, edits: [[shape.getStart(), shape.end, owner.name]] };
}

export function boundValues(program, files) {
    const checker = program.getTypeChecker();
    const local = new Set(files);
    const changes = [];
    const covered = new Set();
    let index;
    for (const file of files) {
        const slots = new Map();
        for (const statement of file.statements) {
            if (!ts.isVariableStatement(statement) || statement.modifiers) continue;
            for (const decl of statement.declarationList.declarations) {
                if (
                    !ts.isIdentifier(decl.name) ||
                    !decl.type ||
                    decl.initializer ||
                    !(decl.type.kind === K.UnknownKeyword || ts.isTypeLiteralNode(decl.type))
                )
                    continue;
                slots.set(decl.name.text, { decl, calls: [], writes: [] });
            }
        }
        if (!slots.size) continue;
        walk(file, (n) => {
            if (!ts.isIdentifier(n)) return;
            const slot = slots.get(n.text);
            if (!slot || checker.getSymbolAtLocation(n)?.valueDeclaration !== slot.decl) return;
            let outer = n;
            while (ts.isParenthesizedExpression(outer.parent) || ts.isAsExpression(outer.parent) || ts.isNonNullExpression(outer.parent))
                outer = outer.parent;
            const parent = outer.parent;
            if (ts.isAssignmentTarget(outer)) {
                if (ts.isBinaryExpression(parent) && parent.operatorToken.kind === K.EqualsToken && parent.left === n)
                    slot.writes.push(parent.right);
                else slots.delete(n.text);
            } else if (ts.isCallExpression(parent) && parent.expression === outer && ts.isAsExpression(ts.skipParentheses(outer)))
                slot.calls.push(parent);
        });
        for (const { decl, calls, writes } of slots.values()) {
            if (!writes.length || writes.some((w) => w.getText() !== writes[0].getText() || !imported(checker, w, decl, local))) continue;
            const type = checker.getTypeAtLocation(writes[0]);
            if (!checker.isTypeAssignableTo(type, checker.getTypeFromTypeNode(decl.type))) continue;
            const edits = [[decl.type.getStart(), decl.type.end, 'typeof ' + writes[0].getText()]];
            const signature = type.getCallSignatures()[0];
            const method = signature?.declaration;
            // Missing fields cannot be inferred by changing the delegate.
            // Leave incompatible partial views at their original boundary.
            if (
                method &&
                calls.some((call) =>
                    method.parameters.some(
                        (p, i) =>
                            p.type &&
                            ts.isTypeLiteralNode(p.type) &&
                            call.arguments[i] &&
                            p.type.members.some((m) => !m.name || !checker.getTypeAtLocation(call.arguments[i]).getProperty(m.name.text))
                    )
                )
            )
                continue;
            changes.push({ file, edits, proven: true });
            if (
                !calls.length ||
                !method?.body ||
                signature.thisParameter ||
                signature.typeParameters?.length ||
                !local.has(method.getSourceFile())
            )
                continue;
            if (
                calls.some(
                    (c) =>
                        c.questionDotToken ||
                        c.typeArguments ||
                        c.arguments.length !== method.parameters.length ||
                        c.arguments.some(ts.isSpreadElement) ||
                        (!ts.isExpressionStatement(c.parent) &&
                            !checker.isTypeAssignableTo(signature.getReturnType(), checker.getTypeAtLocation(c)))
                )
            )
                continue;
            if (!covered.has(method)) {
                covered.add(method);
                for (const [i, param] of method.parameters.entries()) {
                    if (!param.type || param.dotDotDotToken) continue;
                    const args = calls.map((c) => c.arguments[i]);
                    if (ts.isTypeLiteralNode(param.type)) {
                        const change = forwarded(checker, method, param, args);
                        if (change) changes.push(change);
                    } else if (ts.isFunctionTypeNode(param.type)) {
                        const signatures = args.map((a) => checker.getTypeAtLocation(a).getCallSignatures());
                        if (signatures.some((s) => s.length !== 1 || !s[0].declaration)) continue;
                        for (const [j, input] of param.type.parameters.entries()) {
                            if (!input.type || !ts.isTypeLiteralNode(input.type)) continue;
                            const others = [
                                ...new Set(
                                    signatures.map((s) => s[0].declaration.parameters[j]?.type).filter((t) => t && ts.isTypeLiteralNode(t))
                                )
                            ];
                            if (!others.length) continue;
                            const change = combined(checker, (index ??= identities(checker, files)), input.type, others);
                            if (change) changes.push(change);
                        }
                    }
                }
            }
            for (const call of calls) changes.push({ file, edits: [[call.expression.getStart(), call.expression.end, decl.name.text]] });
        }
    }
    return changes;
}
