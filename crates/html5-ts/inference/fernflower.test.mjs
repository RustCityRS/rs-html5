import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts } = await import('./compiler.mjs');
const { namingPlan, fernflower } = await import('./fernflower.mjs');

function transform(input, rows = []) {
    const options = { strict: true, types: [], target: ts.ScriptTarget.ESNext, skipLibCheck: true, lib: ['lib.esnext.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (path) => (path === 'Entry.ts' ? input : read(path));
    const program = ts.createProgram(['Entry.ts'], options, host);
    const file = program.getSourceFile('Entry.ts');
    const plan = namingPlan(rows);
    const { results, runtime } = fernflower(program, [file], plan.forScript('bootstrap'), plan.allocate);
    const output = results.get(file);
    assert.ok(output);
    host.readFile = (path) => (path === 'Entry.ts' ? output : read(path));
    const rebound = ts.createProgram(['Entry.ts'], options, host);
    assert.deepEqual(
        ts.getPreEmitDiagnostics(rebound).map((d) => d.messageText),
        []
    );
    return { output, runtime };
}

test('methods and fields retain one identity across declarations, lookups, reflection and key types', () => {
    const { output, runtime } = transform(`
        // 858 obf: bootstrap.x._abc
        export class Entry {
            _xy=42;
            _abc(z:number){ const j=this._xy; return j+z; }
        }
        type Extracted = Pick<Entry,'_abc' | '_xy'>;
        const e = new Entry();
        Object.defineProperty(e,'_xy',{value:1});
        export const values=[e._abc(1), e['_xy'], '_xy' in e, '_xy'];
    `);
    assert.deepEqual(runtime, { field_1: '_xy', method_1: '_abc' });
    assert.match(output, /method_1\(arg0:number\).*const var1=this.field_1; return var1\+arg0;/);
    assert.match(output, /Pick<Entry,'method_1' \| 'field_1'>/);
    assert.match(output, /field_2\['field_1'\], 'field_1' in field_2, '_xy'/);
    assert.match(output, /Object.defineProperty\(field_2,'field_1'/);
    assert.match(output, /858 obf: bootstrap.x._abc/);
});

test('archive class and script names resolve deterministically and explicit names survive', () => {
    const { output, runtime } = transform(
        `
        export class Class12 { _mes=1; member42=2; }
        const b = (x:Class12) => x._mes + x.member42;
        export const value=b(new Class12());
    `,
        [
            ['class', 'bootstrap.z', '', '', '', '', 'jagex7/unidentified/Class12'],
            ['class', 'bootstrap.a', '', '', '', '', 'jagex7/unidentified/Class87'],
            ['class', 'd.b', '', '', '', '', 'jagex7/unidentified/Class12'],
            ['property', 'bootstrap', '_kxr', '', '', '', '_mes']
        ]
    );
    assert.match(output, /export class class_2 \{ _mes=1; field_1=2;/);
    assert.match(output, /const method_1 = \(arg0:class_2\)/);
    assert.match(output, /method_1\(new class_2\(\)\)/);
    assert.equal(runtime.class_2, 'Class12');
    assert.equal(runtime.field_1, 'member42');
});

test('inherited and generic key constraints use the same spelling as the field', () => {
    const { output } = transform(`
        interface Base { _xy: string; _w: number }
        interface Entry extends Omit<Base, '_xy' | '_w'> { _xy: number; }
        type FactoryOption<T, K extends keyof T> = T[K];
        export type Key = FactoryOption<Entry, '_xy'>;
    `);
    assert.match(output, /extends Omit<Base, 'field_1' \| 'field_2'>/);
    assert.match(output, /FactoryOption<Entry, 'field_1'>/);
});
