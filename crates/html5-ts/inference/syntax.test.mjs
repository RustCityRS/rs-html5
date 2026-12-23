import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';

const { modernSyntax } = await import('./syntax.mjs');
const { ts } = await import('./compiler.mjs');

function evaluate(source) {
    const result = ts.transpileModule(source, {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleDetection: ts.ModuleDetectionKind.Legacy },
        reportDiagnostics: true
    });
    assert.deepEqual(
        result.diagnostics.map((d) => d.messageText),
        []
    );
    return runInNewContext(result.outputText);
}

function compare(source) {
    const files = new Map([['fixture.ts', source]]);
    modernSyntax(files);
    const transformed = files.get('fixture.ts');
    assert.equal(evaluate(transformed), evaluate(source));
    return transformed;
}

test('loop counters, destructuring writes, shadowed locals and iteration values use lexical bindings', () => {
    const result = compare(`(function () {
        var total = 0;
        for (var i = 0; i < 3; i++) {
            var value = i + 1;
            ({ total } = { total: total + value });
        }
        for (var k in { x: 1, y: 2 }) total += k.length;
        for (var letter of ['one', 'two']) total += letter.length;
        var delta = 3;
        function nested(delta) { delta++; return delta; }
        return total + nested(delta);
    })();`);
    assert.match(result, /let total = 0/);
    assert.match(result, /for \(let i = 0/);
    assert.match(result, /const value = i/);
    assert.match(result, /for \(const k in/);
    assert.match(result, /for \(const letter of/);
    assert.match(result, /const delta = 3/);
});

test('hoisted reads, skipped branches, shared counters and values surviving repeated iterations keep var semantics', () => {
    const result = compare(`(function (flag) {
        var readers = [];
        var initial = before;
        var before = 7;
        if (flag) { var branch = 2; }
        for (var i = 0; i < 3; i++) {
            var carry;
            if (!i) carry = 5;
            readers.push(() => i + carry);
        }
        return JSON.stringify([initial, before, branch, readers.map(read => read())]);
    })(false);`);
    for (const name of ['before', 'branch', 'i', 'carry']) assert.match(result, new RegExp('let ' + name + '\\b'));
    assert.doesNotMatch(result, /\bvar\b/);
    assert.match(result, /for \(i = 0;/);
});

test('an early callback may only capture a later lexical binding if initialization cannot invoke it', () => {
    const result = compare(`(function () {
        var first = function () { return late; };
        const initial = first();
        var late = 1;
        const pair = function () { return later(); };
        var later = function () { return 9; };
        return JSON.stringify([initial, first(), pair()]);
    })();`);
    assert.match(result, /let late: number;/);
    assert.match(result, /initial = first\(\);\s+late = 1/);
    assert.match(result, /const later =/);
});

test('hoisted assignments retain conditional side effects and evaluation order after directives', () => {
    const result = compare(`(function (enabled) {
        'use strict';
        const log = [];
        const mark = (value: number) => { log.push(value); return value; };
        if (enabled) {
            var first = mark(1), middle: number, last = mark(first + 1);
            middle = mark(3);
        }
        return JSON.stringify([log, first, middle, last, this === undefined]);
    })(true);`);
    assert.match(result, /'use strict';\s+let first: number;/);
    assert.match(result, /first = mark\(1\), last = mark\(first \+ 1\)/);
    assert.doesNotMatch(result, /\bvar\b/);
});

test('callbacks that capture an imported factory result keep its private return type', () => {
    const files = new Map([
        ['Data.ts', 'interface DataApi { id: number; } export const Data = (): DataApi => ({ id: 1 });'],
        ['use.ts', "import { Data } from './Data'; const read = () => data; var data = Data(); export const result = read();"]
    ]);
    modernSyntax(files);
    assert.match(files.get('use.ts'), /let data: ReturnType<typeof Data>;/);
    assert.doesNotMatch(files.get('use.ts'), /\b(?:var|any|DataApi)\b/);
});

test('a single asserted write to a captured callback uses the verified union on the declaration', () => {
    const result = compare(`(function () {
        const set = (f: (() => number) | null) => { (saved as (() => number) | null) = f; };
        const get = () => saved;
        var saved: () => number;
        set(() => 4);
        return get()();
    })();`);
    assert.match(result, /let saved: \(\(\) => number\) \| null;/);
    assert.match(result, /saved = f;/);
});

test('typed helpers, assigned handlers and immediate calls become arrows, literal methods keep their receiver', () => {
    const result = compare(`(function () {
        const helper = function (x: number): number { return x * x; };
        const obj = { n: 3, read: function () { return this.n; } };
        obj.run = function (x: number) { return { result: helper(x) }; };
        return obj.run(obj.read()).result;
    })();`);
    assert.doesNotMatch(result, /\bfunction\b/);
    assert.match(result, /\(x: number\): number =>/);
    assert.match(result, /read\s*\(\)\s*\{ return this\.n/);
});

test('dynamic receiver, lexical arguments, constructor aliases, escaped callbacks and named recursion are preserved', () => {
    const result = compare(`(function () {
        const api = { n: 4 };
        api.read = function () { return (() => this.n)(); };
        api.sum = function () { return arguments[0] + arguments[1]; };
        api.make = function () { return new.target ? 1 : 0; };
        const Ctor = api.make;
        const exported = function () { return 2; };
        const recursive = function count(n) { return n ? count(n - 1) + 1 : 0; };
        return JSON.stringify([api.read(), api.sum(2, 6), api.make(), new Ctor() instanceof Ctor, [0].map(exported), recursive(3)]);
    })();`);
    for (const name of ['read', 'sum', 'make', 'exported', 'recursive']) assert.ok(result.includes(name + ' = function'));
});

test('a constructor or reflective property read in another file rules out a method conversion', () => {
    const files = new Map([
        ['a.ts', 'export const api = {}; api.make = function () {}; api.read = function () {};'],
        ['b.ts', "import { api } from './a'; api.make(); new api.make(); api.read(); api['read'].prototype;"]
    ]);
    modernSyntax(files);
    assert.equal(files.get('a.ts').match(/\bfunction\b/g).length, 2);
});

test('computed or destructured constructors stay constructible even when ordinary calls also exist', () => {
    const result = compare(`(function (name) {
        const api = {};
        api.create = function () { return 1; };
        const other = { init: function () { return 2; } };
        const { init: saved } = other;
        return [api.create(), other.init(), new api[name]() instanceof api.create, new saved() instanceof saved].join();
    })('create');`);
    assert.match(result, /api.create = function/);
    assert.match(result, /init: function/);
});

test('a typed write to an asserted target precludes const and module globals keep exported bindings', () => {
    const result = compare('(function () { var n = 1; (n as number) = 2; return n; })();');
    assert.match(result, /let n = 1/);
    const files = new Map([['api.ts', 'var n = 1; export var make = function () { return n; };']]);
    modernSyntax(files);
    assert.match(files.get('api.ts'), /const n = 1; export var make = function/);
});

test('repeated declarations reuse one binding without shadowing parameters, script globals, or direct eval', () => {
    assert.match(compare('var shared = 1; shared;'), /^var shared/);
    const repeated = compare('(function (a) { var a = a + 1; var n = a; var n = n + 1; return n; })(2);');
    assert.doesNotMatch(repeated, /\bvar\b|\blet a\b/);
    assert.equal(repeated.match(/\blet n\b/g).length, 1);
    const dynamic = '(function () { if (true) { var value = 5; } return eval("value"); })();';
    assert.equal(compare(dynamic), dynamic);
});
