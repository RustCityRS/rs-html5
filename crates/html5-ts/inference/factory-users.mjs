import { ts, walk } from './compiler.mjs';

// The callback key in older clients can still have a generated name.
// Resolve its declared signature instead of using a revision's field number.
function configConstructor(property, checker) {
    const obj = property.parent;
    if (!ts.isObjectLiteralExpression(obj)) return false;
    const call = obj.parent;
    if (!ts.isCallExpression(call) || call.arguments[0] !== obj) return false;
    const decl = checker.getResolvedSignature(call)?.declaration;
    if (!decl || !ts.isArrowFunction(decl) || !ts.isVariableDeclaration(decl.parent) || decl.parent.name.getText() !== 'ConfigTypeList')
        return false;
    const member = checker.getContextualType(obj)?.getProperty(property.name.getText())?.valueDeclaration;
    return !!(member?.type && ts.isFunctionTypeNode(member.type) && member.type.parameters.length === 1);
}

// Track values in their own script. A mapped name can designate a different
// factory in a worker, or a local which shadows an import.
export function factoryUsers(files, checker, candidates, construct = configConstructor, parenthesized = false) {
    const uses = new Map([...candidates.keys()].map((d) => [d, []]));
    const skipped = new Set();
    const names = new Set([...candidates].map(([d]) => d.name.text));
    for (const file of files) {
        const localNames = new Set(names);
        for (const stmt of file.statements) {
            if (!ts.isImportDeclaration(stmt)) continue;
            if (stmt.importClause?.namedBindings && ts.isNamespaceImport(stmt.importClause.namedBindings)) {
                const imported = checker.getSymbolAtLocation(stmt.moduleSpecifier)?.valueDeclaration;
                for (const d of candidates.keys()) if (d.getSourceFile() === imported) skipped.add(d);
            }
            for (const spec of stmt.importClause?.namedBindings?.elements ?? [])
                if (spec.propertyName && names.has(spec.propertyName.text)) localNames.add(spec.name.text);
        }
        if (
            !file.statements.some(
                (s) =>
                    ts.isImportDeclaration(s) &&
                    s.importClause?.namedBindings?.elements?.some((n) => names.has((n.propertyName ?? n.name).text))
            ) &&
            !file.statements.some((s) => ts.isVariableStatement(s) && s.declarationList.declarations.some((d) => candidates.has(d)))
        )
            continue;
        walk(file, (n) => {
            if (!ts.isIdentifier(n) || !localNames.has(n.text)) return;
            let symbol = ts.isShorthandPropertyAssignment(n.parent)
                ? checker.getShorthandAssignmentValueSymbol(n.parent)
                : checker.getSymbolAtLocation(n);
            if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
            const decl = symbol?.valueDeclaration;
            const sites = uses.get(decl);
            if (!sites || n === decl.name || skipped.has(decl)) return;
            const p = n.parent;
            if (parenthesized && ts.isParenthesizedExpression(p)) {
                let target = p;
                while (ts.isParenthesizedExpression(target.parent)) target = target.parent;
                const call = target.parent;
                if (ts.isCallExpression(call) && call.expression === target && !call.questionDotToken && !/\/[*/]/.test(target.getText())) {
                    sites.push([file, [target.getStart(), target.end, 'new ' + n.text]]);
                    return;
                }
            }
            if (
                ts.isImportSpecifier(p) ||
                ts.isInterfaceDeclaration(p) ||
                ts.isTypeAliasDeclaration(p) ||
                ts.isTypeReferenceNode(p) ||
                ts.isExpressionWithTypeArguments(p)
            )
                return;
            if (ts.isCallExpression(p) && p.expression === n && !p.questionDotToken) {
                sites.push([file, [n.getStart(), n.getStart(), 'new ']]);
                return;
            }
            if (ts.isTypeQueryNode(p)) {
                let parent = p.parent;
                if (ts.isTypeReferenceNode(parent) && parent.typeName.getText() === 'NonNullable') parent = parent.parent;
                if (ts.isTypeReferenceNode(parent) && parent.typeName.getText() === 'ReturnType') {
                    sites.push([file, [parent.getStart(), parent.end, n.text]]);
                    return;
                }
                if (ts.isQualifiedName(p.parent) || ts.isTypeNode(p.parent)) return;
            }
            if (ts.isQualifiedName(p) && ts.isTypeQueryNode(p.parent)) return;
            if (ts.isPropertyAssignment(p) && p.initializer === n && construct(p, checker)) {
                sites.push([file, [n.getStart(), n.end, '(options) => new ' + n.text + '(options)']]);
                return;
            }
            if (ts.isPropertyAccessExpression(p) && p.expression === n && !['call', 'apply', 'bind', 'prototype'].includes(p.name.text))
                return;
            // Other callbacks, overloaded casts and dynamic invocation must
            // keep a callable factory until their consumers are recovered.
            skipped.add(decl);
        });
    }
    for (const d of skipped) uses.delete(d);
    return uses;
}
