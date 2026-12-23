import assert from 'node:assert/strict';
import { test } from 'node:test';
import { basename } from 'node:path';
import './test-compiler.mjs';

const { ts } = await import('./compiler.mjs');
const { identities } = await import('./identities.mjs');
const { origins } = await import('./origins.mjs');

function inferred(modules) {
    const options = {
        strict: true,
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        types: []
    };
    const host = ts.createCompilerHost(options, true);
    const { readFile, fileExists } = host;
    host.readFile = (file) => modules[basename(file)] ?? readFile(file);
    host.fileExists = (file) => Object.hasOwn(modules, basename(file)) || fileExists(file);
    const program = ts.createProgram(Object.keys(modules), options, host);
    const files = Object.keys(modules).map((f) => program.getSourceFile(f));
    const checker = program.getTypeChecker();
    const result = origins(checker, files, identities(checker, files));
    return Object.fromEntries([...result].map(([type, sources]) => [checker.typeToString(type), [...sources].map((s) => s.name).sort()]));
}

test('an array filled by a factory crosses a cast call and a closure before use in a different module', () => {
    const modules = {
        'caller.ts': `
            import { create } from './source';
            declare const view: { load(values: unknown[]): void; update(): void };
            const values = new Array<unknown>(2);
            values[0]=create();
            (view.load as ((entries: typeof values)=>void) & typeof view.load)(values);
        `,
        'source.ts': `
            interface ElementApi { tint: number }
            export const create=():ElementApi=>({tint:0});
        `,
        'model.ts': `
            interface ModelApi { load(values:number[]):void; update():void; }
            declare const view: { draw(n:unknown):void; show():void };
            const empty = -1;
            export const model=():ModelApi=>{
                let slots: number[] | undefined, saved=empty;
                const api = {
                    load(values:number[]){slots=values; saved=empty;},
                    update(){
                        if(!slots)return;
                        if(saved!==empty){slots[0]=saved;}
                        saved=slots[1];
                        let entry:number|undefined=undefined;
                        entry=slots[0];
                        view.draw(entry);
                    }
                } as ModelApi;
                return api;
            };
        `,
        'target.ts': `
            interface DrawArg1 { tint: number }
            interface OtherArg1 { tint: number }
            export class Renderer { draw(input:DrawArg1){} show(){} }
            export class Other { draw(input:OtherArg1){} }
        `
    };
    assert.deepEqual(inferred(modules), { DrawArg1: ['create'] });
    assert.deepEqual(inferred({ ...modules, 'model.ts': modules['model.ts'].replace('if(saved!==empty)', '') }), {});
    assert.deepEqual(
        inferred({ ...modules, 'target.ts': modules['target.ts'].replace('draw(input:OtherArg1){}', 'draw(input:OtherArg1){} show(){}') }),
        {}
    );
});

test('exact class identities disambiguate same-name methods and conflicting writes prevent promotion', () => {
    const source = `
        interface Arg1 { tint: number }
        interface OtherArg1 { tint: number }
        export class Element { tint=1; }
        export class Target { draw(input:Arg1){} }
        export class Other { draw(input:OtherArg1){} }
        const target=new Target();
        const values:unknown[]=[];
        values.push(new Element());
        const alias=values;
        target.draw(alias[0] as Arg1);
    `;
    assert.deepEqual(inferred({ 'worker.ts': source }), { Arg1: ['Element'] });
    const readOriginal = source.replace('alias[0]', 'values[0]');
    assert.deepEqual(inferred({ 'worker.ts': readOriginal + 'alias[1]=0;' }), {});
    assert.deepEqual(inferred({ 'worker.ts': source.replace('target.draw', '(target as unknown as Other).draw') }), { Arg1: ['Element'] });
    for (const write of ['values[1]=0;', 'values.push({tint:0});', 'target.draw({tint:0});', 'target.draw(0 as unknown as Arg1);']) {
        assert.deepEqual(inferred({ 'worker.ts': source + write }), {}, write);
    }
});
