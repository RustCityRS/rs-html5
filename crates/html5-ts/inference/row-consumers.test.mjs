import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { rowConsumers } = await import('./row-consumers.mjs');

function refine(source) {
    const files = new Map([['sort.ts', source]]);
    const inspect = compiler(files);
    const before = inspect();
    assert.deepEqual(
        before.diagnostics.map((d) => d.messageText),
        []
    );
    const result = applyEdits(
        source,
        rowConsumers(before.program, before.files).flatMap((g) => g.edits)
    );
    files.set('sort.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    const erase = (src) => ts.transpileModule(src, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(erase(result), erase(source));
    return result;
}

const fixture = `
const read=()=>({key:2,label:'value',visible:true});
let rows:{key:number}[]=[];
function search(){
    rows=[];
    const entry=read();
    if((entry as typeof entry & {label:{toLowerCase:()=>string}}).label.toLowerCase()){
        rows[rows.length]=entry as {key:number};
    }
    (rows.sort as ((arg:typeof compare)=>{key:number}[]) & typeof rows.sort)(compare);
}
const compare=(a:{
    // mapped field
    label:number
},b:{label:number})=>a.label>b.label?1:a.label<b.label?-1:0;
`;

test('take fields from the inserted row, align both comparator operands and erase stale receiver casts', () => {
    const out = refine(fixture);
    assert.match(out, /rows:\{key:number; label: string; visible: boolean\}\[\]/);
    assert.match(out, /entry\.label\.toLowerCase\(\)/);
    assert.match(out, /rows\[rows\.length\]=entry;/);
    assert.match(out, /rows\.sort\(compare\)/);
    assert.match(out, /\/\/ mapped field\n    label:string/);
    assert.match(out, /b:\{label:string\}/);
    assert.doesNotMatch(out, / as /);
});

test('do not infer a row from partial or conflicting writes', () => {
    assert.equal(
        refine(fixture.replace("label:'value'", "label:'value' as unknown")),
        fixture.replace("label:'value'", "label:'value' as unknown")
    );
    const mixed = fixture + '\nrows.push({key:1});';
    assert.equal(refine(mixed), mixed);
});
