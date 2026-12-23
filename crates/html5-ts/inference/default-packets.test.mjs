import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { defaultPackets } = await import('./default-packets.mjs');

const fixture = {
    Packet: 'export interface Packet { g1(): number }',
    Js5ResourceProvider: `
        import type { Packet } from './Packet';
        export declare const Js5ResourceProvider: { getFile(id: number): Packet | null | undefined };
    `,
    class_40: `
        interface class_40MessageEvent { data: { g1(): number } }
        export interface class_40 { get(i: number): number; size(): number }
        export const class_40 = (input: class_40MessageEvent) => {
            if (input.data !== undefined) {
                const size = input.data.g1();
                return { get(i: number) { return i; }, size() { return size; } };
            } else { throw new Error('missing data'); }
        };
    `,
    PlayerStat: `
        export interface PlayerStat { xp: () => number }
        export const PlayerStat = (input: { value: number; fine: boolean }) => {
            const stat: PlayerStat = { xp() { return input.value; } };
            return stat;
        };
    `,
    class_15: 'export interface class_15 { membership: () => boolean }',
    class_90: `
        export interface class_90 {
            list: () => {xp: () => unknown}[] | null;
            read: (index: number) => unknown;
        }
        interface Options { host: { world: () => { membership: () => unknown } }; size: number }
        export const class_90 = (input: Options) => {
            let items: {xp: () => unknown}[] | null = null;
            if (input.size !== undefined) {
                items = new Array<{xp: () => unknown}>(input.size);
            } else {
                throw new Error('missing size');
            }
            const result: class_90 = {
                list() { return items; },
                read(index: number) { return items[index].xp(); }
            };
            return result;
        };
    `,
    GameStateManager: `
        import { class_40 } from './class_40';
        import { PlayerStat } from './PlayerStat';
        import { class_90 } from './class_90';
        interface Manager { js5ResourceProvider: { getFile(id: number): unknown }; }
        interface Api { getDefaults: () => unknown; getStats: () => unknown; }
        let defaults: unknown = null;
        let stats: ReturnType<typeof class_90> | null = null;
        export const GameStateManager: Api = {
            getDefaults() { return defaults; },
            getStats() { return stats; }
        };
        function init(host: Manager) {
            const info = host.js5ResourceProvider.getFile(4);
            if (info === null) {
                return false;
            } else {
                defaults = (class_40 as (p: {data: unknown}) => class_40)({ data: info });
            }
            stats = (class_90 as (p: unknown) => class_90)({host: host, size: defaults!.size()});
        }
        function populate() {
            const list = stats!.list();
            for (let i = 0; i < list!.length; ++i) {
                const stat = (PlayerStat as (p: unknown) => PlayerStat)({ value: defaults!.get(i), fine: false });
                list![i] = stat;
            }
        }
    `
};

function run(input) {
    const files = new Map(Object.entries(input).map(([name, text]) => [resolve(name + '.ts'), text]));
    const options = {
        strict: true,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        target: ts.ScriptTarget.ESNext,
        types: [],
        lib: ['lib.es5.d.ts'],
        skipLibCheck: true
    };
    const host = ts.createCompilerHost(options, true);
    const { fileExists, readFile } = host;
    host.fileExists = (f) => files.has(resolve(f)) || fileExists(f);
    host.readFile = (f) => files.get(resolve(f)) ?? readFile(f);
    const build = () => ts.createProgram([...files.keys()], options, host);
    const program = build();
    const outputs = {};
    for (const { file, edits } of defaultPackets(program, program.getSourceFiles())) {
        const next = applyEdits(file.text, edits);
        files.set(resolve(file.fileName), next);
        outputs[file.fileName.split('/').at(-1).slice(0, -3)] = next;
    }
    if (Object.keys(outputs).length)
        assert.deepEqual(
            ts.getPreEmitDiagnostics(build()).map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
            []
        );
    return outputs;
}

test('use the actual packet on both mapped and anonymous defaults without swallowing missing files', () => {
    const output = run(fixture);
    assert.match(output.class_40, /data: Packet \| undefined/);
    assert.match(output.class_40, /class_40Options/);
    assert.match(output.class_40, /throw new Error\('missing data'\)/);
    assert.match(output.GameStateManager, /js5ResourceProvider: typeof Js5ResourceProvider/);
    assert.match(output.GameStateManager, /getDefaults: \(\) => class_40 \| null/);
    assert.match(output.GameStateManager, /if \(info === null\)/);
    assert.match(output.GameStateManager, /defaults = class_40\(\{ data: info \}\)/);
});

test('trace the list assignment to recover the actual stat type and its numeric methods', () => {
    const output = run(fixture);
    assert.match(output.class_90, /list: \(\) => PlayerStat\[\]/);
    assert.match(output.class_90, /read: \(index: number\) => number/);
    assert.match(output.class_90, /new Array<PlayerStat>/);
    assert.match(output.GameStateManager, /world: \(\) => class_15/);
    assert.match(output.GameStateManager, /getStats: \(\) => class_90 \| null/);
    assert.doesNotMatch(output.GameStateManager, /list!|PlayerStat as|class_90 as/);
});

test('decline unrelated providers, unvalidated defaults and calls without a null retry branch', () => {
    assert.deepEqual(
        run({ ...fixture, Js5ResourceProvider: fixture.Js5ResourceProvider.replace('Packet | null | undefined', 'unknown') }),
        {}
    );
    assert.deepEqual(run({ ...fixture, class_40: fixture.class_40.replace('input.data !== undefined', 'true') }), {});
    assert.deepEqual(run({ ...fixture, GameStateManager: fixture.GameStateManager.replace('info === null', 'info === undefined') }), {});
});
