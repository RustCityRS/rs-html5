import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { stagedClosures } = await import('./staged-closures.mjs');
const { capturedProviders } = await import('./captured-providers.mjs');
const { factoryInputOwners } = await import('./factory-input-owners.mjs');
const { applyEdits, ts } = await import('./compiler.mjs');
const { checkedCasts } = await import('./checked-casts.mjs');

function convert(src) {
    const sources = new Map([['case.ts', src]]);
    const inspect = compiler(sources);
    const check = () => {
        const base = inspect();
        assert.deepEqual(
            base.diagnostics.map((d) => d.messageText),
            []
        );
        return base;
    };
    for (const pass of [capturedProviders, factoryInputOwners]) {
        const { program, files } = check();
        const groups = pass(program, files, ({ node, candidate }) => ({
            file: files[0],
            edits: [[node.getStart(), node.end, candidate.name]]
        }));
        sources.set(
            'case.ts',
            applyEdits(
                files[0].text,
                groups.flatMap((g) => g.edits)
            )
        );
    }
    const base = checkedCasts(sources, inspect, check());
    stagedClosures(sources, inspect, base);
    check();
    return sources.get('case.ts');
}
function load(src) {
    const out = ts.transpileModule(src, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } }).outputText;
    const exports = {};
    Function('exports', out)(exports);
    return exports;
}

const sample = `
export interface Counter { seed:number; read:()=>number; change:(n:number)=>void; owner:()=>unknown }
export const Counter=(seed:number)=>{
    let delta=0;
    const self={seed:4,read(){return seed+delta;}} as Counter;
    const scale=()=>self.seed;
    Object.defineProperty(self,'change',{enumerable:true,configurable:true,writable:true,value:(n:number)=>{delta=n*scale()}});
    self.owner=function(){return this};
    return self;
};
export const make=()=>Counter(9);`;

test('staged functions retain property order, descriptors, dynamic receivers and lexical state', () => {
    const code = convert(sample);
    assert.match(code, /export class Counter/);
    assert.doesNotMatch(code, /Object.defineProperty/);
    const one = load(code).make(),
        before = load(sample).make();
    assert.deepEqual(Object.keys(one), Object.keys(before));
    assert.equal(one.owner(), one);
    assert.equal(one.owner.call(before), before);
    const { change } = one;
    change(3);
    assert.equal(one.read(), 21);
    const { writable, enumerable, configurable } = Object.getOwnPropertyDescriptor(one, 'change');
    assert.deepEqual([writable, enumerable, configurable], [true, true, true]);
});
test('custom descriptors and receiver-dependent literal methods keep the original factory', () => {
    for (const src of [sample.replace('writable:true', 'writable:false'), sample.replace('return seed+delta', 'return this.seed+delta')]) {
        assert.match(convert(src), /export const Counter/);
    }
});

const capture = `
export class Resource { value=4; }
export class Store {
    readonly get:()=>Resource|null;
    constructor(p:{source:Resource}){
        let slot:Resource|null=null;
        this.get=()=>slot;
        slot=p.source;
    }
}`;
test('a captured provider loses its redundant null only after straight-line initialization', () => {
    const out = convert(capture);
    assert.match(out, /const slot=p.source/);
    assert.doesNotMatch(out, /Resource\|null/);
    for (const src of [
        capture.replace('slot=p.source', 'this.get();slot=p.source'),
        capture.replace('source:Resource', 'source:Resource|null'),
        capture.replace('slot=p.source', 'slot=p.source;slot=null')
    ]) {
        assert.match(convert(src), /let slot:Resource\|null=null/);
    }
});

test('an entry constructed by its owner reuses the owner type for the captured option', () => {
    const src = `
    export interface Entry {total:()=>number}
    export const Entry=(options:{owner:{left:()=>number;right:()=>number}})=>{
        let owner:{left:()=>number;right:()=>number};
        owner=options.owner;
        const entry={total(){return owner.left()+owner.right()}} as Entry;
        return entry;
    };
    export class Container {
        left(){return 1} right(){return 5}
        entry(){return (Entry as ((input:unknown)=>Entry)&typeof Entry)({owner:this})}
    }`;
    const out = convert(src);
    assert.match(out, /export class Entry/);
    assert.match(out, /owner:Container/);
    assert.equal(new (load(out).Container)().entry().total(), 6);
});

const { capturedStorage } = await import('./class-state.mjs');
const { forwardedPayloads } = await import('./forwarded-payloads.mjs');

function rewrite(src, pass) {
    const sources = new Map([['case.ts', src]]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const text = applyEdits(
        src,
        pass(program, files).flatMap((g) => g.edits)
    );
    sources.set('case.ts', text);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return text;
}
test('split the captured fields in a method-based factory with a detached getter', () => {
    const input = `
        export interface Item {read():number;}
        export const Item=(start:number):Item=>{
            const state={} as {
                // 300 obf: lib.a
                value:number;
            };
            const receiver:Item={read(){return state.value;}};
            state.value=start;
            return receiver;
        };
        export function read(){ const f=Item(27).read;return f(); }
    `;
    const output = rewrite(convert(input), capturedStorage);
    assert.match(output, /export class Item/);
    assert.doesNotMatch(output, /\{\} as/);
    assert.match(output, /300 obf: lib.a/);
    assert.equal(load(output).read(), 27);
    for (const use of ['const copy = state;', 'const value=7;', 'const key="value"; void state[key];']) {
        const cls = convert(input.replace('state.value=start;', use + ' state.value=start;'));
        assert.equal(rewrite(cls, capturedStorage), cls);
    }
});

const generic = `
    export class Tag { id=12; }
    export const Entry=<Value,>(row:{tag:Value;size:number;count:number;}):{
        get():Value;
        fill(row:{tag:Value;size:number;count:number;}):void;
    }=>{
        const storage={} as {tag:Value;size:number;count:number;};
        const entry:{
            get():Value;
            fill(row:{tag:Value;size:number;count:number;}):void;
        }={
            get(){return storage.tag;},
            fill(row){
                if(row.tag!==undefined){
                    storage.tag=row.tag;storage.size=row.size;storage.count=row.count;
                }else{throw Error('missing');}
            }
        };
        const fill=entry.fill;
        fill(row);
        return entry;
    };
    class Service {
        forward(row:{size:number;}){
            return (Entry as ((v:typeof row)=>ReturnType<typeof Entry>)&typeof Entry)(row);
        }
        install(row:{size:number;tag:Tag;}){
            row.tag=new Tag();
            this.forward(row);
            return (Entry as ((v:typeof row)=>ReturnType<typeof Entry>)&typeof Entry)(row);
        }
    }
    export function load(){
        const service=new Service();
        return (service.install as ((v:{size:number;count:number})=>ReturnType<typeof Entry>)&typeof service.install)({size:2,count:3}).get();
    }
`;
test('infer a guarded generic field added between the producer and its factory', () => {
    const input = rewrite(generic, forwardedPayloads);
    assert.match(input, /tag\?:Tag/);
    const output = rewrite(convert(input), capturedStorage);
    assert.match(output, /export class Entry<Value>/);
    assert.match(output, /new Entry\(row\)/);
    assert.equal(load(output).load().id, 12);
    assert.throws(() => new (load(output).Entry)({ size: 2, count: 3 }), /missing/);
    const noGuard = generic.replace('row.tag!==undefined', 'true');
    assert.equal(rewrite(noGuard, forwardedPayloads), noGuard);
    const missing = generic.replace('row.tag=new Tag();', '');
    assert.equal(rewrite(missing, forwardedPayloads), missing);
});
