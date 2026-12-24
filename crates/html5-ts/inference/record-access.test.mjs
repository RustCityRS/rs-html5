import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { recordAccess } = await import('./record-access.mjs');

function refine(input) {
    const sources = new Map([['lookup.ts', input]]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const edits = recordAccess(program, files).flatMap((g) => g.edits);
    const output = applyEdits(input, edits);
    sources.set('lookup.ts', output);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    const strip = (source) => ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(strip(output), strip(input));
    return output;
}

test('use the original for-in key for both reads and deletes on numeric dictionaries', () => {
    const output = refine(`
        function trim(input: Record<number, string | number> | null){
            const values=input;
            if(values!==null)for(const key in values){
                if((values as typeof values & Record<string, unknown>)[key]===undefined)continue;
                delete (values as typeof values & Record<string, unknown>)[key];
            }
        }`);
    assert.doesNotMatch(output, / as /);
    assert.match(output, /if\(values\[key\]===undefined/);
    assert.match(output, /delete values\[key\]/);
});

test('allow indexed records and declared properties, including an asserted iteration source', () => {
    const output = refine(`
        function read(values: Record<string, number>, item:{a:boolean}, key:string){
            for(const k in values as typeof values & Record<string, unknown>){
                if((values as typeof values & Record<string, number>)[key] > 2)return (item as typeof item & Record<string,unknown>)['a'];
            }
        }`);
    assert.doesNotMatch(output, / as /);
});

test('do not reinterpret arbitrary strings as numeric keys or add index signatures to closed objects', () => {
    const source = `
        function read(values: Record<number, string>, other: Record<number,string>, name:string, object:{a:string}){
            for(const key in other){
                if((values as typeof values & Record<string, unknown>)[key])return (object as typeof object & Record<string,unknown>)[name];
            }
            return (values as typeof values & Record<string, unknown>)[name];
        }`;
    assert.equal(refine(source), source);
});
