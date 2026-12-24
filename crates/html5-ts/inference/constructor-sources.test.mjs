import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits } = await import('./compiler.mjs');
const { constructorSources } = await import('./constructor-sources.mjs');
const { constructorCasts } = await import('./constructor-casts.mjs');

const fixture = `
export class Override {
    key(){return 1;}
    values(){return [1];}
}
export class Source {
    data:Int32Array | null=null;
    values(){return this.data;}
    start(o:{key:()=>number}){
        if(this.data === null) return;
        if(o!==undefined)o.key();
        return new (Job as (new (s:Source,x:typeof o)=>Job)&typeof Job)(this,o);
    }
}
export class Job {
    data:{values:()=>number[]};
    options:{values:()=>unknown};
    constructor(s:{values:()=>number[]},o:Override);
    constructor(s:{values:()=>number[]},o:{values:()=>unknown}){
        this.data=s;
        this.options=o;
    }
    first(){const list=this.data.values();return list[0];}
}`;
function transform(source) {
    const files = new Map([['file.ts', source]]);
    const inspect = compiler(files);
    const replace = ({ node, candidate }) => ({ edits: [[node.getStart(), node.end, candidate.name]] });
    for (const pass of [constructorSources, constructorCasts]) {
        const before = inspect();
        assert.deepEqual(
            before.diagnostics.map((d) => d.messageText),
            []
        );
        const changes = pass(before.program, before.files, replace);
        source = applyEdits(
            source,
            changes.flatMap((g) => g.edits)
        );
        files.set('file.ts', source);
    }
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return source;
}
test('bind a captured caller and concrete overload through a previously structural constructor', () => {
    const out = transform(fixture);
    assert.match(out, /start\(o:Override \| undefined\)/);
    assert.match(out, /new Job\(this,o\)/);
    assert.match(out, /data:Source/);
    assert.match(out, /options:Override \| undefined/);
    assert.match(out, /this.data.values\(\)!/);
});
test('keep multiple construction sites independent', () => {
    const other = fixture + '\nnew Job({values:()=>[]},new Override());';
    assert.equal(transform(other), other);
});
