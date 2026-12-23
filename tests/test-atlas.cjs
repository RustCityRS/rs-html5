// Run with node --experimental-vm-modules --test tests/test-atlas.cjs and installed Chrome.
const assert = require('node:assert/strict');
const { before, test } = require('node:test');
const { chromium } = require('playwright-core');
const { loadClient } = require('./load-client.cjs');

let shaders;
let remaps;
before(async () => {
    const { api } = await loadClient('src', 'boot.ts');
    remaps = [1, 2, 3].map((count) => {
        const { vertexShader, fragmentShader } = api.ShaderType['COLOUR_REMAPS_' + count];
        const features = new api.EffectList();
        return {
            vertex: vertexShader.getSource(features),
            fragment: fragmentShader.getSource(features),
            inputs: [...vertexShader.getShaderConstants(features), ...fragmentShader.getShaderConstants(features)].map(
                ({ name, isAttribute }) => ({ name, isAttribute })
            )
        };
    });
    const effects = new api.EffectList([api.EffectType.TEXTURE_ATLAS]);
    shaders = {
        vertex: api.ModelGeometryVS.getSource(effects),
        fragment: api.ModelGeometryFS.getSource(effects),
        uv: api.ShaderElement.member269.name,
        atlas: api.ShaderElement.uTextureAtlas.name,
        wrap: api.ShaderElement.member280.name
    };
});

for (const [backend, args] of [
    ['default', []],
    ['SwiftShader', ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']]
]) {
    test(`all three colour remap programs link with their declared attributes and uniforms (${backend})`, async (t) => {
        const browser = await chromium.launch({ channel: 'chrome', args });
        t.after(() => browser.close());
        const page = await browser.newPage();
        await page.evaluate((remaps) => {
            const gl = document.createElement('canvas').getContext('webgl');
            for (const { vertex, fragment, inputs } of remaps) {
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
                    const missing = isAttribute
                        ? gl.getAttribLocation(program, name) === -1
                        : gl.getUniformLocation(program, name) === null;
                    if (missing) {
                        throw new Error('Missing colour remap input ' + name);
                    }
                }
                gl.deleteProgram(program);
            }
        }, remaps);
    });

    test(`model atlas preserves slots and filters distant detail (${backend})`, async (t) => {
        const browser = await chromium.launch({ channel: 'chrome', args });
        try {
            const page = await browser.newPage();
            const result = await page.evaluate(drawTriangle, shaders);
            t.diagnostic(`${result.renderer} sampled ${result.covered} pixels`);
            assert.ok(result.covered > 32000, 'Expected a triangle covering half the canvas');
            assert.equal(result.wrong, 0, 'Interpolated atlas ID sampled a neighbouring cell');
            assert.ok(result.unfiltered > 30, 'Unfiltered checkerboard should alias at this distance');
            assert.ok(result.filtered < 3, 'Minified checkerboard should average to grey');
            t.diagnostic(`Mean deviation from grey: ${result.unfiltered.toFixed(1)} unfiltered, ${result.filtered.toFixed(1)} filtered`);
        } finally {
            await browser.close();
        }
    });
}

function drawTriangle({ vertex, fragment, uv, atlas, wrap }) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const gl = canvas.getContext('webgl', { antialias: false });
    if (!gl || !gl.getExtension('OES_standard_derivatives')) {
        throw new Error('WebGL with standard derivatives is required');
    }
    const debug = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = gl.getParameter(debug?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER);
    const program = gl.createProgram();
    for (const [kind, source] of [
        [gl.VERTEX_SHADER, vertex],
        [gl.FRAGMENT_SHADER, fragment]
    ]) {
        const shader = gl.createShader(kind);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            throw new Error(gl.getShaderInfoLog(shader));
        }
        gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program));
    }
    gl.useProgram(program);

    // Project with w = z. Different depths make interpolation drift observable
    // even though all three vertices request exactly the same integer slot.
    const identity = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    const projection = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0];
    gl.uniformMatrix4fv(gl.getUniformLocation(program, 'uModelMatrix'), false, identity);
    gl.uniformMatrix4fv(gl.getUniformLocation(program, 'uViewMatrix'), false, identity);
    gl.uniformMatrix4fv(gl.getUniformLocation(program, 'uProjectionMatrix'), false, projection);
    const positions = new Float32Array([-2502, -2502, 2502, 2588, -2588, 2588, -2609, 2609, 2609]);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'aVertexPosition');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);

    // One texel per atlas cell. Only the requested cell is green.
    const slot = 62991;
    const pixels = new Uint8Array(256 * 256 * 4);
    for (let i = 0; i < pixels.length; i += 4) {
        pixels[i] = pixels[i + 3] = 255;
    }
    pixels.set([0, 255, 0, 255], 4 * slot);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.uniform3f(gl.getUniformLocation(program, 'uAtlasMetaPrimary'), 256, 8, 2048);
    gl.vertexAttrib2f(gl.getAttribLocation(program, uv), 0.5, 0.5);
    gl.vertexAttrib4f(gl.getAttribLocation(program, atlas), slot, 8, 32768, 32768);
    gl.vertexAttrib4f(gl.getAttribLocation(program, wrap), 1, 1, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.readPixels(0, 0, 256, 256, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    const error = gl.getError();
    if (error !== gl.NO_ERROR) {
        throw new Error(`WebGL error ${error}`);
    }
    let covered = 0;
    let wrong = 0;
    for (let i = 0; i < pixels.length; i += 4) {
        if (!pixels[i + 3]) {
            continue;
        }
        covered++;
        if (pixels[i + 1] !== 255) {
            wrong++;
        }
    }
    // Shrink a fine checkerboard so each fragment covers several source texels.
    for (let y = 0; y < 256; y++) {
        for (let x = 0; x < 256; x++) {
            const offset = (y * 256 + x) * 4;
            pixels.fill((x ^ y) & 1 ? 255 : 0, offset, offset + 3);
            pixels[offset + 3] = 255;
        }
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform3f(gl.getUniformLocation(program, 'uAtlasMetaPrimary'), 32, 8, 256);
    gl.vertexAttrib4f(gl.getAttribLocation(program, atlas), 33, 224, 32768, 32768);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1]), gl.STATIC_DRAW);
    const coords = gl.getAttribLocation(program, uv);
    gl.enableVertexAttribArray(coords);
    gl.vertexAttribPointer(coords, 2, gl.FLOAT, false, 0, 0);
    gl.viewport(0, 0, 31, 31);
    function deviation(filter) {
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.readPixels(0, 0, 31, 31, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
        let sum = 0,
            count = 0;
        for (let i = 0; i < 31 * 31 * 4; i += 4) {
            if (!pixels[i + 3]) {
                continue;
            }
            sum += Math.abs(pixels[i] - 127.5);
            count++;
        }
        return sum / count;
    }
    return { renderer, covered, wrong, unfiltered: deviation(gl.LINEAR), filtered: deviation(gl.LINEAR_MIPMAP_LINEAR) };
}
