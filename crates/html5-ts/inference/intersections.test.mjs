import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { intersections } = await import('./intersections.mjs');

function compile(text) {
    const options = { strict: true, target: ts.ScriptTarget.ESNext, skipLibCheck: true, noEmit: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (file) => (file === 'fixture.ts' ? text : read(file));
    return ts.createProgram(['fixture.ts'], options, host);
}

function simplify(source) {
    const program = compile(source);
    const file = program.getSourceFile('fixture.ts');
    const groups = intersections(program, [file]);
    const output = applyEdits(
        source,
        groups.flatMap((group) => group.edits)
    );
    const errors = ts.getPreEmitDiagnostics(compile(output));
    assert.deepEqual(
        errors.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    return output;
}

test('indexed typed stacks also identify the local helper input', () => {
    const output = simplify(
        [
            'interface State { readonly stack: Int32Array; cursor: number; input: string[]; }',
            'interface ConfigOptions { stack: number[]; cursor: number }',
            'interface ExecuteOptions { stack: unknown[]; cursor: number; input: unknown[]; }',
            'const pop = (s: ConfigOptions) => s.stack[--s.cursor];',
            'export const read = (s: State & ConfigOptions) => pop(s);',
            'export const enter = (s: ExecuteOptions & State) => { s.stack[s.cursor++] = pop(s); return s.stack.length; };'
        ].join('\n')
    );
    assert.doesNotMatch(output, /Options|\s&\s/);
    assert.equal(output.match(/s: State/g)?.length, 3);
});

test('keep missing, incompatible, array-specific and ambiguous contracts', () => {
    const source = [
        'interface State { readonly stack: Int32Array; cursor: number; }',
        'interface Other { cursor: number; }',
        'interface MissingOptions { extra: number }',
        'interface TextOptions { stack: string[] }',
        'interface PushOptions { stack: number[] }',
        'interface SharedArg1 { cursor: number }',
        'export const missing = (s: State & MissingOptions) => s.extra;',
        'export const text = (s: State & TextOptions) => s.stack;',
        'export const append = (s: State & PushOptions) => s.stack.push(1);',
        'export const left = (s: State & SharedArg1) => s.cursor;',
        'export const right = (s: Other & SharedArg1) => s.cursor;'
    ].join('\n');
    assert.equal(simplify(source), source);
});

test('a plain helper accepting another caller prevents narrowing its parameter', () => {
    const source = [
        'interface Machine { position: number; running: boolean; }',
        'interface ReadOptions { position: number }',
        'const read = (s: ReadOptions) => s.position;',
        'export const run = (s: Machine & ReadOptions) => read(s);',
        'export const other = read({position: 12});'
    ].join('\n');
    assert.equal(simplify(source), source);
});

test('merged and re-exported records remain public and separate', () => {
    const source = [
        'interface State { size: number; count: number; }',
        'interface StatsOptions { size: number; }',
        'interface InternalArg2 { size: number; }',
        'interface InternalArg2 { count: number; }',
        'export type { StatsOptions as PublicStats };',
        'export const a = (s: State & StatsOptions) => s.size;',
        'export const b = (s: State & InternalArg2) => s.count;'
    ].join('\n');
    assert.equal(simplify(source), source);
});

test('an array consumer and an exposed helper signature each keep their narrower view', () => {
    const source = [
        'interface State { values: Int32Array; cursor: number; }',
        'interface LoadOptions { values: number[]; cursor: number; }',
        'interface PopOptions { values: number[]; cursor: number; }',
        'const consume = (data: { values: number[] }) => data.values.slice();',
        'export const load = (s: State & LoadOptions) => consume(s);',
        'const pop = (s: PopOptions) => s.values[--s.cursor];',
        'export interface Handlers { pop: (s: PopOptions) => number; }',
        'export const read = (s: State & PopOptions) => pop(s);'
    ].join('\n');
    assert.equal(simplify(source), source);
});
