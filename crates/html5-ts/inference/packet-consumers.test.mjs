import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { packetConsumers } = await import('./packet-consumers.mjs');

function rewrite(name, source) {
    const root = 'src/workers/g/jagex7/';
    const sources = {
        [root + name]: source,
        [root + 'bytepacking/Packet.ts']:
            'export interface Packet { getData(): ArrayBuffer; getPos(): number; g1(): number; readText(): string; }'
    };
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, strict: true, noLib: true, noResolve: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (name) => sources[name];
    const program = ts.createProgram(Object.keys(sources), options, host);
    const groups = packetConsumers(program, program.getSourceFiles());
    return applyEdits(source, groups.find(({ file }) => file.fileName === root + name)?.edits ?? []);
}

const provider = `indexReady: (id: undefined) => unknown;
    fileReady: (id: unknown, group: number, file: number, priority: number) => unknown;
    getFile: (id: unknown, group: number, file: number, priority: number) => { getData: () => ArrayBuffer } | { getData: () => unknown };`;
const texture = `interface Source { __provider__ }
interface Options { js5ResourceProvider: { __provider__ } }
declare const provider: Source;
function read(id: unknown) {
    if (!(provider.indexReady as (id: unknown) => boolean)(id)) return null;
    const ready = provider.fileReady(id, 1, 0, 0) as boolean | undefined;
    if (!ready) return null;
    const first = provider.getFile(id, 1, 0, 0);
    const second = provider.getFile(id, 2, 0, 0);
    let data = first.getData();
    return [new Uint8Array(data as Iterable<number>), new Uint8Array(second.getData() as Iterable<number>)];
}
function another(data: unknown) { return new Uint8Array(data as Iterable<number>); }`.replaceAll('__provider__', provider);

test('links the worker packet to both texture inputs and leaves unrelated arrays alone', () => {
    const result = rewrite('graphics/textures/TextureManager.ts', texture);
    assert.ok(result.includes("import type { Packet } from '../../bytepacking/Packet';"));
    assert.ok(result.includes('js5ResourceProvider: Source'));
    assert.ok(result.includes('priority: number) => Packet;'));
    assert.ok(result.includes('if (!provider.indexReady(id))'));
    assert.ok(result.includes('const ready = provider.fileReady(id, 1, 0, 0);'));
    assert.ok(result.includes('[new Uint8Array(data), new Uint8Array(second.getData())]'));
    assert.ok(result.includes('function another(data: unknown) { return new Uint8Array(data as Iterable<number>); }'));
});

test('uses the concrete return type for private texture methods and their callers', () => {
    const source =
        texture +
        `
const manager = {};
let lookup: unknown;
(manager as typeof manager & { sample: (id: number) => { pixels: unknown; hdr: boolean; width: number; height: number } | null }).sample = load;
lookup = (manager as typeof manager & { sample: unknown }).sample;
const value = (lookup as (id: number) => unknown)(1);
if (value !== null) use((value as typeof value & { pixels: unknown }).pixels);`;
    const result = rewrite('graphics/textures/TextureManager.ts', source);
    assert.ok(result.includes('let lookup: (id: number) => { pixels: ArrayBuffer;'));
    assert.ok(result.includes('const value = lookup(1);'));
    assert.ok(result.includes('use(value.pixels)'));
});

const handler = `declare const entry: { id: number };
interface Options { list: { size: () => unknown; limit: unknown; temp: boolean } }
declare const options: Options;
(entry as typeof entry & {
    handle: (input: { getPos: () => unknown; g1: () => number; readText: () => unknown }, end: unknown) => void;
}).handle = (input, end: unknown) => {
    const list = options.list;
    while ((input.getPos() as number) < (end as number)) {
        if ((list.size() as number) < (list.limit as number)) store(input.readText());
    }
};`;

test('infers positional handler parameters and list bounds before names have been mapped', () => {
    const result = rewrite('unidentified/class_25.ts', handler);
    assert.ok(result.includes("import type { Packet } from '../bytepacking/Packet';"));
    assert.ok(result.includes('handle: (input: Packet, end: number) => void;'));
    assert.ok(result.includes('while (input.getPos() < end)'));
    assert.ok(result.includes('if (list.size() < list.limit)'));
    assert.ok(result.includes('list: { size: () => number; limit: number;'));
    assert.equal(rewrite('unidentified/class_25.ts', result), result);
});

test('rejects an unrelated reader and an unverified provider', () => {
    const source = handler.replaceAll('readText', 'other');
    assert.equal(rewrite('unidentified/class_25.ts', source), source);
    const unrelated = texture.replaceAll('getFile:', 'other:');
    assert.equal(rewrite('graphics/textures/TextureManager.ts', unrelated), unrelated);
});
