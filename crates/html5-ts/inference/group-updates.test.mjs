import assert from 'node:assert/strict';
import { basename, resolve } from 'node:path';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { groupUpdates } = await import('./group-updates.mjs');

const files = {
    Packet: 'export interface Packet { readIndex(): number; }',
    VarTypeList: 'export interface VarTypeList {}',
    class_5: 'export interface class_5 { clear(): void; } export declare function class_5(): class_5;',
    class_6: 'export interface class_6 { rank: number; } export declare function class_6(p: unknown): class_6;',
    class_7: 'export interface class_7 { name: string; } export declare function class_7(p: unknown): class_7;',
    PlayerGroup: `
        import { class_5 } from './class_5';
        import type { class_6 } from './class_6';
        import type { class_7 } from './class_7';
        import type { Packet } from './Packet';
        export interface PlayerGroup {
            decode(packet: Packet): boolean;
            store(): class_5;
            add(index: number, member: class_6, banned: class_7): void;
        }
        export function PlayerGroup(): PlayerGroup {
            let data: class_5;
            data = class_5();
            return { store: () => data, decode: () => true, add() {} };
        }
    `,
    PlayerGroupDelta: `
        import type { PlayerGroup } from './PlayerGroup';
        import type { Packet } from './Packet';
        import { class_6 } from './class_6';
        import { class_7 } from './class_7';
        interface AdHoc { add(a: unknown, b: unknown, c: unknown): void; }
        interface Entry { apply(group: AdHoc): void; id: unknown; member: unknown; ban: unknown; }
        interface EntryImpl extends Entry {}
        class EntryImpl {
            decode(this: Entry, p: Packet): void {
                this.id = p.readIndex();
                this.member = class_6(p);
                this.ban = class_7(p);
            }
            apply(this: Entry, group: AdHoc): void { group.add(this.id, this.member, this.ban); }
        }
        export function PlayerGroupDelta(p: Packet) {
            const updates = [new EntryImpl()];
            updates[0].decode(p);
            return { run(group: PlayerGroup) { (updates[0].apply as (g: PlayerGroup) => void)(group); } };
        }
    `,
    PlayerGroupManager: `
        import { PlayerGroup } from './PlayerGroup';
        import { PlayerGroupDelta } from './PlayerGroupDelta';
        interface OldGroup { store(): unknown; }
        let current: OldGroup | undefined;
        export class PlayerGroupManager {
            static current(): OldGroup | undefined { return current; }
            static variables(): unknown { return current?.store(); }
        }
        declare const full: { message: {} }, change: { message: {} };
        (full.message as {} & { handler: (input: unknown) => void }).handler = (input: unknown) => {
            const state = PlayerGroup();
            if (!(state.decode as (p: unknown) => boolean)(input as {})) return;
            (current as OldGroup | typeof state) = state;
        };
        (change.message as {} & { handler: (input: unknown) => void }).handler = (input: unknown) => {
            const update = (PlayerGroupDelta as (p: unknown) => ReturnType<typeof PlayerGroupDelta>)(input);
            (update.run as (g: typeof current) => void)(current);
        };
    `
};

function run(input) {
    const sources = new Map(Object.entries(input).map(([name, text]) => [resolve(name + '.ts'), text]));
    const options = {
        strict: true,
        skipLibCheck: true,
        types: [],
        lib: ['lib.es5.d.ts'],
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler
    };
    const host = ts.createCompilerHost(options, true);
    const { fileExists, readFile } = host;
    host.fileExists = (path) => sources.has(resolve(path)) || fileExists(path);
    host.readFile = (path) => sources.get(resolve(path)) ?? readFile(path);
    const build = () => ts.createProgram([...sources.keys()], options, host);
    const program = build();
    const result = {};
    for (const { file, edits } of groupUpdates(program, program.getSourceFiles())) {
        const changed = applyEdits(file.text, edits);
        sources.set(resolve(file.fileName), changed);
        result[basename(file.fileName, '.ts')] = changed;
    }
    if (Object.keys(result).length)
        assert.deepEqual(
            ts.getPreEmitDiagnostics(build()).map((d) => d.messageText),
            []
        );
    return result;
}

test('delta payloads follow the packet method and both anonymous factories', () => {
    const { PlayerGroupDelta: delta, PlayerGroupManager: manager } = run(files);
    assert.match(delta, /id: number; member: class_6; ban: class_7/);
    assert.match(delta, /updates\[0\]\.apply\(group\)/);
    assert.doesNotMatch(delta, /AdHoc| as /);
    assert.match(manager, /variables\(\): class_5 \| undefined/);
    assert.match(manager, /current\(\): PlayerGroup \| undefined/);
    assert.match(manager, /state\.decode\(input\)/);
    assert.match(manager, /if \(current === undefined\) throw new TypeError\(\);\s*update\.run\(current\)/);
    assert.doesNotMatch(manager, /OldGroup|input: unknown|current as/);
});

test('skip clients without a group decoder or identifiable variable storage', () => {
    const { PlayerGroupDelta, ...other } = files;
    assert.deepEqual(run(other), {});
    assert.deepEqual(run({ ...files, PlayerGroup: 'export interface PlayerGroup {}' }), {});
});
