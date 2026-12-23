import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const cwd = process.cwd();
if (!existsSync('node_modules/typescript6')) {
    process.chdir(fileURLToPath(new URL('../../../out/rs3/858/', import.meta.url)));
}
const { recover } = await import('./emit.mjs');
process.chdir(cwd);

function emitted(body) {
    const path = 'Sample.js';
    return recover(path, 'var Sample = ' + body + ';', new Map([['Sample', path]])).source;
}

test('a callback returned from a local helper carries the contract of its invocations', () => {
    const result = emitted(`function(handler) {
        function through(cb) { return cb; }
        const run = through(handler);
        run(5);
    }`);
    assert.match(result, /handler: \(arg0: number\) => void/);
    assert.match(result, /cb: \(arg0: number\) => void/);
    const consumed = emitted('function(handler) { const next = handler; return next(4) * 3; }');
    assert.match(consumed, /handler: \(arg0: number\) => number/);
});

test('a mixed-use callback stays open, and calling a reassigned binding does not constrain its old value', () => {
    const mixed = emitted('function(handler) { const copy = handler; copy(4); return handler(5); }');
    assert.match(mixed, /handler: \(arg0: number\) => unknown/);
    const changed = emitted('function(first, second) { let cb = first; cb = second; cb(4); }');
    assert.match(changed, /first: unknown/);
    assert.match(changed, /second: unknown/);
});

test('typed subarrays retain their view and element types through local return and parameter aliases', () => {
    const result = emitted(`function() {
        const bytes = new Uint16Array(9);
        function part() { return bytes.subarray(2); }
        const view = part();
        function accept(x) { return x[0]; }
        return accept(view);
    }`);
    assert.match(result, /accept\(x: Uint16Array\): number/);
    const mixed = emitted(`function(flag, done) {
        const data = flag ? new Uint8Array(1) : new Float32Array(4);
        done(data.slice(0));
    }`);
    assert.match(mixed, /done: \(arg0: unknown\) => void/);
});

test('a numeric view constrains set and forEach, while ordinary array slicing keeps the element type', () => {
    const view = emitted(`function(data, offset) {
        const bytes = new Uint16Array(8);
        bytes.set(data, offset);
        bytes.forEach(function(value, index, array) { return array[index] + value; });
    }`);
    assert.match(view, /data: ArrayLike<number>, offset: number/);
    assert.match(view, /value: number, index: number, array: Uint16Array/);
    const array = emitted(`function(done) {
        const values = ['a', 'b'];
        values.slice(1).forEach(function(value, index) { done(value, index); });
    }`);
    assert.match(array, /done: \(arg0: string, arg1: number\) => void/);
});
