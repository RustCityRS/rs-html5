import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { constructorWrappers } = await import('./constructor-wrappers.mjs');

function run(code) {
    const options = {
        strict: true,
        noImplicitOverride: true,
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        types: [],
        lib: ['lib.es5.d.ts']
    };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (path) => (path === 'input.ts' ? code : read(path));
    const build = () => ts.createProgram(['input.ts'], options, host);
    const edits = (p) => constructorWrappers(p, [p.getSourceFile('input.ts')]);
    const changes = edits(build());
    if (!changes.length) return { code };
    code = applyEdits(code, changes[0].edits);
    const program = build();
    assert.deepEqual(
        ts.getPreEmitDiagnostics(program).map((d) => d.messageText),
        []
    );
    assert.deepEqual(edits(program), []);
    const exports = {};
    runInNewContext(ts.transpileModule(code, { compilerOptions: options }).outputText, { exports });
    return { code, ...exports };
}

const source = `
    class Base { constructor(public value: number) {} }
    // 777 obf: bootstrap.aa
    export type Option = OptionImpl;
    // 777 obf: bootstrap.aa
    class OptionImpl extends Base {
        // 777 obf: bootstrap.aa.<init>
        constructor(value: number) { super(value); }
        getLimit() { return Option.HIGH; }
    }
    export const Option = ((value: number) => {
        return new OptionImpl(value);
    }) as ((value: number) => Option) & {
        // 777 obf: bootstrap.aa._min
        LOW: number;
        // 777 obf: bootstrap.aa._max
        HIGH: number;
    };
    Option.LOW = -1;
    Option.HIGH = 4;
    export const current: ReturnType<typeof Option> = Option(2);
`;

test('materialize public class, direct constructor calls and ordered mapped static constants', () => {
    const { code, Option, current } = run(source);
    assert.match(code, /export class Option extends Base/);
    assert.match(code, /bootstrap\.aa\._min\s+static LOW = -1;/);
    assert.match(code, /current: Option = new Option\(2\)/);
    assert.doesNotMatch(code, /OptionImpl| as |declare /);
    assert.deepEqual(Object.keys(Option), ['LOW', 'HIGH']);
    assert.equal(current instanceof Option, true);
    assert.equal(current.getLimit(), 4);
    assert.equal(current.value, 2);
});

test('keep escaped factories, non-forwarding wrappers and named dual-purpose functions callable', () => {
    for (const code of [
        source + 'const callback = Option;',
        source.replace('new OptionImpl(value)', 'new OptionImpl(value + 1)'),
        source.replace('(value: number) => {', 'function create(value: number) {'),
        source.replace('Option.HIGH = 4;', 'console.log(Option.LOW); Option.HIGH = 4;')
    ])
        assert.equal(run(code).code, code);
});

test('promote already constructible public aliases without changing their callers', () => {
    const { code, RecordValue, item } = run(`
        export type RecordValue = RecordValueImpl;
        class RecordValueImpl {
            value: number;
            constructor(value?: number) { this.value = value ?? 0; }
        }
        const input = 7;
        export const RecordValue = RecordValueImpl as new (value: number) => RecordValue;
        export const item = new RecordValue(input);
    `);
    assert.match(code, /export class RecordValue/);
    assert.match(code, /constructor\(value: number\);/);
    assert.doesNotMatch(code, /RecordValueImpl|new new| as /);
    assert.equal(item instanceof RecordValue, true);
    assert.equal(item.value, 7);
});
