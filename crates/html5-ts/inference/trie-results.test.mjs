import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits, ts } = await import('./compiler.mjs');
const { trieResults } = await import('./trie-results.mjs');

const sample = `
class Key {
    bits=new Uint32Array(2);
    path() {return this.bits;}
}
class Item { id(){ return 1; } }
class Index {
    root!:unknown[];
    constructor(){this.root=new Array<unknown>(32);}
    lookup(id:number, key:Key): unknown {
        const path=key.path();
        let cursor=this.root[id];
        if(cursor===undefined){return undefined;}
        for(let i=0;i<path.length;i++){
            cursor=(cursor! as typeof cursor & Array<unknown>)[path[i]];
            if(cursor==undefined){return undefined;}
        }
        return cursor;
    }
    put(id:number, key:Key, item:Item):void {
        let i:number;
        const path=key.path();
        let cursor=this.root[id];
        if(cursor===undefined){cursor=this.root[id]={};}
        for(i=0;i<path.length-1;i++){
            if((cursor as Array<unknown>)[path[i]]===undefined){
                cursor=(cursor as Array<unknown>)[path[i]]={};
            } else {cursor=(cursor as Array<unknown>)[path[i]];}
        }
        (cursor as Array<unknown>)[path[i]]=item;
    }
}
const index=new Index();
const key=new Key();
const log:unknown[]=[index.lookup(2,key)];
const item=new Item();
index.put(2,key,item);
log.push(index.lookup(2,key)===item);
key.bits[1]=9;
log.push(index.lookup(2,key));
`;
const wrapper = `
let currentKey:number|undefined=undefined;
let current:Item|undefined=undefined;
let make:(n:number,key:Key)=>{}|null;
make=(n:number,key:Key)=>{
    const v=new Item();
    index.put(n,key,v);
    return v;
};
function update(v:Item){
    currentKey=v.id();
    current=v;
}
class Store {static get:(n:number,key:Key)=>unknown;}
const find=(n:number,key:Key)=>{
    if(n!==currentKey){
        let v=index.lookup(n,key);
        if(v===undefined){v=make(n,key);}
        return v;
    }else{return current;}
};
Store.get=find;
`;
function run(source) {
    const files = new Map([['test.ts', source]]);
    const inspect = compiler(files),
        initial = inspect();
    assert.equal(initial.diagnostics.length, 0, initial.diagnostics[0]?.messageText);
    const groups = trieResults(initial.program, initial.files);
    const text = applyEdits(
        source,
        groups.flatMap((g) => g.edits)
    );
    files.set('test.ts', text);
    const next = inspect();
    assert.equal(next.diagnostics.length, 0, next.diagnostics[0]?.messageText);
    assert.equal(trieResults(next.program, next.files).length, 0);
    return text;
}
test('trace typed leaves with a miss on the root and every level, without changing lookups', () => {
    const text = run(sample + wrapper);
    assert.match(text, /lookup\(id:number, key:Key\): Item \| undefined/);
    assert.match(text, /static get:\(n:number,key:Key\)=>Item/);
    assert.doesNotMatch(text, /as Array<unknown>/);
    const js = ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.deepEqual(Function(js + '\nreturn log;')(), [undefined, true, undefined]);
});
test('reject unknown path widths, mismatched keys and conflicting leaf values', () => {
    for (const source of [
        sample + '\nindex.root[2]={};',
        sample.replace('Uint32Array(2)', 'Uint32Array(0)'),
        sample.replace('Uint32Array(2)', 'Uint32Array(Math.random()*2)'),
        sample.replace('path[i]]=item', 'path[id]]=item'),
        sample.replace('path[i]]=item', 'path[i]]=1'),
        sample.replace('path[i]]=item;', 'path[i]]=item; (cursor as Array<unknown>)[path[i]]=true;')
    ])
        assert.equal(run(source), source);
});
test('an independently updated recent key cannot promise a cache hit', () => {
    const text = run(sample + wrapper.replace('=>{}|null', '=>Item') + '\ncurrentKey=9;');
    assert.match(text, /static get:\(n:number,key:Key\)=>unknown/);
});

test('trace platform results through stored records and preserve both null and undefined', () => {
    const source = sample.replace(
        'class Item {',
        `class Item {
        rows:{location:unknown}[]=[];
        add(context:{createProgram:unknown;deleteShader:unknown;useProgram:unknown;createShader:unknown;getUniformLocation:(a:unknown,b:unknown)=>unknown}){
            const value:unknown=context.getUniformLocation(null,'name');
            this.rows[0]={location:value};
        }
        get(n:number):unknown {
            if(this.rows[n]===undefined){return undefined;}else{return this.rows[n].location;}
        }
    `
    );
    assert.match(run(source), /get\(n:number\):WebGLUniformLocation \| null \| undefined/);
    assert.match(run(source.replace('deleteShader', 'customMethod')), /get\(n:number\):unknown/);
});
