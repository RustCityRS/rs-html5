import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { modernModules } = await import('./finish-modern.mjs');

function run(files) {
    const sources = new Map(Object.entries(files));
    modernModules(sources);
    const result = compiler(sources)();
    assert.deepEqual(
        result.diagnostics.map((d) => d.messageText),
        []
    );
    return Object.fromEntries(sources);
}

test('propagates factory values and public tables through stored parameters into records', () => {
    const out = run({
        'domain.ts': `export class Domain { select() {} }
                      const entries = {one:{id:1},two:{id:2}};
                      export type Language = (typeof entries)[keyof typeof entries];
                      export class Store { static read() {} }
                      export function lookup(): Language | null { return entries.one; }`,
        'list.ts': `export class List { constructor(input: {
                     // mapped source
                     language: unknown; enabled: unknown; provider: unknown; domain: unknown }) {} }`,
        'registry.ts': `import {List} from './list';
                      let mode: unknown, state: unknown, storage: unknown, options: unknown = null;
                      export class Registry {
                          static configure(a: unknown,b: unknown,c: unknown,d: unknown) {
                             mode=a; state=b; storage=c; options=d;
                          }
                          static create() { return new List({language:mode, enabled:state, provider:storage, domain:options}); }
                      }`,
        'main.ts': `import {Domain, Store, lookup} from './domain';
                      import {Registry} from './registry';
                      let obj: unknown = null;
                      obj = new Domain();
                      (Registry.configure as typeof Registry.configure)(lookup(),true,Store,obj);`
    });
    assert.match(out['list.ts'], /import type \{ Domain, Language, Store \}/);
    assert.match(out['list.ts'], /\/\/ mapped source\s+language: Language \| null;/);
    assert.match(out['list.ts'], /enabled: boolean; provider: typeof Store; domain: Domain \| null/);
    assert.match(out['registry.ts'], /a: Language \| null,b: boolean,c: typeof Store,d: Domain \| null/);
});

test('refuses ambiguous inputs, unresolved sources and same-named unrelated keys', () => {
    const file = `export class A {a=1} export class B {b=1}
    function read(x: {data: unknown}){return x.data}
    function other(x:{data:unknown}){}
    function third(x:{data:unknown}){}
    function forward(value:unknown) { read({data:value}); }
    read({data:new A()});
    other({data:new A()}); other({data:new B()});
    third({data:new B()});`;
    const out = run({ 'test.ts': file })['test.ts'];
    assert.match(out, /read\(x: \{data: unknown\}/);
    assert.match(out, /other\(x:\{data:unknown\}/);
    assert.match(out, /third\(x:\{data:B\}/);
});

test('constructor-installed callbacks take their public input type and reuse it for captured writes', () => {
    const file = `export class Switch {
        change: (n:unknown)=>void;
        read;
        constructor(start:boolean) {
            let current:unknown;
            current=start;
            this.change=(n:unknown)=>{current=n;};
            this.read=()=>current;
        }
    }
    new Switch(true).change(false);`;
    const out = run({ 'switch.ts': file })['switch.ts'];
    assert.match(out, /readonly change: \(n:boolean\)/);
    assert.match(out, /let current:boolean/);
    assert.match(out, /this.change=\(n:boolean\)/);
});

test('uses the complete stored record and removes casts on writes only where assignable', () => {
    const file = `export class Row { id=0; other=true; }
    function use(row: Row | null, num:number, raw: unknown) {
        let local:{id:number}|null=null;
        local=row as {id:number}|null;
        let index:number=0;
        (index as number|undefined)=num;
        index=raw as number;
        return [local,index];
    }`;
    const out = run({ 'rows.ts': file })['rows.ts'];
    assert.match(out, /let local:Row\|null=null/);
    assert.match(out, /local=row;/);
    assert.match(out, /index=num;/);
    assert.match(out, /raw as number/);
});

test('recovers a real provider through a copied argument, constructor local and a captured lookup', async () => {
    const { finishConstruction } = await import('./nominal.mjs');
    const sources = new Map([
        [
            'copy.ts',
            `
        export class Table { top(){return 1} count(n:number){return n} }
        export class Data { static lookup():Table|null { return new Table() } }
        export class Main { static provider: typeof Data = Data }
        let state: {provider: {lookup:()=>unknown}};
        class Manager {
            static load(a: {provider: {lookup:()=>unknown}}) {
                state=a;
                return new List({provider:state.provider});
            }
        }
        class List {
            read:()=>number;
            constructor(args:{provider:unknown}){
                let instance: {lookup:()=>{top:()=>number}|{count:(n:number)=>number}} | null = null;
                if(args.provider!==null) {
                    (instance as typeof Data | {} | null | undefined)=args.provider;
                } else { throw new Error('missing'); }
                this.read=()=>{
                    const n=(instance!.lookup() as ({top:()=>number}|{count:(n:number)=>number}) & {top:()=>number}).top();
                    return (instance!.lookup() as ({top:()=>number}|{count:(n:number)=>number}) & {count:(n:number)=>number}).count(n);
                };
            }
        }
        Manager.load(Main);
    `
        ]
    ]);
    finishConstruction(sources);
    const text = sources.get('copy.ts');
    assert.match(text, /constructor\(args:\{provider:typeof Data\}/);
    assert.match(text, /const instance=args.provider/);
    assert.match(text, /instance.lookup\(\)!.top\(\)/);
    assert.match(text, /instance.lookup\(\)!.count\(n\)/);
    assert.doesNotMatch(text, / as /);
    assert.equal(compiler(sources)().diagnostics.length, 0);
});

test('constructor storage and its getter use the provider type when the lookup supports the use', async () => {
    const { finishConstruction } = await import('./nominal.mjs');
    const sources = new Map([
        [
            'field.ts',
            `
        export class Entry { active(){return true} }
        export class Store {
            static find(group:1,id:number):Entry|null;
            static find(group:number,id:unknown):unknown;
            static find(group:number,id:unknown):unknown {return new Entry()}
        }
        export class Read {
            readonly #data:{find:(g:number,id:number)=>{active:()=>unknown}}|null;
            constructor(o:{store:typeof Store}){
                this.#data=o.store as {find:(g:number,id:number)=>{active:()=>unknown}}|null;
            }
            data():{find:(g:number,id:number)=>{active:unknown}}|null {return this.#data}
            read(){ const result=this.#data!.find(1,0); if(result===null)return null;return result.active() }
        }
    `
        ]
    ]);
    finishConstruction(sources);
    const text = sources.get('field.ts');
    assert.match(text, /#data:typeof Store/);
    assert.match(text, /data\(\):typeof Store/);
    assert.doesNotMatch(text, / as |#data!/);
    assert.equal(compiler(sources)().diagnostics.length, 0);
});
