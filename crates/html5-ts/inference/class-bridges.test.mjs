import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { classBridges } = await import('./class-bridges.mjs');

function transform(text) {
    const options = {
        strict: true,
        useDefineForClassFields: false,
        noImplicitOverride: true,
        target: ts.ScriptTarget.ESNext,
        types: [],
        lib: ['lib.es5.d.ts']
    };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (path) => (path === 'input.ts' ? text : read(path));
    const build = () => ts.createProgram(['input.ts'], options, host);
    const edits = (p) => classBridges(p, [p.getSourceFile('input.ts')]);
    const before = ts.transpileModule(text, { compilerOptions: options }).outputText;
    text = applyEdits(text, edits(build())[0]?.edits ?? []);
    const updated = build();
    assert.deepEqual(
        ts.getPreEmitDiagnostics(updated).map((d) => d.messageText),
        []
    );
    assert.deepEqual(edits(updated), []);
    assert.equal(ts.transpileModule(text, { compilerOptions: options }).outputText, before);
    return text;
}

test('preserve mapped fields, concrete methods and the order of constructor writes', () => {
    const code = transform(`
        interface Value {
            // 123 obf: bootstrap.a.x
            x: number;
            y: number;
            read(): number;
        }
        function create(): Value {
            interface ValueImpl extends Value {}
            class ValueImpl {
                y = 7;
                constructor() { this.x = this.y; }
                read() { return this.x; }
            }
            return new ValueImpl();
        }
    `);
    assert.match(code, /bootstrap\.a\.x\s*x: number/);
    assert.doesNotMatch(code, /interface ValueImpl|\bdeclare\b/);
});

test('recognize non-suffixed stream classes and preserve the derived block reader', () => {
    const code = transform(`
        interface Header { pos: number; readBlock(): void; }
        interface Stream extends Header {}
        class Stream { constructor() { this.pos = 0; } }
        interface Payload extends Header { size: number; }
        interface Reader extends Payload {}
        class Reader extends Stream { constructor(){super();this.size=1;} override readBlock() { this.pos += this.size; } }
        const StreamClass: new () => Stream = Stream;
    `);
    assert.match(code, /abstract class Stream/);
    assert.match(code, /abstract readBlock\(\): void/);
    assert.match(code, /abstract new \(\) => Stream/);
    assert.match(code, /class Stream\s*\{\s*pos: number;/);
    assert.doesNotMatch(code, /class Reader extends Stream\s*\{\s*pos:/);
    assert.doesNotMatch(code, /interface (?:Reader|Stream)/);
});
