import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { moduleTypes } = await import('./module-types.mjs');

function infer(source, dependency) {
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, noLib: true, noResolve: true, strict: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    const files = { 'fixture.ts': source };
    if (dependency) files['factory.ts'] = dependency;
    host.readFile = (file) => files[file.replaceAll('\\', '/').split('/').at(-1)];
    host.fileExists = (file) => host.readFile(file) !== undefined;
    const program = ts.createProgram(Object.keys(files), options, host);
    return applyEdits(source, moduleTypes(program.getSourceFile('fixture.ts'), program.getTypeChecker()));
}

const record = `interface Api { item: { value: unknown; id: number } }
const config = {} as Api;
(config.item as { value: unknown; id: number } | { id: 2 }) = { id: 2 };
function load() { config.item.value = 20; }`;

test('identifies an absent property initialized later through the same record', () => {
    const expected = record.replace('value:', 'value?:').replace(/\(config\.item as .*?\) = /, 'config.item = ');
    assert.equal(infer(record), expected);
    const possiblyUndefined = record.replaceAll('value: unknown', 'value: string | undefined');
    assert.equal(infer(possiblyUndefined), expected.replace('value?: unknown', 'value?: string | undefined'));
});

test('keeps required fields without a corresponding write and rejects excess initial keys', () => {
    for (const source of [
        record.replace('load()', 'load(config: Api)'),
        record.replace('= { id: 2 };', '= { id: 2, extra: true };'),
        record.replace('config.item.value = 20;', ''),
        record.replaceAll('value: unknown', 'value: number')
    ])
        assert.equal(infer(source), source);
});

const provider = `import { Factory } from './factory';
interface Api { get: () => Factory }
interface Shape { read(): number }
let storage: Shape;
const config = { get() { return storage; } } as Api;
function init() { storage = (Factory as (() => ReturnType<typeof Factory>) & typeof Factory)(); }`;

test('ties the private annotation to the factory and getter even with unresolved imports', () => {
    assert.equal(infer(provider), provider.replace('storage: Shape', 'storage: Factory'));
    const conflict = provider + '\nfunction reset() { storage = fallback(); }';
    assert.equal(infer(conflict), conflict);
    const shadow = provider.replace('init()', 'init(Factory: () => Shape)');
    assert.equal(infer(shadow), shadow);
});

test('checks an imported factory result before replacing an anonymous getter shape', () => {
    const anonymous = provider.replace('get: () => Factory', 'get: () => { read(): number }');
    assert.equal(infer(anonymous), anonymous);
    const implementation = 'export interface Factory { read(): number; } export declare const Factory: () => Factory;';
    assert.equal(infer(anonymous, implementation), provider.replace('storage: Shape', 'storage: Factory'));
    assert.equal(infer(anonymous, implementation.replace('read()', 'write()')), anonymous);
});

test('removes obsolete synthetic types and only drops compatible union writes', () => {
    const source =
        provider.replace('interface Shape', '// 780 mapped synthetic interface\ninterface Shape') +
        '\nlet target: { read(): number };\n(target as { read(): number } | Shape) = storage;';
    const implementation = 'export interface Factory { read(): number; } export declare const Factory: () => Factory;';
    const concrete = infer(source, implementation);
    assert.doesNotMatch(concrete, /Shape|synthetic interface/);
    assert.match(concrete, /\ntarget = storage;/);
    const unresolved = infer(source);
    assert.doesNotMatch(unresolved, /Shape|synthetic interface/);
    assert.match(unresolved, /\| Factory\) = storage;/);
    assert.match(infer(source + '\nlet other: Shape;'), /interface Shape/);
});

const dictionary = `// 780 mapped synthetic interface
interface Shape {
    // 780 obf: bootstrap.length
    length: number;
}
// 780 obf: bootstrap.ab.c
const flags = {} as Shape;
function set(index: number, enabled: boolean) { (flags as typeof flags & Array<boolean>)[index] = enabled; }
function get(index: number) {
    return (flags as typeof flags & Array<unknown>)[index] === undefined || (flags as typeof flags & Array<boolean>)[index] === true;
}
flags.length = 0;`;

test('models a sparse dictionary without introducing an array or losing mapping comments', () => {
    const result = infer(dictionary);
    assert.doesNotMatch(result, /Shape|Array|synthetic interface/);
    assert.match(result, /bootstrap.ab.c\nconst flags: \{ \[index: number\]: boolean \| undefined;/);
    assert.match(result, /bootstrap.length\n    length\?: number \} = \{\};/);
    assert.ok(result.includes('flags[index] = enabled;'));
    assert.ok(result.includes('flags[index] === undefined || flags[index] === true;'));
    assert.ok(result.endsWith('flags.length = 0;'));
});

test('leaves unverified keys, conflicting values, and escaping objects unchanged', () => {
    for (const source of [
        dictionary.replace('index: number', 'index: string'),
        dictionary.replace('enabled: boolean', 'enabled: string'),
        dictionary.replace('flags.length = 0;', ''),
        dictionary + '\nuse(flags);'
    ])
        assert.equal(infer(source), source);
});
