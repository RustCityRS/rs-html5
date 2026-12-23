import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { applyEdits, ts } = await import('./compiler.mjs');
const { directCalls } = await import('./direct-calls.mjs');

function transform(text) {
    const options = { strict: true, target: ts.ScriptTarget.ESNext, noLib: true, noResolve: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (path) => (path === 'file.ts' ? text : undefined);
    const program = ts.createProgram(['file.ts'], options, host);
    const file = program.getSourceFile('file.ts');
    const [result] = directCalls(program, [file]);
    return result ? applyEdits(text, result.edits) : text;
}

test('the declared factory and constructor both accept the argument', () => {
    const source = `declare function build(p:{size:number}):number;
        declare class Item {constructor(a:number)}
        const obj=new (Item as (new(p:number)=>Item) & typeof Item)((build as ((p:{size:number})=>number)&typeof build)({size:1}));`;
    assert.ok(transform(source).endsWith('const obj=new Item(build({size:1}));'));
});

test('preserves excess properties, mismatched results and ambiguous overloads', () => {
    for (const source of [
        'declare function create(a:{x:number}):void; (create as ((a:{x:number,y:number})=>void)&typeof create)({x:1,y:2});',
        'declare function read(a:number):unknown; const x=(read as (a:number)=>string)(2);',
        'declare function f(a:number):boolean; declare function f(a:string):boolean; (f as (a:number)=>boolean)(1);',
        'declare function create(a:number):void; (create as (a:string)=>void)("42");',
        'declare function read(a:number,b:number):void; (read as (a:number)=>void)(2);'
    ])
        assert.equal(transform(source), source);
});

test('passes opaque values only to parameters which already accept them', () => {
    const source =
        'declare const renderer: unknown; declare class Model {constructor(renderer:unknown)} new (Model as (new(r:typeof renderer)=>Model)&typeof Model)(renderer);';
    assert.ok(transform(source).endsWith('new Model(renderer);'));
    const specific = source.replace('constructor(renderer:unknown)', 'constructor(renderer:number)');
    assert.equal(transform(specific), specific);
});
