// An enum is created in two stages. Its named rows are initialized first,
// then enumerable lookup functions are assigned to the very same object.
// Keep the original loops, order, aliases and functions, including the fact
// that a for..in also iterates over the lookup functions on a miss.
import { posix } from 'node:path';
import { ts, K, applyEdits } from './compiler.mjs';

const id = (node, name) => !!node && ts.isIdentifier(node) && node.text === name;
const field = (node, name) => !!node && ts.isPropertyAccessExpression(node) && !node.questionDotToken && id(node.expression, name);
const single = (list) => list?.length === 1 && list[0];
const local = (stmt) => single(stmt?.declarationList?.declarations);
const variable = (decl) => decl && ts.isIdentifier(decl.name) && !decl.type && decl.name.text;
const closingParen = (fn) => fn.getChildren().find((v) => v.kind === K.CloseParenToken).end;
const reserved = new Set([
    'Entry',
    'Table',
    'Lookups',
    'Member',
    'FactoryOption',
    'Record',
    'Extract',
    'ReturnType',
    'NonNullable',
    'Parameters',
    'OptionKeys'
]);
// Function.name, Function.length and inherited keys are present on methods
// too. They cannot discriminate an entry from a lookup during enumeration.
const functionFields = new Set([
    ...Object.getOwnPropertyNames(Object.prototype),
    ...Object.getOwnPropertyNames(Function.prototype),
    'prototype'
]);
const func = (fn, count) =>
    fn &&
    ts.isFunctionExpression(fn) &&
    !fn.name &&
    !fn.asteriskToken &&
    !fn.modifiers &&
    !fn.type &&
    !fn.typeParameters &&
    fn.parameters.length === count &&
    fn.parameters.every((p) => variable(p) && !p.initializer && !p.dotDotDotToken && !p.questionToken);

function primitive(node) {
    if (
        ts.isNumericLiteral(node) ||
        (ts.isPrefixUnaryExpression(node) && node.operator === K.MinusToken && ts.isNumericLiteral(node.operand))
    )
        return 'number';
    if (ts.isStringLiteral(node)) return 'string';
    if (node.kind === K.TrueKeyword || node.kind === K.FalseKeyword) return 'boolean';
}

function object(node) {
    if (!node || !ts.isObjectLiteralExpression(node)) return;
    const fields = new Map();
    for (const p of node.properties) {
        if (!ts.isPropertyAssignment(p) || !ts.isIdentifier(p.name) || p.name.text === '__proto__' || fields.has(p.name.text)) return;
        fields.set(p.name.text, p.initializer);
    }
    return fields;
}

function value(node, globals) {
    if (primitive(node) || node.kind === K.NullKeyword || id(node, 'undefined')) return true;
    if (ts.isPropertyAccessExpression(node))
        return !node.questionDotToken && ts.isIdentifier(node.expression) && globals.has(node.expression.text);
    const fields = object(node);
    return fields && [...fields.values()].every((v) => value(v, globals));
}

function lookup(fn, table, rows, globalObject) {
    if (!func(fn, 1)) return;
    const [loop, miss, extra] = fn.body.statements;
    if (extra || !miss || !ts.isReturnStatement(miss) || miss.expression?.kind !== K.NullKeyword) return;
    if (!(ts.isForInStatement(loop) || ts.isForOfStatement(loop)) || !ts.isBlock(loop.statement)) return;
    const key = variable(single(loop.initializer.declarations));
    const param = fn.parameters[0].name;
    if (!key || new Set([key, table, param.text]).size !== 3) return;
    let item = key;
    let indexed;
    let values = false;
    const body = loop.statement.statements;
    if (ts.isForInStatement(loop)) {
        if (!id(loop.expression, table) || body.length !== 2) return;
        const decl = local(body[0]);
        item = variable(decl);
        const get = decl?.initializer;
        if (
            !item ||
            [param.text, key, table].includes(item) ||
            !get ||
            !ts.isElementAccessExpression(get) ||
            get.questionDotToken ||
            !id(get.expression, table) ||
            !id(get.argumentExpression, key)
        )
            return;
        indexed = get.expression;
    } else if (ts.isCallExpression(loop.expression)) {
        const call = loop.expression;
        if (
            loop.awaitModifier ||
            body.length !== 1 ||
            call.questionDotToken ||
            !field(call.expression, 'Object') ||
            call.expression.name.text !== 'values' ||
            !globalObject?.refs.includes(call.expression.expression) ||
            !id(single(call.arguments), table)
        )
            return;
        values = true;
    } else {
        if (
            loop.awaitModifier ||
            body.length !== 1 ||
            !ts.isArrayLiteralExpression(loop.expression) ||
            !loop.expression.elements.length ||
            !loop.expression.elements.every((v) => field(v, table) && rows.has(v.name.text))
        )
            return;
    }
    const check = body.at(-1);
    if (!ts.isIfStatement(check) || check.elseStatement) return;
    const result = ts.isBlock(check.thenStatement) ? single(check.thenStatement.statements) : check.thenStatement;
    if (!result || !ts.isReturnStatement(result) || !id(result.expression, item)) return;
    let test = check.expression;
    if (values) {
        // The table can contain numeric metadata and the attached lookup
        // itself. Only an explicit object guard isolates the actual rows.
        if (!ts.isBinaryExpression(test) || test.operatorToken.kind !== K.AmpersandAmpersandToken) return;
        const guard = test.left;
        if (
            !ts.isBinaryExpression(guard) ||
            guard.operatorToken.kind !== K.EqualsEqualsEqualsToken ||
            !ts.isTypeOfExpression(guard.left) ||
            !id(guard.left.expression, item) ||
            !ts.isStringLiteral(guard.right) ||
            guard.right.text !== 'object'
        )
            return;
        test = test.right;
    }
    if (!ts.isBinaryExpression(test) || test.operatorToken.kind !== K.EqualsEqualsEqualsToken) return;
    const member = id(test.right, param.text) ? test.left : id(test.left, param.text) ? test.right : undefined;
    if (!field(member, item)) return;
    const column = member.name.text;
    if (indexed && functionFields.has(column)) return;
    const types = new Set();
    for (const row of rows.values()) {
        const literal = row.get(column);
        if (!literal || !primitive(literal)) return;
        types.add(primitive(literal));
    }
    if (types.size !== 1) return;
    return { fn, param, column, indexed, values, type: [...types][0] };
}

// The getter reads a nested default value, optionally overriding it for
// specific rows of another enum. Resolve the receiver from actual comparisons
// in sibling functions, even when the table and fields are obfuscated.
function getter(fn, globals) {
    const stmt = single(fn.body.statements);
    if (!stmt) return;
    const param = fn.parameters[0].name;
    let result = stmt;
    let test;
    if (ts.isIfStatement(stmt)) {
        const yes = single(stmt.thenStatement.statements);
        if (!yes || !ts.isReturnStatement(yes) || !yes.expression || !primitive(yes.expression)) return;
        result = single(stmt.elseStatement?.statements);
        test = stmt.expression;
    }
    if (!result || !ts.isReturnStatement(result) || !result.expression || !ts.isPropertyAccessExpression(result.expression)) return;
    const access = result.expression;
    if (access.questionDotToken || !field(access.expression, param.text)) return;
    const key = access.expression.name.text;
    const info = { param, key, property: access.name.text };
    if (!test) return info;
    if (!ts.isBinaryExpression(test) || test.operatorToken.kind !== K.AmpersandAmpersandToken || !field(test.left, param.text)) return;
    info.flag = test.left.name.text;
    if (info.flag === key) return;
    function match(node) {
        if (ts.isParenthesizedExpression(node)) return match(node.expression);
        if (!ts.isBinaryExpression(node)) return false;
        if (node.operatorToken.kind === K.BarBarToken) return match(node.left) && match(node.right);
        if (
            node.operatorToken.kind !== K.EqualsEqualsEqualsToken ||
            !field(node.left, param.text) ||
            node.left.name.text !== key ||
            !ts.isPropertyAccessExpression(node.right) ||
            !ts.isIdentifier(node.right.expression)
        )
            return false;
        const owner = node.right.expression.text;
        if (!globals.has(owner) || (info.owner && info.owner !== owner)) return false;
        info.owner = owner;
        return true;
    }
    if (match(test.right)) return info;
}

function annotateRows(rows, graph, insert) {
    const getters = new Map();
    const options = new Map();
    for (const row of rows.values()) {
        for (const [name, fn] of row) {
            if (value(fn, graph.globals)) continue;
            if (!func(fn, 1)) return false;
            const param = fn.parameters[0].name;
            const stmt = single(fn.body.statements);
            const call = stmt && ts.isReturnStatement(stmt) && stmt.expression;
            if (!call || !ts.isCallExpression(call) || call.questionDotToken || call.typeArguments) {
                const read = getter(fn, graph.globals);
                if (!read) return false;
                if (!getters.has(name)) getters.set(name, []);
                getters.get(name).push(read);
                continue;
            }
            if (field(call.expression, param.text)) {
                const args = call.arguments.map(primitive);
                if (args.some((type) => !type)) return false;
                const signature = args.map((type, n) => 'arg' + n + ': ' + type).join(', ');
                // A forwarded operation with no known packet return type is
                // generic in the reader's result, including older archives.
                const evidence = graph.expressions.get(call)?.primitive();
                const type = ['number', 'string', 'boolean', '{ high: number; low: number }'].includes(evidence) ? evidence : 'Value';
                if (type === 'Value') insert(fn.getFirstToken().end, '<Value>');
                insert(param.end, ': { ' + call.expression.name.text + '(' + signature + '): ' + type + ' }');
                insert(closingParen(fn), ': ' + type);
                continue;
            }
            const arg = single(call.arguments);
            const props = arg && object(arg);
            const key = props && single([...props]);
            if (!key || !id(key[1], param.text) || !ts.isIdentifier(call.expression) || !graph.globals.has(call.expression.text))
                return false;
            const factory = call.expression.text;
            const option = 'FactoryOption<Parameters<typeof ' + factory + ">[0], '" + key[0] + "'>";
            options.set(param, option);
        }
    }
    for (const group of getters.values()) {
        const owners = new Set(group.map((g) => g.owner).filter(Boolean));
        const flags = new Set(group.map((g) => g.flag).filter(Boolean));
        if (owners.size !== 1 || flags.size > 1 || !group.every((g) => g.key === group[0].key && g.property === group[0].property))
            return false;
        for (const { param, key, flag } of group) {
            insert(param.end, ': { ' + (flag ? flag + '?: boolean; ' : '') + key + ': ' + [...owners][0] + ' }');
        }
    }
    for (const [param, type] of options) insert(param.end, ': ' + type);
    // Coordinate factories accept numbers, copies and option bags. Distribute
    // over the union so the reader key need only exist on the option variants.
    return options.size
        ? 'type OptionKeys<T> = T extends object ? keyof T : never;\n' +
              'type FactoryOption<T, K extends OptionKeys<T>> = T extends object ? NonNullable<T[K & keyof T]> : never;'
        : '';
}

export function enumerations(file, graph, names) {
    const unit = graph.root;
    const statement = single(unit.statements);
    const decl = local(statement);
    const label = variable(decl);
    const init = decl?.initializer;
    if (
        !label ||
        reserved.has(label) ||
        statement.modifiers?.length ||
        !init ||
        !ts.isCallExpression(init) ||
        init.arguments.length ||
        !func(init.expression, 0)
    )
        return;
    const statements = init.expression.body.statements;
    const data = local(statements[0]);
    const table = variable(data);
    const result = statements.at(-1);
    if (!table || statements.length < 3 || !ts.isReturnStatement(result) || !id(result.expression, table)) return;
    const rows = object(data.initializer);
    if (!rows?.size) return;
    const metadata = new Set();
    for (const [key, row] of rows) {
        if (primitive(row)) {
            metadata.add(key);
            rows.delete(key);
            continue;
        }
        const entries = object(row);
        if (!entries?.size) return;
        rows.set(key, entries);
    }
    const aliases = new Map();
    const bindings = new Set([table]);
    const lookups = new Map();
    const access = [];
    for (const stmt of statements.slice(1, -1)) {
        const alias = local(stmt);
        if (alias) {
            const name = variable(alias);
            if (!name || bindings.has(name)) return;
            bindings.add(name);
            const fn = alias.initializer;
            if (field(fn, table) && lookups.has(fn.name.text)) access.push(fn.expression);
            else if (func(fn, 1)) aliases.set(name, fn);
            else return;
            continue;
        }
        if (!ts.isExpressionStatement(stmt) || !ts.isBinaryExpression(stmt.expression)) return;
        const { left, operatorToken, right } = stmt.expression;
        if (operatorToken.kind !== K.EqualsToken || !field(left, table)) return;
        const key = left.name.text;
        if (key === '__proto__' || rows.has(key) || metadata.has(key) || lookups.has(key)) return;
        const fn = ts.isIdentifier(right) ? aliases.get(right.text) : right;
        const method = lookup(fn, table, rows, graph.globals.get('Object'));
        if (!method || (metadata.size && !method.values) || (method.values && names.has('Object'))) return;
        if (ts.isIdentifier(right)) aliases.delete(right.text);
        lookups.set(key, method);
        access.push(left.expression);
    }
    if (aliases.size || !lookups.size) return;
    const imports = [];
    const dependencies = [];
    for (const name of graph.globals.keys()) {
        if (name === 'undefined') continue;
        if (name === 'Object' && !names.has(name) && [...lookups.values()].some((method) => method.values)) continue;
        const dep = names.get(name);
        if (!dep || name === label || reserved.has(name)) return;
        const path = posix.relative(posix.dirname(file), dep.replace(/\.(ts|js)$/, ''));
        const target = path.startsWith('.') ? path : './' + path;
        imports.push('import { ' + name + " } from '" + target + "';");
        dependencies.push(dep);
    }
    const edits = [];
    const insert = (pos, text) => edits.push([pos, pos, text]);
    const options = annotateRows(rows, graph, insert);
    if (options === false) return;
    const members = '(typeof ' + table + ')[keyof typeof ' + table + ']';
    const declarations = ['type Entry = ' + (metadata.size ? 'Extract<' + members + ', object>' : members) + ';', 'interface Lookups {'];
    const columns = new Set();
    for (const [key, method] of lookups) {
        const { fn, param, column, type, indexed } = method;
        declarations.push('    ' + key + '(key: ' + type + '): Entry | null;');
        insert(param.end, ': ' + type);
        insert(closingParen(fn), ': Entry | null');
        if (indexed) {
            columns.add(column);
            edits.push([indexed.getStart(), indexed.end, '(' + table + ' as Record<string, Member>)']);
        }
    }
    declarations.push('}', 'type Table = typeof ' + table + ' & Lookups;');
    if (columns.size) {
        const absent = [...columns].map((field) => field + '?: never').join('; ');
        declarations.push('type Member = Entry | (Lookups[keyof Lookups] & { ' + absent + ' });');
    }
    insert(statements[0].end, '\n\n    ' + declarations.join('\n    ') + '\n');
    // The initializer only has rows. Expose the added keys at the individual
    // assignments, at already validated alias reads, and on the final return.
    for (const ref of access) {
        const prefix =
            ts.isExpressionStatement(ref.parent.parent.parent) && !unit.text.slice(0, ref.getStart()).trimEnd().endsWith(';') ? ';' : '';
        edits.push([ref.getStart(), ref.end, prefix + '(' + table + ' as Table)']);
    }
    insert(result.expression.end, ' as Table');
    edits.push([statement.getStart(), statement.declarationList.getFirstToken().end, 'export const']);
    const first = lookups.keys().next().value;
    if (imports.length) imports.sort().push('');
    imports.push('export type ' + label + ' = NonNullable<ReturnType<typeof ' + label + '.' + first + '>>;');
    if (options) imports.push(options);
    return { source: imports.join('\n') + '\n\n' + applyEdits(unit.text, edits), dependencies };
}
