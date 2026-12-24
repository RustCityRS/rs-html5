import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { exportedClasses, forwardingClasses, constructorPayloads } = await import('./exported-classes.mjs');

function transform(source, pass = exportedClasses) {
    const sources = new Map([['file.ts', source]]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const result = applyEdits(
        source,
        pass(program, files).flatMap((g) => g.edits)
    );
    sources.set('file.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    return result;
}

test('fold the exact alias into the class and keep the public constructor arity, fields and statics', () => {
    const result = transform(`
        // 123 obf: owner
        export type Entity = Internal;
        const started:string[]=[];
        // 123 obf: owner
        class Internal {
            field = { value:0 };
            static count=1;
            static { started.push('static'); }
            constructor(a?:number, b?: typeof Internal.prototype.field){
                started.push('constructor');
                if(a!==undefined)this.field.value=a;
                if(b)this.field=b;
            }
            copy():Internal {return new Internal(this.field.value);}
        }
        const delayed=()=>new Internal(17);
        // 123 obf: owner
        export const Entity=Internal as {new(id:number, data?:unknown):Entity;readonly prototype:Entity;count:number};
    `);
    assert.equal(result.match(/123 obf: owner/g)?.length, 1);
    assert.match(result, /export class Entity/);
    assert.match(result, /constructor\(a:number, b\?: typeof Entity.prototype.field\)/);
    assert.doesNotMatch(result, /\bInternal\b|export type|export const/);
    const js = ts.transpileModule(result, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ESNext }
    }).outputText;
    const namespace = {};
    const { started, delayed } = Function('exports', js + ';return {started,delayed}')(namespace);
    assert.deepEqual(started, ['static']);
    const instance = delayed();
    assert.equal(namespace.Entity.count, 1);
    assert.ok(instance instanceof namespace.Entity);
    assert.equal(instance.copy().field.value, 17);
    assert.deepEqual(started, ['static', 'constructor', 'constructor']);
});

test('the existing public argument type wins over a broader implementation type', () => {
    const code = `export type Value = Item; class Item { constructor(input?:unknown){} } export const Value=Item as new (id:number)=>Value;`;
    assert.match(transform(code), /export class Value \{ constructor\(input:number\)/);
});

test('do not hide incompatible element types behind constructor overloads', () => {
    const source = `
        export type Line = Item;
        class Item {
            points: Int8Array | undefined;
            constructor(rows?: { points: number[] }[]) {}
        }
        export const Line = Item as new (input?: Line[]) => Line;
    `;
    assert.equal(transform(source), source);
});

test('do not change reflected names read in a static field or by an imported consumer', () => {
    const source = 'export type Value = Item; class Item { constructor(){} } export const Value=Item as new ()=>Value;';
    const reflected = source.replace('constructor(){}', 'static key=this.name; constructor(){}');
    assert.equal(transform(reflected), reflected);
    const inspect = compiler(
        new Map([
            ['value.ts', source],
            ['consumer.ts', "import {Value as Read} from './value'; const tag=Read.name;"]
        ])
    );
    const base = inspect();
    assert.deepEqual(
        base.diagnostics.map((d) => d.messageText),
        []
    );
    assert.deepEqual(exportedClasses(base.program, base.files), []);
});

test('preserve early reads, shadowed references, reflection and unrelated class assertions', () => {
    for (const middle of [
        'inspect(); function inspect(){}',
        'const f=(Value:number)=>new Item(1);',
        'function f(){return Item.name;}',
        'const second = class {static init = Item.name;};'
    ]) {
        const code = `export type Value = Item; class Item { constructor(input:number){} } ${middle} export const Value=Item as new (id:number)=>Value;`;
        assert.equal(transform(code), code);
    }
    const shape = `export type Value=Item; class Item { constructor(v:{n:number}){} } export const Value=Item as new (v:{n:number; label:string})=>Value;`;
    assert.match(transform(shape), /constructor\(v:\{n:number; label:string\}\)/);
});

const wrapper = `
    export type Queue = PrivateQueue;
    class PrivateQueue {
        readonly enabled:boolean;
        constructor(active?:boolean){ this.enabled = !!active; }
    }
    export const Queue=function Queue(active:boolean){return new PrivateQueue(active);};
`;

test('rewrite calls and asserted construction through renamed imports as a single class', () => {
    const files = new Map([
        ['queue.ts', wrapper],
        [
            'consumer.ts',
            `
        import { Queue as Create } from './queue';
        const a=Create(true);
        const b=new (Create as typeof Create & (new (x:boolean)=>unknown))(false);
        function other(Create:(v:boolean)=>boolean){return Create(false);}
    `
        ]
    ]);
    const inspect = compiler(files);
    const base = inspect();
    assert.deepEqual(
        base.diagnostics.map((d) => d.messageText),
        []
    );
    const changes = forwardingClasses(base.program, base.files);
    for (const [i, key] of [...files.keys()].entries()) {
        files.set(
            key,
            applyEdits(
                files.get(key),
                changes.filter((g) => g.file === base.files[i]).flatMap((g) => g.edits)
            )
        );
    }
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    assert.match(files.get('queue.ts'), /export class Queue/);
    assert.match(files.get('queue.ts'), /constructor\(active:boolean\)/);
    assert.match(files.get('consumer.ts'), /a=new Create\(true\)/);
    assert.match(files.get('consumer.ts'), /b=new Create\(false\)/);
    assert.match(files.get('consumer.ts'), /return Create\(false\)/);
});

test('leave callable factories intact when callbacks escape or arguments are observable', () => {
    for (const source of [
        wrapper + 'const a = Queue(true); const b = [Queue];',
        wrapper + 'const a = Queue(true); const b = Queue.prototype;',
        wrapper.replace('!!active', 'arguments.length > 0') + 'const a=Queue(true);',
        wrapper.replace('new PrivateQueue(active)', 'new PrivateQueue(!active)') + 'const a=Queue(true);'
    ])
        assert.equal(transform(source, forwardingClasses), source);
});

test('recover the second actual producer of a queue stored through an unknown constructor', () => {
    const input = `
        class RequestItem { request = 0; }
        export type Items = List;
        class List {
            data: unknown[] = [];
            constructor(){}
            add(value: RequestItem) {
                if(!this.data.length) this.data.push(value);
                else this.data[0] = value;
            }
        }
        export const Items=function Items(){return new List();};
        class Reader {
            #list;
            constructor(){this.#list=new (Items as typeof Items & (new()=>unknown))();}
            receive(data:ArrayBuffer){(this.#list as {add:(d:ArrayBuffer)=>void}).add(data);}
        }
    `;
    const result = transform(input, forwardingClasses);
    assert.match(result, /export class Items/);
    assert.match(result, /add\(value: RequestItem \| ArrayBuffer\)/);
    assert.match(result, /new Items\(\)/);
});

const installed = `
    export type Reader=PrivateReader;
    // 300 obf: core.main
    class PrivateReader {
        constructor(readonlyInput?:number) {}
    }
    export const Reader=function make(id?: number){return new PrivateReader(id);} as ((id?:number)=>Reader)&{
        // 300 obf: core.main.s
        size:(text:string)=>number;
    };
    // 300 obf: core.main.s
    Reader.size=(text)=>text.length;
    const instance=Reader(Reader.size('abc'));
`;

test('fold installed statics while preserving their mappings and enumerability', () => {
    const code = transform(installed, forwardingClasses);
    assert.match(code, /export class Reader/);
    assert.match(code, /static size: \(text:string\)=>number = \(text\)=>text.length;/);
    assert.equal(code.split('core.main.s').length, 2);
    assert.match(code, /new Reader\(Reader.size/);
    const body = ts.transpile(code.replace('export class', 'class'), { target: ts.ScriptTarget.ES2022 });
    const result = Function(body + ';return [Object.keys(Reader),instance instanceof Reader];')();
    assert.deepEqual(result, [['size'], true]);
});

test('retain wrappers when their static assignments are delayed, inspect this or escape', () => {
    for (const input of [
        installed + 'const callback=Reader;',
        installed.replace('Reader.size=', 'void 1; Reader.size='),
        installed.replace('=>text.length', '=>this ? 0 : text.length')
    ]) {
        assert.equal(transform(input, forwardingClasses), input);
    }
});

const wire = `
    export type Data=Bytes;
    class Bytes { constructor(size?:number,data?:ArrayBuffer){} }
    const limit=Math.pow(2,32);
    export const Data=((size:number,data:ArrayBuffer)=>{return new Bytes(size,data);}) as ((size:number,data:ArrayBuffer)=>Data)&{
        len:(text:string)=>number;
    };
    Data.len=text=>text.length;
`;

test('follow typed array payloads through a local and retain the optional constructor inputs', () => {
    const input =
        wire +
        `
    function handle(message:{chunks:unknown[]}){
        let items:unknown[];
        items=message.chunks;
        for(let i=0;i<items.length;i++) (Data as ((n:undefined,d:unknown)=>Data)&typeof Data)(undefined,items[i]);
    }`;
    const result = transform(transform(input, constructorPayloads), forwardingClasses);
    assert.match(result, /chunks:ArrayBuffer\[\]/);
    assert.match(result, /items:ArrayBuffer\[\]/);
    assert.match(result, /constructor\(size\?:number,data\?:ArrayBuffer\)/);
    assert.match(result, /new Data\(undefined,items\[i\]\)/);
    const mixed = input.replace('items=message.chunks;', 'items=message.chunks; items.push(42);');
    assert.equal(transform(mixed, constructorPayloads), mixed);
});
test('keep absence on guarded payloads and do not infer from the asserted signature alone', () => {
    const input =
        wire +
        `
    function handle(message:{result:unknown}){
        const value=message.result;
        if(value!==null&&value!==undefined)(Data as ((n:undefined,d:typeof value)=>Data)&typeof Data)(undefined,value);
    }`;
    const result = transform(transform(input, constructorPayloads), forwardingClasses);
    assert.match(result, /result:ArrayBuffer \| null \| undefined/);
    assert.match(result, /new Data\(undefined,value\)/);
    const unknown = input.replaceAll('ArrayBuffer', 'unknown');
    assert.equal(transform(unknown, constructorPayloads), unknown);
});
