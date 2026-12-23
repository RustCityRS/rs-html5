import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { applyEdits, ts } = await import('./compiler.mjs');
const { classMethodEdits } = await import('./class-signatures.mjs');

function annotate(contract, source) {
    const text = 'interface Api { ' + contract + ' }\nconst object: Api = { ' + source + ' };';
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, noLib: true, noResolve: true, strict: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (path) => (path === 'fixture.ts' ? text : undefined);
    const program = ts.createProgram(['fixture.ts'], options, host);
    const checker = program.getTypeChecker();
    const [api, object] = program.getSourceFile('fixture.ts').statements;
    const property = object.declarationList.declarations[0].initializer.properties[0];
    const node = ts.isPropertyAssignment(property) ? property.initializer : property;
    const edits = classMethodEdits(node, api.members[0], checker);
    if (!edits) return null;
    const result = applyEdits(text, edits);
    const parsed = ts.createSourceFile('fixture.ts', result, ts.ScriptTarget.ESNext);
    assert.equal(parsed.parseDiagnostics.length, 0, result);
    return result.slice(text.indexOf(source), -3);
}

test('annotate positional bindings without rewriting names, mapping comments, separators or explicit types', () => {
    const source = '// mapping\nrun(x, y?: boolean, z?: number) /* result */ { return x; },';
    assert.equal(
        annotate('run: (n: number, flag?: boolean, count?: number) => number;', source),
        '// mapping\nrun(x: number, y?: boolean, z?: number): number /* result */ { return x; },'
    );
    assert.equal(annotate('run(n: number): number;', 'run(x: 1 | 2): 1 | 2 { return x; }'), 'run(x: 1 | 2): 1 | 2 { return x; }');
});

test('keep optional markers and defaults legal for public method signatures and parenthesized arrows', () => {
    assert.equal(annotate('run(value?: number): number;', 'run(x) { return x ?? 0; }'), 'run(x?: number): number { return x ?? 0; }');
    assert.equal(annotate('run: (n?: number) => number;', 'run: (x = 3) => x'), 'run: (x: number = 3): number => x');
    assert.equal(annotate('run: (n?: boolean) => void;', 'run(x: boolean): void {}'), 'run(x?: boolean): void {}');
    assert.equal(annotate('run(...numbers: number[]): void;', 'run(...values) {}'), 'run(...values: number[]): void {}');
});

test('remap parameter-dependent types to the local name only in type references', () => {
    assert.equal(
        annotate('run: (input: number) => typeof input;', 'run(local) { return local; }'),
        'run(local: number): typeof local { return local; }'
    );
    assert.equal(
        annotate('run(input: unknown): input is string;', 'run(local) { return typeof local === "string"; }'),
        'run(local: unknown): local is string { return typeof local === "string"; }'
    );
});

test('reject absent or incompatible contracts without changing runtime arity', () => {
    assert.equal(annotate('run: unknown;', 'run(x) { return x; }'), null);
    assert.equal(annotate('run(): void;', 'run() { return 42; }'), null);
    assert.equal(annotate('run(): unknown;', 'run() {}'), null);
    assert.equal(annotate('run(x: string, y: number): string;', 'run(x) { return x; }'), null);
    assert.equal(annotate('run(x: string): string;', 'run: x => x'), null);
    assert.equal(annotate('run(x: string): string;', 'run(x) { return 42; }'), null);
});
