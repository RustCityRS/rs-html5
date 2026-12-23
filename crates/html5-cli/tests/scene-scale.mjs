import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import { findMethod, load } from './classic.mjs';

for (const revision of readdirSync('clients/rs3')) {
    test(revision + ' scene supersampling respects FXAA, temporal AA and WebGL limits', () => {
        const { document, WebGLSupportQuery, RT7Core, World, EffectManager, EffectId } = load(
            'client',
            'document, WebGLSupportQuery, RT7Core, World, EffectManager, EffectId',
            revision
        );

        // Run the real context initializer up to the first event listener.
        const init = findMethod(RT7Core, '.canvasElementID');
        assert.ok(init, 'missing WebGL initializer');
        const ready = new Error('context initialized');
        let queries = 0;
        const gl = {
            MAX_VIEWPORT_DIMS: [8192, 6144],
            MAX_TEXTURE_SIZE: 8192,
            MAX_RENDERBUFFER_SIZE: 8192,
            getParameter(limit) {
                queries++;
                return limit;
            }
        };
        WebGLSupportQuery.testWebGL = () => ({ supported: true });
        document.getElementById = () => ({
            getContext: () => gl,
            addEventListener() {
                throw ready;
            }
        });
        const initialize = (supersampling) => {
            assert.throws(
                () => init.call(RT7Core, { supersampling }),
                (error) => error === ready
            );
            return RT7Core.getSceneScale;
        };
        const scale = initialize(undefined);
        assert.equal(scale(800, 600, false), 1);
        assert.equal(scale(800, 600, true), 2);
        assert.equal(scale(0, 600, true), 1);
        assert.equal(scale(3073, 600, true), 1);
        assert.equal(scale(2048, 2048, true), 2);
        assert.equal(scale(2049, 2048, true), 1);
        assert.equal(queries, 3);
        assert.equal(initialize(true)(800, 600, false), 2);
        assert.equal(initialize(false)(800, 600, true), 1);
        gl.MAX_TEXTURE_SIZE = 1024;
        assert.equal(initialize(true)(800, 600, true), 1);
        gl.MAX_TEXTURE_SIZE = 8192;
        gl.MAX_RENDERBUFFER_SIZE = 1024;
        assert.equal(initialize(true)(800, 600, true), 1);

        // World receives the renderer, effects and map bounds under different
        // names in each archive. Stop at its first framebuffer allocation.
        assert.equal(typeof EffectId.FXAA, 'number');
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(EffectManager))) {
            if (typeof descriptor.value === 'function') EffectManager[key] = () => {};
        }
        let fxaa = true;
        let temporal = false;
        const temporalEffect = new Proxy({}, { get: () => () => temporal });
        const dependencies = new Proxy(
            {
                getSceneScale: scale,
                getBounds: () => ({ displayMinX: 0, displayMinZ: 0, displayMaxX: 0, displayMaxZ: 0 })
            },
            {
                get: (obj, key) => obj[key] ?? ((id) => (id === undefined ? [] : id === EffectId.FXAA ? fxaa : temporalEffect))
            }
        );
        const world = World(new Proxy({}, { get: () => dependencies }));
        const draw = findMethod(world, '.getSceneScale(');
        assert.ok(draw, 'missing scene scale in World');
        function dimensions() {
            const stop = new Error('preparing framebuffer');
            let size;
            const target = new Proxy(
                {},
                {
                    get: () => (_temporal, _passes, width, height) => {
                        size = [width, height];
                        throw stop;
                    }
                }
            );
            const viewport = new Proxy({ w: 800 }, { get: (obj, key) => obj[key] ?? 600 });
            assert.throws(
                () => draw.call(target, 0, 0, {}, { level: 0 }, 0, viewport, {}),
                (error) => error === stop
            );
            return size;
        }
        assert.deepEqual(dimensions(), [1600, 1200]);
        temporal = true;
        assert.deepEqual(dimensions(), [800, 600]);
        temporal = false;
        fxaa = false;
        assert.deepEqual(dimensions(), [800, 600]);
    });
}
