// 858 bootstrap.zl (module 430)
import type { SpriteAtlasReference } from '../../../../../graphics/runetek7/materials/sprites/SpriteAtlasReference';
import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';
import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { PlayerModel } from '../../../player/PlayerModel';
import type { GraphicsDefaults } from '../../defaults/GraphicsDefaults';
import type { Language } from '../../../../../constants/Language';
import type { BitmapFont } from '../../../../../graphics/runetek7/fonts/BitmapFont';
import type { ObjType } from '../../objtype/ObjType';
import type { Framebuffer } from '../../../../../hal/render/rendertargets/Framebuffer';
import type { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import type { GLProgram } from '../../../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../../../hal/render/textures/Texture2D';
import type { Packet } from '../../../../../bytepacking/Packet';
import { mat4 } from '../../../../../glMatrix/mat4';
import { ViewTransforms } from '../../../../../graphics/view/ViewTransforms';
import { vec3 } from '../../../../../glMatrix/vec3';
import { mat3 } from '../../../../../glMatrix/mat3';
import { ViewCamera } from '../../../../../graphics/view/ViewCamera';
import { Component, type ComponentArgs } from '../Component';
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

interface QuadBufferPair {
    member491: WebGLBuffer;
    member492: WebGLBuffer;
}

export interface ComponentTexture {
    texture: Texture2D;
    member495: number;
    member496: number;
    member1295: { left: number; top: number; right: number; bottom: number };
}

const D = 36;
const g = 32;
const s = 100000;
const J = 10000000;
let q: EffectState | undefined;
const u = mat4.create();
const F = mat4.identity();
const viewTransforms = new ViewTransforms(
    mat4.member356(16, 16, 512, 512, 50, 2147483647, D, g),
    mat4.create(),
    vec3.create(),
    vec3.create()
);
const H = mat3.identity();
let G: ViewCamera | undefined = new ViewCamera();
G.getViewMatrix(viewTransforms.viewMatrix);
G.getViewDirection(viewTransforms.member3435);
G = undefined;
const c = vec3.create();
const t = new Float32Array(4);
let k: Framebuffer | undefined;
let colorTexture: Texture2D | undefined;
let d: Texture2D | undefined;
let A: QuadBufferPair | undefined;
const o = mat4.create();
let r: Framebuffer | undefined;

export class Sprite extends Component {
    graphic: number;
    angle2d: number;
    tiling: boolean;
    outline: number;
    graphicShadow: number;
    verticalFlip: boolean;
    horizontalFlip: boolean;
    alphaEnabled: boolean;
    clickMask: boolean;
    objId: number;
    objCount: number;
    objCountMode: number;
    wearColours: boolean;
    member6900: number;
    member6901: number;
    member6902: number;
    member6903: number;
    member6904: number;
    member6905: number;
    member6906: number;
    member6907: ComponentTexture | null | undefined;
    member1280: number | undefined;
    member6934: unknown;
    member6936: unknown;
    member6938: unknown;
    atlasReference: SpriteAtlasReference | undefined;

    constructor(...args: ComponentArgs) {
        super();
        this.resetDefaults();
        this.initComponent(...args);
    }

    resetDefaults() {
        this.graphic = -1;
        this.angle2d = 0;
        this.tiling = false;
        this.outline = 0;
        this.graphicShadow = 0;
        this.verticalFlip = false;
        this.horizontalFlip = false;
        this.alphaEnabled = false;
        this.clickMask = false;
        this.objId = -1;
        this.objCount = 0;
        this.objCountMode = ObjCountMode.STACKABLE;
        this.wearColours = false;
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

    resetForReuse() {
        this.resetDefaults();
        this.clearComponent();
    }

    decodeSpecific(packet: Packet, M: number) {
        this.graphic = packet.g4s();
        this.angle2d = packet.g2();
        const Q = packet.g1();
        this.tiling = (Q & 1) !== 0;
        this.alphaEnabled = (Q & 2) !== 0;
        const P = 255 - packet.g1();
        this.outline = packet.g1();
        this.graphicShadow = packet.g4();
        this.verticalFlip = packet.g1() === 1;
        this.horizontalFlip = packet.g1() === 1;
        const N = packet.g4();
        if (M >= 3) {
            this.clickMask = packet.g1() === 1;
        }
        return {
            colour$1: N,
            alpha: P
        };
    }

    getGraphic$0() {
        return this.graphic;
    }

    setGraphicId(graphic: number) {
        this.graphic = graphic;
        this.member1280 = undefined;
    }

    getAngle2d() {
        return this.angle2d;
    }

    setAngle2d(M: number) {
        this.angle2d = M;
    }

    isTiled() {
        return this.tiling;
    }

    setTiling(M: boolean) {
        this.tiling = M;
    }

    setOutline(M: number) {
        this.outline = M;
        this.member1280 = undefined;
    }

    getOutline() {
        return this.outline;
    }

    getGraphicShadow() {
        return this.graphicShadow;
    }

    setGraphicShadow(M: number) {
        this.graphicShadow = M;
        this.member1280 = undefined;
    }

    isVerticallyFlipped() {
        return this.verticalFlip;
    }

    setVerticalFlip(M: boolean) {
        this.verticalFlip = M;
    }

    isHorizontallyFlipped() {
        return this.horizontalFlip;
    }

    setHorizontalFlip(M: boolean) {
        this.horizontalFlip = M;
    }

    setAlphaEnabled(M: boolean) {
        this.alphaEnabled = M;
        this.member1280 = undefined;
    }

    hasClickMask() {
        return this.clickMask;
    }

    setClickMask(M: boolean) {
        this.clickMask = M;
    }

    getObjId() {
        return this.objId;
    }

    setObjId(M: number) {
        this.objId = M;
    }

    getObjCount() {
        return this.objCount;
    }

    setObjCount(M: number) {
        this.objCount = M;
    }

    setObjCountMode(M: number) {
        this.objCountMode = M;
    }

    getObjCountMode() {
        return this.objCountMode;
    }

    usesWearColours() {
        return this.wearColours;
    }

    setWearColours(M: boolean) {
        this.wearColours = M;
    }

    member6933() {
        return this.member6900;
    }

    member3199(M: unknown) {
        this.member6934 = M;
    }

    member6935(M: unknown) {
        this.member6936 = M;
    }

    member6937(M: unknown) {
        this.member6938 = M;
    }

    member6939() {
        return this.member6936;
    }

    member6940() {
        return this.member6938;
    }

    member6941(M: number) {
        this.member6903 = M;
    }

    member6942() {
        return this.member6903;
    }

    member6943(M: number) {
        this.member6904 = M;
    }

    member6944() {
        return this.member6904;
    }

    member6945(M: number) {
        this.member6905 = M;
    }

    member6946() {
        return this.member6905;
    }

    member6947() {
        return this.member6906;
    }

    member6948(M: number) {
        this.member6906 = M;
    }

    member6949() {
        return this.member6907;
    }

    member6950(M: ComponentTexture | null | undefined) {
        this.member6907 = M;
    }

    loadGraphic(_renderer?: typeof RT7Core, _resources?: typeof Js5ResourceProvider) {
        if (this.graphic === -1) {
            return undefined;
        }
        if (this.member1280 === undefined) {
            this.member6908();
            this.member1280 =
                this.graphic + ((this.alphaEnabled ? 1 : 0) << 16) + (this.outline << 17) + this.graphicShadow * Math.pow(2, 19);
        }
        if (this.atlasReference === undefined) {
            this.atlasReference = RGBAImage.member1491(this.member1280);
        }
        if (this.atlasReference.isLoaded()) {
            return this.atlasReference;
        } else {
            return null;
        }
    }

    getGraphicWidth() {
        if (this.atlasReference === undefined) {
            this.loadGraphic();
            if (this.atlasReference === undefined) {
                return null;
            }
        }
        if (!this.atlasReference.isLoaded()) {
            return null;
        }
        const M = this.atlasReference.member1539();
        const N = M.member1285(this.atlasReference.member1494());
        return N.member1292;
    }

    getGraphicHeight() {
        if (this.atlasReference === undefined) {
            this.loadGraphic();
            if (this.atlasReference === undefined) {
                return null;
            }
        }
        if (!this.atlasReference.isLoaded()) {
            return null;
        }
        const M = this.atlasReference.member1539();
        const N = M.member1285(this.atlasReference.member1494());
        return N.member1293;
    }

    member6908() {
        if (this.atlasReference !== undefined) {
            this.atlasReference.destroy();
            this.atlasReference = undefined;
        }
    }

    destroy() {
        this.member6908();
        if (this.member6907 !== undefined && this.member6907 !== null) {
            this.member6907.texture.destroy();
        }
        this.member6907 = undefined;
    }

    member6963(
        rt7Core: typeof RT7Core,
        js5ResourceProvider: typeof Js5ResourceProvider,
        N: typeof ConfigProvider,
        P: PlayerModel | null | undefined,
        ad: Language,
        T: number,
        Y: BitmapFont,
        W: GraphicsDefaults
    ) {
        const X = this.getComponentList().member6964();
        if (!this.usesWearColours()) {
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
        const af = this.getOutline();
        const O = 255 | (this.getGraphicShadow() << 8);
        const Q = this.getObjCountMode();
        const aj = m(this.getObjId(), this.getObjCount(), P !== undefined, af, O, Q);
        if (aj !== 0) {
            const cached = X.find(aj);
            if (cached !== null) {
                return cached;
            }
        }
        const ag = this.getObjCount();
        let configType = N.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, this.getObjId());
        if (configType === null) {
            return null;
        }
        configType = configType.getCountObj(ag);
        if (configType === null) {
            return null;
        }
        const U = configType.getModelRT7(rt7Core, P);
        let S = U !== null && U.member2130();
        let ab = -1;
        let Z = true;
        if (configType.certTemplate !== -1) {
            ab = configType.certLink;
            Z = false;
        } else if (configType.shardTemplate !== -1) {
            ab = configType.shardLink;
            Z = false;
        } else if (configType.lentTemplate !== -1) {
            ab = configType.lentLink;
        } else if (configType.boughtTemplate !== -1) {
            ab = configType.boughtLink;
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
            const M = ah.getModelRT7(rt7Core, P);
            S = M !== null && M.member2130() && S;
        }
        S = S && Y !== null;
        if (!S) {
            return null;
        }
        if (q === undefined) {
            q = new EffectState({
                rt7Core: rt7Core,
                js5ResourceProvider: js5ResourceProvider
            });
            q.member1009([0.6, 0.6, 0.6], 0);
            q.member1010([0.5, 0.5, 0.5], 0);
            q.member1012([-50, 10, -50], 0);
            q.member1008([0, 0, 0, 0], 0);
        }
        rt7Core.guiManager.member1630();
        rt7Core.disableDepth();
        n(rt7Core, q);
        let ai = true;
        if (ah !== undefined && Z) {
            ai = v(rt7Core, ah, ag, af, O, false, ObjCountMode.NEVER, P, ad, T, Y, W);
        }
        if (ai) {
            ai = v(rt7Core, configType, ag, af, O, false, Q, P, ad, T, Y, W);
        }
        if (ai && ah !== undefined && !Z) {
            ai = v(rt7Core, ah, 10, 1, 0, true, ObjCountMode.NEVER, P, ad, T, Y, W);
        }
        rt7Core.enableDepth();
        const V = j(rt7Core);
        if (!ai) {
            return null;
        }
        const R = {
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
function n(gl: typeof RT7Core, M: EffectState) {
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
}
const x: { texture?: Texture2D; width?: number; height?: number; member495?: number; member496?: number } = {
    texture: undefined,
    width: undefined,
    height: undefined,
    member495: undefined,
    member496: undefined
};

function j(M: typeof RT7Core) {
    M.bindOnscreenFramebuffer(null);
    M.popViewportClipping();
    EffectManager.member1267(EffectManager.member1265());
    x.texture = r.getColorTexture();
    x.width = r.getWidth();
    x.height = r.getHeight();
    x.member495 = 1;
    x.member496 = 1;
    return x;
}
function createColourTag(M: number) {
    return '<col=' + M.toString(16) + '>';
}
function formatObjCount(M: number, N: Language, O: GraphicsDefaults) {
    if (M < s) {
        return createColourTag(O.invHundredColour) + M + '</col>';
    }
    if (M < J) {
        return createColourTag(O.invThousandColour) + Math.floor(M / 1000) + LocalisedText._THOUSANDS_SUFFIX[N.id] + '</col>';
    }
    return createColourTag(O.invMillionColour) + Math.floor(M / 1000000) + LocalisedText._MILLIONS_SUFFIX[N.id] + '</col>';
}
function I(P: ModelRT7, M: Float32Array | undefined, O: Float32Array, N: number) {
    return P.member1630(N, viewTransforms, O, H, undefined, false, undefined, M);
}
function K(M: typeof RT7Core, program: GLProgram, N: Framebuffer, V: number, O: number, P: Float32Array, U: QuadBufferPair, R: boolean) {
    M.bindOnscreenFramebuffer(N);
    let T: number, S: number;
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
}
function C(gl: typeof RT7Core, V: Texture2D, O: Framebuffer, U: number, R: number, S: number, Q: number, T: Float32Array) {
    const program = ShaderManager.getShader(ShaderType.member403.id, undefined);
    ShaderManager.bindShader(program, true);
    const N = gl.bindTexture(TextureUnits.member539, V.getTextureId(), gl.gl.TEXTURE_2D);
    gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), N);
    gl.gl.uniform2f(program.getUniformLocation(ShaderElement.member220.id), S, Q);
    program.setUniform(ShaderElement.member221, T);
    K(gl, program, O, U, R, o, A, false);
    gl.member587();
}
function i(gl: typeof RT7Core, P: Texture2D, R: Framebuffer, M: number, O: number, Q: Float32Array) {
    const program = ShaderManager.getShader(ShaderType.member404.id, undefined);
    ShaderManager.bindShader(program, true);
    const S = gl.bindTexture(TextureUnits.member539, P.getTextureId(), gl.gl.TEXTURE_2D);
    gl.gl.uniform1i(program.getUniformLocation(ShaderElement.uColorTexture.id), S);
    gl.gl.uniform2f(program.getUniformLocation(ShaderElement.member223.id), 1 / M, 0);
    gl.gl.uniform2f(program.getUniformLocation(ShaderElement.member224.id), 0, 1 / O);
    gl.gl.uniform4f(program.getUniformLocation(ShaderElement.member225.id), Q[0], Q[1], Q[2], Q[3]);
    K(gl, program, R, M, O, o, A, false);
    gl.member587();
}
function v(
    gl: typeof RT7Core,
    ab: ObjType,
    ae: number,
    ad: number,
    O: number,
    M: boolean,
    R: number,
    Q: PlayerModel | null | undefined,
    aa: Language,
    U: number,
    W: BitmapFont,
    V: GraphicsDefaults
) {
    let af: number | boolean | undefined;

    const Y = ab.getModelRT7(gl, Q);
    if (Y === null || Y === undefined) {
        throw new Error('1199 ');
    }
    let zoom2d = ab.zoom2d;
    if (M) {
        zoom2d = Math.floor(zoom2d * 1.5);
    } else if (ad === 2) {
        zoom2d = Math.floor(zoom2d * 1.04);
    }
    zoom2d = zoom2d << MapConstants.TILE_BITS_SCALE;
    const aabb = Y.getAABB();
    const X = ab.angle2d;
    const ac = ab.offset2d;
    const N = ac[1] << MapConstants.TILE_BITS_SCALE;
    c[0] = ac[0] << MapConstants.TILE_BITS_SCALE;
    c[1] = -(aabb.getMaxPoint()[1] / 2 + N);
    c[2] = N;
    mat4.rotateX(F, -AngleConversion.member4656(X[0]), u);
    mat4.translate(u, c);
    mat4.rotateY(u, AngleConversion.member4656(X[1]));
    mat4.rotateZ(u, AngleConversion.member4656(X[2]));
    u[14] += zoom2d;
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
        af = I(Y, t, u, U);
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
        af = I(Y, undefined, u, U);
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
    if (R === ObjCountMode.ALWAYS || (R === ObjCountMode.STACKABLE && (ab.getStackable() === 1 || ae !== 1) && ae !== -1)) {
        FontRenderer.member3572(formatObjCount(ae, aa, V), 0, 0, W, undefined, TextAlignment.member3565, 4294902015, 511);
        gl.enableDepth();
        gl.guiManager.member1630();
        gl.disableDepth();
    }
    return true;
}

function m(U: number, R: number, P: boolean, N: number, O: number, T: number) {
    let V = U;
    let Q = 20;
    let M = 0;
    let S = 0;
    if (T === ObjCountMode.ALWAYS || (T === ObjCountMode.STACKABLE && R !== -1)) {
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
}
let b;
let a;
let h;
