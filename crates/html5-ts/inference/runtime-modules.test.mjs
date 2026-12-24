import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { runtimeModules } = await import('./runtime-modules.mjs');
const { ts } = await import('./compiler.mjs');

const host = `
export type Helpers={ bind:<T,Args extends unknown[]>(self:T,base:(this:T,...args:Args)=>void,...args:Args)=>void };
let root:typeof self&{
 bind?:<T,Args extends unknown[]>(self:T,base:(this:T,...args:Args)=>void)=>void;
 find?:<T>(o:Record<string,T>,key:string)=>T|undefined;
};
root=self;
// 92 obf: worker.x.a
root.bind=<T, Args extends unknown[]>(owner:T,base:(this:T,...args:Args)=>void,...args:unknown[])=>{Reflect.apply(base,owner,args as Args);};
// 92 obf: worker.x.b
root.find=(target,key)=>{return target[key]||target['legacy'+key];};
// 92 obf: worker.x
export const Platform=undefined;`;
const client = `import type {Helpers} from './host';
export function run(v:{id:number}) {
  (globalThis as typeof globalThis & Helpers).bind(v,function (this:{id:number},a:number){this.id=a;},3);
  return (globalThis as typeof globalThis & {
     find<K extends keyof {id:number}>(target:object,key:K):{id:number}[K]|undefined;
     find<T extends object,K extends keyof T>(target:T,key:K):T[K];
  }).find(v,'id');
}`;

function compile(source, extra = '') {
    const sources = new Map([
        ['host.ts', source],
        ['client.ts', client + extra]
    ]);
    const inspect = compiler(sources);
    const base = inspect();
    assert.deepEqual(
        base.diagnostics.map((d) => d.messageText),
        []
    );
    const result = runtimeModules(sources, inspect, base);
    assert.deepEqual(
        result.diagnostics.map((d) => d.messageText),
        []
    );
    return sources;
}
test('a single runtime class exports the actual methods and keeps the host registration order', () => {
    const sources = compile(host);
    const out = sources.get('host.ts');
    assert.match(out, /export class Platform/);
    assert.doesNotMatch(out, /type Helpers/);
    assert.doesNotMatch(sources.get('client.ts'), /as typeof globalThis/);
    const options = { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ESNext } };
    const run = (source, args, values) => new Function(...args, ts.transpileModule(source, options).outputText)(...values);
    const module = {},
        self = {},
        exports = {};
    run(out, ['exports', 'self'], [module, self]);
    run(sources.get('client.ts'), ['exports', 'require'], [exports, () => module]);
    assert.deepEqual(Object.keys(self), ['bind', 'find']);
    assert.equal(self.find, module.Platform.find);
    assert.equal(self.find({ legacyfoo: 9 }, 'foo'), 9);
    const instance = { id: 42 };
    assert.equal(exports.run(instance), 3);
    assert.equal(instance.id, 3);
});
test('leave an observed placeholder or replaced global registration alone', () => {
    assert.equal(compile(host, "import {Platform} from './host'; console.log(Platform);").get('host.ts'), host);
    assert.equal(compile(host, '(globalThis as typeof globalThis & Helpers).bind=()=>{};').get('host.ts'), host);
});
