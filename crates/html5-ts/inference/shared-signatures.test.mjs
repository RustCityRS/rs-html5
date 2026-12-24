import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { sharedContracts, sharedSignatures } = await import('./shared-signatures.mjs');

function run(source, pass = sharedSignatures) {
    const sources = new Map([['example.ts', source]]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const groups = pass(program, files, ({ node, candidate }) => ({
        file: files[0],
        edits: [[node.getStart(), node.end, candidate.name]]
    }));
    const text = applyEdits(
        source,
        groups.flatMap((g) => g.edits)
    );
    sources.set('example.ts', text);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    assert.equal(ts.transpileModule(text, {}).outputText, ts.transpileModule(source, {}).outputText);
    return text;
}

test('use shared method inputs and results when implementations agree', () => {
    const result = run(`
 export class Item { n=1; }
 export class First { load(n:number):Item|null{return new Item();} id(){return 1;} }
 export class Second { load(n:number):Item|null{return null;} id(){return 'x';} }
 function get(s:{load:(v:unknown)=>unknown; id:()=>unknown}){return s.load(3);}
 `);
    assert.match(result, /load:\(v:number\)=>Item \| null; id:\(\)=>unknown/);
});

test('do not guess from an unmapped lone method, a contradictory overload or a cast', () => {
    const source = `
 export class Choice {open(n:number):number;open(n:string):string;open(n:number|string){return n;} close(){}}
 function f(c:{open:(s:unknown)=>unknown;close:()=>void},d:{open:(s:unknown)=>unknown},x:unknown){
    return (x as {open:(v:unknown)=>unknown;close:()=>void}).open('test');
 }`;
    assert.equal(run(source), source);
});
test('replace a compatible set of methods with a real declaration', () => {
    const result = run(
        `
 export class Buf { next(){return 1;} read(n:number){return 'a';}}
 function parse(x:{next:()=>number;read:(v:number)=>unknown}){return x.read(x.next());}
 `,
        sharedContracts
    );
    assert.match(result, /parse\(x:Buf\)/);
});
