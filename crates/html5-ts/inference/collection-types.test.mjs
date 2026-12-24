import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { collectionTypes, collectionValues, collectionReads } = await import('./collection-types.mjs');

const bag = `
export class Bag {
    data: unknown[];
    count=0;
    cursor=0;
    constructor(){this.data=new Array<unknown>(2);}
    add(x:unknown){
        const data=this.data;
        if(this.count===data.length)data.push(x);
        else data[this.count]=x;
        this.count++;
    }
    head():unknown{this.cursor=0;return this.step();}
    step():unknown{if(this.cursor===this.count)return undefined;return this.data[this.cursor++];}
    discard():unknown;
    discard(this:Bag):unknown{return remove(this,--this.cursor);}
}
const remove=(b:Bag,i:number)=>{
    const a=b.data;
    const value=a[i];
    const last=--b.count;
    a[i]=a[last];
    a[last]=undefined;
    return value;
};`;

const queue = `
export type Queue=QueueImpl;
class QueueImpl {
    data: unknown[];
    cursor=0;
    constructor(){this.data=[];}
    put(x:unknown){this.data.push(x);}
    take():unknown{
        const d=this.data;
        if(this.cursor===d.length)return undefined;
        const next=d[this.cursor];
        d[this.cursor++]=undefined;
        return next;
    }
}
export const Queue=function Queue(){return new QueueImpl();};`;

function transform(input) {
    const inspect = compiler(input);
    let base = inspect();
    const check = () =>
        assert.deepEqual(
            base.diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
            []
        );
    check();
    for (const stage of [collectionTypes, collectionValues, collectionReads]) {
        const files = new Map();
        for (const group of stage(base.program, base.files)) {
            const { file, edits, dependencies = [] } = group;
            if (!files.has(file)) files.set(file, []);
            for (const d of dependencies) files.get(file).push([0, 0, 'import type { ' + d.name + " } from '" + d.path + "';\\n"]);
            files.get(file).push(...edits);
        }
        for (const [file, edits] of files) input.set([...input.keys()][base.files.indexOf(file)], applyEdits(file.text, edits));
        base = inspect();
        check();
    }
    return input;
}

test('uses the inserted class, including the external removal helper and undefined terminal slots', () => {
    const contents =
        bag +
        `
class RecordItem {value(){return 12;}}
export const items = new Bag();
items.add(new RecordItem());
export const values:number[]=[];
for(let x:RecordItem=items.head() as RecordItem;x!==undefined;x=items.step() as RecordItem){
    values.push(x.value());
}
`;
    const input = transform(new Map([['Bag.ts', contents]]));
    const text = input.get('Bag.ts');
    assert.match(text, /class Bag<T = unknown>/);
    assert.match(text, /data: \(T \| undefined\)\[\]/);
    assert.match(text, /discard\(this:Bag<T>\):T \| undefined/);
    assert.match(text, /new Bag<RecordItem>\(\)/);
    assert.doesNotMatch(text, / as |items\.head\(\)!/);
    const out = ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } });
    const result = {};
    new Function('exports', out.outputText)(result);
    assert.deepEqual(result.values, [12]);
    assert.equal(result.items.step(), undefined);
    assert.equal(result.items.discard().value(), 12);
    assert.equal(result.items.data[0], undefined);
    assert.equal(result.items.head(), undefined);
    assert.equal(transform(new Map(input)).get('Bag.ts'), text);
});

test('links queues to active lists through guarded transfers, including a renamed import', () => {
    const client = `import {Queue as Waiting} from './Queue';
import {Bag} from './Bag';
class Request {
    value:unknown;
    constructor(p:{value:unknown}){this.value=p.value;}
    id():unknown{return this.value;}
}
const send=(x:{id:()=>number})=>x.id()+1;
const waiting=Waiting();
const active=new Bag();
waiting.put(new Request({value:4}));
for(let item=waiting.take() as {id:()=>number};item!==undefined;item=waiting.take() as {id:()=>number}){
    send(item);
    active.add(item);
}
for(let item:Request=active.head() as Request;item!==undefined;item=active.step() as Request){
    waiting.put(item);
}`;
    const input = transform(
        new Map([
            ['Queue.ts', queue],
            ['Bag.ts', bag],
            ['Client.ts', client]
        ])
    );
    const text = input.get('Client.ts');
    assert.match(text, /Waiting<Request>\(\)/);
    assert.match(text, /new Bag<Request>\(\)/);
    assert.match(text, /id\(\):number/);
    assert.doesNotMatch(text, /take\(\) as|head\(\) as|step\(\) as/);
});

test('does not guess an element type from conflicting insertions, empty collections or a reader assertion', () => {
    const input = transform(
        new Map([
            [
                'Items.ts',
                bag +
                    `
const mixed=new Bag();
mixed.add('s');
mixed.add(1);
const empty=new Bag();
const guess=empty.step() as number;`
            ]
        ])
    );
    const text = input.get('Items.ts');
    assert.equal(text.match(/new Bag\(\)/g)?.length, 2);
    assert.match(text, /empty.step\(\) as number/);
});

test('a forwarded owner value and a typed getter use the imported element class', () => {
    const client = `
import {Bag} from './Bag';
import type {Event} from './Event';
const active=new Bag();
export class Queue {
    readonly events:Bag;
    constructor(){this.events=new Bag();}
    static append(event:unknown){active.add(event);}
    store(event:Event){this.events.add(event);}
    entries():Bag{return this.events;}
}`;
    const input = transform(
        new Map([
            ['Bag.ts', bag],
            ['Client.ts', client],
            ['Event.ts', `import {Queue} from './Client'; export class Event { put(){Queue.append(this);} }`]
        ])
    );
    const text = input.get('Client.ts');
    assert.equal(text.match(/new Bag<Event>/g)?.length, 2);
    assert.match(text, /static append\(event:Event\)/);
    assert.match(text, /entries\(\):Bag<Event>/);
});

test('does not specialize escaped storage or an unguarded reader assertion', () => {
    const text = transform(
        new Map([
            [
                'Bag.ts',
                bag +
                    `
function publish(items:Bag){items.add('other');}
const escaped=new Bag();
escaped.add(1);
publish(escaped);
const safe=new Bag();
safe.add(2);
const first=safe.head() as number;`
            ]
        ])
    ).get('Bag.ts');
    assert.match(text, /escaped=new Bag\(\)/);
    assert.match(text, /safe=new Bag<number>\(\)/);
    assert.match(text, /first=safe.head\(\) as number/);
});
