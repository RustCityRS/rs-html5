import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { completedResults } = await import('./completed-results.mjs');
const { applyEdits, ts } = await import('./compiler.mjs');
const fixture = `
const status={success:1};
export interface Task {
    payload:unknown;
    code:number;
    value():unknown;
    ok():boolean;
    finish(code:number,payload:unknown):void;
    decode():never;
}
export const Task=function(this:Task){} as {new():Task; (this:Task):void};
class Methods {
    value(this:Task):unknown {return this.payload}
    ok(this:Task):boolean {return this.code===status.success}
    finish(this:Task,code:number,payload:unknown){this.code=code;this.payload=payload}
}
class Relay {
    accept(task:Task,code:number,data:unknown){task.finish(code,data)}
    send(task:Task,other:Task) {
        const item=task.decode();
        this.accept(task,status.success,item);
    }
}
class Message { id=0 }
const Base:new()=>Omit<Task,'decode'>=Task;
class Request extends Base {decode():Message{return new Message()}}
function read(job:Request){
    let out:unknown;
    if(!job.ok()){return null}
    out=job.value();
    return out;
}
`;
function refine(src) {
    const input = new Map([['trial.ts', src]]);
    const inspect = compiler(input);
    const checked = inspect();
    assert.deepEqual(
        checked.diagnostics.map((d) => d.messageText),
        []
    );
    const edits = completedResults(checked.program, checked.files).flatMap((g) => g.edits);
    const text = applyEdits(src, edits);
    input.set('trial.ts', text);
    const result = inspect();
    assert.deepEqual(
        result.diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
    const js = (code) => ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(js(text), js(src));
    return text;
}
test('propagate the concrete decoder through the completion method and preserve the empty state', () => {
    const out = refine(fixture);
    assert.match(out, /Task<Message>/);
    assert.match(out, /value\(\):TResult \| undefined/);
    assert.match(out, /out=job.value\(\)!/);
    assert.equal(refine(out), out);
});
test('do not propagate across a different receiver or assert presence without the success guard', () => {
    const src = fixture.replace('accept(task,status.success', 'accept(other,status.success');
    assert.equal(refine(src), src);
    assert.doesNotMatch(refine(fixture.replace('if(!job.ok()){return null}', '')), /job.value\(\)!/);
});
