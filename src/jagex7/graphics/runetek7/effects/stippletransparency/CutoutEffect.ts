// 858 f.dgg, g.fgr, bootstrap.bva (module 97)
import { BufferHeap } from '../../../../core/memory/BufferHeap';
import { mat4 } from '../../../../glMatrix/mat4';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { QuadBuffers } from '../../renderer/QuadBuffers';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
export function CutoutEffect(j) {
    let o = null;
    const v = 20;
    let gl;
    const g = new Float32Array(4);
    const m = new Float32Array(4);
    const x = new Float32Array(4);
    let h = undefined;
    let d = undefined;
    let c = undefined;
    const b = mat4.create();
    const y = mat4.create();
    let t = undefined;
    let e = undefined;
    let i = undefined;
    let n;
    if (j.rt7Core !== undefined) {
        o = Effect({
            member526: EffectId.member102
        });
        gl = j.rt7Core;
    } else {
        throw new Error('1395 ');
    }
    o.member843 = function (A, z, C, B) {
        m[0] = A;
        m[1] = z;
        m[2] = C;
        m[3] = B;
    };
    o.clearInner = function () {};
    o.member583 = function () {};
    o.bind = function (z) {
        if (o.isEnabled()) {
            z.setUniform(ShaderElement.member217, m);
        } else {
            z.setUniform(ShaderElement.member217, g);
        }
    };
    o.perform = function (A, z) {
        throw new Error('1396 ');
        const D = m[2] * 2 + v * 2;
        if (h !== D) {
            h = D;
            x[0] = h / 2;
            x[1] = h / 2;
            x[2] = m[2];
            x[3] = v / 2;
            d = gl.createTexture(h, h, false, false, false);
            d.incRefCount();
            c = gl.createTexture(h, h, false, false, false);
            c.incRefCount();
            const C = gl.viewportWidth;
            const B = gl.viewportHeight;
            mat4.ortho(0, h, 0, h, 0.1, 5000, b);
            mat4.ortho(0, C, 0, B, 0.1, 5000, y);
            const H = (m[0] - m[2] - v) / C;
            const G = (m[1] - m[2] - v) / B;
            const F = (m[0] + m[2] + v) / C;
            const E = (m[1] + m[2] + v) / B;
            t = QuadBuffers.member490(gl, 0, 0, h, h, H, G, F, E);
            e = QuadBuffers.member490(gl, 0, 0, h, h);
            i = QuadBuffers.member490(gl, 0, 0, C, B);
            n = QuadBuffers.member490(gl, m[0] - m[2] - v, m[1] - m[2] - v, h, h);
        }
        gl.enableDepth();
        k(A, d);
        r(d.getColorTexture(), c, 1 / h, 0);
        r(c.getColorTexture(), d, 0, 1 / h);
        s(d.getColorTexture(), A, z);
        gl.disableDepth();
    };
    var k = function (A, B) {
        const shader = ShaderManager.getShader(ShaderType.member394.id, undefined);
        ShaderManager.bindShader(shader, true);
        const C = gl.bindTexture(TextureUnits.member539, A.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(shader.getUniformLocation(ShaderElement.uColorTexture.id), C);
        u(shader, B, b, t, true);
        gl.member587();
    };
    var r = function (A, B, E, C) {
        const program = ShaderManager.getShader(ShaderType.member395.id, undefined);
        ShaderManager.bindShader(program, true);
        const D = gl.bindTexture(TextureUnits.member539, A.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), D);
        gl.gl.uniform2f(program.getUniformLocation(ShaderElement.member218.id), E, C);
        program.setUniform(ShaderElement.member217, x);
        u(program, B, b, e, true);
        gl.member587();
    };
    var s = function (C, A, B) {
        const program = ShaderManager.getShader(ShaderType.member394.id, undefined);
        ShaderManager.bindShader(program, true);
        var D = gl.bindTexture(TextureUnits.member539, A.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), D);
        u(program, B, y, i, false);
        gl.member587();
        var D = gl.bindTexture(TextureUnits.member539, C.getTextureId(), gl.gl.TEXTURE_2D);
        gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), D);
        u(program, B, y, n, false);
        gl.member587();
    };
    var u = function (program, F, z, E, D) {
        gl.bindOnscreenFramebuffer(F);
        let width, height;
        if (F !== null) {
            width = F.getWidth();
            height = F.getHeight();
        } else {
            width = gl.viewportWidth;
            height = gl.viewportHeight;
        }
        gl.setViewport(0, 0, width, height);
        if (D) {
            gl.gl.clear(gl.gl.COLOR_BUFFER_BIT);
        }
        gl.setBlendState(false);
        gl.gl.bindBuffer(gl.gl.ARRAY_BUFFER, E.member491);
        gl.gl.bindBuffer(gl.gl.ELEMENT_ARRAY_BUFFER, E.member492);
        gl.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, z);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, gl.gl.FLOAT, false, 16, 0);
        gl.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, gl.gl.FLOAT, false, 16, 8);
        gl.gl.drawElements(gl.gl.TRIANGLES, 6, gl.gl.UNSIGNED_SHORT, 0);
    };
    o.mainLogic = function (z) {};
    j = undefined;
    return o;
}
