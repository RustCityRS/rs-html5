import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { implementationTypes } = await import('./implementation-types.mjs');

function transform(text) {
    const options = { strict: true, target: ts.ScriptTarget.ESNext, types: [], lib: ['lib.es5.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (path) => (path === 'input.ts' ? text : read(path));
    const build = () => ts.createProgram(['input.ts'], options, host);
    const edits = (p) => implementationTypes(p, [p.getSourceFile('input.ts')]);
    const before = ts.transpileModule(text, { compilerOptions: options }).outputText;
    text = applyEdits(text, edits(build())[0]?.edits ?? []);
    const updated = build();
    assert.deepEqual(
        ts.getPreEmitDiagnostics(updated).map((d) => d.messageText),
        []
    );
    assert.deepEqual(edits(updated), []);
    assert.equal(ts.transpileModule(text, { compilerOptions: options }).outputText, before);
    return text;
}

test('export the implementation type under the existing callable name', () => {
    const code = transform(`
        export interface RecordValue { value: number; get(): number; }
        class RecordValueImpl {
            value: number;
            constructor(n: number) { this.value = n; }
            get(this: RecordValue): number { return this.value; }
        }
        export const RecordValue = (n: number): RecordValue => new RecordValueImpl(n);
        const item: RecordValue = RecordValue(4);
    `);
    assert.match(code, /export type RecordValue = RecordValueImpl;/);
    assert.match(code, /export const RecordValue =/);
});

test('refer directly to a local implementation only inside its lexical scope', () => {
    const code = transform(`
        interface Entry { value: number; }
        interface Other { value: number; }
        function read() {
            const entries: Entry[] = [];
            class EntryImpl { value = 1; }
            class OtherImpl { value = 2; }
            entries.push(new EntryImpl());
            return entries;
        }
        const outside: Other = { value: 4 };
    `);
    assert.match(code, /entries: EntryImpl\[\]/);
    assert.doesNotMatch(code, /interface Entry/);
    assert.match(code, /interface Other/);
});

test('preserve the original callable signature when the implementation accepts a more specific parameter', () => {
    const code = transform(`
        export interface Payload { encode(value: unknown): number; }
        class PayloadImpl {
            encode(this: Payload, value: number): number { return Number(value); }
        }
        export const Payload = (): Payload => new PayloadImpl();
        function write(value: unknown) { return Payload().encode(value); }
    `);
    assert.match(code, /encode\(value: unknown\): number;\s*encode\(this: Payload, value: number\)/);
});

test('decline a different public shape or a class still relying on its bridge', () => {
    const code = transform(`
        interface Item { value: number; }
        class ItemImpl { value = 1; extra = 2; }
        interface Reader { read(): number; }
        interface ReaderImpl extends Reader {}
        class ReaderImpl {}
    `);
    assert.match(code, /interface Item/);
    assert.match(code, /interface Reader /);
});
