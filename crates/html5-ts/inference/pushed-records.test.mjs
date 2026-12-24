import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { pushedRecords } = await import('./pushed-records.mjs');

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
        pushedRecords(program, files).flatMap((g) => g.edits)
    );
    sources.set('file.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return result;
}

const shape = '{ geometry: { bytes: () => unknown }; index: number }';
const input = `
    const compare: (a:{index:number},b:{index:number})=>number = (a,b) => (a.index ?? 0) - (b.index ?? 0);
    class Mesh {
        count = 0;
        buffer: ArrayBuffer | undefined;
        bytes() { this.count++; return this.buffer; }
    }
    class Queue {
        rows: ${shape}[] = new Array<${shape}>(0);
        add(mesh:Mesh,i?:number) {
            (this.rows.push as ((row: {geometry:Mesh; index: number|undefined})=>number) & typeof this.rows.push)({geometry:mesh,index:i});
        }
        render() {
            this.rows.sort(compare);
            const source = this.rows[0].geometry;
            const bytes = new Uint8Array(source.bytes() as Iterable<number>);
            return bytes;
        }
    }
`;

test('recover the class stored in an asserted row and follow the optional sort key and native getters', () => {
    const result = transform(input);
    assert.match(result, /geometry: Mesh; index: number \| undefined/);
    assert.match(result, /compare: \(a:\{index:number \| undefined\},b:\{index:number \| undefined\}/);
    assert.doesNotMatch(result, / as |new Array<|unknown/);
    for (const code of [input, result]) {
        const js = ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
        const { mesh, queue } = Function(js + ';return {mesh:new Mesh(), queue:new Queue()};')();
        queue.add(mesh);
        assert.equal(queue.render().length, 0);
        mesh.buffer = new ArrayBuffer(7);
        assert.equal(queue.render().buffer, mesh.buffer);
        assert.equal(mesh.count, 2);
    }
});

test('keep mixed producers and independently typed rows unchanged', () => {
    const mixed = input.replace(
        'this.rows.sort(compare);',
        'this.rows.push({geometry:{bytes:()=>new ArrayBuffer(2)}, index:3}); this.rows.sort(compare);'
    );
    assert.equal(transform(mixed), mixed);
});
