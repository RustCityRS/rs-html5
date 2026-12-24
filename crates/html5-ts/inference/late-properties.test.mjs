import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { lateProperties } = await import('./late-properties.mjs');
const { applyEdits, ts } = await import('./compiler.mjs');

function convert(src) {
    const files = new Map([['a.ts', src]]),
        inspect = compiler(files);
    const run = () => {
        const result = inspect();
        assert.equal(result.diagnostics.length, 0);
        return lateProperties(result.program, result.files);
    };
    const out = applyEdits(
        src,
        run().flatMap((g) => g.edits)
    );
    files.set('a.ts', out);
    assert.equal(run().length, 0);
    const js = (t) => ts.transpileModule(t, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(js(out), js(src));
    return out;
}

test('collect later scalar fields and their copies without adding keys at runtime', () => {
    const out = convert(
        'const row={point:new Float32Array(2)};' +
            '(row as typeof row & {x:number}).x=10;' +
            '(row as typeof row & {width:unknown}).width=(row as typeof row & {x:unknown}).x;' +
            '(row as typeof row & {width:number}).width+=2;'
    );
    assert.match(out, /x\?: number; width\?: number/);
    assert.doesNotMatch(out, / as /);
});
test('conflicting stores, shadowing and properties with no writes remain untouched', () => {
    const input =
        'const row={};' +
        '(row as typeof row & {x:unknown}).x=1;' +
        '(row as typeof row & {x:unknown}).x="text";' +
        'function f(row:{}){return (row as typeof row & {x:number}).x;}' +
        'const y=(row as typeof row & {y:number}).y;';
    assert.equal(convert(input), input);
});
