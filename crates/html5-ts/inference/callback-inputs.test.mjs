import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler, finishCallers } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');
function run(source) {
    const files = new Map([['Source.ts', source]]);
    finishCallers(files);
    assert.deepEqual(
        compiler(files)().diagnostics.map((d) => d.messageText),
        []
    );
    return files.get('Source.ts');
}
test('implementation parameters follow the actual target signature after installation', () => {
    const result = run(`
       export class Image { n=1 }
       class Surface {
           draw:(x:number,image:Image)=>void=()=>{};
       }
       const surface=new Surface();
       surface.draw=(x:unknown,image:unknown)=>{console.log((x as number)*2,(image as Image).n);};
    `);
    assert.match(result, /draw=\(x:number,image:Image\)/);
    assert.doesNotMatch(result, /x as number/);
});
test('asserted slots do not provide evidence for the assigned function', () => {
    const result = run(`
        let fn:(x:unknown)=>void=()=>{};
        (fn as (x:number)=>void)=(x:unknown)=>{console.log(x)};
    `);
    assert.match(result, /\(x:unknown\)=>\{console/);
});
const guard = `
class Options {
  readonly #data: number[]|null;
  constructor(items:number[]|null){this.#data=items}
  data(){return this.#data}
}
function copy(input?:Options){
    const var1 = 7;
    const out:number[]=[];
    if(input!==undefined && input.data()!==null){
        out.push.apply(out,input.data() as number[]);
    } else { out.push(var1); }
    return out;
}`;
test('a readonly getter stays behind the optional receiver check and feeds one narrowed local', () => {
    const result = run(guard);
    assert.match(result, /const var2 = input === undefined \? null : input.data\(\);/);
    assert.doesNotMatch(result, / as number/);
    const execute = (s) =>
        Function(
            ts.transpileModule(s, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText +
                ';return [copy(),copy(new Options(null)),copy(new Options([2,3]))]'
        )();
    assert.deepEqual(execute(result), execute(guard));
});
test('a mutable getter retains its separate calls', () => {
    const result = run(guard.replace('readonly #data', '#data'));
    assert.match(result, /input.data\(\) as number/);
});
