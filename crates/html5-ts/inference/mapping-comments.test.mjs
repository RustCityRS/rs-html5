import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { test } from 'node:test';
import { project } from './test-compiler.mjs';

const { mappingComments } = await import('./mapping-comments.mjs');
const { format } = createRequire(join(project, 'package.json'))('prettier');
const annotate = mappingComments({
    revision: 780,
    modules: {
        'Item.ts': {
            name: 'Item',
            owner: 'bootstrap.ts',
            locals: ['c', 'a', 'b'],
            members: { model$1: '_chp', decode: 'decode', getID: '_id', _not: '_not', first: '_first', execute: '_run' }
        },
        'Commands.ts': { name: 'Commands', owner: 'bootstrap.aa', locals: [], members: { first: '_first' } },
        'workers/e/Item.ts': {
            name: 'Item',
            owner: 'e.b',
            locals: ['c'],
            members: { model$1: '_mdl', decode: '_read', getID: '_get', _not: '_ror', first: '_f', execute: '_execute' }
        },
        'workers/e/Commands.ts': { name: 'Commands', owner: 'e.q', locals: [], members: { first: '_f' } }
    }
});

async function emit(file, body, instances) {
    return format(annotate(file, body, instances), { parser: 'typescript', tabWidth: 4, singleQuote: true, trailingComma: 'none' });
}

test('comments stay with fields, constructors and methods after formatting', async () => {
    const code = await emit(
        'Item.ts',
        `
        export interface Item { model$1: number; _not: boolean; }
        export class Item {
            constructor(x: number);
            constructor(x?: number) { this.model$1 = x ?? 0; }
            decode() { const temp = 'a._chp'; return temp; }
            getID() { return this.model$1; }
        }
    `
    );
    assert.ok(code.includes('// 780 obf: bootstrap.ts\nexport interface Item {\n    // 780 obf: bootstrap.ts._chp\n    model$1: number;'));
    assert.ok(code.includes('// 780 obf: bootstrap.ts._not\n    _not: boolean;'));
    assert.ok(code.includes('// 780 obf: bootstrap.ts\nexport class Item {\n    // 780 obf: bootstrap.ts.<init>\n    constructor('));
    assert.ok(code.includes('constructor(x: number);\n    // 780 obf: bootstrap.ts.<init>\n    constructor(x?: number)'));
    assert.ok(code.includes("}\n\n    // 780 obf: bootstrap.ts.decode\n    decode() {\n        const temp = 'a._chp';"));
    assert.ok(code.includes('}\n\n    // 780 obf: bootstrap.ts._id\n    getID()'));
});

test('worker object methods, table fields and relocated handlers keep script-local keys', async () => {
    const code = await emit(
        'workers/e/Item.ts',
        `
        const c = { model$1: 1, _not: false };
        Object.assign(c, { decode() {}, getID() { return 1; } });
        Commands.first.execute = () => {};
        c.decode = () => {};
        export const Item = c;
    `
    );
    assert.ok(code.includes('// 780 obf: e.b._mdl\n    model$1: 1,\n    // 780 obf: e.b._ror\n    _not: false'));
    assert.ok(code.includes('// 780 obf: e.b._read\n    decode() {},\n\n    // 780 obf: e.b._get\n    getID()'));
    assert.ok(code.includes('});\n\n// 780 obf: e.q._f._execute'));
    assert.ok(code.includes('// 780 obf: e.q._f._execute\nCommands.first.execute = () => {};\n\n// 780 obf: e.b._read\nc.decode'));
    assert.ok(code.includes('// 780 obf: e.b\nexport const Item = c;'));
    assert.doesNotMatch(code, /bootstrap/);
});

test('private classes preserve their local binding and callable constructor signatures', async () => {
    const code = await emit(
        'Item.ts',
        `interface ItemCInstanceConstructor {
            new (): ItemCInstance;
            (this: ItemCInstance): void;
        }
        const ItemCInstanceInitializer = function init() {};
        class ItemCInstanceMethods { getID() {} }`,
        new Map([['ItemCInstance', 'c']])
    );
    assert.equal(code.match(/\/\/ 780 obf: bootstrap\.ts\.c\.<init>/g)?.length, 3);
    assert.ok(code.includes('// 780 obf: bootstrap.ts.c\nclass ItemCInstanceMethods {\n    // 780 obf: bootstrap.ts.c._id'));
});

test('the signature for a method installed elsewhere uses only unambiguous keys from the same script', async () => {
    const main = await emit('Commands.ts', 'export interface Commands { execute(): void; }');
    const worker = await emit('workers/e/Commands.ts', 'export interface Commands { execute(): void; }');
    assert.ok(main.includes('// 780 obf: bootstrap._run\n    execute(): void;'));
    assert.ok(worker.includes('// 780 obf: e._execute\n    execute(): void;'));
});

test('blank lines separate functions without assigning archive names to host code or argument shapes', async () => {
    const host = await emit('host/Util.ts', 'function a() {} function b() {}');
    assert.equal(host, 'function a() {}\n\nfunction b() {}\n');
    const code = await emit(
        'Item.ts',
        `
        interface Options { model$1: number; }
        const a = () => {};
        const b = function b() {};
    `
    );
    assert.ok(code.includes('// 780 mapped synthetic interface\ninterface Options {\n    // 780 obf: bootstrap._chp'));
    assert.ok(code.includes('const a = () => {};\n\n// 780 obf: bootstrap.ts.b\nconst b = function b() {};'));
});
