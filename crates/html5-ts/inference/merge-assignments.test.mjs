import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { ts } = await import('./compiler.mjs');
const { compiler } = await import('./nominal.mjs');
const { mergeAssignments } = await import('./merge-assignments.mjs');

function convert(source) {
    const sources = new Map([['src/example.ts', source]]);
    const inspect = compiler(sources);
    const { program } = inspect();
    mergeAssignments(sources, program);
    assert.deepEqual(
        inspect().diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
    return sources.get('src/example.ts');
}

function run(text) {
    const js = ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.CommonJS } }).outputText;
    return Function('exports', js + '\nreturn exports.result;')({});
}

test('static fields, late callbacks and prototype extensions retain installation order and mappings', () => {
    const source = `
    class Registry { static read: (index:number) => number; static later: () => number; }
    Object.assign(Registry, {
        // mapped read
        read(index:number):number{return index + 1;}
    });
    const before = Registry.later;
    Object.assign(Registry,{later():number{return Registry.read(3);}});
    class Token { count=8; }
    Object.assign(Token.prototype, {
        // mapped token
        fetch(this:Token){return this.count;}
    });
    export const result=[before, Registry.later(),Object.keys(Registry),Object.keys(Token.prototype),Reflect.get(Token.prototype,'fetch').call(new Token())];
    `;
    const result = convert(source);
    assert.doesNotMatch(result, /Object\.assign/);
    assert.match(result, /static read\s*=/);
    assert.match(result, /mapped read/);
    assert.match(result, /mapped token/);
    assert.deepEqual(run(result), run(source));
});

test('constructor copies retain enumerable symbols and trigger inherited setters in key order', () => {
    const source = `
    const seen:number[]=[];
    const mark=Symbol();
    class Base {set first(v:number){seen.push(v);}}
    class Copy extends Base { constructor(input: object){super(); Object.assign(this,input);} }
    const values={get first(){seen.push(1);return 2;},[mark]:3};
    Object.defineProperty(values,'hidden',{value:4});
    const copy=new Copy(values);
    export const result=[seen,Reflect.get(copy,mark),'hidden' in copy];
    `;
    const result = convert(source);
    assert.doesNotMatch(result, /Object\.assign/);
    assert.deepEqual(run(result), run(source));
});

test('augmenting a factory result preserves the identity captured by the factory', () => {
    const source = `
    function make(){ const item={ current:0, set(){item.current++;} }; return item; }
    let item: ReturnType<typeof make> & { reset: () => void };
    {item=Object.assign(make(),{reset:()=>{item.current=0;}});}
    item.set();
    export const result=[item.current, item.reset(), item.current];
    `;
    const result = convert(source);
    assert.doesNotMatch(result, /Object\.assign/);
    assert.deepEqual(run(result), run(source));
});

test('leave shadowed calls and eager values alone', () => {
    const source = `
    const a={x:0};
    function local(Object:{assign(a:object,b:object):void}){Object.assign(a,{x:1});}
    function next(){return 5;}
    Object.assign(a,{x:next()});
    `;
    assert.equal(convert(source), source);
});
