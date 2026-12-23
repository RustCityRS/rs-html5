import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { ts } from './compiler.mjs';

const view = /^(?:Float(?:32|64)|(?:Int|Uint)(?:8|16|32)|Uint8Clamped)Array$/;
const portable = (type) => ['number', 'boolean', 'string', 'ArrayBuffer', 'DataView', 'void'].includes(type) || view.test(type);

// Only cross a module boundary with concrete portable values. In particular,
// a single use in arithmetic is a constraint, not proof of a return type.
function value(slot, seen = new Set()) {
    if (!slot || seen.has(slot) || slot.record || slot.functions.size || slot.types.size > 1) return;
    seen.add(slot);
    const known = slot.types.values().next().value;
    if (known) return portable(known) ? known : undefined;
    if (!slot.inputs.size) return;
    const types = new Set();
    for (const input of slot.inputs) {
        const type = value(input, new Set(seen));
        if (!type) return;
        types.add(type);
    }
    if (types.size === 1) return types.values().next().value;
}

function dependency(slot, api) {
    if (!api?.target) return;
    for (const [key, field] of slot.fields) {
        if (slot.writes.has(key)) continue;
        const source = api.target.fields.get(key);
        const method = api.methods.get(key);
        if (method && !method.node.asteriskToken && !method.node.modifiers?.length) {
            const type = value(method.returned);
            for (const { args, result } of field.calls) {
                if (type && !result.types.size) result.add(type);
                for (const [i, param] of method.params.entries()) {
                    const arg = args[i];
                    const required = param.primitive();
                    if (arg && !arg.types.size && portable(required) && required !== 'void') arg.require(required);
                }
            }
        } else if (source && !field.calls.length && !field.types.size) {
            const type = value(source);
            if (type && type !== 'void') field.add(type);
        }
    }
}

// Read the actual installed DOM declarations, so extension methods never
// accidentally turn a renderer wrapper into a raw WebGL context.
let graphics;
function webgl() {
    if (graphics) return graphics;
    const path = join(dirname(ts.getDefaultLibFilePath({})), 'lib.dom.d.ts');
    const unit = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest);
    graphics = new Map();
    for (const decl of unit.statements) {
        if (!ts.isInterfaceDeclaration(decl) || !/^WebGLRenderingContext(?:Base|Overloads)?$/.test(decl.name.text)) continue;
        for (const member of decl.members) {
            const key = member.name?.text;
            if (!key) continue;
            if (ts.isMethodSignature(member)) {
                const type = member.type?.getText(unit);
                const scalar = (t) =>
                    /^GL(?:enum|bitfield|float|clampf|int|intptr|uint|sizei|sizeiptr)$/.test(t)
                        ? 'number'
                        : t === 'GLboolean'
                          ? 'boolean'
                          : t;
                const signature = { result: scalar(type), args: member.parameters.map((p) => scalar(p.type?.getText(unit))) };
                graphics.set(key, graphics.has(key) ? {} : signature);
            } else if (ts.isPropertySignature(member)) {
                graphics.set(key, { constant: /^[A-Z][A-Z0-9_]+$/.test(key) });
            }
        }
    }
    return graphics;
}

// Prototype reads initially belong to distinct this-expression slots. Inspect
// them together before assigning a type to the shared field on that instance.
function graphicsReceivers(graph) {
    const groups = new Map();
    const aliases = new Map();
    const contexts = new Set();
    for (const { callee, node, result } of graph.calls) {
        if (callee.key === 'getContext' && ['webgl', 'experimental-webgl'].includes(node.arguments?.[0]?.text)) {
            contexts.add(result);
        }
    }
    for (const cell of graph.cells) {
        const member = cell.receiver?.fields.get('gl');
        if (member && cell.fields.has('gl')) aliases.set(cell.fields.get('gl'), member);
    }
    for (const cell of graph.cells) {
        if (!cell.fields.size && !aliases.has(cell)) continue;
        if (cell.key === 'gl') {
            const owner = aliases.get(cell) ?? cell;
            if (!groups.has(owner)) groups.set(owner, new Set([owner]));
            groups.get(owner).add(cell);
        } else if (contexts.size && cell.fields.has('getExtension') && cell.fields.has('getParameter')) {
            const inputs = new Set(cell.inputs);
            for (const slot of inputs) {
                if (!contexts.has(slot)) for (const input of slot.inputs) inputs.add(input);
            }
            const sources = [...inputs].filter((input) => contexts.has(input));
            if (sources.length && context(cell, [cell])) {
                for (const result of sources) result.add('WebGLRenderingContext').add('null');
            }
        }
    }
    for (const [owner, members] of groups) {
        if (!context(owner, [...members])) continue;
        // A constructor often copies this.gl from an options object. Carry
        // the validated context requirement back to that one source field.
        for (const cell of members) {
            if (!cell.written || !cell.inputs.has(owner) || cell.inputs.size !== 2) continue;
            for (const source of cell.inputs) {
                if (source !== owner && source.key === 'gl' && !source.fields.size && !source.written) {
                    source.require('WebGLRenderingContext');
                }
            }
        }
    }
}

function context(slot, aliases) {
    if (aliases.some((cell) => cell.writes.size || cell.record || cell.functions.size)) return;
    const api = webgl();
    const fields = aliases.flatMap((cell) => [...cell.fields]);
    if (
        !fields.every(([key]) => api.has(key)) ||
        !fields.some(
            ([key, field]) =>
                api.get(key).constant || (field.calls.length && /^(uniform|vertexAttrib|draw|bind|buffer|tex|create|delete)/.test(key))
        )
    )
        return;
    slot.add('WebGLRenderingContext');
    for (const [key, field] of fields) {
        const method = api.get(key);
        if (method.constant) field.add('number');
        for (const { result, args } of field.calls) {
            if (portable(method.result)) result.add(method.result);
            for (const [i, type] of (method.args ?? []).entries()) {
                if (['number', 'boolean', 'string'].includes(type) || /^WebGL\w+ \| null$/.test(type)) args[i]?.require(type);
            }
        }
    }
    return true;
}

function nativeMethods(slot) {
    const type = value(slot);
    if (type !== 'DataView' && type !== 'ArrayBuffer' && !view.test(type)) return;
    for (const [key, field] of slot.fields) {
        if (slot.writes.has(key)) continue;
        if (key === 'buffer' && type !== 'ArrayBuffer') field.add('ArrayBuffer');
        for (const { args, result } of field.calls) {
            if (type === 'DataView' && /^(?:get|set)(?:(?:Int|Uint)(?:8|16|32)|Float(?:32|64))$/.test(key)) {
                const setter = key.startsWith('set');
                result.add(setter ? 'void' : 'number');
                args[0]?.require('number');
                if (setter) args[1]?.require('number');
                if (!key.endsWith('8')) args[setter ? 2 : 1]?.require('boolean');
            } else if (type !== 'DataView' && (key === 'slice' || (view.test(type) && key === 'subarray'))) {
                result.add(type);
                for (const arg of args.slice(0, 2)) arg.require('number');
            } else if (view.test(type) && key === 'set') {
                result.add('void');
                args[1]?.require('number');
            } else if (view.test(type) && ['fill', 'copyWithin'].includes(key)) {
                result.add(type);
                for (const arg of args) arg.require('number');
            }
        }
    }
}

function packetMethods(modules) {
    const packet = modules.find((m) => m.label === 'Packet');
    if (!packet) return;
    for (const { methods } of packet.prototypes.instances.values()) {
        if (methods.has('getPos') && methods.has('setPos') && methods.has('g1') && methods.has('g2')) return methods;
    }
}

function packet(slot, methods) {
    if (!methods || slot.writes.size || slot.record || slot.functions.size) return;
    const fields = [...slot.fields];
    if (
        !fields.some(
            ([key, field]) =>
                /^(?:g[1-6]|gSmart|gjstr|p[1-4]|pjstr|gFloat|gArrayBuffer)/.test(key) && field.calls.length && methods.has(key)
        )
    )
        return;
    for (const [key, field] of fields) {
        const fn = methods.get(key);
        if (!fn || !field.calls.length) continue;
        const type =
            value(fn.returned) ??
            (/^(?:getPos|getSize|getRemaining|getRemainingBits|gFloat|gsize[12])$/.test(key)
                ? 'number'
                : /^checkSmart/.test(key)
                  ? 'boolean'
                  : undefined);
        for (const { result, args } of field.calls) {
            if (type && !result.types.size) result.add(type);
            if (/^(?:setPos|getRemainingBits|gBit|pFloat|psize[12])$/.test(key)) args[0]?.require('number');
            if (/^(?:pArrayBuffer|gArrayBuffer|gdataenc)$/.test(key)) {
                args[0]?.require('ArrayBuffer');
                args[1]?.require('number');
                args[2]?.require('number');
            }
        }
    }
}

export function readers(modules, registry) {
    const methods = packetMethods(modules);
    for (const { graph } of modules) {
        graphicsReceivers(graph);
        for (const slot of graph.cells) {
            if (!slot.fields.size) continue;
            nativeMethods(slot);
            packet(slot, methods);
        }
    }
    for (const { graph } of modules) {
        for (const [name, slot] of graph.globals) dependency(slot, registry.get(name));
    }
}
