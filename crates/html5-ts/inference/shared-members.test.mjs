import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { sharedMembers } = await import('./shared-members.mjs');

function simplify(source) {
    const options = { strict: true, noEmit: true, types: [], target: ts.ScriptTarget.ESNext, skipLibCheck: true };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (path) => (path === 'fixture.ts' ? source : read(path));
    const compile = () => ts.createProgram(['fixture.ts'], options, host);
    const program = compile();
    const groups = sharedMembers(program, [program.getSourceFile('fixture.ts')]);
    source = applyEdits(
        source,
        groups.flatMap((group) => group.edits)
    );
    const output = compile();
    assert.deepEqual(
        ts.getPreEmitDiagnostics(output).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    assert.deepEqual(sharedMembers(output, [output.getSourceFile('fixture.ts')]), []);
    return source;
}

test('subtract only shared members, preserving optional, unknown and nullable refinements', () => {
    const source = [
        'interface Context { count: number; current?: string; item: unknown; target: number | null; values: unknown[] }',
        'function run(s: Context & { count: number; current: string; item: number; target: number; values: string[]; extra: boolean }) {',
        '    return s.extra && s.current.length + s.item + s.target + s.values[0].length > s.count;',
        '}',
        'const read = (s: { count: number } & Context) => s.count;'
    ].join('\n');
    assert.equal(simplify(source), source.replace('& { count: number;', '& {').replace('{ count: number } & Context', 'Context'));
});

test('trace indexed storage through local helper parameters, published signatures and callbacks', () => {
    const shape = '{ data: number[]; tail: number }';
    const source = [
        'interface View { data: Uint16Array; tail: number; pages: Int32Array[] }',
        'const get = (v: ' + shape + ') => v.data[--v.tail];',
        'const visit = (v: ' + shape + ', f: (v: ' + shape + ') => number) => f(v);',
        'const alias: (v: ' + shape + ', f: (v: ' + shape + ') => number) => number = visit;',
        'const run = (v: View & ' + shape + ') => visit(v, get);',
        'const page = (v: View & { pages: number[][] }) => v.pages[0][1];',
        'const other = (v: ' + shape + ') => v.data.push(1);'
    ].join('\n');
    const output = simplify(source);
    assert.equal(output.match(/data: Uint16Array/g).length, 6);
    assert.doesNotMatch(output, /View &/);
    assert.ok(output.includes('const other = (v: ' + shape + ')'));
});

test('preserve calls that require Array and do not specialize untyped elements on forwarded helpers', () => {
    const source = [
        'interface Store { list: Float32Array; cursor: number }',
        'const write = (s: Store & { list: number[] }) => s.list.push(2);',
        'const loose = (s: { list: unknown[] }) => s.list[0];',
        'const read = (s: Store & { list: unknown[] }) => loose(s);',
        'const text = (s: Store & { list: string[] }) => s.list;'
    ].join('\n');
    assert.equal(simplify(source), source);
});
