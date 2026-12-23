import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { deadStatements } = await import('./dead-statements.mjs');

const options = {
    strict: true,
    skipLibCheck: true,
    target: ts.ScriptTarget.ESNext,
    types: [],
    lib: ['lib.esnext.d.ts']
};

function compile(text) {
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (name) => (name.endsWith('fixture.ts') ? text : read(name));
    return ts.createProgram(['fixture.ts'], options, host);
}

function clean(text) {
    const program = compile(text);
    const file = program.getSourceFile('fixture.ts');
    const changes = deadStatements(program, [file]);
    const result = applyEdits(
        text,
        changes.flatMap((group) => group.edits)
    );
    const diagnostics = ts.getPreEmitDiagnostics(compile(result));
    assert.deepEqual(
        diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    const execute = (input) => runInNewContext(ts.transpileModule(input, { compilerOptions: options }).outputText);
    assert.equal(execute(result), execute(text));
    return result;
}

test('independent loops and decoder branches each own their counters', () => {
    const result = clean(`
        function decode(mode: boolean) {
            let unused: number;
            let i: number;
            let count: number;
            let value = 0;
            if (mode) {
                for (i = 4; i; i >>= 1) value++;
                count = 0;
                for (i = 0; i < 4; i++) value += count++;
            } else {
                count = 0;
                for (i = 0; i < 2; i++) value -= count++;
            }
            return value;
        }
        JSON.stringify([decode(true), decode(false)]);
    `);
    assert.doesNotMatch(result, /unused|let (?:i|count): number;/);
    assert.equal(result.match(/for \(let i =/g).length, 3);
    assert.equal(result.match(/let count = 0/g).length, 2);
});

test('do not split captures, loop exit values, branch joins, or assignments that read the old value', () => {
    const text = `
        function shared(test: boolean) {
            let i: number;
            let exit: number;
            let branch: number;
            let old: number | undefined;
            const callbacks = [];
            for (i = 0; i < 3; i++) callbacks.push(() => i);
            for (exit = 0; exit < 3; exit++) {}
            if (test) { branch = 1; } else { branch = 2; }
            old = (old ?? 0) + 1;
            return [callbacks.map(fn => fn()), { exit }, branch, old];
        }
        JSON.stringify(shared(true));
    `;
    assert.equal(clean(text), text);
});

test('preserve widening for literal-valued fields and mutable assertion targets', () => {
    const result = clean(`
        const mode = { flag: 2 } as const;
        function run(value: number) {
            let n: number;
            n = mode.flag;
            (n as number) = value;
            return n;
        }
        run(7);
    `);
    assert.match(result, /let n: number = mode\.flag/);
});

test('remove data field placeholders while preserving accessor and dynamic receiver effects', () => {
    const result = clean(`
        let reads = 0;
        interface Item { field: number; }
        class Item {
            constructor() {
                this.field;
                this.field = 3;
                this.calculated;
            }
            get calculated() { return ++reads; }
            inspect() { this.field; }
        }
        class Dynamic {
            declare field: number;
            constructor() {
                Object.defineProperty(this, 'field', { get: () => ++reads });
                this.field;
            }
        }
        const item = new Item();
        new Dynamic();
        item.inspect.call(new Proxy(item, { get() { return ++reads; } }));
        reads;
    `);
    assert.equal(result.match(/this\.field;/g).length, 2);
    assert.match(result, /this\.calculated;/);
    assert.match(result, /inspect\(\) \{ this\.field; \}/);
});

test('keep reads on receivers returned by a base constructor and reflective getters', () => {
    const source = `
        let reads = 0;
        class Base {
            constructor() {
                return new Proxy(this, { get() { return ++reads; } });
            }
        }
        class Child extends Base {
            declare field: number;
            constructor() { super(); this.field; }
        }
        class Item {
            declare field: number;
            constructor() { this.field; }
        }
        Object.defineProperty(Item.prototype, 'field', { get: () => ++reads });
        new Item();
        new Child();
        reads;
    `;
    assert.equal(clean(source), source);
});

test('validate required arguments first and fold defaults without changing own-key order', () => {
    const result = clean(`
        interface Item {
            id: number;
            left: string[] | null;
            right: string[] | null;
            language: number;
            list: number[];
            cache: Record<number, string>;
            ready: boolean;
        }
        class Item {
            constructor(id?: number, left?: string[] | null, right?: string[] | null, language = 1) {
                (this.id, this.language);
                ((this.left = null), (this.right = null));
                this.language = language;
                this.list = [];
                this.cache = {};
                if (id !== undefined && left !== undefined && right !== undefined) {
                    this.id = id;
                    this.ready;
                    this.left = left;
                    this.right = right;
                } else {
                    throw new Error('missing input');
                }
                this.ready = true;
            }
            static {
                for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
                    Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
                }
            }
        }
        function create(id?: number, left?: string[] | null, right?: string[] | null) {
            try {
                const item = new Item(id, left, right);
                return [Object.keys(item), item];
            } catch (error) {
                return String(error);
            }
        }
        JSON.stringify([create(), create(3), create(3, null), create(3, null, ['use']), create(0, [], null)]);
    `);
    assert.match(result, /constructor\([^)]*\)\s*\{\s*if \(id === undefined \|\| left === undefined \|\| right === undefined\)/);
    assert.match(result, /throw new Error\('missing input'\);\s*\}\s*this\.left = left;\s*this\.right = right;/);
    assert.doesNotMatch(result, /this\.(?:left|right) = null|this\.id, this\.language|this\.ready;|else\s*\{/);
});

test('options getters retain short circuiting and every read on the successful path', () => {
    const result = clean(`
        const trace: string[] = [];
        interface RecordType { code: number; text: string; }
        class RecordType {
            constructor(options: { id?: number; label?: string }) {
                this.code = -1;
                if (options.id !== undefined && options.label !== undefined) {
                    this.code = options.id;
                    this.text = options.label;
                } else {
                    throw new Error('missing option');
                }
            }
        }
        function create(id?: number, label?: string) {
            try {
                return new RecordType({
                    get id() { trace.push('id'); return id; },
                    get label() { trace.push('label'); return label; }
                });
            } catch (error) {
                return String(error);
            }
        }
        JSON.stringify([create(), create(2), create(1, 'item'), trace]);
    `);
    assert.match(result, /if \(options\.id === undefined \|\| options\.label === undefined\)/);
    assert.doesNotMatch(result, /this\.code = -1/);
});

test('keep writes seen by a call before validation and by a successful initializer', () => {
    const result = clean(`
        const trace: (number | null)[] = [];
        interface Item { id: number | null; }
        function inspect(item: Item) { trace.push(item.id); }
        class Item {
            constructor(id?: number) {
                this.id = null;
                inspect(this);
                if (id !== undefined) {
                    inspect(this);
                    this.id = id;
                } else {
                    throw new Error('invalid');
                }
            }
        }
        try { new Item(); } catch {}
        JSON.stringify([new Item(3), trace]);
    `);
    assert.match(result, /this\.id = null;\s*inspect\(this\);\s*if \(id === undefined\)/);
    assert.match(result, /throw new Error\('invalid'\);\s*\}\s*inspect\(this\);\s*this\.id = id;/);
});

test('retain comma-list getters and interleaved calls even on invalid input', () => {
    const result = clean(`
        const trace: number[] = [];
        interface Item { value: number; state: number; }
        class Item {
            get observed() { trace.push(10); return 1; }
            constructor(input?: number) {
                (this.value, this.observed);
                (this.value, trace.push(20));
                this.state = -1;
                if (input !== undefined) {
                    this.state = input;
                } else {
                    throw new Error('missing state');
                }
            }
        }
        try { new Item(); } catch {}
        new Item(5);
        JSON.stringify(trace);
    `);
    assert.match(result, /this\.observed/);
    assert.match(result, /this\.state = -1;/);
    assert.match(result, /this\.state = input;/);
});

test('an installed setter observes both the default and the validated field assignment', () => {
    const result = clean(`
        const trace: number[] = [];
        interface Item { state: number; }
        class Item {
            constructor(input?: number) {
                this.state = -1;
                if (input !== undefined) {
                    this.state = input;
                } else {
                    throw new Error('missing state');
                }
            }
        }
        Object.defineProperty(Item.prototype, 'state', { set(value: number) { trace.push(value); } });
        try { new Item(); } catch {}
        new Item(5);
        JSON.stringify(trace);
    `);
    assert.match(result, /this\.state = -1;\s*if \(input === undefined\)/);
    assert.match(result, /this\.state = input;/);
});

test('keep branch-local declarations scoped when changing an else throw to a guard', () => {
    const result = clean(`
        const value = 42;
        interface Item { local: number; outer: number; }
        class Item {
            constructor(input?: number) {
                if (input !== undefined) {
                    const value = input;
                    this.local = value;
                } else {
                    throw new Error('missing');
                }
                this.outer = value;
            }
        }
        JSON.stringify(new Item(3));
    `);
    assert.match(result, /if \(input === undefined\).*?\}\s*\{\s*const value = input;/s);
});
