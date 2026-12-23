import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { constructorInputs, constructorCasts } = await import('./constructor-casts.mjs');

function simplify(sources) {
    const options = {
        strict: true,
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        skipLibCheck: true,
        types: [],
        lib: ['lib.esnext.d.ts']
    };
    const path = (file) => resolve(file).replaceAll('\\', '/');
    const files = new Map(Object.entries(sources).map(([file, source]) => [path(file), source]));
    const roots = [...files.keys()];
    const host = ts.createCompilerHost(options, true);
    const { readFile, fileExists } = host;
    host.readFile = (file) => files.get(file) ?? readFile(file);
    host.fileExists = (file) => files.has(file) || fileExists(file);
    function compile() {
        const program = ts.createProgram(roots, options, host);
        assert.deepEqual(
            ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
            []
        );
        return program;
    }
    let program = compile();
    for (const infer of [constructorInputs, constructorCasts]) {
        const units = roots.map((root) => program.getSourceFile(root));
        const groups = infer(program, units);
        if (!groups.length) continue;
        for (const unit of units) {
            const edits = groups.filter((g) => g.file === unit).flatMap((g) => g.edits);
            files.set(unit.fileName, applyEdits(unit.text, edits));
        }
        program = compile();
    }
    return Object.fromEntries(Object.keys(sources).map((file) => [file, files.get(path(file))]));
}

test('recover imported input and recursive array element types from real constructor arguments', () => {
    const result = simplify({
        'Bytes.ts': `
            export class Bytes {
                getData(): ArrayBuffer | undefined { return undefined; }
                getSize() { return 0; }
            }
        `,
        'Mesh.ts': `
            import { Bytes } from './Bytes';
            interface Options { getData(): ArrayBuffer; getSize(): number; }
            export interface Mesh { priority(): number | undefined; }
            class Impl {
                constructor(input?: Options, pieces?: { priority(): number }[]) {}
                priority(): number | undefined { return undefined; }
            }
            export const Mesh = Impl as new (input?: Options, pieces?: { priority(): number }[]) => Mesh;
        `,
        'item.ts': `
            import { Bytes } from './Bytes';
            import { Mesh } from './Mesh';
            function load(data: Bytes | null | undefined, a: Mesh, b: Mesh, c: Mesh, d: Mesh | null) {
                if (data == null) return;
                new (Mesh as (new (arg0: typeof data) => Mesh) & typeof Mesh)(data);
                new (Mesh as (new (arg0: undefined, arg1: Mesh[]) => Mesh) & typeof Mesh)(undefined, [a, b, c]);
                new (Mesh as (new (arg0: undefined, arg1: Mesh[]) => Mesh) & typeof Mesh)(undefined, [a, b]);
                new (Mesh as (new (arg0: undefined, arg1: (Mesh | null)[]) => Mesh) & typeof Mesh)(undefined, [a, d]);
            }
        `
    });
    assert.ok(result['Mesh.ts'].includes('as new (input?: Bytes, pieces?: (Mesh | null)[]) => Mesh'));
    assert.match(result['item.ts'], /new Mesh\(data\)/);
    assert.ok(result['item.ts'].includes('new Mesh(undefined, [a, b, c])'));
    assert.ok(result['item.ts'].includes('new Mesh(undefined, [a, b])'));
    assert.ok(result['item.ts'].includes('new Mesh(undefined, [a, d])'));
    assert.doesNotMatch(result['item.ts'], /\bas\b/);
});

test('remove a temporary signature only for a compatible overload with the same result', () => {
    const source = `
        class Entry {
            constructor(id: number);
            constructor(key: string, count: number);
            constructor(key: string | number, count?: number) {}
        }
        declare const id: number, missing: unknown;
        new (Entry as (new (key: string, count: number) => Entry) & typeof Entry)('key', id);
        new (Entry as (new (arg0: unknown) => Entry) & typeof Entry)(missing);
        new (Entry as (new (arg0: string) => Entry) & typeof Entry)('key');
        new (Entry as (new (arg0: number) => Entry & { flag: boolean }) & typeof Entry)(id);
        new (Entry as /* keep this comment */ (new (arg0: number) => Entry) & typeof Entry)(id);
    `;
    assert.equal(simplify({ 'entry.ts': source })['entry.ts'], source.replace(/new \(Entry .*?\)\('key', id\)/, "new Entry('key', id)"));
});

test('remove the redundant assertion without narrowing a compatible structural input', () => {
    const source = `
        interface Input { data(): number; }
        class A { extra = 0; data() { return 1; } }
        class Impl { constructor(input: Input) {} }
        const Entry = Impl as new (input: Input) => Impl;
        declare const a: A;
        new (Entry as (new (x: A) => Impl) & typeof Entry)(a);
    `;
    assert.equal(simplify({ 'structural.ts': source })['structural.ts'], source.replace(/new \(Entry .*?\)\(a\)/, 'new Entry(a)'));
});

test('conflicting inputs, incomplete shapes and incompatible members leave the published signature unchanged', () => {
    const source = `
        interface Input { data(): number; }
        class A { data(): number | undefined { return 1; } }
        class B { data(): number | undefined { return 2; } }
        class C { other = 0; }
        class D { data() { return 'text'; } }
        class Impl { constructor(input: Input, extra?: Input) {} }
        const Entry = Impl as new (input: Input, extra?: Input) => Impl;
        declare const a: A, b: B, c: C, d: D;
        new (Entry as (new (x: A, y: C) => Impl) & typeof Entry)(a, c);
        new (Entry as (new (x: B, y: D) => Impl) & typeof Entry)(b, d);
    `;
    assert.equal(simplify({ 'conflict.ts': source })['conflict.ts'], source);
});
