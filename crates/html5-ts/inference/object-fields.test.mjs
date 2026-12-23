import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { constructorGuards } = await import('./constructor-guards.mjs');
const { propertyModifiers } = await import('./property-modifiers.mjs');
const { inlineRecords } = await import('./inline-records.mjs');
const { stagedFactories } = await import('./staged-factories.mjs');
const { instanceClasses } = await import('./instance-classes.mjs');

function transform(source, ...passes) {
    const files = new Map(Object.entries(source));
    const options = { strict: true, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, types: [], lib: ['lib.es2015.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (name) => files.get(name) ?? read(name);
    function build() {
        return ts.createProgram([...files.keys()], options, host);
    }
    function run(p, pass) {
        return pass(
            p,
            [...files.keys()].map((f) => p.getSourceFile(f)),
            true
        );
    }
    for (const pass of passes) {
        for (const { file, edits } of run(build(), pass)) files.set(file.fileName, applyEdits(file.text, edits));
    }
    const p = build();
    assert.deepEqual(
        ts.getPreEmitDiagnostics(p).map((d) => d.messageText),
        []
    );
    for (const pass of passes) assert.deepEqual(run(p, pass), []);
    return files.get('input.ts');
}

test('limit readonly to field initialization and direct constructor assignments', () => {
    const text = transform(
        {
            'input.ts': `class Example {
        token: number;
        current = 0;
        #start = -1;
        #counter = 0;
        label = '';
        data: number[] = [];
        update: () => void;
        constructor(value: number) {
            this.token = value;
            this.#start = value;
            this.label = String(value);
            this.update = () => { this.current = value; };
        }
        run() { this.data.push(this.#counter++); return this.current + this.token + this.#start + this.label.length; }
    }`
        },
        propertyModifiers
    );
    assert.match(text, /private readonly token:/);
    assert.match(text, /readonly #start: number = -1/);
    assert.match(text, /private readonly label: string = ''/);
    assert.match(text, /private readonly data: number\[\]/);
    assert.match(text, /private current = 0/);
    assert.doesNotMatch(text, /readonly (current|#counter)/);
});

test('respect external readers, destructuring, subclass writes, computed keys and object assignment', () => {
    const text = transform(
        {
            'input.ts': `class Base {
        stable=1; running=0; offset=0; detail=0;
        sum(){return this.stable+this.running+this.offset+this.detail}
    }
    class Bag { value = 1; read(){return this.value} }
    class Dynamic { count = 1; read(){return this.count} }
    class Peer { #start=0; read(){return this.#start} }
    class Other { #start=1; bump(){return ++this.#start} }
    `,
            'caller.ts': `class Sub extends Base { next(){this.running++;} }
    function use(base:Base, bag:Bag, obj:Dynamic, key:keyof Dynamic){
        [base.offset] = [1];
        base['detail']+=1;
        Object.assign(bag,{value:2});
        obj[key === 'count' ? key : 'count']=2;
        return base.stable;
    }`
        },
        propertyModifiers
    );
    assert.match(text, /readonly stable/);
    assert.match(text, /readonly #start=0/);
    assert.doesNotMatch(text, /private |readonly (running|offset|detail|value|count|#start=1)/);
});

test('put mapped nested option records directly in constructors and preserve recursive and shared types', () => {
    const text = transform(
        {
            'input.ts': `class Packet {g1(){return 1}}
    type Payload<T>={data:T|undefined};
    type EntryOptions<T> = {
        // 700 obf: bootstrap.data
        payload:Payload<T>;
    };
    type Unused={ignored:boolean};
    type Tree={next:Tree|null};
    export type Point={x:number;y:number};
    export class Entry { constructor(arg0:EntryOptions<Packet>){arg0.payload.data?.g1()} }
    `
        },
        inlineRecords
    );
    assert.match(text, /constructor\(arg0:\{\s*\/\/ 700 obf: bootstrap\.data\s*payload:\{data:Packet\|undefined\}/);
    assert.match(text, /type Tree=\{next:Tree\|null\}/);
    assert.match(text, /export type Point=/);
    assert.doesNotMatch(text, /Payload|EntryOptions|Unused/);
});

test('convert staged method registration and recursive local calls to one class', () => {
    const text = transform(
        {
            'input.ts': `export interface List {
        read:()=>number;
        sum:(value:number)=>number;
        clear:()=>void;
    }
    export const List = () => {
        let value=2;
        let rec:(value:number)=>number;
        const obj={read(){return value}} as List;
        rec=(n:number):number=>{return n===0?0:value+rec(n-1)};
        obj.sum=rec;
        Object.assign(obj,{clear():void{value=0}});
        return obj;
    };
    export const list=List();`
        },
        stagedFactories,
        instanceClasses,
        propertyModifiers
    );
    assert.match(text, /export class List/);
    assert.match(text, /new List\(\)/);
    assert.doesNotMatch(text, /Object\.assign|interface List|let rec/);
    const exports = {};
    runInNewContext(
        ts.transpileModule(text, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText,
        { exports }
    );
    assert.equal(exports.list.sum(3), 6);
    exports.list.clear();
    assert.equal(exports.list.read(), 0);
});

test('a helper with an unrelated explicit receiver cannot mutate a class property of the same name', () => {
    const text = transform(
        {
            'input.ts': `class Owner{
        myList:number;
        constructor(value:number){ this.myList=value; }
    }
    interface Widget { myList:string; label:string; }
    function setList(this:Widget, value:string){this.myList=value}
    `
        },
        propertyModifiers
    );
    assert.match(text, /readonly myList:number/);
    assert.doesNotMatch(text, /readonly myList:string/);
});

test('move validation before a default-library array while keeping a user-defined allocation in place', () => {
    const input = `class Item {
        bytes: Uint8Array;
        constructor(id?:number) {
            this.bytes = new Uint8Array(16);
            if(id===undefined){throw new Error('missing');}
        }
    }`;
    const text = transform({ 'input.ts': input }, constructorGuards);
    assert.ok(text.indexOf('throw') < text.indexOf('new Uint8Array'));
    const withLocal =
        `export class Uint8Array { constructor(n:number){notify(n)} }
    function notify(n:number){}\n` + input;
    assert.equal(transform({ 'input.ts': withLocal }, constructorGuards), withLocal);
});

test('retain a blank line before mapped methods on factories that stay callable', () => {
    const code = transform(
        {
            'input.ts': `export interface Pair { first():number; second():number; }
    export const Pair=()=>{
        const obj={
            first(){return 1;},
            // 700 obf: bootstrap.pair.b
            second(){return 2;}
        };
        return obj;
    };`
        },
        stagedFactories
    );
    assert.match(code, /return 1;\},\n\s*\n\s*\/\/ 700 obf:/);
});
