import { K, ts, walk, parameters } from './compiler.mjs';
import { identities } from './identities.mjs';

function binding(node, checker) {
    const symbol = checker.getSymbolAtLocation(node);
    return symbol?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
}

// A borrowed getter is only as precise as the argument stored by the
// delegated initializer. Do not specialize mutable fields or infer the
// absence of null from unguarded getter calls.
function initializers(file, checker, writes) {
    const initial = new Map();
    const getters = [];
    walk(file, (n) => {
        if (ts.isVariableDeclaration(n) && n.initializer && ts.isIdentifier(n.name)) {
            const fn = ts.skipOuterExpressions(n.initializer);
            if (ts.isFunctionExpression(fn) && fn.parameters[0]?.name.getText() === 'this') initial.set(binding(n.name, checker), fn);
        }
        if (
            ts.isMethodDeclaration(n) &&
            n.parameters.length === 1 &&
            n.parameters[0].name.getText() === 'this' &&
            n.body?.statements.length === 1
        ) {
            const statement = n.body.statements[0];
            if (
                !ts.isReturnStatement(statement) ||
                !statement.expression ||
                !ts.isPropertyAccessExpression(statement.expression) ||
                statement.expression.expression.kind !== K.ThisKeyword
            )
                return;
            const field = checker.getSymbolAtLocation(statement.expression.name);
            const type = checker.getTypeAtLocation(statement.expression.expression).symbol;
            if (field && type) getters.push({ field, type, method: n.name.text });
        }
    });
    const result = new Map();
    for (const { field, type, method } of getters) {
        const fn = initial.get(type);
        const stores = writes.get(field.valueDeclaration);
        if (!fn || !stores?.length || fn.body.statements.some(ts.isReturnStatement)) continue;
        if (
            stores.some(
                (n) =>
                    n.expression.kind !== K.ThisKeyword ||
                    ts.findAncestor(n, ts.isFunctionLike) !== fn ||
                    !ts.isBinaryExpression(n.parent) ||
                    n.parent.operatorToken.kind !== K.EqualsToken
            )
        )
            continue;
        if (stores.slice(0, -1).some((n) => n.parent.right.kind !== K.NullKeyword)) continue;
        const store = stores.at(-1);
        const rhs = ts.skipOuterExpressions(store.parent.right);
        if (!ts.isIdentifier(rhs)) continue;
        const parameter = binding(rhs, checker)?.valueDeclaration;
        if (writes.has(parameter)) continue;
        const index = parameters(fn).indexOf(parameter);
        if (index < 0) continue;
        const block = store.parent.parent.parent;
        if (
            block !== fn.body &&
            !(
                ts.isBlock(block) &&
                ts.isIfStatement(block.parent) &&
                block.parent.parent === fn.body &&
                block.parent.thenStatement === block &&
                block.parent.elseStatement?.statements?.[0]?.kind === K.ThrowStatement
            )
        )
            continue;
        if (!result.has(type)) result.set(type, new Map());
        result.get(type).set(method, { index, key: field.name });
    }
    return result;
}

function forwarded(ctor, parent, index, checker) {
    const inputs = new Set();
    walk(ctor.body, (n) => {
        if (
            ts.isCallExpression(n) &&
            n.arguments[0]?.kind === K.ThisKeyword &&
            n.arguments.length > 1 &&
            binding(n.arguments[1], checker) === parent
        )
            inputs.add(n.arguments[index + 2]);
    });
    const [input] = inputs;
    if (!input || !ts.isIdentifier(input) || ts.findAncestor(input, ts.isFunctionLike) !== ctor) return;
    const parameter = binding(input, checker)?.valueDeclaration;
    if (!parameter || !ts.isParameter(parameter) || parameter.parent !== ctor || parameter.initializer || parameter.dotDotDotToken) return;
    if ([...inputs].some((value) => !value || !ts.isIdentifier(value) || binding(value, checker)?.valueDeclaration !== parameter)) return;
    return { parameter, input };
}

export function delegatedGetters(program, files, replacement) {
    const checker = program.getTypeChecker();
    const { byType } = identities(checker, files, true);
    const calls = new Map(),
        sources = new Map(),
        groups = [];
    const assigned = new Map(),
        receivers = new Map();
    for (const file of files) {
        walk(file, (n) => {
            if (ts.isNewExpression(n)) {
                const owner = checker.getTypeAtLocation(n).symbol;
                if (!owner) return;
                if (!calls.has(owner)) calls.set(owner, []);
                calls.get(owner).push(n);
            }
            if (
                ts.isAsExpression(n) &&
                ts.isTypeLiteralNode(n.type) &&
                ts.isCallExpression(n.expression) &&
                ts.isPropertyAccessExpression(n.expression.expression) &&
                ts.isParenthesizedExpression(n.parent) &&
                ts.isPropertyAccessExpression(n.parent.parent) &&
                ts.isCallExpression(n.parent.parent.parent)
            ) {
                const source = checker.getSymbolAtLocation(n.expression.expression.name)?.valueDeclaration;
                if (source && ts.isPropertyDeclaration(source) && !/\/[*/]/.test(n.getText())) {
                    if (!receivers.has(source)) receivers.set(source, []);
                    receivers.get(source).push(n);
                }
            }
            if ((ts.isPropertyAccessExpression(n) || ts.isIdentifier(n) || ts.isElementAccessExpression(n)) && ts.isAssignmentTarget(n)) {
                const property = ts.isPropertyAccessExpression(n) ? n.name : ts.isElementAccessExpression(n) ? n.argumentExpression : n;
                const decl = checker.getSymbolAtLocation(property)?.valueDeclaration;
                if (!decl) return;
                if (!assigned.has(decl)) assigned.set(decl, []);
                assigned.get(decl).push(n);
            }
        });
    }
    for (const file of files) {
        if (!file.text.includes('.prototype.') || file.fileName.includes('/host/')) continue;
        for (const cls of file.statements) {
            if (!ts.isClassDeclaration(cls) || !cls.name) continue;
            const ctor = cls.members.find((m) => ts.isConstructorDeclaration(m) && m.body);
            if (!ctor || ctor.body.statements.some(ts.isReturnStatement)) continue;
            const sites = calls.get(binding(cls.name, checker));
            if (!sites?.length) continue;
            const typedInputs = new Set();
            for (const member of cls.members) {
                if (
                    !ts.isPropertyDeclaration(member) ||
                    !member.type ||
                    !ts.isTypeQueryNode(member.type) ||
                    member.initializer ||
                    assigned.has(member)
                )
                    continue;
                const sig = checker.getTypeAtLocation(member).getCallSignatures();
                if (sig.length !== 1 || sig[0].parameters.length || !(sig[0].getReturnType().flags & ts.TypeFlags.Unknown)) continue;
                const name = member.type.exprName;
                if (
                    !ts.isQualifiedName(name) ||
                    !ts.isQualifiedName(name.left) ||
                    name.left.right.text !== 'prototype' ||
                    name.right.text !== member.name.text
                )
                    continue;
                const parent = binding(name.left.left, checker),
                    module = parent?.valueDeclaration?.getSourceFile();
                if (!module || !files.includes(module)) continue;
                if (!sources.has(module)) sources.set(module, initializers(module, checker, assigned));
                const source = sources.get(module).get(parent)?.get(name.right.text);
                if (!source) continue;
                const field = cls.members.find((m) => ts.isPropertyDeclaration(m) && m.name.text === source.key);
                if (!field || field.initializer || assigned.has(field)) continue;
                const route = forwarded(ctor, parent, source.index, checker);
                if (!route || assigned.has(route.parameter) || cls.members.some((m) => m !== member && m.name?.text === member.name.text))
                    continue;
                const index = parameters(ctor).indexOf(route.parameter);
                const values = new Set(
                    sites.map((site) => {
                        const arg = site.arguments?.[index];
                        if (!arg || site.arguments.some(ts.isSpreadElement) || ts.skipParentheses(arg) !== ts.skipOuterExpressions(arg))
                            return;
                        return byType.get(checker.getTypeAtLocation(arg));
                    })
                );
                const [candidate] = values;
                if (values.size !== 1 || candidate?.kind !== 'instance') continue;
                if (route.parameter.type?.kind !== K.UnknownKeyword && checker.getTypeAtLocation(route.input) !== candidate.type) continue;
                const keys = checker.getTypeAtLocation(field).getNonNullableType().getProperties();
                if (keys.length < 2 || keys.some((k) => !candidate.members.has(k.name))) continue;
                const group = replacement({ node: member.type, candidate }, checker);
                if (!group) continue;
                const type = group.edits[0][2];
                if (route.parameter.type?.kind === K.UnknownKeyword && !typedInputs.has(route.parameter)) {
                    group.edits.push([route.parameter.type.getStart(), route.parameter.type.end, type]);
                    typedInputs.add(route.parameter);
                }
                group.edits[0][2] = '() => ' + type;
                for (const cast of receivers.get(member) ?? []) {
                    if (cast.getSourceFile() !== file || checker.isTypeAssignableTo(candidate.type, checker.getTypeFromTypeNode(cast.type)))
                        continue;
                    const prop = checker.getTypeOfPropertyOfType(candidate.type, cast.parent.parent.name.text);
                    if (!prop || prop.getCallSignatures().length !== 1) continue;
                    const method = prop.getCallSignatures()[0],
                        call = cast.parent.parent.parent;
                    if (
                        call.arguments.length < method.minArgumentCount ||
                        call.arguments.length > method.parameters.length ||
                        call.arguments.some(
                            (arg, i) =>
                                !checker.isTypeAssignableTo(
                                    checker.getTypeAtLocation(arg),
                                    checker.getTypeOfSymbolAtLocation(method.parameters[i], arg)
                                )
                        )
                    )
                        continue;
                    group.edits.push([cast.parent.getStart(), cast.expression.getStart(), ''], [cast.expression.end, cast.parent.end, '']);
                }
                groups.push(group);
            }
        }
    }
    return groups;
}
