import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const cwd = process.cwd();
process.chdir(fileURLToPath(new URL('../../../out/rs3/858/', import.meta.url)));
const { ts } = await import('./compiler.mjs');
const { improve } = await import('./evidence.mjs');
process.chdir(cwd);

function inspect(recovered) {
    const options = { target: ts.ScriptTarget.ESNext, strict: true, skipLibCheck: true, types: [], lib: ['lib.esnext.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    const lookup = (file) => (file.fileName.endsWith('fixture.ts') ? 'fixture.js' : undefined);
    host.readFile = (file) => (file.endsWith('fixture.ts') ? recovered.get('fixture.js').source : read(file));
    const program = ts.createProgram(['fixture.ts'], options, host);
    const diagnostics = ts.getPreEmitDiagnostics(program);
    return { program, diagnostics, lookup };
}

function recover(source) {
    const entries = new Map([['fixture.js', { source }]]);
    const initial = inspect(entries);
    assert.equal(initial.diagnostics.length, 0);
    const final = improve(entries, initial, inspect);
    assert.equal(final.diagnostics.length, 0);
    const emitted = entries.get('fixture.js').source;
    assert.equal(final.program.getSourceFile('fixture.ts').text, emitted);
    return emitted;
}

test('the checker connects calls and object fields to the correct signature', () => {
    const source = recover(
        'interface Image { send: (x: unknown) => unknown } interface TextPort { send: (x: unknown) => unknown } ' +
            'function load(one: Image, two: TextPort) {one.send(12); two.send("image");}' +
            'function size(o: { width: unknown }): unknown {return o.width;} size({ width: 33 });'
    );
    assert.match(source, /interface Image \{ send: \(x: number\) => void/);
    assert.match(source, /interface TextPort \{ send: \(x: string\) => void/);
    assert.match(source, /width: number \}\): number/);
});
test('a direct call cannot narrow a callback required to handle a wider input', () => {
    const source = recover('function receive(x: unknown): void {} receive(4); const callback: (value: string) => void = receive;');
    assert.match(source, /receive\(x: unknown\)/);
    assert.doesNotMatch(source, /\bas\b/);
});
