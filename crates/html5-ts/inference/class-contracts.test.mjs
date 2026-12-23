import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { classContracts } = await import('./class-contracts.mjs');
const { removeInterfaces } = await import('./interface-removal.mjs');
const { fieldInitialization } = await import('./field-initialization.mjs');

function finish(source) {
    const options = { strict: true, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, types: [], lib: ['lib.es5.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (p) => (p === 'test.ts' ? source : read(p));
    function build() {
        const program = ts.createProgram(['test.ts'], options, host);
        return [program, [program.getSourceFile('test.ts')]];
    }
    const passes = [classContracts, removeInterfaces, fieldInitialization];
    for (const pass of passes) {
        const result = pass(...build());
        source = applyEdits(source, result[0]?.edits ?? []);
    }
    const [program, files] = build();
    assert.deepEqual(
        ts.getPreEmitDiagnostics(program).map((d) => d.messageText),
        []
    );
    for (const pass of passes) assert.deepEqual(pass(program, files), []);
    const exports = {};
    runInNewContext(ts.transpileModule(source, { compilerOptions: { ...options, useDefineForClassFields: false } }).outputText, {
        exports
    });
    return { code: source, ...exports };
}

test('class declarations own mapped fields without creating keys ahead of the archive writes', () => {
    const { code, Item } = finish(`// 780 obf: client.abc
export interface Item<T> {
    // 780 obf: client.abc._id
    id: number;
    // 780 obf: client.abc._name
    name: T;
    // 780 obf: client.abc._code
    code: number;
    // 780 obf: client.abc._read
    read(): number;
}
// 780 obf: client.abc
export class Item<T> {
    constructor(name:T,id:number) {this.name=name;this.id=id;}
    read():number {return this.id;}
    decode(n:number):void {this.code=n;}
}`);
    assert.match(code, /export class Item<T>/);
    assert.match(code, /client\.abc\._id\s*id: number;/);
    assert.match(code, /client\.abc\._read\s*read\(\)/);
    assert.doesNotMatch(code, /\binterface\b|\bdeclare\b|id!|name!/);
    const item = new Item('a', 8);
    assert.deepEqual(Object.keys(item), ['name', 'id']);
    assert.equal(item.read(), 8);
    item.decode(4);
    assert.equal(item.code, 4);
});

test('collapse temporary argument shapes and retain one record for data used across calls', () => {
    const { code, read } = finish(`// 855 mapped synthetic interface
interface Temporary { get(): number; }
// 855 mapped synthetic interface
interface EntryOptions {
    // 855 obf: bootstrap.q
    source: Temporary;
}
// 855 mapped synthetic interface
interface Unused { gone: string; }
export function read(options:EntryOptions){ return options.source.get(); }
export function twice(options:EntryOptions){ return read(options)*2; }`);
    assert.doesNotMatch(code, /interface |Unused|Temporary/);
    assert.match(code, /type EntryOptions = \{/);
    assert.match(code, /bootstrap.q\s*source: \{ get\(\): number;/);
    assert.equal(read({ source: { get: () => 42 } }), 42);
});

test('preserve recursive data, interface inheritance and public callable types with no class', () => {
    const { code } = finish(`// 855 mapped synthetic interface
interface Row { next?: Row; }
// 855 mapped synthetic interface
interface Named extends Row { name: string; }
// 855 obf: bootstrap.r
export interface Service { next(): Named; }
export const Service = ():Service => ({ next() { return {name:"test"}; } });`);
    assert.match(code, /type Row = \{ next\?: Row;/);
    assert.match(code, /type Named = Row & \{/);
    assert.match(code, /export interface Service/);
    assert.doesNotMatch(code, /mapped synthetic interface/);
});

test('numeric packet lengths only lose double assertions on a proven number', () => {
    const { code } = finish(`export class Counts {
        read(value:number, other:unknown) {
            return [value as number | undefined as number, other as number | undefined as number];
        }
    }`);
    assert.match(code, /\[value, other as number \| undefined as number\]/);
});

test('classes with specialized UI methods inherit parent initialization once', () => {
    const { code, Layer, Panel } = finish(`
        export class Layer {
            width: number;
            constructor(width: number) { this.width = width; }
            draw(value: string) { return value; }
        }
        export interface Panel extends Omit<Layer, 'draw'> {
            label: string | undefined;
            draw(value: number): number;
        }
        export class Panel {
            constructor(width: number) {
                this.label = undefined;
                (globalThis as { invoke:(self: Panel, parent: typeof Layer, width:number)=>void }).invoke(this, Layer, width);
            }
            draw(value: number): number {return this.width + value;}
            static {
                Object.setPrototypeOf(this.prototype, Layer.prototype);
            }
        }`);
    const panel = new Panel(6);
    assert.ok(panel instanceof Layer);
    assert.equal(panel.draw(2), 8);
    assert.doesNotMatch(code, /Object.setPrototypeOf|interface Panel/);
    assert.match(code, /super\(width\)/);
});
