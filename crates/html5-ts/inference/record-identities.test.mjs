import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts } = await import('./compiler.mjs');
const { identities } = await import('./identities.mjs');
const { resolveShapes } = await import('./type-flow.mjs');
const { establishedShapes } = await import('./record-identities.mjs');

function established(source) {
    const options = { strict: true, target: ts.ScriptTarget.ESNext, types: [], skipLibCheck: true, lib: ['lib.esnext.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (file) => (file === 'fixture.ts' ? source : read(file));
    const program = ts.createProgram(['fixture.ts'], options, host);
    assert.deepEqual(
        ts.getPreEmitDiagnostics(program).map((d) => d.messageText),
        []
    );
    return establishedShapes(program, [program.getSourceFile('fixture.ts')], (program, files, filter) => {
        const checker = program.getTypeChecker();
        return resolveShapes(checker, files, identities(checker, files))
            .filter(filter)
            .map((slot) => [slot.node.name?.text ?? 'parameter', slot.candidate.name]);
    });
}

test('a concrete reader reaches both the published parameter and its private implementation contract', () => {
    const selected = established(`
        export interface Reader { readByte(): number; readText(): string; extra(): void; }
        interface DecodeOptions { readByte: () => number; readText: () => string; }
        interface BadOptions { readByte: () => number; readText: () => number; }
        interface DecoderApi { decode: (reader: { readByte: () => number; readText: () => string }) => string; }
        const api: DecoderApi = { decode(reader: DecodeOptions) { return reader.readText(); } };
        function other(reader: BadOptions) { return reader.readText(); }
    `);
    assert.deepEqual(selected, [
        ['DecodeOptions', 'Reader'],
        ['parameter', 'Reader']
    ]);
});

test('a single method needs evidence and a literal or conflicting producer stays structural', () => {
    const selected = established(`
        export class First { readByte() { return 1; } readText() { return 'a'; } }
        export class Other { readByte() { return 2; } }
        interface KnownArg1 { readByte: () => number; }
        interface SharedArg1 { readByte: () => number; }
        interface LiteralArg1 { readByte: () => number; readText: () => string; }
        interface GuessedArg1 { readText: () => string; }
        const known = (x: KnownArg1) => x.readByte();
        const shared = (x: SharedArg1) => x.readByte();
        const literal = (x: LiteralArg1) => x.readByte();
        const guessed = (x: GuessedArg1) => x.readText();
        known(new First());
        shared(new First());
        shared(new Other());
        literal({ readByte: () => 0, readText: () => '' });
    `);
    assert.deepEqual(selected, [['KnownArg1', 'First']]);
});

test('matching data fields or a callback bag do not establish a method owner', () => {
    const selected = established(`
        export class Bounds { left = 0; top = 1; width = 2; height = 3; }
        export interface Hooks { load: () => number; finish: () => void; }
        interface BoxOptions { left: number; top: number; width: number; height: number; }
        interface CallbackOptions { load: () => number; finish: () => void; }
        function use(box: BoxOptions, hooks: CallbackOptions) { return box.left + hooks.load(); }
    `);
    assert.deepEqual(selected, []);
});
