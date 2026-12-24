import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler, finishServices, finishDispatch } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

function generate(files, pass = finishServices) {
    const sources = new Map(Object.entries(files));
    pass(sources);
    assert.deepEqual(
        compiler(sources)().diagnostics.map((d) => d.messageText),
        []
    );
    return sources;
}
function state(key) {
    return {
        'model.ts': `export class Pointer { read(){return 1;} }
  export interface State {
    position:number;
    words:Int32Array;
    // 44 obf: box.impl._pick
    selected:boolean;
    // 44 obf: box.impl._ptr
    cursor:Pointer;
  }`,
        'api.ts': `export type State<Item=string>={position:number;words:Int32Array;}`,
        'consumer.ts': `import type {State} from './api';
     export function first(s:State & {
        // 44 obf: box._pick
        selected:unknown;
        // 44 obf: box.${key}
        cursor:unknown;
     }){return s.selected;}
     export function second(s:State & {
        // 44 obf: box._pick
        selected:unknown;
        // 44 obf: box.${key}
        cursor:unknown;
     }){return s.cursor;}`
    };
}
test('reuse the matching state fields from their real declaration', () => {
    const files = generate(state('_ptr'));
    assert.match(files.get('api.ts'), /cursor: Pointer;/);
    assert.match(files.get('api.ts'), /import type \{ Pointer \}/);
    assert.doesNotMatch(files.get('consumer.ts'), /State &/);
});
test('do not merge fields if original keys disagree', () => {
    const files = generate(state('_other'));
    assert.match(files.get('consumer.ts'), /State &/);
});
test('method bindings retain their original owner and reject conflicting assignments', () => {
    const files = generate({
        'api.ts': `
 export class Source { static first(a:number){return a;} static second(a:string){return a;} }
 let ref:unknown;
 let conflict:unknown;
 function setup(){ ref=Source.first;conflict=Source.first;conflict=Source.second; }
 export function go(a:number){return (ref as (x:number)=>number)(a);}
 `
    });
    const text = files.get('api.ts');
    assert.match(text, /ref:typeof Source.first/);
    assert.match(text, /conflict:unknown/);
    assert.doesNotMatch(text, /ref as/);
});
