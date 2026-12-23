import { test } from 'node:test';
import assert from 'node:assert/strict';
import './test-compiler.mjs';
const { ts, applyEdits } = await import('./compiler.mjs');
const { publicRecords } = await import('./public-records.mjs');

function transform(input) {
    const options = {
        strict: true,
        noLib: true,
        types: [],
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler
    };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (file) => input[file];
    host.fileExists = (file) => Object.hasOwn(input, file);
    host.directoryExists = () => true;
    const program = ts.createProgram(Object.keys(input), options, host);
    const result = { ...input };
    for (const { file, edits } of publicRecords(program, program.getSourceFiles())) result[file.fileName] = applyEdits(file.text, edits);
    return result;
}

test('renderer contracts follow mixed imports, preserve method types and share identical requirements', () => {
    const output = transform({
        '/Buffer.ts': 'export interface Buffer {}',
        '/A.ts': `import type { Buffer } from './Buffer';
export type ARenderer = { ready: boolean; draw: (arg0: Buffer) => void; };
export const A = (arg0: { renderer: ARenderer }) => { let holder: ARenderer; holder = arg0.renderer; };`,
        '/B.ts': `export type BRenderer = { ready: boolean; draw: (arg0: string) => void; };`,
        '/State.ts': `import { A, type ARenderer } from './A';
import type { BRenderer } from './B';
export type EffectRenderer = ARenderer & BRenderer;
export function render(source: EffectRenderer) { A({renderer:source}); }`
    });
    assert.match(output['/A.ts'], /holder: typeof arg0.renderer/);
    assert.match(output['/State.ts'], /import \{ A \}/);
    assert.match(output['/State.ts'], /import type \{ Buffer \}/);
    assert.equal(output['/State.ts'].match(/ready: boolean/g).length, 1);
    assert.equal(output['/State.ts'].match(/draw: /g).length, 2);
    assert.doesNotMatch(output['/State.ts'], /Renderer|from '.\/B'/);
    assert.deepEqual(transform(output), output);
});

test('drops exported options while leaving private, canonical, and runtime-backed types alone', () => {
    const output = transform({
        '/Config.ts': `type LocalOptions = { active: boolean };
export type Int64Parts = { low: number; high: number };
export type ServiceRenderer = { ready: boolean };
export const ServiceRenderer = () => ({ready:true});
export type ConfigOptions = { count?: number };`,
        '/Client.ts': `import type { ConfigOptions as Settings } from './Config';
let settings: Settings | undefined;`
    });
    assert.equal(output['/Client.ts'].trim(), 'let settings: { count?: number } | undefined;');
    assert.match(output['/Config.ts'], /type LocalOptions/);
    assert.match(output['/Config.ts'], /type Int64Parts/);
    assert.match(output['/Config.ts'], /type ServiceRenderer/);
});
