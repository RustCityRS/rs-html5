import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';
const { moduleClasses } = await import('./module-classes.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');

function convert(text) {
    const options = { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, strict: true, noLib: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (path) => (path === 'file.ts' ? text : undefined);
    const program = ts.createProgram(['file.ts'], options, host);
    const file = program.getSourceFile('file.ts');
    return applyEdits(text, moduleClasses(file, program.getTypeChecker()));
}

function run(code) {
    const js = ts.transpileModule(code, {
        compilerOptions: { useDefineForClassFields: false, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }
    }).outputText;
    const exports = {};
    runInNewContext(js, { exports });
    return exports;
}

test('singleton methods keep contextual signatures, private state, detached calls and mapping aliases', () => {
    const source = `// 700 obf: bootstrap.ab
interface WordsApi {
    // 700 obf: bootstrap.ab.write
    write: (arg0: number) => number;
    ready: () => boolean;
}
// 700 obf: bootstrap.ab.a
let field_3 = 1;
// 700 obf: bootstrap.ab
export const Words: WordsApi = {
    write(n){ return field_3 += n; },
    ready: () => field_3 > 1
};
// 700 obf: bootstrap.ab.b
const method_6 = Words.write;`;
    const code = convert(source);
    assert.match(code, /export class Words/);
    assert.match(code, /static #field_3/);
    assert.match(code, /static write\(n: number\): number/);
    assert.match(code, /static ready\(\): boolean/);
    assert.match(code, /bootstrap.ab.b/);
    assert.match(code, /bootstrap.ab.write/);
    assert.doesNotMatch(code, /WordsApi|method_6/);
    const { Words } = run(code);
    const write = Words.write;
    assert.equal(Words.ready(), false);
    assert.equal(write(3), 4);
    assert.equal(Words.ready(), true);
    assert.deepEqual(Object.keys(Words), []);
    assert.equal(convert(code), code);
});

test('class fields and late properties keep their evaluation order, public keys and aliases', () => {
    const code = convert(`interface DataApi { id:number; read:()=>number; late:number; }
const field_1=4;
export const Data={ id:field_1, read(){return field_2;} } as DataApi;
const field_2=Data.id+1;
Data.late=Data.read();`);
    assert.match(code, /static late: number/);
    assert.match(code, /static readonly #field_2/);
    const { Data } = run(code);
    assert.deepEqual(Object.keys(Data), ['id', 'late']);
    assert.equal(Data.late, 5);
});

test('external uses, type queries and shadowed locals keep their original bindings', () => {
    const source = `interface UnitApi { read:()=>number; }
let field_1=2;
const field_2=3;
export const Unit:UnitApi={ read(){ const field_1=7;return field_1+field_2; } };
const ident:typeof field_2=field_2;
field_1=4;`;
    const code = convert(source);
    assert.match(code, /export class Unit/);
    assert.doesNotMatch(code, /#field_/);
    assert.equal(run(code).Unit.read(), 10);
});

test('does not change factories, public interfaces, or computed registrations', () => {
    for (const source of [
        'interface AApi {v:number} export const A=():AApi=>({v:1});',
        'export interface AApi {v:number} export const A:AApi={v:1};',
        'interface AApi {v:number} export const A:AApi={["v"]:1};'
    ])
        assert.equal(convert(source), source);
});
