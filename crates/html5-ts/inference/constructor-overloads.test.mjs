import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { constructorOverloads } = await import('./constructor-overloads.mjs');

function convert(text, uses) {
    const files = new Map([
        ['Entry.ts', text],
        ['use.ts', "import { Entry } from './Entry';\n" + uses]
    ]);
    const inspect = compiler(files);
    const data = inspect();
    assert.deepEqual(
        data.diagnostics.map((d) => d.messageText),
        []
    );
    const changes = constructorOverloads(data.program, data.files);
    const result = applyEdits(
        text,
        changes.flatMap((g) => g.edits)
    );
    files.set('Entry.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    const emit = (s) =>
        ts.transpileModule(s, { compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, removeComments: true } })
            .outputText;
    assert.equal(emit(result), emit(text));
    return result;
}

const input = `export class Entry {
    // mapping
    constructor(id?:number, values?:unknown);
    // mapping
    constructor(id?:number, values?:(string|null)[]){
        if(id===undefined || values===undefined)throw new Error('missing');
    }
}`;
test('drop a broad published constructor and require supplied guarded inputs', () => {
    const out = convert(input, "new Entry(1,['first', null]);");
    assert.match(out, /constructor\(id:number, values:\(string\|null\)\[\]\)/);
    assert.equal((out.match(/constructor\(/g) ?? []).length, 1);
    assert.equal((out.match(/mapping/g) ?? []).length, 1);
    assert.match(out, /throw new Error/);
});

test('preserve omitted optional arguments and conflicting calls through constructor casts', () => {
    const out = convert(input, 'new Entry(3);');
    assert.match(out, /constructor\(id:number, values\?:/);
    assert.equal(convert(input, 'new (Entry as (new(id:number, x:number)=>Entry) & typeof Entry)(2,3);'), input);
    assert.equal(convert(input, 'new Entry(3, [1]);'), input);
});

test('keep alternatives selectable and leave distinct overload sets alone', () => {
    const alternative = `export class Entry {
        constructor(x?:number,y?:boolean){
            if(x===undefined && y===undefined)throw new Error('one is required');
        }
    }`;
    assert.equal(convert(alternative, 'new Entry(1,true);'), alternative);
    const overloaded = `export class Entry {
        constructor(x:number);
        constructor(x:string);
        constructor(x?:number|string){
            if(x===undefined)throw new Error();
        }
    }`;
    assert.equal(convert(overloaded, "new Entry(1);new Entry('x');"), overloaded);
});

test('a caller passing itself counts as a supplied owner', () => {
    const out = convert(
        `export class Entry {
            constructor(owner?:{size:number}, values?:unknown);
            constructor(owner?:{size:number}, values?:number[]){
                if(owner===undefined || values===undefined)throw new Error();
            }
        }`,
        'class List { size=1; create(){return new Entry(this,[this.size]);} }'
    );
    assert.match(out, /constructor\(owner:\{size:number\}, values:number\[\]\)/);
});
