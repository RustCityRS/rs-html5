import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { boundValues } = await import('./bound-values.mjs');

function refine(files) {
    const options = {
        strict: true,
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        skipLibCheck: true,
        types: [],
        verbatimModuleSyntax: true
    };
    const host = ts.createCompilerHost(options, true);
    const { fileExists, readFile } = host;
    const key = (p) => p.replaceAll('\\', '/').split('/').at(-1);
    host.readFile = (p) => files[key(p)] ?? readFile(p);
    host.fileExists = (p) => Object.hasOwn(files, key(p)) || fileExists(p);
    function compile() {
        const program = ts.createProgram(Object.keys(files), options, host);
        assert.deepEqual(
            ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
            []
        );
        return program;
    }
    const program = compile();
    const changes = boundValues(
        program,
        Object.keys(files).map((f) => program.getSourceFile(f))
    );
    const erase = (s) => ts.transpileModule(s, { compilerOptions: options }).outputText;
    for (const [name, text] of Object.entries(files)) {
        const groups = changes.filter((g) => key(g.file.fileName) === name);
        const imports = new Set(
            groups.filter((g) => g.dependency).map(({ dependency: d }) => 'import type { ' + d.name + " } from '" + d.path + "';\n")
        );
        files[name] =
            [...imports].join('') +
            applyEdits(
                text,
                groups.flatMap((g) => g.edits)
            );
        assert.equal(erase(files[name]), erase(text));
    }
    compile();
    return files;
}

const api = `export class Api {static measure(count:number){return count+1;}}`;
test('use a stable imported method across local aliases without touching shadowed references', () => {
    const r = refine({
        'api.ts': api,
        'use.ts': `import {Api} from './api';
        let measure:unknown;
        function setup(){measure=Api.measure;}
        export function use(){return (measure as (count:number)=>number)(1);}
        function ignore(measure:unknown){return (measure as ()=>boolean)();}`
    });
    assert.match(r['use.ts'], /let measure:typeof Api.measure/);
    assert.match(r['use.ts'], /return measure\(1\)/);
    assert.match(r['use.ts'], /measure as \(\)=>boolean/);
});
test('do not infer a type from competing writes or a shadowed import', () => {
    const text = `import {Api} from './api';
        let measure:unknown;
        function setup(v:unknown){measure=Api.measure;measure=v;}
        function use(){return (measure as (n:number)=>number)(1);}
        let other:unknown;
        function local(Api: {measure:()=>unknown}){other=Api.measure;}`;
    assert.equal(refine({ 'api.ts': api, 'use.ts': text })['use.ts'], text);
});
test('recover a shared callback input and the original owner of complementary methods', () => {
    const r = refine({
        'types.ts': `export interface State {items:Int32Array; index:number;}
            export class Item {read(){return 1;} clear(){}}
            export class Subtype extends Item {extra(){}}`,
        'api.ts': `import type {State} from './types';
            export class Api {
                static run(value:{items:number[];index:number},callback:(item:{read:()=>number},state:{items:number[];index:number})=>void) {
                    if(value.index)callback({read:()=>1,clear(){}} as {read:()=>number;clear:()=>void},value);
                    else callback({read:()=>0,clear(){}} as {read:()=>number;clear:()=>void},value);
                }
            }`,
        'use.ts': `import {Api} from './api';import type {State} from './types';
            let run:unknown;
            function start(){run=Api.run;}
            const clear=(item:{clear:()=>void},state:State)=>item.clear();
            export const visit=(state:State)=>(run as (arg:State,fn:typeof clear)=>void)(state,clear);`
    });
    assert.match(r['use.ts'], /run\(state,clear\)/);
    assert.match(r['api.ts'], /run\(value:State,callback:\(item:Item,state:State\)/);
});
test('a callback that relies on missing context fields keeps the original boundary', () => {
    const text = `import {Api} from './api';
        let run:unknown;
        function setup(){run=Api.run;}
        const visit=(value:{index:number})=>(run as (arg:unknown)=>number)(value);`;
    const output = refine({ 'api.ts': 'export class Api {static run(value:{count:number}){return value.count;}}', 'use.ts': text });
    assert.equal(output['use.ts'], text);
});
