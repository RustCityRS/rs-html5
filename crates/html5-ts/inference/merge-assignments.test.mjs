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
    // Like the classic bundler, erase type-only public fields before registration.
    const compilerOptions = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.CommonJS, useDefineForClassFields: false };
    const js = ts.transpileModule(text, { compilerOptions }).outputText;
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

test('static initializers cannot overtake earlier registrations or reorder a batch', () => {
    const source = `
    class Registry { static first: () => number; static second: () => number; }
    Registry.first = () => 1;
    Object.assign(Registry, { second():number {return 2;} });
    class Mixed { static read: () => number; static size: () => number; }
    Object.assign(Mixed, { read(this:typeof Mixed):number {return this.size();}, size():number {return 3;} });
    class Reversed { static last: () => number; static first: () => number; }
    Object.assign(Reversed, { first():number {return 1;}, last():number {return 2;} });
    export const result=[Object.keys(Registry), Object.keys(Mixed), Mixed.read(), Object.keys(Reversed)];
    `;
    const result = convert(source);
    assert.deepEqual(run(result), [['first', 'second'], ['read', 'size'], 3, ['first', 'last']]);
    assert.doesNotMatch(result, /Object\.assign|function\s*\(/);
});

test('prototype writes keep inherited setters, failed writes and method receivers', () => {
    const source = `
    const calls:number[]=[];
    class Base { set count(value:number){calls.push(value);} }
    class Child extends Base { id=7; }
    Object.assign(Child.prototype,{count:3});
    Object.assign(Child.prototype,{read(this:Child){return this.id;}});
    const read=Reflect.get(Child.prototype,'read');
    const child={prototype:{}};
    const prototype=Child.prototype;
    Object.assign(child,{prototype});
    Object.freeze(child);
    let failed=false;
    try { Object.assign(child,{prototype}); } catch (error) { failed=error instanceof TypeError; }
    export const result=[calls, child.prototype===prototype, read.call(new Child()), read.name, 'prototype' in read, failed];
    `;
    const result = convert(source);
    assert.deepEqual(run(result), [[3], true, 7, 'read', false, true]);
    assert.doesNotMatch(result, /Object\.assign|function\s*\(|\.prototype(?:\.\w+)?\s*=(?!=)/);
});

test('extracted methods keep contextual types for the receiver and returned callbacks', () => {
    const source = `
    class Service {
        static count = 3;
        static create: (value: number) => { add: (n: number) => number };
    }
    Object.assign(Service, {
        create(value) {
            const total = this.count + value;
            return { add(n) { return total + n; } };
        }
    } satisfies Partial<typeof Service> & ThisType<typeof Service>);
    export const result = Service.create(4).add(5);
    `;
    const result = convert(source);
    assert.equal(run(result), 12);
    assert.doesNotMatch(result, /Object\.assign|function\s*\(/);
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
