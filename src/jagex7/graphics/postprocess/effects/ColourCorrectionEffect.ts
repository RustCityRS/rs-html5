// 858 f.dvr, g.fuo, bootstrap.bps (module 117)
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { LRUCache } from '../../../datastructure/LRUCache';
import { mat4 } from '../../../glMatrix/mat4';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
export function ColourCorrectionEffect(client) {
    let s = null;
    let gl;
    let js5ResourceProvider;
    let q = 0;
    if (client.rt7Core !== undefined && client.js5ResourceProvider != undefined) {
        s = Effect({
            member526: EffectId.member503
        });
        gl = client.rt7Core;
        js5ResourceProvider = client.js5ResourceProvider;
    } else {
        throw new Error('1001 ');
    }
    const cachedRemaps = new LRUCache({
        cacheSize: 12,
        cacheAddListener: function (A) {
            A.incRefCount();
        },
        cacheRemoveListener: function (A) {
            A.decRefCount();
        }
    });
    const e = [
        [-1, 0],
        [-1, 0],
        [-1, 0]
    ];
    const y = {
        member466: e,
        member873: -1,
        member874: e,
        member875: -1,
        member876: e
    };
    let t = -1,
        m = -1;
    let projectionMatrix = null;
    const n = null;
    let screenQuad = undefined;
    let z = undefined;
    s.member996 = function (B, A, C) {
        v(
            y,
            [
                [B[0], A[0]],
                [B[1], A[1]],
                [B[2], A[2]]
            ],
            C
        );
    };
    var v = function (B, C, A) {
        if (A < 1 || j(B.member466, C)) {
            B.member466 = C;
            B.member875 = -1;
        } else {
            B.member874 = B.member466.slice(0);
            B.member873 = q;
            B.member876 = C;
            B.member875 = q + A;
        }
    };
    var j = function (B, A) {
        return !(
            B[0][0] !== A[0][0] ||
            B[0][1] !== A[0][1] ||
            B[1][0] !== A[1][0] ||
            B[1][1] !== A[1][1] ||
            B[2][0] !== A[2][0] ||
            B[2][1] !== A[2][1]
        );
    };
    s.mainLogic = function (A) {
        q = A;
        d(y, q);
        cachedRemaps.clean(100);
    };
    // The shader has three remap samplers. Combine matching tables before
    // selecting the strongest three, preserving the blended total intensity.
    function d(state: typeof y, time: number) {
        if (state.member875 < 0) return false;
        if (time >= state.member875 || state.member875 <= state.member873) {
            state.member466 = state.member876;
            state.member875 = -1;
            return true;
        }
        const fraction = Math.max(0, (time - state.member873) / (state.member875 - state.member873));
        const weights = new Map<number, number>();
        function add(tables: number[][], scale: number) {
            for (const [id, weight] of tables) {
                if (id >= 0) weights.set(id, (weights.get(id) ?? 0) + weight * scale);
            }
        }
        add(state.member874, 1 - fraction);
        add(state.member876, fraction);
        const blended = Array.from(weights);
        if (blended.length > 3) {
            const total = blended.reduce((sum, pair) => sum + pair[1], 0);
            blended.sort((a, b) => b[1] - a[1]);
            blended.length = 3;
            const kept = blended.reduce((sum, pair) => sum + pair[1], 0);
            if (kept > 0) {
                for (const pair of blended) pair[1] *= total / kept;
            }
        }
        while (blended.length < 3) blended.push([-1, 0]);
        state.member466 = blended;
        return true;
    }
    s.enableInner = function () {};
    s.disableInner = function () {
        if (screenQuad !== undefined) {
            screenQuad.member497();
            screenQuad = undefined;
        }
        if (z !== undefined) {
            z.member497();
            z = undefined;
        }
    };
    s.clearInner = function () {};
    s.member583 = function () {};
    s.member517 = function () {
        const A = y.member466;
        if (A[0][0] !== -1 || A[1][0] !== -1 || A[2][0] !== -1) {
            return false;
        }
        if (A[0][1] !== 0 || A[1][1] !== 0 || A[2][1] !== 0) {
            return false;
        }
        return true;
    };
    const x = function (D, C) {
        const B = D;
        const A = C;
        if (t !== B || m !== A) {
            t = B;
            m = A;
            projectionMatrix = mat4.ortho(0, t, 0, m, 0.1, 5000, projectionMatrix);
            if (screenQuad === undefined) {
                screenQuad = new ScreenQuad(gl);
            }
            screenQuad.set(0, 0, t, m);
        } else if (screenQuad === undefined) {
            screenQuad = new ScreenQuad(gl);
            screenQuad.set(0, 0, t, m);
        }
    };
    const getRemapTexture = function (spriteId) {
        if (spriteId === -1) {
            return null;
        }
        const A = cachedRemaps.find(spriteId);
        if (A !== null) {
            return A;
        }
        let file = js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, spriteId, 0, Js5FetchPriority.member840, Priority.HIGH);
        if (file === undefined) {
            return null;
        }
        if (file === null) {
            return null;
        }
        let D = RAWDecoder.loadSprite(file);
        const texture = new Texture2D(gl, D.getWidth(), D.getHeight(), D.getRGBA(), false, true, false);
        D = null;
        file = null;
        if (texture === null) {
            return null;
        }
        texture.uploadState();
        cachedRemaps.put(texture, 1, spriteId);
        return texture;
    };
    s.perform = function (C, P, G, R) {
        const width = C.getWidth();
        const height = C.getHeight();
        x(width, height);
        gl.enableDepth();
        const colourRemaps = y.member466;
        let program = null;
        if (colourRemaps[2][0] > -1) {
            program = ShaderManager.getShader(ShaderType.COLOUR_REMAPS_3.id, undefined);
        } else if (colourRemaps[1][0] > -1) {
            program = ShaderManager.getShader(ShaderType.COLOUR_REMAPS_2.id, undefined);
        } else {
            program = ShaderManager.getShader(ShaderType.COLOUR_REMAPS_1.id, undefined);
        }
        ShaderManager.bindShader(program, true);
        var L = gl.bindTexture(TextureUnits.member539, C.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), L);
        if (colourRemaps[0][0] > -1) {
            var O = getRemapTexture(colourRemaps[0][0]);
            if (O !== null) {
                var L = gl.bindTexture(TextureUnits.COLOUR_REMAP_1, O.getTextureId(), gl.gl.TEXTURE_2D);
                gl.gl.uniform1i(program.getUniformLocation(ShaderElement.sColourRemapTex1.id), L);
            }
        }
        if (colourRemaps[1][0] > -1) {
            var O = getRemapTexture(colourRemaps[1][0]);
            if (O !== null) {
                var L = gl.bindTexture(TextureUnits.COLOUR_REMAP_2, O.getTextureId(), gl.gl.TEXTURE_2D);
                gl.gl.uniform1i(program.getUniformLocation(ShaderElement.sColourRemapTex2.id), L);
            }
        }
        if (colourRemaps[2][0] > -1) {
            var O = getRemapTexture(colourRemaps[2][0]);
            if (O !== null) {
                var L = gl.bindTexture(TextureUnits.COLOUR_REMAP_3, O.getTextureId(), gl.gl.TEXTURE_2D);
                gl.gl.uniform1i(program.getUniformLocation(ShaderElement.sColourRemapTex3.id), L);
            }
        }
        const totalWeight = 1 - (colourRemaps[0][1] + colourRemaps[1][1] + colourRemaps[2][1]);
        gl.gl.uniform4f(
            program.getUniformLocation(ShaderElement.uColourRemapWeightings.id),
            totalWeight,
            colourRemaps[0][1],
            colourRemaps[1][1],
            colourRemaps[2][1]
        );
        gl.bindOnscreenFramebuffer(P);
        const canvasWidth = gl.getCanvasWidth();
        const canvasHeight = gl.getCanvasHeight();
        gl.setViewport(0, 0, canvasWidth, canvasHeight);
        let Q = projectionMatrix;
        if (R !== undefined) {
            if (z === undefined) {
                z = new ScreenQuad(gl);
            }
            R[1] = canvasHeight - (R[1] + R[3]);
            var E;
            if (G !== undefined && (G[0] !== 0 || G[1] !== 0 || G[2] !== width || G[3] !== height)) {
                G[1] = height - (G[1] + G[3]);
                const K = G[0] / width;
                const J = G[1] / height;
                const H = (G[0] + G[2]) / width;
                const F = (G[1] + G[3]) / height;
                z.set(R[0], R[1], R[2], R[3], K, J, H, F);
            } else {
                z.set(R[0], R[1], R[2], R[3]);
            }
            z.bind();
            Q = mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, n);
        } else {
            screenQuad.bind();
        }
        gl.setBlendState(false);
        gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, Q);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, gl.gl.FLOAT, false, 16, 0);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, gl.gl.FLOAT, false, 16, 8);
        gl.gl.drawElements(gl.gl.TRIANGLES, 6, gl.gl.UNSIGNED_SHORT, 0);
        gl.disableDepth();
    };
    client = undefined;
    return s;
}
