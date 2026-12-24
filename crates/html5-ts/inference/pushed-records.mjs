import { K, ts, walk } from './compiler.mjs';
import { nativeViews } from './optional-views.mjs';

const raw = ts.skipOuterExpressions;

function rowType(decl) {
    if (!decl?.type || (!ts.isPropertyDeclaration(decl) && !ts.isVariableDeclaration(decl))) return;
    const types = ts.isUnionTypeNode(decl.type) ? decl.type.types : [decl.type];
    const [array, more] = types.filter(ts.isArrayTypeNode);
    if (!array || more || !ts.isTypeLiteralNode(array.elementType)) return;
    return array.elementType;
}

function rowMember(checker, receiver) {
    const alias = checker.getSymbolAtLocation(receiver)?.valueDeclaration;
    if (alias && ts.isVariableDeclaration(alias) && alias.initializer && alias.parent.flags & ts.NodeFlags.Const)
        receiver = raw(alias.initializer);
    if (ts.isPropertyAccessExpression(receiver)) return checker.getSymbolAtLocation(receiver.name)?.valueDeclaration;
}

// An asserted push can hide both the real class stored in a row and an
// optional sort key. Use the object being pushed as evidence, then update
// the sort callback and consumers of the class's buffer getters together.
export function pushedRecords(program, files) {
    const checker = program.getTypeChecker();
    const view = nativeViews(program);
    const groups = [];
    for (const file of files) {
        if (!file.text.includes('.push') || !file.text.includes(' as ')) continue;
        const rows = new Map();
        const updatedKeys = new Set();
        function lookup(n) {
            const field = checker.getSymbolAtLocation(raw(n))?.valueDeclaration;
            if (field?.getSourceFile() !== file) return;
            if (!rows.has(field)) {
                const shape = rowType(field);
                if (!shape || !shape.members.some((m) => m.type && ts.isTypeLiteralNode(m.type))) return;
                rows.set(field, { shape, stores: field.initializer ? [field.initializer] : [], push: [], sort: [] });
            }
            return rows.get(field);
        }
        const uses = new Map();
        walk(file, (n) => {
            if (ts.isCallExpression(n)) {
                const method = raw(n.expression);
                if (ts.isPropertyAccessExpression(method) && ['push', 'sort'].includes(method.name.text)) {
                    lookup(method.expression)?.[method.name.text].push(n);
                }
            } else if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken) {
                const lhs = raw(n.left);
                if (ts.isPropertyAccessExpression(lhs) || ts.isIdentifier(lhs)) lookup(lhs)?.stores.push(n.right);
                if (ts.isElementAccessExpression(lhs)) {
                    const owner = lookup(lhs.expression);
                    if (owner) owner.indexedWrite = true;
                }
            } else if (ts.isNewExpression(n) && n.arguments?.length === 1 && ts.isAsExpression(ts.skipParentheses(n.arguments[0]))) {
                const call = raw(n.arguments[0]);
                if (!ts.isCallExpression(call) || call.arguments.length || !ts.isPropertyAccessExpression(call.expression)) return;
                const member = rowMember(checker, raw(call.expression.expression));
                if (!member) return;
                if (!uses.has(member)) uses.set(member, []);
                uses.get(member).push({ n, name: call.expression.name.text });
            }
        });
        for (const { shape, stores, push, sort, indexedWrite } of rows.values()) {
            if (indexedWrite || push.length !== 1 || !ts.isAsExpression(ts.skipParentheses(push[0].expression))) continue;
            const call = push[0];
            const row = call.arguments[0];
            if (call.arguments.length !== 1 || !ts.isObjectLiteralExpression(row) || !row.properties.every(ts.isPropertyAssignment))
                continue;
            const edits = [];
            const optional = new Set();
            let recovered = false;
            for (const member of shape.members) {
                if (!ts.isPropertySignature(member) || !ts.isIdentifier(member.name) || !member.type) continue;
                const item = row.properties.find((p) => p.name.text === member.name.text);
                if (!item) continue;
                const actual = checker.getTypeAtLocation(raw(item.initializer));
                const expected = checker.getTypeAtLocation(member);
                if (
                    actual.isUnion() &&
                    actual.types.some((t) => t.flags & ts.TypeFlags.Undefined) &&
                    !actual.types.some((t) => t.flags & ts.TypeFlags.Null) &&
                    checker.isTypeAssignableTo(actual.getNonNullableType(), expected) &&
                    !checker.isTypeAssignableTo(actual, expected)
                ) {
                    optional.add(member.name.text);
                    edits.push([member.type.end, member.type.end, ' | undefined']);
                    continue;
                }
                if (
                    !ts.isTypeLiteralNode(member.type) ||
                    !actual.isClass() ||
                    actual.typeParameters ||
                    !checker.isTypeAssignableTo(actual, expected)
                )
                    continue;
                const symbol = actual.getSymbol();
                if (!symbol || checker.resolveName(symbol.name, shape, ts.SymbolFlags.Type | ts.SymbolFlags.Alias, false) !== symbol)
                    continue;
                recovered = true;
                edits.push([member.type.getStart(), member.type.end, symbol.name]);
                for (const { n, name } of uses.get(member) ?? []) {
                    const [getter, more] = checker.getTypeOfPropertyOfType(actual, name)?.getCallSignatures() ?? [];
                    if (!getter || more || getter.minArgumentCount || getter.typeParameters) continue;
                    const replacements = view(n, getter.getReturnType());
                    if (replacements) edits.push(...replacements);
                }
            }
            if (!recovered) continue;
            for (const allocation of stores) {
                if (
                    !ts.isNewExpression(allocation) ||
                    allocation.typeArguments?.length !== 1 ||
                    !checker.isArrayType(checker.getTypeAtLocation(allocation))
                )
                    continue;
                const type = allocation.typeArguments[0];
                if (!ts.isTypeLiteralNode(type) || type.getText() !== shape.getText() || /\/\/|\/\*/.test(type.getText())) continue;
                if (file.text[allocation.typeArguments.end] !== '>') continue;
                edits.push([allocation.expression.end, allocation.typeArguments.end + 1, '']);
            }
            const keys = new Set();
            for (const sortCall of sort) {
                const compare = sortCall.arguments[0];
                if (!compare) continue;
                const [sig, more] = checker.getTypeAtLocation(compare).getCallSignatures();
                if (!sig || more) continue;
                for (const parameter of sig.parameters) {
                    const p = parameter.valueDeclaration;
                    if (!p?.type || !ts.isTypeLiteralNode(p.type) || p.getSourceFile() !== file) continue;
                    for (const m of p.type.members) {
                        if (
                            ts.isPropertySignature(m) &&
                            m.type &&
                            optional.has(m.name.text) &&
                            !checker.isTypeAssignableTo(checker.getUndefinedType(), checker.getTypeAtLocation(m))
                        )
                            keys.add(m);
                    }
                }
            }
            for (const key of keys) {
                if (updatedKeys.has(key)) continue;
                updatedKeys.add(key);
                edits.push([key.type.end, key.type.end, ' | undefined']);
            }
            edits.push([call.expression.getStart(), call.expression.end, raw(call.expression).getText()]);
            groups.push({ file, edits });
        }
    }
    return groups;
}
