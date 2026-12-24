import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { rowGetters } = await import('./row-getters.mjs');

function transform(source) {
    const sources = new Map([['file.ts', source]]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const result = applyEdits(
        source,
        rowGetters(program, files).flatMap((g) => g.edits)
    );
    sources.set('file.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    const emit = (s) => ts.transpileModule(s, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(emit(result), emit(source));
    return result;
}

const data = `
function make(arg:{source?:{rows:()=>{length:number}}}){
    let input:{length:number};
    let values:typeof input | undefined=undefined;
    if(arg.source){
        input=arg.source.rows();
        values=input;
    } else {
        values=new Array<Float32Array>(0);
        values=(values! as typeof values & {concat:(a:Float32Array[])=>{length:number}|undefined}).concat([new Float32Array(3)]);
    }
    return (i:number)=>(values! as {length:number} & Array<Array<number>>)[i][0];
}
class X {
    rows():number[][] {return [[2]];}
    create(){return make({source:this});}
}
make({});
`;

test('recover actual row getters, local aliases and vector allocations as distinct array types', () => {
    const s = transform(data);
    assert.match(s, /rows:\(\)=>number\[\]\[\]/);
    assert.match(s, /let input:number\[\]\[\]/);
    assert.match(s, /let values:Float32Array(?:<ArrayBufferLike>)?\[\] \| number\[\]\[\] \| undefined/);
    assert.doesNotMatch(s, / as /);
});

test('skip conflicting providers, missing implementations and independently reused storage', () => {
    for (const source of [
        data + 'make({source:{rows(){return [{x:2}]}}});',
        data.replace('return make({source:this})', 'return make({})'),
        data
            .replace('let values:typeof input', 'let values:Date | typeof input')
            .replace('values=input;', 'values=new Date();values=input;')
    ])
        assert.equal(transform(source), source);
});
