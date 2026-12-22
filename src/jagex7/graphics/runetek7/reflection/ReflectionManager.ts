// 858 f.egl, g.etf, bootstrap.bzb (module 130)
import { BufferHeap } from '../../../core/memory/BufferHeap';
import { mat4 } from '../../../glMatrix/mat4';
import { QuadBuffers } from '../renderer/QuadBuffers';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { ShaderElement } from '../materials/shaders/ShaderElement';
export class ReflectionManager {
    declare static init: typeof M;
    declare static member1189: typeof t;
    declare static member1022: typeof s;
    declare static member1020: typeof n;
    declare static member1191: typeof k;
    declare static member1192: typeof i;
    declare static member1193: typeof h;
    declare static member1194: typeof g;
    declare static member1195: typeof e;
    declare static member1196: typeof c;
    declare static member1197: typeof b;
    declare static member1199: typeof a;
    declare static member1200: typeof S;
    declare static member1201: typeof P;
    declare static member1202: typeof O;
    static member1179() {
        return B;
    }
    static member1180() {
        return j;
    }
    static member1181(T) {
        u = T;
    }
    static member1182() {
        return u;
    }
    static member1183(T) {
        q = T;
    }
    static member1184() {
        return q;
    }
    static member1185(T) {
        C = T;
    }
    static member1186() {
        return C;
    }
    static member1187(T) {
        J = parseInt(T);
        s();
    }
    static member1188() {
        return J;
    }
    static member1021() {
        d = true;
    }
}
let rt7Core;
let K;
const A = 0;
var J = 2;
let y = null;
let R = undefined;
let Q = undefined;
let r = undefined;
let d = false;
let F = null;
let G = null;
let H = false;
let N = null;
var B = -1,
    j = -1;
let v = null;
let x = null;
let E = false;
let m = false;
var u = 0;
var q = 0;
var C = 1;
const M = function (T) {
    rt7Core = T.rt7Core;
};
ReflectionManager.init = M;
const t = function (W, X) {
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
};
ReflectionManager.member1189 = t;
var s = function () {
    D();
    d = false;
    H = false;
    B = j = -1;
    v = null;
    x = null;
};
ReflectionManager.member1022 = s;
var D = function () {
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
};
const n = function () {
    return d;
};
ReflectionManager.member1020 = n;
const k = function () {
    rt7Core.bindOnscreenFramebuffer(F);
    rt7Core.setViewport(0, 0, B, j);
    rt7Core.gl.clear(rt7Core.gl.COLOR_BUFFER_BIT | rt7Core.gl.DEPTH_BUFFER_BIT);
    rt7Core.gl.cullFace(rt7Core.gl.FRONT);
    E = true;
};
ReflectionManager.member1191 = k;
const i = function () {
    rt7Core.bindOnscreenFramebuffer(N);
    rt7Core.setViewport(0, 0, B, j);
    rt7Core.gl.clear(rt7Core.gl.COLOR_BUFFER_BIT | rt7Core.gl.DEPTH_BUFFER_BIT);
    rt7Core.gl.cullFace(rt7Core.gl.BACK);
    m = true;
};
ReflectionManager.member1192 = i;
const h = function (V) {
    rt7Core.enableDepth();
    const program = ShaderManager.getShader(ShaderType.member397.id, undefined);
    ShaderManager.bindShader(program, true);
    const U = rt7Core.bindTexture(TextureUnits.member539, V.getColorTexture().getTextureId(), rt7Core.gl.TEXTURE_2D);
    rt7Core.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), U);
    rt7Core.gl.uniform2f(program.getUniformLocation(ShaderElement.uTextureStep.id), 0, 0);
    z(program, N, y);
    rt7Core.disableDepth();
    rt7Core.member587();
};
ReflectionManager.member1193 = h;
const g = function () {
    return E;
};
ReflectionManager.member1194 = g;
const e = function () {
    return m;
};
ReflectionManager.member1195 = e;
const c = function (program) {
    const U = rt7Core.bindTexture(TextureUnits.member537, F.getColorTexture().getTextureId(), rt7Core.gl.TEXTURE_2D);
    rt7Core.gl.uniform1i(program.getUniformLocation(ShaderElement.uGlobalEnvironmentMap.id), U);
};
ReflectionManager.member1196 = c;
const b = function (program) {
    const U = rt7Core.bindTexture(TextureUnits.member536, N.getColorTexture().getTextureId(), rt7Core.gl.TEXTURE_2D);
    rt7Core.gl.uniform1i(program.getUniformLocation(ShaderElement.uReflectionMap.id), U);
};
ReflectionManager.member1197 = b;
const o = function (X, Y, U, T) {
    const program = ShaderManager.getShader(ShaderType.member397.id, undefined);
    ShaderManager.bindShader(program, true);
    const W = rt7Core.bindTexture(TextureUnits.member539, X.getTextureId(), rt7Core.gl.TEXTURE_2D);
    rt7Core.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), W);
    rt7Core.gl.uniform2f(program.getUniformLocation(ShaderElement.uTextureStep.id), U, T);
    z(program, Y, y);
    rt7Core.member587();
};
var z = function (program, V, T) {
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
};
const a = function (T, U) {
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
};
ReflectionManager.member1199 = a;
const S = function () {
    if (!m) {
        throw new Error('1111 ');
    }
    rt7Core.bindOnscreenFramebuffer(null);
    rt7Core.gl.cullFace(rt7Core.gl.BACK);
    m = false;
};
ReflectionManager.member1200 = S;
const P = function () {
    if (F !== null) {
        return F.getColorTexture();
    }
    return null;
};
ReflectionManager.member1201 = P;
const O = function () {
    if (N !== null) {
        return N.getColorTexture();
    }
    return null;
};
ReflectionManager.member1202 = O;
