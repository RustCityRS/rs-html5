import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler, finishRows } = await import('./nominal.mjs');

function run(text) {
    const sources = new Map([['test.ts', text]]);
    finishRows(sources);
    const result = compiler(sources)();
    assert.deepEqual(
        result.diagnostics.map((d) => d.messageText),
        []
    );
    return sources.get('test.ts');
}

test('stored projections use the values returned by the source without making a second class or alias', () => {
    const text = run(`export class Item {
        id(){return 1}
        title(){return 'something'}
        enabled(){return true}
    }
    export class Table {
        #rows:{id:unknown;name:unknown;enabled:unknown}[] | undefined;
        fill(value:Item){
            this.#rows=new Array<{id:unknown;name:unknown;enabled:unknown}>(10);
            this.#rows[1]={id:value.id(),name:value.title(),enabled:value.enabled()};
        }
        item(index:number):{id:unknown;name:unknown;enabled:unknown}{return this.#rows![index]}
    }`);
    assert.match(text, /#rows:\{id:number;name:string;enabled:boolean\}\[\] \| undefined/);
    assert.match(text, /new Array\(10\)/);
    assert.match(text, /item\(index:number\)\{return this.#rows!/);
    assert.doesNotMatch(text, /unknown|type Table|interface | as /);
    assert.equal(run(text), text);
});

test('a stored instance keeps its existing name and does not become a projection', () => {
    const text = run(`export class Row { id=0; label=''; }
        export class Store{
            rows:{id:unknown; label:unknown}[]=[];
            add(row:Row){this.rows.push(row);}
            item(i:number):{id:unknown; label:unknown}{return this.rows[i];}
        }`);
    assert.match(text, /rows:Row\[\]/);
    assert.doesNotMatch(text, /unknown/);
});

test('unrelated writes do not determine a shared member and an unreadable source stays unknown', () => {
    const text = run(`export function fill(value:unknown){
        const items:{key:unknown;data:unknown;active:unknown}[]=[];
        items.push({key:1,data:value,active:true});
        items[1]={key:'a',data:value,active:false};
        return items;
    }`);
    assert.match(text, /key:unknown;data:unknown;active:boolean/);
});
