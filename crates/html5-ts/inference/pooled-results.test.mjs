import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits, ts } = await import('./compiler.mjs');
const { pooledResults } = await import('./pooled-results.mjs');

const input = `
class Store {
    make: {apply:(owner:undefined,args:unknown)=>unknown};
    data:unknown[]=[];
    size=0;
    constructor(make:{apply:(owner:undefined,args:unknown)=>unknown}){this.make=make;}
    take():unknown{
        if(this.size>0){
            const index=--this.size;
            const cached=this.data[index];
            this.data[index]=undefined;
            return cached;
        }else{
            const fresh=this.make.apply(undefined,arguments);
            return fresh;
        }
    }
    put(value:unknown){this.data[this.size++]=value;}
}
type Local=Impl;
class Impl { value=1; recycle(this:Local){store.put(this);} }
let store:Store;
store=new (Store as (new (create:()=>Local)=>Store)&typeof Store)(()=>new Impl());
export const make=()=>store.take();
`;
function run(source) {
    const sources = new Map([['src/item.ts', source]]);
    const inspect = compiler(sources);
    const { program, files } = inspect();
    const result = applyEdits(
        source,
        pooledResults(program, files).flatMap((g) => g.edits)
    );
    sources.set('src/item.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    const emit = (text) =>
        ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext } }).outputText;
    assert.equal(emit(result), emit(source));
    return result;
}
test('trace a pooled constructor and the recycled slot to the same existing class', () => {
    const result = run(input);
    assert.match(result, /export type make=Impl/);
    assert.match(result, /store:Store<make>/);
    assert.match(result, /take\(\):T/);
});
test('skip an unproven recycled slot', () => {
    const source = input.replace('this.size>0', 'this.size>=0');
    assert.equal(run(source), source);
});

test('carry the product through an initially null field and its getter', () => {
    const result = run(
        input +
            `
        class Owner {
            field: unknown;
            constructor() { this.field = null; }
            initialize() { this.field = make(); }
            read(): unknown { return this.field; }
        }`
    );
    assert.match(result, /field: make \| null;/);
    assert.match(result, /read\(\): make \| null/);
});
test('leave a field alone when its initializer is a different product', () => {
    const result = run(
        input +
            `
        class Owner {
            field: unknown = new Map();
            initialize() { this.field = make(); }
            read(): unknown { return this.field; }
        }`
    );
    assert.match(result, /field: unknown = new Map/);
    assert.match(result, /read\(\): unknown/);
});
test('distinguish the product from its numeric array inputs and projections', () => {
    const source =
        input.replace('value=1;', 'value=1; point(){return new Float32Array(3);}') +
        `
        const item = make();
        const point = (item as {point:()=>number[]}).point();
        let copy = new Float32Array(3);
        copy = make() as Float32Array<ArrayBuffer>;
    `;
    const result = run(source);
    assert.match(result, /point:\(\)=>Float32Array/);
    assert.match(result, /copy: make \| Float32Array/);
    assert.doesNotMatch(result, /make\(\) as/);
});

test('preserve independent records with the same vector shape', () => {
    const result = run(
        input.replace('value=1;', 'value=1; point(){return new Float32Array(3);}') +
            `
        const item = make();
        function read(item: {point:()=>number[]}) { return item.point()[0]; }
        function other(item: {point:()=>number[]}) { return item.point().push(1); }
        read(item as {point:()=>number[]});
        const unrelated = ({} as {point:()=>number[]}).point();
        let reused: unknown = make();
        reused = {point:()=>[1]};
        (reused as {point:()=>number[]}).point().push(1);
    `
    );
    assert.match(result, /read\(item: \{point:\(\)=>Float32Array/);
    assert.match(result, /other\(item: \{point:\(\)=>number\[\]/);
    assert.match(result, /unrelated = \(\{\} as \{point:\(\)=>number\[\]/);
    assert.match(result, /reused as \{point:\(\)=>number\[\]/);
});
test('a local product type must not shadow a separate type of the same name', () => {
    const source = input + 'export type make = number;';
    assert.doesNotMatch(run(source), /export type make=Impl/);
});
