import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits } = await import('./compiler.mjs');
const { serviceProjections } = await import('./service-projections.mjs');

function transform(text) {
    const sources = new Map([['input.ts', text]]),
        inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const changes = serviceProjections(program, files, ({ node, candidate }) => ({ edits: [[node.getStart(), node.end, candidate.name]] }));
    const result = applyEdits(
        text,
        changes.flatMap((g) => g.edits)
    );
    sources.set('input.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return result;
}
const service = `
    export class Point { readonly x=0; }
    export class Projection {
        readonly save:(target:Float32Array)=>void;
        constructor(){this.save=(target:Float32Array)=>{target[0]=0;};}
        point(){ return new Point(); }
        adjust(value:unknown){ return !!value; }
    }
    export class Registry {
        static getProjection(){return new Projection();}
    }
    type State<Value=string>={readonly stack:Value[]};
    type Store={ getProjection:()=>{point:()=>unknown}|{save:(target:Float64Array)=>void}|{adjust:()=>boolean} };
    function run(state:State,store:Store){
        state.stack[0]=(store.getProjection() as {point:()=>string}).point();
        (store.getProjection() as {save:(target:Float64Array)=>void}).save(new Float64Array());
        (store.getProjection() as {adjust:()=>boolean}).adjust();
    }
`;
test('use the concrete result and keep the actual stack element and vector inputs', () => {
    const result = transform(service);
    assert.match(result, /getProjection:\(\)=>Projection/);
    assert.match(result, /state:State<string \| Point>/);
    assert.doesNotMatch(result, /as \{point:/);
    assert.equal(result.match(/target:Float32Array \| Float64Array/g)?.length, 2);
    assert.match(result, /adjust\(value\?:unknown\)/);
});

test('skip ambiguous sources, missing members and nullable returns', () => {
    for (const text of [
        service + 'export class Other {static getProjection(){return new Projection();}}',
        service.replace('return new Projection();', 'return Math.random()?new Projection():null;'),
        service.replace('|{adjust:()=>boolean} }', '|{adjust:()=>boolean}|{unrelated:()=>boolean} }')
    ]) {
        assert.equal(transform(text), text);
    }
});
