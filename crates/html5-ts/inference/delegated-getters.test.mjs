import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { compiler } = await import('./nominal.mjs');
const { delegatedGetters } = await import('./delegated-getters.mjs');
const { applyEdits, ts } = await import('./compiler.mjs');

const base = `
    export interface Parent {
        read():unknown;
        data:{x:number;y:number}|null;
    }
    export const Parent=function(this:Parent,value:unknown){
        this.data=null;
        if(value!==undefined){this.data=value as {x:number;y:number}|null}
        else{throw Error()}
    } as {prototype:Parent; (this:Parent,value:unknown):void};
    export class Methods {
        read(this:Parent):unknown {return this.data}
    }
    export function forward(self:Parent,fn:typeof Parent,input:unknown){fn.call(self,input)}
`;
const child = `
    import { Parent, forward } from './base';
    export class Point {x=1;y=2;sum(){return this.x+this.y}}
    export class Child {
        data!: {x:number;y:number}|null;
        read!: typeof Parent.prototype.read;
        constructor(value:unknown){forward(this,Parent,value)}
        show(){return (this.read() as {sum:()=>number}).sum()}
    }
`;
const calls = `
    import {Child,Point} from './child';
    export const obj=new Child(new Point());
`;
function convert(inputs = calls, parent = base, source = child) {
    const files = new Map([
        ['base.ts', parent],
        ['child.ts', source],
        ['calls.ts', inputs]
    ]);
    const inspect = compiler(files);
    const run = () => {
        const { program, files, diagnostics } = inspect();
        assert.deepEqual(
            diagnostics.map((d) => d.messageText),
            []
        );
        return delegatedGetters(program, files, ({ node, candidate }) => ({
            file: node.getSourceFile(),
            edits: [[node.getStart(), node.end, candidate.name]]
        }));
    };
    const out = applyEdits(
        source,
        run().flatMap((g) => g.edits)
    );
    files.set('child.ts', out);
    assert.equal(run().length, 0);
    const js = (text) => ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(js(out), js(source));
    return out;
}

test('a delegated immutable getter follows all concrete calls across modules', () => {
    const out = convert();
    assert.match(out, /read!: \(\) => Point/);

    assert.match(out, /constructor\(value:Point\)/);
});

test('nullable or competing construction sites prevent specialization', () => {
    assert.equal(convert(calls + 'new Child(null);'), child);
    assert.equal(convert(calls + 'new Child({x:1,y:2});'), child);
});

test('a setter on the parent or a later write to the child prevents specialization', () => {
    const mutable = base.replace('read(this:Parent)', 'clear(this:Parent){this.data=null} read(this:Parent)');
    assert.equal(convert(calls, mutable), child);
    assert.equal(convert(calls + 'obj.data=null;'), child);
    assert.equal(convert(calls + 'export function clear(p:import("./base").Parent){p.data=null}'), child);
    const changed = child.replace('forward(this,Parent,value)', 'value=null;forward(this,Parent,value)');
    assert.equal(convert(calls, base, changed), changed);
});
