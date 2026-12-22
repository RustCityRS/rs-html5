// 858 bootstrap.zl (module 430)
import { BufferHeap } from '../../../../../core/memory/BufferHeap';
import { mat4 } from '../../../../../glMatrix/mat4';
import { ViewTransforms } from '../../../../../graphics/view/ViewTransforms';
import { vec3 } from '../../../../../glMatrix/vec3';
import { mat3 } from '../../../../../glMatrix/mat3';
import { ViewCamera } from '../../../../../graphics/view/ViewCamera';
import { Component } from '../Component';
import { ObjCountMode } from '../ObjCountMode';
import { RGBAImage } from '../../../../../image/RGBAImage';
import { EffectManager } from '../../../../../graphics/runetek7/effects/EffectManager';
import { LocalisedText } from '../../../../../core/stringtools/LocalisedText';
import { ShaderElement } from '../../../../../graphics/runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../../../../graphics/runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../../../../graphics/runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../../../../graphics/runetek7/materials/textures/TextureUnits';
import { MapConstants } from '../../../../../constants/MapConstants';
import { AngleConversion } from '../../../../../math/conversion/AngleConversion';
import { QuadBuffers } from '../../../../../graphics/runetek7/renderer/QuadBuffers';
import { FontRenderer } from '../../../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../../../graphics/runetek7/fonts/TextAlignment';
import { Js5ConfigGroup } from '../../Js5ConfigGroup';
import { EffectState } from '../../../../../graphics/runetek7/effects/EffectState';
const D = 36;
const g = 32;
const s = 100000;
const J = 10000000;
let q;
const u = mat4.create();
const F = mat4.identity();
const viewTransforms = new ViewTransforms(
    mat4.member356(16, 16, 512, 512, 50, 2147483647, D, g),
    mat4.create(),
    vec3.create(),
    vec3.create()
);
const H = mat3.identity();
let G = ViewCamera();
G.getViewMatrix(viewTransforms.viewMatrix);
G.member3620(viewTransforms.member3435);
G = undefined;
const c = vec3.create();
const t = new Float32Array(4);
let k;
let colorTexture;
let d;
let A;
const o = mat4.create();
let r;
export class Sprite extends Component {
    declare graphic: number;
    declare member6888: number;
    declare member6889: boolean;
    declare member6890: number;
    declare member6891: number;
    declare member6892: boolean;
    declare member6893: boolean;
    declare member6894: boolean;
    declare member6895: boolean;
    declare member6896: number;
    declare member6897: number;
    declare member6898: any;
    declare member6899: boolean;
    declare member6900: number;
    declare member6901: number;
    declare member6902: number;
    declare member6903: number;
    declare member6904: number;
    declare member6905: number;
    declare member6906: number;
    declare member6907: any;
    declare member1280: any;
    declare member6934: any;
    declare member6936: any;
    declare member6938: any;
    declare member6952: any;
    constructor(P, O, V, W, Q, R, S, M, U, N, T) {
        super();
        this.member6885();
        this.initComponent(P, O, V, W, Q, R, S, M, U, N, T);
    }
    member6886(M, O, Q, P, N) {
        this.bindComponent(M, O, Q, P, N);
    }
    member6885() {
        this.graphic = -1;
        this.member6888 = 0;
        this.member6889 = false;
        this.member6890 = 0;
        this.member6891 = 0;
        this.member6892 = false;
        this.member6893 = false;
        this.member6894 = false;
        this.member6895 = false;
        this.member6896 = -1;
        this.member6897 = 0;
        this.member6898 = ObjCountMode.member6884;
        this.member6899 = false;
        this.member6900 = -1;
        this.member6901 = 0;
        this.member6902 = 0;
        this.member6903 = 0;
        this.member6904 = 0;
        this.member6905 = 0;
        this.member6906 = -1;
        this.member6907 = undefined;
        this.member1280 = undefined;
        this.member6908();
    }
    member6909() {
        this.member6885();
        this.clearComponent();
    }
    decodeSpecific(packet, M) {
        this.graphic = packet.g4s();
        this.member6888 = packet.g2();
        const Q = packet.g1();
        this.member6889 = (Q & 1) !== 0;
        this.member6894 = (Q & 2) !== 0;
        const P = 255 - packet.g1();
        this.member6890 = packet.g1();
        this.member6891 = packet.g4();
        this.member6892 = packet.g1() === 1;
        this.member6893 = packet.g1() === 1;
        const N = packet.g4();
        if (M >= 3) {
            this.member6895 = packet.g1() === 1;
        }
        return {
            colour$1: N,
            alpha: P
        };
    }
    getGraphic$0() {
        return this.graphic;
    }
    setGraphicId(graphic) {
        this.graphic = graphic;
        this.member1280 = undefined;
    }
    member6911() {
        return this.member6888;
    }
    member6912(M) {
        this.member6888 = M;
    }
    member6913() {
        return this.member6889;
    }
    member6914(M) {
        this.member6889 = M;
    }
    member6915(M) {
        this.member6890 = M;
        this.member1280 = undefined;
    }
    member6916() {
        return this.member6890;
    }
    member6917() {
        return this.member6891;
    }
    member6918(M) {
        this.member6891 = M;
        this.member1280 = undefined;
    }
    member6919() {
        return this.member6892;
    }
    member6920(M) {
        this.member6892 = M;
    }
    member6921() {
        return this.member6893;
    }
    member6922(M) {
        this.member6893 = M;
    }
    member6923(M) {
        this.member6894 = M;
        this.member1280 = undefined;
    }
    member6924() {
        return this.member6895;
    }
    member6925(M) {
        this.member6895 = M;
    }
    getObjId() {
        return this.member6896;
    }
    member6926(M) {
        this.member6896 = M;
    }
    member6927() {
        return this.member6897;
    }
    member6928(M) {
        this.member6897 = M;
    }
    member6929(M) {
        this.member6898 = M;
    }
    member6930() {
        return this.member6898;
    }
    member6931() {
        return this.member6899;
    }
    member6932(M) {
        this.member6899 = M;
    }
    member6933() {
        return this.member6900;
    }
    member3199(M) {
        this.member6934 = M;
    }
    member6935(M) {
        this.member6936 = M;
    }
    member6937(M) {
        this.member6938 = M;
    }
    member6939() {
        return this.member6936;
    }
    member6940() {
        return this.member6938;
    }
    member6941(M) {
        this.member6903 = M;
    }
    member6942() {
        return this.member6903;
    }
    member6943(M) {
        this.member6904 = M;
    }
    member6944() {
        return this.member6904;
    }
    member6945(M) {
        this.member6905 = M;
    }
    member6946() {
        return this.member6905;
    }
    member6947() {
        return this.member6906;
    }
    member6948(M) {
        this.member6906 = M;
    }
    member6949() {
        return this.member6907;
    }
    member6950(M) {
        this.member6907 = M;
    }
    member6951(_arg0?: unknown, _arg1?: unknown) {
        if (this.graphic === -1) {
            return undefined;
        }
        if (this.member1280 === undefined) {
            this.member6908();
            this.member1280 =
                this.graphic + ((this.member6894 ? 1 : 0) << 16) + (this.member6890 << 17) + this.member6891 * Math.pow(2, 19);
        }
        if (this.member6952 === undefined) {
            this.member6952 = RGBAImage.member1491(this.member1280);
        }
        if (this.member6952.isLoaded()) {
            return this.member6952;
        } else {
            return null;
        }
    }
    member6953() {
        if (this.member6952 === undefined) {
            this.member6951();
            if (this.member6952 === undefined) {
                return null;
            }
        }
        if (!this.member6952.isLoaded()) {
            return null;
        }
        const M = this.member6952.member1539();
        const N = M.member1285(this.member6952.member1494());
        return N.member1292;
    }
    member6954() {
        if (this.member6952 === undefined) {
            this.member6951();
            if (this.member6952 === undefined) {
                return null;
            }
        }
        if (!this.member6952.isLoaded()) {
            return null;
        }
        const M = this.member6952.member1539();
        const N = M.member1285(this.member6952.member1494());
        return N.member1293;
    }
    member6908() {
        if (this.member6952 !== undefined) {
            this.member6952.destroy();
            this.member6952 = undefined;
        }
    }
    destroy() {
        this.member6908();
        if (this.member6907 !== undefined && this.member6907 !== null) {
            this.member6907.texture.destroy();
        }
        this.member6907 = undefined;
    }
    member6963(rt7Core, js5ResourceProvider, N, P, ad, T, Y, W) {
        const X = this.getComponentList().member6964();
        if (!this.member6931()) {
            P = undefined;
        }
        if (b !== undefined && P !== null && P !== undefined && P !== b) {
            X.reset();
        }
        if (a !== undefined && Y !== null && Y !== undefined && Y !== a) {
            X.reset();
        }
        if (h !== undefined && ad !== null && ad !== undefined && ad !== h) {
            X.reset();
        }
        const af = this.member6916();
        const O = 255 | (this.member6917() << 8);
        const Q = this.member6930();
        const aj = m(this.getObjId(), this.member6927(), P !== undefined, af, O, Q);
        if (aj !== 0) {
            var R: any = X.find(aj);
            if (R !== null) {
                return R;
            }
        }
        const ag = this.member6927();
        let configType = N.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, this.getObjId());
        if (configType === null) {
            return null;
        }
        configType = configType.getCountObj(ag);
        if (configType === null) {
            return null;
        }
        const U = configType.member6958(rt7Core, P);
        let S = U !== null && U.member2130();
        let ab = -1;
        let Z = true;
        if (configType.getCertTemplate() !== -1) {
            ab = configType.getCertLink();
            Z = false;
        } else if (configType.getShardTemplate() !== -1) {
            ab = configType.getShardLink();
            Z = false;
        } else if (configType.getLentTemplate() !== -1) {
            ab = configType.getLentLink();
        } else if (configType.getBoughtTemplate() !== -1) {
            ab = configType.getBoughtLink();
        }
        let ah = undefined;
        if (ab !== -1) {
            ah = N.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, ab);
            if (ah === null) {
                return null;
            }
            ah = ah.getCountObj(ag);
            if (ah === null) {
                return null;
            }
            const M = ah.member6958(rt7Core, P);
            S = M !== null && M.member2130() && S;
        }
        S = S && Y !== null;
        if (!S) {
            return null;
        }
        if (q === undefined) {
            q = EffectState({
                rt7Core: rt7Core,
                js5ResourceProvider: js5ResourceProvider
            });
            q.member1009([0.6, 0.6, 0.6], 0);
            q.member1010([0.5, 0.5, 0.5], 0);
            q.member1012([-50, 10, -50], 0);
            q.member1008([0, 0, 0, 0], 0);
        }
        rt7Core.member3611.member1630();
        rt7Core.disableDepth();
        n(rt7Core, q);
        let ai = true;
        if (ah !== undefined && Z) {
            ai = v(rt7Core, ah, ag, af, O, false, ObjCountMode.member6882, P, ad, T, Y, W);
        }
        if (ai) {
            ai = v(rt7Core, configType, ag, af, O, false, Q, P, ad, T, Y, W);
        }
        if (ai && ah !== undefined && !Z) {
            ai = v(rt7Core, ah, 10, 1, 0, true, ObjCountMode.member6882, P, ad, T, Y, W);
        }
        rt7Core.enableDepth();
        const V = j(rt7Core);
        if (!ai) {
            return null;
        }
        var R: any = {
            texture: V.texture,
            member495: V.member495,
            member496: V.member496,
            member1295: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            }
        };
        X.put(R, 1, aj);
        return R;
    }
}
var n = function (gl, M) {
    let O = false;
    if (r === undefined) {
        r = gl.createTexture(D, g, true, false, false);
        r.incRefCount();
        O = true;
    }
    gl.pushViewportClipping();
    gl.bindOnscreenFramebuffer(r);
    EffectManager.member1267(M);
    gl.setViewport(0, 0, D, g);
    gl.setClipping(0, 0, D, g);
    if (!O) {
        r.resetColorRenderbufferTexture();
    }
    gl.gl.clear(gl.gl.DEPTH_BUFFER_BIT | gl.gl.COLOR_BUFFER_BIT);
};
const x = {
    texture: undefined,
    width: undefined,
    height: undefined,
    member495: undefined,
    member496: undefined
};
var j = function (M) {
    M.bindOnscreenFramebuffer(null);
    M.popViewportClipping();
    EffectManager.member1267(EffectManager.member1265());
    x.texture = r.getColorTexture();
    x.width = r.getWidth();
    x.height = r.getHeight();
    x.member495 = 1;
    x.member496 = 1;
    return x;
};
const createColourTag = function (M) {
    return '<col=' + M.toString(16) + '>';
};
const formatObjCount = function (M, N, O) {
    if (M < s) {
        return createColourTag(O.member6955()) + M + '</col>';
    }
    if (M < J) {
        return createColourTag(O.member6956()) + Math.floor(M / 1000) + LocalisedText.member6842[N.id] + '</col>';
    }
    return createColourTag(O.member6957()) + Math.floor(M / 1000000) + LocalisedText.member6840[N.id] + '</col>';
};
const I = function (P, M, O, N) {
    return P.member1630(N, viewTransforms, O, H, undefined, false, undefined, M);
};
const K = function (M, program, N, V, O, P, U, R) {
    M.bindOnscreenFramebuffer(N);
    let T, S;
    if (N !== null) {
        T = V === null ? N.getWidth() : V;
        S = O === null ? N.getHeight() : O;
    } else {
        T = M.viewportWidth;
        S = M.viewportHeight;
    }
    M.setViewport(0, 0, T, S);
    if (R) {
        M.gl.clear(M.gl.COLOR_BUFFER_BIT);
    }
    M.setBlendState(true);
    M.gl.bindBuffer(M.gl.ARRAY_BUFFER, U.member491);
    M.gl.bindBuffer(M.gl.ELEMENT_ARRAY_BUFFER, U.member492);
    M.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, P);
    M.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, M.gl.FLOAT, false, 16, 0);
    M.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, M.gl.FLOAT, false, 16, 8);
    M.gl.drawElements(M.gl.TRIANGLES, 6, M.gl.UNSIGNED_SHORT, 0);
};
const C = function (gl, V, O, U, R, S, Q, T) {
    const program = ShaderManager.getShader(ShaderType.member403.id, undefined);
    ShaderManager.bindShader(program, true);
    const N = gl.bindTexture(TextureUnits.member539, V.getTextureId(), gl.gl.TEXTURE_2D);
    gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), N);
    gl.gl.uniform2f(program.getUniformLocation(ShaderElement.member220.id), S, Q);
    program.setUniform(ShaderElement.member221, T);
    K(gl, program, O, U, R, o, A, false);
    gl.member587();
};
const i = function (gl, P, R, M, O, Q) {
    const program = ShaderManager.getShader(ShaderType.member404.id, undefined);
    ShaderManager.bindShader(program, true);
    const S = gl.bindTexture(TextureUnits.member539, P.getTextureId(), gl.gl.TEXTURE_2D);
    gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), S);
    gl.gl.uniform2f(program.getUniformLocation(ShaderElement.member223.id), 1 / M, 0);
    gl.gl.uniform2f(program.getUniformLocation(ShaderElement.member224.id), 0, 1 / O);
    gl.gl.uniform4f(program.getUniformLocation(ShaderElement.member225.id), Q[0], Q[1], Q[2], Q[3]);
    K(gl, program, R, M, O, o, A, false);
    gl.member587();
};
var v = function (gl, ab, ae, ad, O, M, R, Q, aa, U, W, V) {
    const Y = ab.member6958(gl, Q);
    if (Y === null || Y === undefined) {
        throw new Error('1199 ');
    }
    let description = ab.getDescription();
    if (M) {
        description = Math.floor(description * 1.5);
    } else if (ad === 2) {
        description = Math.floor(description * 1.04);
    }
    description = description << MapConstants.TILE_BITS_SCALE;
    const aabb = Y.getAABB();
    const X = ab.get2dAngle();
    const ac = ab.get2dOffset();
    const N = ac[1] << MapConstants.TILE_BITS_SCALE;
    c[0] = ac[0] << MapConstants.TILE_BITS_SCALE;
    c[1] = -(aabb.getMaxPoint()[1] / 2 + N);
    c[2] = N;
    mat4.rotateX(F, -AngleConversion.member4656(X[0]), u);
    mat4.translate(u, c);
    mat4.rotateY(u, AngleConversion.member4656(X[1]));
    mat4.rotateZ(u, AngleConversion.member4656(X[2]));
    u[14] += description;
    if (k === undefined) {
        k = gl.createTexture(D, g, true, false, false);
        k.incRefCount();
        gl.bindOnscreenFramebuffer(k);
        d = k.getColorTexture();
        d.incRefCount();
        k.resetColorRenderbufferTexture();
        colorTexture = k.getColorTexture();
        colorTexture.incRefCount();
        A = QuadBuffers.member490(gl, 0, 0, D, g);
        mat4.ortho(0, D, 0, g, 0.1, 5000, o);
    }
    t[3] = 1;
    if (O !== 0) {
        gl.bindOnscreenFramebuffer(k);
        k.setColorRenderbufferTexture(colorTexture);
        gl.gl.clear(gl.gl.DEPTH_BUFFER_BIT | gl.gl.COLOR_BUFFER_BIT);
        t[0] = t[1] = t[2] = ad === 2 ? 1 : -1;
        var af = I(Y, t, u, U);
        if (af) {
            gl.enableDepth();
            k.setColorRenderbufferTexture(d);
            gl.gl.clear(gl.gl.DEPTH_BUFFER_BIT | gl.gl.COLOR_BUFFER_BIT);
            t[0] = t[1] = t[2] = ad === 2 ? 1 : 0;
            i(gl, colorTexture, k, D, g, t);
            k.setColorRenderbufferTexture(colorTexture);
            gl.gl.clear(gl.gl.DEPTH_BUFFER_BIT | gl.gl.COLOR_BUFFER_BIT);
            t[0] = t[1] = t[2] = 1;
            t[3] = 0.5;
            C(gl, d, k, D, g, 1 / g, 0, t);
            C(gl, colorTexture, r, D, g, 0, 1 / g, t);
            t[3] = 1;
            gl.disableDepth();
        }
        gl.bindOnscreenFramebuffer(r);
        if (!af) {
            return false;
        }
    }
    if (ad >= 1) {
        gl.bindOnscreenFramebuffer(k);
        k.setColorRenderbufferTexture(colorTexture);
        gl.gl.clear(gl.gl.DEPTH_BUFFER_BIT | gl.gl.COLOR_BUFFER_BIT);
        var af = I(Y, undefined, u, U);
        if (af) {
            gl.enableDepth();
            let P = r;
            if (ad >= 2) {
                P = k;
                k.setColorRenderbufferTexture(d);
                gl.gl.clear(gl.gl.DEPTH_BUFFER_BIT | gl.gl.COLOR_BUFFER_BIT);
            }
            t[0] = t[1] = t[2] = -1;
            i(gl, colorTexture, P, D, g, t);
            if (ad >= 2) {
                t[0] = t[1] = t[2] = 1;
                i(gl, d, r, D, g, t);
            }
            gl.disableDepth();
        }
        gl.bindOnscreenFramebuffer(r);
        if (!af) {
            return false;
        }
    } else if (!I(Y, undefined, u, U)) {
        return false;
    }
    if (R === ObjCountMode.member6883 || (R === ObjCountMode.member6884 && (ab.getStackable() === 1 || ae !== 1) && ae !== -1)) {
        FontRenderer.member3572(formatObjCount(ae, aa, V), 0, 0, W, undefined, TextAlignment.member3565, 4294902015, 511);
        gl.enableDepth();
        gl.member3611.member1630();
        gl.disableDepth();
    }
    return true;
};
const B = [undefined];
var m = function (U, R, P, N, O, T) {
    let V = U;
    let Q = 20;
    let M = 0;
    let S = 0;
    if (T === ObjCountMode.member6883 || (T === ObjCountMode.member6884 && R !== -1)) {
        if (R < s) {
            S = R;
            M = 1;
        } else if (R < J) {
            S = Math.floor(R / 1000);
            M = 2;
        } else {
            S = Math.floor(R / 1000000);
            M = 3;
        }
        V += Math.pow(2, Q) * S;
        Q += 17;
        V += Math.pow(2, Q) * M;
        Q += 2;
    } else {
        Q += 19;
    }
    V += Math.pow(2, Q) * N;
    Q += 2;
    V += Math.pow(2, Q++) * (O !== 0 ? 1 : 0);
    V += Math.pow(2, Q++) * (P ? 1 : 0);
    return V;
};
var b;
var a;
var h;
