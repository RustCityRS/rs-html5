import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits } = await import('./compiler.mjs');
const { dispatchedInputs, discardedResults } = await import('./dispatched-inputs.mjs');

function transform(source) {
    const files = new Map([['test.ts', source]]);
    const inspect = compiler(files);
    const replace = ({ node, candidate }) => ({ file: node.getSourceFile(), edits: [[node.getStart(), node.end, candidate.name]] });
    for (const pass of [discardedResults, dispatchedInputs]) {
        const state = inspect();
        assert.deepEqual(
            state.diagnostics.map((d) => d.messageText),
            []
        );
        const edits = pass(state.program, state.files, replace).flatMap((g) => g.edits);
        files.set('test.ts', applyEdits(files.get('test.ts'), edits));
    }
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return files.get('test.ts');
}

test('combine concrete inputs from structural calls and forwarding by real member identity', () => {
    const result = transform(`
        export class FileWriter { a(){} b(n:number){} file(){} }
        export class MemoryWriter { a(){} b(n:number){} memory(){} }
        export class Job {
            run(w:{a:()=>void;b:(n:number)=>void}){w.a(); w.b(1);}
            start(local:{a:()=>void;b:(n:number)=>void}){this.run(local);}
            stop(){}
        }
        function dispatch(job:{run:(w:FileWriter)=>void;stop:()=>void}){job.run(new FileWriter());}
        function local(job:{start:(w:MemoryWriter)=>void;stop:()=>void}){job.start(new MemoryWriter());}
        function unrelated(job:{start:(w:FileWriter)=>void;extra:()=>void}){job.start(new FileWriter());}
    `);
    assert.match(result, /run\(w:FileWriter \| MemoryWriter\)/);
    assert.match(result, /start\(local:MemoryWriter\)/);
});

test('use the API input type only when the void reassignment has no subsequent use', () => {
    const result = transform(`
        const sink=new DataView(new ArrayBuffer(16));
        function store(input:void){input=(sink.setFloat32 as ((offset:number,x:typeof input)=>void)&typeof sink.setFloat32)(0,input);}
        function retained(input:void){input=(sink.setFloat32 as ((offset:number,x:typeof input)=>void)&typeof sink.setFloat32)(0,input);return input;}
    `);
    assert.match(result, /store\(input:number\)\{sink.setFloat32\(0,input\)/);
    assert.match(result, /retained\(input:void\)\{input=/);
});
