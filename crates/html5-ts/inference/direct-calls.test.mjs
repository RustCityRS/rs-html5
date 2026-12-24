import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { applyEdits, ts } = await import('./compiler.mjs');
const { directCalls, directReceivers } = await import('./direct-calls.mjs');

function transform(text, checked = true, pass = directCalls) {
    const options = { strict: true, target: ts.ScriptTarget.ESNext, noLib: true, noResolve: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (path) => (path === 'file.ts' ? text : undefined);
    const program = ts.createProgram(['file.ts'], options, host);
    const file = program.getSourceFile('file.ts');
    return applyEdits(
        text,
        pass(program, [file], checked).flatMap((r) => r.edits)
    );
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

test('use the common argument accepted by each callable member of a union', () => {
    const source = `declare const item: {decode:(p:number)=>number} | {decode:(p:number)=>string};
        const value = (item.decode as (p:number)=>unknown)(7);`;
    assert.ok(transform(source).endsWith('const value = item.decode(7);'));
    const different = source.replace('(p:number)=>string', '(p:string)=>string');
    assert.equal(transform(different), different);
});

test('remove generated overloads only when a real signature fits and every result agrees', () => {
    const source = `declare function get(id:number):number; declare function get(id:string):number;
        const value=(get as ((id:number)=>number) & typeof get)(1);`;
    assert.ok(transform(source).endsWith('const value=get(1);'));
    const different = source.replace('get(id:string):number', 'get(id:string):string');
    assert.equal(transform(different), different);
    assert.equal(transform(source, false), source);
});

test('concrete parameters accept unasserted values and opaque parameters need no asserted shape', () => {
    const source = `declare function set(key:string|number,data:unknown):void;
        declare const key:string, raw:unknown;
        set(key as string|number,raw as {name:string});`;
    assert.ok(transform(source).endsWith('set(key,raw);'));
    assert.equal(transform(source, false), source);
    for (const text of [
        'declare const raw:unknown; declare function set(x:string):void; set(raw as string);',
        'declare const key:string; declare function set<T>(x:T):T; set(key as string|number);',
        'declare const key:string; declare function test(x:unknown):x is number; test(key as unknown);',
        'declare const key:string; declare function set(x:unknown):void; set(key /* preserve */ as string);',
        'declare function open<T>():T; declare function set(x:unknown):void; set(open() as string);',
        'declare function set(x:unknown):void; set(((x)=>x) as (x:number)=>number);'
    ])
        assert.equal(transform(text), text);
});

test('use the declared result instead of hiding it behind an opaque receiver assertion', () => {
    const source = `declare const item:{body:{read():number}};
        const n=(item as { body: {read:()=>unknown} }).body.read();`;
    assert.ok(transform(source, true, directReceivers).endsWith('const n=item.body.read();'));
    const different = source.replace('()=>unknown', '()=>string');
    assert.equal(transform(different, true, directReceivers), different);
});

test('retain only presence when using a nullable result with compatible methods', () => {
    const source = `declare class Table { count():number; size(index:number):number; }
    declare function table():Table|null;
    const count=(table() as ({count:()=>number}|{size:(i:number)=>number})&{count:()=>number}).count();
    const total=(table() as ({count:()=>number}|{size:(i:number)=>number})&{size:(i:unknown)=>number}).size(count);`;
    const convert = (program, files) => directReceivers(program, files, true, true);
    const result = transform(source, true, convert);
    assert.match(result, /count=table\(\)!.count\(\)/);
    assert.match(result, /total=table\(\)!.size\(count\)/);
    assert.doesNotMatch(result, / as /);
    assert.match(transform(source.replace('size(index:number)', 'size(index:string)'), true, convert), / as .*size/);
});
