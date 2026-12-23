import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { localEdits } = await import('./fernflower-locals.mjs');

function rename(source, ...callbacks) {
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, noLib: true, noResolve: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (file) => (file === 'fixture.ts' ? source : undefined);
    const program = ts.createProgram(['fixture.ts'], options, host);
    return applyEdits(source, localEdits(program.getSourceFile('fixture.ts'), program.getTypeChecker(), ...callbacks));
}

test('renames parameters by position in methods, signatures and function types, skipping this', () => {
    assert.equal(
        rename('interface C { run(this: C, a: number, bytes: string, cG?: number): void; f: (e: C) => C }'),
        'interface C { run(this: C, arg0: number, bytes: string, arg2?: number): void; f: (arg0: C) => C }'
    );
    assert.equal(
        rename('class C { run(h: C, e = h) { let a$1 = e.h; const b: typeof a$1 = a$1; return b; } }'),
        'class C { run(arg0: C, arg1 = arg0) { let var1 = arg1.h; const var2: typeof var1 = var1; return var2; } }'
    );
});

test('keeps lexical captures distinct while restarting numbering in independent callbacks', () => {
    assert.equal(
        rename('function run(a) { const b = a; return [c => c, c => { let d = b; return () => d + a + c; }]; }'),
        'function run(arg0) { const var1 = arg0; return [arg0 => arg0, arg0_2 => { let var1_2 = var1; return () => var1_2 + arg0 + arg0_2; }]; }'
    );
});

test('renames catch bindings, local functions and shadowed references without changing module bindings', () => {
    assert.equal(
        rename(
            'let a; function b(e) { function h(c) { return c ? h(c - 1) : a; } try { h(e); } catch (e) { throw e; } }',
            undefined,
            undefined,
            () => 'method_4'
        ),
        'let a; function b(arg0) { function method_4(arg0) { return arg0 ? method_4(arg0 - 1) : a; } try { method_4(arg0); } catch ($ex) { throw $ex; } }'
    );
});

test('expands shorthand for renamed properties, local and module values, and destructuring', () => {
    assert.equal(
        rename(
            'const q = 2; function run({a, b: c, ...d}) { const {x = 1} = d; return {a, c, x, q}; }',
            (id) => (id.text === 'a' ? 'field_3' : undefined),
            (id) => (id.text === 'q' ? 'field_6' : undefined)
        ),
        'const q = 2; function run({field_3: arg0, b: arg0_2, ...arg0_3}) { const {x: var1 = 1} = arg0_3; return {field_3: arg0, c: arg0_2, x: var1, q: field_6}; }'
    );
});

test('avoids colliding with explicitly named parameters and locals', () => {
    assert.equal(
        rename('function run(x, arg0) { const a = x; const var1 = arg0; return a + var1; }'),
        'function run(arg0_2, arg0) { const var1_2 = arg0_2; const var1 = arg0; return var1_2 + var1; }'
    );
});

test('disambiguates existing synthetic signature parameters that would hide an outer type query', () => {
    assert.equal(
        rename('function run(h, g) { const a = h; type Fn = (arg0: typeof h, arg1: typeof g, var1: typeof a) => typeof arg0; }'),
        'function run(arg0, arg1) { const var1 = arg0; type Fn = (arg0_2: typeof arg0, arg1_2: typeof arg1, var1_2: typeof var1) => typeof arg0_2; }'
    );
});

test('module initialization loops have locals even outside a function', () => {
    assert.equal(
        rename('const table = []; for (let a=0; a<100; a++) { const e = a*2; table[a] = e; }'),
        'const table = []; for (let var1=0; var1<100; var1++) { const var2 = var1*2; table[var1] = var2; }'
    );
});
