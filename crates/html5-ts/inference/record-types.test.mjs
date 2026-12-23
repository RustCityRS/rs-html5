import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { finishTypes } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

function finish(files) {
    const sources = new Map(Object.entries(files));
    finishTypes(sources);
    for (const [name, source] of sources) {
        const emit = (text) =>
            ts.transpileModule(text, {
                compilerOptions: {
                    target: ts.ScriptTarget.ESNext,
                    module: ts.ModuleKind.ESNext,
                    removeComments: true,
                    verbatimModuleSyntax: true
                }
            }).outputText;
        assert.equal(emit(source), emit(files[name]));
    }
    return Object.fromEntries(sources);
}

test('a matched reader replaces its private argument declaration and keeps the mapping on the method', () => {
    const output = finish({
        'Reader.ts': 'export class Reader { readInt(){return 1;} readString(){return "str";} }',
        'Value.ts': `
            // 780 mapped synthetic interface
            interface ValueReadArg1 {
                // 780 obf: bootstrap.a
                readInt: () => number;
                readString: () => string;
            }
            // 780 obf: bootstrap.abc
            export class Value {
                // 780 obf: bootstrap.abc.r
                read(source: ValueReadArg1) { return source.readInt()+source.readString(); }
            }
        `
    })['Value.ts'];
    assert.match(output, /import type \{ Reader \}/);
    assert.match(output, /bootstrap.abc.r\s+read\(source: Reader\)/);
    assert.doesNotMatch(output, /mapped synthetic|Arg1/);
});

test('a real record is declared once for the call signature, constructor and implementation', () => {
    const output = finish({
        'Tile.ts': `
        // 831 mapped synthetic interface
        interface TileArg1 { x:number; y:number }
        // 831 mapped synthetic interface
        interface TileMoveArg2 { y:number; x:number }
        // 831 obf: bootstrap.rr
        export class Tile {
            constructor(pos:TileArg1) { this.move(pos); }
            move(next:TileMoveArg2) { return next.x; }
        }
        export function place(pos:{x:number;y:number}) { return new Tile(pos); }
    `
    })['Tile.ts'];
    assert.match(output, /interface TileOptions/);
    assert.equal(output.match(/TileOptions/g)?.length, 4);
    assert.equal(output.match(/mapped synthetic interface/g)?.length, 1);
    assert.doesNotMatch(output, /Arg\d/);
});

test('unrelated literal records are not assigned a class merely because it has the same properties', () => {
    const output = finish({
        'Queue.ts': `
        export class Message { messageType=0; id=0; update(){} }
        // 783 mapped synthetic interface
        interface AcceptArg1 { messageType:number; id:number }
        const receive = (data:AcceptArg1)=>data.messageType;
        export const result=receive({messageType:1,id:2});
    `
    })['Queue.ts'];
    assert.match(output, /interface QueueMessage/);
    assert.doesNotMatch(output, /AcceptArg1|data:Message\b/);
});

test('self-inferred Object.assign methods keep their shared parameter declaration', () => {
    const output = finish({
        'Pool.ts': `
            // 855 mapped synthetic interface
            interface _cxeArg2 { size: number; }
            // 855 mapped synthetic interface
            interface _cxgArg2 { size: number; }
            export const pool = Object.assign({}, {
                allocate(n: _cxeArg2) { return n.size; },
                release(n: _cxgArg2) { return n.size; }
            });
        `
    })['Pool.ts'];
    assert.doesNotMatch(output, /Arg\d/);
    assert.equal(output.match(/interface /g)?.length, 1);
    assert.match(output, /allocate\(n: (\w+)\)[\s\S]*release\(n: \1\)/);
});

test('distinct optional or readonly record fields cannot be conflated', () => {
    const output = finish({
        'Tile.ts': `
            // 822 mapped synthetic interface
            interface CopyArg1 { x: number; y: number }
            // 822 mapped synthetic interface
            interface CopyArg2 { x: number; readonly y: number }
            // 822 mapped synthetic interface
            interface CopyArg3 { x: number; y?: number }
            export function copy(a: CopyArg1, b: CopyArg2, c: CopyArg3) { a.y = c.y ?? b.y; }
        `
    })['Tile.ts'];
    assert.doesNotMatch(output, /Arg\d/);
    assert.equal(output.match(/interface /g)?.length, 3);
    assert.match(output, /readonly y: number/);
    assert.match(output, /y\?: number/);
});
