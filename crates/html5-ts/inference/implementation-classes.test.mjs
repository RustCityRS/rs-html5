import assert from 'node:assert/strict';
import { basename, resolve } from 'node:path';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { implementationClasses } = await import('./implementation-classes.mjs');

const factory = `
    // 1 obf: bootstrap.a
    export interface Item {
        get(): number;
        // 1 obf: bootstrap.a.x
        x: number;
    }
    interface ItemImpl extends Item {}
    // 1 obf: bootstrap.a
    class ItemImpl {
        // 1 obf: bootstrap.a.<init>
        constructor(options: { id: number }) { this.x = options.id; }
        // 1 obf: bootstrap.a.g
        get(this: Item): number { return this.x; }
    }
    export const Item = (options: { id: number }) => { return new ItemImpl(options); };
`;
const consumer = `
    import { Item as Entry } from './Item';
    const item: ReturnType<typeof Entry> = Entry({id: 4});
    const ConfigTypeList = <T>(options: { field_42: (input: { id: number }) => T }) => options.field_42({id: 9});
    const loaded = ConfigTypeList({ field_42: Entry });
`;

function run(source = factory, user = consumer) {
    const sources = new Map([
        [resolve('Item.ts'), source],
        [resolve('Use.ts'), user]
    ]);
    const options = {
        strict: true,
        skipLibCheck: true,
        types: [],
        lib: ['lib.es5.d.ts'],
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler
    };
    const host = ts.createCompilerHost(options, true);
    const { fileExists, readFile } = host;
    host.fileExists = (path) => sources.has(resolve(path)) || fileExists(path);
    host.readFile = (path) => sources.get(resolve(path)) ?? readFile(path);
    const build = () => ts.createProgram([...sources.keys()], options, host);
    const program = build();
    const result = {};
    for (const { file, edits } of implementationClasses(program, program.getSourceFiles())) {
        const text = applyEdits(file.text, edits);
        sources.set(resolve(file.fileName), text);
        result[basename(file.fileName, '.ts')] = text;
    }
    if (Object.keys(result).length)
        assert.deepEqual(
            ts.getPreEmitDiagnostics(build()).map((d) => d.messageText),
            []
        );
    return result;
}

test('promote direct forwarding wrappers, keeping field mappings and contextual config constructors', () => {
    const result = run();
    assert.match(result.Item, /export class Item {/);
    assert.match(result.Item, /bootstrap\.a\.x\s*x: number/);
    assert.match(result.Item, /bootstrap\.a\.<init>\s*constructor/);
    assert.doesNotMatch(result.Item, /ItemImpl|interface Item/);
    assert.match(result.Use, /item: Entry = new Entry\(/);
    assert.match(result.Use, /field_42: \(options\) => new Entry\(options\)/);
});

test('keep transformed arguments, extra statements, escaped classes and indirect callers callable', () => {
    assert.deepEqual(run(factory.replace('new ItemImpl(options)', 'new ItemImpl({id: options.id + 1})')), {});
    assert.deepEqual(run(factory.replace('return new', 'options.id++; return new')), {});
    assert.deepEqual(run(factory + 'const escaped = ItemImpl;'), {});
    assert.deepEqual(run(factory, consumer + 'const callback = Entry;'), {});
    assert.deepEqual(run(factory, "import * as types from './Item'; types.Item({id: 1});"), {});
});
