import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { fallbackDestinations, destinationResults } = await import('./fallback-destinations.mjs');
const { checkedCasts } = await import('./checked-casts.mjs');

function transform(source, pass = fallbackDestinations) {
    const sources = new Map([['file.ts', source]]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const result = applyEdits(
        source,
        pass(program, files).flatMap((g) => g.edits)
    );
    sources.set('file.ts', result);
    const next = inspect();
    assert.deepEqual(
        next.diagnostics.map((d) => d.messageText),
        []
    );
    if (pass === destinationResults) checkedCasts(sources, inspect, next);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    const emit = (s) => ts.transpileModule(s, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    const final = sources.get('file.ts');
    assert.equal(emit(final), emit(source));
    return final;
}

test('widen a destination on the actual operation shared through a property', () => {
    const text = transform(`
        type V=Float32Array|number[];
        const fill=(x:number,out?:V)=>{ if(!out) out=new Float32Array(2); out[0]=x; return out; };
        const api={fill};
        let current:V|null=null;
        function run(){ current=(api.fill as ((x:number,o:typeof current)=>V)&typeof api.fill)(3,current); }
    `);
    assert.match(text, /out\?:V \| null/);
    assert.match(text, /current=api\.fill\(3,current\)/);
});

test('group missing inputs in order without making a required argument optional', () => {
    const text = transform(`
        type V=Float32Array|number[];
        const copy=(a:V,b:V)=>{ if(!b){b=a;} b[0]=a[0]; return b; };
        const src=[1];
        (copy as ((a:V,b:null)=>V)&typeof copy)(src,null);
        (copy as ((a:V,b:undefined)=>V)&typeof copy)(src,undefined);
    `);
    assert.match(text, /b:V \| null \| undefined/);
    assert.doesNotMatch(text, / as /);
});

test('do not accept null on an undefined-only default or through an unsafe fallback', () => {
    const source = `
        type V=Float32Array|number[];
        const f=(a:V,b?:V)=>{ if(b===undefined) b=a; return b; };
        const g=(a:V,b?:V)=>{ if(!b) b=b!; return b; };
        const h=(a:V,b?:V)=>{ if(!b) b=a; return b; };
        (f as ((a:V,b:null)=>V)&typeof f)([],null);
        (g as ((a:V,b:null)=>V)&typeof g)([],null);
        (h as ((a:string,b:null)=>V)&typeof h)('bad',null);
    `;
    assert.equal(transform(source), source);
});

test('retain the concrete result of a destination operation and an in-place operation', () => {
    const text = transform(
        `
        type V=Float32Array|number[];
        const copy=(src:V,out:V)=>{out[0]=src[0];return out;};
        const norm=(src:V,out?:V)=>{if(!out)out=src;out[0]=src[0];return out;};
        let value=new Float32Array(1);
        value=copy([1],value) as Float32Array<ArrayBuffer>;
        value=norm(value) as Float32Array<ArrayBuffer>;
    `,
        destinationResults
    );
    assert.match(text, /out:T\)/);
    assert.match(text, /out\?:T \| U\)/);
    assert.doesNotMatch(text, / as /);
});

test('preserve existing broad inputs when an omitted destination allocates a concrete view', () => {
    const text = transform(
        `
        type V=Float32Array|number[];
        const make=()=>new Float32Array(1);
        const fill=(x:number,out?:V|null)=>{if(!out)out=make();out[0]=x;return out;};
        let value=new Float32Array(1);
        value=fill(1,value) as Float32Array<ArrayBuffer>;
        function run(out:V|null){out=fill(2,out);return out;}
        const other:V=fill(3);
    `,
        destinationResults
    );
    assert.match(text, /NoInfer<Float32Array<ArrayBuffer>>/);
    assert.doesNotMatch(text, / as /);
});

test('retain broad results when the destination changes or another input can be returned', () => {
    const source = `
        type V=Float32Array|number[];
        const copy=(src:V,out:V)=>{if(src.length>0)return src;return out;};
        const reset=(src:V,out:V)=>{out=src;return out;};
        let value=new Float32Array(1);
        value=copy([1],value) as Float32Array<ArrayBuffer>;
        value=reset([1],value) as Float32Array<ArrayBuffer>;
    `;
    assert.equal(transform(source, destinationResults), source);
});
