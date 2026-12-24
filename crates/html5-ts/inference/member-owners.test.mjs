import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { finishValues } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

function refine(files) {
    const sources = new Map(Object.entries(files));
    finishValues(sources);
    const js = (text) =>
        ts.transpileModule(text, {
            compilerOptions: {
                module: ts.ModuleKind.ESNext,
                target: ts.ScriptTarget.ESNext,
                verbatimModuleSyntax: true
            }
        }).outputText;
    for (const [file, text] of sources) assert.equal(js(text), js(files[file]), file);
    return Object.fromEntries(sources);
}

const meter = `export class Meter {
    // 42 obf: task.m.x
    offset() { return 1; }
    // 42 obf: task.m.y
    length() { return 2; }
    calibrate() {}
}`;
const keys = `{
    // 42 obf: task.x
    offset: () => number;
    // 42 obf: task.y
    length: () => number;
}`;

test('bind mapped members to the owning export and its value side by original identity', () => {
    const result = refine({
        'meter.ts': meter,
        'other.ts': meter.replace('Meter', 'Gauge').replaceAll('task.m.', 'task.different.z'),
        'catalogue.ts': `export class Catalogue {
            // 42 obf: task.m.a
            static search() { return 2; }
        }`,
        'logger.ts': `export const Logger = {
            // 42 obf: task.s.b
            write() {}
        }`,
        'use.ts': `export function sample(device: ${keys}, catalogue: {
            // 42 obf: task.a
            search: () => number;
        }, logger: {
            // 42 obf: task.b
            write: () => void;
        }) { logger.write(); return catalogue.search() + device.offset(); }`
    })['use.ts'];
    assert.match(result, /device: Meter, catalogue: typeof Catalogue, logger: typeof Logger/);
    assert.match(result, /import type \{ Meter \} from '.\/meter'/);
    assert.match(result, /import type \{ Catalogue \} from '.\/catalogue'/);
    assert.match(result, /import type \{ Logger \} from '.\/logger'/);
});

test('do not choose between identical mapped owners or remove independent members', () => {
    const text = `export function read(device: ${keys}, scoped: ${keys.replaceAll('task.', 'other.')}) {return device.offset() + scoped.length();}`;
    const files = { 'meter.ts': meter, 'other.ts': meter.replace('Meter', 'Gauge').replaceAll('task.m.', 'task.n.'), 'use.ts': text };
    assert.equal(refine(files)['use.ts'], text);
});

test('remove a receiver assertion after resolving the actual nested member', () => {
    const text = `export class Container {
        item = { count() { return 2; } };
        read() { return (this as typeof this & { item: { count: () => number } }).item.count(); }
    }`;
    assert.doesNotMatch(refine({ 'container.ts': text })['container.ts'], / as /);
});

test('recover the public field type from a chained assignment to an imported class', () => {
    const result = refine({
        'service.ts': 'export class Service { static key() {return 1;} static reset() {} }',
        'manager.ts': `import { Service } from './service';
             export class Manager { static first: {key: () => number}; static second: unknown; }
             (Manager.first as typeof Manager.first | typeof Service) =
             (Manager.second as unknown | typeof Service) = Service;`
    })['manager.ts'];
    assert.match(result, /first: typeof Service; static second: typeof Service/);
    assert.doesNotMatch(result, / as /);
});

test('a mapped consumer and the unannotated copy at its call site use the same owner', () => {
    const result = refine({
        'meter.ts': meter,
        'same.ts': meter.replace('Meter', 'Dial').replaceAll('task.m.', 'task.d.other'),
        'read.ts': `export function read(device: ${keys}) { return device.offset(); }`,
        'use.ts': `import { read } from './read';
            export function measure(device: unknown) {
                return read(device as { offset: () => number; length: () => number });
            }`
    });
    assert.match(result['read.ts'], /read\(device: Meter\)/);
    assert.match(result['use.ts'], /read\(device as Meter\)/);
});

test('a conflicting plain object caller keeps the smaller structural contract', () => {
    const text = `export function read(device: ${keys}) { return device.offset(); }
        read({offset: () => 1, length: () => 2});`;
    assert.equal(refine({ 'meter.ts': meter, 'use.ts': text })['use.ts'], text);
});

test('a const export can own mapped data fields without being a callable service', () => {
    const result = refine({
        'palette.ts': `export const palette = {
            // 7 obf: pool.catalog.bg
            background: 0,
            // 7 obf: pool.catalog.fg
            foreground: 1
        };`,
        'panel.ts': `export function difference(input: {
            // 7 obf: pool.bg
            background: number;
            // 7 obf: pool.fg
            foreground: number;
        }) { return input.foreground - input.background; }`
    });
    assert.match(result['panel.ts'], /input: typeof palette/);
});

test('a unique spelling cannot override a different script or member identifier', () => {
    const different = keys.replaceAll('task.', 'other.');
    const scoped = keys.replace('task.y', 'task.z');
    const text = `export function read(first: ${different}, second: ${scoped}) { return first.length() + second.offset(); }`;
    assert.equal(refine({ 'meter.ts': meter, 'read.ts': text })['read.ts'], text);
    const use = `export function read(input: ${keys}) {return input.length();}
        export function measure(value: unknown) {return read(value as ${different});}`;
    assert.equal(refine({ 'meter.ts': meter, 'read.ts': use })['read.ts'], use);
});

test('resolve mapped method results and parameters through the same export', () => {
    const result = refine({
        'meter.ts': meter,
        'process.ts': `export class Process {
            read(input: ${keys}): ${keys} {return input;}
        }`
    })['process.ts'];
    assert.match(result, /read\(input: Meter\): Meter/);
});

test('reuse the imported generic contract when all mapped keys and type arguments match', () => {
    const output = refine({
        'view.ts': `export class View {
            // 42 obf: pool.c.x
            data: unknown[] = [];
            // 42 obf: pool.c.y
            labels: unknown[] = [];
            extra = true;
        }`,
        'shared.ts': `export type View<A = string, B = number> = {
            // 42 obf: pool.x
            readonly data: A[];
            // 42 obf: pool.y
            readonly labels: B[];
        };`,
        'use.ts': `import type { View } from './shared';
            export function visit(view: View<string, unknown>, callback: (view: {
                // 42 obf: pool.y
                labels: unknown[];
                // 42 obf: pool.x
                data: string[];
            }) => void) { callback(view); }`
    });
    assert.match(output['use.ts'], /callback: \(view: View<string, unknown>\) => void/);
    assert.doesNotMatch(output['use.ts'], /from '.\/view'/);
});

test('a helper using only the cursor and buffer inherits the generic from its caller', () => {
    const source = `{
        // 5 obf: work.i
        index: number;
        // 5 obf: work.d
        data: number[];
    }`;
    const output = refine({
        'store.ts': `export class Store {
            // 5 obf: work.s.i
            index = 0;
            // 5 obf: work.s.d
            data = new Int16Array();
            // 5 obf: work.s.v
            items: unknown[] = [];
        }`,
        'shared.ts': `export type Store<T = string> = {
            // 5 obf: work.i
            index: number;
            // 5 obf: work.d
            data: Int16Array;
            // 5 obf: work.v
            items: T[];
        };`,
        'use.ts': `import type { Store } from './shared';
            function pop(storage: ${source}) {return storage.data[--storage.index];}
            export function read(storage: ${source.slice(0, -1)}
                // 5 obf: work.v
                items: boolean[];
            }) {return storage.items[pop(storage)];}`
    });
    assert.match(output['use.ts'], /pop\(storage: Store<boolean>\)/);
    assert.match(output['use.ts'], /read\(storage: Store<boolean>\)/);
});
