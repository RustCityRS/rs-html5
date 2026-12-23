import { ts, walk } from './compiler.mjs';

function objectMethods(file) {
    const methods = new Map();
    walk(file, (n) => {
        if (ts.isMethodDeclaration(n) && ts.isObjectLiteralExpression(n.parent)) methods.set(n.name.text, n);
    });
    return methods;
}

function contract(file, name) {
    return file.statements.find((n) => ts.isInterfaceDeclaration(n) && n.name.text === name);
}

function imported(checker, id) {
    const alias = checker.getSymbolAtLocation(id);
    if (!alias || !(alias.flags & ts.SymbolFlags.Alias)) return;
    return checker.getAliasedSymbol(alias).valueDeclaration?.getSourceFile();
}

// Follow the registry's own array from add(entry) through the direct
// lookup and the cursor. Unregistered IDs and exhausted cursors stay sparse.
export function archiveResults(program, files) {
    const file = files.find((f) => /(?:^|\/)Js5Archive\.ts$/.test(f.fileName));
    if (!file) return [];
    const checker = program.getTypeChecker();
    const vars = file.statements.filter(ts.isVariableStatement).flatMap((s) => [...s.declarationList.declarations]);
    const registry = vars.find(
        (v) =>
            v.initializer &&
            ts.isAsExpression(v.initializer) &&
            ts.isCallExpression(v.initializer.expression) &&
            ts.isIntersectionTypeNode(v.initializer.type)
    );
    if (!registry) return [];
    const factory = registry.initializer.expression.expression;
    const fields = registry.initializer.type.types.find(ts.isTypeLiteralNode);
    const set = imported(checker, factory);
    if (!fields || !set || !files.includes(set)) return [];
    const methods = objectMethods(set);
    const add = methods.get('add');
    const entry = add?.parameters[0]?.type;
    const lookup = methods.get('getByID')?.body?.statements[0]?.expression;
    if (!entry || !ts.isTypeReferenceNode(entry) || !lookup || !ts.isElementAccessExpression(lookup)) return [];
    const settings = imported(checker, entry.typeName);
    if (!settings || !files.includes(settings)) return [];
    const name = entry.typeName.getText();
    const storage = checker.getSymbolAtLocation(lookup.expression)?.valueDeclaration;
    if (!storage?.type || !ts.isArrayTypeNode(storage.type) || storage.type.elementType.kind !== ts.SyntaxKind.UnknownKeyword) return [];
    const sameStore = (n) => ts.isElementAccessExpression(n) && checker.getSymbolAtLocation(n.expression)?.valueDeclaration === storage;
    if (
        !add.body.statements.some(
            (s) =>
                ts.isExpressionStatement(s) &&
                ts.isBinaryExpression(s.expression) &&
                sameStore(s.expression.left) &&
                s.expression.right.getText() === add.parameters[0].name.getText()
        )
    )
        return [];
    const keys = new Set(['getByID']);
    for (const [key, method] of methods) {
        walk(method.body, (n) => {
            if (ts.isReturnStatement(n) && n.expression && sameStore(n.expression)) keys.add(key);
        });
    }
    for (const [key, method] of methods) {
        const last = method.body.statements.at(-1);
        if (
            last &&
            ts.isReturnStatement(last) &&
            last.expression &&
            ts.isCallExpression(last.expression) &&
            ts.isPropertyAccessExpression(last.expression.expression) &&
            keys.has(last.expression.expression.name.text)
        )
            keys.add(key);
    }
    const api = contract(set, factory.text);
    const item = contract(settings, name);
    if (!api || !item) return [];
    const setEdits = [[storage.type.getStart(), storage.type.end, '(' + name + ' | undefined)[]']];
    for (const member of api.members) {
        if (!keys.has(member.name.text) || !member.type || !ts.isFunctionTypeNode(member.type)) continue;
        const type = member.type.type;
        if (type.kind === ts.SyntaxKind.UnknownKeyword) setEdits.push([type.getStart(), type.end, name + ' | undefined']);
    }
    const edits = [];
    const settingsEdits = [];
    const consumers = [];
    const model = objectMethods(settings);
    const registered = new Set();
    const required = new Set();
    const clear = new Set();
    const target = registry.name.getText();
    const receiver = (n) => ts.isPropertyAccessExpression(n) && n.expression.getText() === target;
    const cursors = new Set();
    const aliases = new Set();
    let minimum;
    walk(file, (n) => {
        if (ts.isCallExpression(n) && receiver(n.expression) && n.expression.name.text === 'add') {
            const arg = n.arguments[0];
            if (
                arg &&
                ts.isCallExpression(arg) &&
                arg.expression.getText() === name &&
                arg.arguments[0] &&
                ts.isNumericLiteral(arg.arguments[0]) &&
                ts.isExpressionStatement(n.parent.parent) &&
                n.parent.parent.parent === file
            )
                registered.add(arg.arguments[0].text);
        }
        if (
            ts.isCallExpression(n) &&
            ts.isPropertyAccessExpression(n.expression) &&
            cursors.has(n.expression.expression.getText()) &&
            n.arguments[0]?.getText() === 'undefined'
        )
            clear.add(n.expression.name.text);
        if (!ts.isAsExpression(n)) return;
        const value = n.expression;
        if (ts.isCallExpression(value) && receiver(value.expression) && keys.has(value.expression.name.text)) {
            if (value.expression.name.text === 'getByID') {
                const id = value.arguments[0];
                if (!id || !ts.isNumericLiteral(id) || !registered.has(id.text) || !ts.isPropertyAccessExpression(n.parent.parent)) return;
                required.add(id.text);
                minimum = n.parent.parent.name.text;
                edits.push([n.parent.getStart(), n.parent.end, value.getText()]);
            } else if (ts.isVariableDeclaration(n.parent) && n.parent.type) {
                const decl = n.parent;
                cursors.add(decl.name.getText());
                if (ts.isUnionTypeNode(decl.type))
                    for (const t of decl.type.types) if (ts.isTypeReferenceNode(t)) aliases.add(t.typeName.getText());
                edits.push([decl.name.end, n.end, ' = ' + value.getText()]);
            } else if (ts.isBinaryExpression(n.parent) && cursors.has(n.parent.left.getText())) {
                edits.push([n.getStart(), n.end, value.getText()]);
            }
        } else if (ts.isIdentifier(value) && cursors.has(value.text) && ts.isUnionTypeNode(n.type)) {
            edits.push([n.parent.getStart(), n.parent.end, value.text]);
        }
    });
    if (!minimum || !required.size || !model.has(minimum)) return [];
    // Only this initialized instance is known to contain these IDs. A fresh
    // registry must continue to report undefined for arbitrary numeric keys.
    for (const id of required) edits.push([fields.members.pos, fields.members.pos, '\n getByID(id: ' + id + '): ' + name + ';']);
    for (const alias of aliases) {
        const local = contract(file, alias);
        if (local && !local.modifiers) edits.push([local.getFullStart(), local.end, '']);
    }
    for (const setter of clear) {
        const write = model.get(setter)?.body.statements[0]?.expression;
        if (!write || !ts.isBinaryExpression(write)) return [];
        const slot = checker.getSymbolAtLocation(write.left)?.valueDeclaration;
        if (!slot?.type || slot.type.kind !== ts.SyntaxKind.NumberKeyword || slot.initializer) return [];
        const widen = (type) => settingsEdits.push([type.end, type.end, ' | undefined']);
        widen(slot.type);
        for (const [key, method] of model) {
            const apiType = item.members.find((m) => m.name.text === key)?.type;
            if (!apiType || !ts.isFunctionTypeNode(apiType)) continue;
            if (key === setter) {
                widen(apiType.parameters[0].type);
                widen(method.parameters[0].type);
            }
            const first = method.body.statements[0];
            if (
                first &&
                ts.isReturnStatement(first) &&
                first.expression &&
                checker.getSymbolAtLocation(first.expression)?.valueDeclaration === slot
            ) {
                // A missing quota originally compared false against zero.
                // Preserve that result without a synthetic getter signature.
                for (const consumer of files) {
                    if (!consumer.text.includes('Js5Archive as typeof Js5Archive')) continue;
                    const uses = [];
                    walk(consumer, (comparison) => {
                        if (
                            !ts.isBinaryExpression(comparison) ||
                            comparison.operatorToken.kind !== ts.SyntaxKind.GreaterThanToken ||
                            comparison.right.getText() !== '0' ||
                            !ts.isCallExpression(comparison.left)
                        )
                            return;
                        const call = comparison.left.expression;
                        if (
                            !ts.isPropertyAccessExpression(call) ||
                            call.name.text !== key ||
                            !ts.isPropertyAccessExpression(call.expression)
                        )
                            return;
                        const field = call.expression;
                        const cast = ts.skipParentheses(field.expression);
                        if (!ts.isAsExpression(cast) || imported(checker, cast.expression) !== file) return;
                        uses.push([
                            comparison.left.getStart(),
                            comparison.left.end,
                            '(' + cast.expression.getText() + '.' + field.name.text + '.' + key + '() ?? 0)'
                        ]);
                    });
                    if (uses.length) consumers.push({ file: consumer, edits: uses });
                }
                widen(method.type);
                widen(apiType.type);
            }
        }
    }

    // These settings are captured mutable slots. Their getters do nothing
    // but return the slot, so a guarded read can be reused for arithmetic.
    function getter(key) {
        const fn = model.get(key);
        if (!fn || fn.parameters.length || fn.body.statements.length !== 1) return;
        const [stmt] = fn.body.statements;
        if (!ts.isReturnStatement(stmt) || !stmt.expression || !ts.isIdentifier(stmt.expression)) return;
        return checker.getSymbolAtLocation(stmt.expression)?.valueDeclaration;
    }
    const slot = getter(minimum);
    const signature = item.members.find((m) => m.name.text === minimum)?.type;
    if (
        !slot?.type ||
        slot.initializer ||
        slot.type.kind !== ts.SyntaxKind.NumberKeyword ||
        !signature ||
        !ts.isFunctionTypeNode(signature) ||
        !model.get(minimum).type
    )
        return [];
    for (const t of [slot.type, signature.type, model.get(minimum).type]) settingsEdits.push([t.end, t.end, ' | undefined']);
    const sizes = new Set();
    const readSize = (n) =>
        ts.isCallExpression(n) &&
        ts.isPropertyAccessExpression(n.expression) &&
        n.expression.name.text === minimum &&
        cursors.has(n.expression.expression.getText());
    walk(file, (n) => {
        if (ts.isVariableDeclaration(n) && n.initializer && readSize(n.initializer)) sizes.add(n.name.getText());
        const numericCast = ts.isAsExpression(n) && n.type.kind === ts.SyntaxKind.NumberKeyword;
        // Workers sometimes infer a numeric getter without a cast. They
        // need the same guarded read once the actual slot is optional.
        if (
            !numericCast &&
            !(readSize(n) && ts.isBinaryExpression(n.parent) && n.parent.operatorToken.kind === ts.SyntaxKind.AsteriskToken)
        )
            return;
        const value = numericCast ? ts.skipOuterExpressions(n.expression) : n;

        if (ts.isIdentifier(value) && sizes.has(value.text)) edits.push([n.getStart(), n.end, value.text]);
        if (!readSize(value)) return;
        const use = ts.findAncestor(n, ts.isIfStatement);
        if (!use || !ts.isBlock(use.parent) || !ts.isBinaryExpression(use.expression)) return;
        const priority = use.expression.left;
        if (
            !ts.isCallExpression(priority) ||
            !ts.isPropertyAccessExpression(priority.expression) ||
            priority.expression.expression.getText() !== value.expression.expression.getText() ||
            priority.arguments.length ||
            !getter(priority.expression.name.text)
        )
            return;
        const guard = use.parent.statements[use.parent.statements.indexOf(use) - 1];
        if (
            !guard ||
            !ts.isIfStatement(guard) ||
            guard.elseStatement ||
            !ts.isBlock(guard.thenStatement) ||
            guard.thenStatement.statements.length !== 1 ||
            !ts.isContinueStatement(guard.thenStatement.statements[0])
        )
            return;
        const condition = guard.expression;
        if (
            !ts.isBinaryExpression(condition) ||
            condition.operatorToken.kind !== ts.SyntaxKind.BarBarToken ||
            !ts.isBinaryExpression(condition.right) ||
            condition.right.operatorToken.kind !== ts.SyntaxKind.EqualsEqualsEqualsToken ||
            condition.right.left.getText() !== value.getText() ||
            condition.right.right.getText() !== 'undefined'
        )
            return;
        if (checker.resolveName('minimumSize', n, ts.SymbolFlags.Value, false)) return;
        edits.push(
            [condition.left.end, condition.end, ''],
            [guard.end, guard.end, '\nconst minimumSize = ' + value.getText() + ';\nif (minimumSize === undefined) { continue; }'],
            [n.getStart(), n.end, 'minimumSize']
        );
    });
    return [{ file: set, edits: setEdits }, { file: settings, edits: settingsEdits }, { file, edits }, ...consumers];
}
