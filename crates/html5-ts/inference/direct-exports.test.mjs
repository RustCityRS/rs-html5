import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { directExports } = await import('./direct-exports.mjs');

function promote(source) {
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, noLib: true, noResolve: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (file) => (file === 'fixture.ts' ? source : undefined);
    const program = ts.createProgram(['fixture.ts'], options, host);
    return applyEdits(source, directExports(program.getSourceFile('fixture.ts'), program.getTypeChecker()));
}

test('moves the archive mapping to the direct export and retains the local mapping', () => {
    assert.equal(
        promote(
            '// 780 obf: bootstrap.ab.c\nconst field_4 = { field_4: 3 };\nfield_4.field_4++;\n\n// 780 obf: bootstrap.ab\nexport const Data = field_4;\n'
        ),
        '// 780 obf: bootstrap.ab.c\n// 780 obf: bootstrap.ab\nexport const Data = { field_4: 3 };\nData.field_4++;\n'
    );
});

test('updates recursion and shorthand values while preserving unrelated names', () => {
    assert.equal(
        promote('function method_2() { return {method_2}; } function read(method_2) { return method_2; } export const run = method_2;'),
        'export function run() { return {method_2: run}; } function read(method_2) { return method_2; }'
    );
});

test('promotes a deferred assignment without moving its implementation before the class', () => {
    assert.equal(
        promote(
            '// 858 obf: bootstrap.ab.a\nlet method_1: () => number;\nclass C { get() { return method_1(); } }\n// 858 obf: bootstrap.ab.a\nmethod_1 = () => 3;\n// 858 obf: bootstrap.ab\nexport const run = method_1;'
        ).trim(),
        'class C { get() { return run(); } }\n// 858 obf: bootstrap.ab.a\n// 858 obf: bootstrap.ab\nexport const run: () => number = () => 3;'
    );
});

test('retains snapshots of mutable bindings and avoids name capture', () => {
    for (const source of [
        'const field_1 = 1; function run(Data) { return field_1 + Data; } export const Data = field_1;',
        'let field_1 = 2; export const Data = field_1; field_1++;',
        'let field_1; const before = field_1; field_1 = 2; export const Data = field_1;',
        'let field_1: number; field_1 = 1; field_1 = 2; export const Data = field_1;'
    ])
        assert.equal(promote(source), source);
});

test('combines an implementation with its existing exported interface', () => {
    assert.equal(
        promote(
            'export interface Data { x: number; } interface DataImpl extends Data {} class DataImpl { constructor() { this.x = 3; } } export const Data = DataImpl;'
        ),
        'export interface Data { x: number; } export class Data { constructor() { this.x = 3; } }'
    );
});
