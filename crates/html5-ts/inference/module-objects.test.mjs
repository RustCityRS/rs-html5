import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { moduleObjects } = await import('./module-objects.mjs');
const { directExports } = await import('./direct-exports.mjs');

function rewrite(input) {
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, noLib: true, noResolve: true, types: [], strict: true };
    for (const pass of [moduleObjects, directExports]) {
        const host = ts.createCompilerHost(options, true);
        host.readFile = (name) => (name === 'test.ts' ? input : undefined);
        const program = ts.createProgram(['test.ts'], options, host);
        const file = program.getSourceFile('test.ts');
        assert.equal(file.parseDiagnostics.length, 0);
        input = applyEdits(input, pass(file, program.getTypeChecker()));
    }
    return input;
}

function evaluate(input, probe) {
    const js = ts.transpileModule(input, {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }
    }).outputText;
    return runInNewContext(js + '\n' + probe, { exports: {} });
}

test('builds an exported typed literal with mapped methods, captures and one shared callback', () => {
    const fixture = `interface Api { init(n: number): void; get(): number; reset(): void }
    // 858 obf: bootstrap.x.a
    const field_7 = {} as Api;
    let count = 0;
    Object.assign(field_7, {
        // 858 obf: bootstrap.x.b
        init(n: number) { count = n; },
        // 858 obf: bootstrap.x.c
        get() { return count; }
    });
    const get = field_7.get;
    const reset = (): void => { count = 0; };
    // 858 obf: bootstrap.x.d
    field_7.reset = reset;
    const callbacks = [reset, get];
    // 858 obf: bootstrap.x
    export const Stats = field_7;`;
    const output = rewrite(fixture);
    assert.match(output, /\/\/ 858 obf: bootstrap\.x\nexport const Stats: Api = \{/);
    assert.doesNotMatch(output, /field_7|Object\.assign| as Api/);
    for (const key of ['a', 'b', 'c', 'd']) assert.ok(output.includes('bootstrap.x.' + key));
    const probe = `exports.Stats.init(9); const n=callbacks[1](); callbacks[0]();
        JSON.stringify([n,exports.Stats.get(),callbacks[0]===exports.Stats.reset,Object.keys(exports.Stats)])`;
    assert.equal(evaluate(output, probe), evaluate(fixture, probe));
});

test('keeps a private implementation in the method body and preserves lexical this', () => {
    const input = `interface API {get(): number; twice(x:number):number}
    function create(this:{value:number}) {
        const result={} as API;
        const double=(x:number)=>{ return 2*x; };
        result.twice=double;
        result.get=()=>{return this.value;};
        return result;
    }`;
    const output = rewrite(input);
    assert.match(output, /const result: API = \{/);
    assert.match(output, /twice\(x:number\)/);
    assert.doesNotMatch(output, /double/);
    assert.match(output, /get: \(\)=>/);
    assert.equal(evaluate(output, 'create.call({value:7}).get()'), 7);
});

test('keeps dependent constants out of the temporal dead zone', () => {
    const input = `interface Limits { bits:number; mask:number; test(v:number):number }
    const source={bits:3} as Limits;
    source.mask=(1 << source.bits) - 1;
    Object.assign(source,{test(v:number){return v & source.mask;}});
    export const Limits=source;`;
    const output = rewrite(input);
    assert.match(output, /const bits = 3;/);
    assert.match(output, /export const Limits: Limits = \{/);
    assert.doesNotMatch(output, /Object\.assign| as Limits/);
    assert.equal(evaluate(output, 'exports.Limits.test(10)'), 2);
});

test('preserves evaluation order, early observations and later overrides', () => {
    const input = `interface Api { one: number; two: number; run():number }
    const events: string[] = [];
    const record = (s:string)=>events.push(s);
    const x={} as Api;
    x.one=record('one');
    record('setup');
    x.two=record('two');
    events.push(Object.keys(x).join(','));
    Object.assign(x,{run(){return 3;}});
    const saved=x.run;
    x.run=()=>4;
    export const Data=x;`;
    const probe = 'JSON.stringify([events,saved(),exports.Data.run(),exports.Data.one,exports.Data.two])';
    assert.equal(evaluate(rewrite(input), probe), evaluate(input, probe));
});

test('leaves observable targets, accessors, prototype hooks and shared bases alone', () => {
    for (const data of [
        'const x={} as Api; register(x); Object.assign(x,{f(){}});',
        'const x={} as Api; const read=()=>x; register(read()); x.f=()=>1;',
        'const x={} as Api; Object.assign(x,{get f(){ return callback; }});',
        'const x={} as Api; Object.assign(x,{__proto__: null});',
        'const x=base() as Api; Object.assign(x,{f(){}});',
        'const Object=custom; const x={} as Api; Object.assign(x,{f(){}});',
        'const x={} as Api; Object.assign(x,{...data});'
    ])
        assert.equal(rewrite(data), data);
});
