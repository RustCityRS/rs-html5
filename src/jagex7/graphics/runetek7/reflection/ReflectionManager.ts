// 858 f.egl, g.etf, bootstrap.bzb (module 130)
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { RT7Core } from '../RT7Core';
import { mat4 } from '../../../glMatrix/mat4';
import { QuadBuffers } from '../renderer/QuadBuffers';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { ShaderElement } from '../materials/shaders/ShaderElement';

export class ReflectionManager {
    static init(T: { rt7Core: typeof RT7Core }) {
        rt7Core = T.rt7Core;
    }

    static member1189(W: number, X: number) {
        const V = Math.floor(W / J);
        const U = Math.floor(X / J);
        if (B !== V || j !== U) {
            D();
            B = V;
            j = U;
            F = rt7Core.createTexture(B, j, true, false, false);
            F.incRefCount();
            G = rt7Core.createTexture(B, j, true, false, false);
            G.incRefCount();
            N = rt7Core.createTexture(B, j, true, false, false);
            N.incRefCount();
            y = mat4.ortho(0, B, 0, j, 0.1, 5000, y);
            const T = QuadBuffers.member490(rt7Core, 0, 0, B, j);
            R = T.member491;
            Q = T.member492;
        }
    }

    static member1022() {
        D();
        d = false;

        B = j = -1;
    }

    static member1020() {
        return d;
    }

    static member1191() {
        rt7Core.bindOnscreenFramebuffer(F);
        rt7Core.setViewport(0, 0, B, j);
        rt7Core.gl.clear(rt7Core.gl.COLOR_BUFFER_BIT | rt7Core.gl.DEPTH_BUFFER_BIT);
        rt7Core.gl.cullFace(rt7Core.gl.FRONT);
        E = true;
    }

    static member1192() {
        rt7Core.bindOnscreenFramebuffer(N);
        rt7Core.setViewport(0, 0, B, j);
        rt7Core.gl.clear(rt7Core.gl.COLOR_BUFFER_BIT | rt7Core.gl.DEPTH_BUFFER_BIT);
        rt7Core.gl.cullFace(rt7Core.gl.BACK);
        m = true;
    }

    static member1193(V: Framebuffer) {
        rt7Core.enableDepth();
        const program = ShaderManager.getShader(ShaderType.member397.id, undefined);
        ShaderManager.bindShader(program, true);
        const U = rt7Core.bindTexture(TextureUnits.member539, V.getColorTexture().getTextureId(), rt7Core.gl.TEXTURE_2D);
        rt7Core.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), U);
        rt7Core.gl.uniform2f(program.getUniformLocation(ShaderElement.uTextureStep.id), 0, 0);
        z(program, N, y);
        rt7Core.disableDepth();
        rt7Core.member587();
    }

    static member1194() {
        return E;
    }

    static member1195() {
        return m;
    }

    static member1196(program: GLProgram) {
        const U = rt7Core.bindTexture(TextureUnits.member537, F.getColorTexture().getTextureId(), rt7Core.gl.TEXTURE_2D);
        rt7Core.gl.uniform1i(program.getUniformLocation(ShaderElement.uGlobalEnvironmentMap.id), U);
    }

    static member1197(program: GLProgram) {
        const U = rt7Core.bindTexture(TextureUnits.member536, N.getColorTexture().getTextureId(), rt7Core.gl.TEXTURE_2D);
        rt7Core.gl.uniform1i(program.getUniformLocation(ShaderElement.uReflectionMap.id), U);
    }

    static member1199(T: number, U: number) {
        if (!E) {
            throw new Error('1110 ');
        }
        rt7Core.bindOnscreenFramebuffer(null);
        rt7Core.gl.cullFace(rt7Core.gl.BACK);
        E = false;
        rt7Core.enableDepth();
        o(F.getColorTexture(), G, C / T, 0);
        o(G.getColorTexture(), F, 0, C / U);
        rt7Core.disableDepth();
    }

    static member1200() {
        if (!m) {
            throw new Error('1111 ');
        }
        rt7Core.bindOnscreenFramebuffer(null);
        rt7Core.gl.cullFace(rt7Core.gl.BACK);
        m = false;
    }

    static member1201() {
        if (F !== null) {
            return F.getColorTexture();
        }
        return null;
    }

    static member1202() {
        if (N !== null) {
            return N.getColorTexture();
        }
        return null;
    }

    static member1179() {
        return B;
    }

    static member1180() {
        return j;
    }

    static member1181(T: number) {
        u = T;
    }

    static member1182() {
        return u;
    }

    static member1183(T: number) {
        q = T;
    }

    static member1184() {
        return q;
    }

    static member1185(T: number) {
        C = T;
    }

    static member1186() {
        return C;
    }

    static member1187(T: string) {
        J = parseInt(T);
        ReflectionManager.member1022();
    }

    static member1188() {
        return J;
    }

    static member1021() {
        d = true;
    }
}
let rt7Core: typeof RT7Core;

let J = 2;
let y: Float32Array<ArrayBuffer> | null = null;
let R: WebGLBuffer | undefined;
let Q: WebGLBuffer | undefined;
let r: WebGLVertexArrayObjectOES | null | undefined;
let d = false;
let F: Framebuffer | null = null;
let G: Framebuffer | null = null;

let N: Framebuffer | null = null;
let B = -1,
    j = -1;

let E = false;
let m = false;
let u = 0;
let q = 0;
let C = 1;

function D() {
    if (F !== null) {
        F.decRefCount();
        F = null;
    }
    if (G !== null) {
        G.decRefCount();
        G = null;
    }
    if (N !== null) {
        N.decRefCount();
        N = null;
    }
    if (r !== undefined) {
        rt7Core.getOESVaoExt().deleteVertexArrayOES(r);
        r = undefined;
    }
    if (R !== undefined) {
        rt7Core.gl.deleteBuffer(R);
        R = undefined;
    }
    if (Q !== undefined) {
        rt7Core.gl.deleteBuffer(Q);
        Q = undefined;
    }
}

function o(X: Texture2D, Y: Framebuffer, U: number, T: number) {
    const program = ShaderManager.getShader(ShaderType.member397.id, undefined);
    ShaderManager.bindShader(program, true);
    const W = rt7Core.bindTexture(TextureUnits.member539, X.getTextureId(), rt7Core.gl.TEXTURE_2D);
    rt7Core.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), W);
    rt7Core.gl.uniform2f(program.getUniformLocation(ShaderElement.uTextureStep.id), U, T);
    z(program, Y, y);
    rt7Core.member587();
}
function z(program: GLProgram, V: Framebuffer, T: Float32Array) {
    rt7Core.bindOnscreenFramebuffer(V);
    rt7Core.setViewport(0, 0, B, j);
    rt7Core.gl.clear(rt7Core.gl.COLOR_BUFFER_BIT);
    rt7Core.setBlendState(false);
    rt7Core.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, y);
    const oesVaoExt = rt7Core.getOESVaoExt();
    if (r !== undefined) {
        oesVaoExt.bindVertexArrayOES(r);
    } else {
        if (oesVaoExt !== undefined) {
            r = oesVaoExt.createVertexArrayOES();
            oesVaoExt.bindVertexArrayOES(r);
            rt7Core.gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.aVertexPosition.id));
            rt7Core.gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.uTextureAtlas.id));
        }
        rt7Core.gl.bindBuffer(rt7Core.gl.ARRAY_BUFFER, R);
        rt7Core.gl.bindBuffer(rt7Core.gl.ELEMENT_ARRAY_BUFFER, Q);
        rt7Core.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, rt7Core.gl.FLOAT, false, 16, 0);
        rt7Core.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, rt7Core.gl.FLOAT, false, 16, 8);
    }
    rt7Core.gl.drawElements(rt7Core.polygonMode, 6, rt7Core.gl.UNSIGNED_SHORT, 0);
    if (oesVaoExt !== undefined) {
        oesVaoExt.bindVertexArrayOES(null);
    }
}
