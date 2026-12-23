import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { cacheStorage, cacheResults } = await import('./cache-results.mjs');

const storage = `
interface Stamp { key: number }
interface Store { values: unknown[] }
class Store {
    constructor() { this.values = []; }
    find(key: number): {} | null {
        const v = this.values[key];
        return v === undefined ? null : v;
    }
    put(value: Stamp, size: number, key: number): void {
        value.key = key;
        this.values[key] = value;
    }
}
class Entry {
    value = 5;
    ready() {}
    copy(): Entry { return new Entry(); }
}
`;

function compile(text) {
    const options = { strict: true, skipLibCheck: true, target: ts.ScriptTarget.ESNext, types: [], lib: ['lib.esnext.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (name) => (name.endsWith('fixture.ts') ? text : read(name));
    return ts.createProgram(['fixture.ts'], options, host);
}

function recover(text) {
    const initial = compile(text);
    const storage = cacheStorage(initial, [initial.getSourceFile('fixture.ts')]);
    text = applyEdits(
        text,
        storage.flatMap((g) => g.edits)
    );
    const program = compile(text);
    const groups = cacheResults(program, [program.getSourceFile('fixture.ts')]);
    const rewritten = applyEdits(
        text,
        groups.flatMap((g) => g.edits)
    );
    const second = compile(rewritten);
    const diagnostics = ts.getPreEmitDiagnostics(second);
    assert.deepEqual(
        diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')),
        []
    );
    assert.deepEqual(cacheResults(second, [second.getSourceFile('fixture.ts')]), []);
    return rewritten;
}

const published = `
interface Registry { read: (id:number) => {} | null; }
function create() {
    const items = new Store();
    const api = {} as Registry;
    let get: (id:number) => {} | null;
    get = (id:number) => {
        let item = items.find(id);
        if (item === null) {
            if (id < 0) return null;
            item = new Entry();
            (item as { ready: () => void }).ready();
            (items.put as ((a: typeof item, size: number, id: number) => void) & typeof items.put)(item, 1, id);
        }
        return item;
    };
    api.read = get;
    return api;
}
`;

test('a verified cache miss specializes storage, the local callback and published list signature', () => {
    const result = recover(storage + published);
    assert.match(result, /new Store<Entry>\(\)/);
    assert.match(result, /values: \(T \| null \| undefined\)\[\]/);
    assert.match(result, /read: \(id:number\) => Entry \| null/);
    assert.match(result, /let get: \(id:number\) => Entry \| null/);
    assert.match(result, /item\.ready\(\)/);
    assert.match(result, /items\.put\(item, 1, id\)/);
});

test('dictionary-backed cache avoids an array assertion and leaves insertion metadata internal', () => {
    const result = recover(storage.replace('this.values = [];', '(this.values as unknown[] | Record<number, unknown>) = {};') + published);
    assert.match(result, /values: Record<number, T \| null \| undefined>/);
    assert.match(result, /this\.values = \{\};/);
    assert.match(result, /put\(value: T, size: number, key: number\): void;/);
});

test('a nullable loader and an independent copy retain their actual return type through a getter', () => {
    const result = recover(
        storage +
            `
        interface Api { cache: () => Store; }
        const cache = new Store();
        const list = {} as Api;
        list.cache = () => { return cache; };
        declare function load(key: number): Entry | null;
        class Owner {
            id = 1;
            read(copy: boolean): unknown {
                let v = list.cache().find(this.id);
                if (v === null) {
                    v = load(this.id);
                    if (v === null) return null;
                    (list.cache() as { put: (v: {}, size: number, id: number) => void }).put(v, 1, this.id);
                }
                if (copy) {
                    const other = (v! as typeof v & { copy: () => unknown }).copy();
                    return other;
                }
                return v;
            }
        }
    `
    );
    assert.match(result, /cache: \(\) => Store<Entry>/);
    assert.match(result, /read\(copy: boolean\): Entry \| null/);
    assert.match(result, /const other = v\.copy\(\);/);
});

test('conflicting writes, receivers and keys do not narrow a cache', () => {
    for (const variant of [
        published.replace('item, 1, id);', 'item, 1, id + 1);'),
        published.replace('return api;', 'items.put({ key: 1 }, 1, 1); return api;'),
        published
            .replace('const items = new Store();', 'const items = new Store(); const other = new Store();')
            .replace('(items.put as', '(other.put as'),
        published.replace('item = new Entry();', 'item = new Entry(); item = {};')
    ]) {
        const initial = compile(storage + variant);
        const changes = cacheStorage(initial, [initial.getSourceFile('fixture.ts')]);
        const program = compile(
            applyEdits(
                storage + variant,
                changes.flatMap((g) => g.edits)
            )
        );
        assert.deepEqual(cacheResults(program, [program.getSourceFile('fixture.ts')]), []);
    }
});
