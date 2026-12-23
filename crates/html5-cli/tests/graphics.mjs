// Run after decompiling all clients. Compile the shaders and their real input bindings
// for each script, since GLSL names differ between the client and its workers.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { load } from './classic.mjs';

const revisions = readdirSync('clients/rs3');
const builds = new URL('../../../out/rs3/', import.meta.url);
const { chromium } = createRequire(new URL(revisions[0] + '/package.json', builds))('playwright-core');
const scripts = revisions.flatMap((revision) => {
    const rows = readFileSync('clients/rs3/' + revision + '/mapping.tsv', 'utf8').split(/\r?\n/);
    const names = rows
        .map((row) => row.split('\t'))
        .filter(([kind, , , , , , path]) => kind === 'class' && path.endsWith('/TextureAtlas'))
        .map(([, owner]) => owner.split('.')[0]);
    assert.equal(names.length, 3, 'Expected a client and two asset workers in ' + revision);
    return names.map((name) => ({ revision, name: name === 'bootstrap' ? 'client' : name }));
});

for (const { revision, name } of scripts) {
    test(revision + ' ' + name + ' white atlas cells survive sparse packet round trips', () => {
        const { TextureAtlasSettings, TextureAtlas, Packet } = load(name, 'TextureAtlasSettings, TextureAtlas, Packet', revision);
        TextureAtlasSettings.configureOptions(TextureAtlasSettings.LOW, 128);
        const params = { id: 7, floatTexels: false, texturesReferences: {} };
        const key = name === 'client' ? 'subTextureAtlas' : '_hcw';
        const atlas = TextureAtlas({ [key]: params });
        const slots = atlas.createSubTextureAtlas().slotMetaDatas;
        const owners = slots.filter((_, i) => i % 3 === 0);
        assert.equal(owners.filter((owner) => owner === -1).length, 9);
        assert.ok(owners.every((owner) => owner === -1 || owner === -2));
        assert.equal(atlas.isTextureAtlasUsed(), false);
        const packet = Packet(256);
        atlas.serializeTextureReferences(packet);
        const length = packet.getPos();
        packet.setPos(0);
        const restored = TextureAtlas({ serialisedAtlas: packet });
        assert.equal(packet.getPos(), length);
        assert.equal(restored.getID(), 7);
        assert.equal(restored.isTextureAtlasUsed(), false);
        assert.deepEqual(restored.createSubTextureAtlas().slotMetaDatas, slots);
    });
}

function programs(name, revision) {
    const api = load(
        name,
        'FullscreenVS, ColourCorrection1FS, ColourCorrection2FS, ColourCorrection3FS, TextureAtlasLookup, TextureAtlasLookupMode, ShaderElement',
        revision
    );
    const { FullscreenVS: vertex, TextureAtlasLookup, TextureAtlasLookupMode } = api;
    if (name !== 'client') {
        // The reconstructed workers changed message keys that were also GLSL names.
        const symbols = Object.values(api.ShaderElement).map((element) => element.name);
        assert.equal(new Set(symbols).size, symbols.length);
        assert.ok(symbols.includes('_cr'));
        assert.ok(!symbols.some((symbol) => symbol.startsWith('_internal_')));
    }
    const programs = [1, 2, 3].map((count) => {
        const fragment = api['ColourCorrection' + count + 'FS'];
        const inputs = [...vertex.getShaderConstants(), ...fragment.getShaderConstants()];
        return {
            vertex: vertex.getSource(),
            fragment: fragment.getSource(),
            inputs: inputs.map(({ name, isAttribute }) => ({ name, isAttribute }))
        };
    });

    for (const mode of Object.values(TextureAtlasLookupMode)) {
        for (const secondary of [false, true]) {
            const source = TextureAtlasLookup.getSource({ isEnabled: () => secondary }, mode);
            const lookup = [...source.matchAll(/vec4 (\w+)\(vec4 /g)].at(-1)[1];
            const wrap = source.match(/varying vec4 (\w+);/)?.[1];
            const coords = 'vec4(gl_FragCoord.xy * 0.1 + 0.4, 0.92, 2.0)';
            const args = secondary ? 'sheet, sheet, 1.0, dims, dims' : 'sheet, dims';
            // A slot ID just below 1 must round to the right cell. The original
            // shader floored this to 0. Test all sampler modes and both atlases.
            programs.push({
                vertex:
                    (wrap ? 'varying vec4 ' + wrap + ';' : '') +
                    'void main(){' +
                    (wrap ? wrap + '=vec4(1.,1.,0.,0.);' : '') +
                    'gl_PointSize=1.; gl_Position=vec4(0.,0.,0.,1.);}',
                fragment:
                    source.replace(': enable', ': enable\nprecision highp float;') +
                    'uniform sampler2D sheet; void main(){vec3 dims=vec3(2.,2.,4.); gl_FragColor=' +
                    lookup +
                    '(' +
                    coords +
                    ', ' +
                    args +
                    ');}',
                inputs: [{ name: 'sheet' }],
                sample: true
            });
        }
    }
    return programs;
}

function render(programs) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const gl = canvas.getContext('webgl', { antialias: false });
    if (!gl?.getExtension('OES_standard_derivatives')) {
        throw new Error('WebGL with OES_standard_derivatives required');
    }
    const pixels = new Uint8Array(4 * 4 * 4);
    for (let y = 0; y < 2; y++) {
        for (let x = 2; x < 4; x++) {
            pixels[(4 * y + x) * 4] = 255;
        }
    }
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 4, 4, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    for (const { vertex, fragment, inputs, sample } of programs) {
        const program = gl.createProgram();
        for (const [type, source] of [
            [gl.VERTEX_SHADER, vertex],
            [gl.FRAGMENT_SHADER, fragment]
        ]) {
            const shader = gl.createShader(type);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
                throw new Error(gl.getShaderInfoLog(shader));
            }
            gl.attachShader(program, shader);
            gl.deleteShader(shader);
        }
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            throw new Error(gl.getProgramInfoLog(program));
        }
        for (const { name, isAttribute } of inputs) {
            if (isAttribute ? gl.getAttribLocation(program, name) < 0 : !gl.getUniformLocation(program, name)) {
                throw new Error('Missing shader input ' + name);
            }
        }
        if (sample) {
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.useProgram(program);
            gl.drawArrays(gl.POINTS, 0, 1);
            const result = new Uint8Array(4);
            gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, result);
            if (result[0] !== 255) {
                throw new Error('Expected atlas cell 1, got ' + result);
            }
        }
        gl.deleteProgram(program);
    }
}

test('colour correction bindings and atlas slot sampling', async (t) => {
    const browser = await chromium.launch({
        channel: 'chrome',
        args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
    });
    t.after(() => browser.close());
    const page = await browser.newPage();
    for (const { revision, name } of scripts) {
        await t.test(revision + ' ' + name, () => page.evaluate(render, programs(name, revision)));
    }
});
