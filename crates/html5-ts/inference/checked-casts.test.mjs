import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { checkedCasts } = await import('./checked-casts.mjs');
const { ts } = await import('./compiler.mjs');

function run(src) {
    const files = new Map([['input.ts', src]]);
    const inspect = compiler(files);
    const before = inspect();
    assert.equal(before.diagnostics.length, 0);
    checkedCasts(files, inspect, before);
    const text = files.get('input.ts');
    assert.equal(inspect().diagnostics.length, 0);
    const js = (input) => ts.transpileModule(input, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
    // Removing a TypeScript assertion can leave redundant parentheses.
    function tokens(source) {
        const tree = ts.createSourceFile('test.js', js(source), ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
        const out = [];
        function visit(node) {
            if (ts.isParenthesizedExpression(node)) return visit(node.expression);
            out.push([node.kind, ts.isToken(node) ? node.getText() : null]);
            ts.forEachChild(node, visit);
        }
        visit(tree);
        return out;
    }
    assert.deepEqual(tokens(text), tokens(src));
    return text;
}

test('remove redundant member views even when other statements in the module still need their assertions', () => {
    const text = run(`const table={value:{id:0},fallback:null};
    function consume(s:string){return s}
    function read(input:unknown, data:{id:number}){
        const a=(table as typeof table & {value?:{id:number}}).value;
        const b=(data as {id:number}).id;
        const c=consume(input as string);
        return [a,b,c] as const;
    }`);
    assert.doesNotMatch(text, /table as|data as/);
    assert.match(text, /input as string/);
    assert.match(text, /as const/);
    assert.equal(run(text), text);
});
test('preserve overloads required by other uses of a result and never delete a comment', () => {
    const text = run(`function f(n:number):number|string{return n}
    const x=(f as ((n:number)=>number)&typeof f)(1);
    x.toFixed();
    const obj={id:3};
    const z=(obj as /* user note */ {id:number}).id;`);
    assert.match(text, /f as/);
    assert.match(text, /user note/);
});

test('an unannotated function keeps the declared width of its inferred return', () => {
    const result = run('function load(){const code=1;return code as number|string;}');
    assert.match(result, /code as number\|string/);
});
test('remove assertion suffixes only where the surrounding use checks with the real value', async () => {
    const { checkedNonNull } = await import('./checked-casts.mjs');
    const text = `function read(value:unknown,maybe:{x:number}|null) {
   const stored=maybe!;
   return [maybe!.x,(value! as {x:number}).x,stored];
 }`;
    const sources = new Map([['input.ts', text]]);
    const inspect = compiler(sources);
    const result = checkedNonNull(sources, inspect, inspect());
    assert.equal(result.diagnostics.length, 0);
    assert.match(sources.get('input.ts'), /maybe!\.x,\(value as/);
    assert.match(sources.get('input.ts'), /stored=maybe!/);
});
