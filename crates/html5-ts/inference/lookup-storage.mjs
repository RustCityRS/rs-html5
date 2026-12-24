import { K, ts, walk } from './compiler.mjs';
import { lookups, lookupResult, importResult } from './lookup-results.mjs';

const raw = ts.skipOuterExpressions;
const assignment = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const coarse = (t) =>
    t &&
    ts.isUnionTypeNode(t) &&
    t.types.length === 2 &&
    t.types.some((x) => ts.isTypeLiteralNode(x) && !x.members.length) &&
    t.types.some((x) => ts.isLiteralTypeNode(x) && x.literal.kind === K.NullKeyword);
const symbol = (n, checker) => checker.getSymbolAtLocation(ts.isPropertyAccessExpression(n) ? n.name : n);

function bodyOf(fn, name, decl, checker) {
    if (ts.isMethodDeclaration(fn))
        return (
            fn === decl ||
            (fn.name.getText() === name &&
                ts.isObjectLiteralExpression(fn.parent) &&
                checker.getContextualType(fn.parent)?.getProperty(name)?.valueDeclaration === decl.parent)
        );
    const p = fn.parent;
    if (assignment(p) && ts.isPropertyAccessExpression(p.left))
        return p.left.name.text === name && symbol(p.left, checker)?.valueDeclaration === decl.parent;
    if (assignment(p) && ts.isIdentifier(p.left)) {
        const local = symbol(p.left, checker);
        let found = false;
        walk(fn.getSourceFile(), (n) => {
            if (
                ts.isPropertyAssignment(n) &&
                n.name.getText() === name &&
                ts.isIdentifier(n.initializer) &&
                symbol(n.initializer, checker) === local &&
                ts.isObjectLiteralExpression(n.parent) &&
                checker.getContextualType(n.parent)?.getProperty(name)?.valueDeclaration === decl.parent
            )
                found = true;
        });
        return found;
    }
    if (!ts.isPropertyAssignment(p) || p.name.getText() !== 'value' || !ts.isObjectLiteralExpression(p.parent)) return false;
    const call = p.parent.parent;
    return ts.isCallExpression(call) && call.expression.getText() === 'Object.defineProperty' && call.arguments[1]?.text === name;
}

// Some closures copy a typed provider into a local whose structural
// annotation erased the return type. Link the one verified assignment
// back to its source before removing the cast on the record's decoder.
function providerInput(file, fn, sig, read, store, checker, edits) {
    const key = read.arguments[0];
    if (!ts.isAsExpression(key) || key.type.kind !== K.NumberKeyword || !ts.isIdentifier(key.expression)) return;
    const parameter = checker.getSymbolAtLocation(key.expression)?.valueDeclaration;
    if (!parameter || !fn.parameters.includes(parameter) || parameter.type?.kind !== K.UnknownKeyword) return;
    const slot = sig.parameters[fn.parameters.indexOf(parameter)];
    if (slot?.type?.kind !== K.UnknownKeyword) return;
    const candidates = new Set();
    walk(fn.body, (n) => {
        if (
            !ts.isCallExpression(n) ||
            !ts.isPropertyAccessExpression(n.expression) ||
            !n.arguments.some((arg) => ts.isIdentifier(arg) && checker.getSymbolAtLocation(arg)?.valueDeclaration === parameter)
        )
            return;
        const receiver = raw(n.expression.expression);
        const d = ts.isIdentifier(receiver) && checker.getSymbolAtLocation(receiver)?.valueDeclaration;
        if (!d || !ts.isVariableDeclaration(d) || !d.type || !ts.isUnionTypeNode(d.type) || d.initializer?.kind !== K.NullKeyword) return;
        if (d.type.types.length !== 2 || !d.type.types.some(ts.isTypeLiteralNode)) return;
        candidates.add(d);
    });
    if (candidates.size !== 1) return;
    const [d] = candidates;
    const writes = [];
    walk(file, (n) => {
        if (assignment(n) && ts.isIdentifier(n.left) && checker.getSymbolAtLocation(n.left)?.valueDeclaration === d) writes.push(n);
    });
    if (writes.length !== 1) return;
    const right = writes[0].right;
    const source = raw(right);
    if (!ts.isPropertyAccessExpression(source)) return;
    const type = checker.getSymbolAtLocation(source.name)?.valueDeclaration?.type;
    if (!type || !ts.isTypeQueryNode(type) || !ts.isIdentifier(type.exprName)) return;
    const destination = d.type.types.find(ts.isTypeLiteralNode);
    const editsFor = [destination];
    walk(file, (n) => {
        if (!ts.isArrowFunction(n) || !ts.isBlock(n.body) || n.body.statements.length !== 1) return;
        const ret = n.body.statements[0];
        if (
            !ts.isReturnStatement(ret) ||
            !ret.expression ||
            !ts.isIdentifier(ret.expression) ||
            checker.getSymbolAtLocation(ret.expression)?.valueDeclaration !== d
        )
            return;
        const context = checker.getContextualType(n)?.getCallSignatures()[0]?.declaration?.type;
        if (context && ts.isUnionTypeNode(context) && context.getSourceFile() === file) {
            const replacement = context.types.find(ts.isTypeLiteralNode);
            if (replacement) editsFor.push(replacement);
        }
    });
    for (const field of editsFor) edits.push([field.getStart(), field.end, type.getText()]);
    if (right !== source) edits.push([right.getStart(), right.end, source.getText()]);
    for (const p of new Set([slot, parameter])) edits.push([p.type.getStart(), p.type.end, 'number']);
    edits.push([key.getStart(), key.end, key.expression.getText()]);
    const put = raw(store.expression);
    if (put !== store.expression) edits.push([store.expression.getStart(), store.expression.end, put.getText()]);
    return true;
}

// A conditional file read can select different archives. Both branches
// must read the same provider method and agree with the actual decoder.
function fromBranches(source, file, checker, edits, fn, call, signature) {
    const [arg, extra] = call.arguments;
    if (
        !ts.isCallExpression(source) ||
        !source.arguments[0] ||
        !ts.isObjectLiteralExpression(source.arguments[0]) ||
        extra ||
        !arg ||
        !ts.isIdentifier(arg)
    )
        return;
    const local = checker.getSymbolAtLocation(arg)?.valueDeclaration;
    if (!local || !ts.isVariableDeclaration(local) || local.type?.kind !== K.UnknownKeyword || local.initializer) return;
    const writes = [];
    walk(fn, (n) => {
        if (assignment(n) && ts.isIdentifier(n.left) && symbol(n.left, checker)?.valueDeclaration === local) writes.push(n);
    });
    if (writes.length !== 2 || !writes.every((w) => ts.isCallExpression(w.right) && ts.isPropertyAccessExpression(w.right.expression)))
        return;
    const [a, b] = writes;
    const branch = a.parent.parent.parent;
    if (!ts.isIfStatement(branch) || branch.thenStatement !== a.parent.parent || branch.elseStatement !== b.parent.parent) return;
    const access = a.right.expression;
    if (!ts.isIdentifier(access.expression) || symbol(access, checker) !== symbol(b.right.expression, checker)) return;
    const receiver = symbol(access.expression, checker);
    const type = receiver?.valueDeclaration?.type;
    if (!type || !ts.isTypeLiteralNode(type)) return;
    const copies = [];
    walk(file, (n) => {
        if (assignment(n) && ts.isIdentifier(n.left) && symbol(n.left, checker) === receiver) copies.push(n.right);
    });
    if (copies.length !== 1 || !ts.isPropertyAccessExpression(copies[0])) return;
    const input = symbol(copies[0], checker)?.valueDeclaration;
    if (!input?.type || !ts.isTypeLiteralNode(input.type) || !ts.isPropertySignature(input)) return;
    const option = source.arguments[0].properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText() === input.name.getText());
    if (!option) return;
    const key = access.name.text;
    const owner = checker.getTypeAtLocation(option.initializer);
    const [sig, another] = checker.getTypeOfPropertyOfType(owner, key)?.getCallSignatures() ?? [];
    if (!sig || another || !signature.parameters[0]) return;
    const ret = sig.getReturnType();
    const result = checker.getNonNullableType(ret);
    const param = signature.parameters[0].valueDeclaration;
    if (
        !param?.type ||
        !ts.isTypeReferenceNode(param.type) ||
        param.type.typeArguments ||
        result !== checker.getTypeFromTypeNode(param.type)
    )
        return;
    let exported = checker.getSymbolAtLocation(param.type.typeName);
    if (exported?.flags & ts.SymbolFlags.Alias) exported = checker.getAliasedSymbol(exported);
    const decl = exported?.declarations?.find(
        (d) => ts.isClassDeclaration(d) || ts.isTypeAliasDeclaration(d) || ts.isInterfaceDeclaration(d)
    );
    if (!decl || !decl.name || decl.getSourceFile().isDeclarationFile) return;
    const dependencies = new Map();
    const name = importResult(decl, { file, method: fn }, checker, dependencies);
    if (!name) return;
    const annotation =
        name +
        (ret.types?.some((t) => t.flags & ts.TypeFlags.Null) ? ' | null' : '') +
        (ret.types?.some((t) => t.flags & ts.TypeFlags.Undefined) ? ' | undefined' : '');
    for (const shape of [type, input.type]) {
        const property = shape.members.find((p) => p.name?.getText() === key);
        if (!property?.type || !ts.isFunctionTypeNode(property.type) || property.type.type.kind !== K.UnknownKeyword) return;
        const output = property.type.type;
        edits.push([output.getStart(), output.end, annotation]);
    }
    edits.push([local.name.end, local.type.end, '']);
    return [...dependencies.values()];
}

// Follow the miss branch of a private cache. The single allocated value
// must be inserted under the same key and returned on every non-null path.
function cached(file, sig, fn, checker, source) {
    const block = fn.body;
    if (!block || !ts.isBlock(block) || block.statements.length !== 3) return;
    const [start, conditional, end] = block.statements;
    if (
        !ts.isVariableStatement(start) ||
        !ts.isIfStatement(conditional) ||
        conditional.elseStatement ||
        !ts.isBlock(conditional.thenStatement) ||
        !ts.isReturnStatement(end) ||
        !end.expression
    )
        return;
    const [d, other] = start.declarationList.declarations;
    if (other || !d?.initializer || !ts.isCallExpression(d.initializer) || d.type) return;
    const read = d.initializer;
    const access = raw(read.expression);
    if (!ts.isPropertyAccessExpression(access) || read.arguments.length !== 1) return;
    const cache = symbol(access.expression, checker);
    const owner = cache?.valueDeclaration;
    if (
        !owner ||
        owner.getSourceFile() !== file ||
        !(ts.isVariableDeclaration(owner) || (ts.isPropertyDeclaration(owner) && ts.isPrivateIdentifier(owner.name)))
    )
        return;
    const local = (n) => ts.isIdentifier(n) && checker.getSymbolAtLocation(n)?.valueDeclaration === d;
    const test = conditional.expression;
    if (
        !ts.isBinaryExpression(test) ||
        test.operatorToken.kind !== K.EqualsEqualsEqualsToken ||
        !local(test.left) ||
        test.right.kind !== K.NullKeyword ||
        !local(end.expression)
    )
        return;
    const key = raw(read.arguments[0]);
    if (!ts.isIdentifier(key) || !fn.parameters.includes(checker.getSymbolAtLocation(key)?.valueDeclaration)) return;
    const allocations = owner.initializer ? [owner.initializer] : [];
    const writes = [],
        stores = [],
        calls = [];
    let invalid = false;
    walk(file, (n) => {
        if ((ts.isIdentifier(n) || ts.isPrivateIdentifier(n)) && n !== owner.name && checker.getSymbolAtLocation(n) === cache) {
            const ref = ts.isPrivateIdentifier(n) ? n.parent : n;
            if (
                !(ts.isPropertyAccessExpression(ref.parent) && ref.parent.expression === ref) &&
                !(assignment(ref.parent) && ref.parent.left === ref) &&
                !ts.isTypeQueryNode(ref.parent) &&
                !ts.isQualifiedName(ref.parent)
            )
                invalid = true;
        }
        if (assignment(n)) {
            if (local(n.left)) writes.push(n);
            if ((ts.isIdentifier(n.left) || ts.isPropertyAccessExpression(n.left)) && symbol(n.left, checker) === cache)
                allocations.push(n.right);
        }
        if (ts.isReturnStatement(n) && n !== end && ts.findAncestor(n, ts.isFunctionLike) === fn && n.expression?.kind !== K.NullKeyword)
            invalid = true;
        if (!ts.isCallExpression(n)) return;
        const callee = raw(n.expression);
        if (!ts.isPropertyAccessExpression(callee)) return;
        if (symbol(callee.expression, checker) === cache && n.arguments.length === 3) stores.push(n);
        if (local(raw(callee.expression)) && ts.isAsExpression(ts.skipParentheses(callee.expression))) calls.push(callee);
    });
    const [allocation] = allocations,
        [write] = writes,
        [store] = stores;
    if (
        invalid ||
        allocations.length !== 1 ||
        !ts.isNewExpression(allocation) ||
        writes.length !== 1 ||
        stores.length !== 1 ||
        write.parent.parent !== conditional.thenStatement ||
        store.parent.parent !== conditional.thenStatement ||
        store.pos < write.end ||
        !local(store.arguments[0]) ||
        !ts.isIdentifier(raw(store.arguments[2])) ||
        symbol(raw(store.arguments[2]), checker) !== symbol(key, checker)
    )
        return;
    if (!ts.isNewExpression(write.right) && !ts.isCallExpression(write.right)) return;
    const type = checker.getTypeAtLocation(write.right);
    const cls = type.getSymbol()?.declarations?.find((x) => ts.isClassDeclaration(x) || ts.isInterfaceDeclaration(x));
    if (!cls || cls.typeParameters || cls.getSourceFile().isDeclarationFile) return;
    const name = checker.typeToString(type, fn);
    if (name !== cls.name?.text) return;
    const cacheType = checker.getTypeAtLocation(allocation);
    if (!cacheType.symbol?.declarations?.some((c) => ts.isClassDeclaration(c) && c.typeParameters?.length === 1)) return;
    const edits = [[sig.type.getStart(), sig.type.end, name + ' | null']];
    if (!allocation.typeArguments) edits.push([allocation.expression.end, allocation.expression.end, '<' + name + '>']);
    else if (checker.getTypeFromTypeNode(allocation.typeArguments[0]) !== type) return;
    if (owner.type) {
        if (!ts.isTypeReferenceNode(owner.type) || owner.type.typeArguments) return;
        edits.push([owner.type.end, owner.type.end, '<' + name + '>']);
    }
    if (assignment(fn.parent) && ts.isIdentifier(fn.parent.left)) {
        const callback = symbol(fn.parent.left, checker)?.valueDeclaration?.type;
        if (!callback || !ts.isFunctionTypeNode(callback) || !coarse(callback.type)) return;
        edits.push([callback.type.getStart(), callback.type.end, name + ' | null']);
    }
    let dependencies;
    const provider = providerInput(file, fn, sig, read, store, checker, edits);
    for (const access of calls) {
        if (!type.getProperty(access.name.text)) return;
        const call = access.parent;
        if (!provider && ts.isCallExpression(call)) {
            const signatures = checker.getTypeOfPropertyOfType(type, access.name.text)?.getCallSignatures();
            if (
                signatures?.length === 1 &&
                signatures[0].parameters.some(
                    (p, i) =>
                        call.arguments[i] &&
                        !checker.isTypeAssignableTo(
                            checker.getTypeAtLocation(call.arguments[i]),
                            checker.getTypeOfSymbolAtLocation(p, call)
                        )
                )
            ) {
                if (dependencies) return;
                dependencies = fromBranches(source, file, checker, edits, fn, call, signatures[0]);
                if (!dependencies) return;
            }
        }
        edits.push([access.expression.getStart(), access.expression.end, d.name.getText()]);
    }
    return { file, edits, dependencies };
}

export function lookupStorage(program, files) {
    const checker = program.getTypeChecker();
    const groups = [],
        seen = new Set();
    for (const target of lookups(files, checker, true)) {
        for (const { source } of target.entries) {
            if (lookupResult(source, target, checker)) continue;
            const owner = checker.getTypeAtLocation(source);
            const [sig, extra] = checker.getTypeOfPropertyOfType(owner, target.name)?.getCallSignatures() ?? [];
            const decl = sig?.declaration;
            if (extra || !decl || seen.has(decl) || !coarse(decl.type)) continue;
            seen.add(decl);
            const file = decl.getSourceFile(),
                options = [];
            walk(file, (n) => {
                if (!ts.isFunctionLike(n) || !n.body || !bodyOf(n, target.name, decl, checker)) return;
                const change = cached(file, decl, n, checker, source);
                if (change) options.push(change);
            });
            if (options.length === 1) groups.push(options[0]);
        }
    }
    return groups;
}
