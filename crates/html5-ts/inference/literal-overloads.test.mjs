import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits, ts, walk } = await import('./compiler.mjs');
const { literalOverloads } = await import('./literal-overloads.mjs');
const { checkedCasts } = await import('./checked-casts.mjs');

const input = `interface DialOptions { silent?: boolean }
interface Connection { keys(): string[] | null; close(): void; }
interface Factory {
    open(name: 'live', options?: DialOptions): Connection | null;
    open(name: string, options?: unknown): Connection | {offline:boolean} | null;
}
function start(factory: Factory, opts:unknown, fallback: Connection | null){
    const link=factory.open('live',opts)||fallback;
    if(!link)return;
    const table={};
    const names=(link as typeof link & {keys:()=>number[]}).keys();
    for(let i=0;i<(names as {length:number}).length;i++){
        (table as typeof table & Array<boolean>)[(names as Array<number>)[i]]=true;
    }
    if((table as typeof table & { ready:boolean }).ready) (link as typeof link & {close:()=>void}).close();
    return table;
}`;
test('use the literal overload and preserve real string keys in a sparse dictionary', () => {
    const files = new Map([['test.ts', input]]);
    const inspect = compiler(files),
        initial = inspect();
    assert.equal(initial.diagnostics.length, 0);
    const changes = literalOverloads(initial.program, initial.files);
    assert.equal(changes.length, 1);
    files.set('test.ts', applyEdits(input, changes[0].edits));
    const refined = inspect();
    assert.equal(refined.diagnostics.length, 0);
    const result = checkedCasts(files, inspect, refined);
    const checker = result.program.getTypeChecker(),
        file = result.files[0];
    const types = [];
    walk(file, (n) => {
        if (ts.isElementAccessExpression(n)) types.push(checker.typeToString(checker.getTypeAtLocation(n)));
    });
    assert.deepEqual(types, ['boolean | undefined', 'string']);
    assert.match(file.text, /opts:DialOptions \| undefined/);
    assert.match(file.text, /names=link.keys\(\)!/);
    assert.doesNotMatch(file.text, / as /);
    assert.equal(result.diagnostics.length, 0);
    assert.equal(literalOverloads(result.program, result.files).length, 0);
});
test('an incompatible fallback cannot select an overload', () => {
    const source = input.replace('fallback: Connection | null', 'fallback: {offline:boolean}');
    const initial = compiler(new Map([['test.ts', source]]))();
    assert.equal(initial.diagnostics.length, 0);
    assert.deepEqual(literalOverloads(initial.program, initial.files), []);
});
