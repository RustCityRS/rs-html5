import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { closureClasses } = await import('./closure-classes.mjs');
const { ts } = await import('./compiler.mjs');

const factory = `// mapped factory
export interface Table {
    // mapped lookup
    lookup: unknown;
    replace: (n:number)=>void;
    reset: ()=>void;
    owner: ()=>Table;
}
export const Table = (initial:number) => {
    let state=initial;
    let flush:()=>void;
    const table={
        lookup(){return state;},
        owner(){ const result: typeof table = table; return result; }
    } as Table;
    Object.assign(table,{
        // mapped replace
        replace(n:number){state=n;flush();},
        lookup(){return state+1;}
    });
    flush=()=>{state*=2;};
    {
        table.reset=flush;
    }
    const unused=table.reset;
    return table;
};`;

test('preserves captured state, own properties, method overrides and direct calls across files', () => {
    const sources = new Map([
        ['Table.ts', factory],
        [
            'Main.ts',
            `import {Table as Create} from './Table';
export const make = ():ReturnType<typeof Create> => Create(5);`
        ]
    ]);
    closureClasses(sources);
    const code = sources.get('Table.ts');
    assert.match(code, /export class Table/);
    assert.doesNotMatch(code, /as Table|interface Table|unused/);
    assert.equal(code.match(/this\.lookup =/g).length, 1);
    for (const label of ['factory', 'lookup', 'replace']) assert.ok(code.includes('// mapped ' + label));
    assert.match(sources.get('Main.ts'), /new Create\(5\)/);
    const out = ts.transpileModule(code, {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }
    }).outputText;
    const exports = {};
    Function('exports', out)(exports);
    const one = new exports.Table(5);
    const two = new exports.Table(10);
    const { lookup, replace } = one;
    assert.deepEqual(Object.keys(one), ['lookup', 'owner', 'replace', 'reset']);
    assert.equal(lookup(), 6);
    assert.equal(one.owner(), one);
    replace(7);
    assert.equal(lookup(), 15);
    assert.equal(two.lookup(), 11);
});

test('leaves callable references and alternate return paths intact', () => {
    const sources = new Map([
        ['Table.ts', factory + '\nexport const callback=Table;'],
        ['Other.ts', factory.replace('let state=initial;', 'if (initial<0)return null;let state=initial;')],
        ['Observed.ts', factory.replace('Object.assign(table', 'Object.keys(table); Object.assign(table')],
        ['Receiver.ts', factory.replace('return state;', 'return this;')]
    ]);
    const original = new Map(sources);
    closureClasses(sources);
    assert.deepEqual(sources, original);
});

test('inlines only private aliases with a single use and retains shared method identity', () => {
    const source = `export interface Counter { next: () => number; first: () => number; second: () => number }
export const Counter = () => {
    let value = 0;
    const result = {next() {return value++;}} as Counter;
    const get = () => value;
    result.first = get;
    const alias = result.first;
    result.second = alias;
    return result;
};`;
    const sources = new Map([['Counter.ts', source]]);
    const { diagnostics } = closureClasses(sources);
    assert.equal(diagnostics.length, 0);
    const code = sources.get('Counter.ts');
    assert.match(code, /this.first = \(\) => value/);
    assert.match(code, /const alias = result.first/);
    assert.match(code, /this.second = alias/);
});
