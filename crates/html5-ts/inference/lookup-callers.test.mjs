import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { lookupCallers } = await import('./lookup-callers.mjs');
const { ts } = await import('./compiler.mjs');

const table = `export const Kind = { Old: { key: 5 as const }, New: { key: 6 } };`;
const registry = `
import { Kind } from './Kind';
import { Catalogue } from './Catalogue';
class Existing { name = 'old'; }
class OldList { find(id:number):Existing|null { return new Existing(); } }
const table = new Array<{find(id:unknown):unknown}>(10);
let source: unknown;
export class Repository {
    static boot(){
        table[Kind.Old.key]=new OldList();
        source = new Catalogue();
        table[Kind.New.key]=source as {find(id:unknown):unknown};
    }
    // mapped fetch
    static fetch(key:typeof Kind.Old.key, id:number):Existing|null;
    // mapped fetch
    static fetch(key:number,id:unknown):unknown;
    // mapped fetch
    static fetch(key:number,id:unknown):unknown{
        if (!table[key]) return null;
        return table[key].find(id);
    }
}`;
const catalogue = `
export class Product { price(): number|string { return 10; } }
export class Catalogue { find(id:number):Product|undefined { return id ? new Product():undefined; } }`;
const client = `import { Kind as K } from './Kind';
import {Repository as R} from './Registry';
const product=R.fetch(K.New.key,3);
if(product!=null){
    const price:number=(product as typeof product & {price:()=>number}).price();
}
const other=R.fetch(Math.random(),1);`;
function files() {
    return new Map([
        ['Kind.ts', table],
        ['Registry.ts', registry],
        ['Catalogue.ts', catalogue],
        ['Client.ts', client]
    ]);
}
function run(sources) {
    const inspect = compiler(sources);
    const base = inspect();
    assert.equal(base.diagnostics.length, 0);
    const result = lookupCallers(sources, inspect, base);
    assert.equal(result.diagnostics.length, 0);
    return result;
}

test('extends an existing lookup from the actual registered list and preserves null and undefined separately', () => {
    const input = files();
    const { program, files: output } = run(input);
    const checker = program.getTypeChecker();
    const code = input.get('Registry.ts');
    assert.match(code, /import type \{ Product \} from '\.\/Catalogue';/);
    assert.match(code, /typeof Kind.New.key, id: number\): Product \| null \| undefined/);
    assert.equal(code.match(/\/\/ mapped fetch/g).length, 4);
    assert.equal(input.get('Kind.ts').match(/as const/g).length, 1);
    const values = output
        .at(-1)
        .statements.filter(ts.isVariableStatement)
        .map((s) => checker.typeToString(checker.getTypeAtLocation(s.declarationList.declarations[0])));
    assert.deepEqual(values, ['Product | null | undefined', 'unknown']);
    assert.doesNotMatch(input.get('Client.ts'), /typeof product &/);
    const copy = new Map(input);
    run(input);
    assert.deepEqual(input, copy);
});

test('leaves mutable, ambiguous or dynamically assigned keys on the fallback', () => {
    for (const extra of ['Kind.New.key=7;', 'table[Kind.New.key]=new Catalogue();', 'table[Math.random()]=new Catalogue();']) {
        const input = files();
        input.set('Registry.ts', registry + '\n' + extra);
        const before = new Map(input);
        run(input);
        assert.deepEqual(input, before);
    }
});

test('a conflict in one registration does not block a compatible sibling', () => {
    const input = files();
    input.set('Kind.ts', table.replace('New:', 'Bad:{key:7}, New:'));
    input.set('Registry.ts', registry.replace('source = new Catalogue();', 'table[Kind.Bad.key]=new OldList(); source = new Catalogue();'));
    input.set('Client.ts', client + '\nconst bad=R.fetch(K.Bad.key,1) as { missing: number };');
    run(input);
    assert.match(input.get('Registry.ts'), /typeof Kind.New.key/);
    assert.doesNotMatch(input.get('Registry.ts'), /typeof Kind.Bad.key/);
    assert.equal(input.get('Client.ts').split('\n').at(-1), 'const bad=R.fetch(K.Bad.key,1) as { missing: number };');
});

const cached = `
export class Product { price():number|string{return 4;} }
class Store<T extends {}={}>{
    read(key:number):T|null{return null;}
    insert(item:T,size:number,key:number){}
}
export class Catalogue {
    readonly #entries = new Store();
    find(id:number): {}|null {
        let value=this.#entries.read(id);
        if (value===null) {
            if(id===0)return null;
            value=new Product();
            (value as {price:()=>unknown}).price();
            this.#entries.insert(value,1,id);
        }
        return value;
    }
}`;

test('a private cache provides the registered type only for a matching insertion and key', async () => {
    const { lookupStorage } = await import('./lookup-callers.mjs');
    const { applyEdits } = await import('./compiler.mjs');
    for (const code of [
        cached,
        cached.replace('insert(value,1,id)', 'insert(value,1,id+1)'),
        cached.replace('return value;', 'this.#entries.insert({},1,id); return value;')
    ]) {
        const input = files();
        input.set('Catalogue.ts', code);
        const inspect = compiler(input);
        const initial = inspect();
        assert.equal(initial.diagnostics.length, 0);
        const changes = lookupStorage(initial.program, initial.files);
        if (code !== cached) {
            assert.equal(changes.length, 0);
            continue;
        }
        assert.equal(changes.length, 1);
        const text = applyEdits(code, changes[0].edits);
        assert.match(text, /new Store<Product>/);
        assert.match(text, /find\(id:number\): Product \| null/);
        assert.doesNotMatch(text, /value as/);
        input.set('Catalogue.ts', text);
        run(input);
        assert.match(input.get('Registry.ts'), /typeof Kind.New.key, id: number\): Product \| null;/);
    }
});

test('binds the actual decoder provider, cache key and record type together', async () => {
    const { lookupStorage } = await import('./lookup-callers.mjs');
    const { applyEdits } = await import('./compiler.mjs');
    const code = `
class Packet { read(){return 1;} }
class Provider { static load(id:number):Packet{return new Packet();} }
export class Product { price():number|string{return 4;} decode(data:Packet){data.read();} }
class Store<T extends {}={}>{
    read(key:number):T|null{return null;}
    insert(item:T,size:number,key:number){}
}
export class Catalogue {
    find:(id:unknown)=>{}|null;
    constructor(settings:{provider:typeof Provider}={provider:Provider}) {
        let provider: {load:(id:unknown)=>unknown} | null=null;
        const cache=new Store();
        this.find=(id:unknown)=>{
            let value=cache.read(id as number);
            if (value===null) {
                const packet=provider!.load(id);
                if(packet===null)return null;
                value=new Product();
                if(packet!==undefined)(value as {decode:(arg:{})=>void}).decode(packet);
                (cache.insert as ((item:typeof value,size:number,key:unknown)=>void) & typeof cache.insert)(value,1,id);
            }
            return value;
        };
        provider=settings.provider as {load:(id:unknown)=>unknown} | null;
    }
}`;
    const input = files();
    input.set('Catalogue.ts', code);
    const inspect = compiler(input);
    const base = inspect();
    assert.equal(base.diagnostics.length, 0);
    const edits = lookupStorage(base.program, base.files);
    assert.equal(edits.length, 1);
    const text = applyEdits(code, edits[0].edits);
    assert.match(text, /typeof Provider \| null/);
    assert.doesNotMatch(text, / as /);
    input.set('Catalogue.ts', text);
    const result = inspect();
    assert.deepEqual(
        result.diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
});

test('the real provider supplies the nullable read type in both archive branches', async () => {
    const { lookupStorage } = await import('./lookup-callers.mjs');
    const { applyEdits } = await import('./compiler.mjs');
    const code = `
export class Product {
    price():number|string{return 1;}
    decode(payload:Payload) { return payload.value; }
}
export class Payload { value=3; }
class Store<T extends {}={}> {
    read(key:number):T|null{return null;}
    insert(item:T,size:number,key:number){}
}
export interface Catalogue {find:(key:number)=>{}|null;}
export const Catalogue=(options:{source:{load:(n:number)=>unknown}})=>{
    let source:{load:(n:number)=>unknown};
    source=options.source;
    const cache=new Store();
    let find:(key:number)=>{}|null;
    find=(key:number)=>{
        let product=cache.read(key);
        if(product===null){
            let payload:unknown;
            if(key>10){payload=source.load(key-10);}else{payload=source.load(key);}
            if(payload===null)return null;
            product=new Product();
            if(payload!==undefined)(product as {decode:(payload:{})=>void}).decode(payload);
            cache.insert(product,1,key);
        }
        return product;
    };
    const list:Catalogue={find:find};
    return list;
};`;
    const input = files();
    input.set('Catalogue.ts', code);
    input.set(
        'Registry.ts',
        `import {Payload} from './Catalogue';
        class Reader {static load(n:number):Payload | null | undefined{return new Payload();}}\n` +
            registry.replace('new Catalogue()', 'Catalogue({source:Reader})')
    );
    const inspect = compiler(input);
    const base = inspect();
    assert.equal(base.diagnostics.length, 0);
    const edits = lookupStorage(base.program, base.files);
    assert.equal(edits.length, 1);
    const text = applyEdits(code, edits[0].edits);
    assert.match(text, /load:\(n:number\)=>Payload \| null \| undefined/);
    assert.match(text, /find:\(key:number\)=>Product \| null/);
    assert.doesNotMatch(text, /product as/);
    input.set('Catalogue.ts', text);
    run(input);
    assert.match(input.get('Registry.ts'), /typeof Kind.New.key, id: number\): Product \| null;/);
});
