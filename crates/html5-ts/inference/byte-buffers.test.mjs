import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { byteBuffers } = await import('./byte-buffers.mjs');

function transform(files) {
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, noLib: true, noResolve: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (path) => files[path];
    const program = ts.createProgram(Object.keys(files), options, host);
    const result = { ...files };
    for (const { file, edits } of byteBuffers(program, program.getSourceFiles())) result[file.fileName] = applyEdits(file.text, edits);
    return result;
}

const packet = `
interface Packet {
    data: ArrayBuffer | undefined;
    field_91: Uint8Array | undefined;
    getData(): ArrayBuffer | undefined;
    method_1(): Uint8Array | undefined;
    pos: number;
}
interface PacketImpl extends Packet {}
class PacketImpl {
    constructor(size?: number, buffer?: ArrayBuffer) {
        this.data = undefined;
        this.field_91 = undefined;
        this.pos = 0;
        if (size !== undefined) {
            this.data = new ArrayBuffer(size);
            this.field_91 = new Uint8Array(this.data);
        } else if (buffer !== undefined) {
            this.data = buffer;
            this.field_91 = new Uint8Array(this.data);
        } else {
            throw new Error('missing');
        }
    }
    getData(): ArrayBuffer | undefined { return this.data; }
    method_1(): Uint8Array | undefined { return this.field_91; }
    g1(): number { return this.field_91![this.pos++]; }
}
`;

test('prove backing buffers in both constructor branches and preserve own field order, byte offsets, shared storage and errors', () => {
    const result = transform({ 'Packet.ts': packet })['Packet.ts'];
    assert.match(result, /getData\(\): ArrayBuffer \{ return this.data; \}/);
    assert.match(result, /g1\(\): number \{ return this.field_91\[this.pos\+\+\]; \}/);
    assert.doesNotMatch(result, /this\.field_91!|this\.data = undefined/);
    for (const source of [packet, result]) {
        const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
        const Packet = runInNewContext(js + '\nPacketImpl');
        const original = new Packet(2);
        const copy = new Packet(undefined, original.getData());
        assert.deepEqual(Object.keys(copy), ['data', 'field_91', 'pos']);
        original.method_1()[0] = 201;
        assert.equal(copy.g1(), 201);
        assert.equal(copy.pos, 1);
        assert.throws(() => new Packet(), /missing/);
    }
});

test('do not tighten an incomplete or resettable packet', () => {
    for (const source of [
        packet.replace('this.data = buffer;', ''),
        packet.replace("throw new Error('missing');", 'return;'),
        packet.replace('this.pos = 0;', 'this.pos = 0; this.data = undefined;')
    ]) {
        assert.equal(transform({ 'Packet.ts': source })['Packet.ts'], source);
    }
});

test('recover byte readers and writers through the codec import, including unmapped wrapper names', () => {
    const codec = `
    interface Codec { method_8: (a: number[], d: number[]) => number; append: (a: number[]) => void; }
    export const Huffman: Codec = {
        method_8(a: number[], d: number[]) { d[0] = a[0]; return 1; },
        append(a: number[]) { a.push(3); }
    };`;
    const wrapper = `
    import { Huffman } from './Huffman';
    interface Api { write: (p: {getData: () => unknown; getPos: () => unknown}, s: string) => number; }
    let codec: typeof Huffman;
    export const class_123: Api = {
        write(p, s) {
            const start = p.getPos();
            const written = (codec.method_8 as (a: number[], b: Uint8Array) => number)([20], new Uint8Array(p.getData() as Iterable<number>));
            return (p.getPos() as number) - (start as number);
        }
    };`;
    const files = transform({ 'Packet.ts': packet, 'Huffman.ts': codec, 'class_123.ts': wrapper });
    assert.equal(files['Huffman.ts'].match(/number\[\] \| Uint8Array/g)?.length, 4);
    assert.match(files['Huffman.ts'], /append\(a: number\[\]\)/);
    const result = files['class_123.ts'];
    assert.match(result, /write: \(p: Packet/);
    assert.match(result, /codec\.method_8\(\[20\], new Uint8Array\(p.getData\(\)\)\)/);
    assert.match(result, /return p.getPos\(\) - start/);
    assert.doesNotMatch(result, /\bas\b/);
});

test('keep JS5 probe order, fetch once and return false when the index is still unavailable', () => {
    const files = transform({
        'Packet.ts': packet,
        'Js5ResourceProvider.ts': 'export const Js5ResourceProvider = {};',
        'Client.ts': `
            interface Settings { getID(): number; }
            declare const archive: Settings;
            class_42.init(Js5ResourceProvider, archive, 'huffman');`,
        'Huffman.ts': `
            interface Api { ready: () => boolean; }
            const Huffman: Api = {
                ready() {
                    if (!provider.isAvailable(archive)) { return false; }
                    const group = provider.load(archive).id(name);
                    return group === 3;
                }
            };`
    });
    const run = ts.transpileModule(files['Huffman.ts'], {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
    }).outputText;
    for (const [ready, index, expected, order] of [
        [false, null, false, ['probe']],
        [true, null, false, ['probe', 'load']],
        [true, { id: () => 3 }, true, ['probe', 'load']]
    ]) {
        const calls = [];
        const provider = {
            isAvailable() {
                calls.push('probe');
                return ready;
            },
            load() {
                calls.push('load');
                return index;
            }
        };
        const result = runInNewContext(run + '\nHuffman.ready()', { provider, archive: {}, name: 'huffman', exports: {} });
        assert.equal(result, expected);
        assert.deepEqual(calls, order);
    }
});
