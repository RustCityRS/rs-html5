import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler, finishCasts } = await import('./nominal.mjs');

function check(source) {
    const files = new Map([['Drawing.ts', source]]);
    finishCasts(files);
    assert.deepEqual(
        compiler(files)().diagnostics.map((d) => d.messageText),
        []
    );
    return files.get('Drawing.ts');
}

const source = `
export class Drawing {
    readonly line: () => void;
    readonly pixel: () => void;
    constructor(){
        this.line=()=>{throw new Error('line')};
        this.pixel=()=>{throw new Error('pixel')};
    }
}
const foreground = new Drawing();
(foreground.line as (()=>void) | ((x:number,y:number)=>void))=(x:number,y:number)=>{console.log(x,y)};
(foreground.pixel as (()=>void) | ((color:number)=>void))=(color:number)=>{console.log(color)};
const background = new Drawing();
(background.line as (()=>void) | ((x:number)=>void))=(x:number)=>{console.log(x)};
`;
test('use installed signatures on throwing base methods and drop the write assertions', () => {
    const result = check(source);
    assert.match(result, /line:\s*\(x: number, y: number\) => void/);
    assert.match(result, /pixel:\s*\(color: number\) => void/);
    assert.doesNotMatch(result, / as |readonly/);
    assert.match(result, /throw new Error\('pixel'\)/);
});
test('a consumer using a different field contract does not suppress an independent implementation', () => {
    const result = check(
        source +
            `
        let saved:{canvas:{pixel:(text:string)=>void}};
        const renderer={canvas:foreground};
        saved=renderer;
    `
    );
    assert.match(result, /line:\s*\(x: number, y: number\) => void/);
    assert.match(result, /readonly pixel: \(\) => void/);
});
test('a real default implementation or conflicting parameter types cannot be replaced', () => {
    const result = check(
        source
            .replace("throw new Error('pixel')", "console.log('pixel')")
            .replace('(x:number)=>{console.log(x)}', '(x:string)=>{console.log(x)}')
            .replace('((x:number)=>void)', '((x:string)=>void)')
    );
    assert.match(result, /readonly line:/);
    assert.match(result, /readonly pixel:/);
});
