import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { compiler } = await import('./nominal.mjs');
const { providerReads, providerTypes } = await import('./provider-types.mjs');

function run(text) {
    const source = new Map([['Input.ts', text]]);
    const inspect = compiler(source);
    const { program, files } = inspect();
    const checker = program.getTypeChecker();
    const edits = providerTypes(program, files, () => ({})).flatMap((group) => group.edits);
    const classes = files[0].statements.filter(ts.isClassDeclaration);
    const holder = classes.find((c) => c.name.text === 'Holder');
    if (holder) {
        const ctor = holder.members.find(ts.isConstructorDeclaration);
        const field = holder.members.find((m) => m.name?.text === 'owner');
        const type = checker.getTypeAtLocation(classes.find((c) => c.name.text === 'Owner'));
        edits.push(...providerReads(ctor, checker, field, { type }));
    }
    const result = applyEdits(text, edits);
    source.set('Input.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
    return result;
}

test('follows exact provider getters after short-circuit guards and preserves other receivers', () => {
    const result = run(`class Item { value=1; }
class Definitions { static find(id:number) {return new Item();} }
class Reader { read(item:Item){return item.value;} }
class Owner {
    readonly state: Reader | null = new Reader();
    readonly defs = Definitions;
    reader(){return this.state;}
    keys(){return this.defs;}
}
class Holder {
    readonly owner:Owner;
    constructor(o:Owner){this.owner=o;}
    load(ok:boolean){
        if(!ok || this.owner.reader()===null) {return -1;}
        const var1=(this.owner.keys() as {find:(i:number)=>unknown}).find(3);
        return (this.owner.reader() as {read:(v:unknown)=>number}).read(var1);
    }
    other(owner:Owner){return (owner.reader() as {read:(v:unknown)=>number}).read(5);}
}`);
    assert.match(result, /if \(!ok\)[\s\S]*const var2 = this.owner.reader\(\);/);
    assert.match(result, /this.owner.keys\(\).find\(3\)/);
    assert.match(result, /return var2.read\(var1\)/);
    assert.match(result, /owner.reader\(\) as/);
});

test('widens actual operand stores and getters when nullable forwarders acquire real results', () => {
    const result = run(`class Item { id=0; }
const items={fetch(n:number):Item|null {return null;}};
class Service {
    static get(n:unknown):unknown {
        if(!n)return null;
        return (items.fetch as ((n:unknown)=>Item|null)&typeof items.fetch)(n);
    }
}
class Storage {
    values:(number|string)[]|null=null;
    insert(){
       this.values=new Array<number|string>(1);
       const item=Service.get(3);
       this.values[0]=item as number|string;
    }
    read():(number|string)[]|null{return this.values;}
}`);
    assert.match(result, /static get\(n:number\) \{/);
    assert.doesNotMatch(result, / as /);
    assert.equal(result.match(/Item \| null/g).length, 3);
});
