// 858 f.ecn, g.ffy, bootstrap.bai (module 77)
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
export function WobbleEffect(s) {
    let k = null;
    let gl;
    let c = 0;
    if (s.rt7Core !== undefined) {
        k = Effect({
            member526: EffectId.member117
        });
        gl = s.rt7Core;
    } else {
        throw new Error('944 ');
    }
    let j = -1,
        t = -1;
    k.member572 = function () {
        return j;
    };
    k.member573 = function () {
        return t;
    };
    let o = null;
    k.member574 = function () {
        if (o === null) {
            return null;
        }
        return o.getColorTexture();
    };
    k.member576 = function () {
        return o;
    };
    let d = null;
    const n = null;
    let screenQuad = undefined;
    let m = undefined;
    let r = false;
    k.member577 = function () {
        return r;
    };
    const e = new EffectList([]);
    k.member578 = function () {
        return e.isEnabled(EffectType.DEBUG_WOBBLE);
    };
    k.member579 = function (u) {
        if (u) {
            e.enable(EffectType.DEBUG_WOBBLE);
        } else {
            e.disable(EffectType.DEBUG_WOBBLE);
        }
    };
    k.mainLogic = function (u) {
        c = u;
    };
    const h = function (z, x, y?: any) {
        const v = Math.floor(z);
        const u = Math.floor(x);
        let A = o === null;
        if (j !== v || t !== u) {
            j = v;
            t = u;
            A = true;
        }
        if (A) {
            k.disableInner();
            o = gl.createTexture(j, t, false, false, false);
            o.incRefCount();
            d = mat4.ortho(0, j, 0, t, 0.1, 5000, d);
            if (screenQuad === undefined) {
                screenQuad = new ScreenQuad(gl);
            }
            screenQuad.set(0, 0, j, t);
        }
    };
    k.member519 = function (u) {
        if (!k.isEnabled()) {
            throw new Error('945 ');
        }
        h(gl.viewportWidth, gl.viewportHeight);
        gl.bindOnscreenFramebuffer(o);
        gl.setViewport(0, 0, j, t);
        gl.gl.clearColor(0, 0, 0, 0);
        gl.gl.clear(gl.gl.COLOR_BUFFER_BIT);
        gl.gl.depthFunc(gl.gl.LEQUAL);
        r = true;
    };
    k.member521 = function (u) {
        if (!k.isEnabled()) {
            throw new Error('946 ');
        }
        gl.gl.depthFunc(gl.gl.LESS);
        gl.bindOnscreenFramebuffer(null);
        r = false;
    };
    k.enableInner = function () {};
    k.disableInner = function () {
        k.clearInner();
        if (o !== null) {
            o.decRefCount();
            o = null;
        }
    };
    k.clearInner = function () {
        r = false;
    };
    k.member583 = function () {
        r = false;
    };
    k.perform = function (v, x, u, y) {
        gl.enableDepth();
        g(v, this.member574(), x);
        gl.disableDepth();
    };
    var g = function (x, A, y) {
        const program = ShaderManager.getShader(ShaderType.member117.id, e);
        ShaderManager.bindShader(program, true);
        const z = gl.bindTexture(TextureUnits.member539, x.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), z);
        const v = gl.bindTexture(TextureUnits.member540, A.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uWobbleTexture.id), v);
        gl.gl.uniform1f(program.getUniformLocation(ShaderElement.uTime.id), c);
        q(program, y, d);
        gl.member587();
    };
    var q = function (program, z, A, E?: any, v?: any) {
        gl.bindOnscreenFramebuffer(z);
        const canvasWidth = gl.getCanvasWidth();
        const canvasHeight = gl.getCanvasHeight();
        gl.setViewport(0, 0, canvasWidth, canvasHeight);
        if (v !== undefined) {
            if (m === undefined) {
                m = new ScreenQuad(gl);
            }
            const C = j;
            const u = t;
            v[1] = canvasHeight - (v[1] + v[3]);
            var x;
            if (E !== undefined && (E[0] !== 0 || E[1] !== 0 || E[2] !== C || E[3] !== u)) {
                E[1] = u - (E[1] + E[3]);
                const H = E[0] / C;
                const G = E[1] / u;
                const F = (E[0] + E[2]) / C;
                const D = (E[1] + E[3]) / u;
                m.set(v[0], v[1], v[2], v[3], H, G, F, D);
            } else {
                m.set(v[0], v[1], v[2], v[3]);
            }
            m.bind();
            A = mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, n);
        } else {
            screenQuad.bind();
        }
        gl.setBlendState(false);
        gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, A);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, gl.gl.FLOAT, false, 16, 0);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, gl.gl.FLOAT, false, 16, 8);
        gl.gl.drawElements(gl.gl.TRIANGLES, 6, gl.gl.UNSIGNED_SHORT, 0);
    };
    s = undefined;
    return k;
}
