import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { fallbackReturns } = await import('./fallbacks.mjs');
const options = { strict: true, target: ts.ScriptTarget.ESNext, skipLibCheck: true, types: [], lib: ['lib.esnext.d.ts'] };

function check(input) {
    function compile(text) {
        const host = ts.createCompilerHost(options, true);
        const read = host.readFile;
        host.readFile = (name) => (name.endsWith('fixture.ts') ? text : read(name));
        const program = ts.createProgram(['fixture.ts'], options, host);
        assert.deepEqual(
            ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
            []
        );
        return program;
    }
    const before = compile(input);
    const edits = fallbackReturns(before, [before.getSourceFile('fixture.ts')]).flatMap((group) => group.edits);
    const result = applyEdits(input, edits);
    compile(result);
    const execute = (text) => runInNewContext(ts.transpileModule(text, { compilerOptions: options }).outputText);
    assert.equal(execute(result), execute(input));
    return result;
}

test('local and combined guards on sparse tables keep false, empty strings and zero', () => {
    const result = check(`
        type Table = Record<number, string | number | boolean>;
        function read(entries: Table | null, key: number, other: number) {
            if (entries === null) return other;
            const entry = entries[key];
            if (entry === undefined) return other;
            return entry;
        }
        class Settings {
            data: Table | undefined;
            constructor(data?: Table) { this.data = data; }
            option(id: number, fallback: number) {
                if (this.data === undefined || this.data[id] === undefined) return fallback;
                else return this.data[id];
            }
        }
        const table = { 0: false, 1: '', 2: 0 };
        const options = new Settings(table);
        JSON.stringify([read(null, 0, 7), new Settings().option(1, 3),
            ...[0,1,2,3].map(i => [read(table, i, 9), options.option(i, 9)])]);
    `);
    assert.match(result, /return entries\?\.\[key\] \?\? other;/);
    assert.match(result, /return this\.data\?\.\[id\] \?\? fallback;/);
});

test('preserve distinct missing values, getter effects, nullable entries and different fallbacks', () => {
    const result = check(`
        type Table = Record<number, number | null>;
        function table(items: Table | null, key: number, other: number) {
            if (items === null) return other;
            const found = items[key];
            if (found === undefined) return other;
            return found;
        }
        function choose(value: number | null | undefined) { return value === undefined ? 71 : value; }
        class Counter {
            calls = 0;
            get value(): number | undefined { return ++this.calls; }
            read() { if (this.value === undefined) return 0; return this.value; }
        }
        function distinct(items: number[] | null, key: number, a: number, b: number) {
            if (items === null) return a;
            const found = items[key];
            if (found === undefined) return b;
            return found;
        }
        JSON.stringify([table({ 4: null }, 4, 7), choose(null), new Counter().read(),
            distinct([], 1, 4, 7), distinct(null, 1, 4, 7)]);
    `);
    assert.doesNotMatch(result, /items\?\.|this\.value \?\?|value \?\? 71/);
    assert.match(result, /if \(found === undefined\) return other/);
});

test('short-circuit defaults lazily and only guard the original receiver', () => {
    const result = check(`
        let calls = 0;
        function number(value?: number) { return value !== undefined ? value : ++calls; }
        function label(value: string | null) { if (value === null) return 'missing'; else return value; }
        function access(rows?: { id: number }[]) {
            if (rows === undefined) return undefined;
            return rows[0].id;
        }
        let threw = false;
        try { access([]); } catch { threw = true; }
        JSON.stringify([number(0), number(), calls, label(''), label(null), access(), access([{ id: 5 }]), threw]);
    `);
    assert.match(result, /value \?\? \(\+\+calls\)/);
    assert.match(result, /value \?\? \('missing'\)/);
    assert.match(result, /return rows\?\.\[0\]\.id;/);
});
