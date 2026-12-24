import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { lookupKeys, lookupResults } = await import('./lookup-results.mjs');

const source = `export class RecordItem { test(){ return true; } }
export class Spare { num() { return 4; }}
const catalog={A:{id:5},B:{id:7}};
const table=new Array<{ read(id:unknown):unknown }>(20);
function make<T extends {}>(o:{create:(p:{prev:T})=>T}):{read(id:number):T|null}{throw new Error()}
let holder: unknown;
export class Provider {
    static init() {
        holder=make({create:opts=>new RecordItem()});
        table[catalog.A.id]=holder as {read(id:number): unknown};
        table[catalog.B.id]=new Lookup();
    }
    // original method
    static fetch(group:number, index:unknown):unknown {
        if(!table[group])return null;
        return table[group].read(index);
    }
}
class Lookup {read(value:number):Spare {return new Spare()}}`;

function infer(text) {
    const input = new Map([['Registry.ts', text]]);
    const inspect = compiler(input);
    let base = inspect();
    for (const pass of [lookupKeys, lookupResults]) {
        const changes = pass(base.program, base.files);
        input.set(
            'Registry.ts',
            applyEdits(
                input.get('Registry.ts'),
                changes.flatMap((c) => c.edits)
            )
        );
        base = inspect();
        assert.deepEqual(
            base.diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
            []
        );
    }
    assert.deepEqual(lookupResults(base.program, base.files), []);
    return { text: input.get('Registry.ts'), ...base };
}

test('selects the registered result class for each distinct key and retains the fallback', () => {
    const { text, program, files } = infer(
        source +
            `
        const first=Provider.fetch(catalog.A.id,1);
        const second=Provider.fetch(catalog.B.id,2);
        const unknownKey=Provider.fetch(Math.random(),3);
    `
    );
    assert.match(text, /make<RecordItem>\(/);
    assert.match(text, /typeof catalog.A.id, index: number\): RecordItem \| null/);
    assert.equal(text.match(/\/\/ original method/g).length, 4);
    const checker = program.getTypeChecker();
    const results = files[0].statements
        .slice(-3)
        .map((s) => checker.typeToString(checker.getTypeAtLocation(s.declarationList.declarations[0])));
    assert.deepEqual(results, ['RecordItem | null', 'Spare | null', 'unknown']);
});

test('skips repeated keys, dynamic writes and keys changed after registration', () => {
    for (const variant of [source.replace('id:7', 'id:5'), source + 'table[Math.random()] = new Lookup();', source + 'catalog.A.id=7;']) {
        const { text } = infer(variant);
        assert.doesNotMatch(text, /typeof catalog.A.id/);
    }
});

test('a contradictory result annotation keeps only that key on the general signature', () => {
    const { text } = infer(
        source +
            `
        const row=Provider.fetch(catalog.A.id,1);
        const other=(row as typeof row & { test: () => string }).test();
    `
    );
    assert.doesNotMatch(text, /typeof catalog.A.id/);
    assert.match(text, /typeof catalog.B.id/);
});
