import assert from 'node:assert/strict';
import { test } from 'node:test';
import './test-compiler.mjs';

const { ts, applyEdits } = await import('./compiler.mjs');
const { renderTargets } = await import('./render-targets.mjs');

const core = `
interface Target { getWidth(): number; getHeight(): number; id(): WebGLFramebuffer | null; }
interface RT7CoreApi {
    method_933: (w: unknown, h: unknown, depth: unknown, stencil: unknown, float: boolean, skip: unknown) => Framebuffer;
    bindOnscreenFramebuffer: (arg0: Target) => void;
}
const RT7Core = {
    method_933(w: unknown, h: unknown, depth: unknown, stencil: unknown, float: boolean, skip: unknown) {
        if (float && !supported()) throw new Error('unavailable');
        return new (Framebuffer as typeof Framebuffer)({ core: RT7Core, width: w, height: h, floatTexels: float, depth, stencil, skip });
    }
} as RT7CoreApi;
const bind = (arg0: Target) => {
    if (arg0 !== null) gl.bindFramebuffer(gl.FRAMEBUFFER, arg0.id());
    else gl.bindFramebuffer(gl.FRAMEBUFFER, null);
};
RT7Core.bindOnscreenFramebuffer = bind;
`;
const framebuffer = `
interface Options { core?: { gl: WebGLRenderingContext }; }
export interface Framebuffer { texture(): unknown; id(): WebGLFramebuffer | null | undefined; }
class Impl {
    texture(this: Framebuffer): unknown { return this.color?.texture(); }
}`;
const consumer = `
interface Owner {
    method_933: (a: number, b: number, c: boolean, d: boolean, e: boolean) => unknown;
    bindOnscreenFramebuffer: (arg0: unknown) => void;
}
interface Handle { inc(): void; }
function start(renderer: Owner) {
    let target: Handle | null = null;
    target = renderer.method_933(128, 256, true, false, false) as Handle | null;
    target!.inc();
    target = null;
}`;

function transform(factory = core, input = consumer) {
    const files = { 'RT7Core.ts': factory, 'Framebuffer.ts': framebuffer, 'Scene.ts': input };
    const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, noLib: true, noResolve: true, types: [] };
    const host = ts.createCompilerHost(options, true);
    host.readFile = (path) => files[path];
    const program = ts.createProgram(Object.keys(files), options, host);
    for (const { file, edits } of renderTargets(program, program.getSourceFiles())) files[file.fileName] = applyEdits(file.text, edits);
    return files;
}

test('derive a revision-specific factory from its constructor, preserve nullable storage and accept the default framebuffer', () => {
    const result = transform();
    assert.match(result['RT7Core.ts'], /w: number, h: number, depth: boolean, stencil: boolean, float: boolean, skip\?: boolean/);
    assert.match(result['RT7Core.ts'], /return new Framebuffer\(/);
    assert.equal(result['RT7Core.ts'].match(/arg0: Framebuffer \| null/g)?.length, 2);
    assert.match(result['Framebuffer.ts'], /texture\(\): Texture2D \| undefined/);
    assert.match(result['Scene.ts'], /let target: Framebuffer \| null = null/);
    assert.match(result['Scene.ts'], /target = renderer.method_933\([^;]+\);\s+target.inc\(\);/);
    assert.doesNotMatch(result['Scene.ts'], /Handle/);
    const erase = (text) =>
        ts
            .transpileModule(text, {
                compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, alwaysStrict: false }
            })
            .outputText.replace('export {};', '')
            .trim();
    assert.equal(erase(result['Scene.ts']), erase(consumer));
});

test('do not infer a non-null result from a conditional factory or an unrelated receiver', () => {
    const nullable = core.replace('return new', 'if (!w) return null; return new');
    assert.equal(transform(nullable)['Scene.ts'], consumer);
    const other = consumer.replace('bindOnscreenFramebuffer', 'other');
    assert.equal(transform(core, other)['Scene.ts'], other);
});
