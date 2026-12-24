import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler, finishCasts } = await import('./nominal.mjs');

function run(fn) {
    const files = new Map([['Options.ts', fn]]);
    finishCasts(files);
    assert.deepEqual(
        compiler(files)().diagnostics.map((d) => d.messageText),
        []
    );
    return files.get('Options.ts');
}
test('retain a required option when its value is checked before use and can be undefined at the caller', () => {
    const text = run(`
        const read=(options:{x:number})=>{
            if(options.x!==undefined)return options.x+2;
            throw new Error();
        };
        export function use(x:number|undefined) {
            return (read as ((options:{x:number|undefined})=>number)&typeof read)({x:x});
        }`);
    assert.match(text, /x:number \| undefined/);
    assert.doesNotMatch(text, /read as|x\?:/);
});
test('a required value read without a guard cannot be widened by an asserted caller', () => {
    const text = run(`
        const read=(options:{x:number})=>options.x+2;
        export function use(x:number|undefined){
            return (read as ((options:{x:number|undefined})=>number)&typeof read)({x:x});
        }`);
    assert.match(text, /read as/);
    assert.doesNotMatch(text, /x\?:/);
});
