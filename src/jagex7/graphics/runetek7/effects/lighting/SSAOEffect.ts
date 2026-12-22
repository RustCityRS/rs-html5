// 858 f.eao, g.fub, bootstrap.ey (module 118)
import { BufferHeap } from '../../../../core/memory/BufferHeap';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';
import { mat4 } from '../../../../glMatrix/mat4';
import { ScreenQuad } from '../../renderer/ScreenQuad';
import { vec3 } from '../../../../glMatrix/vec3';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
export function SSAOEffect(g) {
    let r = null;
    let gl;
    let o = 0;
    if (g.rt7Core !== undefined) {
        r = Effect({
            member526: EffectId.member96
        });
        gl = g.rt7Core;
    } else {
        throw new Error('1204 ');
    }
    let s = -1,
        j = -1;
    r.member998 = function () {
        return s;
    };
    r.member999 = function () {
        return j;
    };
    let A = null;
    let q = null;
    let e = null;
    let d = null;
    let texture2D = null;
    r.member1000 = function () {
        if (A === null) {
            return null;
        }
        return A.getColorTexture();
    };
    r.member1001 = function () {
        return A;
    };
    r.member1002 = function () {
        if (q === null) {
            return null;
        }
        return q.getColorTexture();
    };
    r.member1003 = function () {
        if (e === null) {
            return null;
        }
        return e.getColorTexture();
    };
    let b = null;
    const k = null;
    let screenQuad = undefined;
    let x = undefined;
    let h = false;
    r.member1004 = function () {
        return h;
    };
    const c = new EffectList([]);
    r.member578 = function () {
        return c.isEnabled(EffectType.member97);
    };
    r.member579 = function (B) {
        if (B) {
            c.enable(EffectType.member97);
        } else {
            c.disable(EffectType.member97);
        }
    };
    r.mainLogic = function (B) {
        o = B;
    };
    const u = function (B, I, H?: any) {
        const F = Math.floor(B);
        const C = Math.floor(I);
        let D = A === null || q === null || e === null || d === null;
        if (s !== F || j !== C) {
            s = F;
            j = C;
            D = true;
        }
        if (D) {
            r.disableInner();
            A = gl.createTexture(s, j, true, false, true);
            A.incRefCount();
            q = gl.createTexture(s, j, true, false, false);
            q.incRefCount();
            e = gl.createTexture(s * 0.75, j * 0.75, true, false, false);
            e.incRefCount();
            d = gl.createTexture(s * 0.75, j * 0.75, true, false, false);
            d.incRefCount();
            b = mat4.ortho(0, s, 0, j, 0.1, 5000, b);
            if (screenQuad === undefined) {
                screenQuad = new ScreenQuad(gl);
            }
            screenQuad.set(0, 0, s, j);
        }
        if (texture2D === null) {
            const J = new Uint8Array(128 * 128 * 4);
            const E = vec3.create();
            for (let G = 0; G < 128 * 128; G++) {
                E[0] = Math.random();
                E[1] = Math.random();
                E[2] = Math.random();
                vec3.normalize(E);
                J[G * 4 + 0] = E[0] * 255;
                J[G * 4 + 1] = E[1] * 255;
                J[G * 4 + 2] = E[2] * 255;
                J[G * 4 + 3] = 255;
            }
            texture2D = new Texture2D(gl, 128, 128, J, false);
            texture2D.uploadState(gl.gl.REPEAT);
        }
    };
    r.member519 = function () {
        if (!r.isEnabled()) {
            throw new Error('1205 ');
        }
        u(gl.viewportWidth, gl.viewportHeight);
        gl.bindOnscreenFramebuffer(A);
        gl.setViewport(0, 0, s, j);
        gl.gl.clearColor(0, 0, 0, 0);
        gl.gl.clear(gl.gl.COLOR_BUFFER_BIT);
        gl.gl.depthFunc(gl.gl.LEQUAL);
        h = true;
    };
    r.member521 = function (B) {
        if (!r.isEnabled()) {
            throw new Error('1206 ');
        }
        gl.gl.depthFunc(gl.gl.LESS);
        gl.bindOnscreenFramebuffer(null);
        h = false;
    };
    r.enableInner = function () {};
    r.disableInner = function () {
        r.clearInner();
        if (A !== null) {
            A.decRefCount();
            A = null;
            q.decRefCount();
            q = null;
            e.decRefCount();
            e = null;
            d.decRefCount();
            d = null;
        }
    };
    r.clearInner = function () {
        h = false;
    };
    r.member583 = function () {
        h = false;
    };
    r.perform = function (C, D, B, E) {
        gl.enableDepth();
        m(A.getColorTexture(), q);
        z(q.getColorTexture(), e, 1 / q.getColorTexture().getWidth(), 0);
        z(e.getColorTexture(), d, 0, 1 / e.getColorTexture().getHeight());
        i(C, d.getColorTexture(), D);
        gl.disableDepth();
    };
    var m = function (D, E) {
        const program = ShaderManager.getShader(ShaderType.member96.id, undefined);
        ShaderManager.bindShader(program, true);
        const G = gl.bindTexture(TextureUnits.member539, D.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), G);
        const C = gl.bindTexture(TextureUnits.member540, texture2D.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uWobbleTexture.id), C);
        const F = 1 / Math.max(D.getWidth(), D.getHeight());
        gl.gl.uniform1f(program.getUniformLocation(ShaderElement.member175.id), F);
        y(program, E, b);
        gl.member587();
    };
    var z = function (C, D, G, E) {
        const program = ShaderManager.getShader(ShaderType.member396.id, undefined);
        ShaderManager.bindShader(program, true);
        const F = gl.bindTexture(TextureUnits.member539, C.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), F);
        gl.gl.uniform2f(program.getUniformLocation(ShaderElement.uTextureStep.id), G, E);
        y(program, D, b);
        gl.member587();
    };
    var i = function (E, C, F) {
        const program = ShaderManager.getShader(ShaderType.member415.id, c);
        ShaderManager.bindShader(program, true);
        const G = gl.bindTexture(TextureUnits.member539, E.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), G);
        const D = gl.bindTexture(TextureUnits.member540, C.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uWobbleTexture.id), D);
        y(program, F, b);
        gl.member587();
    };
    var y = function (program, F, G, K?: any, C?: any) {
        gl.bindOnscreenFramebuffer(F);
        const canvasWidth = gl.getCanvasWidth();
        const canvasHeight = gl.getCanvasHeight();
        gl.setViewport(0, 0, canvasWidth, canvasHeight);
        if (C !== undefined) {
            if (x === undefined) {
                x = new ScreenQuad(gl);
            }
            const I = s;
            const B = j;
            C[1] = canvasHeight - (C[1] + C[3]);
            var D;
            if (K !== undefined && (K[0] !== 0 || K[1] !== 0 || K[2] !== I || K[3] !== B)) {
                K[1] = B - (K[1] + K[3]);
                const N = K[0] / I;
                const M = K[1] / B;
                const L = (K[0] + K[2]) / I;
                const J = (K[1] + K[3]) / B;
                x.set(C[0], C[1], C[2], C[3], N, M, L, J);
            } else {
                x.set(C[0], C[1], C[2], C[3]);
            }
            x.bind();
            G = mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, k);
        } else {
            screenQuad.bind();
        }
        gl.setBlendState(false);
        gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, G);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, gl.gl.FLOAT, false, 16, 0);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, gl.gl.FLOAT, false, 16, 8);
        gl.gl.drawElements(gl.gl.TRIANGLES, 6, gl.gl.UNSIGNED_SHORT, 0);
    };
    g = undefined;
    return r;
}
