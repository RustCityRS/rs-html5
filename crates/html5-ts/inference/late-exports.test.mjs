import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { basename } from 'node:path';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { compiler } = await import('./nominal.mjs');
const { lateExports } = await import('./late-exports.mjs');

function refine(source, uses = {}) {
    const sources = new Map(Object.entries({ 'api.ts': source, ...uses }));
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const replacement = ({ node, candidate }) => ({
        file: node.getSourceFile(),
        edits: [[node.getStart(), node.end, candidate.name]],
        dependency: candidate
    });
    const changes = lateExports(program, files, replacement);
    for (const file of files) {
        const groups = changes.filter((g) => g.file === file);
        const edits = groups.flatMap((g) => g.edits);
        for (const { dependency: d } of groups)
            if (d) edits.push([0, 0, 'import type {' + d.name + "} from './" + basename(d.file.fileName, '.ts') + "';\n"]);
        sources.set(basename(file.fileName), applyEdits(file.text, edits));
    }
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return sources;
}

function run(source) {
    const compilerOptions = { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, useDefineForClassFields: false };
    const exports = {};
    runInNewContext(ts.transpileModule(source, { compilerOptions }).outputText, { exports });
    return exports;
}

test('keep closure binding, mapping comments, typed arguments, installation order and enumerable keys', () => {
    const original = `// registry
export const Book={};
let calls=0;
// entry
(Book as typeof Book & { add: (v: number) => number }).add = v=>calls+=v;
export const before=Object.keys(Book);
const first=(Book as typeof Book & { add: (v:number)=>number }).add;
const install=()=>{ first(2); return first; };
// late
(Book as typeof Book & { more: (v:number)=>number }).more=install();
`;
    const code = refine(original).get('api.ts');
    assert.match(code, /registry\nexport class Book/);
    assert.match(code, /entry\nstatic add: \(v: number\) => number/);
    assert.match(code, /static more:/);
    assert.match(code, /Book.more=install\(\)/);
    assert.doesNotMatch(code, /as typeof Book[^\n]*more/);
    for (const text of [original, code]) {
        const { Book, before } = run(text);
        assert.deepEqual([...before], ['add']);
        assert.deepEqual(Object.keys(Book), ['add', 'more']);
        assert.equal(Book.add, Book.more);
        const { more } = Book;
        assert.equal(more(3), 5);
    }
});

test('infer stored records from actual insertions across imports and preserve opaque nested constraints', () => {
    const modules = refine(
        `export const Registry={};
let values:{id:number}[]=[];
(Registry as typeof Registry & {add:(value:{id:number})=>void}).add=value=>{values.push(value);};
(Registry as typeof Registry & {read:(n:number)=>{id:number}}).read=n=>{return values[n];};
`,
        {
            'entry.ts': 'export class Item { id=1; get():unknown{return 2;} }',
            'client.ts': `import {Registry as api} from './api';
import {Item} from './entry';
(api as typeof api & {add:(arg:unknown)=>void}).add(new Item());
const n:number=(api as typeof api & {read:(n:number)=>{get:()=>number}}).read(0).get();`
        }
    );
    assert.match(modules.get('api.ts'), /let values:Item\[\]/);
    assert.match(modules.get('api.ts'), /static add: \(value:Item\)=>void/);
    assert.match(modules.get('api.ts'), /static read: \(n:number\)=>Item/);
    assert.match(modules.get('client.ts'), /api as \{read/);
});

test('leave placeholders, unrelated registrations and function metadata alone', () => {
    const before = `export const Empty={};
const other={};
(other as typeof other & {n:number}).n=42;
export const Owner={};
(Owner as typeof Owner & {name:string}).name="x";`;
    assert.equal(refine(before).get('api.ts'), before);
});
