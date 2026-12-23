import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { packetArrays } = await import('./packet-arrays.mjs');

function refine(files) {
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, noLib: true, noResolve: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (file) => files[file];
    const program = ts.createProgram(Object.keys(files), options, host);
    return Object.fromEntries(
        program
            .getSourceFiles()
            .map((file) => [file.fileName, applyEdits(file.text, packetArrays(file, program.getTypeChecker(), program))])
    );
}

const packet = `
export interface Packet {
    g1(): number;
    g2(): number;
    gFloatArray(out: number[], start?: number): void;
}
class Impl {
    g1(this: Packet): number { return this.arr[this.pos++]; }
    g2(this: Packet): number {
        this.pos += 2;
        return (this.arr![this.pos - 2] << 8) + this.arr![this.pos - 1];
    }
    gFloatArray(this: Packet, out: number[], start = 0): void {
        const view = new DataView(this.data);
        for (let i = start; i < out.length; i++) out[i] = view.getFloat32(this.pos);
    }
}`;
const camera = `
import type { Packet } from './Packet';
interface Camera { decode: (packet: Packet) => void; }
const value = {} as Camera;
Object.assign(value, {
    decode(input: { g1: () => number; g2: () => unknown; gFloatArray: (a: Float32Array) => void }) {
        input.gFloatArray(vector);
    }
});`;

test('type mapped and unmapped float destinations and reuse the decoder contract without changing reads', () => {
    for (const rename of [(s) => s, (s) => s.replaceAll('gFloatArray', 'method_5').replaceAll('g2', 'method_7')]) {
        const result = refine({ 'Packet.ts': rename(packet), 'Camera.ts': rename(camera) });
        assert.equal(result['Packet.ts'], rename(packet.replaceAll('number[]', 'number[] | Float32Array')));
        assert.equal(result['Camera.ts'], rename(camera.replace(/input: \{[^}]+\}/, 'input: Packet')));
    }
});

test('leave incompatible destinations, additional members and unrelated object contracts alone', () => {
    const mutating = packet.replace('const view', 'out.push(5); const view');
    assert.equal(refine({ 'Packet.ts': mutating })['Packet.ts'], mutating);
    for (const source of [camera.replace('g1:', 'custom:'), camera.replace('packet: Packet', 'packet: Other')]) {
        assert.equal(refine({ 'Packet.ts': packet, 'Camera.ts': source })['Camera.ts'], source);
    }
});

test('remove only a proven numeric matrix cast at a Packet float reader', () => {
    const matrix = `
        type NumericArray = Float32Array | number[];
        export const mat4_ = { identity(dest?: NumericArray) {
            if (!dest) dest = new Float32Array(16);
            return dest;
        } };`;
    const source = `
        import { mat4_ } from './mat4';
        import type { Packet } from './Packet';
        function decode(p: Packet, other: Other, unknowns: unknown) {
            const data = mat4_.identity();
            p.gFloatArray(data as number[], 0, 3);
            other.gFloatArray(data as number[]);
            p.gFloatArray(unknowns as number[]);
        }`;
    const result = refine({ 'Packet.ts': packet, 'mat4.ts': matrix, 'Skeleton.ts': source });
    assert.equal(result['Skeleton.ts'], source.replace('data as number[]', 'data'));
});
