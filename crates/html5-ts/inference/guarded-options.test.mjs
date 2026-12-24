import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { finishValues } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

const setup = `export const load=(options:{
    // 9 obf: renderer.a
    blank:boolean;
    // 9 obf: renderer.b
    input:string;
}) => {
    if(options.blank === true){return 0;}
    else if(options.input !== undefined){return options.input.length;}
    else {throw new Error();}
};`;
const first = `(load as ((options:{blank:true})=>number) & typeof load)({blank:true});`;
const second = `(load as ((options:{input:string})=>number) & typeof load)({input:'loaded'});`;

function check(fn, calls) {
    const sources = new Map([
        ['factory.ts', fn],
        ['use.ts', "import {load} from './factory';\n" + calls]
    ]);
    const original = new Map(sources);
    finishValues(sources);
    const emit = (t) =>
        ts.transpileModule(t, {
            compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, verbatimModuleSyntax: true }
        }).outputText;
    for (const [p, t] of sources) assert.equal(emit(t), emit(original.get(p)), p);
    return [sources.get('factory.ts'), sources.get('use.ts')];
}

test('derive guarded input forms from the implementation and independent callers', () => {
    const [fn, use] = check(setup, first + second);
    assert.match(fn, /blank:true;\s*input\?: never;/);
    assert.match(fn, /blank\?: never;[\s\S]+input:string;/);
    assert.equal(fn.match(/obf: renderer/g)?.length, 2);
    assert.doesNotMatch(use, / as /);
    assert.match(use, /load\(\{input:'loaded'\}\)/);
});

test('a single observed form, a normal fallback or a mixed direct caller cannot establish exclusive forms', () => {
    assert.equal(check(setup, first)[0], setup);
    const ordinary = setup.replace('throw new Error();', 'return -1;');
    assert.equal(check(ordinary, first + second)[0], ordinary);
    assert.equal(check(setup, first + second + "load({blank:false,input:'both'});")[0], setup);
});
