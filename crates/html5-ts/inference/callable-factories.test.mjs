import assert from 'node:assert/strict';
import { test } from 'node:test';
import { basename, resolve } from 'node:path';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { callableFactories } = await import('./callable-factories.mjs');

function compile(files) {
    const options = {
        target: ts.ScriptTarget.Latest,
        strict: true,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        lib: ['lib.es5.d.ts'],
        types: [],
        skipLibCheck: true
    };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile,
        exists = host.fileExists;
    host.readFile = (name) => files[basename(name)] ?? read(name);
    host.fileExists = (name) => Object.hasOwn(files, basename(name)) || exists(name);
    return ts.createProgram(
        Object.keys(files).map((name) => resolve(name)),
        options,
        host
    );
}
function rewriteFiles(files) {
    const program = compile(files);
    const changes = callableFactories(
        program,
        program.getSourceFiles().filter((f) => !f.isDeclarationFile)
    );
    const result = { ...files };
    for (const { file, edits } of changes) result[basename(file.fileName)] = applyEdits(file.text, edits);
    return result;
}
const rewrite = (text) => rewriteFiles({ 'Camera.ts': text })['Camera.ts'];

const script = `
export interface Tilt { read(): number }
type TiltOptions = { angle: number; packet: { gFloat(): number } };
export const Tilt = (options: TiltOptions): Tilt => {
    let value: number;
    if (options.angle !== undefined) value = options.angle;
    else if (options.packet !== undefined) value = options.packet.gFloat();
    else throw new Error('tilt');
    return {read(){return value;}};
};
const tilt = (Tilt as ((options: {angle: number})=>ReturnType<typeof Tilt>) & typeof Tilt)({angle: 4});`;

test('a checked alternate packet input can be omitted by the factory caller', () => {
    const actual = rewrite(script);
    assert.match(actual, /packet\?: \{ gFloat/);
    assert.match(actual, /const tilt = Tilt\(\{angle: 4\}\)/);
    assert.equal(rewrite(actual), actual);
});

test('an unconditional option read, unrelated overload or mismatched argument prevents rewriting', () => {
    for (const input of [
        script.replace('let value: number;', 'options.packet.gFloat(); let value: number;'),
        script.replace('angle: 4', "angle: 'four'"),
        script.replace('& typeof Tilt', '& typeof Foreign'),
        script.replace('{angle: 4}', '{angle: 4, ignored: 2}')
    ])
        assert.equal(rewrite(input), input);
});

const equipment = {
    'Js5ConfigGroup.ts': `export class Groups { static objects = { id: 7 }; }`,
    'ObjTypeList.ts': `import type { ObjType } from './ObjType';
        export type ObjTypeList = { list: (id: number) => ObjType | null };`,
    'ConfigProvider.ts': `import { Groups } from './Js5ConfigGroup';
        import type { ObjTypeList } from './ObjTypeList';
        declare const objects: ObjTypeList;
        const lists: ObjTypeList[] = [];
        lists[Groups.objects.id] = objects;
        export class ConfigProvider {
            get(group: number, id: number) { return lists[group].list(id); }
        }`,
    'PathingEntity.ts': `import { Groups } from './Js5ConfigGroup';
        export interface PathingEntity { provider: { get: (group: number, id: number) => unknown }; }`,
    'ObjType.ts': `export class ObjWearModels {}
        const empty = new ObjWearModels();
        export class ObjType {
            private models?: ObjWearModels;
            private colors: number[] | null = null;
            male(): ObjWearModels | undefined { return this.models ?? empty; }
            female(): ObjWearModels | undefined { return this.models ?? empty; }
            from(): number[] | null { return this.colors; }
            to(): number[] | null { return this.colors; }
        }`,
    'ObjTypeCustomisation.ts': `import type { ObjWearModels } from './ObjType';
        export interface Packet { g1(): number; }
        type ObjTypeCustomisationOptions = { packet: Packet; item: { male(): unknown; female(): unknown; from(): unknown; to(): unknown }; };
        export interface ObjTypeCustomisation { equals: (other: unknown) => boolean }
        export const ObjTypeCustomisation = (options: ObjTypeCustomisationOptions): ObjTypeCustomisation => {
            let male: ObjWearModels | null = null;
            let female: ObjWearModels | null = null;
            if (!options.item) throw new Error();
            male = options.item.male() as ObjWearModels;
            female = options.item.female() as ObjWearModels;
            return {equals(other){return male === female;}};
        };`,
    'PlayerEntity.ts': `import { Groups } from './Js5ConfigGroup';
        import type { PathingEntity } from './PathingEntity';
        import { ObjTypeCustomisation, type Packet } from './ObjTypeCustomisation';
        declare const sizes: number[], actor: PathingEntity;
        class PlayerEntity {
            read(packet: Packet | undefined) {
                const slots = new Array<unknown>(sizes.length);
                const items = new Array<unknown>(sizes.length);
                const output = new Array<unknown>(sizes.length);
                const item = actor.provider.get(Groups.objects.id, packet!.g1());
                if (!item) return;
                items[0] = item;
                slots[0] = {obj: 1};
                slots[1] = {kit: 2};
                output[0] = (ObjTypeCustomisation as (args: unknown) => unknown)({item: items[0], slot: slots[0], packet});
            }
        }`
};

test('registered object list gives player equipment an exact source type and direct constructor input', () => {
    const out = rewriteFiles(equipment);
    assert.match(out['PlayerEntity.ts'], /output\[0\] = ObjTypeCustomisation\(\{item: items\[0\], slot: slots\[0\], packet\}\)/);
    assert.match(out['PlayerEntity.ts'], /new Array<ObjType \| undefined>/);
    assert.match(out['ObjTypeCustomisation.ts'], /item: ObjType \| undefined/);
    assert.match(out['PathingEntity.ts'], /get\(arg0: typeof Groups.objects.id, arg1: number\): ObjType \| null/);
    assert.deepEqual(rewriteFiles(out), out);
    assert.deepEqual(
        ts.getPreEmitDiagnostics(compile(out)).map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
});

test('unproven registry leaves the caller and factory unchanged', () => {
    const input = { ...equipment, 'ConfigProvider.ts': equipment['ConfigProvider.ts'].replace('lists[Groups.objects.id]', 'lists[8]') };
    assert.deepEqual(rewriteFiles(input), input);
});
