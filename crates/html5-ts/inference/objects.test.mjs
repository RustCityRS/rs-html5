import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';

const { ts } = await import('./compiler.mjs');
const { convertObjects } = await import('./objects.mjs');

function convert(source, consumer = '') {
    const files = new Map([
        ['api.ts', source],
        ['consumer.ts', consumer]
    ]);
    convertObjects(files);
    const output = files.get('api.ts');
    convertObjects(files);
    assert.equal(files.get('api.ts'), output);
    return output;
}

function run(source) {
    const compilerOptions = { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, strict: true };
    const { outputText } = ts.transpileModule(source, { compilerOptions });
    const exports = {};
    runInNewContext(outputText, { exports });
    return exports;
}

test('closure records retain per-call state, key order, dynamic receivers and detached callbacks', () => {
    const before = [
        'interface MeterApi { get(): number; set(next: number): void; read(): number; reset: () => void; }',
        'export const Meter = function (start: number) {',
        '    const api = {} as MeterApi;',
        '    let value = start;',
        '    api.get = function () { return value; };',
        '    api.set = function (next) { value = next; };',
        '    api.read = function () { return this.get(); };',
        '    const reset = function () { value = start; };',
        '    api.reset = reset;',
        '    return api;',
        '};'
    ].join('\n');
    const after = convert(before);
    assert.match(after, /const api: MeterApi = \{/);
    assert.doesNotMatch(after, /api\.\w+ = function/);
    function observe({ Meter }) {
        const a = Meter(3);
        const b = Meter(7);
        const { get, set, read, reset } = a;
        set.call(b, 12);
        const result = [Reflect.ownKeys(a), Object.keys(a), a.get === b.get, get(), read.call(b), b.get()];
        reset();
        return [...result, get()];
    }
    assert.deepEqual(observe(run(after)), observe(run(before)));
});

test('a published singleton keeps early registration, replacements and callback identity', () => {
    const before = [
        'export const trace: string[] = [];',
        'interface AppApi { init(): void; draw(): void; stop(): void; }',
        'export const App = (function () {',
        '    const a = {} as AppApi;',
        '    a.init = function () { trace.push("first"); };',
        '    const first = a.init;',
        '    trace.push(Object.keys(a).join(","));',
        '    a.draw = function () { first(); };',
        '    a.stop = function () { this.init(); };',
        '    a.init = function () { trace.push("second"); };',
        '    return a;',
        '})();'
    ].join('\n');
    const after = convert(before);
    assert.match(after, /Object\.assign\(a,/);
    function observe({ App, trace }) {
        const { draw } = App;
        draw();
        App.stop();
        return [[...trace], Object.keys(App)];
    }
    assert.deepEqual(observe(run(after)), observe(run(before)));
});

test('methods added by a factory keep the base object and the order of its writes', () => {
    const before = [
        'export const base = { count: 4 };',
        'const create = () => base;',
        'export const make = function () {',
        '    const a = create() as typeof base & { get(): number; add(): void };',
        '    a.get = function () { return this.count; };',
        '    a.add = function () { this.count++; };',
        '    return a;',
        '};'
    ].join('\n');
    const after = convert(before);
    assert.match(after, /Object\.assign\(a,/);
    const { make, base } = run(after);
    const obj = make();
    assert.equal(obj, base);
    obj.add();
    assert.equal(obj.get(), 5);
    assert.deepEqual(Object.keys(obj), ['count', 'get', 'add']);
});

test('keep constructors, __proto__ writes and effectful values at their original sites', () => {
    const source = [
        'export const make = function () {',
        '    const api = {} as Api;',
        '    api.Ctor = function () {};',
        '    api.__proto__ = value;',
        '    api.other = next();',
        '    return api;',
        '};'
    ].join('\n');
    assert.equal(convert(source, 'new service.Ctor();'), source);
});

test('generic records keep private fields, replacement order, and detached methods', () => {
    const before = [
        'interface BarOptions<T> { type: T; duration: number }',
        'interface BarApi<T> { getType(): T; getTime(): number; replace(next: BarOptions<T>): void }',
        'export const Bar = function<T>(arg: BarOptions<T>): BarApi<T> {',
        '    const b = {} as BarApi<T>;',
        '    let t: T;',
        '    b.getType = function () { return t; };',
        '    let d: number;',
        '    b.getTime = function () { return d; };',
        '    b.replace = function (next) { t = next.type; d = next.duration; };',
        '    const init = b.replace;',
        '    init(arg);',
        '    return b;',
        '};'
    ].join('\n');
    const after = convert(before);
    assert.match(after, /fields\.type = next\.type/);
    assert.match(after, /return fields\.duration/);
    function observe({ Bar }) {
        const options = { type: 'a', duration: 3 };
        const b = Bar(options);
        options.duration = 9;
        const { replace, getTime, getType } = b;
        const next = {
            type: 'b',
            get duration() {
                throw new Error('read failed');
            }
        };
        assert.throws(() => replace(next), /read failed/);
        return [getType(), getTime(), Reflect.ownKeys(b)];
    }
    assert.deepEqual(observe(run(after)), observe(run(before)));
});

test('a reusable callback is shared while a single-use helper becomes a method', () => {
    const before = [
        'interface WatchApi { now(): number; first(): number; second(): number; }',
        'export const Watch = (function () {',
        '    const a = {} as WatchApi;',
        '    const read = function () { return 1; };',
        '    a.now = read;',
        '    const shared = function () { return 2; };',
        '    a.first = shared;',
        '    a.second = shared;',
        '    return a;',
        '})();'
    ].join('\n');
    const after = convert(before);
    assert.doesNotMatch(after, /const read/);
    const { Watch } = run(after);
    assert.equal(Watch.first, Watch.second);
    assert.equal(Watch.now(), 1);
});
