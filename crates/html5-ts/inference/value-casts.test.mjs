import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits } = await import('./compiler.mjs');
const { arrayAlternatives, forwardedFactories, conditionalRecords } = await import('./value-casts.mjs');

function check(pass, files) {
    const sources = new Map(Object.entries(files));
    const inspect = compiler(sources);
    const data = inspect();
    const changes = pass(data.program, data.files);
    for (const [i, file] of data.files.entries()) {
        const edits = changes.filter((c) => c.file === file).flatMap((c) => c.edits);
        sources.set(Object.keys(files)[i], applyEdits(file.text, edits));
    }
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return [...sources.values()].join('\n');
}

test('retain normal and typed arrays in both a field and its getter', () => {
    const output = check(arrayAlternatives, {
        'Test.ts': `
        class Sample {
            data:Uint16Array | null=null;
            read():Uint16Array | null {return this.data;}
            load(value:number){ (this.data as Uint16Array | number[] | null) = [value]; }
        }`
    });
    assert.equal(output.match(/Uint16Array \| number\[\] \| null/g)?.length, 2);
    assert.match(output, /this.data = \[value\]/);
    assert.doesNotMatch(output, / as /);
});

test('pass a pooled initializer option through a forwarding factory across modules', () => {
    const output = check(forwardedFactories, {
        'Box.ts': `
            class Pool {
                private start: Function;
                constructor(start:Function){ this.start=start; }
                get():unknown {return this.start.apply(undefined, arguments);}
            }
            const pool=new Pool((p:number|{name:string})=>p);
            export const build=(p:number)=>(pool.get as ((value:typeof p)=>unknown) & typeof pool.get)(p);
        `,
        'Use.ts': `
            import {build} from './Box';
            const box=(build as ((p:{name:string})=>unknown)&typeof build)({name:'new'});
        `
    });
    assert.match(output, /build=\(p:number\|\{name:string\}\)/);
    assert.match(output, /box=build\(\{name:'new'\}\)/);
});

test('conditional fields are absent until written and optional for consumers', () => {
    const output = check(conditionalRecords, {
        'Test.ts': `
        function rows(first:boolean,second:boolean): {low:number[];high:number[]} | undefined {
            const result={} as {
                // preserved mapping
                low:number[];
                high:number[];
            };
            if(first)result.low=[1];
            if(second)result.high=[2];
            return result;
        }`
    });
    assert.equal(output.match(/low\?:number\[\]/g)?.length, 2);
    assert.equal(output.match(/high\?:number\[\]/g)?.length, 2);
    assert.match(output, /preserved mapping/);
    assert.match(output, /\} = \{\}/);
    assert.doesNotMatch(output, / as /);
});
