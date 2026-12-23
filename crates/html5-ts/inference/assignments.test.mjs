import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { assignmentInputs, arrayStores } = await import('./assignments.mjs');

function compile(text) {
    const options = { strict: true, skipLibCheck: true, target: ts.ScriptTarget.ESNext, types: [], lib: ['lib.esnext.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (name) => (name.endsWith('fixture.ts') ? text : read(name));
    return ts.createProgram(['fixture.ts'], options, host);
}

function recover(text) {
    let program = compile(text);
    for (const step of [arrayStores, assignmentInputs]) {
        const groups = step(program, [program.getSourceFile('fixture.ts')]);
        if (!groups.length) continue;
        text = applyEdits(
            text,
            groups.flatMap((g) => g.edits)
        );
        program = compile(text);
    }
    const diagnostics = ts.getPreEmitDiagnostics(program);
    assert.deepEqual(
        diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    return text;
}

test('default slots, decoder writes, getters and setters agree on nullable array elements', () => {
    const result = recover(`
        class Options {
            names: unknown[] | null;
            constructor(defaults: unknown) { this.names = defaults as unknown[] | null; }
            read(reader: { text(): string }) { this.names![0] = reader.text(); }
            get(active: boolean): unknown[] | null {
                if (!active) return null;
                return this.names;
            }
            set(names: unknown) { this.names = names as unknown[] | null; }
        }
        let defaults: unknown[];
        defaults = [null, 'read'];
        new (Options as (new (input: unknown[]) => Options) & typeof Options)(defaults.slice(0));
    `);
    assert.match(result, /names: \(string \| null\)\[\] \| null/);
    assert.match(result, /get\(active: boolean\): \(string \| null\)\[\] \| null/);
    assert.match(result, /set\(names: \(string \| null\)\[\] \| null\)/);
});

test('mixed writes prevent scalar array specialization', () => {
    const input = `
        class Mixed {
            entries: unknown[] = [];
            read() { this.entries[1] = 10; this.entries[2] = 'a'; }
        }
    `;
    assert.equal(recover(input), input);
});

test('typed fields constrain their own setters and both constructor signatures', () => {
    const result = recover(`
        export interface Item { ops: null | string[]; }
        export class Item {
            constructor(input: unknown);
            constructor(input?: unknown) {
                if (input !== undefined) this.ops = input as string[] | null;
            }
            setOps(input: unknown) { this.ops = input as string[] | null; }
        }
        new Item(['read']).setOps(null);
    `);
    assert.match(result, /constructor\(input: string\[\] \| null\)/);
    assert.match(result, /constructor\(input\?: string\[\] \| null\)/);
    assert.match(result, /setOps\(input: string\[\] \| null\)/);
});

test('public receiver APIs, object methods and assigned callbacks follow their own storage', () => {
    const result = recover(`
        interface Reader { state: string; set(input: unknown): void; }
        class ReaderImpl {
            set(this: Reader, input: unknown) { this['state'] = input as string; }
        }
        interface Writer { set: (input: unknown) => void; }
        let count: number;
        const writer: Writer = { set(input: unknown) { count = input as number; } };
        interface Flags { set: (input: unknown) => void; }
        const flags = {} as Flags;
        let enabled: boolean;
        const change = (input: unknown) => { enabled = input as boolean; };
        flags.set = change;
        writer.set(42);
        flags.set(false);
    `);
    for (const type of ['string', 'number', 'boolean']) assert.equal(result.split('input: ' + type).length, 3);
});

test('conflicting callers and stores, reassignment and invented receiver fields do not narrow unknown inputs', () => {
    const source = `
        class State {
            a = 0;
            b: string = '';
            c: number = 0;
            late(x: unknown) { x = 'replacement'; this.b = x as string; }
            conflict(x: unknown) { this.b = x as string; this.c = x as number; }
            open(x: unknown) { this.b = x as string; }
            opaque(x: unknown, other: unknown) { (other as { b: string }).b = x as string; }
            shadow(x: unknown) { function inner(x: string) { return x; } this.b = inner('text'); }
        }
        new State().open(10);
        const fn = (x: unknown) => { new State().c = x as number; };
        fn.call(null, 'text');
    `;
    assert.equal(recover(source), source);
});
