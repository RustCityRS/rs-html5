import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { modernModules } = await import('./finish-modern.mjs');
const { ts } = await import('./compiler.mjs');

function run(input) {
    const map = new Map(Object.entries(input));
    modernModules(map);
    const checked = compiler(map)();
    assert.deepEqual(
        checked.diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
    return Object.fromEntries(map);
}

const counter = `export interface Counter {
    // original read
    read:()=>number;
    add:(n:number)=>void;
    reset:()=>void;
}
export const Counter=(arg0:{limit:number})=>{
    let var1=0;
    let method_2:()=>void;
    const var2={ read(){return var1;},add(n:number):void {var1+=n;} } as Counter;
    method_2=():void=>{var1=0;};
    var2.reset=method_2;
    return var2;
};
const c=Counter({limit:9}); c.add(4);`;
test('class state is private and method calls use their instance', () => {
    const out = run({ 'table.ts': counter + 'export const result=c.read(); c.reset();' })['table.ts'];
    assert.match(out, /export class Counter/);
    assert.match(out, /#field_1/);
    assert.match(out, /\/\/ original read\s+read\(\): number/);
    assert.doesNotMatch(out, /this\.read\s*=|let var1\b/);
    const obj = {};
    Function('exports', ts.transpile(out, { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.CommonJS }))(obj);
    assert.equal(obj.result, 4);
});

test('a detached callback keeps its captured state', () => {
    const out = run({ 'table.ts': counter + 'const read=c.read; export const result=read();' })['table.ts'];
    assert.match(out, /this\.read\s*=/);
    const obj = {};
    Function('exports', ts.transpile(out, { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.CommonJS }))(obj);
    assert.equal(obj.result, 4);
});

test('both listeners inherit the same item from the insert or the concrete record fields', () => {
    const out = run({
        'items.ts': `export class Image { pin(){} release(){} }
        export class Source { data=true; }
        export function create(enabled:boolean) {
            const row:{image:Image; source?:Source}={image:new Image()};
            if(enabled) row.source=new Source();
            return row;
        }`,
        'store.ts': `export class Store<T extends {} = {}> {
            constructor(options:{ start?(v:NoInfer<T>):void; end?(v:NoInfer<T>):void; }){}
            append(value:T) {}
        }`,
        'main.ts': `import { Image,create } from './items';
        import { Store } from './store';
        const direct = new Store({
            start(item:{pin:()=>void}){item.pin();},
            end(item:{release:()=>void}){item.release();}
        });
        direct.append(new Image());
        const wrapped = new Store({
            start(item:{image:{pin:()=>void}}){item.image.pin();},
            end(item:{image:{release:()=>void}}){item.image.release();}
        });
        wrapped.append(create(false));`
    })['main.ts'];
    assert.match(out, /new Store<Image>/);
    assert.match(out, /image: Image;\s*source\?: Source;/);
    assert.match(out, /start\(item: Image\)/);
    assert.match(out, /end\(item: \{ image: Image; source\?: Source; \}\)/);
});

test('write through an initialized field without asserting a partial receiver, keep real nullable paths', () => {
    const out = run({
        'owner.ts': `export class Owner {
        readonly entries: number[] | null;
        count=0;
        flag=true;
        maybe: number[] | null = null;
        constructor(input?:number[]) {
            if(input===undefined)throw new Error('missing');
            this.entries=input;
        }
    }
    const item=new Owner([]);
    (item as {entries:{length:number}}).entries.length=0;
    (item as {count:number}).count=2;
    (item as {flag:unknown}).flag=false;
    (item as {maybe:{length:number}}).maybe.length=1;`
    })['owner.ts'];
    assert.match(out, /readonly entries: number\[\];/);
    assert.match(out, /item.entries.length=0/);
    assert.match(out, /item.count=2;/);
    assert.match(out, /item.flag=false;/);
    assert.match(out, /item as \{maybe:/);
});

test('implicit global writes retain the global object and use dotted keys without casting', () => {
    const out = run({
        'global.ts': `export function write(input:number) {
        (globalThis as typeof globalThis & {countTest:number}).countTest=input;
        return (globalThis as typeof globalThis & {countTest:number}).countTest;
    }`
    })['global.ts'];
    assert.doesNotMatch(out, / as |declare /);
    assert.match(out, /globals.countTest=input/);
    const obj = {},
        root = {};
    Function('exports', 'globalThis', ts.transpile(out, { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.CommonJS }))(obj, root);
    assert.equal(obj.write(7), 7);
    assert.equal(root.countTest, 7);
});

test('shared record listeners and their producer use the same exported result type', () => {
    const out = run({
        'producer.ts': `export class Handle { attach(){} detach(){} }
        export class Copy { ready=true; }
        export class Factory {
            build(full:boolean):{value:Handle; copy:Copy}{
                const row = {value:new Handle()} as {value:Handle;copy:Copy};
                if(full)row.copy=new Copy();
                return row;
            }
        }`,
        'target.ts': `class Pool<T={}> {
            constructor(opts:{ add?(x:NoInfer<T>):void; remove?(x:NoInfer<T>):void; }){}
        }
        const pool = new Pool({
            add(x:{value:{attach:()=>void}}){x.value.attach();},
            remove(x:{value:{detach:()=>void}}){x.value.detach();}
        });`
    });
    assert.match(out['target.ts'], /new Pool<FactoryResult>/);
    assert.match(out['target.ts'], /add\(x: FactoryResult\)/);
    assert.match(out['target.ts'], /remove\(x: FactoryResult\)/);
    assert.match(out['producer.ts'], /copy\?: Copy;/);
    assert.match(out['producer.ts'], /const row: FactoryResult =/);
    assert.doesNotMatch(out['producer.ts'], / as /);
});
