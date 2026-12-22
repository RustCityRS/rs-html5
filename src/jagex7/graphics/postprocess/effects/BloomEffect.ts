// 858 f.dfa, g.fea, bootstrap.rz (module 109)
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { BloomQuality } from './BloomQuality';
import { mat4 } from '../../../glMatrix/mat4';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
export function BloomEffect(k) {
    let u = null;
    let gl;
    let s = 0;
    if (k.rt7Core !== undefined) {
        u = Effect({
            member526: EffectId.member502
        });
        gl = k.rt7Core;
    } else {
        throw new Error('1563 ');
    }
    const b = [1, 1, 1];
    const D = {
        member466: b,
        member873: -1,
        member874: b,
        member875: -1,
        member876: b
    };
    const x = [
        [0.5, 0.25, 0.125, 0.125],
        [0.5, 0, 0.25, 0.25],
        [1, 0.5, 0.5, 0.5],
        [1, 1, 1, 1],
        [1, 1, 1, 1]
    ];
    let v = -1,
        o = -1;
    let m = BloomQuality.ULTRA$0;
    let t = false;
    let j = null;
    let n = null;
    let h = null;
    let d = null;
    let F = false;
    u.member915 = function (H) {
        F = true;
        m = H;
    };
    u.member916 = function (H) {
        return t;
    };
    u.member917 = function (H) {
        F = true;
        t = H;
    };
    u.member918 = function (H) {
        return x[4];
    };
    u.member919 = function (H) {
        F = true;
        x[4] = H;
    };
    let e = null;
    const q = null;
    let screenQuad = undefined;
    let E = undefined;
    u.member920 = function () {
        if (j !== null) {
            return j.getColorTexture();
        } else {
            return null;
        }
    };
    u.member921 = function () {
        if (n !== null) {
            return n.getColorTexture();
        } else {
            return null;
        }
    };
    u.member922 = function () {
        if (h !== null) {
            return h.getColorTexture();
        } else {
            return null;
        }
    };
    u.member923 = function () {
        if (d !== null) {
            return d.getColorTexture();
        } else {
            return null;
        }
    };
    u.member924 = function (I, H) {
        A(D, I.slice(0), H);
    };
    var A = function (I, J, H) {
        if (H < 1) {
            I.member466 = J;
            I.member875 = -1;
            I.member873 = -1;
            I.member874 = J;
            I.member876 = J;
        } else {
            I.member874 = I.member466.slice(0);
            I.member873 = s;
            I.member876 = J;
            I.member875 = s + H;
        }
    };
    u.mainLogic = function (H) {
        s = H;
        i(D, s);
    };
    var i = function (J, K) {
        if (J.member875 >= K) {
            const I = (K - J.member873) / (J.member875 - J.member873);
            for (let H = 0; H < J.member874.length; H++) {
                J.member466[H] = J.member874[H] + I * (J.member876[H] - J.member874[H]);
            }
            return true;
        } else {
            return false;
        }
    };
    u.enableInner = function () {};
    u.disableInner = function () {
        v = o = -1;
        if (j !== null) {
            j.decRefCount();
            j = null;
        }
        if (n !== null) {
            n.decRefCount();
            n = null;
        }
        if (h !== null) {
            h.decRefCount();
            h = null;
        }
        if (d !== null) {
            d.decRefCount();
            d = null;
        }
        if (screenQuad !== undefined) {
            screenQuad.member497();
            screenQuad = undefined;
        }
        if (E !== undefined) {
            E.member497();
            E = undefined;
        }
    };
    u.clearInner = function () {};
    u.member583 = function () {};
    const C = function (N, J, M?: any) {
        const I = N;
        const H = J;
        const O = M;
        const L = v !== I || o !== H;
        if (L || F) {
            u.disableInner();
            v = I;
            o = H;
            F = false;
            let K = undefined;
            if (t) {
                K = x[4];
            } else if (m === BloomQuality.LOW) {
                K = x[0];
            } else if (m === BloomQuality.MEDIUM) {
                K = x[1];
            } else if (m === BloomQuality.HIGH) {
                K = x[2];
            } else if (m === BloomQuality.ULTRA$0) {
                K = x[3];
            }
            j = gl.createTexture(v * K[0], o * K[0], false, false, true);
            j.incRefCount();
            if (m === BloomQuality.LOW || m === BloomQuality.HIGH) {
                n = gl.createTexture(v * K[1], o * K[1], false, false, false);
                n.incRefCount();
            }
            h = gl.createTexture(v * K[2], o * K[2], false, false, false);
            h.incRefCount();
            d = gl.createTexture(v * K[3], o * K[3], false, false, false);
            d.incRefCount();
            e = mat4.ortho(0, v, 0, o, 0.1, 5000, e);
            if (screenQuad === undefined) {
                screenQuad = new ScreenQuad(gl);
            }
            screenQuad.set(0, 0, v, o);
        }
    };
    u.perform = function (J, K, I, N) {
        const width = J.getWidth();
        const height = J.getHeight();
        C(width, height);
        gl.enableDepth();
        c(J, j);
        let M;
        if (m === BloomQuality.LOW || m === BloomQuality.HIGH) {
            g(j.getColorTexture(), n, 1 / j.getColorTexture().getWidth(), 1 / j.getColorTexture().getHeight());
            M = n;
        } else {
            M = j;
        }
        z(M.getColorTexture(), h, 1 / M.getColorTexture().getWidth(), 0);
        z(h.getColorTexture(), d, 0, 1 / h.getColorTexture().getWidth());
        B(d.getColorTexture(), J, K, I, N);
        gl.disableDepth();
    };
    var c = function (I, J) {
        const program = ShaderManager.getShader(ShaderType.member398.id, undefined);
        ShaderManager.bindShader(program, true);
        const K = gl.bindTexture(TextureUnits.member539, I.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), K);
        gl.gl.uniform1f(program.getUniformLocation(ShaderElement.member191.id), D.member466[0]);
        G(program, J, e);
        gl.member587();
    };
    var g = function (I, J, M, K) {
        const program = ShaderManager.getShader(ShaderType.member400.id, undefined);
        ShaderManager.bindShader(program, true);
        const L = gl.bindTexture(TextureUnits.member539, I.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), L);
        gl.gl.uniform2f(program.getUniformLocation(ShaderElement.uTextureStep.id), M, K);
        G(program, J, e);
        gl.member587();
    };
    var z = function (I, J, M, K) {
        let shader;
        if (m === BloomQuality.HIGH || m === BloomQuality.ULTRA$0) {
            shader = ShaderManager.getShader(ShaderType.member397.id, undefined);
        } else {
            shader = ShaderManager.getShader(ShaderType.member396.id, undefined);
        }
        ShaderManager.bindShader(shader, true);
        const L = gl.bindTexture(TextureUnits.member539, I.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(shader.getUniformLocation(ShaderElement.uColorTexture.id), L);
        gl.gl.uniform2f(shader.getUniformLocation(ShaderElement.uTextureStep.id), M, K);
        G(shader, J, e);
        gl.member587();
    };
    var B = function (L, J, K, I, N) {
        const program = ShaderManager.getShader(ShaderType.member399.id, undefined);
        ShaderManager.bindShader(program, true);
        let M = gl.bindTexture(TextureUnits.member539, L.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), M);
        M = gl.bindTexture(TextureUnits.member540, J.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uWobbleTexture.id), M);
        gl.gl.uniform1f(program.getUniformLocation(ShaderElement.member193.id), D.member466[1]);
        gl.gl.uniform1f(program.getUniformLocation(ShaderElement.member194.id), D.member466[2]);
        G(program, K, e, I, N);
        gl.member587();
    };
    var G = function (program, L, M, Q?: any, I?: any) {
        gl.bindOnscreenFramebuffer(L);
        const canvasWidth = gl.getCanvasWidth();
        const canvasHeight = gl.getCanvasHeight();
        gl.setViewport(0, 0, canvasWidth, canvasHeight);
        if (I !== undefined) {
            if (E === undefined) {
                E = new ScreenQuad(gl);
            }
            const O = v;
            const H = o;
            I[1] = canvasHeight - (I[1] + I[3]);
            var J;
            if (Q !== undefined && (Q[0] !== 0 || Q[1] !== 0 || Q[2] !== O || Q[3] !== H)) {
                Q[1] = H - (Q[1] + Q[3]);
                const T = Q[0] / O;
                const S = Q[1] / H;
                const R = (Q[0] + Q[2]) / O;
                const P = (Q[1] + Q[3]) / H;
                E.set(I[0], I[1], I[2], I[3], T, S, R, P);
            } else {
                E.set(I[0], I[1], I[2], I[3]);
            }
            E.bind();
            M = mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, q);
        } else {
            screenQuad.bind();
        }
        gl.setBlendState(false);
        gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, M);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, gl.gl.FLOAT, false, 16, 0);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, gl.gl.FLOAT, false, 16, 8);
        gl.gl.drawElements(gl.gl.TRIANGLES, 6, gl.gl.UNSIGNED_SHORT, 0);
    };
    k = undefined;
    return u;
}
