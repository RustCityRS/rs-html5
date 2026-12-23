import { ts, K, applyEdits, walk } from './compiler.mjs';
import { Constraints } from './constraints.mjs';
import { lexical } from './locals.mjs';
import { matrix } from './matrix.mjs';
import { enumerations } from './enumerations.mjs';
import { analyzePrototypes } from './prototype.mjs';
import { runtimeTypes } from './link.mjs';
import { posix } from 'node:path';

const union = (values) => {
    const types = [...new Set(values)];
    if (types.includes('unknown')) return 'unknown';
    return types.map((t) => (types.length > 1 && t.includes('=>') ? '(' + t + ')' : t)).join(' | ');
};

const typeName = (name) => name[0].toUpperCase() + name.slice(1);
const primitives = new Set(['string', 'number', 'boolean', 'bigint', 'undefined', 'null', 'void']);

function signature(slot, depth = 0, seen = new Set()) {
    if (slot?.flagType) return slot.flagType;
    if (!slot || depth > 5 || seen.has(slot)) {
        return 'unknown';
    }
    const enclosing = new Set(seen);
    enclosing.add(slot);
    const nested = (s) => signature(s, depth + 1, enclosing);
    const types = new Set(slot.types);
    if (
        !types.size &&
        slot.key &&
        /^(getID|getFlags|getSize|getWorldID|getRank|g[1-6]s?)$/.test(slot.key) &&
        !slot.calls.length &&
        !slot.functions.size
    ) {
        types.add('number');
    }
    if (
        ![...types].some((t) => t !== 'undefined' && t !== 'null') &&
        slot.uses.size === 1 &&
        !slot.record &&
        !slot.functions.size &&
        !slot.calls.length &&
        ((!slot.element && !slot.fields.size) || slot.uses.has('string') || slot.uses.has('ArrayBuffer'))
    ) {
        types.add(slot.uses.values().next().value);
    }
    if (![...types].some((t) => t !== 'undefined' && t !== 'null')) {
        if (slot.element && !slot.record) {
            const entry = nested(slot.element);
            const item = ['null', 'undefined'].includes(entry) ? 'unknown' : entry;
            if (slot.dictionary) {
                types.add('Record<string, ' + item + '>');
            } else {
                types.add((item.includes(' ') ? '(' + item + ')' : item) + '[]');
            }
        } else if (slot.functions.size === 1) {
            const fn = slot.functions.values().next().value;
            const params = fn.params.map(
                (arg, i) => fn.node.parameters[i].name.text + (fn.params.slice(i).some(requiredParameter) ? '' : '?') + ': ' + nested(arg)
            );
            types.add('(' + params.join(', ') + ') => ' + nested(fn.returned));
        } else if (slot.calls.length) {
            const len = Math.max(...slot.calls.map((c) => c.args.length));
            const params = [];
            for (let i = 0; i < len; i++) {
                const args = slot.calls.map((c) => c.args[i]);
                const values = new Set(args.filter(Boolean).map(nested));
                const param = 'arg' + i + (args.includes(undefined) ? '?' : '');
                params.push(param + ': ' + union(values));
            }
            const returning = new Set(slot.calls.map((c) => nested(c.result)));
            types.add('(' + params.join(', ') + ') => ' + union(returning));
        } else if (slot.fields.size) {
            const members = [];
            for (const [key, field] of slot.fields) {
                if (!key || !/^[$\w]+$/.test(key)) {
                    continue;
                }
                members.push(key + ': ' + nested(field));
            }
            types.add('{ ' + members.join('; ') + ' }');
        } else if (slot.inputs.size === 1) {
            const other = slot.inputs.values().next().value;
            if (other.record || other.element || other.fields.size) {
                types.add(nested(other));
            }
        }
    }
    if (slot.deferred && [...types].every((t) => ['null', 'undefined'].includes(t))) return 'unknown';
    if (!types.size || types.has('unknown')) {
        return 'unknown';
    }
    return union(types);
}

// Some factories store a flag and the function that reads it in the same
// binding. The published function can return itself until the next flag
// write. Only the immediately following property assignment is known to
// capture the function, regardless of later writes to the binding.
function recursiveFlags(graph, label, insert) {
    let alias;
    for (const [decl, slot] of graph.bindings) {
        if (
            !ts.isVariableDeclaration(decl) ||
            decl.type ||
            !ts.isIdentifier(decl.name) ||
            slot.functions.size !== 1 ||
            slot.types.size !== 1 ||
            !slot.types.has('boolean')
        )
            continue;
        const fn = slot.functions.values().next().value;
        const node = fn.node;
        if (
            !ts.isFunctionExpression(node) ||
            node.asteriskToken ||
            node.modifiers?.length ||
            node.parameters.length ||
            node.body.statements.length !== 1 ||
            !ts.isReturnStatement(node.body.statements[0]) ||
            graph.expressions.get(node.body.statements[0].expression) !== slot
        )
            continue;
        const value = graph.expressions.get(node);
        if (![...slot.inputs].every((input) => input === value || (input.primitive() === 'boolean' && !input.functions.size))) continue;
        const write = node.parent;
        if (
            !ts.isBinaryExpression(write) ||
            write.operatorToken.kind !== K.EqualsToken ||
            write.right !== node ||
            graph.expressions.get(write.left) !== slot ||
            !ts.isExpressionStatement(write.parent) ||
            !ts.isBlock(write.parent.parent)
        )
            continue;
        const block = write.parent.parent.statements;
        const next = block[block.indexOf(write.parent) + 1];
        if (!next || !ts.isExpressionStatement(next)) continue;
        const copy = next.expression;
        if (
            !ts.isBinaryExpression(copy) ||
            copy.operatorToken.kind !== K.EqualsToken ||
            !ts.isPropertyAccessExpression(copy.left) ||
            !ts.isIdentifier(copy.left.expression) ||
            graph.expressions.get(copy.right) !== slot
        )
            continue;
        const property = graph.expressions.get(copy.left);
        if (property?.inputs.size !== 1 || !property.inputs.has(slot)) continue;
        if (!alias) {
            alias = label + 'Flag';
            while (graph.root.text.includes(alias)) alias += 'Value';
            insert(0, 'type ' + alias + ' = boolean | (() => ' + alias + ');\n\n');
        }
        slot.flagType = fn.returned.flagType = alias;
        property.flagType = '() => ' + alias;
    }
}

function requiredParameter(slot) {
    if (!slot.refs.length || slot.omitted) {
        return false;
    }
    return !slot.refs.some((ref) => {
        const p = ref.parent;
        return (
            ts.isBinaryExpression(p) &&
            p.left === ref &&
            ts.isIdentifier(p.right) &&
            p.right.text === 'undefined' &&
            [K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken].includes(p.operatorToken.kind)
        );
    });
}

function moduleName(sf) {
    const decl = sf.statements.find((s) => ts.isVariableStatement(s))?.declarationList.declarations[0];
    return decl?.name?.text;
}

function isFreshObject(decl) {
    return decl.initializer && ts.isObjectLiteralExpression(decl.initializer) && !decl.initializer.properties.length;
}

// Readers often use the same packet operations in a different order. Sort
// property signatures only for comparison. Keep the first spelling and
// field order for output, and leave overloads and argument lists ordered.
function interfaceShape(type) {
    const source = ts.createSourceFile('shape.ts', 'type Shape = ' + type, ts.ScriptTarget.Latest, false, ts.ScriptKind.TS);
    const body = source.statements[0]?.type;
    if (source.parseDiagnostics.length || !body || !ts.isTypeLiteralNode(body)) return;
    function key(node) {
        if (!ts.isTypeLiteralNode(node) || !node.members.every((field) => ts.isPropertySignature(field) && field.type)) {
            return node.getText(source);
        }
        const fields = node.members.map(
            (field) => source.text.slice(field.getStart(source), field.type.getStart(source)) + key(field.type)
        );
        return '{ ' + fields.sort().join('; ') + ' }';
    }
    return {
        key: key(body),
        fields: body.members.map((field) => field.getText(source).replace(/;$/, ''))
    };
}

export function analyze(file, source, names, helpers) {
    const parse = (text) => ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    const initial = parse(source);
    if (initial.parseDiagnostics.length) return;
    source = lexical(initial);
    const unit = source === initial.text ? initial : parse(source);
    const label = moduleName(unit);
    if (!label || !names.has(label) || unit.parseDiagnostics.length) {
        return;
    }
    const graph = new Constraints(unit);
    const prototypes = analyzePrototypes(graph, label, helpers);
    const decl = unit.statements.find((s) => ts.isVariableStatement(s)).declarationList.declarations[0];
    return { file, source, names, helpers, graph, prototypes, label, unit, binding: graph.bindings.get(decl) };
}

export function recover(file, source, names, helpers) {
    const module = analyze(file, source, names, helpers);
    if (module) return emit(module);
}

export function emit({ file, source, names, helpers, graph, prototypes, label, unit }) {
    graph.solve();
    const vectors = matrix(file, graph, names);
    if (vectors) return vectors;
    const table = enumerations(file, graph, names);
    if (table) return table;
    const edits = [];
    const insert = (pos, text) => edits.push([pos, pos, text]);
    const dependencies = [];
    const imports = new Map();
    const interfaces = new Map();
    const byShape = new Map();
    let nextScratch = 0;
    const typeAlias = (name, type) => {
        const nullable = type.match(/^(null|undefined) \| \(?(\{ .* \})\)?$/);
        if (nullable) return typeAlias(name, nullable[2]) + ' | ' + nullable[1];
        if (!type.startsWith('{ ') || !type.endsWith(' }') || !name || type.length > 16000) {
            return type;
        }
        if (byShape.has(type)) return byShape.get(type);
        const shape = interfaceShape(type);
        if (!shape) return type;
        if (byShape.has(shape.key)) return byShape.get(shape.key);
        let alias = name;
        for (let n = 2; interfaces.has(alias); n++) {
            alias = name + n;
        }
        interfaces.set(alias, shape.fields);
        byShape.set(shape.key, alias);
        byShape.set(type, alias);
        return alias;
    };
    recursiveFlags(graph, label, insert);
    prototypes.emit({ signature, requiredParameter, insert, typeAlias });
    runtimeTypes(graph, helpers, edits);
    for (const name of graph.globals.keys()) {
        if (names.has(name) && name !== label) {
            const dep = names.get(name);
            const path = posix.relative(posix.dirname(file), dep.replace(/\.(ts|js)$/, ''));
            const target = path.startsWith('.') ? path : './' + path;
            dependencies.push(dep);
            if (!imports.has(target)) imports.set(target, []);
            imports.get(target).push(name);
        }
    }
    for (const [node, fn] of graph.functions) {
        // A call in the same scope sometimes supplies an unused trailing
        // literal. A discarded literal is safe to omit only on a known
        // immutable local function that never observes the arguments object.
        if (
            ts.isFunctionExpression(node) &&
            ts.isVariableDeclaration(node.parent) &&
            !graph.bindings.get(node.parent)?.written &&
            !node.getText().includes('arguments')
        ) {
            for (const { node: call } of fn.calls ?? []) {
                const count = fn.params.length;
                const args = call.arguments;
                if (
                    !ts.isIdentifier(call.expression) ||
                    call.expression.text !== node.parent.name.text ||
                    !args ||
                    args.length <= count ||
                    !args
                        .slice(count)
                        .every((arg) => ts.isLiteralExpression(arg) || [K.FalseKeyword, K.TrueKeyword, K.NullKeyword].includes(arg.kind))
                )
                    continue;
                edits.push([count ? args[count - 1].end : args[0].getStart(), args.at(-1).end, '']);
            }
        }
        let optional = true;
        for (let i = fn.params.length - 1; i >= 0; i--) {
            const param = node.parameters[i];
            const value = fn.params[i];
            if (value.cleanup) {
                const cleanup = value.cleanup;
                const last = node.body.statements.at(-1);
                const local = value.refs.every((ref) => {
                    let owner = ref.parent;
                    while (owner && !ts.isFunctionLike(owner)) {
                        owner = owner.parent;
                    }
                    return owner === node && ref.end <= cleanup.end;
                });
                if (local && last.expression && ts.isIdentifier(last.expression) && !node.getText().includes('arguments')) {
                    edits.push([cleanup.getFullStart(), cleanup.end, '']);
                } else {
                    value.add('undefined');
                }
            }
            optional &&= !requiredParameter(value);
            if (param.type || param.initializer || !ts.isIdentifier(param.name)) {
                continue;
            }
            let type = signature(value);
            if (type === 'undefined' || type === 'null') {
                type = 'unknown';
            }
            if (type.length > 12000) type = signature(value, 2);
            if (optional && type !== 'undefined') {
                type = type.replace(/^undefined \| | \| undefined$/g, '');
            }
            const parent = node.parent;
            const property = ts.isBinaryExpression(parent) && ts.isPropertyAccessExpression(parent.left) ? parent.left.name.text : label;
            const name = typeName(property) + (i ? 'Arg' + (i + 1) : 'Options');
            type = typeAlias(name, type);
            if (value.stateOwner) {
                const entry = [...imports.values()].find((names) => names.includes(value.stateOwner));
                if (entry && !entry.includes('type ClientScriptState')) entry.push('type ClientScriptState');
                type = type === 'unknown' ? 'ClientScriptState' : 'ClientScriptState & ' + type;
            }
            const bare = ts.isArrowFunction(node) && node.parameters.length === 1 && node.getStart() === param.name.getStart();
            if (bare) insert(param.name.getStart(), '(');
            insert(param.name.end, (optional ? '?' : '') + ': ' + type + (bare ? ')' : ''));
        }
        if (!node.type && !ts.isConstructorDeclaration(node) && !ts.isArrowFunction(node) && node.body) {
            const ret = signature(fn.returned);
            if (
                fn.returned.flagType ||
                (primitives.has(ret) &&
                    !['null', 'undefined'].includes(ret) &&
                    (ret === 'void' || ts.isReturnStatement(node.body.statements?.at(-1) ?? node)))
            ) {
                const close = node.getChildren().find((child) => child.kind === K.CloseParenToken);
                if (close) {
                    insert(close.end, ': ' + ret);
                }
            }
        }
    }
    for (const [node, slot] of graph.bindings) {
        if (!ts.isVariableDeclaration(node) || node.type || !ts.isIdentifier(node.name) || ts.isCatchClause(node.parent)) {
            continue;
        }
        const init = node.initializer;
        // These platform APIs expose untyped values in lib.dom and
        // lib.es5. Keep the specific result of the operation at its read.
        if (init && ts.isElementAccessExpression(init) && ts.isIdentifier(init.expression)) {
            if (init.expression.text === 'localStorage' && graph.globals.get('localStorage')?.refs.includes(init.expression)) {
                insert(node.name.end, ': string | undefined');
            } else if (
                label === 'TerrainConstants' &&
                init.expression.text === 'arguments' &&
                init.argumentExpression.getText() === '1' &&
                node.parent.parent.parent.getText().includes('.priority')
            ) {
                insert(node.name.end, ': { priority: number } | null | undefined');
            }
        }
        if (
            init &&
            ts.isPropertyAccessExpression(init) &&
            init.name.text === 'response' &&
            source.includes('new XMLHttpRequest(') &&
            /\.responseType\s*=\s*['"]arraybuffer['"]/.test(source) &&
            !/\.responseType\s*=\s*(?!\s*['"]arraybuffer['"])/.test(source)
        ) {
            insert(node.name.end, ': ArrayBuffer | null');
        }
        if (
            init &&
            ts.isBinaryExpression(init) &&
            init.operatorToken.kind === K.BarBarToken &&
            init.getText().includes("getExtension('EXT_texture_filter_anisotropic')")
        ) {
            insert(node.name.end, ': EXT_texture_filter_anisotropic | null');
        }
        if (
            init &&
            ts.isNewExpression(init) &&
            init.expression.getText() === 'Map' &&
            !init.typeArguments &&
            label === 'WebAudioRenderer' &&
            node.name.text === 'active' &&
            source.includes('active.set(voice, request)') &&
            graph.globals.has('AudioDecodeRequest')
        ) {
            insert(init.expression.end, '<unknown, ReturnType<typeof AudioDecodeRequest>>');
        }
        if (slot.split) {
            let name;
            do {
                name = 'emptyArray' + (++nextScratch === 1 ? '' : nextScratch);
            } while (source.includes(name));
            const type = signature(slot);
            const scratch = node.name.text + (type !== 'unknown' ? ': ' + type : '');
            edits.push([node.parent.getStart(), node.name.end, 'let ' + scratch + ';\nconst ' + name]);
            for (const alias of slot.split) {
                edits.push([alias.initializer.getStart(), alias.initializer.end, name]);
            }
        }
        // A factory may also be the owner of constants and static methods.
        // The values are populated by subsequent property assignments.
        if (
            node.initializer &&
            ts.isFunctionExpression(node.initializer) &&
            !slot.instance &&
            !slot.written &&
            slot.writes.size &&
            !slot.writes.has('prototype') &&
            slot.functions.size === 1
        ) {
            const call = signature(slot);
            const fields = [...slot.writes].map((key) => key + ': ' + signature(slot.fields.get(key)));
            if (call.startsWith('(') && call.includes(') => ') && fields.every((f) => f.length < 1200)) {
                const api = typeAlias(label + 'Factory', '{ ' + fields.join('; ') + ' }');
                insert(node.initializer.end, ' as (' + call + ') & ' + api);
            }
        }
        if (isFreshObject(node) && slot.element && !slot.writes.size) {
            const item = signature(slot.element);
            if (item.length < 200) {
                insert(node.name.end, ': Record<' + (slot.dictionary ? 'string' : 'number') + ', ' + item + '>');
            }
        } else if (
            node.initializer &&
            ts.isObjectLiteralExpression(node.initializer) &&
            slot.fields.size &&
            slot.writes.size > node.initializer.properties.length
        ) {
            let api = signature(slot);
            if (api.length > 16000) api = signature(slot, 2);
            if (
                api.startsWith('{ ') &&
                api.endsWith(' }') &&
                [...slot.fields].every(
                    ([key, field]) =>
                        slot.writes.has(key) ||
                        slot.refs.filter((ref) => ref.parent.name?.text === key).every((ref) => ts.isExpressionStatement(ref.parent.parent))
                )
            ) {
                const name = typeAlias(label + 'Api', api);
                insert(node.initializer.end, ' as ' + name);
            }
        }
        if (node.initializer && ts.isArrayLiteralExpression(node.initializer) && !node.initializer.elements.length) {
            const type = signature(slot);
            if (type.endsWith('[]') && type.length < 1000) insert(node.name.end, ': ' + type);
        }
        let first = node.initializer;
        while (first && ts.isBinaryExpression(first) && first.operatorToken.kind === K.EqualsToken) first = first.right;
        if (
            (slot.flagType || !first || first.getText() === 'undefined' || first.kind === K.NullKeyword) &&
            !ts.isForInStatement(node.parent.parent) &&
            !ts.isForOfStatement(node.parent.parent)
        ) {
            const type = signature(slot);
            if (type.length < 6000 && type !== 'undefined' && type !== 'null') {
                insert(node.name.end, ': ' + typeAlias(label + typeName(node.name.text), type));
            }
        }
    }
    walk(unit, (node) => {
        if (ts.isBinaryExpression(node) && [K.AmpersandToken, K.BarToken, K.CaretToken].includes(node.operatorToken.kind)) {
            for (const operand of [node.left, node.right]) {
                if (graph.expressions.get(operand)?.types.has('boolean')) {
                    insert(operand.getStart(), 'Number(');
                    insert(operand.end, ')');
                }
            }
        }
        if (
            ts.isVariableDeclarationList(node) &&
            ts.isSourceFile(node.parent.parent) &&
            !node.parent.modifiers?.some((m) => m.kind === K.ExportKeyword)
        ) {
            const start = node.parent.getStart();
            const end = node.getFirstToken().end;
            const binding = graph.bindings.get(node.declarations[0]);
            const immutable = binding && !binding.written && node.declarations.every((d) => !!d.initializer);
            edits.push([start, end, immutable ? 'export const' : 'export let']);
        }
        if (
            (ts.isNewExpression(node) || ts.isCallExpression(node)) &&
            node.expression.getText() === 'Array' &&
            !node.typeArguments &&
            graph.globals.has('Array')
        ) {
            const cell = graph.expressions.get(node);
            let element = signature(cell?.element);
            if (element.length > 6000) element = signature(cell?.element, 2);
            if (element.length >= 240) {
                const variable = ts.isVariableDeclaration(node.parent) && node.parent.name.text;
                element = typeAlias(label + (variable ? typeName(variable) : '') + 'Entry', element);
            }
            insert(node.expression.end, '<' + element + '>');
        }
    });

    const header = [...imports].sort().map(([path, names]) => 'import { ' + names.join(', ') + " } from '" + path + "';");
    if (header.length) {
        header.push('');
    }
    for (const [name, fields] of interfaces) {
        header.push('interface ' + name + ' {', ...fields.map((f) => '    ' + f + ';'), '}', '');
    }
    // Imports and type declarations must follow the source directives.
    // Otherwise the formatter turns 'use strict' into an ordinary expression.
    let start = 0;
    for (const statement of unit.statements) {
        if (!ts.isPrologueDirective(statement)) break;
        start = statement.end;
    }
    if (header.length) edits.unshift([start, start, (start ? '\n' : '') + header.join('\n') + '\n']);
    return { source: applyEdits(source, edits), dependencies };
}
