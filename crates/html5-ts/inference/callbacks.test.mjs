import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';

const { ts, walk } = await import('./compiler.mjs');
const { convertCallbacks } = await import('./callbacks.mjs');

function convert(source, consumer = '') {
    const files = new Map([
        ['source.ts', source],
        ['consumer.ts', consumer]
    ]);
    convertCallbacks(files);
    const result = files.get('source.ts');
    const tree = ts.createSourceFile('source.ts', result, ts.ScriptTarget.Latest, true);
    assert.equal(tree.parseDiagnostics.length, 0, result);
    convertCallbacks(files);
    assert.equal(files.get('source.ts'), result);
    return result;
}

function run(source) {
    const options = { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, strict: true };
    const exports = {};
    runInNewContext(ts.transpileModule(source, { compilerOptions: options }).outputText, { exports });
    return exports;
}

test('a typed loop capture becomes a block with a distinct alias for each deferred callback', () => {
    const before = `
        interface Metadata { size: number }
        export const records: { name: string }[] = [];
        export const pending: (() => void)[] = [];
        const saved = 'outer';
        for (const name of ['first', 'second']) {
            const entry = { name };
            records.push(entry);
            (((saved: Metadata): void => {
                pending.push(() => { saved.size = name.length; });
            }) as ((saved: Metadata) => void) & ((value: typeof entry) => void))(entry);
        }
        export const marker = saved;
    `;
    const result = convert(before);
    assert.match(result, /const saved = entry as typeof entry & \(Metadata\);/);
    assert.doesNotMatch(result, /\)\(entry\)/);
    const { records, pending, marker } = run(result);
    assert.equal(marker, 'outer');
    assert.equal(records[0].size, undefined);
    pending[1]();
    assert.equal(records[1].size, 6);
    assert.equal(records[0].size, undefined);
    pending[0]();
    assert.equal(records[0].size, 5);
});

test('argument shadowing, reassignment, async boundaries and different type assertions retain their wrappers', () => {
    const original =
        '(((saved: Metadata) => { read(() => saved.size); }) as ((saved: Metadata) => void) & ((entry: typeof row) => void))(row);';
    for (const input of [
        original.replaceAll('row', 'saved'),
        original.replace('saved.size', 'saved = other'),
        original.replace('(saved: Metadata)', 'async (saved: Metadata)'),
        original.replace('typeof row', 'typeof other'),
        original.replace('(row);', '(getEntry());'),
        original.replace('read(', 'return read(')
    ])
        assert.equal(convert(input), input);
});

test('callback arguments, generic factories and returned closures become arrows', () => {
    const before = [
        'export const wrap = function <T>(x: T) { return function () { return x; }; };',
        'export const numbers = [3, 1, 2].sort(function (a, b) { return a - b; });',
        'export const twice = function (n: number) { return n * 2; } as (n: number) => number;'
    ].join('\n');
    const after = convert(before);
    assert.doesNotMatch(after, /\bfunction\b/);
    const { wrap, numbers, twice } = run(after);
    assert.equal(wrap('value')(), 'value');
    assert.deepEqual([...numbers], [1, 2, 3]);
    assert.equal(twice(4), 8);
});

test('object methods, assigned listeners and nested arrows keep dynamic receivers and arguments', () => {
    const before = [
        'export const counter = { value: 1, get: function () { return this.value; } };',
        'export const events = {} as { send: (n: number) => number };',
        'events.send = function (this: { value: number }, n: number) {',
        '    const measure = () => this.value + arguments.length + n;',
        '    return measure();',
        '};'
    ].join('\n');
    const after = convert(before);
    assert.match(after, /get\s*\(\)/);
    assert.match(after, /function send\b/);
    const { counter, events } = run(after);
    assert.equal(counter.get.call({ value: 6 }), 6);
    assert.equal(events.send.call({ value: 5 }, 2, 3), 9);
});

test('construction and prototype access cross assignment and module aliases', () => {
    const before = [
        'const make = function (value: number) { return { value }; };',
        'export const Alias = make;',
        'export const api = { create: function () { return {}; } };'
    ].join('\n');
    const after = convert(before, "import { Alias as Factory, api } from './source'; new Factory(3); api.create.prototype;");
    const { Alias, api } = run(after);
    assert.equal(new Alias(9).value, 9);
    assert.equal(typeof api.create.prototype, 'object');
    walk(ts.createSourceFile('source.ts', after, ts.ScriptTarget.Latest), (node) => {
        if (ts.isFunctionExpression(node)) assert.ok(node.name);
    });
});

test('a base passed to a registration hook keeps its own prototype even when its factory returns another object', () => {
    const result = convert(
        'export const Base = function () { return {}; };',
        "import { Base } from './source'; (globalThis as typeof globalThis & RuntimeHelpers).inherit(Base, Child);"
    );
    const { Base } = run(result);
    assert.equal(Base.prototype.constructor, Base);
    assert.equal(Object.getPrototypeOf(Object.create(Base.prototype)), Base.prototype);
});

test('a method name cannot capture a reference to an outer helper', () => {
    const before = [
        'const read = () => 42;',
        'export const api = {} as { read: () => number };',
        'api.read = function (this: unknown) { return read(); };'
    ].join('\n');
    const after = convert(before);
    assert.equal(run(after).api.read(), 42);
});
