// 858 f.djp, g.eps, bootstrap.bla (module 111)
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { EffectList } from '../../runetek7/effects/EffectList';
import { FXAAQuality } from './FXAAQuality';
import { EffectType } from '../../runetek7/effects/EffectType';
import { mat4 } from '../../../glMatrix/mat4';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
export function FXAAEffect(e) {
    let n = null;
    let renderer;
    let k = 0;
    if (e.rt7Core !== undefined) {
        n = Effect({
            member526: EffectId.FXAA
        });
        renderer = e.rt7Core;
    } else {
        throw new Error('1718 ');
    }
    const g = [1];
    const t = {
        member466: g,
        member873: -1,
        member874: g,
        member875: -1,
        member876: g
    };
    let o = -1,
        i = -1;
    const d = new Float32Array(2);
    let b = null;
    const j = null;
    let screenQuad = undefined;
    const h = new EffectList();
    let u = FXAAQuality.LOW;
    n.member927 = function (x) {
        u = x;
        h.reset();
        switch (u) {
            default:
            case FXAAQuality.LOW:
                break;
            case FXAAQuality.MEDIUM:
                h.enable(EffectType.member119);
                break;
            case FXAAQuality.HIGH:
                h.enable(EffectType.member120);
                break;
            case FXAAQuality.ULTRA$0:
                h.enable(EffectType.member119);
                h.enable(EffectType.member120);
                break;
        }
    };
    n.member928 = function (y, x) {
        r(t, y.slice(0), x);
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
        c(t, k);
    };
    var c = function (z, A) {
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
        if (screenQuad !== undefined) {
            screenQuad.member497();
            screenQuad = undefined;
        }
    };
    n.clearInner = function () {};
    n.member583 = function () {};
    const s = function (A, z) {
        const y = A;
        const x = z;
        if (o !== y || i !== x) {
            o = y;
            i = x;
            d[0] = 1 / o;
            d[1] = 1 / i;
            b = mat4.ortho(0, o, 0, i, 0.1, 5000, b);
        }
    };
    n.perform = function (A, B, z, E) {
        const width = A.getWidth();
        const height = A.getHeight();
        s(width, height);
        renderer.enableDepth();
        const program = ShaderManager.getShader(ShaderType.FXAA.id, h);
        ShaderManager.bindShader(program, true);
        const D = renderer.bindTexture(TextureUnits.member539, A.getTextureId(), renderer.gl.TEXTURE_2D);
        renderer.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), D);
        renderer.gl.uniform2f(program.getUniformLocation(ShaderElement.member171.id), d[0], d[1]);
        renderer.gl.uniform1f(program.getUniformLocation(ShaderElement.member172.id), 0.75);
        renderer.gl.uniform1f(program.getUniformLocation(ShaderElement.member173.id), 0.166);
        renderer.gl.uniform1f(program.getUniformLocation(ShaderElement.member174.id), 0);
        v(program, B, b, z, E);
        renderer.member587();
        renderer.disableDepth();
    };
    var v = function (program, A, B, F, y) {
        renderer.bindOnscreenFramebuffer(A);
        const canvasWidth = renderer.getCanvasWidth();
        const canvasHeight = renderer.getCanvasHeight();
        renderer.setViewport(0, 0, canvasWidth, canvasHeight);
        if (screenQuad === undefined) {
            screenQuad = new ScreenQuad(renderer);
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
        renderer.setBlendState(false);
        screenQuad.bind();
        renderer.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, B);
        renderer.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, renderer.gl.FLOAT, false, 16, 0);
        renderer.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, renderer.gl.FLOAT, false, 16, 8);
        renderer.gl.drawElements(renderer.gl.TRIANGLES, 6, renderer.gl.UNSIGNED_SHORT, 0);
    };
    e = undefined;
    return n;
}
