import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler, finishServices, finishDispatch } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

function generate(files, pass = finishServices) {
    const sources = new Map(Object.entries(files));
    pass(sources);
    assert.deepEqual(
        compiler(sources)().diagnostics.map((d) => d.messageText),
        []
    );
    return sources;
}
test('follow a required initializer and preserve string conversion on cache keys', () => {
    const source = `
 export class Key {toString():string{return "east";}}
 export class Container {
    item:unknown;
    constructor(args:{item:Key}){this.install(args);}
    install(args:{item:Key}){this.item=args.item;}
    get():unknown{return this.item;}
 }
 export class Cache {
    data!:unknown[];
    constructor(){(this.data as unknown[] | Record<number, unknown>)={};}
    set(source:Container){const value=source.get();this.data[value as number]=31;}
 }
 `;
    const result = generate({ 'a.ts': source }, finishDispatch).get('a.ts');
    assert.match(result, /get\(\):Key/);
    assert.match(result, /data!:Record<string, unknown>/);
    assert.match(result, /data\[String\(value\)\]/);
    assert.doesNotMatch(result, / as /);
});
test('do not assume conditional installations or change actual array storage', () => {
    const text = `
 export class Key {toString():string{return "east";}}
 export class Conditional {
    item:unknown;
    constructor(args:{item:Key}){if(Math.random())this.install(args);}
    install(args:{item:Key}){this.item=args.item;}
    get():unknown{return this.item;}
 }
 export class Cache {
    data!:unknown[];
    constructor(){(this.data as unknown[] | Record<number, unknown>)={}; this.data=[];}
    set(value:Key){this.data[value as typeof value & number]=31;}
 }`;
    const result = generate({ 'a.ts': text }, finishDispatch).get('a.ts');
    assert.match(result, /get\(\):unknown/);
    assert.match(result, /data!:unknown\[\]/);
});
