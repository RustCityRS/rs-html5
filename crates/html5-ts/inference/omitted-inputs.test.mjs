import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { compiler } = await import('./nominal.mjs');
const { omittedInputs } = await import('./omitted-inputs.mjs');
function transform(src) {
    const sources = new Map([['Client.ts', src]]);
    const inspect = compiler(sources);
    const { program, files } = inspect();
    const edits = omittedInputs(program, files).flatMap((group) => group.edits);
    const text = applyEdits(src, edits);
    sources.set('Client.ts', text);
    const result = inspect();
    assert.deepEqual(
        result.diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
    return text;
}

test('follows a guarded record to a real method and removes both assertions', () => {
    const result = transform(`class Surface { flush(force:boolean) { if(!force)return; } }
function update(job:{surface:Surface}|undefined){
 if(job!==undefined){
    ((job as {surface:{flush:unknown}}).surface.flush as ()=>void)();
    (job.surface.flush as ()=>void)();
 }
}`);
    assert.match(result, /flush\(force\?:boolean\)/);
    assert.doesNotMatch(result, / as /);
    assert.equal(result.match(/job.surface.flush\(\)/g).length, 2);
});

test('requires safe use of every omitted argument and preserves unresolved receivers', () => {
    const text = `class Surface { flush(n:number){ return n*2; } }
 function update(job:{surface:Surface}, other:unknown){
   (job.surface.flush as ()=>number)();
   (other as {flush:()=>void}).flush();
 }`;
    assert.equal(transform(text), text);
});

test('leaves supplied arguments in place and ignores shadowed parameter names', () => {
    const result = transform(`class Handler {
    send(id:number,force:boolean) {
       const local=(force:number)=>force*3;
       if(id&&!force)return;
    }
 }
 const h=new Handler();
 (h.send as (id:number)=>void)(3);`);
    assert.match(result, /send\(id:number,force\?:boolean\)/);
    assert.match(result, /h.send\(3\)/);
});

test('retains a required parameter guarded by a throw', () => {
    const source = `class Owner { send(force:boolean){ if (!force) throw new Error(); } }
    const owner = new Owner();
    (owner.send as () => void)();`;
    assert.equal(transform(source), source);
});
test('synchronize optional flags on an assigned function with its callable signature', async () => {
    const { installedFlags } = await import('./omitted-inputs.mjs');
    const source = `const api={} as {size:(s:string,wide:boolean)=>number; check:(s:string,wide:boolean)=>number};
 api.size=(s,wide:boolean)=>s.length+(wide?1:0);
 api.check=(s,wide:boolean)=>{if(!wide)throw new Error();return s.length;};
 const a=(api.size as ((s:string)=>number)&typeof api.size)('a');
 const b=(api.check as ((s:string)=>number)&typeof api.check)('b');`;
    const sources = new Map([['src.ts', source]]),
        inspect = compiler(sources);
    const { program, files } = inspect();
    const next = applyEdits(
        source,
        installedFlags(program, files).flatMap((g) => g.edits)
    );
    sources.set('src.ts', next);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    assert.match(next, /api.size=\(s,wide\?:boolean\)/);
    assert.doesNotMatch(next, /api.size as/);
    assert.match(next, /api.check as/);
});
