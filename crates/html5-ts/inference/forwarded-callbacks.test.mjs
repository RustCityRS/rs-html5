import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits, ts } = await import('./compiler.mjs');
const { forwardedCallbacks } = await import('./forwarded-callbacks.mjs');

function run(extra = '', body = 'invoke(7,value)') {
    const map = new Map([
        [
            'router.ts',
            `const call=(value:{pos:number},invoke:(id:number,s:{pos:number})=>void)=>{${body}};
      export class Router{static readonly route:typeof call=call;}`
        ],
        [
            'view.ts',
            `import {Router} from './router';
      type State={pos:number, values:Int32Array};
      const show=(id:number,state:{pos:number, values:number[]})=>state.values[state.pos++]=id;
      let alias: typeof Router.route; alias=Router.route;
      function update(state:State){ (alias as ((a:State,b:typeof show)=>void) & typeof alias)(state,show); }
      ${extra}`
        ]
    ]);
    const inspect = compiler(map),
        snap = inspect();
    assert.deepEqual(
        snap.diagnostics.map((d) => d.messageText),
        []
    );
    const original = map.get('view.ts');
    const next = applyEdits(
        original,
        forwardedCallbacks(snap.program, snap.files).flatMap((g) => g.edits)
    );
    map.set('view.ts', next);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    assert.equal(ts.transpile(original), ts.transpile(next));
    return next;
}
test('trace the forwarded parameter through an exported static alias', () => assert.match(run(), /show=\(id:number,state:State\)/));
test('keep the partial contract if a handler escapes or the dispatcher substitutes a different object', () => {
    assert.doesNotMatch(run('const exposed = {show};'), /show=\(id:number,state:State\)/);
    assert.doesNotMatch(run('', 'invoke(1,value);invoke(2,{pos:3})'), /show=\(id:number,state:State\)/);
    assert.doesNotMatch(run('', 'value={pos:2};invoke(3,value)'), /show=\(id:number,state:State\)/);
});
