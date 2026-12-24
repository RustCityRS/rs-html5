import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';

const { compiler } = await import('./nominal.mjs');
const { applyEdits, ts } = await import('./compiler.mjs');
const { bufferConsumers } = await import('./buffer-consumers.mjs');

const shape = '{slice:(from:number,to:number)=>unknown}';
function convert(src) {
    const sources = new Map([['input.ts', src]]);
    const inspect = compiler(sources);
    function run() {
        const { program, files, diagnostics } = inspect();
        assert.deepEqual(
            diagnostics.map((d) => d.messageText),
            []
        );
        return bufferConsumers(program, files).flatMap((g) => g.edits);
    }
    const out = applyEdits(src, run());
    sources.set('input.ts', out);
    assert.equal(run().length, 0);
    return out;
}

test('follow a guarded buffer through aliases and both sides of a method contract', () => {
    const source = `
        export class Decoder { constructor(public data:ArrayBuffer){} }
        export interface Handler { accept:(n:${shape})=>void }
        export function make(){
           let stored:${shape}|undefined;
           const consume=()=>{
              let selected:${shape}|undefined;
              if(stored!==undefined)selected=stored;
              if(selected!==undefined){
                 const alias=selected;
                 new (Decoder as (new (n:typeof alias)=>Decoder)&typeof Decoder)(alias);
              }
           };
           const result={accept(n:${shape}){stored=n;consume()}} as Handler;
           return result;
        }
        export function unrelated(n:${shape}){return n.slice(0,2)}
    `;
    const out = convert(source);
    assert.match(out, /new Decoder\(alias\)/);
    assert.equal((out.match(/n:ArrayBuffer/g) ?? []).length, 2);
    assert.equal((out.match(/slice:/g) ?? []).length, 1);
    assert.match(out, /stored:ArrayBuffer\|undefined/);
});

const loader = `
    export function eat(value:ArrayBuffer){return value.byteLength}
    export function choose(source:${shape}, fetch:((i:number)=>unknown)|undefined){
        let read:((i:number)=>unknown)|undefined;
        read=fetch;
        let value:${shape}|undefined;
        if(read!==undefined){
            value=read(0) as ${shape};
            if(value===null||value===undefined)return -1;
        }
        if(value===undefined)value=source.slice(0,2) as ${shape};
        else value=value.slice(0,1) as ${shape};
        const data:${shape}=source;
        return (eat as ((n:typeof data)=>number)&typeof eat)(data) + (value===undefined?0:1);
    }
`;
test('retain missing callback values and remove assertions from native slices', () => {
    const out = convert(loader);
    assert.doesNotMatch(out, / as |slice:/);
    assert.match(out, /=>ArrayBuffer \| null \| undefined/);
    const exports = {};
    Function(
        'exports',
        ts.transpileModule(out, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } }).outputText
    )(exports);
    assert.equal(
        exports.choose(new ArrayBuffer(4), () => null),
        -1
    );
    assert.equal(
        exports.choose(new ArrayBuffer(4), () => undefined),
        -1
    );
    assert.equal(exports.choose(new ArrayBuffer(4), undefined), 5);
    assert.equal(
        exports.choose(new ArrayBuffer(4), () => new ArrayBuffer(2)),
        5
    );
});
test('reject conflicting sources, unrelated slice records and local namesakes', () => {
    const ordinary = `
        export function eat(n:ArrayBuffer){return n.byteLength}
        export function use(data:${shape}) {
            return (eat as ((n:typeof data)=>number)&typeof eat)(data);
        }`;
    for (const src of [
        ordinary.replace('return (eat', 'data=[1,2];return (eat'),
        ordinary.replace('n:ArrayBuffer', 'n:ArrayBuffer|Uint8Array'),
        'class ArrayBuffer {byteLength=1}' + ordinary,
        ordinary.replace('n:ArrayBuffer', 'n:{byteLength:number}')
    ])
        assert.equal(convert(src), src);
});
test('linked service argument records reuse the actual owner and only replace the buffer branch of a union', () => {
    const sink = `{send:(instance:{accept:(bytes:${shape})=>void},bytes:boolean|${shape})=>void}`;
    const src = `
        export function inspect(bytes:ArrayBuffer){return bytes.byteLength}
        export interface Port {accept:(bytes:${shape})=>void;install:(sink:${sink})=>void}
        export function create(){
            let target:${sink};
            const self={
                accept(bytes:${shape}){
                    (inspect as ((x:typeof bytes)=>number)&typeof inspect)(bytes);
                    (target.send as (instance:typeof self,data:typeof bytes)=>void)(self,bytes)
                },
                install(sink:${sink}){target=sink}
            } as Port;
            return self;
        }
    `;
    const out = convert(src);
    assert.equal((out.match(/instance:Port,bytes:boolean\|ArrayBuffer/g) ?? []).length, 3);
    assert.doesNotMatch(out, /slice:/);
});
