import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { applyEdits, ts } = await import('./compiler.mjs');
const { assignedValues } = await import('./assigned-values.mjs');

function inspect(text) {
    const options = { strict: true, target: ts.ScriptTarget.ESNext, skipLibCheck: true, types: [], lib: ['lib.esnext.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (file) => (file === 'fixture.ts' ? text : read(file));
    const program = ts.createProgram(['fixture.ts'], options, host);
    assert.deepEqual(
        ts.getPreEmitDiagnostics(program).map((d) => d.messageText),
        []
    );
    return assignedValues(program, [program.getSourceFile('fixture.ts')]).flatMap((g) => g.edits);
}

function recover(text) {
    const output = applyEdits(text, inspect(text));
    assert.deepEqual(inspect(output), []);
    const erase = (source) => ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(erase(text), erase(output));
    return output;
}

test('a reused buffer narrows to the result of its factory, even when the call reads the old buffer', () => {
    const output = recover(`
        class Reader { constructor(public data: ArrayBuffer) {} read() { return 1; } }
        function wrap(data: ArrayBuffer) { return new Reader(data); }
        function decode() {
            let value = new Uint8Array(8);
            (value as Uint8Array<ArrayBuffer> | Reader) = wrap(value.buffer);
            return (value as typeof value & { read: () => number }).read();
        }
    `);
    assert.match(output, /let value: Uint8Array<ArrayBuffer> \| Reader = new Uint8Array/);
    assert.match(output, /value = wrap\(value.buffer\)/);
    assert.deepEqual(inspect(output.replace(/\(value as .*?\)\.read/, 'value.read')), []);
});

test('group writes by binding and keep only observed alternatives before missing values', () => {
    const output = recover(`
        class A { a = 1; } class B { b = 2; }
        function choose(flag: boolean) {
            let result: number | undefined = undefined;
            if (flag) (result as number | A | string | undefined) = new A();
            else (result as number | B | undefined) = new B();
            return result;
        }
    `);
    assert.match(output, /let result: number \| A \| B \| undefined/);
    assert.doesNotMatch(output, / as /);
});

test('leave shadowed types, comments, fields and opaque sources alone', () => {
    const text = `
        class A { a = 1; }
        function read(input: unknown, holder: { item: number }) {
            let value = 0;
            { class A { b = 2; } (value as number | A) = new A(); }
            (value as number | unknown) = input;
            (value as number | A /* keep */) = new A();
            (holder.item as number | A) = new A();
        }
    `;
    assert.deepEqual(inspect(text), []);
});
