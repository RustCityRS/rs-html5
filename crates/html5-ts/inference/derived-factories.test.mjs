import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { derivedFactories } = await import('./derived-factories.mjs');
const { ts } = await import('./compiler.mjs');

test('moves literal annotations to independent data fields', () => {
    const sources = new Map([
        [
            'Tile.ts',
            `
        export const Tile = (arg0?:unknown) => {
            return { height: -1, data: null as number[] | null, visible: false };
        };
        export const create = (): ReturnType<typeof Tile> => Tile();`
        ]
    ]);
    derivedFactories(sources);
    const code = sources.get('Tile.ts');
    assert.match(code, /export class Tile/);
    assert.match(code, /data: number\[\] \| null = null/);
    assert.match(code, /\(\): Tile => new Tile\(\)/);
    const { create } = execute(code);
    const a = create();
    a.data = [5];
    assert.deepEqual({ ...create() }, { height: -1, data: null, visible: false });
});

const parent = `
export type Counter = {
    // mapped read
    read: () => number;
    advance: () => void;
};
// mapped base
export const Counter = (options: {initial: number}) => {
    const value = {};
    let count: number;
    (value as typeof value & {read: () => number}).read = (): number => count;
    (value as typeof value & {advance: () => void}).advance = (): void => {
        count++;
        if ((value as typeof value & {notify: unknown}).notify !== undefined) {
            (value as typeof value & {notify: (count:number) => void}).notify(count);
        }
    };
    if (options.initial !== undefined) {
        count = options.initial;
    } else {
        throw new Error('missing initial');
    }
    return value;
};`;

const child = `
// mapped child
export const HistoryCounter = (input: {start: number}) => {
    let instance: Counter & {
        // mapped last
        latest: () => number;
        notify: (n:number) => void;
    };
    let last = -1;
    if(input.start !== undefined) {
        instance = Counter({ initial: input.start }) as Counter & { latest: () => number; notify: (n:number) => void };
    } else {
        throw new Error('missing start');
    }
    instance.notify = (n: number) => { last = n };
    instance.latest = function latest(): number {
        return last + instance.read();
    };
    return instance;
};
export const make = () => HistoryCounter({start: 3});`;

function execute(code) {
    const output = ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } });
    const exports = {};
    new Function('exports', output.outputText)(exports);
    return exports;
}

test('derives classes with own callbacks, optional hooks and the original key order', () => {
    const sources = new Map([['Counter.ts', parent + child]]);
    const result = derivedFactories(sources);
    assert.equal(result.diagnostics.length, 0);
    const code = sources.get('Counter.ts');
    assert.match(code, /export class Counter/);
    assert.match(code, /export class HistoryCounter extends Counter/);
    assert.match(code, /notify\?\(count:number\): void;/);
    assert.match(code, /override readonly notify/);
    assert.match(code, /new HistoryCounter\(/);
    assert.match(code, /constructor\(input: \{start: number\}\) \{\s*if \(input.start === undefined\)/);
    assert.doesNotMatch(code, /\bas\b|type Counter/);
    for (const label of ['base', 'child', 'last', 'read']) assert.ok(code.includes('// mapped ' + label));
    const actual = execute(code);
    const expected = execute(parent + child);
    const counter = new actual.Counter({ initial: 1 });
    assert.deepEqual(Object.keys(counter), Object.keys(expected.Counter({ initial: 1 })));
    assert.equal('notify' in counter, false);
    counter.advance();
    assert.equal(counter.read(), 2);
    const history = actual.make();
    assert.ok(history instanceof actual.Counter);
    assert.deepEqual(Object.keys(history), Object.keys(expected.make()));
    const { advance, latest } = history;
    advance();
    assert.equal(latest(), 8);
    assert.throws(() => new actual.HistoryCounter({}), /missing start/);
    assert.throws(() => new actual.Counter({}), /missing initial/);
    const previous = new Map(sources);
    derivedFactories(sources);
    assert.deepEqual(sources, previous);
});

test('resolves imports by symbol and rewrites ReturnType and calls together', () => {
    const sources = new Map([
        ['Base.ts', parent],
        ['Child.ts', `import { Counter as Parent } from './Base';\n` + child.replace(/\bCounter\b/g, 'Parent')],
        [
            'Caller.ts',
            `import { HistoryCounter as Create } from './Child';
        export const build = (): ReturnType<typeof Create> => Create({start: 1});`
        ]
    ]);
    derivedFactories(sources);
    assert.match(sources.get('Child.ts'), /class HistoryCounter extends Parent/);
    assert.match(sources.get('Caller.ts'), /\(\): Create => new Create\(/);
});

test('keeps escaped factories callable and skips observation of a partially populated result', () => {
    for (const source of [
        parent + child + '\nexport const callback = HistoryCounter;',
        parent + child.replace('instance.notify =', 'Object.keys(instance); instance.notify ='),
        parent + child.replace('instance.notify =', 'if(input.start < 0) return instance; instance.notify =')
    ]) {
        const sources = new Map([['Counter.ts', source]]);
        const result = derivedFactories(sources);
        assert.equal(result.diagnostics.length, 0);
        assert.equal(sources.get('Counter.ts'), source);
    }
});

const placeholder = `
export class RendererBase {
    update: (n?:unknown)=>void;
    constructor() {
        this.update = (n?:unknown) => {};
    }
}
export const Renderer = (initial:number) => {
    let state=initial;
    const result = new RendererBase() as RendererBase & { read:()=>number; offset:(n:unknown)=>number; };
    result.read = ():number => state;
    Object.defineProperty(result, 'update', {
        enumerable: true,
        writable: true,
        configurable: true,
        value: (n:number): void => {state=n;}
    });
    Object.defineProperty(result, 'offset', {
        enumerable: true,
        writable: true,
        configurable: true,
        value: (n:number): number => state+n
    });
    result.read = ():number => state + 1;
    return result;
};
export const make = () => Renderer(2);`;

test('recovers the type of an empty callback from a real implementation and keeps repeated writes in order', () => {
    const sources = new Map([['Renderer.ts', placeholder]]);
    derivedFactories(sources);
    const code = sources.get('Renderer.ts');
    assert.match(code, /class Renderer extends RendererBase/);
    assert.match(code, /update: \(n:number\) => void/);
    assert.doesNotMatch(code, /Object.defineProperty| as RendererBase/);
    assert.doesNotMatch(code, /offset:\s*\(n:unknown\)/);
    const actual = execute(code);
    const renderer = actual.make();
    assert.ok(renderer instanceof actual.RendererBase);
    assert.deepEqual(Object.keys(renderer), Object.keys(execute(placeholder).make()));
    assert.equal(renderer.read(), 3);
    const { update } = renderer;
    update(12);
    assert.equal(renderer.read(), 13);
    assert.equal(renderer.offset(5), 17);
});

test('rejects non-default descriptors, nonempty base methods, and incompatible callers', () => {
    for (const source of [
        placeholder.replace('enumerable: true', 'enumerable: false'),
        placeholder.replace('=> {};', '=> { String(n); };'),
        placeholder + '\nnew RendererBase().update();'
    ]) {
        const sources = new Map([['Renderer.ts', source]]);
        const result = derivedFactories(sources);
        assert.equal(result.diagnostics.length, 0);
        assert.equal(sources.get('Renderer.ts'), source);
    }
});
