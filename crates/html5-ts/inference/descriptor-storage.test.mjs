import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits, ts } = await import('./compiler.mjs');
const { descriptorStorage } = await import('./descriptor-storage.mjs');

function transform(tag, setup = 'constructor') {
    const defs = `
const code={};
const store=new Int16Array(8);
export class Heap {
    static KIND=code;
    static place(layout:{index:number;view:Int16Array;format:object}[]) {
        let offset=0;
        for (const key in layout) {
            const row=layout[key];
            row.index=offset++;
            if(row.format===code)row.view=store;
        }
    }
}
`;
    const source = `
import {Heap} from './Heap';
const layout={value:{format:${tag},initial:0}};
export class Record {
    ${setup}(){
        (Heap.place as ((cells:typeof layout)=>void) & typeof Heap.place)(layout);
    }
    read(cell:{index:number;view:ArrayLike<number>}):number {return cell.view[cell.index];}
    write(cell:{index:number;view:number[]},value:number){cell.view[cell.index]=value;}
    run(){
        (this.write as ((arg:typeof layout.value,v:number)=>void) & typeof this.write)(layout.value,4);
        return (this.read as ((arg:typeof layout.value)=>number) & typeof this.read)(layout.value);
    }
}
`;
    const sources = new Map([
        ['Heap.ts', defs],
        ['Record.ts', source]
    ]);
    const inspect = compiler(sources);
    const { program, files } = inspect();
    const result = applyEdits(
        source,
        descriptorStorage(program, files)
            .filter((c) => c.file === files[1])
            .flatMap((c) => c.edits)
    );
    sources.set('Record.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    const emit = (s) =>
        ts.transpileModule(s, { compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext } }).outputText;
    assert.equal(emit(source), emit(result));
    return result;
}

test('recover a registered view and offset without changing emitted JavaScript', () => {
    const text = transform('Heap.KIND');
    assert.match(text, /this.write\(layout.value,4\)/);
    assert.match(text, /this.read\(layout.value\)/);
    assert.match(text, /view\?: Int16Array/);
});
test('do not infer a layout for an unrecognized registration tag', () => {
    const text = transform('{}');
    assert.match(text, /this.write as /);
    assert.match(text, /this.read as /);
});
test('an optional setup method cannot establish storage for all reads', () => {
    assert.match(transform('Heap.KIND', 'prepare'), /this.read as /);
});
