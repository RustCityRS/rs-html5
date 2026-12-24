import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler, finishCasts } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

function run(input) {
    const files = new Map(Object.entries(input));
    finishCasts(files);
    assert.deepEqual(
        compiler(files)().diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
    return Object.fromEntries(files);
}

test('constructor owners type both the lookup and the service returned by the owner', () => {
    const out = run({
        'source.ts': `import {Entry} from './entry';
        export class Row { label=''; }
        export class Table {
            get(key:number):Row|null{return new Row()}
            drop(key:number){}
        }
        export class Registry {
            newItem(){return new Entry(this)}
            table(){return new Table()}
        }`,
        'entry.ts': `import type {Row} from './source';
        export class Entry {
            readonly owner:{table:()=>{get:(key:number)=>unknown}};
            constructor(input:{table:()=>{get:(key:number)=>unknown}}){this.owner=input}
            read(key:number):unknown{
                let value: Row = this.owner.table().get(key) as Row;
                if(value===null)return null;
                (this.owner.table() as {get:(key:number)=>unknown}&{drop:(key:number)=>void}).drop(key);
                return value;
            }
        }`
    });
    assert.match(out['entry.ts'], /readonly owner:Registry/);
    assert.match(out['entry.ts'], /constructor\(input:Registry\)/);
    assert.doesNotMatch(out['entry.ts'], / as /);
    assert.match(out['entry.ts'], /read\(key:number\):Row \| null/);
    assert.match(out['entry.ts'], /this.owner.table\(\).drop\(key\)/);
});

test('do not collapse unrelated constructor owners sharing the same methods', () => {
    const out = run({
        'sources.ts': `import {Entry} from './entry';
            export class One{ read(){return 1}; make(){return new Entry(this)} }
            export class Two{ read(){return 2}; make(){return new Entry(this)} }`,
        'entry.ts': `export class Entry {readonly owner:{read:()=>number};
            constructor(x:{read:()=>number}){this.owner=x}}`
    });
    assert.match(out['entry.ts'], /owner:\{read:\(\)=>number\}/);
});
test('use an existing collection entry for a staged record with optional properties', () => {
    const out = run({
        'source.ts': `import {Consumer} from './consumer';
        export type Item={n:number; label?:string};
        export class Store {put(row:Item){}}
        export class Source{store(){return new Store()} create(){return new (Consumer as (new(s:Source)=>Consumer)&typeof Consumer)(this)}}`,
        'consumer.ts': `export class Consumer{
            readonly owner:{store:()=>{put:(x:unknown)=>void}};
            constructor(x:{store:()=>{put:(x:unknown)=>void}}){this.owner=x}
            add(include:boolean){
                const list=this.owner.store();
                let row:{n:number;label:string}|undefined=undefined;
                (row as {n:number}|undefined)={n:1};
                if(include)row!.label='OK';
                list.put(row);
            }
        }`
    });
    assert.match(out['consumer.ts'], /row:Item\|undefined/);
    assert.doesNotMatch(out['consumer.ts'], /row as/);
});
