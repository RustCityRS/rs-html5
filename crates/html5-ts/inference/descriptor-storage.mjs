import { K, ts, walk, parameters } from './compiler.mjs';

const raw = ts.skipOuterExpressions;
const assignment = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;

function binding(checker, expr) {
    const node = raw(expr);
    const sym = checker.getSymbolAtLocation(ts.isPropertyAccessExpression(node) ? node.name : node);
    return (sym?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym)?.valueDeclaration;
}

function tag(checker, node, seen = new Set()) {
    node = raw(node);
    if (ts.isLiteralExpression(node)) return node.getText();
    if (!ts.isIdentifier(node) && !ts.isPropertyAccessExpression(node)) return;
    const decl = binding(checker, node);
    if (!decl || seen.has(decl)) return;
    seen.add(decl);
    if (!decl.initializer || ts.isObjectLiteralExpression(decl.initializer)) return decl;
    return tag(checker, decl.initializer, seen);
}

function numericView(checker, node) {
    const type = checker.getTypeAtLocation(node).getNonNullableType();
    const index = checker.getIndexTypeOfType(type, ts.IndexKind.Number);
    if (!index || !(index.flags & ts.TypeFlags.Number)) return;
    if (checker.isArrayType(type)) return 'number[]';
    const sym = type.getSymbol();
    if (sym?.declarations?.every((d) => d.getSourceFile().isDeclarationFile) && /Array$/.test(sym.name)) return sym.name;
}

// Match the for-in iteration, the indexed row and its unconditional
// numeric offset. Each storage assignment must be guarded by the row's
// discriminator. Derive the view from the value actually assigned.
function mutations(loop, param, checker) {
    if (!ts.isIdentifier(loop.expression) || binding(checker, loop.expression) !== param || !ts.isBlock(loop.statement)) return;
    const key = ts.isVariableDeclarationList(loop.initializer) ? loop.initializer.declarations[0] : binding(checker, loop.initializer);
    if (!key) return;
    const rows = loop.statement.statements
        .flatMap((s) => (ts.isVariableStatement(s) ? s.declarationList.declarations : []))
        .filter((d) => {
            const value = d.initializer;
            return (
                value &&
                ts.isElementAccessExpression(value) &&
                binding(checker, value.expression) === param &&
                binding(checker, value.argumentExpression) === key
            );
        });
    if (rows.length !== 1) return;
    const row = (n) =>
        ts.isPropertyAccessExpression(n) && ts.isIdentifier(n.name) && binding(checker, n.expression) === rows[0] ? n.name.text : undefined;
    const offsets = new Set(),
        cases = new Map();
    let storage, discriminator;
    for (const statement of loop.statement.statements) {
        if (ts.isExpressionStatement(statement) && assignment(statement.expression)) {
            const name = row(statement.expression.left);
            if (name && checker.getTypeAtLocation(statement.expression.right).flags & ts.TypeFlags.NumberLike) offsets.add(name);
        }
        let branch = statement;
        while (branch && ts.isIfStatement(branch)) {
            const condition = branch.expression;
            if (!ts.isBinaryExpression(condition) || condition.operatorToken.kind !== K.EqualsEqualsEqualsToken || !row(condition.left))
                break;
            const body = branch.thenStatement;
            const stmt = ts.isBlock(body) && body.statements.length === 1 ? body.statements[0] : body;
            if (!ts.isExpressionStatement(stmt) || !assignment(stmt.expression)) break;
            const name = row(stmt.expression.left),
                view = numericView(checker, stmt.expression.right),
                source = tag(checker, condition.right);
            if (!name || !view || !source) break;
            if ((storage && storage !== name) || (discriminator && discriminator !== row(condition.left)) || cases.has(source)) return;
            storage = name;
            discriminator = row(condition.left);
            cases.set(source, view);
            branch = branch.elseStatement;
        }
    }
    if (cases.size && offsets.size === 1) return { offset: [...offsets][0], storage, discriminator, cases };
}

function layout(table, mutation, checker) {
    const tags = new Set(),
        views = new Set();
    for (const property of table.initializer.properties) {
        if (!ts.isPropertyAssignment(property) || !ts.isObjectLiteralExpression(property.initializer)) return;
        const row = property.initializer;
        if (
            row.properties.some(
                (p) => !ts.isPropertyAssignment(p) || !ts.isIdentifier(p.name) || [mutation.storage, mutation.offset].includes(p.name.text)
            )
        )
            return;
        const value = row.properties.find((p) => p.name.text === mutation.discriminator)?.initializer;
        if (!value) return;
        const view = mutation.cases.get(tag(checker, value));
        if (!view) return;
        views.add(view);
        tags.add((ts.isLiteralExpression(value) ? '' : 'typeof ') + value.getText());
    }
    if (tags.size) return { ...mutation, tag: [...tags].join(' | '), view: [...views].join(' | ') };
}

// Descriptor literals exist before their storage has been bound. Preserve
// that distinction in their shape and require the registered fields only
// where the original accessor unconditionally indexes the underlying view.
function accessor(checker, method, entry) {
    const [param] = parameters(method);
    if (!param?.type || !ts.isTypeLiteralNode(param.type) || param.type.members.length !== 2 || method.body.statements.length !== 1) return;
    const { offset, storage, discriminator, tag, view } = entry.schema;
    const edits = [[param.type.getStart() + 1, param.type.getStart() + 1, '\n' + discriminator + ': ' + tag + ';\n']];
    for (const member of param.type.members) {
        if (!ts.isPropertySignature(member) || !member.type || member.questionToken || !ts.isIdentifier(member.name)) return;
        if (member.name.text === storage) edits.push([member.name.end, member.type.end, '?: ' + view]);
        else if (member.name.text === offset && member.type.kind === K.NumberKeyword) edits.push([member.name.end, member.name.end, '?']);
        else return;
    }
    const stmt = method.body.statements[0];
    const expr =
        ts.isExpressionStatement(stmt) && assignment(stmt.expression)
            ? stmt.expression.left
            : ts.isReturnStatement(stmt)
              ? stmt.expression
              : undefined;
    if (!expr || !ts.isElementAccessExpression(expr)) return;
    const accesses = [];
    walk(expr, (n) => {
        if (ts.isPropertyAccessExpression(n) && binding(checker, n.expression) === param) accesses.push(n);
    });
    if (accesses.length !== 2 || accesses[0] !== expr.expression || accesses[0].name.text !== storage || accesses[1].name.text !== offset)
        return;
    for (const access of accesses) edits.push([access.end, access.end, '!']);
    for (const [call, target] of entry.calls) edits.push([call.expression.getStart(), call.expression.end, target.getText()]);
    return { file: method.getSourceFile(), edits };
}

// Only a constructor registration establishes the layout for all instance
// accesses. A lazy registration is valid when its cached result is the
// only write that can make the setup condition false.
function registration(call, checker) {
    const ctor = ts.findAncestor(call, ts.isConstructorDeclaration);
    if (!ctor) return;
    const first = ctor.body.statements[0];
    if (ts.isExpressionStatement(first) && raw(first.expression) === call) return ctor.parent;
    if (!ts.isIfStatement(first) || first.elseStatement || !ts.isBlock(first.thenStatement)) return;
    const test = first.expression;
    if (
        !ts.isBinaryExpression(test) ||
        test.operatorToken.kind !== K.EqualsEqualsEqualsToken ||
        !ts.isIdentifier(test.left) ||
        test.right.getText() !== 'undefined'
    )
        return;
    const flag = binding(checker, test.left);
    if (!flag || !ts.isVariableDeclaration(flag) || (flag.initializer && flag.initializer.getText() !== 'undefined')) return;
    const store = call.parent;
    if (
        !assignment(store) ||
        store.right !== call ||
        binding(checker, store.left) !== flag ||
        !ts.isExpressionStatement(store.parent) ||
        store.parent.parent !== first.thenStatement
    )
        return;
    let other = false;
    walk(ctor.getSourceFile(), (n) => {
        if (ts.isIdentifier(n) && n.text === test.left.text && n !== store.left && ts.isAssignmentTarget(n) && binding(checker, n) === flag)
            other = true;
    });
    if (!other) return ctor.parent;
}

export function descriptorStorage(program, files) {
    const checker = program.getTypeChecker(),
        producers = new Map();
    for (const file of files) {
        if (!file.text.includes(' in ')) continue;
        walk(file, (loop) => {
            if (!ts.isForInStatement(loop)) return;
            const param = binding(checker, loop.expression);
            if (!param || !ts.isParameter(param)) return;
            const fn = param.parent;
            const source = ts.isMethodDeclaration(fn) ? fn : assignment(fn.parent) ? binding(checker, fn.parent.left) : fn.parent;
            if (!source) return;
            const result = mutations(loop, param, checker);
            if (result) producers.set(source, { ...result, index: parameters(fn).indexOf(param) });
        });
    }
    if (!producers.size) return [];
    const changes = [];
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        const tables = new Map(),
            calls = [];
        walk(file, (n) => {
            if (!ts.isCallExpression(n)) return;
            const target = raw(n.expression);
            if (!ts.isPropertyAccessExpression(target)) return;
            const producer = producers.get(binding(checker, target));
            if (producer && n.arguments[producer.index]) {
                const table = binding(checker, n.arguments[producer.index]);
                if (
                    !table ||
                    !ts.isVariableDeclaration(table) ||
                    !table.initializer ||
                    !ts.isObjectLiteralExpression(table.initializer) ||
                    table.getSourceFile() !== file
                )
                    return;
                const schema = layout(table, producer, checker);
                const owner = registration(n, checker);
                if (schema && owner) tables.set(table, { ...schema, owner });
            }
            if (target.expression.kind === K.ThisKeyword && ts.isAsExpression(ts.skipParentheses(n.expression))) calls.push([n, target]);
        });
        if (!tables.size) continue;
        const consumers = new Map();
        for (const [call, target] of calls) {
            const arg = call.arguments[0];
            if (!arg || !ts.isPropertyAccessExpression(arg)) continue;
            const schema = tables.get(binding(checker, arg.expression));
            if (!schema) continue;
            const method = binding(checker, target);
            if (!method || !ts.isMethodDeclaration(method) || !method.body || method.getSourceFile() !== file) continue;
            if (!consumers.has(method)) consumers.set(method, { schema, calls: [] });
            const entry = consumers.get(method);
            if (entry.schema !== schema) entry.conflict = true;
            entry.calls.push([call, target]);
        }
        for (const [method, entry] of consumers) {
            if (entry.conflict) continue;
            const change = accessor(checker, method, entry);
            if (change) changes.push(change);
        }
    }
    return changes;
}
