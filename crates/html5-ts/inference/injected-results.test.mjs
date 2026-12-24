import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { injectedReturnTypes } = await import('./injected-results.mjs');

function discover(extra = '', writes = '') {
    const input = new Map([
        [
            'factory.ts',
            `
        class ItemImpl { constructor(readonly id:number){} }
        export type Item=ItemImpl;
        export const create=(id:number)=>new ItemImpl(id);
        export class Other { text=''; }
        export const another=()=>new Other();
        `
        ],
        [
            'registry.ts',
            `
        let build: (id:number)=>unknown;
        export class Registry {
            static setup(options:{make:unknown; missing:boolean}){
                build=options.make as (id:number)=>unknown;
                ${writes}
            }
            static read(id:number):unknown{return build(id);}
            static indirect(id:number):unknown{const v=build(id);return v;}
            static branching(id:number):unknown{if(id===0)return null;return build(id);}
            static shadowed(build:()=>unknown):unknown{return build();}
        }
        `
        ],
        [
            'caller.ts',
            `
        import {Registry as R} from './registry';
        import {create,another} from './factory';
        (R.setup as ((config:unknown)=>void)&typeof R.setup)({make:create,missing:false});
        ${extra}`
        ]
    ]);
    const { program, files, diagnostics } = compiler(input)();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    return [...injectedReturnTypes(program, files)].map(([method, candidate]) => [method.name.text, candidate.name]);
}

test('link only direct returns to the public result of a supplied factory', () => {
    assert.deepEqual(discover('const make=create; R.setup({make,missing:true});'), [['read', 'Item']]);
});

test('skip conflicting registrations, opaque inputs and replaced callback bindings', () => {
    assert.deepEqual(discover('R.setup({make:another,missing:true});'), []);
    assert.deepEqual(discover('const install=R.setup; install({make:another,missing:true});'), []);
    assert.deepEqual(discover('R.setup({make:undefined,missing:false});'), []);
    assert.deepEqual(discover('', 'build=()=>true;'), []);
});
