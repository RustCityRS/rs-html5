import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { optionalViews, bufferInputs } = await import('./optional-views.mjs');

function transform(source, pass = optionalViews) {
    const sources = new Map([['file.ts', source]]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const result = applyEdits(
        source,
        pass(program, files).flatMap((g) => g.edits)
    );
    sources.set('file.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return result;
}

const view = (name, source, type = 'ArrayBuffer | undefined') =>
    `new (${name} as (new (source: ${type}) => ${name}<ArrayBuffer>) & typeof ${name})(${source})`;

test('native zero-length views preserve shared buffers, alignment errors and property reads', () => {
    const source = `
        class Batch {
            data: ArrayBuffer | undefined;
            create() {
                const buffer = 5;
                const a = ${view('Float32Array', 'this.data')};
                let b: Uint8Array;
                b = ${view('Uint8Array', 'this.data')};
                return {a,b,buffer};
            }
        }
    `;
    const result = transform(source);
    assert.doesNotMatch(result, / as /);
    assert.match(result, /const buffer2 = this.data/);
    assert.match(result, /const buffer3 = this.data/);
    function make(code) {
        const js = ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
        return Function(js + ';return new Batch();')();
    }
    for (const code of [source, result]) {
        const batch = make(code);
        const data = new ArrayBuffer(8);
        let reads = 0;
        Object.defineProperty(batch, 'data', {
            get() {
                reads++;
                return reads > 2 ? data : undefined;
            }
        });
        const empty = batch.create();
        assert.equal(empty.a.length, 0);
        assert.equal(empty.b.length, 0);
        assert.equal(reads, 2);
        const shared = batch.create();
        assert.equal(shared.a.buffer, data);
        assert.equal(shared.b.buffer, data);
        assert.equal(shared.buffer, 5);
        assert.equal(reads, 4);
        const invalid = make(code);
        invalid.data = new ArrayBuffer(3);
        assert.throws(() => invalid.create(), RangeError);
    }
});

test('a nullable parameter can be read in a larger expression', () => {
    const result = transform(`
        function length(bytes:ArrayBuffer | null){
            return 2 + ${view('Uint32Array', 'bytes', 'ArrayBuffer | null')}.length;
        }
    `);
    assert.match(result, /\(bytes \? new Uint32Array\(bytes\) : new Uint32Array\(\)\).length/);
    assert.doesNotMatch(result, / as /);
});

test('skip shadowed constructors, accessors, effectful arguments and different return types', () => {
    const source = `
        function custom(Uint8Array: Uint8ArrayConstructor, data:ArrayBuffer | undefined) {
            return ${view('Uint8Array', 'data')};
        }
        function get():ArrayBuffer | undefined { return undefined; }
        class Test {
            get bytes():ArrayBuffer | undefined { return get(); }
            method(data:ArrayBuffer | undefined){
                const a = ${view('Uint8Array', 'this.bytes')};
                const b = ${view('Uint8Array', 'get()')};
                return new (Uint16Array as (new (source:ArrayBuffer | undefined)=>unknown)&typeof Uint16Array)(data);
            }
        }
    `;
    assert.equal(transform(source), source);
});

test('use proven buffer arguments for native view constructors, including asserted iterables', () => {
    const source = `
        function read(a: unknown, b: {byteLength:number}, c: number | ArrayLike<number> | ArrayBuffer) {
            const first = new Uint8Array(a as Iterable<number>);
            const second = ${view('Uint16Array', 'b', 'typeof b')};
            const third = ${view('Float32Array', 'c', 'typeof c')};
            return [first.buffer,second.buffer,third.buffer];
        }
        const data=new ArrayBuffer(16);
        read(data,data,data);
    `;
    const result = transform(source, bufferInputs);
    assert.match(result, /read\(a: ArrayBuffer, b: ArrayBuffer, c: ArrayBuffer\)/);
    assert.doesNotMatch(result, / as /);
    const emit = (s) => ts.transpileModule(s, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(emit(source), emit(result));
});

test('mixed, unobserved and asserted-only inputs cannot narrow the accepted source type', () => {
    const body = '(a:unknown) { return new Uint8Array(a as Iterable<number>); }';
    const source = `
        function mixed${body}
        function unused${body}
        function asserted${body}
        function run(a:unknown) {
            mixed(new ArrayBuffer(1));
            mixed(1);
            asserted(a as ArrayBuffer);
        }
    `;
    assert.equal(transform(source, bufferInputs), source);
});
