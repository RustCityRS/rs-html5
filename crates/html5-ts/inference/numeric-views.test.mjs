import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { numericViews } = await import('./numeric-views.mjs');

function transform(source) {
    const sources = new Map([['file.ts', source]]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const result = applyEdits(
        source,
        numericViews(program, files).flatMap((g) => g.edits)
    );
    sources.set('file.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    const emit = (s) => ts.transpileModule(s, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(emit(result), emit(source));
    return result;
}
test('recover actual numeric inputs through asserted calls and preserve each output view', () => {
    const result = transform(`
        type Values = number[] | Float32Array;
        const copy=(src: Values,dest: Values)=>{dest[0]=src[0];return dest;};
        class Move {
            static readonly buffer: unknown =new Float32Array(3);
            readonly run:(pos:unknown)=>void;
            constructor(){
                this.run=(pos:unknown)=>{copy(pos as number[] | Float32Array,new Float32Array(3));};
            }
        }
        function set(input:unknown, output:unknown){
            (copy as ((src:Values,dest:unknown)=>Values)&typeof copy)(input as Values,output);
        }
        set(new Float64Array(3),new Float64Array(3));
        const narrow:Values=copy([1],new Float32Array(1));
    `);
    assert.match(result, /buffer: Float32Array/);
    assert.match(result, /run:\(pos:Float32Array \| number\[\]\)/);
    assert.match(result, /set\(input:Float64Array, output:Float64Array\)/);
    assert.match(result, /<T extends Values \| Float64Array>/);
    assert.doesNotMatch(result, /input as|pos as/);
});
test('propagate actual typed inputs to fallback destinations only when linked', () => {
    const result = transform(`
        type V = number[] | Float32Array;
        function assign(a:V,b?:V){if(!b)b=a;b[0]=a[0];return b;}
        function unrelated(a:V){return a;}
        (assign as ((a:Float64Array)=>Float64Array)&typeof assign)(new Float64Array(1));
    `);
    assert.match(result, /assign\(a:V \| Float64Array,b\?:V \| Float64Array\)/);
    assert.match(result, /unrelated\(a:V\)/);
});
test('exclude nonnumeric and incompatible input evidence', () => {
    const source = `
        function consume(a:Float32Array|number[]){return a[0];}
        function fn(a:unknown){return consume(a as number[]);}
        fn("not an array");
        class Other { static readonly data: unknown =new BigInt64Array(3); }
    `;
    assert.equal(transform(source), source);
});
test('keep the installed function type in step with its implementation', () => {
    const result = transform(`
    const obj={ } as {read:(x:unknown)=>void};
    function read(x: Float32Array | number[]){return x[0];}
    const forwarding=(x:unknown)=>{read(x as number[]);};
    obj.read=forwarding;
  `);
    assert.match(result, /read:\(x:Float32Array \| number\[\]\)/);
    assert.match(result, /forwarding=\(x:Float32Array \| number\[\]\)=>\{read\(x\);/);
});
test('a nullable argument is not a proven array', () => {
    const source = `
        function consume(a:Float32Array|number[]){return a[0];}
        function fn(a:unknown){return consume(a as number[]);}
        function invoke(data:Float32Array | undefined){return fn(data);}
        function store(data:Float32Array | undefined){const saved:unknown=data;return saved;}
        function assertOnly(data:unknown){const saved:unknown=data as Float32Array;return saved;}
    `;
    assert.equal(transform(source), source);
});
