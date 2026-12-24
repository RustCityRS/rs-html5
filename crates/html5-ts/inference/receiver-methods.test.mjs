import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { applyEdits } = await import('./compiler.mjs');
const { directReceivers } = await import('./direct-calls.mjs');
const { receiverMethods } = await import('./receiver-methods.mjs');

function cleanup(text) {
    const source = new Map([['src/item.ts', text]]);
    const inspect = compiler(source);
    for (const pass of [receiverMethods, directReceivers]) {
        const { program, files } = inspect();
        text = applyEdits(
            text,
            pass(program, files).flatMap((g) => g.edits)
        );
        source.set('src/item.ts', text);
    }
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return text;
}
test('clear a nullable field through its actual setter', () => {
    const text = cleanup(`
        class Item {
            flags:number[]|null=null;
            update(x:number[]){this.flags=x;}
        }
        const item=new Item();
        (item as {update:(x:unknown)=>void}).update(null);
    `);
    assert.match(text, /update\(x:number\[\]\|null\)/);
    assert.match(text, /item.update\(null\)/);
});
test('remove a fabricated array refinement only when constructor and setter always supply arrays', () => {
    const input = `
        class Item {
            values:(string|null)[]|null;
            constructor(values:(string|null)[]|null){this.values=values;}
            update(values:(string|null)[]|null){this.values=values;}
            copy(other:Item & {values:string[]}){this.values=other.values.slice(0);}
        }
        const item=new Item([null]);
        item.update(['test']);
        (item as {copy:(other:Item)=>void}).copy(item);
    `;
    const text = cleanup(input);
    assert.match(text, /copy\(other:Item\)/);
    assert.match(text, /item.copy\(item\)/);
    assert.match(text, /values:\(string\|null\)\[\];/);
    assert.match(cleanup(input + 'item.update(null);'), /copy\(other:Item &/);
});
