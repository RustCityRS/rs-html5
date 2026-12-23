// Type the original assignments and factory functions in place. None of the
// declarations below instantiate a class or replace a prototype at runtime.
import { ts, K, isFunction, walk } from './compiler.mjs';
import { Slot } from './constraints.mjs';

const assignment = (node) => ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken;
const property = (node, key) => ts.isPropertyAccessExpression(node) && node.name.text === key;

function helperKind(fn) {
    if (!ts.isFunctionExpression(fn) || fn.parameters.length !== 2 || !fn.parameters.every((p) => ts.isIdentifier(p.name))) {
        return;
    }
    const [first, second] = fn.parameters.map((p) => p.name.text);
    const statements = fn.body.statements;
    const text = (n) => n.getText().replace(/\s+/g, '');
    if (statements.length === 1 && text(statements[0]) === second + '.apply(' + first + ',Array.prototype.slice.call(arguments,2));') {
        return { kind: 'initialize' };
    }
    if (statements.length !== 4 || !ts.isVariableStatement(statements[0])) return;
    const [temp] = statements[0].declarationList.declarations;
    if (
        !temp?.initializer ||
        !ts.isFunctionExpression(temp.initializer) ||
        temp.initializer.body.statements.length ||
        temp.initializer.parameters.length ||
        !ts.isIdentifier(temp.name)
    )
        return;
    const name = temp.name.text;
    if (
        text(statements[1]) !== name + '.prototype=' + first + '.prototype;' ||
        text(statements[2]) !== second + '.prototype=new' + name + '();'
    )
        return;
    const last = statements[3].expression;
    if (
        last &&
        assignment(last) &&
        ts.isPropertyAccessExpression(last.left) &&
        text(last.left.expression) === second + '.prototype' &&
        text(last.right) === second
    ) {
        return { kind: 'inherit', constructorKey: last.left.name.text };
    }
}

// BrowserRuntime installs a pair of differently named helpers in each script.
// Match their bodies and their common target across scripts.
export function prototypeHelpers(unit) {
    if (typeof unit === 'string') {
        unit = ts.createSourceFile('runtime.js', unit, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    }
    const targets = new Map();
    walk(unit, (node) => {
        if (!assignment(node) || !ts.isPropertyAccessExpression(node.left)) return;
        const helper = helperKind(node.right);
        if (!helper) return;
        const key = node.left.expression.getText();
        if (!targets.has(key)) targets.set(key, {});
        const target = targets.get(key);
        target[helper.kind] = node.left.name.text;
        if (helper.constructorKey) target.constructorKey = helper.constructorKey;
    });
    return [...targets.values()].find((target) => target.inherit && target.initialize);
}

function enclosingFunction(node) {
    for (let n = node.parent; n; n = n.parent) {
        if (isFunction(n) && !ts.isArrowFunction(n)) return n;
    }
}

// Follow only immutable, unambiguous value aliases, including a constructor
// returned directly from an IIFE. The called factory is not its own result.
function resolve(slot, lookup) {
    const seen = new Set();
    while (slot && !seen.has(slot)) {
        seen.add(slot);
        const result = lookup(slot);
        if (result) return result;
        if (slot.written || slot.inputs.size !== 1) break;
        slot = slot.inputs.values().next().value;
    }
}

function declarations(graph) {
    const found = new Map();
    for (const [node, binding] of graph.bindings) {
        if (
            !ts.isVariableDeclaration(node) ||
            !node.initializer ||
            !ts.isFunctionExpression(node.initializer) ||
            !ts.isIdentifier(node.name) ||
            binding.written ||
            binding.inputs.size !== 1
        )
            continue;
        const fn = graph.functions.get(node.initializer);
        // A constructor returning a replacement object needs different new
        // semantics. Leave such functions to the ordinary call analysis.
        if (
            !fn ||
            (fn.returned.inputs.size &&
                !(
                    fn.returned.inputs.size === 1 &&
                    node.initializer.body.statements.at(-1)?.expression?.kind === K.ThisKeyword &&
                    ts.isReturnStatement(node.initializer.body.statements.at(-1))
                )) ||
            node.initializer.asteriskToken ||
            node.initializer.modifiers?.some((m) => m.kind === K.AsyncKeyword) ||
            node.initializer.parameters.some((p) => !ts.isIdentifier(p.name) || p.dotDotDotToken || p.name.text === 'this')
        )
            continue;
        found.set(binding, { node, binding, fn });
    }
    return found;
}

function attach(instance, slot) {
    // Each unbound this-expression initially received a separate slot. Pair
    // reads and writes at field granularity without merging unrelated calls.
    slot.assign(instance);
    slot.receiver = instance;
    for (const [key, value] of slot.fields) {
        const member = instance.field(key);
        if (slot.writes.has(key)) {
            instance.writes.add(key);
            member.assign(value);
        }
        value.assign(member);
        for (const t of value.uses) member.require(t);
        if (value.element) {
            member.item().assign(value.element);
            value.element.assign(member.item());
        }
    }
}

// Wrapper -> constructor -> initializer is common in these clients. A
// single-use, unmodified parameter forwarded directly keeps the same type
// (and may carry an omitted argument) through each layer. Do not link a
// caller that narrows, transforms, or otherwise consumes the value first.
function forwardedParameters(param) {
    const sources = new Set([param]);
    for (const current of sources) {
        for (const outer of current.forwarded ?? []) sources.add(outer);
    }
    return sources;
}

// Match a copy constructor's two tests: a real instance, or a plain
// record with the same guarded fields. Keep the fields together, otherwise
// an OR test on the pair cannot narrow either optional property.
function copyFields(node, param, graph) {
    if (ts.isParenthesizedExpression(node)) return copyFields(node.expression, param, graph);
    if (!ts.isBinaryExpression(node)) return [];
    if (node.operatorToken.kind === K.AmpersandAmpersandToken) {
        return [...copyFields(node.left, param, graph), ...copyFields(node.right, param, graph)];
    }
    if (
        node.operatorToken.kind === K.ExclamationEqualsEqualsToken &&
        ts.isPropertyAccessExpression(node.left) &&
        graph.expressions.get(node.left.expression) === param &&
        graph.globals.has('undefined') &&
        graph.expressions.get(node.right) === graph.globals.get('undefined')
    )
        return [node.left.name.text];
    return [];
}

// Reading numeric indices does not imply mutable Array methods. Position
// records in particular can be copies of objects backed by Float32Array.
function readOnlyInput(field, graph) {
    if (field?.element?.primitive() !== 'number' || field.element.written || field.fields.size || field.writes.size) return;
    if (
        field.refs.length &&
        field.refs.every((ref) => {
            const access = ref.parent;
            if (ts.isElementAccessExpression(access) && access.expression === ref) return true;
            return (
                ts.isBinaryExpression(access) &&
                graph.expressions.get(access.right)?.sentinel === 'undefined' &&
                [K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken].includes(access.operatorToken.kind)
            );
        })
    )
        field.add('ArrayLike<number>');
}

function guardedInput(graph, binding, param, signature) {
    const optional = new Map();
    const variants = new Set();
    let copy = [];
    for (const ref of param.refs) {
        const expr = ref.parent;
        if (ts.isBinaryExpression(expr) && expr.left === ref && expr.operatorToken.kind === K.InstanceOfKeyword) {
            if (graph.expressions.get(expr.right) === binding) {
                binding.instanceTest = true;
                variants.add(binding.instance.prototypeInfo.name);
                const test = expr.parent;
                if (ts.isBinaryExpression(test) && test.left === expr && test.operatorToken.kind === K.BarBarToken) {
                    copy = copyFields(test.right, param, graph);
                }
            } else if (ts.isIdentifier(expr.right) && /^(?:Int|Uint|Float)\d+Array$/.test(expr.right.text)) {
                variants.add(expr.right.text);
            }
            continue;
        }
        const comparison = expr.parent;
        if (ts.isPropertyAccessExpression(expr)) {
            let access = expr;
            while (ts.isPropertyAccessExpression(access.parent) && access.parent.expression === access) access = access.parent;
            if (ts.isElementAccessExpression(access.parent)) readOnlyInput(graph.expressions.get(access), graph);
        }
        if (!ts.isBinaryExpression(comparison)) continue;
        if (
            ts.isPropertyAccessExpression(expr) &&
            comparison.right === expr &&
            assignment(comparison) &&
            ts.isPropertyAccessExpression(comparison.left) &&
            comparison.left.expression.kind === K.ThisKeyword
        ) {
            // Copying a serialized field into the receiver constrains the
            // input even when other constructor paths first reset the field.
            const field = param.fields.get(expr.name.text);
            const member = binding.instance.fields.get(comparison.left.name.text);
            if (member && field && signature(field) === 'unknown') {
                const type = signature(member).replace(/^(?:undefined|null) \| | \| (?:undefined|null)$/g, '');
                if ((type.endsWith('[]') || type.startsWith('{ ')) && !type.includes('unknown')) field.add(type);
            }
        }
        if (
            comparison.left !== expr ||
            ![K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken].includes(comparison.operatorToken.kind)
        )
            continue;
        if (
            ts.isTypeOfExpression(expr) &&
            ts.isStringLiteral(comparison.right) &&
            ['number', 'string', 'boolean'].includes(comparison.right.text)
        ) {
            variants.add(comparison.right.text);
        } else if (
            ts.isPropertyAccessExpression(expr) &&
            expr.expression === ref &&
            graph.globals.has('undefined') &&
            graph.expressions.get(comparison.right) === graph.globals.get('undefined')
        ) {
            if (rejectsMissing(comparison)) continue;
            const key = expr.name.text;
            optional.set(key, (optional.get(key) ?? 0) + 1);
        }
    }
    // Fields consumed only on real instances do not have to exist on the
    // plain serialized options accepted by a different branch.
    for (const [key, field] of param.fields) {
        if (!optional.has(key) && field.refs.length && field.refs.every((ref) => guardedByInstance(ref, param, graph))) {
            optional.set(key, 1);
        }
    }
    return { optional, variants, copy };
}

function guardedByInstance(node, param, graph) {
    for (let n = node; n.parent && !isFunction(n.parent); n = n.parent) {
        const branch = n.parent;
        if (!ts.isIfStatement(branch) || branch.thenStatement !== n) continue;
        const test = branch.expression;
        if (ts.isBinaryExpression(test) && test.operatorToken.kind === K.InstanceOfKeyword && graph.expressions.get(test.left) === param)
            return true;
    }
    return false;
}

// A top-level validation that throws when a value is missing describes a
// required field, unlike an optional branch with a fallback.
function rejectsMissing(test) {
    const positive = test.operatorToken.kind === K.ExclamationEqualsEqualsToken;
    const conjunction = positive ? K.AmpersandAmpersandToken : K.BarBarToken;
    while (ts.isBinaryExpression(test.parent) && test.parent.operatorToken.kind === conjunction) test = test.parent;
    const branch = test.parent;
    if (!ts.isIfStatement(branch) || branch.expression !== test || !isFunction(branch.parent.parent)) return false;
    const failure = positive ? branch.elseStatement : branch.thenStatement;
    if (!failure) return false;
    return ts.isThrowStatement(failure) || (ts.isBlock(failure) && failure.statements.some(ts.isThrowStatement));
}

// A packet-only option, numeric coordinates and a copy of an existing
// instance may all be accepted by the same initializer.
function constructorInputs(graph, infos, { signature, typeAlias }) {
    for (const { name, fn, methods, binding } of infos.values()) {
        for (const method of methods.values()) {
            if (method.returned.inputs.size === 1 && method.returned.inputs.has(binding)) {
                method.returned.add(name + 'Constructor');
                binding.instanceTest = true;
            }
        }
        for (const target of [fn, ...methods.values()]) {
            for (const [index, param] of target.params.entries()) {
                if (param.written || !param.fields.size || !param.refs.length) continue;
                const { optional, variants, copy } = guardedInput(graph, binding, param, signature);
                if (!optional.size && variants.size < 2) continue;
                if (optional.size) {
                    const record = (isCopy) => {
                        const fields = [];
                        for (const [key, field] of param.fields) {
                            const required = !optional.has(key) || (isCopy && copy.includes(key));
                            const separate = !isCopy && copy.includes(key) && optional.get(key) === 1;
                            const type = separate ? 'undefined' : signature(field);
                            fields.push(key + (required ? '' : '?') + ': ' + type);
                        }
                        const shape = '{ ' + fields.join('; ') + ' }';
                        const suffix = isCopy ? 'Copy' : index ? 'Arg' + (index + 1) : 'Options';
                        return typeAlias ? typeAlias(name + suffix, shape) : shape;
                    };
                    variants.add(record(false));
                    if (copy.length) variants.add(record(true));
                }
                for (const slot of forwardedParameters(param)) {
                    for (const type of variants) slot.add(type);
                }
            }
        }
    }
}

// A cache or hook initialized with null can later be filled by a setter
// accepting opaque payloads. Null alone is then an incorrect contract.
function memberType(slot, signature) {
    const shape = signature(slot);
    if (shape === 'never' && slot.uses.size === 1) return slot.uses.values().next().value;
    if (!/^(?:null|undefined)(?:\[\])?$/.test(shape)) return shape;
    const pending = new Set([slot]);
    for (const current of pending) {
        if (current.parameter && signature(current) === 'unknown') {
            return shape.endsWith('[]') ? 'unknown[]' : 'unknown';
        }
        if (current.element) pending.add(current.element);
        for (const input of current.inputs) {
            if (signature(input) === 'unknown') return shape.endsWith('[]') ? 'unknown[]' : 'unknown';
            pending.add(input);
        }
    }
    return shape;
}

// A read from a pooled array may flow into another callback before the
// inferred element type is printed. Discard a lone reset sentinel along
// those paths only when an opaque payload was also stored in this field.
function resetValues(graph, infos, signature) {
    const opaque = new Set();
    const sentinel = (slot) => slot?.types.size === 1 && (slot.types.has('undefined') || slot.types.has('null'));
    for (const { instance } of infos.values()) {
        for (const { element } of instance.fields.values()) {
            if (sentinel(element) && memberType(element, signature) === 'unknown') {
                opaque.add(element);
            }
        }
    }
    if (!opaque.size) return;
    const consumers = new Map();
    for (const slot of graph.cells) {
        if (!sentinel(slot)) continue;
        for (const input of slot.inputs) {
            if (!consumers.has(input)) consumers.set(input, []);
            consumers.get(input).push(slot);
        }
    }
    for (const slot of opaque) {
        const reset = slot.primitive();
        slot.types.delete(reset);
        for (const target of consumers.get(slot) ?? []) {
            if (target.types.has(reset)) opaque.add(target);
        }
    }
}

// Many decoders are private local functions called with decode.call(this,
// packet). The first argument supplies the receiver, not the packet field.
function privateCalls(graph, owners) {
    const calls = [];
    for (const call of graph.calls) {
        const expr = call.node.expression;
        if (
            !ts.isCallExpression(call.node) ||
            !property(expr, 'call') ||
            !ts.isIdentifier(expr.expression) ||
            call.node.arguments[0]?.kind !== K.ThisKeyword
        )
            continue;
        const value = graph.expressions.get(expr.expression);
        if (!value || value.inputs.size !== 1 || graph.globals.get(expr.expression.text) === value) continue;
        const target = value.inputs.values().next().value;
        if (target.functions.size !== 1) continue;
        const fn = target.functions.values().next().value;
        if (!ts.isFunctionExpression(fn.node)) continue;
        calls.push({ call, fn, caller: graph.functions.get(enclosingFunction(call.node)) });
    }
    let changed = true;
    while (changed) {
        changed = false;
        for (const { call, fn, caller } of calls) {
            const info = owners.get(caller);
            if (!info) continue;
            if (!owners.has(fn)) {
                owners.set(fn, info);
                changed = true;
            }
            call.result.assign(fn.returned);
            for (const [i, param] of fn.params.entries()) {
                if (call.args[i + 1]) param.assign(call.args[i + 1]);
                else param.omitted = true;
            }
        }
    }
}

function publicResult(slot, results, byBinding) {
    // Distinguish a constructor exported as-is from a callable factory which
    // returns its instance. Only the former acquires a construct signature.
    const seen = new Set();
    let factory = false;
    while (slot && !seen.has(slot)) {
        seen.add(slot);
        if (byBinding.has(slot)) return { info: byBinding.get(slot), factory };
        const call = results.get(slot);
        if (call) {
            if (ts.isNewExpression(call.node)) {
                return { info: resolve(call.callee, (s) => byBinding.get(s)), factory: true };
            }
            const fn = resolve(call.callee, (s) => s.functions.size === 1 && s.functions.values().next().value);
            slot = fn?.returned;
        } else if (slot.inputs.size === 1) {
            slot = slot.inputs.values().next().value;
        } else if (slot.functions.size === 1) {
            factory = true;
            slot = slot.functions.values().next().value.returned;
        } else {
            break;
        }
    }
    return {};
}

function emitTypes(infos, { signature, requiredParameter, insert, typeAlias }) {
    const parameterList = (fn, owner) => {
        const params = [];
        for (const [i, value] of fn.params.entries()) {
            const source = fn.node.parameters[i];
            const optional = !fn.params.slice(i).some(requiredParameter);
            let type = signature(value);
            if (type === 'null' || type === 'undefined') type = 'unknown';
            if (optional) type = type.replace(/^undefined \| | \| undefined$/g, '');
            if (typeAlias) type = typeAlias(owner + 'Arg' + (i + 1), type);
            params.push(source.name.text + (optional ? '?' : '') + ': ' + type);
        }
        return params.join(', ');
    };
    const declarations = [];
    for (const info of infos) {
        const { instance, name, fn, methods } = info;
        const fields = [];
        const parent = info.base?.instance?.prototypeInfo;
        for (const [key, field] of instance.fields) {
            if (!instance.writes.has(key) || !/^[$A-Za-z_][$\w]*$/.test(key)) continue;
            const method = methods.get(key);
            if (method) {
                fields.push('    ' + key + '(' + parameterList(method, name + key) + '): ' + memberType(method.returned, signature) + ';');
            } else {
                fields.push('    ' + key + ': ' + memberType(field, signature) + ';');
            }
        }
        const inherits = parent && parent.name !== name ? ' extends ' + parent.name : '';
        declarations.push((info.exposed ? 'export ' : '') + 'interface ' + name + inherits + ' {\n' + fields.join('\n') + '\n}');
        const args = parameterList(fn, name);
        const statics = [];
        for (const key of info.binding.writes) {
            if (key !== 'prototype' && /^[$A-Za-z_][$\w]*$/.test(key)) {
                statics.push('    ' + key + ': ' + memberType(info.binding.field(key), signature) + ';');
            }
        }
        // A freshly created prototype has methods, but the instance data
        // does not exist until its constructor is called.
        const keys = [...(info.binding.fields.get('prototype')?.writes ?? [])]
            .filter((key) => /^[$A-Za-z_][$\w]*$/.test(key))
            .map((key) => "'" + key + "'");
        const prototype = keys.length ? 'Pick<' + name + ', ' + keys.join(' | ') + '>' : 'object';
        // TypeScript otherwise narrows `instanceof` to the prototype object
        // alone. The inherited Function test identifies the whole instance.
        const test = info.binding.instanceTest ? '    [Symbol.hasInstance](value: unknown): value is ' + name + ';\n' : '';
        // The implementation is both callable with an explicit receiver
        // (base initialization) and constructible. The two signatures share
        // exactly the same parameters and implementation.
        declarations.push(
            'interface ' +
                name +
                'Constructor {\n' +
                '    new (' +
                args +
                '): ' +
                name +
                ';\n' +
                '    (this: ' +
                name +
                (args ? ', ' + args : '') +
                '): void;\n' +
                '    prototype: ' +
                prototype +
                ';\n' +
                test +
                (statics.length ? statics.join('\n') + '\n' : '') +
                '}'
        );
        insert(fn.node.end, ' as ' + name + 'Constructor');
        for (const method of info.receivers) {
            const node = method.node;
            insert(node.parameters.pos, 'this: ' + name + (node.parameters.length ? ', ' : ''));
        }
    }
    if (declarations.length) insert(0, declarations.join('\n\n') + '\n\n');
}

// Run before Constraints.solve(). If project-wide binding links are made
// later, call link() again before solving to pick up external constructors.
export function analyzePrototypes(graph, label, helpers = prototypeHelpers(graph.root)) {
    const candidates = declarations(graph);
    const infos = new Map();
    const results = new Map();
    const supers = [];
    const owners = new Map();
    const helper = (call, name) => !!name && call.callee === graph.globals.get(name);
    function identify(slot) {
        const decl = resolve(slot, (s) => candidates.get(s));
        if (!decl) return;
        if (!infos.has(decl.binding)) {
            const instance = new Slot();
            const info = { ...decl, instance, methods: new Map(), receivers: new Set() };
            instance.prototypeInfo = info;
            decl.binding.instance = instance;
            graph.cells.add(instance);
            infos.set(decl.binding, info);
            owners.set(decl.fn, info);
        }
        return infos.get(decl.binding);
    }

    for (const call of graph.calls) {
        results.set(call.result, call);
        if (ts.isNewExpression(call.node)) {
            identify(call.callee);
        } else if (helper(call, helpers?.inherit) && call.args.length === 2) {
            const child = identify(call.args[1]);
            if (child) {
                child.base = call.args[0];
                identify(child.base);
            }
        } else if (helper(call, helpers?.initialize) && call.args.length >= 2) {
            supers.push(call);
        }
    }

    // Recognize method assignments via the actual constructor binding. Two
    // nested factories may reuse the same one-character local name.
    for (const [binding] of candidates) {
        const prototype = binding.fields.get('prototype');
        if (!prototype?.writes.size) continue;
        const info = identify(binding);
        for (const key of prototype.writes) {
            const value = prototype.field(key);
            info.instance.field(key).assign(value);
            info.instance.writes.add(key);
            graph.cells.add(value);
            // A later method can overwrite a previous registration (several
            // transmit hooks do this). Type both bodies against the same
            // receiver, while exposing the last implementation to callers.
            for (const input of value.inputs) {
                const fn = resolve(input, (s) => s.functions.size === 1 && s.functions.values().next().value);
                if (!fn || !ts.isFunctionExpression(fn.node) || !fn.node.parameters.every((p) => ts.isIdentifier(p.name))) {
                    info.methods.delete(key);
                    continue;
                }
                if (owners.has(fn) && owners.get(fn) !== info) continue;
                if (fn.node.body.statements.length && ts.isThrowStatement(fn.node.body.statements.at(-1)) && !fn.returned.inputs.size) {
                    fn.returned.types.delete('void');
                    fn.returned.add('never');
                }
                info.methods.set(key, fn);
                owners.set(fn, info);
            }
        }
    }
    const main = graph.root.statements.find((s) => ts.isVariableStatement(s))?.declarationList.declarations[0];
    privateCalls(graph, owners);
    const exported = graph.bindings.get(main);
    const exposed = publicResult(exported, results, infos);
    const taken = new Set([...graph.globals.keys(), label]);
    for (const info of infos.values()) {
        const local = info.node.name.text;
        info.exposed = exposed.info === info;
        if (info.exposed) {
            info.name = label;
            if (!exposed.factory) exported.instance = info.instance;
        } else {
            let name = label + local[0].toUpperCase() + local.slice(1) + 'Instance';
            while (taken.has(name)) name += '_';
            taken.add(name);
            info.name = name;
        }
        info.instance.add(info.name);
        info.fn.owner = info.instance;
        info.receivers.add(info.fn);
    }
    for (const [node, slot] of graph.expressions) {
        if (node.kind !== K.ThisKeyword) continue;
        const fn = graph.functions.get(enclosingFunction(node));
        const info = owners.get(fn);
        if (!info) continue;
        fn.owner = info.instance;
        info.receivers.add(fn);
        if (ts.isPropertyAccessExpression(node.parent) && ts.isExpressionStatement(node.parent.parent)) {
            // Some constructors explicitly read uninitialized properties
            // before a separate decoder populates them.
            info.instance.writes.add(node.parent.name.text);
        }
        attach(info.instance, slot);
    }

    const link = () => {
        for (const { node, result, callee } of graph.calls) {
            if (!ts.isNewExpression(node)) continue;
            const instance = resolve(callee, (s) => s.instance);
            if (!instance?.prototypeInfo) continue;
            // The generic evaluator tentatively uses uppercase identifiers
            // as types. Replace the local spelling with the resolved type.
            result.types.delete(node.expression.getText());
            result.assign(instance);
            result.receiver = instance;
        }
        for (const info of infos.values()) {
            if (!info.base) continue;
            const inherited = resolve(info.base, (s) => s.instance)?.prototypeInfo;
            if (!inherited || inherited === info) continue;
            info.base.instance = inherited.instance;
            for (const [key, field] of inherited.instance.fields) {
                if (!info.instance.writes.has(key)) info.instance.field(key).assign(field);
            }
        }
        for (const call of supers) {
            const [receiver, constructor, ...params] = call.args;
            const base = resolve(constructor, (s) => s.instance)?.prototypeInfo;
            if (!base) continue;
            for (const [i, param] of base.fn.params.entries()) {
                if (params[i]) param.assign(params[i]);
                else param.omitted = true;
            }
            for (const [key, value] of base.instance.fields) {
                if (!receiver.writes.has(key)) receiver.field(key).assign(value);
            }
        }
    };
    link();
    return {
        instances: infos,
        link,
        emit(tools) {
            constructorInputs(graph, infos, tools);
            resetValues(graph, infos, tools.signature);
            emitTypes(infos.values(), tools);
        }
    };
}
