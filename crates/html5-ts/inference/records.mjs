import { applyEdits, K, ts } from './compiler.mjs';

const id = (node) => (node?.kind === K.Identifier ? node.text : undefined);
const only = (block) => (block?.statements?.length === 1 ? block.statements[0] : undefined);
const assigned = (node) => node?.operatorToken?.kind === K.EqualsToken;
const indexed = (node, table, key) =>
    node?.kind === K.ElementAccessExpression && id(node.expression) === table && id(node.argumentExpression) === key;

function declaration(stmt) {
    const vars = stmt?.declarationList?.declarations;
    if (vars?.length === 1 && id(vars[0].name)) return vars[0];
}

function guard(stmt, operator) {
    const condition = stmt?.kind === K.IfStatement && stmt.expression;
    if (condition?.operatorToken?.kind === operator && id(condition.right) === 'undefined') return condition.left;
}

// Read both halves of "sample = entry[index] = { ... }". The inferred
// properties belong to the value in the table, not the table itself.
function fields(block, target, table, key, name) {
    const write = only(block)?.expression;
    if (!assigned(write) || id(write.left) !== target || !assigned(write.right) || !indexed(write.right.left, table, key)) return;
    const literal = write.right.right;
    if (!ts.isObjectLiteralExpression(literal)) return;
    const result = new Map();
    for (const member of literal.properties) {
        const field = id(member.name);
        if (!ts.isPropertyAssignment(member) || !field || field === '__proto__' || result.has(field)) return;
        const value = member.initializer;
        if (id(value) === name || ts.isNumericLiteral(value)) result.set(field, 'number');
        else if (value.kind === K.TrueKeyword || value.kind === K.FalseKeyword) result.set(field, 'boolean');
        else if (ts.isObjectLiteralExpression(value) && !value.properties.length) result.set(field, 'Record<number, number | undefined>');
        else return;
    }
    return result;
}

function lookup(fn, registry) {
    if (fn?.kind !== K.FunctionExpression || fn.parameters.length !== 2 || fn.body.statements.length !== 5) return;
    const [key, slot] = fn.parameters.map((p) => id(p.name));
    if (!key || !slot || !fn.parameters[1].questionToken || !fn.parameters.every((p) => p.type?.kind === K.NumberKeyword)) return;
    const [read, create, alias, choose, result] = fn.body.statements;
    const entry = id(declaration(read)?.name);
    const sample = declaration(alias);
    const target = id(sample?.name);
    if (!entry || !target || sample.type || !indexed(declaration(read).initializer, registry, key) || id(sample.initializer) !== entry)
        return;
    if (id(guard(create, K.EqualsEqualsEqualsToken)) !== entry || create.elseStatement) return;
    if (id(guard(choose, K.ExclamationEqualsEqualsToken)) !== slot || choose.elseStatement) return;
    const branch = only(choose.thenStatement);
    if (!indexed(guard(branch, K.ExclamationEqualsEqualsToken), entry, slot)) return;
    const reuse = only(branch.thenStatement)?.expression;
    if (!assigned(reuse) || id(reuse.left) !== target || !indexed(reuse.right, entry, slot)) return;
    if (!ts.isReturnStatement(result) || id(result.expression) !== target) return;
    const parent = fields(create.thenStatement, entry, registry, key, key);
    const child = fields(branch.elseStatement, target, entry, slot, key);
    if (!parent || !child?.size || child.size >= parent.size) return;
    for (const [field, type] of child) {
        if (parent.get(field) !== type) return;
        parent.delete(field);
    }
    return { sample, parent, child };
}

// The stop and status paths read the same table without initializing
// missing slots. Their aliases can still be undefined until the next guard.
function reader(fn, registry) {
    if (fn?.kind !== K.FunctionExpression || fn.parameters.length !== 2) return;
    const [key, slot] = fn.parameters.map((p) => id(p.name));
    if (!key || !slot) return;
    const body = fn.body.statements;
    const i = body.findIndex((s) => indexed(declaration(s)?.initializer, registry, key));
    if (i < 0) return;
    const entry = id(declaration(body[i]).name);
    const alias = declaration(body[i + 2]);
    const choose = body[i + 3];
    if (id(guard(body[i + 1], K.EqualsEqualsEqualsToken)) !== entry || !alias || alias.type || id(alias.initializer) !== entry) return;
    if (id(guard(choose, K.ExclamationEqualsEqualsToken)) !== slot) return;
    const read = only(choose.thenStatement)?.expression;
    if (assigned(read) && id(read.left) === id(alias.name) && indexed(read.right, entry, slot)) return alias;
}

function properties(values) {
    return Array.from(values, ([name, type]) => '    ' + name + ': ' + type + ';').join('\n');
}

export function records(file, source) {
    if (!/(?:^|[\\/])Profiler\.js$/.test(file) || /\bProfiler(?:Entry|Sample|Lookup)\b/.test(source)) return source;
    const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    if (sf.parseDiagnostics.length) return source;
    const stmt = sf.statements.find((s) => id(declaration(s)?.name) === 'Profiler');
    const factory = declaration(stmt)?.initializer;
    if (factory?.kind !== K.CallExpression || !ts.isFunctionExpression(factory.expression)) return source;
    const body = factory.expression.body.statements;
    const locals = body.map(declaration).filter(Boolean);
    const tables = locals.filter(
        (d) =>
            id(d.type?.typeName) === 'Record' &&
            d.type.typeArguments?.[0]?.kind === K.NumberKeyword &&
            d.initializer &&
            ts.isObjectLiteralExpression(d.initializer) &&
            !d.initializer.properties.length
    );
    if (tables.length !== 1) return source;
    const table = tables[0];
    const registry = id(table.name);
    for (const { initializer } of locals) {
        const shape = lookup(initializer, registry);
        if (!shape) continue;
        const reads = body
            .filter((s) => assigned(s.expression))
            .map((s) => reader(s.expression.right, registry))
            .filter(Boolean);
        if (!reads.length) return source;
        const before = sf.statements.find((s) => ts.isInterfaceDeclaration(s) && id(s.name) === 'ProfilerApi') ?? stmt;
        const interfaces = [
            'interface ProfilerSample {',
            properties(shape.child),
            '}',
            '',
            'interface ProfilerEntry extends ProfilerSample {',
            properties(shape.parent),
            '    [slot: number]: ProfilerSample | undefined;',
            '}',
            '',
            'interface ProfilerLookup {',
            '    (name: number): ProfilerEntry;',
            '    (name: number, slot?: number): ProfilerSample;',
            '}',
            '',
            ''
        ].join('\n');
        // The only branch that changes the result to a child is guarded
        // by slot !== undefined. With one argument the full entry returns.
        return applyEdits(source, [
            [before.getStart(), before.getStart(), interfaces],
            [table.type.getStart(), table.type.end, 'Record<number, ProfilerEntry | undefined>'],
            [shape.sample.name.end, shape.sample.name.end, ': ProfilerSample'],
            [initializer.end, initializer.end, ' as ProfilerLookup'],
            ...reads.map((d) => [d.name.end, d.name.end, ': ProfilerSample | undefined'])
        ]);
    }
    return source;
}
