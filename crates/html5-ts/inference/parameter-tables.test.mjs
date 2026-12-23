import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { parameterTables } = await import('./parameter-tables.mjs');
const options = {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
    strict: true,
    skipLibCheck: true,
    types: [],
    lib: ['lib.esnext.d.ts']
};

function inspect(source) {
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (file) => (file.endsWith('fixture.ts') ? source : read(file));
    const program = ts.createProgram(['fixture.ts'], options, host);
    const file = program.getSourceFile('fixture.ts');
    const groups = parameterTables(program, [file]);
    return {
        program,
        groups,
        text: applyEdits(
            source,
            groups.flatMap((group) => group.edits)
        )
    };
}

function check(source) {
    const { program, groups } = inspect(source);
    assert.deepEqual(groups, []);
    assert.deepEqual(
        ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
}

const reader = `
class Reader {
    key(): number { return 17; }
    text(prefixed?: boolean): string { return 'a string'; }
    integer(): number { return 13; }
}
`;

const entry = `
interface Outer { key: () => number; text: () => unknown; integer: () => number; extra: () => number }
interface Input { key: () => number; text: () => unknown; integer: () => number }
interface Linked { table: number[] }
export interface Entry { table: null | number[]; }
export class Entry {
    constructor() { this.table = null; }
    decode(r: Outer, flag: boolean): void { this.read(r, flag); }
    read(input: Input, flag: boolean): void {
        if(this.table === null) (this.table as number[] | null | Record<number,number>) = {};
        const index = input.key();
        if (flag) {
            this.table![index] = input.text() as number;
        } else {
            this.table![index] = input.integer();
        }
    }
    get(index: number, fallback: number): number {
        if(this.table===null) return fallback;
        const value=this.table[index];
        if (value===undefined) return fallback;
        return value;
    }
    all(): number[] | null { return this.table; }
    reset(values: number[]): void { this.table=values as number[] | null; }
    copy(other: Linked): void { this.table=other.table; }
}
`;

test('same-key writes recover a mixed dictionary, forwarded readers, linked values and accessors', () => {
    const source = reader + entry;
    const { groups, text } = inspect(source);
    assert.deepEqual(
        groups.map((g) => g.name),
        ['Entry.table']
    );
    assert.match(text, /Linked \{ table: null \| Record<number, string \| number>/);
    assert.match(text, /get\(index: number, fallback: number\): string \| number/);
    assert.match(text, /this.table = \{\}/);
    assert.doesNotMatch(text, /input.text\(\) as number/);
    check(text);
    for (const code of [source, text]) {
        const exports = {};
        runInNewContext(ts.transpileModule(code, { compilerOptions: options }).outputText, { exports });
        const data = new exports.Entry();
        const input = { key: () => 5, text: () => 'sample', integer: () => 12 };
        assert.equal(data.get(5, 0), 0);
        data.read(input, true);
        assert.equal(data.get(5, 0), 'sample');
        data.read(input, false);
        assert.equal(data.get(5, 0), 12);
        assert.equal(Array.isArray(data.all()), false);
    }
});

test('an actual array stays an array and direct return types need no class lookup', () => {
    const source = entry
        .replaceAll('text: () => unknown', 'text: () => string')
        .replace('(this.table as number[] | null | Record<number,number>) = {}', 'this.table = []')
        .replace('input.text() as number', 'input.text()')
        .replace('const value=this.table[index];', '')
        .replace('if (value===undefined) return fallback;', '')
        .replace('return value;', 'return this.table[index];');
    const { text } = inspect(source);
    assert.match(text, /table: null \| \(string \| number\)\[\]/);
    assert.match(text, /this\.table = \[\]/);
    assert.doesNotMatch(text, /Record</);
    check(text);
});

test('a numerical decoder slot is corrected only with a unique compatible implementation', () => {
    const numeric = entry.replaceAll('text: () => unknown', 'text: () => number').replace('input.text() as number', 'input.text()');
    const { text } = inspect(reader + numeric);
    assert.match(text, /Input \{ key: \(\) => number; text: \(\) => string/);
    assert.match(text, /Outer \{ key: \(\) => number; text: \(\) => string/);
    check(text);
    for (const source of [
        numeric,
        reader + reader.replace('Reader', 'Other') + numeric,
        reader.replace('prefixed?:', 'prefixed:') + numeric,
        reader.replace("string { return 'a string'; }", 'number { return 16; }') + numeric,
        reader +
            numeric
                .replace('const index = input.key();', 'const index = input.key(), next=index+1;')
                .replace('[index] = input.integer()', '[next] = input.integer()'),
        reader + numeric.replace('input.integer();', 'different.integer();')
    ])
        assert.equal(inspect(source).text, source);
});

test('captured records follow the original reader through a buffered reader and an object factory', () => {
    const source =
        reader +
        `
        class Buffered {
            constructor(private raw: Reader) {}
            key() { return this.raw.key(); }
            text(): unknown { return this.raw.text(); }
            integer() { return this.raw.integer(); }
        }
        interface Input { key(): number; text(): number; integer(): number; }
        interface API { read: (key: number, fallback: number) => number; }
        export const create = () => {
            let values: null | number[] = null;
            const load = (r: Input, flag: boolean) => {
                if (values === null) (values as number[] | Record<number, number> | null) = {};
                const id = r.key();
                if (flag) values![id] = r.text();
                else values![id] = r.integer();
            };
            const api: API = {
                read(key: number, fallback: number) {
                    if (values === null) return fallback;
                    const x = values[key];
                    return x;
                }
            };
            return { load, api };
        };
    `;
    const { text } = inspect(source);
    assert.match(text, /let values: null \| Record<number, string \| number>/);
    assert.match(text, /read: \(key: number, fallback: number\) => string \| number/);
    assert.match(text, /text\(\): string;/);
    check(text);
    const unrelated = source.replace('return this.raw.text();', "return 'other';");
    assert.equal(inspect(unrelated).text, unrelated);
});

test('independent writes and explicit clearing refine the stored union without leaking undefined through a guarded getter', () => {
    const { text } = inspect(`
        interface State {
            values: (number | undefined)[] | null;
            lookup(key: number, fallback: number): number | undefined;
        }
        class StateImpl {
            reset(this: State, key: number, s: string) {
                (this.values as Record<number, number> | null) = {};
                this.values![key] = 0;
                (this.values![key] as string | number | undefined) = s;
                this.values![key] = undefined;
            }
            lookup(this: State, key: number, fallback: number): number | undefined {
                if (!this.values) return fallback;
                const v = this.values[key];
                if (v === undefined) return fallback;
                return v;
            }
        }
    `);
    assert.match(text, /values: Record<number, string \| number \| undefined> \| null/);
    assert.equal(text.match(/fallback: number\): string \| number/g)?.length, 2);
    assert.doesNotMatch(text, / as /);
    check(text);
});
