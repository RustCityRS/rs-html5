import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { compiler } = await import('./nominal.mjs');
const { lateRecords } = await import('./late-records.mjs');
const { applyEdits, ts } = await import('./compiler.mjs');

function convert(src) {
    const files = new Map([['Source.ts', src]]);
    const inspect = compiler(files);
    const run = () => {
        const { program, files, diagnostics } = inspect();
        assert.deepEqual(
            diagnostics.map((d) => d.messageText),
            []
        );
        return lateRecords(program, files, ({ node, candidate }) => ({ edits: [[node.getStart(), node.end, candidate.name]] }));
    };
    const out = applyEdits(
        src,
        run().flatMap((g) => g.edits)
    );
    files.set('Source.ts', out);
    assert.equal(run().length, 0);
    const js = (text) => ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(js(out), js(src));
    return out;
}

test('a concrete store determines the type of the optional record field, preserving nulls', () => {
    const out = convert(`
        export class Item { count(){return 2} }
        const row:{x:number}={x:1};
        (row as typeof row & {item:unknown}).item=null;
        (row as typeof row & {item:unknown}).item=new Item();
        (row as typeof row & {item:{count:()=>number}}).item.count();`);
    assert.match(out, /item\?: Item \| null/);
    assert.doesNotMatch(out, / as /);
});

const lookup = `
    export class Item {count(){return 2} title(){return 'one'}}
    export function display(value:unknown){
        const row:{x:number;}={x:1};
        (row as typeof row & {item:unknown}).item=value;
        if((row as typeof row & {item:unknown}).item===null)return;
        (row as typeof row & {total:unknown}).total=(row as typeof row & {item:{count:()=>unknown}}).item.count();
        (row as typeof row & {item:{title:()=>unknown}}).item.title();
        return (row as typeof row & {total:number}).total;
    }`;

test('opaque stores remain unknown while real method returns determine dependent fields', () => {
    const out = convert(lookup);
    assert.match(out, /item\?: unknown/);
    assert.match(out, /total\?: number/);
    assert.match(out, /row.item as Item/);
    assert.doesNotMatch(out, /as typeof/);
});

test('competing receivers do not choose a method owner', () => {
    const out = convert(lookup + 'export class Other extends Item {}');
    assert.doesNotMatch(out, /row.item as (?:Item|Other)/);
    assert.match(out, /total\?: unknown/);
});

test('conflicting assignments, aliases and read-only views stay unchanged', () => {
    const input = `
        const row:{}={};
        (row as typeof row & {item:unknown}).item=3;
        (row as typeof row & {item:unknown}).item='text';
        const copy=row;
        (copy as typeof copy & {id:unknown}).id=9;
        export const a=(row as typeof row & {other:number}).other;`;
    assert.equal(convert(input), input);
});
