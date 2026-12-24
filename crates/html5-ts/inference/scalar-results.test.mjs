import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';

const { compiler } = await import('./nominal.mjs');
const { scalarResults } = await import('./scalar-results.mjs');
const { sparseStorage } = await import('./sparse-storage.mjs');
const { applyEdits } = await import('./compiler.mjs');

function infer(source, pass) {
    const files = new Map([['Source.ts', source]]);
    const inspect = compiler(files);
    const {
        program,
        files: [file],
        diagnostics
    } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const replacement = ({ node, candidate }) => ({ file, edits: [[node.getStart(), node.end, candidate.name]] });
    const changes = pass(program, [file], replacement);
    const next = applyEdits(
        file.text,
        changes.flatMap((g) => g.edits)
    );
    files.set('Source.ts', next);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return next;
}

test('scalar consumers recover shared inherited method returns through const aliases', () => {
    const source = `
        export class Base { id():number{return 1} name():string{return 'one'} }
        export class Child extends Base {}
        export function read(x:{id:()=>unknown;name:()=>unknown}) {
            const value=x.id();
            return [value as number, x.name() as string];
        }`;
    const result = infer(source, scalarResults);
    assert.match(result, /id:\(\)=>number;name:\(\)=>string/);
});

test('ambiguous, nullable, overloaded and contradictory results stay unknown', () => {
    const source = `
        export class First {
            id():number{return 1}
            value():number|null{return null}
            read():number;
            read(i:number):number;
            read(i?:number):number{return i||0}
            name():string{return ''}
        }
        export class Second extends First {override id():number{return 2}}
        export function use(x:{id:()=>unknown;value:()=>unknown;read:()=>unknown;name:()=>unknown}) {
            return [x.id() as number, x.value() as number, x.read() as number, x.name() as string, x.name() as number];
        }`;
    assert.equal(infer(source, scalarResults), source);
});

const table = `
    export class Item {value=0}
    export class Store {
        static #slots:unknown[]|null=null;
        static init(){Store.#slots=new Array<undefined>(4)}
        static add(i:number,item:Item){Store.#slots![i]=item}
        static clear(i:number){Store.#slots![i]=undefined}
        static read(i:number){const item=Store.#slots![i]; if(item!==undefined)return (item! as typeof item & {value:number}).value}
    }`;

test('sparse private storage retains holes and external nullability', () => {
    assert.match(infer(table, sparseStorage), /#slots:\(Item \| undefined\)\[\]\|null/);
});

test('private storage rejects untracked mutations, aliases and conflicting writes', () => {
    const source = table.replace(
        'static clear',
        `
        static escape(){return Store.#slots}
        static mutate(){Store.#slots!.push(1)}
        static clear`
    );
    assert.equal(infer(source, sparseStorage), source);
    const different = table.replace('[i]=undefined', '[i]=true');
    assert.equal(infer(different, sparseStorage), different);
});
