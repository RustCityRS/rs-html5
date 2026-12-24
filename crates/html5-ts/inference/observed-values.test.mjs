import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { finishValues } = await import('./nominal.mjs');
const { ts } = await import('./compiler.mjs');

function refine(files) {
    const sources = new Map(Object.entries(files));
    finishValues(sources);
    const emit = (source) =>
        ts.transpileModule(source, {
            compilerOptions: {
                module: ts.ModuleKind.ESNext,
                target: ts.ScriptTarget.ESNext,
                verbatimModuleSyntax: true
            }
        }).outputText;
    for (const [file, text] of sources) assert.equal(emit(text), emit(files[file]), file);
    return Object.fromEntries(sources);
}

const sensors = `
    export class Thermometer {
        sample() { return 1; }
        reset() {}
        calibrate() {}
    }
    export class Dial {
        sample() { return 2; }
        turn() {}
    }`;

test('combine member uses of the same value even through a constant alias', () => {
    const result = refine({
        'sensors.ts': sensors,
        'read.ts': `export function read(value: unknown) {
            const sensor=value;
            (value as {reset:()=>void}).reset();
            return (sensor as {sample:()=>number}).sample();
        }
        export function different(value:unknown) {return (value as {sample:()=>number}).sample();}`
    })['read.ts'];
    assert.match(result, /read\(value: Thermometer\)/);
    assert.match(result, /return sensor.sample\(\)/);
    assert.match(result, /different\(value:unknown\)/);
    assert.doesNotMatch(result, /value as \{reset/);
});

test('ignore ambiguous owners, contradictory writes and shadowed bindings', () => {
    const code = `export function read(value: unknown) {
        (value as {reset:()=>void}).reset();
        return (value as {sample:()=>number}).sample();
    }`;
    assert.equal(refine({ 'read.ts': code, 'sensors.ts': sensors + 'export class Other extends Thermometer {}' })['read.ts'], code);
    const other = code + 'read({sample:()=>5,reset:()=>{}});';
    assert.equal(refine({ 'read.ts': other, 'sensors.ts': sensors })['read.ts'], other);
    const shadowed = `export function sample(p: unknown){return (p as {sample:()=>number}).sample();}
        export function reset(p: unknown){(p as {reset:()=>void}).reset();}`;
    assert.equal(refine({ 'sensors.ts': sensors, 'read.ts': shadowed })['read.ts'], shadowed);
});

test('resolve a mapped result even when the partial receiver cannot be replaced', () => {
    const output = refine({
        'sensors.ts': sensors,
        'factory.ts': `import {Thermometer} from './sensors';
            const t=new Thermometer();
            export class Factory {
                // 38 obf: library.lib.f
                get(n:number):unknown {
                    function nested() {return false;}
                    if (n===1) return null;
                    if (n===2) return undefined;
                    return t;
                }
                private other=1;
            }`,
        'use.ts': `export function test(factory: {
            // 38 obf: library.f
            get: (n:number) => unknown
        }) { return factory.get(1); }
        test({get: n=>null});`
    });
    assert.match(output['factory.ts'], /get\(n:number\):Thermometer \| null \| undefined/);
    assert.match(output['use.ts'], /get: \(n:number\) => Thermometer \| null \| undefined/);
    assert.doesNotMatch(output['use.ts'], /import type \{ Factory/);
});

test('retain additional factory methods without emitting another copy of the return type', () => {
    const result = refine({
        'sensors.ts': sensors,
        'factory.ts': `import {Thermometer} from './sensors';
            const make=()=>Object.assign(new Thermometer(), { release() {} });
            export class Factory { get(): unknown {return make();} }`
    })['factory.ts'];
    assert.match(result, /get\(\) \{return make\(\);/);
});

test('a cast cannot discard the successful branch of an installed method', () => {
    const input = `export class Service { static create: () => undefined; }
        const make = () => Math.random() ? new Service() : undefined;
        Service.create = make as () => undefined;`;
    const result = refine({ 'service.ts': input })['service.ts'];
    assert.match(result, /static create: typeof make/);
    assert.match(result, /Service.create = make;/);
    const multiple = input + '\nService.create=() => undefined;';
    assert.equal(refine({ 'service.ts': multiple })['service.ts'], multiple);
});
