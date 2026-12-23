import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { methodInputs, methodCasts, memberReceivers, memberQueries } = await import('./method-casts.mjs');

function simplify(source) {
    const options = { strict: true, target: ts.ScriptTarget.ESNext, skipLibCheck: true, types: [], lib: ['lib.esnext.d.ts'] };
    function compile() {
        const host = ts.createCompilerHost(options, true);
        const read = host.readFile;
        host.readFile = (file) => (file === 'fixture.ts' ? source : read(file));
        const program = ts.createProgram(['fixture.ts'], options, host);
        assert.deepEqual(
            ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
            []
        );
        return program;
    }
    let program = compile();
    for (const step of [methodInputs, methodCasts, memberReceivers, memberQueries]) {
        const changes = step(program, [program.getSourceFile('fixture.ts')]);
        if (!changes.length) continue;
        source = applyEdits(
            source,
            changes.flatMap((g) => g.edits)
        );
        program = compile();
    }
    return source;
}

test('copy parameters spell out required arrays without string-key type queries', () => {
    const text = simplify(`
        interface Entry { options: (string | null | undefined)[] | null; }
        function copy(source: Entry & { options: NonNullable<Entry['options']> }) {
            return source.options.slice(0);
        }
    `);
    assert.match(text, /Entry & \{ options: \(string \| null \| undefined\)\[\]/);
    assert.doesNotMatch(text, /Entry\['options'\]/);
});

test('a typed-array caller identifies the real read-only input of a method and its public signature', () => {
    const result = simplify(`
        interface Shape { offset(vector: number[]): number; }
        interface ShapeImpl extends Shape {}
        class ShapeImpl {
            offset(this: Shape, vector: number[]): number { return vector[0] + vector.length; }
        }
        function apply(shape: Shape | null, delta: Float32Array) {
            if (!shape) return 0;
            return (shape.offset as ((arg0: Float32Array) => ReturnType<NonNullable<NonNullable<typeof shape>['offset']>>) &
                typeof shape.offset)(delta);
        }
    `);
    assert.equal(result.match(/vector: ArrayLike<number>/g).length, 2);
    assert.doesNotMatch(result, /\bas\b|\['offset'\]/);
});

test('do not widen methods that need mutable arrays or rewrite an escaping callback', () => {
    const text = `
        class Shape {
            mutate(items: number[]) { items[0] = 3; }
            grow(items: number[]) { items.push(5); }
        }
        const shape = new Shape();
        const delta = new Float32Array(3);
        (shape.mutate as ((arg0: Float32Array) => void) & typeof shape.mutate)(delta);
        (shape.grow as ((arg0: Float32Array) => void) & typeof shape.grow)(delta);
        const callback = shape.grow as ((arg0: number[]) => void) & typeof shape.grow;
    `;
    assert.equal(simplify(text), text);
});

test('resolve receiver assertions against the actual callable member and keep incompatible calls', () => {
    const result = simplify(`
        interface Provider { available(): boolean; read(n: number): string; }
        declare function provider(): Provider;
        const value = (provider() as {available(): boolean} & {read: (arg0: unknown) => unknown}).read(3);
        (provider() as {read: (arg0: number | string) => string}).read('other');
    `);
    assert.doesNotMatch(result, /available\(\): boolean\} &/);
    assert.match(result, /as \{read: \(arg0: number \| string\)/);
});

test('prefer qualified type queries without turning array element types into invalid paths', () => {
    const result = simplify(`
        declare const api: { reader: { load(): number } };
        type Load = NonNullable<NonNullable<typeof api>['reader']>['load'];
        declare const list: { value: string }[];
        type Value = NonNullable<typeof list[number]>['value'];
    `);
    assert.match(result, /type Load = typeof api\.reader\.load;/);
    assert.doesNotMatch(result, /\['value'\]/);
});

test('replace the result query as a whole and remove an intermediate method cast', () => {
    const result = simplify(`
        interface Reader { read(n: number): number }
        declare const r: Reader | undefined;
        type Result = ReturnType<NonNullable<NonNullable<typeof r>['read']>>;
        (r!.read as ((arg0: number) => number) & NonNullable<typeof r>['read'] as (n: number) => number)(1);
    `);
    assert.match(result, /type Result = number;/);
    assert.doesNotMatch(result, /\['read'\]/);
});

test('a factory with no typed prototype cannot stand in for an instance method', () => {
    const result = simplify(`
        interface Child { label(): string }
        declare const Child: new () => Child;
        type Label = Child['label'];
    `);
    assert.doesNotMatch(result, /prototype/);
    assert.match(result, /\(\) => string/);
});

test('keep a selected signature when it refines the result and preserve existing overloads', () => {
    const result = simplify(`
        interface Reader {
            read(i: number): string | undefined;
            load(i: number): number;
            load(s: string): string;
        }
        declare const r: Reader;
        const text: string = (r.read as ((arg0: number) => string) & NonNullable<typeof r>['read'])(1);
        const value = (r.load as ((arg0: boolean) => boolean) & typeof r.load)(2);
    `);
    assert.doesNotMatch(result, /\['read'\]/);
    assert.match(result, /r\.read as \(\(arg0: number\) => string\)/);
    assert.match(result, /& typeof r\.load/);
});
