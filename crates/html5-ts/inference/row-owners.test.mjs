import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { rowOwners } = await import('./row-owners.mjs');

function transform(source) {
    const sources = new Map([['file.ts', source]]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const result = applyEdits(
        source,
        rowOwners(program, files, ({ node, candidate }) => ({ edits: [[node.getStart(), node.end, candidate.name]] })).flatMap(
            (g) => g.edits
        )
    );
    sources.set('file.ts', result);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    const emit = (s) => ts.transpileModule(s, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    assert.equal(emit(result), emit(source));
    return result;
}

const data = `
export class Colour {
    a=1;
    b=2;
    getName():string{return '';}
    getTone():boolean{return true;}
    width(i:number):number{if(i===0||i===2){return this.a;}else{return this.b;}}
}
export class List {
    records():{x:number;y:number;entry:{getName:()=>unknown;getTone:()=>boolean;width:(i:number)=>number}|null}[]{return this.values;}
    values:{x:number;y:number;entry:{getName:()=>unknown;getTone:()=>boolean;width:(i:number)=>number}|null}[]=[];
    size():number{return this.values.length;}
    clear():void{}
}
let source:{x:number;y:number;list:{records:()=>unknown;size:()=>unknown;clear:()=>unknown}}[]=[];
function load(value:{x:number;y:number;list:{records:()=>unknown;size:()=>unknown;clear:()=>unknown}}[]){
    source=value;
}
function read(){
    const row=source[0].list;
    const records=row.records();
    const item=(records as Array<unknown>)[0];
    return (item as {entry:{width:()=>number}}).entry.width();
}
`;

test('bind nested record methods to concrete classes before considering omitted selector inputs', () => {
    const result = transform(data);
    assert.match(result, /width\(i\?:number\)/);
    assert.match(result, /entry:Colour\|null/);
    assert.match(result, /list:List/);
});

test('never change arithmetic or unrelated method parameters', () => {
    const changed = data.replace('if(i===0||i===2){return this.a;}else{return this.b;}', 'return this.a+i;');
    const { program, files } = compiler(new Map([['file.ts', changed]]))();
    const proposals = rowOwners(program, files, ({ node, candidate }) => ({ edits: [[node.getStart(), node.end, candidate.name]] }));
    assert.ok(proposals.every((group) => group.edits.every(([, , text]) => text !== '?')));
    const supplied = data.replace('width:()=>number', 'width:(i:number)=>number').replace('.entry.width();', '.entry.width(0);');
    assert.match(transform(supplied), /width\(i:number\)/);
});

test('remove a redundant extra-method assertion on an actual class without losing nullable storage', () => {
    const changed = data.replace('getName():string', 'other(){return 1;} getName():string').replace(
        'size():number{return',
        `
        extra(){
            const value=this.values[0];
            return (value.entry! as {getName:()=>unknown;getTone:()=>boolean;width:(i:number)=>number} & {other:()=>number}).other();
        }
        size():number{return`
    );
    const text = transform(changed);
    assert.match(text, /entry:Colour\|null/);
    assert.doesNotMatch(text, /entry! as/);
});

test('do not pick among ambiguous service classes', () => {
    const result = transform(data + 'export class AlsoColour extends Colour{}');
    assert.doesNotMatch(result, /entry:Colour/);
    assert.doesNotMatch(result, /width\(i\?:number\)/);
});

test('a concrete callback result still satisfies the partial input that originally read unknown', () => {
    const src =
        'export class Source { enabled(x:number):boolean{return true;} other=1; }\n' +
        data
            .replace("getName():string{return '';}", "getName(input:Source):string{return '';}")
            .replaceAll('getName:()=>unknown', 'getName:(input:{enabled:(key:unknown)=>unknown})=>unknown');
    assert.match(transform(src), /entry:Colour\|null/);
    const bad = src.replaceAll('enabled:(key:unknown)=>unknown', 'enabled:(key:string)=>unknown');
    assert.doesNotMatch(transform(bad), /entry:Colour\|null/);
});
