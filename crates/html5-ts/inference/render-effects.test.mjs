import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { renderEffects } = await import('./render-effects.mjs');
const effectPath = 'graphics/postprocess/effects/Filter.ts';
const source = `
    import type { Texture2D } from '../../../hal/render/textures/Texture2D';
    interface Options {
        renderer: { gl: { clear(): void }; bindTexture(): void; bindOnscreenFramebuffer(value: unknown): void };
    }
    interface Receiver {
        gl: { clear(): void };
        bindTexture(): void;
        bindOnscreenFramebuffer(value: unknown): void;
    }
    interface Filter {
        draw: (source: Texture2D, target: unknown, from: number[], to: number[]) => void;
    }
    export const Filter = (params: Options) => {
        let gpu: Receiver;
        gpu = params.renderer;
        const filter = {} as Filter;
        const render = (target: unknown, from?: number[], to?: number[]) => {
            gpu.bindOnscreenFramebuffer(target);
            gpu.gl.clear();
        };
        let pass: (t: unknown, a: number[], b: number[]) => void;
        pass = (t: unknown, a: number[], b: number[]) => { render(t, a, b); };
        filter.draw = (image: Texture2D, target: unknown, from: number[], to: number[]) => {
            pass(target, from, to);
        };
        return filter;
    };
`;

function transform(input = source, call = '') {
    const options = {
        strict: true,
        types: [],
        skipLibCheck: true,
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        lib: ['lib.es5.d.ts']
    };
    const path = (file) => resolve('test/jagex7', file);
    const files = new Map([
        [
            path('graphics/runetek7/RT7Core.ts'),
            `
            import type { Framebuffer } from '../../hal/render/rendertargets/Framebuffer';
            export declare const RT7Core: {
                gl: { clear(): void } | null;
                bindTexture(): void;
                bindOnscreenFramebuffer(value: Framebuffer | null): void;
                allocate(): Framebuffer;
            };
        `
        ],
        [path('hal/render/rendertargets/Framebuffer.ts'), 'export interface Framebuffer { width: number; }'],
        [path('hal/render/textures/Texture2D.ts'), 'export interface Texture2D { pixels: number[] }'],
        [path(effectPath), input],
        [path('worker/' + effectPath), input],
        [
            path('client.ts'),
            `
            import { Filter } from './graphics/postprocess/effects/Filter';
            import { RT7Core } from './graphics/runetek7/RT7Core';
            ${call}
        `
        ]
    ]);
    const host = ts.createCompilerHost(options, true);
    const { fileExists, readFile, directoryExists } = host;
    host.fileExists = (file) => files.has(resolve(file)) || fileExists(file);
    host.readFile = (file) => files.get(resolve(file)) ?? readFile(file);
    host.directoryExists = (dir) => resolve(dir).startsWith(resolve('test')) || directoryExists(dir);
    const build = () => ts.createProgram([...files.keys()], options, host);
    const program = build();
    const groups = renderEffects(
        program,
        program.getSourceFiles().filter((file) => !file.isDeclarationFile)
    );
    assert.equal(groups.length, 1);
    const [{ file, edits }] = groups;
    assert.equal(resolve(file.fileName), path(effectPath));
    const result = applyEdits(file.text, edits);
    files.set(path(effectPath), result);
    files.delete(path('worker/' + effectPath));
    assert.deepEqual(
        ts.getPreEmitDiagnostics(build()).map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' ')),
        []
    );
    return result;
}

test('recover the active renderer and propagate the framebuffer through all forwarding functions', () => {
    const result = transform(source, 'Filter({ renderer: RT7Core }).draw({ pixels: [] }, null);');
    assert.doesNotMatch(result, /Receiver|target: unknown/);
    assert.match(result, /renderer: typeof RT7Core/);
    assert.match(result, /target: Framebuffer \| null, from\?: number\[\], to\?: number\[\]/);
    assert.match(result, /const gl = gpu\.gl!;/);
    assert.ok(result.indexOf('const gl') > result.indexOf('const render'));
});

test('a pass reading its destination rectangle directly retains the required parameter', () => {
    const result = transform(source.replace('pass(target,', 'to[0] = 1; pass(target,'));
    assert.match(result, /draw: \(source: Texture2D, target: Framebuffer \| null, from: number\[\], to: number\[\]/);
});

test('use the frame allocation result and remove the temporary shape and asserted call', () => {
    const input = source
        .replace('interface Receiver {', 'interface Temp { width: number; } interface Receiver { allocate(): unknown;')
        .replace(
            'gpu.gl.clear();',
            `
            let tmp: Temp | null = null;
            tmp = gpu.allocate() as Temp | null;
            (gpu.bindOnscreenFramebuffer as (t: Temp | null) => void)(tmp);
        `
        );
    const result = transform(input);
    assert.doesNotMatch(result, /Temp|as \(t:/);
    assert.match(result, /let tmp: Framebuffer \| null/);
    assert.match(result, /tmp = gpu.allocate\(\);/);
});
