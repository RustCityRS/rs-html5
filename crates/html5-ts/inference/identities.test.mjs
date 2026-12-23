import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts } = await import('./compiler.mjs');
const { identities } = await import('./identities.mjs');

const modules = {
    'client.ts': [
        'export interface Packet { read(): number }',
        'class PacketImpl implements Packet { read() { return 1; } }',
        'export const Packet = () => new PacketImpl();',
        'export class Sprite { private secret = 3; protected tag = 0; static version = 2; width = 1; }',
        'export interface StackState<T = string> { values: T[]; pointer: number }',
        'export type Position = { x: number; y: number };',
        'export const makeSprite = () => new Sprite();',
        'export const packet = Packet();'
    ],
    'api.ts': [
        'interface ViewApi { zoom(): number }',
        'const create = (): ViewApi => ({ zoom() { return 4; } });',
        'export { create as View };',
        'export const duplicate = create;',
        'interface ServicesApi { zoom(): number; tick(): void }',
        'export const Services: ServicesApi = { zoom() { return 8; }, tick() {} };',
        'export const Util = { read() { return 0; } };'
    ],
    'worker.ts': ['export interface Packet { read(): number; transfer(): void }', 'export class Frame { zoom() { return 2; } }'],
    'excluded.ts': [
        'export type Alias = Uint8Array;',
        'export type Dictionary = Record<string, number>;',
        'export type Builtin = Date;',
        'export interface FillArg1 { value: number }',
        'export interface FillOptions2 { value: number }',
        'export class Box<T> { constructor(public value: T) {} }',
        'export const box = new Box(2);',
        'export const data = new Uint8Array(4);',
        'export const bytes = () => new Uint8Array(4);',
        'export const buffer = () => new ArrayBuffer(4);',
        'export const primitive = () => 2;',
        'export const anonymous = () => ({ value: 1 });',
        'export const constants = { LOW: 0, HIGH: 1 };',
        'export const list = [1, 2];'
    ]
};
const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, strict: true, types: [], skipLibCheck: true };
const host = ts.createCompilerHost(options, true);
const read = host.readFile;
host.readFile = (file) => modules[file]?.join('\n') ?? read(file);
const program = ts.createProgram(Object.keys(modules), options, host);
const checker = program.getTypeChecker();
const index = (...files) =>
    identities(
        checker,
        files.map((file) => program.getSourceFile(file))
    );
const labels = (entries) => [...entries].map((c) => c.kind + ':' + c.name).sort();

test('merged factories and implementation types use their public instance identity', () => {
    const { candidates, byType, byMember } = index('client.ts');
    assert.deepEqual(labels(candidates), ['instance:Packet', 'instance:Position', 'instance:Sprite', 'instance:StackState']);
    const [packet] = byMember.get('read');
    const impl = packet.file.statements.find(ts.isClassDeclaration);
    assert.equal(byType.get(checker.getTypeAtLocation(impl.name)), packet);
    assert.deepEqual([...byMember.get('width')][0].members, new Set(['width']));
    assert.equal(byType.get(packet.type), packet);
});

test('private return types and singleton APIs retain their exported access path', () => {
    const { candidates, byMember } = index('api.ts');
    assert.deepEqual(labels(candidates), ['factory:View', 'singleton:Services', 'singleton:Util']);
    assert.deepEqual(labels(byMember.get('zoom')), ['factory:View', 'singleton:Services']);
    assert.deepEqual(labels(byMember.get('tick')), ['singleton:Services']);
});

test('worker definitions stay local even when a client exports the same names', () => {
    const { byMember } = index('worker.ts');
    const [packet] = byMember.get('read');
    assert.equal(packet.file.fileName, 'worker.ts');
    assert.equal(packet.members.has('transfer'), true);
    assert.deepEqual(labels(byMember.get('zoom')), ['instance:Frame']);
});

test('library values, containers, argument fragments and anonymous factory returns stay out', () => {
    assert.deepEqual(labels(index('excluded.ts').candidates), []);
});
