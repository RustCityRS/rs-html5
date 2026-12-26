// Run after decompiling all clients. Compile the shaders and their real input bindings
// for each script, since GLSL names differ between the client and its workers.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, resolve } from 'node:path';
import { test } from 'node:test';
import { findMethod, load } from './classic.mjs';

// A release shard passes its temporary project before packing it. CI tests the full output tree.
const project = process.argv[2];
const revisions = project ? [basename(project)] : readdirSync('clients/rs3');
const { chromium } = createRequire(resolve(project ?? 'out/rs3/' + revisions[0], 'package.json'))('playwright-core');
const scripts = [];
for (const revision of revisions) {
    const rows = readFileSync('clients/rs3/' + revision + '/mapping.tsv', 'utf8').split(/\r?\n/);
    const classes = rows.map((row) => row.split('\t')).filter(([kind]) => kind === 'class');
    const names = classes
        .filter(([, , , , , , path]) => path.endsWith('/TextureAtlas'))
        .map(([, owner]) => owner.split('.')[0]);
    assert.equal(names.length, 3, 'Expected a client and two asset workers in ' + revision);
    for (const name of names) {
        scripts.push({ revision, name: name === 'bootstrap' ? 'client' : name });
    }

    const workers = classes.filter(([, owner, , , , , path]) => !owner.startsWith('bootstrap.') && path.endsWith('/TerrainPatch'));
    assert.equal(workers.length, 1, 'Expected one terrain worker in ' + revision);
    const worker = workers[0][1].split('.')[0];
    test(revision + ' terrain and water keep their face counts across the worker boundary', () => {
        const types = 'TerrainPatch, WaterPatchRenderer, MaterialManager';
        const builder = load(worker, types, revision, project);
        const client = load('client', types, revision, project);
        // The renderer option and material lookup have different names in each revision.
        const init = findMethod(client.WaterPatchRenderer.prototype, 'this.waterPatch.diffuseMaterialId').toString();
        const [, renderer] = init.match(/arg0\.(\w+) !== undefined && arg0\.serializedModel/);
        const [, lookup] = init.match(/MaterialManager\.(\w+)\(this\.waterPatch\.diffuseMaterialId/);
        client.MaterialManager[lookup] = () => undefined;
        builder.MaterialManager.getMaterial = () => undefined;
        const gl = { createBuffer: () => ({}), bindBuffer() {}, bufferData() {} };

        // A single quad in each mesh. Let the worker count the triangles it emits.
        const vertex = (x, z) => ({ x, y: 0, z, tileNormal: [0, 1, 0], textureScale: 1, textureSlot: 0, textureSize: 1, textured: 0 });
        const [a, b, c, d] = [vertex(1, 1), vertex(1, 2), vertex(2, 1), vertex(2, 2)];
        const tile = { overlayShape: { getTriangles: () => [[a, b, c], [c, b, d]] } };
        const terrain = new builder.TerrainPatch({ tileResolution: 1, tileUnit: 1, tiles: [[], [null, tile]] });
        const water = new builder.WaterPatchRenderer({
            waterPatch: { patchOrigin: [0, 0, 0], rotation: [0, 0, 0, 1], heightOffset: 0, gridSize: 2, width: 1, length: 1, waveAmplitude: 1 },
            _rsu: () => -1, // Terrain height under the water.
            textureAtlasesInfo: { serialize: () => ({ empty: true }) }
        });
        for (const [name, mesh] of Object.entries({ TerrainPatch: terrain, WaterPatchRenderer: water })) {
            const serializedModel = structuredClone(mesh.serialize());
            assert.ok(serializedModel.arrayBufferData.byteLength > 0, name);
            const patch = new client[name]({ [renderer]: { gl }, serializedModel });
            assert.equal(patch.faceCount, 2, name);
        }
    });
}

for (const { revision, name } of scripts) {
    test(revision + ' ' + name + ' white atlas cells survive sparse packet round trips', () => {
        const { TextureAtlasSettings, TextureAtlas, Packet } = load(name, 'TextureAtlasSettings, TextureAtlas, Packet', revision, project);
        TextureAtlasSettings.configureOptions(TextureAtlasSettings.LOW, 128);
        const params = { id: 7, floatTexels: false, texturesReferences: {} };
        const key = name === 'client' ? 'subTextureAtlas' : '_hcw';
        const atlas = TextureAtlas({ [key]: params });
        const slots = atlas.createSubTextureAtlas().slotMetaDatas;
        const owners = slots.filter((_, i) => i % 3 === 0);
        assert.equal(owners.filter((owner) => owner === -1).length, 9);
        assert.ok(owners.every((owner) => owner === -1 || owner === -2));
        assert.equal(atlas.isTextureAtlasUsed(), false);
        const packet = new Packet(256);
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

// Exercise the actual wave function at the bank and in open water. Sampling
// only the shader preloads misses invalid vertex positions at draw time.
function waterSamples(shader) {
    const source = shader.getSource({ isEnabled: () => false });
    const [, wave] = source.match(/vec3 (\w+)\(vec4 \w+, float \w+\) \{/);
    const [, flow] = source.match(/\.x-(\w+)\.x\*/);
    const [, wavelength] = source.match(/sin\(\(\w+\+\w+\)\/(\w+)\)/);
    const [, amplitude, depth] = source.match(/float \w+=(\w+)\*.*?\.w\/(\w+)\)/);
    // A unit flow at x = pi/2 gives the peak of a wave at time zero.
    function sample(label, speed, height, waveDepth, bedDepth, expected, length = 1) {
        return {
            vertex: source.slice(0, source.indexOf('void main(')) + `
                void main() {
                    gl_PointSize = 1.0;
                    float y = ${wave}(vec4(1.5707963, 0.0, 0.0, ${bedDepth}.0), length(${flow})).y;
                    gl_Position = vec4(0.0, y - ${expected}.0, 0.0, 1.0);
                }`,
            fragment: 'precision mediump float;void main(){gl_FragColor=vec4(1.);}',
            inputs: [],
            uniforms: { [flow]: [speed, 0], [wavelength]: length, [amplitude]: height, [depth]: waveDepth },
            sample: label
        };
    }
    return [
        sample('still river bank', 1, 0, 0, -32, 0),
        sample('stationary patch', 0, 16, 256, 32, 0),
        sample('zero wavelength', 1, 16, 256, 32, 0, 0),
        sample('dry bank without depth attenuation', 1, 16, 0, -32, 0),
        sample('wave without depth attenuation', 1, 16, 0, 32, 16),
        sample('shallow wave', 1, 16, 256, 32, 2)
    ];
}

function programs(name, revision) {
    const api = load(
        name,
        'FullscreenVS, ColourCorrection1FS, ColourCorrection2FS, ColourCorrection3FS, TextureAtlasLookup, TextureAtlasLookupMode, ShaderElement, WaterVS',
        revision,
        project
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
                sample: 'atlas cell 1'
            });
        }
    }
    return programs.concat(waterSamples(api.WaterVS));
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
    for (const { vertex, fragment, inputs, sample, uniforms } of programs) {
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
            for (const [name, value] of Object.entries(uniforms ?? {})) {
                const location = gl.getUniformLocation(program, name);
                if (Array.isArray(value)) gl.uniform2fv(location, value);
                else gl.uniform1f(location, value);
            }
            gl.drawArrays(gl.POINTS, 0, 1);
            const result = new Uint8Array(4);
            gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, result);
            if (result[0] !== 255) {
                throw new Error('Expected a pixel for ' + sample + ', got ' + result);
            }
        }
        gl.deleteProgram(program);
    }
}

async function webglPage(t) {
    const browser = await chromium.launch({
        channel: 'chrome',
        args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
    });
    t.after(() => browser.close());
    return browser.newPage();
}

test('client shader preloads compile, link and expose their vertex attributes', async (t) => {
    const page = await webglPage(t);
    for (const revision of revisions) {
        await t.test(revision, async () => {
            const { ShaderPreloadList, WaterFS } = load('client', 'ShaderPreloadList, WaterFS', revision, project);
            let water = 0;
            const preloads = ShaderPreloadList.getRecents().map((entry) => {
                // The field names vary by revision. Use the actual shader and effect pair from the preload list.
                const [type, effects] = Object.values(entry);
                const [vertex, fragment] = Object.values(type).filter((stage) => stage?.getSource);
                const inputs = vertex.getShaderConstants(effects).filter((input) => input.isAttribute);
                if (fragment === WaterFS) {
                    water++;
                    inputs.push(...fragment.getShaderConstants(effects));
                }
                return {
                    vertex: vertex.getSource(effects),
                    fragment: fragment.getSource(effects),
                    inputs: inputs.map(({ name, isAttribute }) => ({ name, isAttribute }))
                };
            });
            assert.equal(water, 6, 'expected all six water shader variants');
            await page.evaluate(render, preloads);
        });
    }
});

test('colour correction bindings, atlas slots and water displacement', async (t) => {
    const page = await webglPage(t);
    for (const { revision, name } of scripts) {
        await t.test(revision + ' ' + name, () => page.evaluate(render, programs(name, revision)));
    }
});
