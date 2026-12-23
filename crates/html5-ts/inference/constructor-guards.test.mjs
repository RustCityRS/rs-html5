import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { constructorGuards } = await import('./constructor-guards.mjs');

function transform(input) {
    const options = { strict: true, target: ts.ScriptTarget.ES2022, noLib: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = () => input;
    const program = ts.createProgram(['test.ts'], options, host);
    const changes = constructorGuards(program, program.getSourceFiles());
    return changes.length ? applyEdits(input, changes[0].edits) : input;
}

function execute(text, ...args) {
    const { outputText } = ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ES2022 } });
    return runInNewContext(outputText + '\nnew Subject(...args)', { args });
}

test('literal cache allocations and local bookkeeping follow the argument check', () => {
    const input = `
class List {
    head: { next?: object };
    constructor() { this.head = {}; this.head.next = this.head; }
}
const makeList = () => new List();
class Cache {
    size: number;
    recents: List;
    callback?: () => void;
    constructor(options: {size?: number, callback?: () => void}) {
        this.recents = makeList();
        if (options.size === undefined) { throw new Error('size'); }
        this.size = options.size;
        if (options.callback !== undefined && options.callback !== null) { this.callback = options.callback; }
    }
}
class Subject {
    #cache: Cache;
    count: number;
    constructor(arg0: {value?: number, provider: object | null}) {
        let var4 = null;
        this.#cache = new Cache({ size: 64, callback() { throw new Error('not invoked'); } });
        if (arg0.value !== undefined && arg0.provider !== null) {
            this.count = arg0.value;
        } else {
            throw new Error('options');
        }
    }
}`;
    const output = transform(input);
    assert.match(output, /provider: object \| null\}\) \{\s*if \(arg0.value === undefined \|\| arg0.provider === null\)/);
    assert.ok(output.indexOf("throw new Error('options')") < output.indexOf('let var4'));
    assert.equal(execute(output, { value: 0, provider: {} }).count, 0);
    assert.throws(() => execute(output, { value: 0, provider: null }), /options/);
    assert.equal(transform(output), output);
});

test('an existing validation guard precedes defaults without moving or deduplicating successful writes', () => {
    const output = transform(`class Subject {
        value: number | null;
        constructor(arg0?: number | null) {
            this.value = null;
            if (arg0 === undefined) { throw new Error('missing'); }
            this.value = arg0;
        }
    }`);
    assert.match(output, /constructor\(.*\) \{\s*if \(arg0 === undefined\)/);
    assert.equal(execute(output, null).value, null);
    assert.throws(() => execute(output), /missing/);
});

test('overloaded constructors keep the first matching alternative, getter order, and lexical scopes', () => {
    const input = `class Subject {
        value: number;
        constructor(arg0: {a?: number,b?: number,c?: number}) {
            if (arg0.a !== undefined && arg0.b !== undefined) {
                const result = arg0.b;
                this.value = result;
            } else if (arg0.c !== undefined) {
                const result = arg0.c;
                this.value = result;
            } else {
                throw new Error('missing');
            }
        }
    }`;
    const output = transform(input);
    assert.match(output, /if \(arg0.a === undefined \|\| arg0.b === undefined\)/);
    for (const opts of [{ a: 0, b: 1, c: 2 }, { c: 3 }, { a: 4 }, {}]) {
        const observe = (text) => {
            const reads = [];
            const arg = new Proxy(opts, {
                get(obj, k) {
                    reads.push(k);
                    return obj[k];
                }
            });
            try {
                return [execute(text, arg).value, reads];
            } catch (e) {
                return [e.message, reads];
            }
        };
        assert.deepEqual(observe(output), observe(input));
    }
});

test('side effects and potentially failing allocations remain before validation', () => {
    for (const prefix of [
        'packet.g1();',
        'this.x = counter++;',
        'this.y = 1;',
        'new Cache({});',
        'this.z = new Cache({});',
        'this.z = new Effect();'
    ]) {
        const input = `let counter = 0;
        class Cache { constructor(arg: {size?: number}) { if (arg.size === undefined) {throw new Error('size');} } }
        class Effect { constructor() { counter++; } }
        class Subject {
            x: number;
            z: object;
            set y(arg: number) {counter++;}
            constructor(arg0?: number) {
                ${prefix}
                if (arg0 === undefined) { throw new Error('missing'); }
            }
        }`;
        assert.equal(transform(input), input);
    }
    const derived = `class Subject extends Base { constructor(arg0?: number) { super(); if (arg0 === undefined) throw new Error('invalid'); } }`;
    assert.equal(transform(derived), derived);
    const escaped = `class Subject {
        exposed = register(this);
        x: number;
        constructor(arg0?: number) { this.x = 0; if (arg0 === undefined) throw new Error('missing'); }
    }`;
    assert.equal(transform(escaped), escaped);
});
