import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { compiler } = await import('./nominal.mjs');
const { ts, applyEdits } = await import('./compiler.mjs');
const { forwardedServices, inheritedInputs } = await import('./forwarded-services.mjs');

function run(source, pass) {
    const sources = new Map([['main.ts', source]]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(
        diagnostics.map((d) => d.messageText),
        []
    );
    const groups = pass(program, files);
    const output = applyEdits(
        source,
        groups.flatMap((g) => g.edits)
    );
    sources.set('main.ts', output);
    assert.deepEqual(
        inspect().diagnostics.map((d) => d.messageText),
        []
    );
    assert.equal(ts.transpileModule(source, {}).outputText, ts.transpileModule(output, {}).outputText);
    return output;
}

const setup = `
export class Archive {
  static get(n:number):number;
  static get(n:string):string;
  static get(n:unknown):unknown{return n;}
}
let services:{ archive:{ get:(n:number)=>unknown } };
function setup(arg:{archive:typeof Archive}){ services=arg; }
export function read(){return services.archive.get(1);}
`;
test('carries overloaded services from the setup input into stored options', () => {
    assert.match(run(setup, forwardedServices), /let services:\{ archive:typeof Archive \}/);
    const mixed = setup + `function reload(arg:{archive:{get:(n:number)=>string}}){ services=arg; }`;
    assert.equal(run(mixed, forwardedServices), mixed);
});

test('resolves the actual imported service and skips a parameter shadowed outside setup', () => {
    const sources = new Map([
        ['archive.ts', setup],
        [
            'main.ts',
            `
            import type { Archive as Repository } from './archive';
            let first:{ service:{ get:(n:number)=>unknown } };
            let second:{ service:{ get:(n:number)=>unknown } };
            function initialize(opts:{service:typeof Repository}) { first=opts; }
            function attach(Repository:{get(n:number):string}, opts:{service:typeof Repository}) { second=opts; }
        `
        ]
    ]);
    const inspect = compiler(sources);
    const { program, files, diagnostics } = inspect();
    assert.deepEqual(diagnostics, []);
    const groups = forwardedServices(program, files).filter((g) => g.file.fileName.endsWith('main.ts'));
    assert.equal(groups.length, 1);
    const result = applyEdits(sources.get('main.ts'), groups[0].edits);
    assert.match(result, /let first:\{ service:typeof Repository/);
    assert.match(result, /let second:\{ service:\{ get:/);
    sources.set('main.ts', result);
    assert.deepEqual(inspect().diagnostics, []);
});

const members = `
// 152 obf: init.actions.aa
getID():number;
// 152 obf: init.actions.bb
getItem():string|null;
// 152 obf: init.actions.cc
has():boolean;`;
const input = `
// 152 obf: init.aa
getID:()=>unknown;
// 152 obf: init.bb
getItem:()=>unknown;
// 152 obf: init.cc
has:()=>boolean;`;
const consumer = `
export interface Base {${members}}
export interface Image extends Base {size:number;}
export interface Other extends Omit<Base,'getID'> {
  // 152 obf: init.other.aa
  getID():number;
}
function pass(arg:{getItem:()=>unknown;has:()=>boolean}) {return arg.getItem();}
export function open(item:{${input}}) {return pass(item);}
`;

test('uses original mapped declarations shared by derived inputs', () => {
    const result = run(consumer, inheritedInputs);
    assert.match(result, /function open\(item:Base\)/);
    assert.match(result, /function pass\(arg:Base\)/);
});
test('does not merge unrelated owners or mismatched mapping keys', () => {
    const distinct = consumer + `export interface Unrelated {${members}}`;
    const missing = consumer.replace('init.aa', 'init.unknown');
    assert.equal(run(distinct, inheritedInputs), distinct);
    assert.equal(run(missing, inheritedInputs), missing);
});
