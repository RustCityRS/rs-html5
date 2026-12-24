import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler, finishServices, finishDispatch } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

function generate(files, pass = finishServices) {
    const sources = new Map(Object.entries(files));
    pass(sources);
    assert.deepEqual(
        compiler(sources)().diagnostics.map((d) => d.messageText),
        []
    );
    return sources;
}
function table(extra = '') {
    return `
 export class Base {key=0;}
 export class Left extends Base {left(){return 11;}}
 export class Right extends Base {right(){return 23;}}
 export const Keys={LEFT:1,RIGHT:0} as const;
 export interface Items {read:(key:number)=>Base;}
 export const Items=()=>{
    const item={} as Items;
    const rows=new Array<Base>(0);
    rows[Keys.LEFT]=new Left();
    rows[Keys.RIGHT]=new Right();
    ${extra}
    item.read=(key:number)=>{return rows[key];};
    return item;
 };
 export class Holder{
    static #active: {start:()=>void; stop:()=>void} | null=null;
 }
 `;
}
test('lookup signatures come from the registered class at each actual key', () => {
    const source = table();
    const result = generate({ 'api.ts': source }).get('api.ts');
    assert.match(result, /read\(key: typeof Keys.LEFT\): Left;/);
    assert.match(result, /read\(key: typeof Keys.RIGHT\): Right;/);
    const run = (s) => {
        const js = ts.transpileModule(s, {
            compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ESNext }
        }).outputText;
        const api = {};
        new Function('exports', js)(api);
        const items = api.Items();
        const read = items.read;
        return [read(0).right(), read(1).left(), read(1) === read(1), read(3)];
    };
    assert.deepEqual(run(result), run(source));
});
test('avoid specializations on dynamic writes, duplicate keys, or escaped tables', () => {
    for (const e of ['rows[Keys.LEFT]=new Right();', 'rows[Math.random()]=new Right();', 'const alias=rows;']) {
        const source = table(e);
        const result = generate({ 'api.ts': source }).get('api.ts');
        assert.doesNotMatch(result, /function read\(/);
    }
});
test('follow private stores, their getter and the service setter as a unit', () => {
    const source = `export class Job {start(){} stop(){} progress(){return 0;}}
 export class Holder {
   static #job: {start:()=>void;stop:()=>void}|null=null;
   static set(a:{start:()=>void;stop:()=>void}) {Holder.#job=a;}
   static reset(){Holder.#job=new Job();}
   static get():{start:()=>void;stop:()=>void}|null{return Holder.#job;}
 }
 function action(){return (Holder.get()! as {start:()=>void;stop:()=>void}&{progress:()=>number}).progress();}`;
    const result = generate({ 'api.ts': source }).get('api.ts');
    assert.match(result, /get\(\):Job\|null/);
    assert.doesNotMatch(result, / as /);
});
