// 858 f.dgs, g.eyj, bootstrap.wr (module 98)
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { mat4 } from '../../../glMatrix/mat4';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
export function DepthOfFieldEffect(h) {
    let q = null;
    let gl;
    let n = 0;
    if (h.rt7Core !== undefined) {
        q = Effect({
            member526: EffectId.member416
        });
        gl = h.rt7Core;
    } else {
        throw new Error('1144 ');
    }
    let r = -1,
        i = -1;
    q.member844 = function () {
        return r;
    };
    q.member845 = function () {
        return i;
    };
    let s = null;
    let b = null;
    let k = null;
    let v = undefined;
    const g = new Float32Array(1);
    g[0] = 10000;
    const d = new Float32Array(4);
    d[0] = 2000;
    d[1] = 8000;
    d[2] = 2000;
    d[3] = 8000;
    q.member846 = function () {
        if (s === null) {
            return null;
        }
        let depthTexture = s.getDepthTexture();
        if (depthTexture === undefined) {
            depthTexture = s.getColorTexture();
        }
        return depthTexture;
    };
    q.member848 = function () {
        return s;
    };
    q.member849 = function () {
        return g[0];
    };
    q.member850 = function (B) {
        g[0] = B;
    };
    q.member851 = function () {
        return d[0];
    };
    q.member852 = function (B) {
        d[0] = B;
    };
    q.member853 = function () {
        return d[1];
    };
    q.member854 = function (B) {
        d[1] = B;
    };
    q.member855 = function () {
        return d[2];
    };
    q.member856 = function (B) {
        d[2] = B;
    };
    q.member857 = function () {
        return d[3];
    };
    q.member858 = function (B) {
        d[3] = B;
    };
    let c = null;
    const j = null;
    let screenQuad = undefined;
    let y = undefined;
    let o = false;
    q.member859 = function () {
        return o;
    };
    const e = new EffectList([]);
    q.member578 = function () {
        return e.isEnabled(EffectType.member98);
    };
    q.member579 = function (B) {
        if (B) {
            e.enable(EffectType.member98);
        } else {
            e.disable(EffectType.member98);
        }
    };
    q.mainLogic = function (B) {
        n = B;
    };
    const u = function (F, D, E?: any) {
        const C = Math.floor(F);
        const B = Math.floor(D);
        let G = s === null || b === null || k === null;
        if (r !== C || i !== B) {
            r = C;
            i = B;
            G = true;
        }
        if (G) {
            q.disableInner();
            if (gl.isDepthTextureSupported()) {
                e.enable(EffectType.member111);
            } else {
                e.disable(EffectType.member111);
            }
            s = gl.createTexture(r, i, true, false, false);
            s.incRefCount();
            b = gl.createTexture(r * 0.5, i * 0.5, true, false, false);
            b.incRefCount();
            k = gl.createTexture(r * 0.5, i * 0.5, true, false, false);
            k.incRefCount();
            c = mat4.ortho(0, r, 0, i, 0.1, 5000, c);
            if (screenQuad === undefined) {
                screenQuad = new ScreenQuad(gl);
            }
            screenQuad.set(0, 0, r, i);
        }
    };
    q.member519 = function (B) {
        if (!q.isEnabled()) {
            throw new Error('1145 ');
        }
        u(gl.viewportWidth, gl.viewportHeight);
        gl.bindOnscreenFramebuffer(s);
        gl.setViewport(0, 0, r, i);
        gl.gl.clearColor(1, 1, 1, 1);
        gl.gl.clear(gl.gl.COLOR_BUFFER_BIT | gl.gl.DEPTH_BUFFER_BIT);
        o = true;
        v = B.member861;
        if (gl.isDepthTextureSupported()) {
            gl.gl.colorMask(false, false, false, false);
        }
    };
    q.member521 = function (B) {
        if (!q.isEnabled()) {
            throw new Error('1146 ');
        }
        if (gl.isDepthTextureSupported()) {
            gl.gl.colorMask(true, true, true, true);
        }
        gl.bindOnscreenFramebuffer(null);
        o = false;
    };
    q.enableInner = function () {};
    q.disableInner = function () {
        q.clearInner();
        if (s !== null) {
            s.decRefCount();
            s = null;
        }
    };
    q.clearInner = function () {
        o = false;
    };
    q.member583 = function () {
        o = false;
    };
    q.perform = function (C, D, B, E) {
        gl.enableDepth();
        A(C, b, 1 / C.getWidth(), 0);
        A(b.getColorTexture(), k, 0, 1 / b.getColorTexture().getHeight());
        x(C, k.getColorTexture(), this.member846(), D);
        gl.disableDepth();
    };
    var A = function (C, D, G, E) {
        const program = ShaderManager.getShader(ShaderType.member396.id, undefined);
        ShaderManager.bindShader(program, true);
        const F = gl.bindTexture(TextureUnits.member539, C.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), F);
        gl.gl.uniform2f(program.getUniformLocation(ShaderElement.uTextureStep.id), G, E);
        z(program, D, c);
        gl.member587();
    };
    var x = function (G, D, B, H) {
        const program = ShaderManager.getShader(ShaderType.member416.id, e);
        ShaderManager.bindShader(program, true);
        const I = gl.bindTexture(TextureUnits.member539, G.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), I);
        const F = gl.bindTexture(TextureUnits.member540, D.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uWobbleTexture.id), F);
        const E = gl.bindTexture(TextureUnits.COLOUR_REMAP_1, B.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.sColourRemapTex1.id), E);
        if (v !== null && v !== undefined) {
            gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.member146.id), false, v);
        }
        gl.gl.uniform1f(program.getUniformLocation(ShaderElement.member260.id), g[0]);
        gl.gl.uniform4f(program.getUniformLocation(ShaderElement.member261.id), d[0], d[1], d[2], d[3]);
        z(program, H, c);
        gl.member587();
    };
    var z = function (program, F, G, K?: any, C?: any) {
        gl.bindOnscreenFramebuffer(F);
        const canvasWidth = gl.getCanvasWidth();
        const canvasHeight = gl.getCanvasHeight();
        gl.setViewport(0, 0, canvasWidth, canvasHeight);
        if (C !== undefined) {
            if (y === undefined) {
                y = new ScreenQuad(gl);
            }
            const I = r;
            const B = i;
            C[1] = canvasHeight - (C[1] + C[3]);
            var D;
            if (K !== undefined && (K[0] !== 0 || K[1] !== 0 || K[2] !== I || K[3] !== B)) {
                K[1] = B - (K[1] + K[3]);
                const N = K[0] / I;
                const M = K[1] / B;
                const L = (K[0] + K[2]) / I;
                const J = (K[1] + K[3]) / B;
                y.set(C[0], C[1], C[2], C[3], N, M, L, J);
            } else {
                y.set(C[0], C[1], C[2], C[3]);
            }
            y.bind();
            G = mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, j);
        } else {
            screenQuad.bind();
        }
        gl.setBlendState(false);
        gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, G);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, gl.gl.FLOAT, false, 16, 0);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, gl.gl.FLOAT, false, 16, 8);
        gl.gl.drawElements(gl.gl.TRIANGLES, 6, gl.gl.UNSIGNED_SHORT, 0);
    };
    h = undefined;
    return q;
}
