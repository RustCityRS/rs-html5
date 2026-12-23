import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { recoverTypes } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

function recover(files) {
    const sources = new Map(Object.entries(files));
    recoverTypes(sources);
    for (const [name, text] of sources) {
        const js = (source) =>
            ts.transpileModule(source, {
                compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext, verbatimModuleSyntax: true }
            }).outputText;
        assert.equal(js(text), js(files[name]), 'runtime changed in ' + name);
    }
    return Object.fromEntries(sources);
}

test('rebind array copies before checking later element stores and optional values', () => {
    const result = recover({
        'item.ts': `
            class Item {
                ops: (string | null | undefined)[] | null = null;
                copy(values: (string | null | undefined)[], label?: string) {
                    this.ops = values.slice(0) as (string | null | undefined)[] | null;
                    this.ops![4] = label as string;
                }
                required(values: string[], label?: string) {
                    values[4] = label as string;
                }
            }
        `
    })['item.ts'];
    assert.match(result, /this\.ops = values\.slice\(0\);\s*this\.ops\[4\] = label;/);
    assert.match(result, /values\[4\] = label as string;/);
});

test('use an existing class method without importing its private parameter or exposing an untyped prototype', () => {
    const files = recover({
        'renderer.ts': `
            interface PrivateOptions { flags: number }
            export interface Renderer { render(o: PrivateOptions): void }
            class RendererImpl { render(o: PrivateOptions): void {} }
            export const Renderer = RendererImpl as new () => Renderer;
        `,
        'scene.ts': `
            import { Renderer } from './renderer';
            declare const views: Renderer[];
            type Render = NonNullable<typeof views[number]>['render'];
            function invoke(render: Render) { render({flags: 0}); }
        `
    });
    assert.doesNotMatch(files['renderer.ts'], /as new/);
    assert.match(files['renderer.ts'], /readonly prototype: Renderer/);
    assert.match(files['scene.ts'], /type Render = typeof Renderer\.prototype\.render;/);
    assert.doesNotMatch(files['scene.ts'], /PrivateOptions|\['render'\]/);
});

test('leave plain numeric reads, decoder locals and error handling intact', () => {
    const source = `
        interface Packet { g1(): number; }
        function decode(packet: Packet, next: (current: number, prior: number) => void) {
            let g = -1;
            while (true) {
                const e = packet.g1();
                if (e === undefined) { throw new Error('end ' + g); break; }
                if (e === 0) break;
                next(e, g);
                g = e;
            }
        }
    `;
    assert.equal(recover({ 'reader.ts': source })['reader.ts'], source);
});

test('a concrete list result reaches wrappers through the null guard, including optional parameters', () => {
    const result = recover({
        'entry.ts': `
            class ItemModel { vertices = 1; }
            class Owner { name = ''; }
            class Entry {
                constructor(private source: () => Entry | null) {}
                item(other: boolean): unknown {
                    if (other) return this.source();
                    return this;
                }
                create(owner?: Owner): ItemModel | null { return owner ? new ItemModel() : null; }
                wrap(other: boolean, owner: unknown): unknown {
                    const entry = this.item(other);
                    if (entry === null) return null;
                    return (entry! as typeof entry & { create: (arg0: Owner | undefined) => unknown }).create(owner as Owner | undefined);
                }
            }
        `
    })['entry.ts'];
    assert.match(result, /item\(other: boolean\): Entry \| null/);
    assert.match(result, /wrap\(other: boolean, owner\?: Owner\): ItemModel \| null/);
    assert.doesNotMatch(result, /\bas\b/);
});

test('a registry returning its input preserves the registered type through the published method and constants', () => {
    const result = recover({
        'registry.ts': `
            interface Entry { getID(): number; lookup(): string; }
            interface Small { getID(): unknown; }
            interface Registry { add: (value: Entry) => { getID(): unknown }; }
            const base: Registry = { add (item: Small) { return item; } };
            const table = base as Registry & { entry: { getID(): unknown } };
            declare const item: Entry;
            table.entry = table.add (item);
        `
    })['registry.ts'];
    assert.match(result, /add: \(value: Entry\) => Entry/);
    assert.match(result, /Registry & \{ entry: Entry/);
});

test('a required provider option flows through a captured list getter without a local stand-in', () => {
    const result = recover({
        'Js5ResourceProvider.ts': `
            interface Packet { g1(): number; }
            interface Service {
                getFile: (archive: number, group: number, file: number, how: number, priority: number, force: boolean) => Packet | null;
            }
            export const Js5ResourceProvider: Service = {
                getFile: () => null
            };
        `,
        'List.ts': `
            interface Options { js5ResourceProvider: unknown; }
            interface LocalReader { getFile: (...args: number[]) => unknown; }
            export interface List { source: () => null | { getFile: (...args: number[]) => unknown }; }
            export const List = (options: Options) => {
                let provider: LocalReader | null = null;
                const api = { source() { return provider; } } as List;
                if (options.js5ResourceProvider !== null) {
                    (provider as LocalReader | null | {} | undefined) = options.js5ResourceProvider;
                } else { throw new Error('missing'); }
                return api;
            };
        `
    });
    assert.match(result['List.ts'], /source: \(\) => typeof Js5ResourceProvider/);
    assert.match(result['List.ts'], /js5ResourceProvider: typeof Js5ResourceProvider/);
    assert.doesNotMatch(result['List.ts'], /LocalReader/);
    assert.match(result['Js5ResourceProvider.ts'], /force\?: boolean/);
});

test('a successful indexed lookup determines the fallback and result on the implementation and its API', () => {
    const sources = new Map([
        [
            'lookup.ts',
            `
            interface Options {
                entries: Record<number, string | number> | null;
                read(key: number, fallback: unknown): unknown;
            }
            class OptionsImpl {
                read(this: Options, key: number, fallback: unknown): unknown {
                    if (this.entries === null) return fallback;
                    const value = this.entries[key];
                    if (value === undefined) return fallback;
                    return value;
                }
            }
            const items: (number | string | undefined)[] = [];
            const lookup = (key: number, other: unknown): unknown => items[key] ?? other;
            function old(key: number, value: number): string | number { return items[key] ?? value; }
        `
        ]
    ]);
    recoverTypes(sources);
    const result = sources.get('lookup.ts');
    assert.match(result, /return this\.entries\?\.\[key\] \?\? fallback;/);
    assert.equal(result.match(/fallback: string \| number\): string \| number/g)?.length, 2);
    assert.match(result, /other: string \| number\): string \| number/);
    assert.match(result, /value: string \| number\): string \| number/);
});

test('fallback inference preserves incompatible callers, separate sentinels, opaque tables and alternate return paths', () => {
    const source = `
        const entries: (string | number | undefined)[] = [];
        const unknowns: unknown[] = [];
        function sentinel(key: number, other: false) { return entries[key] ?? other; }
        function opaque(key: number, other: unknown): unknown { return unknowns[key] ?? other; }
        function dynamic(key: number, other: unknown): unknown {
            if (key < 0) return {};
            return entries[key] ?? other;
        }
        function observed(key: number, other: unknown): unknown { return entries[key] ?? other; }
        observed(1, false);
    `;
    assert.equal(recover({ 'lookup.ts': source })['lookup.ts'], source);
});

test('forwarded decoder inputs follow their producer through a union of handlers and reuse the imported identity', () => {
    const files = recover({
        'Reader.ts': 'export class Reader { readByte() { return 1; } readText() { return "text"; } }',
        'Other.ts': 'export class Other { readByte() { return 1; } }',
        'handlers.ts': `
            interface FirstArg1 { readByte: () => number; }
            interface SecondArg1 { readText: () => string; }
            interface OuterArg1 { readText: () => string; readByte: () => number; }
            class First { decode(r: FirstArg1) { return r.readByte(); } }
            class Second { decode(r: SecondArg1) { return r.readText(); } }
            export function forward(r: OuterArg1, handler: First | Second) { return handler.decode(r); }
        `
    });
    const result = files['handlers.ts'];
    assert.doesNotMatch(result, /Arg1/);
    assert.equal(result.match(/r: Reader\b/g)?.length, 3);
    assert.equal(result.match(/import type \{ Reader \}/g)?.length, 1);
    assert.doesNotMatch(result, /Other/);
});

test('typed producer arguments resolve a shared member set, while conflicting and literal inputs stay structural', () => {
    const files = recover({
        'Readers.ts': `
            export class ByteSource { tag=1; read() { return 1; } }
            export class TextSource { mode=1; read() { return 2; } }
        `,
        'input.ts': `
            import { ByteSource, TextSource } from './Readers';
            interface KnownArg1 { read: () => number }
            interface SharedArg1 { read: () => number }
            interface LiteralArg1 { read: () => number }
            const use = (a: KnownArg1) => a.read();
            const shared = (a: SharedArg1) => a.read();
            const literal = (a: LiteralArg1) => a.read();
            const bytes = new ByteSource();
            export const values = [use(bytes), shared(bytes), shared(new TextSource()), literal({ read: () => 3 })];
        `
    });
    const result = files['input.ts'];
    assert.doesNotMatch(result, /KnownArg1|import type/);
    assert.match(result, /a: ByteSource/);
    assert.match(result, /a: SharedArg1/);
    assert.match(result, /a: LiteralArg1/);
});

test('publish an actual factory result and reject a contradictory method signature independently', () => {
    const files = recover({
        'Inventory.ts': `
            interface InventoryApi { getItem: () => number; getSize: () => number; }
            export const Inventory = () => {
                const api: InventoryApi = { getItem: () => 1, getSize: () => 2 };
                return api;
            };
        `,
        'input.ts': `
            interface ItemArg1 { getItem: () => number; getSize: () => number; }
            interface OtherArg1 { getSize: () => string; getItem: () => number; }
            export const size = (item: ItemArg1): number => item.getSize();
            export const other = (arg: OtherArg1): string => arg.getSize();
        `
    });
    assert.match(files['Inventory.ts'], /export interface Inventory /);
    assert.match(files['input.ts'], /item: Inventory/);
    assert.match(files['input.ts'], /arg: OtherArg1/);
    assert.doesNotMatch(files['input.ts'], /\bas\b|\bany\b|\bunknown\b/);
});
