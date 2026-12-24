import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits } = await import('./compiler.mjs');
const { forwardedStorage, guardedLocals } = await import('./guarded-locals.mjs');

function run(src) {
    const files = new Map([['test.ts', src]]),
        inspect = compiler(files);
    for (const pass of [forwardedStorage, guardedLocals]) {
        const current = inspect();
        assert.equal(current.diagnostics.length, 0);
        const edits = pass(current.program, current.files).flatMap((g) => g.edits);
        files.set('test.ts', applyEdits(files.get('test.ts'), edits));
    }
    assert.equal(inspect().diagnostics.length, 0);
    return files.get('test.ts');
}
test('guard nullable lookups through both a storage wrapper and a direct lookup', () => {
    const text = run(`class Internal {x=1}
    type Product=Internal;
    class StorageBox<T> {find(i:number):T|null{return null;} put(t:T,id:number){}}
    interface API{get:(i:number)=>unknown; set:(i:unknown,p:unknown)=>void;}
    const box=new StorageBox<Product>();
    const wrapper={get(i:number){return box.find(i);}, set(i:unknown,p:unknown){
        (box.put as ((p:unknown,i:unknown)=>void)&typeof box.put)(p,i);
    }} as API;
    function read(i:number,b:boolean){
        let value:Product;
        if(b){ value=wrapper.get(i) as Product; if(value!==null)return value.x; }
        else { value=box.find(i) as Product; if(value!==null)return value.x; }
        return 0;
    }`);
    assert.match(text, /let value:Product \| null/);
    assert.match(text, /get:\(i:number\)=>Product \| null/);
    assert.match(text, /set\(i:number,p:Product\)/);
    assert.doesNotMatch(text, /as Product|as \(\(/);
});
test('preserve unguarded values, wrong sentinels and narrowing beyond nullability', () => {
    const input = `function get():number|string|null {return null;}
    function run(){const x=get() as number;if(x!==null)return x;
    const y=get() as number|string;if(y!==undefined)return y;
    const z=get() as string; return z;}`;
    assert.equal(run(input), input);
});
