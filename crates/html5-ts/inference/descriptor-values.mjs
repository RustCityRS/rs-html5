import { K, ts, walk } from './compiler.mjs';

// A lookup table and its individual rows have separate identities. Publish
// the existing private row type under the table's public name. All references
// are rewritten by symbol, including the table's lookup result annotation.
function table(checker, file, alias) {
    if (!alias || !ts.isTypeAliasDeclaration(alias) || alias.parent !== file || alias.modifiers || alias.typeParameters) return;
    const type = alias.type;
    if (!ts.isIndexedAccessTypeNode(type) || !ts.isTypeOperatorNode(type.indexType) || type.indexType.operator !== K.KeyOfKeyword) return;
    const object = type.objectType;
    if (!ts.isParenthesizedTypeNode(object) || !ts.isTypeQueryNode(object.type) || !ts.isTypeQueryNode(type.indexType.type)) return;
    const root = checker.getSymbolAtLocation(object.type.exprName);
    if (!root || root !== checker.getSymbolAtLocation(type.indexType.type.exprName)) return;
    const init = root.valueDeclaration?.initializer;
    if (!init || !ts.isObjectLiteralExpression(init) || !init.properties.length) return;
    if (
        !init.properties.every(
            (p) =>
                ts.isPropertyAssignment(p) &&
                ts.isObjectLiteralExpression(p.initializer) &&
                p.initializer.properties.every(ts.isPropertyAssignment)
        )
    )
        return;
    const rows = checker.getTypeFromTypeNode(type);
    if (!(rows.isUnion() ? rows.types : [rows]).every((t) => t.flags & ts.TypeFlags.Object)) return;
    return root;
}

// Skipping a lookup for an incompatible raw key is equivalent only for
// a scan of the same rows, a strict comparison, and a null miss.
function strictLookup(checker, file, method, root, kind) {
    const declaration = checker.getSymbolAtLocation(method.name)?.valueDeclaration;
    if (!declaration || declaration.parameters?.length !== 1 || declaration.parameters[0].type?.kind !== kind) return false;
    const assignments = file.statements.filter(
        (s) =>
            ts.isExpressionStatement(s) &&
            ts.isBinaryExpression(s.expression) &&
            ts.isPropertyAccessExpression(s.expression.left) &&
            checker.getSymbolAtLocation(s.expression.left.name)?.valueDeclaration === declaration
    );
    if (assignments.length !== 1) return false;
    const fn = assignments[0].expression.right;
    if (
        !ts.isArrowFunction(fn) ||
        fn.modifiers ||
        !ts.isBlock(fn.body) ||
        fn.body.statements.length !== 2 ||
        fn.parameters.length !== 1 ||
        fn.parameters[0].initializer
    )
        return false;
    const [loop, miss] = fn.body.statements;
    if (
        !ts.isForInStatement(loop) ||
        !ts.isBlock(loop.statement) ||
        loop.statement.statements.length !== 2 ||
        !ts.isReturnStatement(miss) ||
        miss.expression?.kind !== K.NullKeyword
    )
        return false;
    const collection = checker.getSymbolAtLocation(loop.expression)?.valueDeclaration;
    if (!collection?.initializer || checker.getSymbolAtLocation(collection.initializer) !== root) return false;
    const [row, branch] = loop.statement.statements;
    if (!ts.isVariableStatement(row) || row.declarationList.declarations.length !== 1 || !ts.isIfStatement(branch) || branch.elseStatement)
        return false;
    const item = row.declarationList.declarations[0];
    const read = item.initializer;
    if (
        !read ||
        !ts.isElementAccessExpression(read) ||
        checker.getSymbolAtLocation(read.expression)?.valueDeclaration !== collection ||
        !ts.isVariableDeclarationList(loop.initializer) ||
        checker.getSymbolAtLocation(read.argumentExpression)?.valueDeclaration !== loop.initializer.declarations[0]
    )
        return false;
    const test = branch.expression;
    if (
        !ts.isBinaryExpression(test) ||
        test.operatorToken.kind !== K.EqualsEqualsEqualsToken ||
        !ts.isPropertyAccessExpression(test.left) ||
        checker.getSymbolAtLocation(test.left.expression)?.valueDeclaration !== item ||
        checker.getSymbolAtLocation(test.right)?.valueDeclaration !== fn.parameters[0]
    )
        return false;
    if (!(checker.getTypeAtLocation(test.left).flags & (kind === K.NumberKeyword ? ts.TypeFlags.NumberLike : ts.TypeFlags.StringLike)))
        return false;
    const body = branch.thenStatement;
    const hit = ts.isBlock(body) && body.statements.length === 1 ? body.statements[0] : body;
    return ts.isReturnStatement(hit) && hit.expression && checker.getSymbolAtLocation(hit.expression)?.valueDeclaration === item;
}

function result(checker, files, call) {
    if (!ts.isPropertyAccessExpression(call.expression) || call.arguments.length !== 1) return;
    const receiver = call.expression.expression;
    if (!ts.isIdentifier(receiver)) return;
    let symbol = checker.getSymbolAtLocation(receiver);
    if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
    const value = symbol?.valueDeclaration;
    if (
        !value ||
        !ts.isVariableDeclaration(value) ||
        !(value.parent.flags & ts.NodeFlags.Const) ||
        !value.initializer ||
        !ts.isIdentifier(value.name)
    )
        return;
    const file = value.getSourceFile();
    if (!files.has(file) || !file.symbol?.exports?.has(symbol.escapedName)) return;
    const [signature, overload] = checker.getTypeAtLocation(call.expression).getCallSignatures();
    if (
        !signature ||
        overload ||
        signature.typeParameters ||
        !signature.declaration?.type ||
        signature.declaration.getSourceFile() !== file
    )
        return;
    const out = signature.declaration.type;
    const parts = ts.isUnionTypeNode(out) ? out.types : [out];
    const [row, extra] = parts.filter(ts.isTypeReferenceNode);
    if (
        !row ||
        extra ||
        parts.some((p) => p !== row && p.kind !== K.UndefinedKeyword && (!ts.isLiteralTypeNode(p) || p.literal.kind !== K.NullKeyword))
    )
        return;
    const aliasSymbol = checker.getSymbolAtLocation(row.typeName);
    const [alias, other] = aliasSymbol?.declarations ?? [];
    if (!alias || other || !ts.isTypeAliasDeclaration(alias)) return;
    const root = table(checker, file, alias);
    if (!root || checker.getSymbolAtLocation(ts.skipOuterExpressions(value.initializer)) !== root) return;
    if (checker.resolveName(symbol.name, alias, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, true)) return;
    const candidate = { file, name: symbol.name, type: checker.getTypeFromTypeNode(row), kind: 'instance' };
    const sentinels = parts.filter((p) => p !== row).map((p) => p.getText());
    return { candidate, alias, aliasSymbol, sentinels, root };
}

export function descriptorValues(program, files, replacement) {
    const checker = program.getTypeChecker();
    const local = new Set(files);
    const writes = new Map();
    for (const file of files)
        walk(file, (n) => {
            if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== K.EqualsToken || !ts.isPropertyAccessExpression(n.left)) return;
            const decl = checker.getSymbolAtLocation(n.left.name)?.valueDeclaration;
            if (!decl || !ts.isPropertySignature(decl) || decl.type?.kind !== K.UnknownKeyword || !ts.isTypeLiteralNode(decl.parent))
                return;
            const container = decl.parent.parent;
            if (!ts.isPropertyDeclaration(container) || !container.initializer || !ts.isObjectLiteralExpression(container.initializer))
                return;
            if (container.initializer.properties.some((p) => p.name?.text === decl.name.text || ts.isSpreadAssignment(p))) return;
            writes.set(decl, writes.has(decl) ? undefined : n);
        });
    const changes = [];
    const exported = new Set();
    for (const [decl, write] of writes) {
        if (!write || !ts.isCallExpression(write.right)) continue;
        const call = write.right;
        const found = result(checker, local, call);
        if (!found) continue;
        const { candidate, alias, aliasSymbol, sentinels } = found;
        const input = call.arguments[0];
        const reference = ts.skipOuterExpressions(input);
        if (!ts.isPropertyAccessExpression(reference) || checker.getSymbolAtLocation(reference.name)?.valueDeclaration !== decl) continue;
        if (!ts.isAsExpression(input) || ![K.NumberKeyword, K.StringKeyword].includes(input.type.kind)) continue;
        if (
            decl.getSourceFile() !== write.getSourceFile() ||
            reference.getText() !== write.left.getText() ||
            !sentinels.includes('null') ||
            !strictLookup(checker, candidate.file, call.expression, found.root, input.type.kind)
        )
            continue;
        const owner = reference.expression;
        if (
            !ts.isPropertyAccessExpression(owner) ||
            !ts.isIdentifier(owner.expression) ||
            checker.getSymbolAtLocation(owner.name)?.valueDeclaration !== decl.parent.parent
        )
            continue;
        const group = replacement({ node: decl.type, candidate }, checker);
        if (!group) continue;
        group.edits[0][2] = [group.edits[0][2], ...sentinels].join(' | ');
        // The dynamic loader writes the raw key before conversion. Keep that
        // runtime check at the boundary so consumers receive only the row.
        const key = reference.getText();
        const lookup = call.expression.getText();
        group.edits.push([call.getStart(), call.end, `typeof ${key} === '${input.type.getText()}' ? ${lookup}(${key}) : null`]);
        if (!exported.has(alias)) {
            const edits = [[alias.getStart(), alias.getStart(), 'export ']];
            walk(candidate.file, (n) => {
                if (ts.isIdentifier(n) && checker.getSymbolAtLocation(n) === aliasSymbol) edits.push([n.getStart(), n.end, candidate.name]);
            });
            changes.push({ file: candidate.file, edits, proven: true });
            exported.add(alias);
        }
        changes.push(group);
    }
    return changes;
}
