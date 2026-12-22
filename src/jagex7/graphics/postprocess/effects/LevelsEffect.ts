// 858 f.dtk, g.ftf, bootstrap.bch (module 116)
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { mat4 } from '../../../glMatrix/mat4';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
export function LevelsEffect(q) {
    let j = null;
    let renderer;
    let c = 0;
    if (q.rt7Core !== undefined) {
        j = Effect({
            member526: EffectId.LEVELS
        });
        renderer = q.rt7Core;
    } else {
        throw new Error('1822 ');
    }
    const n = [1, 0, 1, 0, 1];
    const h = {
        member466: n,
        member873: -1,
        member874: n,
        member875: -1,
        member876: n
    };
    let i = -1,
        s = -1;
    let d = null;
    const m = null;
    let screenQuad = undefined;
    let k = undefined;
    j.member994 = function (u, t) {
        o(h, u.slice(0), t);
    };
    var o = function (u, v, t) {
        if (t < 1) {
            u.member466 = v;
        } else {
            u.member874 = u.member466.slice(0);
            u.member873 = c;
            u.member876 = v;
            u.member875 = c + t;
        }
    };
    j.mainLogic = function (t) {
        c = t;
        r(h, c);
    };
    var r = function (v, x) {
        if (v.member875 >= x) {
            const u = (x - v.member873) / (v.member875 - v.member873);
            for (let t = 0; t < v.member874.length; t++) {
                v.member466[t] = v.member874[t] + u * (v.member876[t] - v.member874[t]);
            }
            return true;
        } else {
            return false;
        }
    };
    j.enableInner = function () {};
    j.disableInner = function () {
        if (screenQuad !== undefined) {
            screenQuad.member497();
            screenQuad = undefined;
        }
        if (k !== undefined) {
            k.member497();
            k = undefined;
        }
    };
    j.clearInner = function () {};
    j.member583 = function () {};
    j.member517 = function () {
        const u = h.member466;
        for (let t = 0; t < n.length; t++) {
            if (u[t] !== n[t]) {
                return false;
            }
        }
        return true;
    };
    const e = function (x, v) {
        const u = x;
        const t = v;
        if (i !== u || s !== t) {
            i = u;
            s = t;
            d = mat4.ortho(0, i, 0, s, 0.1, 5000, d);
            if (screenQuad === undefined) {
                screenQuad = new ScreenQuad(renderer);
            }
            screenQuad.set(0, 0, i, s);
        } else if (screenQuad === undefined) {
            screenQuad = new ScreenQuad(renderer);
            screenQuad.set(0, 0, i, s);
        }
    };
    j.perform = function (C, A, F, t) {
        const width = C.getWidth();
        const height = C.getHeight();
        e(width, height);
        renderer.enableDepth();
        const I = h.member466;
        const program = ShaderManager.getShader(ShaderType.LEVELS.id, undefined);
        ShaderManager.bindShader(program, true);
        const v = renderer.bindTexture(TextureUnits.member539, C.getTextureId(), renderer.gl.TEXTURE_2D);
        renderer.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), v);
        renderer.gl.uniform1f(program.getUniformLocation(ShaderElement.member195.id), I[0]);
        renderer.gl.uniform4f(program.getUniformLocation(ShaderElement.member196.id), I[1], I[2], I[3], I[4]);
        renderer.bindOnscreenFramebuffer(A);
        const canvasWidth = renderer.getCanvasWidth();
        const canvasHeight = renderer.getCanvasHeight();
        renderer.setViewport(0, 0, canvasWidth, canvasHeight);
        let B = d;
        if (t !== undefined) {
            if (k === undefined) {
                k = new ScreenQuad(renderer);
            }
            t[1] = canvasHeight - (t[1] + t[3]);
            var x;
            if (F !== undefined && (F[0] !== 0 || F[1] !== 0 || F[2] !== width || F[3] !== height)) {
                F[1] = height - (F[1] + F[3]);
                const J = F[0] / width;
                const H = F[1] / height;
                const G = (F[0] + F[2]) / width;
                const E = (F[1] + F[3]) / height;
                k.set(t[0], t[1], t[2], t[3], J, H, G, E);
            } else {
                k.set(t[0], t[1], t[2], t[3]);
            }
            k.bind();
            B = mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, m);
        } else {
            screenQuad.bind();
        }
        renderer.setBlendState(false);
        renderer.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, B);
        renderer.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, renderer.gl.FLOAT, false, 16, 0);
        renderer.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, renderer.gl.FLOAT, false, 16, 8);
        renderer.gl.drawElements(renderer.gl.TRIANGLES, 6, renderer.gl.UNSIGNED_SHORT, 0);
        renderer.disableDepth();
    };
    q = undefined;
    return j;
}
