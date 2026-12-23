import { ts, walk } from './compiler.mjs';

function sameKeys(properties, keys) {
    return properties.length === keys.size && properties.every((p) => p.name && keys.has(p.name.text));
}

// A union on a write can describe both the initial record and its later,
// populated shape. Only relax members demonstrably assigned after creation.
function deferredMembers(file, checker, api, writes, edits) {
    for (const statement of file.statements) {
        if (!ts.isExpressionStatement(statement)) continue;
        const expr = statement.expression;
        if (
            !ts.isBinaryExpression(expr) ||
            expr.operatorToken.kind !== ts.SyntaxKind.EqualsToken ||
            !ts.isObjectLiteralExpression(expr.right)
        )
            continue;
        const left = ts.skipParentheses(expr.left);
        if (
            !ts.isAsExpression(left) ||
            !ts.isUnionTypeNode(left.type) ||
            left.type.types.length !== 2 ||
            !left.type.types.every(ts.isTypeLiteralNode)
        )
            continue;
        const ref = ts.skipParentheses(left.expression);
        if (!ts.isPropertyAccessExpression(ref) || checker.getSymbolAtLocation(ref.expression) !== api.symbol) continue;
        const record = api.members.get(ref.name.text)?.type;
        if (!record || !ts.isTypeLiteralNode(record) || !record.members.every(ts.isPropertySignature)) continue;
        const keys = new Set(expr.right.properties.map((p) => p.name?.text));
        const all = new Set(record.members.map((p) => p.name.text));
        if (!keys.size || [...keys].some((k) => !k || !all.has(k))) continue;
        if (![keys, all].every((shape) => left.type.types.some((t) => sameKeys(t.members, shape)))) continue;
        const missing = record.members.filter((p) => !p.questionToken && !keys.has(p.name.text));
        if (
            !missing.length ||
            !missing.every((p) => {
                const type = p.type;
                const acceptsAbsent =
                    type?.kind === ts.SyntaxKind.UnknownKeyword ||
                    (type && ts.isUnionTypeNode(type) && type.types.some((t) => t.kind === ts.SyntaxKind.UndefinedKeyword));
                return (
                    acceptsAbsent &&
                    writes.some(
                        ({ left }) =>
                            left.pos >= expr.end &&
                            ts.isPropertyAccessExpression(left) &&
                            left.name.text === p.name.text &&
                            ts.isPropertyAccessExpression(left.expression) &&
                            left.expression.name.text === ref.name.text &&
                            checker.getSymbolAtLocation(left.expression.expression) === api.symbol
                    )
                );
            })
        )
            continue;
        for (const p of missing) edits.set(p.name.end, [p.name.end, p.name.end, '?']);
        const initial = left.type.types.find((t) => sameKeys(t.members, keys));
        const compatible = initial.members.every((p) => {
            const target = record.members.find((m) => m.name.text === p.name.text);
            return (
                p.type &&
                target?.type &&
                checker.isTypeAssignableTo(checker.getTypeFromTypeNode(p.type), checker.getTypeFromTypeNode(target.type))
            );
        });
        if (compatible) edits.set(expr.left.getStart(file), [expr.left.getStart(file), expr.left.end, ref.getText(file)]);
    }
}

function getterReturn(member) {
    if (!member || !ts.isMethodDeclaration(member) || member.parameters.length || member.body?.statements.length !== 1) return;
    const first = member.body.statements[0];
    if (ts.isReturnStatement(first) && first.expression && ts.isIdentifier(first.expression)) return first.expression;
}

// A local shape can be narrower than the API's getter signature. Trace the
// private storage back to its one factory, including wrapped call signatures.
function getterTypes(file, checker, api, writes, edits, shapes) {
    for (const member of api.literal.properties) {
        const value = getterReturn(member);
        if (!value) continue;
        const signature = api.members.get(member.name.text)?.type;
        if (!signature || !ts.isFunctionTypeNode(signature)) continue;
        const result = signature.type;
        const symbol = checker.getSymbolAtLocation(value);
        const slot = symbol?.valueDeclaration;
        if (
            !slot ||
            !ts.isVariableDeclaration(slot) ||
            slot.parent.parent.parent !== file ||
            slot.initializer ||
            !slot.type ||
            !ts.isTypeReferenceNode(slot.type) ||
            slot.type.typeArguments ||
            !ts.isIdentifier(slot.type.typeName)
        )
            continue;
        const shape = checker.getSymbolAtLocation(slot.type.typeName)?.declarations?.find(ts.isInterfaceDeclaration);
        if (!shape || shape.parent !== file || ts.getCombinedModifierFlags(shape) & ts.ModifierFlags.Export) continue;
        const assignments = writes.filter((w) => ts.isIdentifier(w.left) && checker.getSymbolAtLocation(w.left) === symbol);
        if (assignments.length !== 1) continue;
        const call = ts.skipOuterExpressions(assignments[0].right);
        if (!ts.isCallExpression(call) && !ts.isNewExpression(call)) continue;
        const factory = ts.skipOuterExpressions(call.expression);
        if (!ts.isIdentifier(factory)) continue;
        const imported = checker.getSymbolAtLocation(factory);
        if (!imported?.declarations?.some(ts.isImportSpecifier)) continue;
        if (ts.isTypeReferenceNode(result) && !result.typeArguments && ts.isIdentifier(result.typeName)) {
            // Binding the import itself is sufficient even with noResolve.
            if (checker.getSymbolAtLocation(result.typeName) !== imported) continue;
        } else {
            if (!ts.isTypeLiteralNode(result)) continue;
            // The call may be wrapped in ReturnType, unavailable in noLib.
            // Check the original imported signature instead.
            const signatures = checker.getSignaturesOfType(
                checker.getTypeAtLocation(factory),
                ts.isNewExpression(call) ? ts.SignatureKind.Construct : ts.SignatureKind.Call
            );
            if (signatures.length !== 1) continue;
            const actual = signatures[0].getReturnType();
            if (
                !actual.symbol ||
                actual.symbol !== checker.getAliasedSymbol(imported) ||
                !checker.isTypeAssignableTo(actual, checker.getTypeFromTypeNode(slot.type)) ||
                !checker.isTypeAssignableTo(actual, checker.getTypeFromTypeNode(result))
            )
                continue;
        }
        // Use the same concrete return contract at the getter. Leaving a
        // partial structural type here loses members when the table is built.
        if (ts.isTypeLiteralNode(result)) edits.set(result.getStart(file), [result.getStart(file), result.end, factory.text]);
        const start = slot.type.getStart(file);
        edits.set(start, [start, slot.type.end, factory.text]);
        shapes.add(shape);
        for (const write of writes) {
            if (!ts.isIdentifier(write.right) || checker.getSymbolAtLocation(write.right) !== symbol) continue;
            const cast = ts.skipParentheses(write.left);
            if (!ts.isAsExpression(cast) || !ts.isUnionTypeNode(cast.type)) continue;
            const branch = cast.type.types.find(
                (t) => ts.isTypeReferenceNode(t) && checker.getSymbolAtLocation(t.typeName)?.declarations?.includes(shape)
            );
            if (!branch) continue;
            const target = checker.getTypeAtLocation(cast.expression);
            const concrete = checker.getDeclaredTypeOfSymbol(checker.getAliasedSymbol(imported));
            // A noLib array index often resolves to any. That is not evidence
            // of compatibility with the real collection element type.
            if (concrete.symbol && target.flags & ts.TypeFlags.Object && checker.isTypeAssignableTo(concrete, target)) {
                const at = write.left.getStart(file);
                edits.set(at, [at, write.left.end, cast.expression.getText(file)]);
            } else {
                const at = branch.getStart(file);
                edits.set(at, [at, branch.end, factory.text]);
            }
        }
    }
}

// Resetting a length property on a plain object does not clear its numeric
// keys. Preserve the object and model the two kinds of writes independently.
function dictionary(file, checker, api, edits, shapes) {
    const { variable, decl, symbol } = api;
    const length = api.members.get('length');
    if (
        !symbol ||
        api.literal.properties.length ||
        variable.type ||
        !(variable.parent.flags & ts.NodeFlags.Const) ||
        ts.getCombinedModifierFlags(variable) & ts.ModifierFlags.Export ||
        decl.members.length !== 1 ||
        length?.type?.kind !== ts.SyntaxKind.NumberKeyword
    )
        return;
    let valid = true,
        reset = false,
        read = false,
        write = false,
        element;
    const casts = [];
    walk(file, (id) => {
        if (!valid || !ts.isIdentifier(id) || id.text !== variable.name.text || id === variable.name) return;
        const p = id.parent;
        const referenced = ts.isShorthandPropertyAssignment(p)
            ? checker.getShorthandAssignmentValueSymbol(p)
            : checker.getSymbolAtLocation(id);
        if (referenced !== symbol || ts.isTypeQueryNode(p)) return;
        if (ts.isPropertyAccessExpression(p) && p.expression === id && p.name.text === 'length') {
            const assignment = p.parent;
            if (
                !ts.isBinaryExpression(assignment) ||
                assignment.left !== p ||
                assignment.operatorToken.kind !== ts.SyntaxKind.EqualsToken ||
                !(checker.getTypeAtLocation(assignment.right).flags & ts.TypeFlags.NumberLike)
            )
                valid = false;
            else reset = true;
            return;
        }
        if (!ts.isAsExpression(p) || !ts.isIntersectionTypeNode(p.type) || p.type.types.length !== 2) {
            valid = false;
            return;
        }
        const [self, array] = p.type.types;
        const value = ts.isTypeReferenceNode(array) && array.typeName.text === 'Array' ? array.typeArguments?.[0] : undefined;
        const base = ts.isParenthesizedExpression(p.parent) ? p.parent : p;
        const access = base.parent;
        if (
            !ts.isTypeQueryNode(self) ||
            checker.getSymbolAtLocation(self.exprName) !== symbol ||
            !value ||
            !ts.isElementAccessExpression(access) ||
            access.expression !== base ||
            !(checker.getTypeAtLocation(access.argumentExpression).flags & ts.TypeFlags.NumberLike) ||
            !ts.isBinaryExpression(access.parent)
        ) {
            valid = false;
            return;
        }
        const operation = access.parent;
        if (value.kind !== ts.SyntaxKind.UnknownKeyword) {
            if (
                ![ts.SyntaxKind.BooleanKeyword, ts.SyntaxKind.NumberKeyword, ts.SyntaxKind.StringKeyword].includes(value.kind) ||
                (element && element.kind !== value.kind)
            )
                valid = false;
            element = value;
        }
        if (operation.operatorToken.kind === ts.SyntaxKind.EqualsToken && operation.left === access) {
            const rhs = checker.getTypeAtLocation(operation.right);
            if (
                value.kind === ts.SyntaxKind.UnknownKeyword ||
                rhs.flags & ts.TypeFlags.Any ||
                !checker.isTypeAssignableTo(rhs, checker.getTypeFromTypeNode(value))
            )
                valid = false;
            write = true;
        } else if (
            [ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken].includes(operation.operatorToken.kind)
        )
            read = true;
        else valid = false;
        casts.push(base);
    });
    if (!valid || !reset || !write || !read || !element) return;
    const trivia = file.text.slice(length.pos, length.name.getStart(file));
    const annotation = ': { [index: number]: ' + element.getText(file) + ' | undefined;' + trivia + 'length?: number } = {}';
    edits.set(variable.name.end, [variable.name.end, variable.initializer.end, annotation]);
    for (const cast of casts) edits.set(cast.getStart(file), [cast.getStart(file), cast.end, variable.name.text]);
    shapes.add(decl);
}

function removeUnused(file, checker, shapes, edits) {
    for (const shape of shapes) {
        const marker = ts
            .getLeadingCommentRanges(file.text, shape.pos)
            ?.find(({ pos, end }) => /^\/\/\s*\d+\s+mapped synthetic interface$/.test(file.text.slice(pos, end)));
        if (!marker || file.text.slice(marker.end, shape.getStart(file)).trim()) continue;
        let used = false;
        walk(file, (id) => {
            if (used || id === shape.name || !ts.isIdentifier(id) || id.text !== shape.name.text) return;
            if (!checker.getSymbolAtLocation(id)?.declarations?.includes(shape)) return;
            if (![...edits.values()].some(([start, end]) => start <= id.getStart(file) && id.end <= end)) used = true;
        });
        if (!used) edits.set(marker.pos, [marker.pos, shape.end, '']);
    }
}

export function moduleTypes(file, checker) {
    const modules = [];
    for (const statement of file.statements) {
        if (!ts.isVariableStatement(statement)) continue;
        for (const variable of statement.declarationList.declarations) {
            const init = variable.initializer;
            if (!init || !ts.isAsExpression(init) || !ts.isObjectLiteralExpression(init.expression) || !ts.isTypeReferenceNode(init.type))
                continue;
            const decl = checker.getSymbolAtLocation(init.type.typeName)?.declarations?.find(ts.isInterfaceDeclaration);
            if (!decl || decl.parent !== file) continue;
            const members = new Map(decl.members.filter(ts.isPropertySignature).map((p) => [p.name.text, p]));
            modules.push({ symbol: checker.getSymbolAtLocation(variable.name), literal: init.expression, members, decl, variable });
        }
    }
    if (!modules.length) return [];
    const writes = [];
    walk(file, (node) => {
        if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken) writes.push(node);
    });
    const edits = new Map();
    const shapes = new Set();
    for (const api of modules) {
        dictionary(file, checker, api, edits, shapes);
        deferredMembers(file, checker, api, writes, edits);
        getterTypes(file, checker, api, writes, edits, shapes);
    }
    removeUnused(file, checker, shapes, edits);
    return [...edits.values()];
}
