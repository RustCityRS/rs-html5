import { basename, dirname, relative } from 'node:path';
import { ts, K, walk } from './compiler.mjs';

const value = ts.skipOuterExpressions;
const property = ts.isPropertyAccessExpression;
const assign = (node) => ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken;
function find(scope, predicate) {
    const results = [];
    walk(scope, (n) => {
        if (predicate(n)) results.push(n);
    });
    return results;
}
function declaration(checker, n) {
    let symbol = checker.getSymbolAtLocation(value(n));
    if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
    return symbol?.valueDeclaration;
}
function shape(file, name) {
    const decl = file.statements.find((s) => (ts.isTypeAliasDeclaration(s) || ts.isInterfaceDeclaration(s)) && s.name.text === name);
    return decl && ts.isTypeAliasDeclaration(decl) ? decl.type : decl;
}
function replace(edits, n, text) {
    if (n.getText() !== text) edits.push([n.getStart(), n.end, text]);
}
function typeImport(edits, file, source, name) {
    const path = relative(dirname(file.fileName), source.fileName).replaceAll('\\', '/').slice(0, -3);
    const from = path.startsWith('.') ? path : './' + path;
    const existing = file.statements.find((s) => ts.isImportDeclaration(s) && s.moduleSpecifier.text === from)?.importClause;
    if (existing?.namedBindings && ts.isNamedImports(existing.namedBindings)) {
        if (existing.namedBindings.elements.some((e) => e.name.text === name)) return;
        const at = existing.namedBindings.elements.end;
        edits.push([at, at, ', ' + (existing.isTypeOnly ? '' : 'type ') + name]);
    } else edits.push([0, 0, 'import type { ' + name + " } from '" + from + "';\n"]);
}

// A heterogeneous registry can only expose a precise return type for a
// verified group. Identify the key from the registration of ObjTypeList,
// not from a revision's numeric ID or a generated method/field number.
function objectLookup(files, checker, query, edit) {
    const provider = files.get('ConfigProvider'),
        table = files.get('Js5ConfigGroup'),
        entity = files.get('PathingEntity'),
        list = files.get('ObjTypeList');
    if (!provider || !table || !entity || !list || !ts.isCallExpression(query) || !property(query.expression)) return;
    const receiver = query.expression.expression,
        group = query.arguments[0];
    if (!property(receiver) || !property(group) || !property(group.expression)) return;
    const key = group.expression.name.text,
        method = query.expression.name.text;
    if (declaration(checker, group.expression.expression)?.getSourceFile() !== table) return;
    const id = declaration(checker, group);
    if (
        !id?.initializer ||
        !ts.isNumericLiteral(id.initializer) ||
        !ts.isObjectLiteralExpression(id.parent) ||
        id.parent.parent.name?.text !== key
    )
        return;
    const result = shape(list, 'ObjTypeList')?.members?.find((m) => m.name.text === 'list')?.type;
    if (!result || result.type?.getText() !== 'ObjType | null') return;
    const store = find(
        provider,
        (n) =>
            assign(n) &&
            ts.isElementAccessExpression(value(n.left)) &&
            value(n.left).argumentExpression.getText() === group.getText() &&
            declaration(checker, n.right)?.type?.getText() === 'ObjTypeList'
    );
    if (store.length !== 1) return;
    const registry = declaration(checker, value(store[0].left).expression);
    const cls = provider.statements.find((s) => ts.isClassDeclaration(s) && s.name.text === 'ConfigProvider');
    const api = cls?.members.find((m) => m.name?.text === method);
    const implementation = find(provider, (n) => ts.isMethodDeclaration(n) && n.name.text === method && n.body)[0];
    if (
        !registry ||
        !api ||
        !implementation ||
        !find(
            implementation,
            (n) =>
                ts.isElementAccessExpression(n) &&
                declaration(checker, n.expression) === registry &&
                declaration(checker, n.argumentExpression) === implementation.parameters[0]
        ).length
    )
        return;
    const roles = find(
        entity,
        (n) =>
            ts.isPropertySignature(n) &&
            n.name.text === receiver.name.text &&
            n.type?.members?.length === 1 &&
            n.type.members[0].name.text === method
    );
    if (!roles.length) return;
    const specific = '(arg0: typeof ' + group.getText() + ', arg1: number)';
    // Only the immutable group ID needs literal precision for overload resolution.
    edit(table).push([id.initializer.end, id.initializer.end, ' as const']);
    for (const role of roles)
        replace(
            edit(entity),
            role.type,
            '{ ' + method + specific + ': ObjType | null; ' + method + '(arg0: number, arg1: number): unknown; }'
        );
    typeImport(edit(entity), entity, files.get('ObjType'), 'ObjType');
    return true;
}

function wearOptions(file, obj, source, edit, checker) {
    if (!ts.isTypeLiteralNode(source.type) || source.type.members.length !== 4) return;
    const types = new Map();
    for (const member of source.type.members) {
        const getter = find(obj, (n) => ts.isMethodDeclaration(n) && n.name.text === member.name.text && n.body)[0];
        if (!getter?.type || getter.body.statements.length !== 1) return;
        const ret = getter.body.statements[0];
        if (!ts.isReturnStatement(ret) || !ret.expression) return;
        const expr = ret.expression;
        if (
            ts.isBinaryExpression(expr) &&
            expr.operatorToken.kind === K.QuestionQuestionToken &&
            checker.typeToString(checker.getTypeAtLocation(expr.right)) === 'ObjWearModels'
        ) {
            types.set(member.name.text, 'ObjWearModels');
            replace(edit(obj), getter.type, 'ObjWearModels');
        } else if (property(expr) && expr.expression.kind === K.ThisKeyword && getter.type.getText() === 'number[] | null')
            types.set(member.name.text, 'number[] | null');
        else return;
    }
    const api = shape(file, 'ObjTypeCustomisation');
    const edits = edit(file);
    const result = api?.members.find((m) => m.type?.type?.kind === K.BooleanKeyword);
    if (!result?.type.parameters[0]) return;
    const equal = result.name.text;
    replace(edits, result.type.parameters[0].type, 'ObjTypeCustomisation');
    for (const member of api.members) if (types.has(member.name.text)) replace(edits, member.type.type, types.get(member.name.text));
    typeImport(edits, file, obj, 'ObjType');
    replace(edits, source.type, 'ObjType | undefined');
    const models = new Set();
    for (const local of find(
        file,
        (n) => ts.isVariableDeclaration(n) && n.type?.getText() === 'ObjWearModels | null' && n.initializer?.kind === K.NullKeyword
    )) {
        models.add(local);
        edits.push([local.type.getStart(), local.end, 'ObjWearModels']);
    }
    if (models.size !== 2) return;
    for (const n of find(file, ts.isNonNullExpression))
        if (models.has(declaration(checker, n.expression)) && !ts.isAsExpression(n.parent.parent))
            edits.push([n.expression.end, n.end, '']);
    for (const n of find(file, ts.isAsExpression)) {
        const raw = value(n);
        if (ts.isCallExpression(raw) && property(raw.expression) && types.has(raw.expression.name.text)) {
            const access = ts.isParenthesizedExpression(n.parent) ? n.parent.parent : n.parent;
            if (property(access) && access.name.text === 'slice') {
                const guard = ts.findAncestor(n, ts.isIfStatement);
                if (
                    !guard ||
                    !ts.isBinaryExpression(guard.expression) ||
                    guard.expression.left.getText() !== raw.getText() ||
                    guard.thenStatement.statements?.length !== 1
                )
                    return;
                const statement = guard.thenStatement.statements[0].expression;
                if (!statement || !assign(statement) || !ts.isIdentifier(statement.left)) return;
                replace(edits, guard, statement.left.text + ' = ' + raw.getText() + '?.slice(0) ?? null;');
            } else replace(edits, ts.isParenthesizedExpression(n.parent) ? n.parent : n, raw.getText());
        } else if (
            ts.isIdentifier(raw) &&
            ts.isParenthesizedExpression(n.parent) &&
            property(n.parent.parent) &&
            n.parent.parent.name.text === 'clone'
        ) {
            replace(edits, n.parent, raw.getText());
        } else if (property(raw) && raw.name.text === equal && models.has(declaration(checker, raw.expression))) {
            replace(edits, n.parent, value(raw.expression).getText() + '.' + equal);
        }
    }
    for (const n of find(
        file,
        (n) =>
            ts.isVariableDeclaration(n) &&
            n.initializer &&
            ts.isArrowFunction(n.initializer) &&
            n.initializer.type?.kind === K.BooleanKeyword
    )) {
        for (const p of n.initializer.parameters)
            if (p.type && /^(?:unknown|number)\[\]/.test(p.type.getText())) replace(edits, p.type, 'number[] | null');
    }
    for (const v of find(file, (n) => ts.isVariableDeclaration(n) && n.type?.getText() === 'unknown[] | null'))
        replace(edits, v.type, 'number[] | null');
    return true;
}

function playerEquipment(files, checker) {
    const player = files.get('PlayerEntity'),
        obj = files.get('ObjType'),
        factory = files.get('ObjTypeCustomisation');
    if (!player || !obj || !factory) return [];
    const [call, more] = find(player, (n) => ts.isCallExpression(n) && value(n.expression).getText() === 'ObjTypeCustomisation');
    if (
        !call ||
        more ||
        !ts.isAsExpression(ts.skipParentheses(call.expression)) ||
        !call.arguments[0] ||
        !ts.isObjectLiteralExpression(call.arguments[0]) ||
        declaration(checker, call.expression)?.getSourceFile() !== factory
    )
        return [];
    const method = ts.findAncestor(call, ts.isMethodDeclaration);
    const options = shape(factory, 'ObjTypeCustomisationOptions');
    const source = options?.members?.find((m) => m.name.text !== 'packet');
    if (!source || !method || !ts.isBinaryExpression(call.parent)) return [];
    const props = call.arguments[0].properties;
    const field = props.find((p) => p.name.text === source.name.text)?.initializer;
    const extra = props.find((p) => p.name.text !== source.name.text && p.name.text !== 'packet');
    if (!field || !extra || !ts.isElementAccessExpression(field) || !ts.isElementAccessExpression(extra.initializer)) return [];
    const inputs = declaration(checker, field.expression),
        slots = declaration(checker, extra.initializer.expression);
    const lhs = value(call.parent.left);
    const output = ts.isElementAccessExpression(lhs) && declaration(checker, lhs.expression);
    if (
        ![inputs, slots, output].every(
            (v) =>
                v?.initializer &&
                ts.isNewExpression(v.initializer) &&
                v.initializer.expression.getText() === 'Array' &&
                v.initializer.typeArguments?.length === 1
        )
    )
        return [];
    const stores = find(method, (n) => assign(n) && ts.isElementAccessExpression(value(n.left)));
    const target = (n, array) => declaration(checker, value(n.left).expression) === array;
    const [store, other] = stores.filter((s) => target(s, inputs));
    if (!store || other) return [];
    const item = declaration(checker, store.right);
    const writes = stores.filter((s) => target(s, slots) && ts.isObjectLiteralExpression(s.right));
    if (!item?.initializer || writes.length !== 2 || !writes.every((s) => s.right.properties.length === 1)) return [];
    const changes = new Map();
    const edit = (file) => {
        if (!changes.has(file)) changes.set(file, []);
        return changes.get(file);
    };
    if (!objectLookup(files, checker, item.initializer, edit) || !wearOptions(factory, obj, source, edit, checker)) return [];
    const edits = edit(player);
    const equip = writes.map((s) => '{ ' + s.right.properties[0].name.getText() + ': number }').join(' | ') + ' | undefined';
    for (const n of writes) replace(edits, n.left, value(n.left).getText());
    replace(edits, slots.initializer.typeArguments[0], equip);
    replace(edits, inputs.initializer.typeArguments[0], 'ObjType | undefined');
    replace(edits, output.initializer.typeArguments[0], 'ObjTypeCustomisation | undefined');
    const length = slots.initializer.arguments?.[0];
    if (!length || !property(length) || length.name.text !== 'length' || !ts.isIdentifier(value(length.expression))) return [];
    for (const v of [inputs, output]) {
        const size = v.initializer.arguments?.[0];
        if (
            !size ||
            !property(size) ||
            size.name.text !== 'length' ||
            declaration(checker, size.expression) !== declaration(checker, length.expression)
        )
            return [];
        replace(edits, size, length.getText());
    }
    typeImport(edits, player, obj, 'ObjType');
    edit(factory).push([source.end, source.end, '\n' + extra.name.text + ': ' + equip + ';']);
    replace(edits, call.expression, value(call.expression).getText());
    for (const n of find(method, ts.isAsExpression))
        if (declaration(checker, n.expression) === item && ts.isParenthesizedExpression(n.parent)) replace(edits, n.parent, item.name.text);
    const methods = new Set([method.name.text]);
    for (const n of find(
        player,
        (n) =>
            ts.isCallExpression(n) &&
            property(n.expression) &&
            n.expression.expression.kind === K.ThisKeyword &&
            n.expression.name.text === method.name.text
    )) {
        const parent = ts.findAncestor(n, ts.isMethodDeclaration);
        if (parent) methods.add(parent.name.text);
    }
    for (const m of find(player, (n) => ts.isMethodDeclaration(n) && methods.has(n.name.text))) {
        const packet = m.parameters.find((p) => p.type?.getText() === 'Packet | undefined');
        if (!packet) continue;
        replace(edits, packet.type, 'Packet');
        if (m.body)
            for (const n of find(m.body, ts.isNonNullExpression))
                if (declaration(checker, n.expression) === packet) edits.push([n.expression.end, n.end, '']);
    }
    return [...changes].map(([file, edits]) => ({ file, edits }));
}

// Missing options are safe only when the implementation first checks for
// their presence. Check actual parameter bindings so a nested callback with
// the same generated parameter name cannot provide false evidence.
function optionReads(checker, fn, key) {
    return find(fn.body, (n) => property(n) && n.name.text === key && declaration(checker, n.expression) === fn.parameters[0]);
}

function guarded(refs) {
    const test = (n) =>
        ts.isBinaryExpression(n) &&
        n.operatorToken.kind === K.ExclamationEqualsEqualsToken &&
        refs.includes(n.left) &&
        n.right.getText() === 'undefined';
    const positive = (n) =>
        test(n) ||
        (ts.isBinaryExpression(n) && n.operatorToken.kind === K.AmpersandAmpersandToken && (positive(n.left) || positive(n.right)));
    return (
        refs.length &&
        refs.every(
            (r) =>
                test(r.parent) ||
                ts.findAncestor(
                    r,
                    (n) => ts.isIfStatement(n) && positive(n.expression) && r.pos >= n.thenStatement.pos && r.end <= n.thenStatement.end
                )
        )
    );
}

function indexedRead(refs) {
    return (
        refs.length &&
        refs.every((ref) => {
            const access = ref.parent;
            if (property(access) && access.name.text === 'length') return true;
            if (
                ts.isBinaryExpression(access) &&
                access.operatorToken.kind === K.ExclamationEqualsEqualsToken &&
                access.right.getText() === 'undefined'
            )
                return true;
            if (!ts.isElementAccessExpression(access) || access.expression !== ref) return false;
            const owner = access.parent;
            return (
                !(ts.isBinaryExpression(owner) && ts.isAssignmentOperator(owner.operatorToken.kind) && owner.left === access) &&
                !ts.isDeleteExpression(owner) &&
                !ts.isPostfixUnaryExpression(owner) &&
                !ts.isPrefixUnaryExpression(owner)
            );
        })
    );
}

function optionChanges(decl, calls, checker) {
    const file = decl.getSourceFile(),
        fn = decl.initializer;
    const options = shape(file, fn.parameters[0].type.getText());
    if (!options?.members?.length || options.members.some((m) => !ts.isPropertySignature(m) || !m.type || !ts.isIdentifier(m.name)))
        return [];
    const byName = new Map(options.members.map((m) => [m.name.text, m]));
    const optional = new Set(),
        typed = new Set(),
        edits = [];
    const result = checker.getTypeAtLocation(decl.name).getCallSignatures()[0]?.getReturnType();
    if (!result || result.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)) return [];
    for (const call of calls) {
        const asserted = checker.getTypeAtLocation(call);
        if (!checker.isTypeAssignableTo(result, asserted) || !checker.isTypeAssignableTo(asserted, result)) return [];
        const given = new Set();
        for (const p of call.arguments[0].properties) {
            if (!ts.isPropertyAssignment(p) || !ts.isIdentifier(p.name) || ts.isFunctionLike(p.initializer)) return [];
            const field = byName.get(p.name.text);
            if (!field) return [];
            given.add(field);
            const expected = checker.getTypeFromTypeNode(field.type);
            const actual = checker.getTypeAtLocation(p.initializer);
            if (checker.isTypeAssignableTo(actual, expected)) continue;
            if (
                field.type.getText() === 'number[]' &&
                actual.getSymbol()?.name === 'Uint32Array' &&
                indexedRead(optionReads(checker, fn, p.name.text))
            ) {
                typed.add(field);
            } else return [];
        }
        for (const field of options.members) if (!field.questionToken && !given.has(field)) optional.add(field);
    }
    for (const field of optional) {
        if (!guarded(optionReads(checker, fn, field.name.text))) return [];
        edits.push([field.name.end, field.name.end, '?']);
    }
    for (const field of typed) replace(edits, field.type, 'number[] | Uint32Array');
    return [
        { file, edits },
        ...calls.map((call) => ({
            file: call.getSourceFile(),
            edits: [[call.expression.getStart(), call.expression.end, value(call.expression).getText()]]
        }))
    ];
}

function objectCalls(files, checker) {
    const byFactory = new Map();
    for (const file of files) {
        if (!file.text.includes('ReturnType')) continue;
        walk(file, (n) => {
            if (!ts.isCallExpression(n) || n.questionDotToken || n.arguments.length !== 1 || !ts.isObjectLiteralExpression(n.arguments[0]))
                return;
            const callee = ts.skipParentheses(n.expression);
            if (!ts.isAsExpression(callee) || !ts.isIdentifier(callee.expression) || !ts.isIntersectionTypeNode(callee.type)) return;
            const decl = declaration(checker, callee.expression);
            const fn = decl?.initializer;
            if (
                !fn ||
                !ts.isArrowFunction(fn) ||
                !ts.isBlock(fn.body) ||
                fn.typeParameters ||
                fn.parameters.length !== 1 ||
                !fn.parameters[0].type
            )
                return;
            if (fn.parameters[0].type.getText() !== decl.name.text + 'Options' || decl.name.text === 'ObjTypeCustomisation') return;
            if (
                !shape(decl.getSourceFile(), decl.name.text) ||
                !callee.type.types.some((t) => ts.isTypeQueryNode(t) && declaration(checker, t.exprName) === decl)
            )
                return;
            if (!byFactory.has(decl)) byFactory.set(decl, []);
            byFactory.get(decl).push(n);
        });
    }
    return [...byFactory].flatMap(([decl, calls]) => optionChanges(decl, calls, checker));
}

export function callableFactories(program, files) {
    const modules = new Map(files.map((file) => [basename(file.fileName, '.ts'), file]));
    const checker = program.getTypeChecker();
    const merged = new Map();
    for (const { file, edits } of [...playerEquipment(modules, checker), ...objectCalls(files, checker)]) {
        if (!edits.length) continue;
        if (!merged.has(file)) merged.set(file, []);
        merged.get(file).push(...edits);
    }
    return [...merged].map(([file, edits]) => ({ file, edits }));
}
