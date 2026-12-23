// A name can denote different modules in different worker scripts. Build a
// fresh registry per script, linking only lexical references, never spellings
// of arbitrary properties spread across unrelated objects.
import { ts, K, walk } from './compiler.mjs';
import { readers } from './readers.mjs';

function walkValue(slot, results, seen = new Set()) {
    if (!slot || seen.has(slot)) return;
    seen.add(slot);
    if (slot.functions.size === 1 || slot.record) return slot;
    const call = results.get(slot);
    if (call) {
        if (ts.isNewExpression(call.node)) return call.callee.instance;
        const callee = walkValue(call.callee, results, seen);
        const fn = callee?.functions.values().next().value;
        if (fn) return walkValue(fn.returned, results, seen);
    }
    if (slot.inputs.size === 1) {
        return walkValue(slot.inputs.values().next().value, results, seen);
    }
}

function publicApi(module) {
    const results = new Map(module.graph.calls.map((call) => [call.result, call]));
    const target = walkValue(module.binding, results);
    const methods = new Map();
    if (!target) return { methods };
    for (const [key, slot] of target.fields) {
        const value = walkValue(slot, results);
        if (value?.functions.size === 1) methods.set(key, value.functions.values().next().value);
    }
    const entry = target.functions.values().next().value;
    const instance = [...module.prototypes.instances.values()].find((info) => info.exposed);
    return { target, entry, methods, factory: entry && instance && !module.binding?.instance };
}

function linkArguments(fn, calls) {
    if (!fn) return;
    for (const { args, result } of calls) {
        for (const [index, param] of fn.params.entries()) {
            const argument = args[index];
            if (!argument || argument.types.has('undefined')) {
                param.omitted = true;
                continue;
            }
            // A primitive or typed array is portable between files. Locally
            // scoped type aliases, records and closures must stay in scope.
            const primitive = argument.primitive();
            if (primitive && /^(number|string|boolean|ArrayBuffer|(?:Float|Uint|Int)\d+Array)$/.test(primitive)) {
                param.require(primitive);
            }
            if (param.uses.size === 1 && !param.types.size && !argument.types.size) {
                argument.require(param.primitive());
            }
            if (argument.record) {
                for (const [key, field] of param.fields) {
                    const input = argument.fields.get(key);
                    if (!input) continue;
                    const origin = input.inputs.size === 1 ? input.inputs.values().next().value : input;
                    const type = origin.primitive();
                    if (['string', 'number', 'boolean'].includes(type)) field.require(type);
                }
            }
        }
        const returned = fn.returned.primitive();
        if (['number', 'string', 'boolean'].includes(returned)) result.add(returned);
    }
}

// Bring proven types for the constant tables already emitted by Rust into
// the same graph. Infer only the fields each consumer actually reads.
function literal(node, slot) {
    while (node && (ts.isParenthesizedExpression(node) || ts.isAsExpression(node))) node = node.expression;
    if (!node) return;
    if (ts.isNumericLiteral(node) || (ts.isPrefixUnaryExpression(node) && ts.isNumericLiteral(node.operand))) {
        slot.add('number');
    } else if (ts.isStringLiteral(node)) {
        slot.add('string');
    } else if (node.kind === K.FalseKeyword || node.kind === K.TrueKeyword) {
        slot.add('boolean');
    } else if (node.kind === K.NullKeyword) {
        slot.add('null');
    } else if (ts.isObjectLiteralExpression(node)) {
        for (const prop of node.properties) {
            if (ts.isPropertyAssignment(prop) && slot.fields.has(prop.name.text)) {
                literal(prop.initializer, slot.fields.get(prop.name.text));
            }
        }
    }
}

// A table can export an interface for each of its entries alongside
// the value. Read the published lookup types from the TypeScript AST so
// that consumers work with the actual command and field names.
function tableInfo(path, text, name) {
    const unit = ts.createSourceFile(path, text, ts.ScriptTarget.Latest);
    const decl = unit.statements.find((s) => ts.isVariableStatement(s) && s.declarationList.declarations[0].name.text === name);
    const init = decl?.declarationList.declarations[0].initializer;
    const fields = new Map();
    const members = new Set();
    const command = unit.statements.find((s) => ts.isInterfaceDeclaration(s) && s.name.text === name);
    const execute = command?.members.find(
        (m) => ts.isMethodSignature(m) && m.parameters.length === 1 && m.parameters[0].type?.typeName?.text === 'ClientScriptState'
    )?.name.text;
    if (init && unit.statements.some((s) => ts.isInterfaceDeclaration(s) && s.name.text === name)) {
        walk(init, (node) => {
            if (
                ts.isVariableDeclaration(node) &&
                node.name.text === 'commands' &&
                node.initializer &&
                ts.isObjectLiteralExpression(node.initializer)
            ) {
                for (const property of node.initializer.properties) {
                    if (ts.isPropertyAssignment(property)) members.add(property.name.text);
                }
            }
            if (!ts.isAsExpression(node) || !ts.isIntersectionTypeNode(node.type)) return;
            const [entries, metadata] = node.type.types;
            if (
                !ts.isTypeReferenceNode(entries) ||
                entries.typeName.text !== 'Record' ||
                entries.typeArguments?.[1]?.typeName?.text !== name ||
                !metadata ||
                !ts.isTypeLiteralNode(metadata)
            )
                return;
            for (const member of metadata.members) {
                if (!ts.isPropertySignature(member) || !member.type) continue;
                const type = member.type;
                if (ts.isArrayTypeNode(type) && type.elementType.typeName?.text === name) fields.set(member.name.text, name + '[]');
                if (ts.isArrayTypeNode(type) && type.elementType.kind === K.StringKeyword) fields.set(member.name.text, 'string[]');
                if (type.kind === K.NumberKeyword) fields.set(member.name.text, 'number');
            }
        });
    }
    return { init, fields, members, execute };
}

// The eight-byte packet reader returns two words. Resolve the method from
// its implementation in this script, including builds where the key is
// still obfuscated. Other methods named g8 have no intrinsic return type.
function packetLong(modules) {
    const packet = modules.find((m) => m.label === 'Packet');
    if (!packet) return new Set();
    const readers = new Set();
    for (const { methods } of packet.prototypes.instances.values()) {
        for (const [name, fn] of methods) {
            const statements = fn.node.body.statements;
            if (fn.params.length || statements.length !== 1 || !ts.isReturnStatement(statements[0])) continue;
            const pair = statements[0].expression;
            if (!pair || !ts.isObjectLiteralExpression(pair) || pair.properties.length !== 2) continue;
            const words = pair.properties.map((p, i) => {
                if (!ts.isPropertyAssignment(p) || p.name.text !== (i ? 'low' : 'high')) return;
                const call = p.initializer;
                if (
                    ts.isCallExpression(call) &&
                    !call.arguments.length &&
                    ts.isPropertyAccessExpression(call.expression) &&
                    call.expression.expression.kind === K.ThisKeyword
                )
                    return call.expression.name.text;
            });
            if (!words[0] || words[0] !== words[1]) continue;
            const read = methods.get(words[0]);
            const advance = read?.node.body.statements[0];
            if (!advance || !ts.isExpressionStatement(advance)) continue;
            const update = advance.expression;
            if (
                !ts.isBinaryExpression(update) ||
                update.operatorToken.kind !== K.PlusEqualsToken ||
                !ts.isNumericLiteral(update.right) ||
                update.right.text !== '4'
            )
                continue;
            readers.add(name);
        }
    }
    if (!readers.size) return readers;
    for (const m of modules) {
        if (m === packet) continue;
        for (const cell of m.graph.cells) {
            for (const key of cell.writes) readers.delete(key);
        }
    }
    return readers;
}

export function link(modules, inputs = new Map()) {
    const longReaders = packetLong(modules);
    const byName = new Map();
    const tables = new Map();
    for (const m of modules) byName.set(m.label, { binding: m.binding, ...publicApi(m) });
    readers(modules, byName);
    for (const { graph, prototypes, names } of modules) {
        if (longReaders.size) {
            for (const call of graph.calls) {
                if (longReaders.has(call.callee.key) && !call.args.length) {
                    call.result.add('{ high: number; low: number }');
                }
            }
        }
        for (const [name, slot] of graph.globals) {
            const dep = byName.get(name);
            if (!dep) {
                const path = names.get(name);
                if (!path?.endsWith('.ts') || !inputs.has(path)) continue;
                if (!tables.has(name)) {
                    tables.set(name, tableInfo(path, inputs.get(path), name));
                }
                const { init, fields, members, execute } = tables.get(name);
                literal(init, slot);
                if (fields.size) {
                    for (const [key, property] of slot.fields) {
                        const type = fields.get(key);
                        if (type?.endsWith('[]')) property.item().add(type.slice(0, -2));
                        else if (type) property.add(type);
                        else if (members.has(key)) {
                            property.add(name);
                            if (execute) {
                                for (const input of property.fields.get(execute)?.inputs ?? []) {
                                    for (const fn of input.functions) {
                                        if (fn.params.length === 1) fn.params[0].stateOwner = name;
                                    }
                                }
                            }
                        }
                    }
                }
                continue;
            }
            if (dep.binding?.instance) slot.instance = dep.binding.instance;
            linkArguments(dep.entry, slot.calls);
            if (dep.factory) {
                for (const call of slot.calls) {
                    if (ts.isCallExpression(call.node)) call.result.add(name);
                }
            }
            for (const [key, field] of slot.fields) {
                linkArguments(dep.methods.get(key), field.calls);
            }
        }
        prototypes.link();
        for (const { instance } of prototypes.instances.values()) {
            // Null-only constructor slots are populated later by loaders.
            // A field that has no concrete evidence yet must accept a value
            // until the program-wide check has identified that writer.
            for (const field of instance.fields.values()) {
                if (
                    field.inputs.size &&
                    [...field.inputs].every((s) => ['null', 'undefined'].includes(s.primitive())) &&
                    !field.fields.size &&
                    !field.element &&
                    !field.calls.length
                ) {
                    field.deferred = true;
                }
            }
        }
        for (const { base, methods } of prototypes.instances.values()) {
            const parent = base?.instance?.prototypeInfo;
            if (!parent) continue;
            for (const [key, method] of methods) {
                const inherited = parent.methods.get(key);
                const returns = inherited?.returned;
                const type =
                    returns?.primitive() ?? (returns?.inputs.size === 1 ? returns.inputs.values().next().value.primitive() : undefined);
                if (['number', 'boolean', 'string', 'void'].includes(type)) method.returned.require(type);
                if (type === 'never') {
                    // A throwing base implementation represents a virtual method.
                    // Its public return type comes from concrete overrides.
                    for (const result of method.returned.inputs) {
                        const implementation = result.primitive();
                        if (['number', 'boolean', 'string'].includes(implementation)) {
                            inherited.returned.require(implementation);
                        }
                    }
                }
            }
        }
    }
}

// In a classic script, BrowserRuntime installs these functions on self. Add
// the type at the lookup site only when both original definitions matched.
export function runtimeTypes(graph, helpers, edits) {
    if (!helpers || [...graph.bindings.keys()].some((n) => n.name?.text === 'globalThis')) return;
    const keys = new Map([
        [helpers.inherit, '(base: { prototype: object }, child: { prototype: object }) => void'],
        [helpers.initialize, '<T, Args extends unknown[]>(self: T, base: (this: T, ...args: Args) => void, ...args: Args) => void']
    ]);
    const members = [];
    for (const [key, type] of keys) {
        const refs = graph.globals.get(key)?.refs;
        if (!refs?.length || refs.some((ref) => !ts.isCallExpression(ref.parent) || ref.parent.expression !== ref)) continue;
        members.push(key + ': ' + type + ';');
        for (const ref of refs) {
            edits.push([ref.getStart(), ref.end, '(globalThis as typeof globalThis & RuntimeHelpers).' + key]);
        }
    }
    if (members.length) edits.push([0, 0, 'interface RuntimeHelpers {\n    ' + members.join('\n    ') + '\n}\n\n']);
}
