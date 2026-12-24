import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler, finishFlow } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

function convert(input, consumer = '') {
    const sources = new Map([
        ['api.ts', input],
        ['consumer.ts', consumer]
    ]);
    const result = finishFlow(sources, compiler(sources));
    assert.deepEqual(
        result.diagnostics.map((d) => d.messageText),
        []
    );
    return sources.get('api.ts');
}

test('object methods keep their mapping, contextual types, bindings and static calls', () => {
    const out = convert(
        `// owner
export const Tools = {
    // mapped member
    pack(source) {return source + 1;},
    read(n:number) {return this.pack(n)*2;}
} as {pack(input:number):number; read(n:number):number;};`,
        `import {Tools} from './api'; export const output=Tools.read(4);`
    );
    assert.match(out, /\/\/ owner\s+export class Tools/);
    assert.match(out, /\/\/ mapped member\s+static pack\(source: number\): number/);
    assert.doesNotMatch(out, / as /);
    const result = {};
    Function('exports', ts.transpile(out, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ESNext }))(result);
    assert.equal(result.Tools.read(4), 10);
});

test('scalar namespaces convert only when consumers read named keys', () => {
    const api = 'export const Flags = { FIRST: 1, LAST: -1 } as const;';
    const use = "import {Flags} from './api'; ";
    assert.match(convert(api, use + 'export const x:1 = Flags.FIRST;'), /static readonly FIRST = 1;/);
    for (const example of ['Object.keys(Flags)', 'typeof Flags', '({ ...Flags })', 'Flags["FIRST"]', '({Flags})'])
        assert.equal(convert(api, use + 'export const x = ' + example + ';'), api);
});

test('plain records, spread and reflected methods remain objects', () => {
    const api = 'export const Types = {active:true}; export const Api = {read(){return 1;}};';
    assert.equal(convert(api, "import {Api} from './api'; Object.keys(Api);"), api);
});

test('copies generic method parameters without capturing a type from the outer scope', () => {
    const typed = 'export const Tools = { read(value) { return 7; } } as { read<T>(input:T):number };';
    assert.match(convert(typed), /static read<T>\(value: T\): number/);
    const shadowed = 'type T = number; ' + typed.replace('return 7;', 'const x:T=7;return x;');
    assert.equal(convert(shadowed), shadowed);
});
