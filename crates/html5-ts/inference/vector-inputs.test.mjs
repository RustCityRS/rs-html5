import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { vectorInputs } = await import('./vector-inputs.mjs');
const { directCalls } = await import('./direct-calls.mjs');

function refine(text) {
    const options = { strict: true, skipLibCheck: true, target: ts.ScriptTarget.ESNext, types: [] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (p) => (p === 'vector.ts' ? text : read(p));
    for (const pass of [vectorInputs, directCalls, null]) {
        const program = ts.createProgram(['vector.ts'], options, host);
        const file = program.getSourceFile('vector.ts');
        assert.deepEqual(
            program.getSemanticDiagnostics(file).map((d) => d.messageText),
            []
        );
        if (pass)
            text = applyEdits(
                text,
                pass(program, [file], true).flatMap((g) => g.edits)
            );
    }
    return text;
}

test('infer only the observed numeric input and remove the matching manufactured signature', () => {
    const result = refine(`type Items = number[] | Float32Array;
        function read(x: Items){return x[1];}
        function unrelated(x: Items){return x;}
        const v = new Float64Array(2);
        const n = (read as ((a:typeof v)=>number) & typeof read)(v);`);
    assert.match(result, /read\(x: Items \| Float64Array\)/);
    assert.match(result, /unrelated\(x: Items\)/);
    assert.match(result, /const n = read\(v\);/);
});

test('reject lookalikes and incompatible element types', () => {
    const source = `type Elements = Uint8Array | number[];
    function load(arg:Elements){return arg[0];}
    const fake={0:4,BYTES_PER_ELEMENT:2};
    const wide = new BigInt64Array(4);
    (load as ((x:typeof fake)=>number) & typeof load)(fake);
    (load as ((x:typeof wide)=>number) & typeof load)(wide);`;
    assert.equal(refine(source), source);
});
