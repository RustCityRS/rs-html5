import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits } = await import('./compiler.mjs');
const { plainStatements } = await import('./plain-statements.mjs');

function run(src) {
    const files = new Map([['Sample.ts', src]]);
    const inspect = compiler(files);
    const base = inspect();
    assert.deepEqual(base.diagnostics, []);
    const edits = plainStatements(base.program, base.files).flatMap((g) => g.edits);
    const result = applyEdits(src, edits);
    files.set('Sample.ts', result);
    assert.deepEqual(inspect().diagnostics, []);
    return result;
}
test('split declarations and ordered writes without duplicating a side effect', () => {
    const source = `function work(){
 let a = 1, b = a + 1;
 const c = b, d = ++b;
 ((a = d), (b = ++a));
 return [a,b,c,d];
 }`;
    const result = run(source);
    assert.match(result, /let a = 1;\s*let\s+b = a/);
    assert.match(result, /const c = b;\s*const\s+d = \+\+b/);
    assert.match(result, /\(a = d\);\s*\(b = \+\+a\);/);
    assert.equal(run(result), result);
});
test('preserve loop headers, single-statement branches, comments and value reads', () => {
    const source = `function work(a:number,b:number){
 for(let i=0,j=1;i<j;i++)if(i)(a=i,b=j);
 ((a=1), /* keep */ (b=1));
 (a=2,b);
 }`;
    assert.equal(run(source), source);
});
