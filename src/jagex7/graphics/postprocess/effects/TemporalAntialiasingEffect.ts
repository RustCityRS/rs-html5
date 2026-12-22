// 858 f.ddh, g.exk, bootstrap.bul (module 112)
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { mat4 } from '../../../glMatrix/mat4';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
export function TemporalAntialiasingEffect(g) {
    let n = null;
    let q;
    let k = 0;
    if (g.rt7Core !== undefined) {
        n = Effect({
            member526: EffectId.member407
        });
        q = g.rt7Core;
    } else {
        throw new Error('1287 ');
    }
    const h = [1];
    const u = {
        member466: h,
        member873: -1,
        member874: h,
        member875: -1,
        member876: h
    };
    let o = -1,
        i = -1;
    const e = new Float32Array(2);
    let b = null;
    const j = null;
    let screenQuad = undefined;
    let c = null;
    let s = true;
    n.member929 = function (x) {
        s = x;
    };
    n.member930 = function (y, x) {
        r(u, y.slice(0), x);
    };
    var r = function (y, z, x) {
        if (x < 1) {
            y.member466 = z;
        } else {
            y.member874 = y.member466.slice(0);
            y.member873 = k;
            y.member876 = z;
            y.member875 = k + x;
        }
    };
    n.mainLogic = function (x) {
        k = x;
        d(u, k);
    };
    var d = function (z, A) {
        if (z.member875 >= A) {
            const y = (A - z.member873) / (z.member875 - z.member873);
            for (let x = 0; x < z.member874.length; x++) {
                z.member466[x] = z.member874[x] + y * (z.member876[x] - z.member874[x]);
            }
            return true;
        } else {
            return false;
        }
    };
    n.enableInner = function () {};
    n.disableInner = function () {
        o = i = -1;
        if (c !== null) {
            c.decRefCount();
            c = null;
        }
        if (screenQuad !== undefined) {
            screenQuad.member497();
            screenQuad = undefined;
        }
    };
    n.clearInner = function () {};
    n.member583 = function () {};
    const t = function (A, z) {
        const y = A;
        const x = z;
        if (o !== y || i !== x) {
            o = y;
            i = x;
            e[0] = 1 / o;
            e[1] = 1 / i;
            b = mat4.ortho(0, o, 0, i, 0.1, 5000, b);
        }
    };
    n.perform = function (F, C, H, x) {
        const width = F.getWidth();
        const height = F.getHeight();
        let G, A;
        if (C !== null) {
            G = width;
            A = height;
        } else {
            G = x[2];
            A = x[3];
        }
        t(width, height);
        q.enableDepth();
        const program = ShaderManager.getShader(ShaderType.member407.id, undefined);
        ShaderManager.bindShader(program, true);
        const z = q.bindTexture(TextureUnits.member539, F.getTextureId(), q.gl.TEXTURE_2D);
        q.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), z);
        if (c === null) {
            c = F;
            c.incRefCount();
        }
        const D = q.bindTexture(TextureUnits.member540, c.getTextureId(), q.gl.TEXTURE_2D);
        q.gl.uniform1i(program.getUniformLocation(ShaderElement.uWobbleTexture.id), D);
        if (c !== null) {
            c.decRefCount();
        }
        c = F;
        if (c !== null) {
            c.incRefCount();
        }
        q.gl.uniform2f(program.getUniformLocation(ShaderElement.member256.id), width, height);
        q.gl.uniform2f(program.getUniformLocation(ShaderElement.member257.id), G, A);
        q.gl.uniform1f(program.getUniformLocation(ShaderElement.member258.id), s ? 1 : -1);
        let I = 0.35;
        if (!s) {
            I = 1 - I;
        }
        q.gl.uniform1f(program.getUniformLocation(ShaderElement.member259.id), I);
        v(program, C, b, H, x);
        q.member587();
        q.disableDepth();
    };
    var v = function (program, A, B, F, y) {
        q.bindOnscreenFramebuffer(A);
        const canvasWidth = q.getCanvasWidth();
        const canvasHeight = q.getCanvasHeight();
        q.setViewport(0, 0, canvasWidth, canvasHeight);
        if (screenQuad === undefined) {
            screenQuad = new ScreenQuad(q);
        }
        if (y !== undefined) {
            const D = o;
            const x = i;
            y[1] = canvasHeight - (y[1] + y[3]);
            if (F !== undefined && (F[0] !== 0 || F[1] !== 0 || F[2] !== D || F[3] !== x)) {
                F[1] = x - (F[1] + F[3]);
                const I = F[0] / D;
                const H = F[1] / x;
                const G = (F[0] + F[2]) / D;
                const E = (F[1] + F[3]) / x;
                screenQuad.set(y[0], y[1], y[2], y[3], I, H, G, E);
            } else {
                screenQuad.set(y[0], y[1], y[2], y[3]);
            }
            B = mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, j);
        } else {
            screenQuad.set(0, 0, o, i);
        }
        q.setBlendState(false);
        screenQuad.bind();
        q.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, B);
        q.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, q.gl.FLOAT, false, 16, 0);
        q.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, q.gl.FLOAT, false, 16, 8);
        q.gl.drawElements(q.gl.TRIANGLES, 6, q.gl.UNSIGNED_SHORT, 0);
    };
    g = undefined;
    return n;
}
