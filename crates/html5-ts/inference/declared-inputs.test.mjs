import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits } = await import('./compiler.mjs');
const { declaredInputs, arrayReaders } = await import('./declared-inputs.mjs');

function rewrite(text, pass) {
    const sources = new Map([['types.ts', text]]);
    const inspect = compiler(sources),
        base = inspect();
    assert.deepEqual(
        base.diagnostics.map((d) => d.messageText),
        []
    );
    const groups = pass(base.program, base.files, ({ candidate, node }) => ({
        file: base.files[0],
        edits: [[node.getStart(), node.end, candidate.name]]
    }));
    const next = applyEdits(
        text,
        groups.flatMap((g) => g.edits)
    );
    sources.set('types.ts', next);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return next;
}

test('typed fields recover inputs of constructor and setters through a forwarding member', () => {
    const src = `
    export class Stream { next(){return 0;} }
    class Sink {
        private stream:Stream|undefined;
        constructor(initial?:unknown){
            if(initial!==undefined)this.stream=initial as {next:()=>number}|undefined;
        }
        set(value:unknown){this.stream=value as {next:()=>number}|undefined;}
    }
    class Controller {
        #value:unknown;
        target=new Sink();
        receive(data:unknown){ this.#value=data; this.target.set(this.#value); }
    }`;
    const result = rewrite(src, declaredInputs);
    assert.match(result, /initial\?:Stream\)/);
    assert.match(result, /set\(value:Stream \| undefined\)/);
    assert.match(result, /#value:Stream \| undefined/);
    assert.match(result, /receive\(data:Stream \| undefined\)/);
    assert.doesNotMatch(result, / as /);
});
test('read-only array inputs accept existing typed-array callers without widening writable arrays', () => {
    const src = `
    class Sample {static extract(data:number[]){let n=0;for(let i=0;i<data.length;i++)n+=data[i];return n}}
    const result=(Sample.extract as ((data:Uint8Array)=>number)&typeof Sample.extract)(new Uint8Array(3));`;
    const result = rewrite(src, arrayReaders);
    assert.match(result, /extract\(data:ArrayLike<number>\)/);
    assert.doesNotMatch(result, / as /);
    for (const use of ['data[0]=0;', 'data[0]++;', 'data.push(2);', 'const forwarded={data};']) {
        const write = src.replace('let n=0;', use + 'let n=0;');
        assert.equal(rewrite(write, arrayReaders), write);
    }
});

test('remove guarded argument assertions only when one signature admits the whole value', async () => {
    const { contextualArguments } = await import('./declared-inputs.mjs');
    const text = rewrite(
        `
        function log(x:string | null) {}
        function required(x:string) {}
        function infer<T>(x:T){return x}
        function consume(value:string|null){
            log(value!);
            log(value as string);
            required(value!);
            const copy=infer(value!);
        }
    `,
        contextualArguments
    );
    assert.equal(text.match(/log\(value\)/g).length, 2);
    assert.match(text, /required\(value!\)/);
    assert.match(text, /infer\(value!\)/);
});

test('use the original owner for a promoted public constructor without replacing other mappings', async () => {
    const { constructorMappings } = await import('./mapping-comments.mjs');
    const text = rewrite(
        `
    // 103 obf: lib.ac
    // 103 obf: lib.ac.c
    export class Entry{ constructor(value:number){} }
    // 103 obf: lib.aa
    export class Factory{private constructor(){} }
    // 103 obf: lib.kk
    export class Holder{
       // 103 obf: lib.other.<init>
       constructor(){}
    }`,
        constructorMappings
    );
    assert.match(text, /lib.ac\.<init>/);
    assert.doesNotMatch(text, /lib.aa\.<init>/);
    assert.match(text, /lib.other\.<init>/);
    assert.equal(rewrite(text, constructorMappings), text);
});

test('fold adjacent undefined defaults on fresh fields but keep other guards and observable writes', async () => {
    const { optionalFields } = await import('./constructor-defaults.mjs');
    const text =
        'class Holder { private data: number|undefined; constructor(value?:number){this.data=undefined; if(value!==undefined){this.data=value;}} }';
    const next = rewrite(text, optionalFields);
    assert.match(next, /this.data=value/);
    assert.doesNotMatch(next, /if\(/);
    for (const src of [
        text.replace('!==', '==='),
        text.replace('this.data=undefined;', 'Object.freeze(this); this.data=undefined;'),
        text.replace('if(value', '/*keep*/ if(value')
    ])
        assert.equal(rewrite(src, optionalFields), src);
});

test('resolve literal method parameters and the matching public record using a unique class', async () => {
    const { literalMethodInputs } = await import('./declared-inputs.mjs');
    const text = `
        export class Reader {read(){return 1;} skip(n:number){} }
        interface View { consume(source:{ read:()=>number; skip:(i:number)=>void }, count:number):void }
        const view:View={consume(source,count){source.skip(count);source.read();}};
    `;
    const result = rewrite(text, literalMethodInputs);
    assert.match(result, /consume\(source: Reader,count: number\)/);
    assert.match(result, /consume\(source:Reader, count:number\)/);
    const conflict = rewrite(text + 'export class Other extends Reader {}', literalMethodInputs);
    assert.match(conflict, /consume\(source,count: number\)/);
});
