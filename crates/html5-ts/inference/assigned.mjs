// A type assertion on the left of "=" makes TypeScript treat the target
// as a read and hides the write from control-flow analysis. Move the
// observed alternatives to the binding and leave the original write bare.
import { ts, K, walk } from './compiler.mjs';

function assignments(decl, symbol, checker) {
    const writes = [];
    const owner = ts.findAncestor(decl, ts.isFunctionLike) ?? decl.getSourceFile();
    walk(owner, (node) => {
        if (!ts.isBinaryExpression(node) || node.operatorToken.kind !== K.EqualsToken) return;
        let name = node.left;
        let type;
        while (ts.isParenthesizedExpression(name) || ts.isAsExpression(name)) {
            if (ts.isAsExpression(name)) type ??= name.type;
            name = name.expression;
        }
        if (type && ts.isIdentifier(name) && name.text === decl.name.text && checker.getSymbolAtLocation(name) === symbol) {
            writes.push({ node, type });
        }
    });
    return writes;
}

// An annotation in a nested branch can use a local type or a shadowed
// value which would have a different meaning at the declaration.
function visible(type, decl, checker) {
    let valid = true;
    walk(type, (node) => {
        const query = ts.isTypeQueryNode(node);
        if (!query && !ts.isTypeReferenceNode(node)) return;
        let name = query ? node.exprName : node.typeName;
        while (ts.isQualifiedName(name)) name = name.left;
        if (!ts.isIdentifier(name)) return;
        const symbol = checker.getSymbolAtLocation(name);
        const flags = (query ? ts.SymbolFlags.Value : ts.SymbolFlags.Type) | ts.SymbolFlags.Alias | ts.SymbolFlags.Namespace;
        if (!symbol || symbol.valueDeclaration === decl || checker.resolveName(name.text, decl, flags, false) !== symbol) valid = false;
    });
    return valid;
}

// An imported factory can return a private interface that is not in
// scope locally. Refer to its actual signature without another invocation.
function inferredType(decl, checker) {
    const value = decl.initializer;
    if (!value || !ts.isCallExpression(value)) return;
    let root = value.expression;
    while (ts.isPropertyAccessExpression(root) && !root.questionDotToken) root = root.expression;
    if (!ts.isIdentifier(root) || checker.getSymbolAtLocation(root)?.valueDeclaration === decl) return;
    const signatures = checker.getTypeAtLocation(value.expression).getCallSignatures();
    if (signatures.length !== 1 || signatures[0].typeParameters?.length) return;
    return 'ReturnType<typeof ' + value.expression.getText() + '>';
}

function alternatives(type) {
    if (ts.isParenthesizedTypeNode(type)) return alternatives(type.type);
    if (ts.isUnionTypeNode(type)) return type.types.flatMap(alternatives);
    return [type];
}

function printable(type) {
    return ts.isFunctionTypeNode(type) || ts.isConstructorTypeNode(type) || ts.isConditionalTypeNode(type)
        ? '(' + type.getText() + ')'
        : type.getText();
}

export function assigned(d, n, ch) {
    if (d.code !== 2454 || !ts.isIdentifier(n)) return false;
    const checker = ch.checker;
    const symbol = checker.getSymbolAtLocation(n);
    const decl = symbol?.valueDeclaration;
    if (
        !decl ||
        !ts.isVariableDeclaration(decl) ||
        !ts.isIdentifier(decl.name) ||
        decl.getSourceFile() !== ch.sf ||
        symbol.declarations.length !== 1 ||
        decl.parent.flags & ts.NodeFlags.Const
    )
        return false;
    if (ch.touched.has(symbol)) return true;
    const writes = assignments(decl, symbol, checker);
    if (!writes.length) return false;

    const original = checker.getTypeAtLocation(decl.name);
    const types = new Set(decl.type ? alternatives(decl.type).map(printable) : [inferredType(decl, checker)]);
    if (types.has(undefined)) return false;
    const count = types.size;
    for (const { node, type } of writes) {
        const right = checker.getTypeAtLocation(node.right);
        if (checker.isTypeAssignableTo(right, original)) continue;
        if (!checker.isTypeAssignableTo(right, checker.getTypeFromTypeNode(type))) return false;
        for (const variant of alternatives(type)) {
            const member = checker.getTypeFromTypeNode(variant);
            if (checker.isTypeAssignableTo(member, original)) continue;
            if (member.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown) || !visible(variant, decl, checker)) return false;
            types.add(printable(variant));
        }
    }
    if (types.size !== count) {
        const merged = [...types].join(' | ');
        if (decl.type) ch.replace(decl.type, merged);
        else ch.insert(decl.name.end, ': ' + merged);
    }
    for (const { node } of writes) ch.replace(node.left, decl.name.getText());
    ch.touched.add(symbol);
    return true;
}
