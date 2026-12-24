import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { compiler } = await import('./nominal.mjs');
const { indexedResults } = await import('./indexed-results.mjs');
const { applyEdits, ts } = await import('./compiler.mjs');

const src = `
    export function lookup(input:{position:()=>unknown; clear:()=>void}){
        const p=input.position();
        return (p as number[])[1]+(p as Array<number>)[2];
    }
`;
const other = `
    export interface Wrapper {
        data: {clear:()=>void;position:()=>unknown}|null;
    }
`;
const producer = `
    export class Item {position():Float32Array{return new Float32Array(3)} clear(){}}
`;
function convert(owner) {
    const files = new Map([
        ['source.ts', src],
        ['other.ts', other],
        ['owner.ts', owner]
    ]);
    const inspect = compiler(files);
    const run = () => {
        const { program, files, diagnostics } = inspect();
        assert.deepEqual(
            diagnostics.map((d) => d.messageText),
            []
        );
        return indexedResults(program, files);
    };
    const groups = run();
    const js = (text) => ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    for (const [name, text] of files) {
        const output = applyEdits(
            text,
            groups.filter((g) => g.file.fileName.endsWith(name)).flatMap((g) => g.edits)
        );
        assert.equal(js(output), js(text));
        files.set(name, output);
    }
    assert.equal(run().length, 0);
    return files;
}
test('verified typed views flow into matching shape copies across modules', () => {
    const files = convert(producer);
    assert.match(files.get('source.ts'), /position:\(\)=>Float32Array/);
    assert.match(files.get('other.ts'), /position:\(\)=>Float32Array/);
    assert.doesNotMatch(files.get('source.ts'), / as /);
});
test('ambiguous and nullable producers do not justify removing array views', () => {
    assert.equal(convert(producer + 'export class Other extends Item {}').get('source.ts'), src);
    assert.equal(convert(producer.replace('():Float32Array', '():Float32Array | undefined')).get('source.ts'), src);
});
