import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { redundantAssertions } = await import('./assertions.mjs');

function compile(text) {
    const options = { strict: true, target: ts.ScriptTarget.ESNext, skipLibCheck: true, types: [], lib: ['lib.esnext.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (file) => (file === 'fixture.ts' ? text : read(file));
    const program = ts.createProgram(['fixture.ts'], options, host);
    assert.deepEqual(
        ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    return program;
}

function simplify(source) {
    const program = compile(source);
    const changes = redundantAssertions(program, [program.getSourceFile('fixture.ts')]);
    const result = applyEdits(
        source,
        changes.flatMap((g) => g.edits)
    );
    compile(result);
    return result;
}

test('fields, indexed reads, direct calls and nested assertions use independently inferred types', () => {
    const result = simplify(`
        declare function get(): number;
        declare function find(id: number): number;
        class Item {
            id = 1;
            ops: string[] | null = null;
            setOps(value: string[] | null) { this.ops = value as string[] | null; }
            lookup(keys: number[]) {
                return find(this.id as number) + (keys[0] as number) + (get() as number) + (this.id! as number);
            }
        }
    `);
    assert.match(result, /find\(this.id\)/);
    assert.doesNotMatch(result, /\bas\b|!/);
});

test('a receiver already exposes the same property and a typed destination already permits the assigned array', () => {
    const result = simplify(`
        declare const ids: { value: number };
        declare function send(data: number | undefined): void;
        function load(values: string[], item: { ops: string[] | null }) {
            const id = (ids as typeof ids & { value: unknown }).value;
            item.ops = values.slice() as string[] | null;
            send(id as number | undefined);
            return id;
        }
    `);
    assert.doesNotMatch(result, /\bas\b/);
});

test('preserve narrowing, initializer widening, contextual inference, overload selection and necessary non-null assertions', () => {
    const source = `
        declare function parse<T>(): T;
        class Box<T> { declare value: T; constructor() {} }
        const box = new Box() as Box<number>;
        declare function identity(x: number): number;
        declare function identity(x: number | undefined): string;
        function load(input: unknown, data: string[] | null, value: number) {
            const object = input as { count: number };
            let pending: number;
            if (data) pending = data.length;
            let slot = undefined as number | undefined;
            slot = object.count;
            const defaults = [] as number[];
            const pair = [1, 2] as const;
            const convert = ((n) => n + 1) as (n: number) => number;
            const read = parse() as number;
            const label = identity(value as number | undefined);
            return [pending!, data!.length, defaults, pair, convert, read, label, slot, value /* keep */ as number];
        }
    `;
    assert.equal(simplify(source), source);
});
