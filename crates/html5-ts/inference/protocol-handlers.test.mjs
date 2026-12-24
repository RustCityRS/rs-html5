import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { protocolHandlers } = await import('./protocol-handlers.mjs');

const registry = `
const items = { FIRST: { width: 1 }, SECOND: { width: 2 } };
type Item = (typeof items)[keyof typeof items];
export const table = items as typeof items & { lookup: Item[] };
table.lookup = [table.FIRST, table.SECOND];`;
const usage = `
import { Image } from './Image';
import { table as local } from './Local';
import { table as remote } from './Remote';
(remote.FIRST as typeof remote.FIRST & { draw: (im: { pixel: () => number }, width: unknown) => void }).draw =
    (im, width: unknown) => { im.pixel(); };
(local.FIRST as typeof local.FIRST & { draw: unknown }).draw = (remote.FIRST as typeof remote.FIRST & { draw: unknown }).draw;
function run(i: number, image: Image) {
    const item = local.lookup[i];
    if ((item as typeof item & { draw: unknown }).draw !== undefined) {
        (item as typeof item & { draw: (im: Image, width: number) => void }).draw(image, item.width);
    }
}`;

function fixture(source = usage, remote = registry) {
    return {
        '/Image.ts': 'export class Image { pixel() { return 1; } size = 4; }',
        '/Local.ts': registry,
        '/Remote.ts': remote,
        '/Use.ts': source
    };
}

function transform(input) {
    const options = { strict: true, types: [], module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler };
    const host = ts.createCompilerHost(options, true);
    const { readFile, fileExists } = host;
    host.readFile = (name) => input[name] ?? readFile(name);
    host.fileExists = (name) => Object.hasOwn(input, name) || fileExists(name);
    host.directoryExists = () => true;
    const program = ts.createProgram(Object.keys(input), options, host);
    const files = Object.keys(input).map((f) => program.getSourceFile(f));
    const output = { ...input };
    for (const { file, edits } of protocolHandlers(program, files)) output[file.fileName] = applyEdits(file.text, edits);
    return { output, program };
}

test('a checked dispatch supplies the argument types to both registries and their callbacks', () => {
    const { output } = transform(fixture());
    for (const path of ['/Local.ts', '/Remote.ts']) {
        assert.match(output[path], /import type \{ Image \} from '\.\/Image'/);
        assert.match(output[path], /draw\?: \(arg0: Image, arg1: number\)/);
    }
    assert.ok(output['/Use.ts'].includes('remote.FIRST.draw =\n    (im, width) =>'));
    assert.ok(output['/Use.ts'].includes('local.FIRST.draw = remote.FIRST.draw;'));
    assert.ok(output['/Use.ts'].includes('item.draw(image, item.width);'));
    const next = transform(output);
    assert.deepEqual(next.output, output);
    assert.deepEqual(
        next.program.getSemanticDiagnostics().map((d) => d.messageText),
        []
    );
});

test('incompatible callbacks, unresolved dispatches and conflicting imports keep their original contracts', () => {
    for (const input of [
        fixture(usage.replace('width: unknown) => {', 'width: string) => {')),
        fixture(usage.replace('image: Image', 'image: unknown')),
        fixture(usage, 'class Image {}\n' + registry)
    ]) {
        assert.deepEqual(transform(input).output, input);
    }
});
