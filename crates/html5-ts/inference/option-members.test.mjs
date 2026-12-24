import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';

const { finishValues } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

const records = `export class Clock { now() {return 1;} start() {} }
export class Counter { now() {return 2;} reset() {} }
export const create=()=>new Clock();`;
function refine(source, files = {}) {
    const sources = new Map(Object.entries({ 'clocks.ts': records, 'read.ts': source, ...files }));
    const before = new Map(sources);
    finishValues(sources);
    function emit(t) {
        return ts.transpileModule(t, {
            compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext, verbatimModuleSyntax: true }
        }).outputText;
    }
    for (const [name, text] of sources) assert.equal(emit(text), emit(before.get(name)), name);
    return sources;
}

test('trace an optional record through options, an initializer, and a wrapped call', () => {
    const raw = '{ now: () => number }';
    const result = refine(
        `export function read(opts:{ source?: ${raw} }) {
        return forward(opts);
    }
    function forward(opts:{ source?: ${raw} }) {
        if (!opts.source) return 0;
        return (done as ((options:{target:${raw}})=>number) & typeof done)({target:opts.source});
    }
    function done(options:{target:${raw}}) {return options.target.now();}`,
        {
            'use.ts': `import {read} from './read';
            import {Clock} from './clocks';
            const clock=new Clock();
            read({source:clock}); read({});`
        }
    ).get('read.ts');
    assert.match(result, /import type \{ Clock \}/);
    assert.equal(result.match(/source\?: Clock/g)?.length, 2);
    assert.match(result, /target:Clock/);
    assert.doesNotMatch(result, /now: \(\)/);
});

test('differing nested sources do not choose the first owner', () => {
    const source = `import { Clock, Counter } from './clocks';
        export function read(opts:{ source: { now: () => number } }) { return opts.source.now(); }
        read({source:new Clock()});read({source:new Counter()});`;
    assert.equal(refine(source).get('read.ts'), source);
});

test('only replace return type helpers with the public type they actually resolve to', () => {
    const result = refine(`import {create} from './clocks';
        export function read(input: ReturnType<NonNullable<typeof create>>){return input.now();}
        const maybe=(): number => 1;
        export function readNumber(n: ReturnType<NonNullable<typeof maybe>>) {return n;}`).get('read.ts');
    assert.match(result, /read\(input: Clock\)/);
    assert.match(result, /readNumber\(n: ReturnType<typeof maybe>\)/);
});

test('preserve locally declared utility aliases and nullable functions', () => {
    const source = `type ReturnType<T>=number;
        const read=()=>1;
        export function run(n: ReturnType<NonNullable<typeof read>>){return n;}`;
    assert.equal(refine(source).get('read.ts'), source);
    const nullable = `type Fn=(()=>number)|null;
        export function run(f: Fn, n: ReturnType<NonNullable<typeof f>>) {return n;}`;
    assert.equal(refine(nullable).get('read.ts'), nullable);
});
