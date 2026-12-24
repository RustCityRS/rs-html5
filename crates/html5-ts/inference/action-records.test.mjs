import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { actionRecords } = await import('./action-records.mjs');

const rows = `// 122 obf: startup.records
export const Command={
    // 122 obf: startup.records.first
    START:{key:1, priority: 2},
    AGAIN:{key:2, priority: 5},
    STOP:{key:3}
};
(Command.START as {key:number; priority:number} & {next:{key:number}}).next=Command.AGAIN;`;
const handlers = `
import {Command} from './rows';
export class Event { log(){return 8;} }
(Command.START as {key:number; priority:number} & {run:(input:Event)=>void}).run =
(Command.AGAIN as {key:number; priority:number} & {run:(input:Event)=>void}).run = (input:Event):void=>{input.log();};
`;
const caller = `
import {Command} from './rows';
const store=(payload:{entry:unknown})=>{};
let save: (item:number,v:number)=>void;
save=(item:number,v:number)=>{
   (store as ((payload:{entry:number})=>void)&typeof store)({entry:item});
};
const external:unknown=false;
const ref=Math.random()>0.8?undefined:Command.AGAIN;
(save as ((item:{key:number;priority:number},v:number)=>void)&typeof save)(Command.START,1);
(save as ((item:typeof ref,v:number)=>void)&typeof save)(ref,1);
(save as ((item:{key:number},v:unknown)=>void)&typeof save)(Command.STOP,external);
save(-2,1);
`;

function transform(files) {
    const inspect = compiler(files);
    function checked() {
        const base = inspect();
        assert.deepEqual(
            base.diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
            []
        );
        return base;
    }
    const base = checked();
    for (const { file, edits } of actionRecords(base.program, base.files)) {
        files.set([...files.keys()][base.files.indexOf(file)], applyEdits(file.text, edits));
    }
    const after = checked();
    assert.deepEqual(actionRecords(after.program, after.files), []);
    return files;
}

test('recovers rows and chained registrations without generating new runtime fields', () => {
    const files = transform(
        new Map([
            ['rows.ts', rows],
            ['handlers.ts', handlers],
            ['call.ts', caller]
        ])
    );
    const result = files.get('rows.ts');
    assert.match(result, /import type \{ Event \} from '.\/handlers';/);
    assert.match(result, /export type Command = \{[\s\S]*readonly key: number;[\s\S]*readonly priority\?: number;/);
    assert.match(result, /next\?: Command;/);
    assert.match(result, /run\?: \(arg0: Event\) => void;/);
    assert.match(result, /readonly STOP: Command;/);
    assert.match(result, /Command.START.next=Command.AGAIN;/);
    assert.match(result, /startup.records\nexport const Command/);
    assert.match(files.get('handlers.ts'), /Command.START.run =\s*Command.AGAIN.run =/);
    assert.doesNotMatch(files.get('handlers.ts'), / as /);
    const call = files.get('call.ts');
    assert.match(call, /save=\(item:Command \| -2 \| undefined,v:number\)/);
    assert.match(call, /entry:Command \| -2 \| undefined/);
    assert.match(call, /save\(Command.START,1\);/);
    assert.match(call, /save\(ref,1\);/);
    assert.match(call, /save as \(\(item:Command,v:unknown\)/);
    const emit = (src) =>
        ts.transpileModule(src, { compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext } }).outputText;
    for (const [file, text] of [
        ['rows.ts', rows],
        ['handlers.ts', handlers],
        ['call.ts', caller]
    ])
        assert.equal(emit(files.get(file)), emit(text));
});

test('leaves conflicting handler contracts and heterogeneous tables intact', () => {
    const different =
        handlers +
        `
class Other { side(){} }
(Command.STOP as {key:number} & {run:(input:Other)=>void}).run=(input:Other):void=>input.side();
`;
    for (const [table, source] of [
        [rows, different],
        [rows.replace('STOP:{key:3}', "STOP:{key:'x'}"), handlers]
    ]) {
        const files = transform(
            new Map([
                ['rows.ts', table],
                ['handlers.ts', source]
            ])
        );
        assert.equal(files.get('rows.ts'), table);
        assert.equal(files.get('handlers.ts'), source);
    }
});
