import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { vectorSources } = await import('./vector-sources.mjs');

function transform(source) {
    const sources = new Map([['file.ts', source]]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const result = applyEdits(
        source,
        vectorSources(program, files).flatMap((g) => g.edits)
    );
    sources.set('file.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    const emit = (s) => ts.transpileModule(s, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(emit(result), emit(source));
    return result;
}

test('trace vector operations through nested record arrays without matching unrelated names', () => {
    const result = transform(`
        type Vec = Float32Array | number[];
        function axis(v: Vec) { return v[0]; }
        function read(rows?: { axis: unknown }[]) {
            const r = rows![0];
            return axis(r.axis as number[] | Float32Array) + axis(r.axis as number[] | Float32Array);
        }
        function forward(state: { rows: { axis: unknown }[] }) { return read(state.rows); }
        const other: { axis: unknown } = { axis: 'y' };
    `);
    assert.equal(result.match(/axis: Float32Array \| number\[\]/g)?.length, 2);
    assert.match(result, /other: \{ axis: unknown \}/);
    assert.doesNotMatch(result, / as /);
});

test('follow local forwarding functions, callback signatures and actual operation input types', () => {
    const result = transform(`
        const x = (v: number[] | Float64Array | Float32Array) => v[0];
        function compute(a: unknown) { return x(a as number[] | Float32Array); }
        const processor: { fn: (value: unknown) => number } = { fn: (value: unknown) => compute(value) };
        const exported: { fn: (value: unknown) => number } = processor;
        exported.fn(new Float64Array(4));
    `);
    assert.doesNotMatch(result, /unknown| as /);
    assert.match(result, /Float32Array \| Float64Array \| number\[\]/);
});

test('retain undefined when storage is cleared and follow an aliased callback result', () => {
    const result = transform(`
        const x = (v: Float32Array | number[]) => v[0];
        function read(state: { load: () => unknown }, clear:boolean) {
            let value: unknown;
            const original = state.load();
            value = original;
            if (clear) value = undefined;
            return value === undefined ? 0 : x(value as Float32Array | number[]);
        }
    `);
    assert.match(result, /load: \(\) => Float32Array \| number\[\]/);
    assert.match(result, /value: Float32Array \| number\[\] \| undefined/);
    assert.doesNotMatch(result, / as /);
});

test('skip contradictory sources and casts without a matching numeric operation', () => {
    const source = `
        const x = (v: Float32Array | number[]) => v[0];
        function forward(a: unknown) { return x(a as Float32Array | number[]); }
        forward('x');
        const identity=(v:unknown)=>v;
        function other(a:unknown){return identity(a as Float32Array | number[]);}
        function nullable(a:Float32Array | null){return x(a as Float32Array | number[]);}
    `;
    assert.equal(transform(source), source);
});
