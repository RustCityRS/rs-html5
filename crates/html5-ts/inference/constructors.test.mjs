import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';

const { ts } = await import('./compiler.mjs');
const { convertConstructors } = await import('./constructors.mjs');

const options = {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
    strict: true,
    noImplicitOverride: true,
    skipLibCheck: true,
    types: [],
    lib: ['lib.esnext.d.ts']
};

function evaluate(source) {
    const exports = {};
    const js = ts.transpileModule(source, { compilerOptions: options }).outputText;
    runInNewContext(js, { exports });
    return exports;
}

function check(source) {
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (file) => (file.endsWith('fixture.ts') ? source : read(file));
    const diagnostics = ts.getPreEmitDiagnostics(ts.createProgram(['fixture.ts'], options, host));
    assert.deepEqual(
        diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
}

const counter = `
export interface Counter {
    value: number;
    read(): number;
    reset(next: number): void;
}
interface CounterConstructor {
    new(value: number): Counter;
    (this: Counter, value: number): void;
    prototype: Pick<Counter, 'read' | 'reset'>;
}
export const Counter = function() {
    const a = function(this: Counter, value: number) { this.value = value; } as CounterConstructor;
    a.prototype.read = function(this: Counter) { return this.value; };
    a.prototype.reset = function(this: Counter, next: number) { this.value = next; };
    return a;
}();`;

test('a second base contributes inherited defaults before class methods without replacing existing values', () => {
    const input = counter.replace(
        'a.prototype.read =',
        `const Defaults = { prototype: Object.assign(Object.create({ inherited: 7 }), { own: 8, read: () => -1, toString: () => 'bad' }) };
        for (var k in Defaults.prototype) {
            if ((a.prototype as Record<string, unknown>)[k] === undefined) {
                (a.prototype as Record<string, unknown>)[k] = (Defaults.prototype as Record<string, unknown>)[k];
            }
        }
        a.prototype.read =`
    );
    const files = new Map([['Counter.ts', input]]);
    convertConstructors(files);
    const modern = files.get('Counter.ts');
    assert.match(modern, /static \{\s*const target = CounterInitializer.prototype/);
    check(modern);
    for (const source of [input, modern]) {
        const { Counter } = evaluate(source);
        const value = new Counter(42);
        assert.deepEqual(Object.keys(Counter.prototype), ['own', 'read', 'inherited', 'reset']);
        assert.deepEqual([value.toString(), value.own, value.inherited, value.read()], ['[object Object]', 8, 7, 42]);
    }
});

test('a pooled factory retains its closure, detached reset, aliases and object identity', () => {
    const input = counter.replace(
        'return a;',
        `
        const reset = a.prototype.reset;
        const pool: Counter[] = [];
        const create = function(n: number) {
            const reused = pool.pop();
            if (!reused) return new a(n);
            reset.call(reused, n);
            return reused;
        };
        const recycle = function(x: Counter) { pool.push(x); };
        return { create, recycle };
    `
    );
    const sources = new Map([['Counter.ts', input]]);
    convertConstructors(sources);
    const modern = sources.get('Counter.ts');
    assert.match(modern, /class CounterImpl/);
    assert.match(modern, /new CounterImpl\(n\)/);
    assert.doesNotMatch(modern, /\.prototype\.\w+ = function/);
    check(modern);
    for (const text of [input, modern]) {
        const { Counter } = evaluate(text);
        const value = Counter.create(4);
        assert.equal(value.read(), 4);
        Counter.recycle(value);
        assert.equal(Counter.create(12), value);
        assert.equal(value.read(), 12);
        assert.deepEqual(Object.keys(Object.getPrototypeOf(value)), ['read', 'reset']);
    }
});

const runtime = `
globalThis.wire = function(parent, child) {
    const temp = function() {};
    temp.prototype = parent.prototype;
    child.prototype = new temp();
    child.prototype.alias = child;
};
globalThis.init = function(self, base) {
    base.apply(self, Array.prototype.slice.call(arguments, 2));
};`;

const child = `
export interface Offset extends Counter { read(): number; }
interface OffsetConstructor {
    new(value: number): Offset;
    (this: Offset, value: number): void;
    prototype: Pick<Offset, 'read'>;
}
interface RuntimeHelpers {
    wire(parent: {prototype: object}, child: {prototype: object}): void;
    init(self: Offset, base: typeof Counter, n: number): void;
}
export const Offset = (function() {
    const b = function(this: Offset, n: number) {
        (globalThis as typeof globalThis & RuntimeHelpers).init(this, Counter, n);
    } as OffsetConstructor;
    (globalThis as typeof globalThis & RuntimeHelpers).wire(Counter,b);
    b.prototype.read = function(this: Offset) { return this.value + 2; };
    return function (n: number) { return new b(n); };
})();`;

for (const late of [false, true]) {
    test(
        late ? 'late base initialization preserves its order and receiver' : 'recover extends and super with original constructor aliases',
        () => {
            const derived = late
                ? child
                      .replace('.init(this, Counter, n);', '.init(this, Counter, this.value + n);')
                      .replace('        (globalThis', '        this.value = 7;\n        (globalThis')
                : child;
            const files = new Map([
                ['runtime.ts', runtime],
                ['Counter.ts', counter],
                ['Offset.ts', derived]
            ]);
            convertConstructors(files);
            const modern = files.get('Offset.ts');
            if (late) {
                assert.match(modern, /Object\.setPrototypeOf/);
                assert.doesNotMatch(modern, /super\(/);
            } else {
                assert.match(modern, /class OffsetImpl extends Counter/);
                assert.match(modern, /super\(n\)/);
                assert.match(modern, /override read/);
            }
            check(files.get('Counter.ts') + modern);
            for (const text of [runtime + counter + derived, [...files.values()].join('\n')]) {
                const { Counter, Offset } = evaluate(text);
                const value = Offset(4);
                assert.ok(value instanceof Counter);
                assert.equal(value.read(), late ? 13 : 6);
                const proto = Object.getPrototypeOf(value);
                assert.equal(proto.alias.prototype, proto);
                assert.equal(proto.constructor, Counter);
                assert.deepEqual(Object.keys(proto), ['alias', 'read']);
                const descriptor = Object.getOwnPropertyDescriptor(proto, 'read');
                assert.ok(descriptor.configurable && descriptor.enumerable && descriptor.writable);
            }
        }
    );
}

test('use the last installation of a method and retain the first insertion order', () => {
    const source = counter.replace('return a;', '{ a.prototype.read = function(this: Counter) { return this.value * 2; }; } return a;');
    const files = new Map([['Counter.ts', source]]);
    convertConstructors(files);
    const result = files.get('Counter.ts');
    check(result);
    const { Counter } = evaluate(result);
    assert.equal(new Counter(3).read(), 6);
    assert.deepEqual(Object.keys(Counter.prototype), ['read', 'reset']);
});

test('skip shadowed bindings, early reads and constructors observed before installation', () => {
    for (const line of ['inspect(a.prototype);', 'a.call(receiver, 1);', 'const inner = function(a: string) { return a; };']) {
        const source = counter.replace('a.prototype.read =', line + ' a.prototype.read =');
        const files = new Map([['Counter.ts', source]]);
        convertConstructors(files);
        assert.equal(files.get('Counter.ts'), source);
    }
});

test('methods following prototype constants stay after them in enumeration order', () => {
    const source = counter
        .replace('value: number;', 'label: number; value: number;')
        .replace('a.prototype.reset =', 'const tag = 7; a.prototype.label = tag; a.prototype.reset =');
    const files = new Map([['Icon.ts', source]]);
    convertConstructors(files);
    const modern = files.get('Icon.ts');
    check(modern);
    assert.doesNotMatch(modern, /\.prototype\.\w+\s*=\s*function/);
    const { Counter } = evaluate(modern);
    const value = new Counter(1);
    value.reset(6);
    assert.equal(value.read(), 6);
    assert.equal(value.label, 7);
    assert.deepEqual(Object.keys(Counter.prototype), ['read', 'label', 'reset']);
});

test('browser extensions retain the native slice and install enumerable methods only when needed', () => {
    const source = `
        (String.prototype as String & {prefix: (this: string,value:string)=>boolean}).prefix = function (b) {
            return this.indexOf(b)===0;
        };
        if (!ArrayBuffer.prototype.slice) {
            ArrayBuffer.prototype.slice = function (d,c) {
                if (d === undefined) d=0;
                if (c === undefined) c=this.byteLength;
                return new ArrayBuffer(c-d);
            };
        }
    `;
    const files = new Map([['BrowserRuntime.ts', source]]);
    convertConstructors(files);
    const modern = files.get('BrowserRuntime.ts');
    check(modern);
    assert.doesNotMatch(modern, /\.slice\s*=\s*function|\.prefix\s*=\s*function/);
    for (const remove of [false, true]) {
        const result = evaluate(`
            const native = ArrayBuffer.prototype.slice;
            if (${remove}) Reflect.deleteProperty(ArrayBuffer.prototype,'slice');
            ${modern}
            export const kept = native === ArrayBuffer.prototype.slice;
            export const enumerable = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype,'slice').enumerable;
            export const size = new ArrayBuffer(6).slice(2).byteLength;
            export const prefix = 'hello'.prefix('he');
        `);
        assert.deepEqual(result, { kept: !remove, enumerable: remove, size: 4, prefix: true });
    }
});

test('stream classes preserve revision-specific names, table captures, header checks and key order', () => {
    const source = `
    interface ZlibDecodeState { count:number; read():number; }
    interface ZlibFlateState extends ZlibDecodeState { bytes:ArrayLike<number>; pos:number; bits:number; code:number; }
    interface ZlibApi { _d:()=>void; _f:(data:number[])=>unknown; }
    export const Zlib = function() {
        const a={} as ZlibApi;
        a._d = function() {
            function q(this:ZlibDecodeState) { this.count=0; }
            q.prototype={ next:function n(this:ZlibDecodeState){ this.count++; return this.read(); } };
            return q;
        }();
        a._f = function() {
            const table=[13,20];
            function b(this:ZlibFlateState, input:ArrayLike<number>){
                if (input[0]!==4) throw new Error('invalid header');
                this.bytes=input; this.pos=1; this.bits=0; this.code=0;
                return a._d.call(this);
            }
            b.prototype=Object.create(a._d.prototype);
            b.prototype.read = function(this:ZlibFlateState) { return table[this.bytes[this.pos++]]; };
            return b;
        }();
        return a;
    }();`;
    const files = new Map([['Zlib.ts', source]]);
    convertConstructors(files);
    const modern = files.get('Zlib.ts');
    check(modern);
    assert.match(modern, /class ZlibFlateStream extends ZlibDecodeStream/);
    assert.doesNotMatch(modern, /function\b/);
    for (const code of [source, modern]) {
        const { Zlib } = evaluate(code);
        const stream = new Zlib._f([4, 1, 0]);
        assert.ok(stream instanceof Zlib._d);
        assert.deepEqual(Object.keys(stream), ['bytes', 'pos', 'bits', 'code', 'count']);
        assert.deepEqual(Object.keys(Zlib._f.prototype), ['read']);
        assert.deepEqual(Object.keys(Zlib._d.prototype), ['next']);
        assert.deepEqual([stream.next(), stream.next(), stream.count], [20, 13, 2]);
        assert.throws(() => new Zlib._f([3]), /invalid header/);
    }
});
