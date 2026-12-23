import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { privateBindings } = await import('./private-bindings.mjs');

function rename(source) {
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, noLib: true, noResolve: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (file) => (file === 'fixture.ts' ? source : undefined);
    const program = ts.createProgram(['fixture.ts'], options, host);
    let next = 8;
    return applyEdits(
        source,
        privateBindings(program.getSourceFile('fixture.ts'), program.getTypeChecker(), () => 'method_' + next++)
    );
}

test('renames only implemented functions, including recursion, closures, shorthand and type queries', () => {
    assert.equal(
        rename('function run() { const var1 = () => var1(); const var2: typeof var1 = var1; return { var1, var2, read: () => var1() }; }'),
        'function run() { const method_8 = () => method_8(); const var2: typeof method_8 = method_8; return { var1: method_8, var2, read: () => method_8() }; }'
    );
});

test('resolves deferred assignments through the declaration symbol and leaves shadowing names untouched', () => {
    assert.equal(
        rename(
            'function run() { let var1: () => void; const var3 = {var1: 3}; var1 = () => {}; var1 = function() { const var1 = var3.var1; }; var1(); }'
        ),
        'function run() { let method_8: () => void; const var3 = {var1: 3}; method_8 = () => {}; method_8 = function() { const var1 = var3.var1; }; method_8(); }'
    );
});

test('updates raw module loops without touching unrelated functions or module bindings', () => {
    assert.equal(
        rename('const var1 = () => 1; function run(x) { return x; } for (let i = 0; i < 3; i++) { run(i); }'),
        'const var1 = () => 1; function run(x) { return x; } for (let var1 = 0; var1 < 3; var1++) { run(var1); }'
    );
});
