import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { attachedFactories } = await import('./attached-factories.mjs');
const { ts } = await import('./compiler.mjs');

const source = `interface Box<T> {value?:T}
export const Token=((o:{n:number,box:Box<{read:()=>number;reset:()=>void}>})=>{
    let n=o.n;
    const token={read(){return n;}} as {read:()=>number;reset:()=>void};
    token.reset=()=>{n=0;};
    return token;
}) as ((o:{n:number,box:Box<{read:()=>number;reset:()=>void}>})=>{read:()=>number;reset:()=>void}) & { ids:number[]; };
// mapped ids
Token.ids=[4,5];
const make=<T,>(o:{create:(input:{n:number,box:Box<T>})=>T})=>o.create({n:4,box:{}});
export const token=make({create:Token});`;

test('recovers an asserted factory with static fields and a self-referential generic callback', () => {
    const input = new Map([['Token.ts', source]]);
    const inspect = compiler(input);
    const initial = inspect();
    assert.equal(initial.diagnostics.length, 0);
    const base = attachedFactories(input, inspect, initial);
    assert.equal(base.diagnostics.length, 0);
    const text = input.get('Token.ts');
    assert.match(text, /export class Token/);
    assert.match(text, /\/\/ mapped ids\s+static readonly ids/);
    assert.match(text, /Box<Token>/);
    assert.match(text, /make<Token>\(\{create:\(options\) => new Token\(options\)/);
    assert.doesNotMatch(text, / as /);
    const { outputText } = ts.transpileModule(text, {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }
    });
    const exports = {};
    new Function('exports', outputText)(exports);
    assert.deepEqual(exports.Token.ids, [4, 5]);
    assert.deepEqual(Object.keys(exports.token), ['read', 'reset']);
    const { read, reset } = exports.token;
    assert.equal(read(), 4);
    reset();
    assert.equal(read(), 0);
});

test('retains dynamic initialization and callable escapes', () => {
    for (const code of [source + '\nexport const callback=Token;', source.replace('Token.ids=[4,5];', 'Token.ids=[Math.random()];')]) {
        const input = new Map([['Token.ts', code]]);
        const inspect = compiler(input);
        const base = attachedFactories(input, inspect, inspect());
        assert.equal(base.diagnostics.length, 0);
        assert.equal(input.get('Token.ts'), code);
    }
});
