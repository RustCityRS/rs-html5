import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { archiveResults } = await import('./archive-results.mjs');

function recover(id) {
    const inputs = {
        'Entry.ts': `
            export interface Entry {
                getID: () => number;
                read: () => number; set: (amount: number) => void;
                rank: () => number;
                write: (amount: number) => void;
            }
            export const Entry = (id: number) => {
                let capacity: number;
                let size: number;
                const rank = 2;
                const api: Entry = {
                    getID() { return id; },
                    rank() { return rank; },
                    read(): number { return size; }, set(amount: number) { size = amount; },
                    write(amount: number): void { capacity = amount; }
                };
                return api;
            }
        `,
        'Set.ts': `
            import type { Entry } from './Entry';
            export interface Table {
                add: (item: Entry) => Entry;
                getByID: (id: number) => unknown;
                first: () => unknown;
                next: () => unknown;
            }
            export const Table = () => {
                const entries: unknown[] = [];
                let index = 0;
                const api: Table = {
                    add(item: Entry) { entries[item.getID()] = item; return item; },
                    getByID(id: number) { return entries[id]; },
                    first() { index = 0; return api.next(); },
                    next() { return entries[index++]; }
                };
                return api;
            }
        `,
        'Js5Archive.ts': `
            import { Table } from './Set';
            import { Entry } from './Entry';
            interface Cursor { read(): unknown; write(value: number | undefined): void; rank(): number }
            const table = Table() as ReturnType<typeof Table> & { firstRecord: Entry };
            table.firstRecord = table.add(Entry(7));
            if ((table.getByID(${id}) as {read(): unknown}).read() === undefined) {}
            for (let item: Cursor | undefined = table.first() as Cursor | undefined; item !== undefined; item = table.next() as Cursor | undefined) {
                item.write(undefined);
                if (item === table.firstRecord || item.read() === undefined) { continue; }
                if (item.rank() !== 1) { item.write(Math.floor((item.read() as number) * 2)); }
            }
        `
    };
    const files = new Map(Object.entries(inputs).map(([key, text]) => [resolve(key).replaceAll('\\', '/'), text]));
    const options = {
        strict: true,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        target: ts.ScriptTarget.ESNext,
        skipLibCheck: true,
        types: [],
        lib: ['lib.esnext.d.ts']
    };
    const host = ts.createCompilerHost(options, true);
    const { readFile, fileExists } = host;
    host.readFile = (file) => files.get(file) ?? readFile(file);
    host.fileExists = (file) => files.has(file) || fileExists(file);
    function compile() {
        const program = ts.createProgram([...files.keys()], options, host);
        assert.deepEqual(
            ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
            []
        );
        return program;
    }
    const program = compile();
    const changes = archiveResults(
        program,
        [...files.keys()].map((f) => program.getSourceFile(f))
    );
    for (const { file, edits } of changes) files.set(file.fileName, applyEdits(file.text, edits));
    compile();
    return [...files.values()];
}

test('keep general registry reads sparse and use registered IDs without assertions', () => {
    const [entry, table, archive] = recover(7);
    assert.match(entry, /read\(\): number \| undefined/);
    assert.match(table, /entries: \(Entry \| undefined\)\[\]/);
    assert.match(table, /getByID: \(id: number\) => Entry \| undefined/);
    assert.match(archive, /table\.getByID\(7\)\.read\(\)/);
    assert.match(archive, /const minimumSize = item\.read\(\)/);
    assert.doesNotMatch(archive, /as number|as Cursor|interface Cursor/);
    assert.doesNotMatch(recover(8)[2], /getByID\(id: 8\)/);
});
