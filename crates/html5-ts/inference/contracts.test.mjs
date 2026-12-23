import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { inferContracts } = await import('./contracts.mjs');

function compile(text) {
    const options = { strict: true, skipLibCheck: true, target: ts.ScriptTarget.ESNext, types: [], lib: ['lib.esnext.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (name) => (name.endsWith('fixture.ts') ? text : read(name));
    return ts.createProgram(['fixture.ts'], options, host);
}

function recover(text) {
    const program = compile(text);
    const file = program.getSourceFile('fixture.ts');
    const groups = inferContracts(program, [file]);
    const result = applyEdits(
        text,
        groups.flatMap((group) => group.edits)
    );
    const diagnostics = ts.getPreEmitDiagnostics(compile(result));
    assert.deepEqual(
        diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    return result;
}

test('a guarded trailing flag and a string return are recovered for both the public signature and implementation', () => {
    const result = recover(`
        interface Codec { unpack: (data: number[]) => unknown; }
        const encoder = {} as Codec;
        encoder.unpack = (data: number[]) => String.fromCharCode(...data);
        export interface Reader {
            word(): number;
            text(flag: unknown): unknown;
        }
        interface ReaderImpl extends Reader {}
        class ReaderImpl {
            word() { return 5; }
            text(this: Reader, flag: boolean): unknown {
                if (flag) this.word();
                return (encoder.unpack as ((bytes: Uint8Array) => ReturnType<typeof encoder.unpack>) & typeof encoder.unpack)(new Uint8Array(4));
            }
        }
        interface Input { word: () => number; text: () => unknown; }
        export function read(input: Input) { input.word(); return input.text(); }
    `);
    assert.match(result, /text\(flag\?: boolean\): string/);
    assert.match(result, /text\(this: Reader, flag\?: boolean\): string/);
});

test('only omit guarded flags on uniquely identified receivers', () => {
    const source = `
        export class First {
            read() {}
            seek() {}
        }
        export class Second {
            read(flag: boolean) { if (flag) this.seek(); }
            seek() {}
        }
        export class RequiresData {
            read(data: { value: string }) { return data.value; }
            jump() {}
        }
        function consume(item: { read(): void; seek(): void }) { item.read(); }
        function other(item: { read(): string; jump(): void }) { return item.read(); }
    `;
    assert.equal(recover(source), source);
});

test('mixed returns, nested callbacks, unsupported casts and fallthrough cannot prove a result', () => {
    const source = `
        export class Service {
            first(n: boolean): unknown { if (n) return 5; return 'mixed'; }
            second(n: boolean): unknown { if (n) return 5; }
            third(value: unknown): unknown { return value as string; }
            fourth(value: unknown): unknown { const nested = () => { return 2; }; return value; }
        }
    `;
    assert.equal(recover(source), source);
});

test('a numeric size reader selects the native typed array length overload, leaving unrelated iterables alone', () => {
    const result = recover(`
        export class Sizes {
            next(): unknown { return 4; }
        }
        export function allocate(s: Sizes, raw: unknown) {
            return [new Uint16Array(s.next() as Iterable<number>), new Uint16Array(raw as Iterable<number>)];
        }
    `);
    assert.match(result, /next\(\): number/);
    assert.match(result, /new Uint16Array\(s\.next\(\)\)/);
    assert.match(result, /new Uint16Array\(raw as Iterable<number>\)/);
});
