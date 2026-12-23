import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { instanceClasses } = await import('./instance-classes.mjs');

function transform(text) {
    const options = { strict: true, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, types: [], lib: ['lib.es5.d.ts'] };
    const host = ts.createCompilerHost(options, true);
    const read = host.readFile;
    host.readFile = (path) => (path === 'input.ts' ? text : read(path));
    const build = () => ts.createProgram(['input.ts'], options, host);
    const p = build();
    const changes = instanceClasses(p, [p.getSourceFile('input.ts')]);
    if (!changes.length) return { code: text };
    text = applyEdits(text, changes[0].edits);
    const updated = build();
    assert.deepEqual(
        ts.getPreEmitDiagnostics(updated).map((d) => d.messageText),
        []
    );
    assert.deepEqual(instanceClasses(updated, [updated.getSourceFile('input.ts')]), []);
    const exports = {};
    runInNewContext(ts.transpileModule(text, { compilerOptions: options }).outputText, { exports });
    return { code: text, ...exports };
}

const source = `interface Options { myID:number; myList:unknown; }
// 733 obf: bootstrap.aa
export interface Counter {
    // 733 obf: bootstrap.aa.q
    current: () => number;
    inc: (step:number) => number;
}
// 733 obf: bootstrap.aa.a
// 733 obf: bootstrap.aa
export const Counter = (arg0: Options) => {
    let var1 = -1;
    if (arg0.myID !== undefined && arg0.myList !== undefined) {
        var1 = arg0.myID;
        const var2 = arg0.myList;
    } else { throw new Error('missing option'); }
    let var3 = 0;
    const var4: Counter = {
        current() { return var3; },
        inc(var3) { method_6(var3); return var5(); }
    };
    const var5 = var4.current;
    const method_6 = (step:number):void => {var3+=step;};
    return var4;
};`;
test('turn instance state and helpers into private members with scoped names and public mappings', () => {
    const { code, Counter, first } = transform(
        source +
            `
        export const first:ReturnType<NonNullable<typeof Counter>>=Counter({myID:1,myList:{}});
        function other(Counter:()=>number){ return Counter(); }
    `
    );
    assert.match(code, /bootstrap\.aa\nexport class Counter/);
    assert.match(code, /bootstrap\.aa\.q\ncurrent\(\): number/);
    assert.match(code, /constructor\(arg0: Options\)/);
    assert.match(code, /this\.#method_6\(var3\)/);
    assert.match(code, /return Counter\(\)/);
    assert.doesNotMatch(code, /export interface Counter|var1 =|const var2|var5|ReturnType/);
    assert.equal(first.current, Counter.prototype.current);
    assert.equal(first.inc(2), 2);
    assert.equal(new Counter({ myID: 2, myList: {} }).current(), 0);
    assert.throws(() => new Counter({ myID: 1 }), /missing option/);
});

test('private decoder initializers execute once and nested factory calls construct instances', () => {
    const { code, A, B } = transform(`export interface A { get:()=>number; }
        export const A=(arg0:number)=>{
            let var1:number;
            const obj:A={get(){return var1;}};
            const init=(arg0:number)=>{var1=arg0;};
            init(arg0);
            return obj;
        };
        export interface B { get:()=>A; }
        export const B=()=>{
            const child=A(11);
            const obj:B={get(){return child;}};
            return obj;
        };`);
    assert.match(code, /new A\(11\)/);
    assert.doesNotMatch(code, /\binit\b/);
    const b = new B();
    assert.ok(b.get() instanceof A);
    assert.equal(b.get().get(), 11);
});

test('callbacks detached by consumers keep access to the instance', () => {
    const { read } = transform(
        source +
            `
        const counter=Counter({myID:1,myList:{}});
        export const read=counter.current;
        counter.inc(4);`
    );
    assert.equal(read(), 4);
});

test('retain alternate results, cached objects and factories used as opaque callbacks', () => {
    for (const input of [
        source.replace('return var4;', 'if(arg0.myID<0)return null;return var4;'),
        source.replace('return var4;', 'return arg0.myList;'),
        source + '\nconst factories = { Counter };',
        source + '\nconst invoke = Counter.bind(undefined);'
    ])
        assert.equal(transform(input).code, input);
});
