import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits } = await import('./compiler.mjs');
const { serviceResults } = await import('./service-results.mjs');

const source = `
export class Product {
    read(n:number){ return n; }
    close() {}
}
export class Provider {
    static find():Product|undefined {return undefined}
}
function consume(holder:{ provider:{ find: () => {read:(n:unknown)=>unknown} | {close:()=>void} } }){
    const value=holder.provider.find();
    if (value!==undefined) return value;
}
`;
function run(input) {
    const files = new Map([['test.ts', input]]);
    const inspect = compiler(files);
    const base = inspect();
    assert.equal(base.diagnostics.length, 0, base.diagnostics[0]?.messageText);
    const groups = serviceResults(base.program, base.files, ({ node, candidate }) => ({
        file: node.getSourceFile(),
        edits: [[node.getStart(), node.end, candidate.name]]
    }));
    const result = applyEdits(
        input,
        groups.flatMap((g) => g.edits)
    );
    files.set('test.ts', result);
    assert.equal(inspect().diagnostics.length, 0);
    return result;
}
test('recover the class returned by a provider from disjoint observed methods while preserving misses', () => {
    assert.match(run(source), /find: \(\) => Product \| undefined/);
    assert.match(run(source.replaceAll('undefined', 'null')), /find: \(\) => Product \| null/);
});
test('preserve unresolved, ambiguous and unrelated provider views', () => {
    for (const input of [
        source.replace('close:()=>void', 'unrelated:()=>void'),
        source.replace('close:()=>void', 'close:(arg:string)=>void'),
        source + 'export class Other extends Product {} export class Alt {static find():Other {return new Other()}}',
        source.replace('static find()', 'static find(n:number)')
    ])
        assert.equal(run(input), input);
});
