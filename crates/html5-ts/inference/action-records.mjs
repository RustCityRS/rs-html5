import { K, ts, walk } from './compiler.mjs';
import { importResult } from './lookup-results.mjs';

const raw = ts.skipOuterExpressions;
const assign = (n) => ts.isBinaryExpression(n) && n.operatorToken.kind === K.EqualsToken;
const replace = (n, text) => [n.getStart(), n.end, text];

function declaration(node, checker) {
    let symbol = checker.getSymbolAtLocation(node);
    if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
    return symbol?.valueDeclaration;
}

function owner(expr, checker) {
    return ts.isPropertyAccessExpression(expr) && ts.isIdentifier(expr.expression) && declaration(expr.expression, checker);
}

function scalar(type) {
    if (type.flags & ts.TypeFlags.NumberLike) return 'number';
    if (type.flags & ts.TypeFlags.StringLike) return 'string';
    if (type.flags & ts.TypeFlags.BooleanLike) return 'boolean';
}

// A registry consists of named object literal entries with a shared primitive
// core. Keep its finite keys, missing fields and later assignments intact.
function shape(decl, checker) {
    if (
        !decl ||
        !ts.isVariableDeclaration(decl) ||
        !ts.isIdentifier(decl.name) ||
        decl.type ||
        !decl.initializer ||
        !ts.isObjectLiteralExpression(decl.initializer) ||
        !(decl.parent.flags & ts.NodeFlags.Const) ||
        !decl.parent.parent.modifiers?.some((m) => m.kind === K.ExportKeyword) ||
        checker.getSymbolAtLocation(decl.name)?.declarations?.length !== 1
    )
        return;
    const rows = decl.initializer.properties,
        fields = new Map();
    if (rows.length < 2) return;
    for (const row of rows) {
        if (!ts.isPropertyAssignment(row) || !ts.isIdentifier(row.name) || !ts.isObjectLiteralExpression(row.initializer)) return;
        for (const item of row.initializer.properties) {
            if (!ts.isPropertyAssignment(item) || !ts.isIdentifier(item.name)) return;
            const key = item.name.text,
                type = scalar(checker.getTypeAtLocation(item.initializer));
            const previous = fields.get(key);
            if (!type || (previous && previous.type !== type)) return;
            fields.set(key, { type, count: (previous?.count ?? 0) + 1 });
        }
    }
    if (![...fields.values()].some((f) => f.count === rows.length)) return;
    return { decl, rows, fields, writes: [], name: decl.name.text };
}

function signature(expr) {
    const cast = ts.skipParentheses(expr);
    if (!ts.isAsExpression(cast) || !ts.isIntersectionTypeNode(cast.type)) return;
    let fn = cast.type.types[0];
    while (ts.isParenthesizedTypeNode(fn)) fn = fn.type;
    if (ts.isFunctionTypeNode(fn)) return fn;
}

// Account for chained writes such as two rows sharing a handler. Only a
// single resolved event class or interface can supply its parameter type.
function attachments(table, checker, deps) {
    const { writes, decl, name, fields } = table,
        handlers = new Map(),
        extra = new Map();
    for (const write of writes) {
        const key = write.left.name.text;
        let value = write.right;
        while (assign(value)) value = value.right;
        if (fields.has(key)) return;
        if (owner(value, checker) === decl) {
            if (handlers.has(key)) return;
            extra.set(key, name);
            continue;
        }
        if (
            extra.has(key) ||
            !ts.isArrowFunction(value) ||
            value.parameters.length !== 1 ||
            !(checker.getSignatureFromDeclaration(value)?.getReturnType().flags & ts.TypeFlags.Void)
        )
            return;
        const input = checker.getTypeAtLocation(value.parameters[0]);
        const definition = input.getSymbol()?.declarations?.find((d) => ts.isClassDeclaration(d) || ts.isInterfaceDeclaration(d));
        if (!handlers.has(key)) handlers.set(key, new Set());
        if (definition) handlers.get(key).add(definition);
    }
    if (!handlers.size) return;
    for (const [key, definitions] of handlers) {
        const [type] = definitions;
        if (definitions.size !== 1 || !type.name || type.typeParameters || type.name.text === name) return;
        const event = importResult(type, { file: decl.getSourceFile(), method: decl }, checker, deps);
        if (!event) return;
        extra.set(key, '(arg0: ' + event + ') => void');
    }
    return extra;
}

// A parameter may be passed on as more than one member of an existing
// object argument. Update only properties initialized by that same binding.
function forward(fn, index, type, checker, edits) {
    const param = fn.parameters[index];
    walk(fn.body, (n) => {
        if (!ts.isPropertyAssignment(n) || !ts.isIdentifier(n.initializer) || declaration(n.initializer, checker) !== param) return;
        const call = n.parent.parent;
        if (!ts.isCallExpression(call)) return;
        const input = signature(call.expression)?.parameters[call.arguments.indexOf(n.parent)]?.type;
        if (!input || !ts.isTypeLiteralNode(input)) return;
        const field = input.members.find((m) => ts.isPropertySignature(m) && m.name.text === n.name.text);
        if (field?.type?.kind === K.NumberKeyword) edits.push(replace(field.type, type));
    });
}

function acceptsRow(t, table, checker) {
    if (!(t.flags & ts.TypeFlags.Object)) return false;
    for (const [key, { type, count }] of table.fields) {
        const prop = checker.getTypeOfPropertyOfType(t, key);
        if (prop ? scalar(prop) !== type : count === table.rows.length) return false;
    }
    return t.getProperties().every((m) => table.fields.has(m.name));
}

function consumers(table, file, checker, edits) {
    const candidates = new Map();
    // Generated local functions can have a separate binding and initializer.
    // Gather every call in the module, including literal sentinels.
    for (const stmt of file.statements) {
        if (!ts.isExpressionStatement(stmt) || !assign(stmt.expression)) continue;
        const { left, right } = stmt.expression;
        if (!ts.isIdentifier(left) || !ts.isArrowFunction(right)) continue;
        const decl = declaration(left, checker);
        if (!decl || !ts.isVariableDeclaration(decl) || !decl.type || !ts.isFunctionTypeNode(decl.type) || decl.getSourceFile() !== file)
            continue;
        candidates.set(decl, candidates.has(decl) ? null : { decl, fn: right, calls: [], slots: new Set() });
    }
    if (!candidates.size) return;
    walk(file, (n) => {
        if (!ts.isCallExpression(n) || !ts.isIdentifier(raw(n.expression))) return;
        const local = candidates.get(declaration(raw(n.expression), checker));
        if (!local) return;
        local.calls.push(n);
        n.arguments.forEach((arg, i) => {
            if (owner(arg, checker) === table.decl && arg.expression.text === table.name) local.slots.add(i);
        });
    });
    for (const local of candidates.values()) {
        if (local?.slots.size !== 1) continue;
        const { decl, fn, calls, slots } = local;
        const [index] = slots,
            params = decl.type.parameters;
        if (params[index]?.type?.kind !== K.NumberKeyword || fn.parameters[index]?.type?.kind !== K.NumberKeyword) continue;
        const variants = new Set([table.name]);
        let optional = false;
        const valid = calls.every((call) => {
            const arg = call.arguments[index];
            if (!arg) return false;
            if (
                ts.isNumericLiteral(arg) ||
                (ts.isPrefixUnaryExpression(arg) && arg.operator === K.MinusToken && ts.isNumericLiteral(arg.operand))
            ) {
                variants.add(arg.getText());
                return true;
            }
            const value = checker.getTypeAtLocation(arg);
            return (value.isUnion() ? value.types : [value]).every((t) => {
                if (t.flags & ts.TypeFlags.Undefined) {
                    optional = true;
                    return true;
                }
                return acceptsRow(t, table, checker);
            });
        });
        if (!valid) continue;
        if (optional) variants.add('undefined');
        const type = [...variants].join(' | ');
        edits.push(replace(params[index].type, type), replace(fn.parameters[index].type, type));
        forward(fn, index, type, checker, edits);
        for (const call of calls) {
            const cast = signature(call.expression);
            if (!cast) continue;
            if (
                call.arguments.every(
                    (a, i) =>
                        i === index ||
                        (params[i] && checker.isTypeAssignableTo(checker.getTypeAtLocation(a), checker.getTypeAtLocation(params[i])))
                )
            ) {
                edits.push(replace(call.expression, raw(call.expression).getText()));
            } else if (cast.parameters[index]?.type && owner(call.arguments[index], checker) === table.decl) {
                edits.push(replace(cast.parameters[index].type, table.name));
            }
        }
    }
}

export function actionRecords(program, files) {
    const checker = program.getTypeChecker(),
        tables = new Map(),
        groups = [];
    for (const file of files) {
        if (!file.text.includes(' as ')) continue;
        walk(file, (n) => {
            if (!assign(n) || !ts.isPropertyAccessExpression(n.left)) return;
            const receiver = ts.skipParentheses(n.left.expression);
            if (!ts.isAsExpression(receiver) || !ts.isIntersectionTypeNode(receiver.type)) return;
            const decl = owner(receiver.expression, checker);
            if (!decl) return;
            if (!tables.has(decl)) tables.set(decl, shape(decl, checker));
            tables.get(decl)?.writes.push(n);
        });
    }
    for (const table of tables.values()) {
        if (!table) continue;
        const deps = new Map(),
            extra = attachments(table, checker, deps);
        if (!extra) continue;
        const { decl, rows, name, fields } = table,
            file = decl.getSourceFile();
        let text = '\n' + [...deps.values()].map((d) => 'import type { ' + d.name + " } from '" + d.path + "';\n").join('');
        text += '\nexport type ' + name + ' = {\n';
        for (const [key, { count, type }] of fields) text += 'readonly ' + key + (count === rows.length ? '' : '?') + ': ' + type + ';\n';
        for (const [key, type] of extra) text += key + '?: ' + type + ';\n';
        text += '};\n';
        const keys = rows.map((p) => 'readonly ' + p.name.text + ': ' + name + ';').join('\n');
        const start = decl.parent.parent.getFullStart();
        const changes = new Map([
            [
                file,
                [
                    [start, start, text],
                    [decl.name.end, decl.name.end, ': {\n' + keys + '\n}']
                ]
            ]
        ]);
        for (const write of table.writes) {
            const receiver = write.left.expression,
                source = write.getSourceFile();
            if (!changes.has(source)) changes.set(source, []);
            changes.get(source).push(replace(receiver, raw(receiver).getText()));
        }
        for (const target of files) {
            if (!target.text.includes(name + '.')) continue;
            const edits = changes.get(target) ?? [];
            consumers(table, target, checker, edits);
            if (edits.length) changes.set(target, edits);
        }
        for (const [file, edits] of changes) groups.push({ file, edits });
    }
    return groups;
}
