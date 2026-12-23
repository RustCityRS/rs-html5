import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { compileFunction, runInNewContext } from 'node:vm';
import './test-compiler.mjs';

const { ts } = await import('./compiler.mjs');
const { liftModules, modernizePrototypes, promoteConstructors } = await import('./es-modules.mjs');

function modernize(files) {
    const sources = new Map(Object.entries(files));
    modernizePrototypes(sources);
    liftModules(sources);
    promoteConstructors(sources);
    return sources;
}

// Exercise the generated project's actual TS-to-classic transformer.
async function classicScript(files, names = {}) {
    const tool = readFileSync(new URL('../../../std/tools/bundle.ts', import.meta.url), 'utf8');
    const body = tool.slice(tool.indexOf('const compilerOptions'), tool.indexOf('async function compile('));
    const js = ts.transpileModule(body, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    const create = compileFunction(js + '\nreturn { readStatement, runtimeNames };', ['ts', 'Bun']);
    const { readStatement, runtimeNames } = create(ts, { file: (path) => ({ text: () => files.get(path) }) });
    const restore = runtimeNames(names);
    return (await Promise.all([...files.keys()].map((path) => readStatement(path, restore)))).join('\n');
}

test('side-effect modules register once, keep their undefined result and install callable base hooks', () => {
    const source = `
        export const BrowserRuntime = (function () {
            const runtime = globalThis;
            runtime.inherit = function (b, d) {
                const c = function () {};
                c.prototype = b.prototype;
                d.prototype = new c();
                d.prototype.alias = d;
            };
            runtime.initialize = function (c, b) {
                b.apply(c, Array.prototype.slice.call(arguments, 2));
            };
            register();
        })();`;
    const files = modernize({ 'BrowserRuntime.ts': source });
    const result = files.get('BrowserRuntime.ts');
    assert.doesNotMatch(result, /\(function|\.prototype\s*=/);
    const exports = {};
    const events = [];
    const context = { exports, register: () => events.push('start') };
    const compilerOptions = { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 };
    runInNewContext(ts.transpileModule(result, { compilerOptions }).outputText, context);
    assert.deepEqual(events, ['start']);
    assert.equal(exports.BrowserRuntime, undefined);
    function Base(value, offset) {
        this.value = value + offset;
    }
    function Child() {
        context.initialize(this, Base, 30, 12);
    }
    context.inherit(Base, Child);
    const item = new Child();
    assert.ok(item instanceof Base);
    assert.equal(item.value, 42);
    assert.equal(item.alias, Child);
    assert.deepEqual(Object.keys(Child.prototype), ['alias']);
});

test('lift stateful initializers without leaking private names between classic script modules', async () => {
    const files = modernize({
        'First.ts': `'use strict'; export const First = (function () {
            let x = log.push(1);
            return { next() { return ++x; } };
        })();`,
        'Second.ts': `import { First } from './First';
            export const Second = (function () {
                const x = log.push(2);
                return function () { return x + First.next(); };
            })();`
    });
    assert.match(files.get('First.ts'), /let x = log/);
    for (const text of files.values()) assert.doesNotMatch(text, /\(function/);
    const script = await classicScript(files);
    const log = [];
    const result = runInNewContext(script + '\n[Second(), Second(), First.next()];', { log });
    assert.deepEqual(log, [1, 2]);
    assert.deepEqual([...result], [4, 5, 4]);
    assert.match(script, /^['"]use strict['"]/);
});

test('keep late private bindings and ordered registrations inside each direct export', async () => {
    const files = new Map([
        [
            'Data.ts',
            `export const Data = { read() { return ++value; } };
            let value = log.push('data');
            Data.field_1 = Data.read();
            globalThis.registered = Data;`
        ],
        [
            'Counter.ts',
            `import { Data } from './Data';
            let value = log.push('counter');
            export class Counter { static read() { return ++value; } }
            Counter.initial = Counter.read() + Data.read();
            log.push(Counter.initial);`
        ]
    ]);
    const script = await classicScript(files, { field_1: '_ready' });
    const log = [];
    const result = runInNewContext(script + '\n[registered === Data, Data._ready, Data.read(), Counter.read(), typeof value];', { log });
    assert.deepEqual(log, ['data', 'counter', 6]);
    assert.deepEqual([...result], [true, 2, 4, 4, 'undefined']);
});

test('bundle native static classes with private state and callable public aliases', async () => {
    const files = new Map([
        [
            'class_1.ts',
            `export class class_1 {
                private constructor() {}
                static #field_2 = 1;
                static field_1 = 3;
                static #increment(n: number) { return class_1.#field_2 += n; }
                static method_1(n: number) { return class_1.#increment(n * class_1.field_1); }
                static read() { return class_1.#field_2; }
            }
            globalThis.callback = class_1.method_1;`
        ]
    ]);
    const script = await classicScript(files, { class_1: 'Pack', field_1: '_scale', field_2: '_hidden', method_1: '_add' });
    const { Pack, callback } = runInNewContext(script + '\n({ Pack, callback })');
    assert.equal(typeof Pack, 'function');
    assert.deepEqual(Object.keys(Pack), ['_scale']);
    assert.deepEqual(Object.getOwnPropertyNames(Pack).sort(), ['_add', '_scale', 'length', 'name', 'prototype', 'read']);
    assert.equal(callback, Pack._add);
    assert.equal(callback(2), 7);
    assert.equal(Pack.read(), 7);
    Pack._scale = 2;
    assert.equal(callback(1), 9);
});

test('retain recursive calls during registration and expose the function on the worker global', async () => {
    const files = new Map([
        [
            'run.ts',
            `export function run(n) { return n ? run(n - 1) + 1 : value; }
            const value = 5;
            globalThis.initial = run(2);`
        ],
        [
            'read.ts',
            `export const read = (n) => n ? read(n - 1) + 1 : value;
            const value = 10;
            globalThis.result = read(3);`
        ]
    ]);
    const script = await classicScript(files);
    const result = runInNewContext(script + '\n[globalThis.run === run, initial, result, read(1), typeof value];');
    assert.deepEqual([...result], [true, 7, 13, 11, 'undefined']);
});

test('retain wrappers that rely on invocation or control flow', () => {
    for (const body of [
        'if (flag) return 1; return 2;',
        'return this;',
        'return arguments[0];',
        'return () => this;',
        'return eval(code);',
        'const X = {}; return X;'
    ]) {
        const text = 'export const X = (function () { ' + body + ' })();';
        assert.equal(modernize({ 'X.ts': text }).get('X.ts'), text);
    }
});

const record = `
    export interface RecordItem { value: number; get(): number; }
    export const RecordItem = (function () {
        interface RecordItemImpl extends RecordItem {}
        class RecordItemImpl {
            constructor(value: number) { this.value = value; }
            get(this: RecordItem) { return this.value; }
        }
        return function (value: number) { return new RecordItemImpl(value); };
    })();`;

test('promote public classes and rewrite imported uses without capturing shadowed variables or object keys', () => {
    const files = modernize({
        'RecordItem.ts': record,
        'consumer.ts': `import { RecordItem } from './RecordItem';
            const first = RecordItem(RecordItem(1).get());
            const second = (RecordItem as ((x: number) => RecordItem) & typeof RecordItem)(2);
            function nested(RecordItem: () => number) { return RecordItem(); }
            const obj = { RecordItem: 42 };`
    });
    assert.match(files.get('RecordItem.ts'), /export class RecordItem/);
    assert.doesNotMatch(files.get('RecordItem.ts'), /RecordItemImpl/);
    const calls = files.get('consumer.ts');
    assert.match(calls, /new RecordItem\(new RecordItem\(1\)\.get\(\)\)/);
    assert.match(calls, /new \(RecordItem as \(new \(x: number\) => RecordItem\)/);
    assert.match(calls, /return RecordItem\(\)/);
    assert.match(calls, /RecordItem: 42/);
});

test('retain factories with indirect calls, escaping identities, argument inspection or changed argument lists', () => {
    for (const use of ['const alias = RecordItem;', 'register(RecordItem);', 'RecordItem.call(null, 3);', 'const ref = { RecordItem };']) {
        const files = modernize({
            'RecordItem.ts': record,
            'consumer.ts': "import { RecordItem } from './RecordItem'; RecordItem(3); " + use
        });
        assert.doesNotMatch(files.get('RecordItem.ts'), /export class/);
        assert.doesNotMatch(files.get('consumer.ts'), /new RecordItem/);
    }
    for (const text of [
        record.replace('this.value = value', 'this.value = arguments.length'),
        record.replace('Impl(value)', 'Impl(value + 1)')
    ]) {
        const files = modernize({
            'RecordItem.ts': text,
            'consumer.ts': "import { RecordItem } from './RecordItem'; RecordItem(3);"
        });
        assert.doesNotMatch(files.get('consumer.ts'), /new RecordItem/);
    }
});
