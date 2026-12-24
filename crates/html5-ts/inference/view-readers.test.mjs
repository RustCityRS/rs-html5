import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits } = await import('./compiler.mjs');
const { viewReaders, viewStorage } = await import('./view-readers.mjs');

function run(source) {
    const inputs = new Map([['Sample.ts', source]]);
    const inspect = compiler(inputs);
    for (const pass of [viewReaders, viewStorage]) {
        const base = inspect();
        assert.deepEqual(
            base.diagnostics.map((d) => d.messageText),
            []
        );
        const edits = pass(base.program, base.files).flatMap((g) => g.edits);
        source = applyEdits(source, edits);
        inputs.set('Sample.ts', source);
    }
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return source;
}

const reader = `class Storage {
 x: Int32Array|undefined;
 y: Uint8Array|undefined;
 constructor() {
    this.x=(this.read as ((f:typeof Int32Array)=>Int32Array|undefined)&typeof this.read)(Int32Array);
    this.y=(this.read as ((f:typeof Uint8Array)=>Uint8Array|undefined)&typeof this.read)(Uint8Array);
 }
 read(view:(arg:ArrayBuffer)=>{buffer:ArrayBuffer}):unknown {
    if(Math.random()) {
        const data=new (view as typeof view & (new (b:ArrayBuffer)=>unknown))(new ArrayBuffer(32));
        console.log((data as {buffer:ArrayBuffer}).buffer);
        return data;
    }
    return undefined;
 }
 buffers():ArrayBuffer[]{
    return [this.x!.buffer as ArrayBuffer,this.y!.buffer as ArrayBuffer];
 }
}`;
test('the supplied constructor selects the exact view of the newly allocated buffer', () => {
    const result = run(reader);
    assert.match(result, /read<T extends ArrayBufferView<ArrayBuffer>>/);
    assert.match(result, /Int32Array<ArrayBuffer>/);
    assert.match(result, /Uint8Array<ArrayBuffer>/);
    assert.doesNotMatch(result, / as /);
    assert.equal(run(result), result);
});
test('another return path prevents inferring a generic view', () => {
    const source = reader.replace('return undefined;', 'return 1;');
    const inputs = new Map([['Mixed.ts', source]]);
    const { program, files } = compiler(inputs)();
    assert.equal(viewReaders(program, files).length, 0);
});
