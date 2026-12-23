// 858 bootstrap.bep (module 323)
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { GuiRenderer, GuiTexture } from './GUIBase';
import type { RT7Core } from '../RT7Core';
import type { SpriteAtlasReference } from '../materials/sprites/SpriteAtlasReference';
import type { SpriteSlot } from '../materials/sprites/SpriteAtlasManager';
import { mat4 } from '../../../glMatrix/mat4';
import { vec2 } from '../../../glMatrix/vec2';
import { mat2 } from '../../../glMatrix/mat2';
import { RGBAImage } from '../../../image/RGBAImage';
import { EffectList } from '../effects/EffectList';
import { EffectType } from '../effects/EffectType';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderType } from '../materials/shaders/ShaderType';
import { TextureUnits } from '../materials/textures/TextureUnits';
import { ShaderElement } from '../materials/shaders/ShaderElement';

let renderer: typeof RT7Core;
let suppressDrawing = false;
const bufferFull = 0;
const stateChanged = 2;
const canvasMode = 1;
let projectionMode = canvasMode;
const z = mat4.create();
let canvasWidth = -1,
    canvasHeight = -1;
const ah = new Float32Array(4);
const aq = mat4.identity();
const m: Record<number, number[]> = {};
const af = vec2.create();
const ab = vec2.create();
const ac = vec2.create();
const t = vec2.create();
const H = vec2.create();
const a = mat2.create();
let whiteSprite: SpriteAtlasReference | undefined;
let whiteSlot: SpriteSlot | undefined;
let whiteTexture: GuiTexture | undefined;
const R = 512;
const I = 2 * 2 + 2 * 2 + 4 * 1;
const ao = 2 * 2 + 4 * 1;
const ae = R * 4 * I;
const Z = R * 6;
let vertexBuffer: WebGLBuffer | -1 | null = -1;
let vertexData: ArrayBuffer | null = null;
let vertexShorts: Uint16Array | null = null;
let vertexBytes: Uint8Array | null = null;
let quadIndexBuffer: WebGLBuffer | -1 | null = -1;
let lineIndexBuffer: WebGLBuffer | -1 | null = -1;
let polygonIndexBuffer: WebGLBuffer | -1 | null = -1;
let indexData: ArrayBuffer | null = null;
let indices16: Uint16Array | null = null;
let o = 0;
let i = 0;
let d = 0;

const uvScale = Math.pow(2, 15) - 1;
const D = 0;
const at = 1;
const u = 2;
let A = at;
let ar = 1;
let currentTexture: GuiTexture | null = null;
let M = false;
let J = false;
export const GUIManager: GuiRenderer<typeof RT7Core> = {
    member3782: canvasMode,
    member3783: 2,
    member3784: uvScale,
    member3766() {
        suppressDrawing = !suppressDrawing;
    },

    init(config) {
        renderer = config.rt7Core;
        if (renderer.gl !== undefined) {
            vertexBuffer = renderer.gl.createBuffer();
            vertexData = new ArrayBuffer(ae);
            vertexShorts = new Uint16Array(vertexData);
            vertexBytes = new Uint8Array(vertexData);
            polygonIndexBuffer = renderer.gl.createBuffer();
            indexData = new ArrayBuffer(Z * 2);
            indices16 = new Uint16Array(indexData);
            const aE = new ArrayBuffer(R * 6 * 2);
            const aD = new Uint16Array(aE);
            quadIndexBuffer = renderer.gl.createBuffer();
            let aA = 0;
            for (let az = 0; az < R; az++) {
                aD[aA++] = az * 4;
                aD[aA++] = az * 4 + 1;
                aD[aA++] = az * 4 + 2;
                aD[aA++] = az * 4;
                aD[aA++] = az * 4 + 2;
                aD[aA++] = az * 4 + 3;
            }
            renderer.gl.bindBuffer(renderer.gl.ELEMENT_ARRAY_BUFFER, quadIndexBuffer);
            renderer.gl.bufferData(renderer.gl.ELEMENT_ARRAY_BUFFER, aE, renderer.gl.STATIC_DRAW);
            lineIndexBuffer = renderer.gl.createBuffer();
            aA = 0;
            for (let az = 0; az < R; az++) {
                aD[aA++] = az * 2 + 1;
                aD[aA++] = az * 2;
            }
            renderer.gl.bindBuffer(renderer.gl.ELEMENT_ARRAY_BUFFER, lineIndexBuffer);
            renderer.gl.bufferData(renderer.gl.ELEMENT_ARRAY_BUFFER, aE, renderer.gl.STATIC_DRAW);
        }
        const aC = new ArrayBuffer(4 * 4 * 4);
        const aF = new Uint32Array(aC);
        for (let az = 0; az < 16; az++) {
            aF[az] = 4294967295;
        }
        whiteSprite = RGBAImage.member1495(aC, 4, 4, 1);
        av();
    },

    member3767(x, y, width, height, colour, opaque) {
        if (!renderer.isClipped(x, y, x + width, y + height)) {
            return;
        }
        opaque = n(colour, opaque);
        av();
        r(
            x,
            y,
            x + width,
            y + height,
            colour,
            whiteSlot.member493,
            whiteSlot.member494,
            whiteSlot.member495,
            whiteSlot.member496,
            whiteTexture,
            opaque,
            false
        );
    },

    member3768(vertices, indices, colour, opaque) {
        opaque = n(colour, opaque);
        au(vertices, indices, colour, whiteSlot.member493, whiteSlot.member494, whiteTexture, opaque);
    },

    member3769(x, y, radius, segments, colour, opaque) {
        opaque = n(colour, opaque);
        segments = Math.floor(segments);
        if (m[segments] === undefined) {
            ad(segments);
        }
        ap(m[segments], x, y, radius, colour, whiteSlot.member493, whiteSlot.member494, whiteTexture, opaque);
    },

    member3770(vertices, indices, colour, texture, opaque) {
        opaque = n(colour, opaque);
        let aA = undefined;
        let aF = undefined;
        if (texture === undefined) {
            aA = whiteSlot.member493;
            aF = whiteSlot.member494;
            texture = whiteTexture;
        }
        au(vertices, indices, colour, aA, aF, texture, opaque);
    },

    member3594(x, y, width, height, colour, u0, v0, u1, v1, texture, opaque) {
        r(x, y, x + width, y + height, colour, u0, v0, u1, v1, texture, opaque, false);
    },

    member3771(x, y, width, height, thickness, colour, opaque) {
        width--;
        height--;
        GUIManager.member3767(x, y, width, thickness, colour, opaque);
        GUIManager.member3767(x, y + height, width + 1, thickness, colour, opaque);
        GUIManager.member3767(x, y, thickness, height, colour, opaque);
        GUIManager.member3767(x + width, y, thickness, height, colour, opaque);
    },

    member3772(x, y, width, height, colour, opaque) {
        GUIManager.member3767(x, y, height, width, colour, opaque);
    },

    member3595(x, y, width, height, colour, opaque) {
        GUIManager.member3767(x, y, width, height, colour, opaque);
    },

    member3598(left, bottom, right, top, colour, u0, v0, u1, v1, texture, opaque) {
        r(left, bottom, right, top, colour, u0, v0, u1, v1, texture, opaque, false);
    },

    member3774(left, bottom, right, top, colour, u0, v0, u1, v1, texture, opaque) {
        r(left, bottom, right, top, colour, u0, v0, u1, v1, texture, opaque, true);
    },

    member3775(left, bottom, right, top, colour, u0, v0, u1, v1, texture, opaque, angle, pivotX, pivotY) {
        if (angle === 0) {
            r(left, bottom, right, top, colour, u0, v0, u1, v1, texture, opaque, false);
            return;
        }
        if (pivotX === undefined) {
            af[0] = (left + right) / 2;
            af[1] = (bottom + top) / 2;
        } else {
            af[0] = pivotX;
            af[1] = pivotY;
        }
        ab[0] = left - af[0];
        ab[1] = bottom - af[1];
        ac[0] = right - af[0];
        ac[1] = bottom - af[1];
        H[0] = right - af[0];
        H[1] = top - af[1];
        t[0] = left - af[0];
        t[1] = top - af[1];
        const aD = Math.sin(angle);
        const aK = Math.cos(angle);
        a[0] = aK;
        a[1] = -aD;
        a[2] = aD;
        a[3] = aK;
        mat2.member3659(a, ab);
        vec2.add(ab, af);
        mat2.member3659(a, ac);
        vec2.add(ac, af);
        mat2.member3659(a, H);
        vec2.add(H, af);
        mat2.member3659(a, t);
        vec2.add(t, af);
        L(ab[0], ab[1], ac[0], ac[1], H[0], H[1], t[0], t[1], colour, u0, v0, u1, v1, texture, opaque, false);
    },

    member3612(left, bottom, right, top, colour, u0, v0, u1, v1, texture, opaque) {
        const az = texture.getWidth() * Math.abs(u1 - u0);
        const aR = texture.getHeight() * Math.abs(v1 - v0);
        const aI = right - left;
        const aA = top - bottom;
        const aF = Math.ceil(aI / az);
        const aD = Math.ceil(aA / aR);
        for (let aK = 0; aK < aF; aK++) {
            for (let aJ = 0; aJ < aD; aJ++) {
                r(
                    left + aK * az,
                    bottom + aJ * aR,
                    left + aK * az + az,
                    bottom + aJ * aR + aR,
                    colour,
                    u0,
                    v0,
                    u1,
                    v1,
                    texture,
                    opaque,
                    false
                );
            }
        }
    },

    member3613(left, bottom, right, top, colour, u0, v0, u1, v1, texture, opaque, angle, pivotX, pivotY) {
        let aA = texture.getWidth() * Math.abs(u1 - u0);
        let aY = texture.getHeight() * Math.abs(v1 - v0);
        if (pivotX === undefined) {
            af[0] = left + aA / 2;
            af[1] = bottom + aY / 2;
        } else {
            af[0] = pivotX;
            af[1] = pivotY;
        }
        ab[0] = left - af[0];
        ab[1] = bottom - af[1];
        ac[0] = left + aA - af[0];
        ac[1] = bottom - af[1];
        H[0] = left + aA - af[0];
        H[1] = bottom + aY - af[1];
        t[0] = left - af[0];
        t[1] = bottom + aY - af[1];
        const az = Math.sin(angle);
        const aB = Math.cos(angle);
        a[0] = aB;
        a[1] = -az;
        a[2] = az;
        a[3] = aB;
        mat2.member3659(a, af);
        mat2.member3659(a, ab);
        vec2.add(ab, af);
        mat2.member3659(a, ac);
        vec2.add(ac, af);
        mat2.member3659(a, H);
        vec2.add(H, af);
        mat2.member3659(a, t);
        vec2.add(t, af);
        af[0] = Math.min(ab[0], ac[0], t[0], H[0]) - left;
        af[1] = Math.min(ab[1], ac[1], t[1], H[1]) - bottom;
        vec2.subtract(ab, af);
        vec2.subtract(ac, af);
        vec2.subtract(H, af);
        vec2.subtract(t, af);
        const aN = right - left;
        const aE = top - bottom;
        const aD = aA;
        const aM = aY;
        aA = Math.abs(Math.cos(angle) * aD) + Math.abs(Math.sin(angle) * aM);
        aY = Math.abs(Math.cos(angle) * aM) + Math.abs(Math.sin(angle) * aD);
        const aI = Math.ceil(aN / aA);
        const aG = Math.ceil(aE / aY);
        for (let aP = 0; aP < aI; aP++) {
            for (let aO = 0; aO < aG; aO++) {
                L(
                    ab[0] + aP * aA,
                    ab[1] + aO * aY,
                    ac[0] + aP * aA,
                    ac[1] + aO * aY,
                    H[0] + aP * aA,
                    H[1] + aO * aY,
                    t[0] + aP * aA,
                    t[1] + aO * aY,
                    colour,
                    u0,
                    v0,
                    u1,
                    v1,
                    texture,
                    opaque,
                    false
                );
            }
        }
    },

    member3776(position, width, height, projection, view, colour, u0, v0, u1, v1, texture, opaque, offsetX, offsetY) {
        ah[0] = position[0];
        ah[1] = position[1];
        ah[2] = position[2];
        ah[3] = 1;
        mat4.multiply(projection, view, aq);
        mat4.multiplyVec4(aq, ah);
        ah[0] /= ah[3];
        ah[1] /= ah[3];
        ah[2] /= ah[3];
        ah[0] = ((ah[0] + 1) / 2) * canvasWidth;
        ah[1] = ((ah[1] + 1) / 2) * canvasHeight;
        let aL: number, aE: number, aN: number, aB: number;
        if (offsetX === undefined || offsetY === undefined) {
            aL = ah[0] - width / 2;
            aE = ah[1] - height / 2;
            aN = ah[0] + width / 2;
            aB = ah[1] + height / 2;
        } else {
            aL = ah[0] - offsetX;
            aE = ah[1] - offsetY;
            aN = ah[0] - offsetX + width;
            aB = ah[1] - offsetY + height;
        }
        r(aL, aE, aN, aB, colour, u0, v0, u1, v1, texture, opaque, false);
    },

    member3777(start, end, width, projection, view, colour, opaque) {
        mat4.multiply(projection, view, aq);
        ah[0] = start[0];
        ah[1] = start[1];
        ah[2] = start[2];
        ah[3] = 1;
        mat4.multiplyVec4(aq, ah);
        ah[0] /= ah[3];
        ah[1] /= ah[3];
        ah[2] /= ah[3];
        ah[0] = ((ah[0] + 1) / 2) * canvasWidth;
        ah[1] = ((ah[1] + 1) / 2) * canvasHeight;
        const aB = ah[0];
        const aG = ah[1];
        ah[0] = end[0];
        ah[1] = end[1];
        ah[2] = end[2];
        ah[3] = 1;
        mat4.multiplyVec4(aq, ah);
        ah[0] /= ah[3];
        ah[1] /= ah[3];
        ah[2] /= ah[3];
        ah[0] = ((ah[0] + 1) / 2) * canvasWidth;
        ah[1] = ((ah[1] + 1) / 2) * canvasHeight;
        const az = ah[0];
        const aF = ah[1];
        GUIManager.member3773(aB, aG, az, aF, width, colour, opaque);
    },

    member3773(x0, y0, x1, y1, width, colour, opaque) {
        renderer.getClipping(ah);
        if (ah[0] !== -1) {
            if (x0 > ah[2] && x1 > ah[2]) {
                return;
            }
            if (x0 < ah[0] && x1 < ah[0]) {
                return;
            }
            if (y0 > ah[3] && y1 > ah[3]) {
                return;
            }
            if (y0 < ah[1] && y1 < ah[1]) {
                return;
            }
        }
        if (d >= R || A !== u || ar !== width || opaque !== M) {
            GUIManager.member1630(d >= R ? bufferFull : stateChanged);
            A = u;
            ar = width;
            M = opaque;
        }
        let aL = (d * 2 * ao) / 4;
        const aG = (colour >> 24) & 255;
        const az = (colour >> 16) & 255;
        const aC = (colour >> 8) & 255;
        const aH = colour & 255;
        const aD = renderer.getCanvasHeight();
        y0 = aD - y0;
        y1 = aD - y1;
        vertexShorts[aL * 2] = x0;
        vertexShorts[aL * 2 + 1] = y0;
        aL++;
        vertexBytes[aL * 4] = aG;
        vertexBytes[aL * 4 + 1] = az;
        vertexBytes[aL * 4 + 2] = aC;
        vertexBytes[aL * 4 + 3] = aH;
        aL++;
        vertexShorts[aL * 2] = x1;
        vertexShorts[aL * 2 + 1] = y1;
        aL++;
        vertexBytes[aL * 4] = aG;
        vertexBytes[aL * 4 + 1] = az;
        vertexBytes[aL * 4 + 2] = aC;
        vertexBytes[aL * 4 + 3] = aH;
        aL++;
        d++;
    },

    member1630(_reason) {
        let az: EffectList;

        if (A === D) {
            if (i === 0) {
                return;
            }
        } else if (d === 0) {
            return;
        }
        if (projectionMode === GUIManager.member3782) {
            q();
        }
        renderer.setBlendState(!M);
        let shader: GLProgram;
        let aA: number;
        if (A === u) {
            az = e;
            shader = ShaderManager.getShader(ShaderType.LINE.id, az);
            renderer.gl.lineWidth(ar);
            aA = ao;
        } else {
            az = e;
            if (J && currentTexture !== null) {
                az = G;
            } else if (currentTexture !== null) {
                az = V;
            }
            shader = ShaderManager.getShader(ShaderType.member393.id, az);
            aA = I;
        }
        ShaderManager.bindShader(shader, true);
        renderer.gl.bindBuffer(renderer.gl.ARRAY_BUFFER, vertexBuffer);
        renderer.gl.bufferData(renderer.gl.ARRAY_BUFFER, vertexData, renderer.gl.DYNAMIC_DRAW);
        if (A !== u && currentTexture !== null) {
            const aC = renderer.bindTexture(TextureUnits.member393, currentTexture.getTextureId(), renderer.gl.TEXTURE_2D);
            renderer.gl.uniform1i(shader.getUniformLocation(ShaderElement.member159.id), aC);
        }
        renderer.gl.uniformMatrix4fv(shader.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, z);
        renderer.gl.vertexAttribPointer(shader.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, renderer.gl.SHORT, false, aA, 0);
        renderer.gl.vertexAttribPointer(
            shader.getAttributeLocation(ShaderElement.member265.id),
            4,
            renderer.gl.UNSIGNED_BYTE,
            false,
            aA,
            4
        );
        if (A !== u && currentTexture !== null) {
            renderer.gl.vertexAttribPointer(
                shader.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                2,
                renderer.gl.SHORT,
                false,
                aA,
                8
            );
        }
        if (!suppressDrawing) {
            if (A === at) {
                renderer.gl.bindBuffer(renderer.gl.ELEMENT_ARRAY_BUFFER, quadIndexBuffer);
                renderer.gl.drawElements(renderer.gl.TRIANGLES, d * 6, renderer.gl.UNSIGNED_SHORT, 0);
            } else if (A === D) {
                renderer.gl.bindBuffer(renderer.gl.ELEMENT_ARRAY_BUFFER, polygonIndexBuffer);
                renderer.gl.bufferData(renderer.gl.ELEMENT_ARRAY_BUFFER, indexData, renderer.gl.DYNAMIC_DRAW);
                renderer.gl.drawElements(renderer.gl.TRIANGLES, i, renderer.gl.UNSIGNED_SHORT, 0);
            } else if (A === u) {
                renderer.gl.bindBuffer(renderer.gl.ELEMENT_ARRAY_BUFFER, lineIndexBuffer);
                renderer.gl.drawElements(renderer.gl.LINES, d * 2, renderer.gl.UNSIGNED_SHORT, 0);
            }
        }
        renderer.incrementTotalBatchesCount();
        renderer.member587();
        o = 0;
        i = 0;
        d = 0;
    },

    member3778(mode, width, height) {
        projectionMode = mode;
        if (projectionMode === GUIManager.member3783) {
            canvasWidth = width;
            canvasHeight = height;
        } else {
            canvasWidth = renderer.getCanvasWidth();
            canvasHeight = renderer.getCanvasHeight();
        }
        mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, z);
    }
};

function v(az: number, aA: number) {
    if (o + az >= ae || i + aA >= Z) {
        return false;
    }
    return true;
}
function n(aA: number, az: boolean) {
    if (az !== M) {
        if ((aA & 255) === 255) {
            az = M;
        }
    }
    return az;
}
function av() {
    if (whiteSprite.member1541(true)) {
        const az = whiteSprite.member1539();
        whiteSlot = az.member1285(whiteSprite.member1494());
        whiteTexture = az.getTexture2D();
    }
}
function ad(aA: number) {
    const aD = (m[aA] = new Array<number>(0));
    aD.push(0);
    aD.push(0);
    const aB = (Math.PI * 2) / aA;
    let aC = 0;
    for (let az = 0; az < aA; az++, aC += aB) {
        aD.push(Math.cos(aC));
        aD.push(Math.sin(aC));
    }
}
function r(
    aP: number,
    aQ: number,
    aM: number,
    aJ: number,
    aO: number,
    aG: number,
    aF: number,
    aE: number,
    aC: number,
    aI: GuiTexture,
    aD: boolean,
    aL: boolean
) {
    if (!renderer.isClipped(aP, aQ, aM, aJ)) {
        return;
    }
    if (d >= R || A !== at || aI !== currentTexture || aD !== M || aL !== J) {
        GUIManager.member1630(d >= R ? bufferFull : stateChanged);
        A = at;
        currentTexture = aI;
        M = aD;
        J = aL;
    }
    let aH = (d * 4 * I) / 4;
    const aR = (aO >> 24) & 255;
    const aS = (aO >> 16) & 255;
    const az = (aO >> 8) & 255;
    const aT = aO & 255;
    renderer.getClipping(ah);
    if (ah[0] !== -1) {
        const aN = aM - aP;
        const aK = aJ - aQ;
        const aB = aE - aG;
        const aA = aC - aF;
        if (aP < ah[0]) {
            aG += ((ah[0] - aP) / aN) * aB;
            aP = ah[0];
        }
        if (aQ < ah[1]) {
            aC -= ((ah[1] - aQ) / aK) * aA;
            aQ = ah[1];
        }
        if (aM > ah[2]) {
            aE -= ((aM - ah[2]) / aN) * aB;
            aM = ah[2];
        }
        if (aJ > ah[3]) {
            aF += ((aJ - ah[3]) / aK) * aA;
            aJ = ah[3];
        }
    }
    const aU = renderer.getCanvasHeight();
    aQ = aU - aQ;
    aJ = aU - aJ;
    ((aG *= uvScale), (aE *= uvScale), (aF *= uvScale), (aC *= uvScale));
    vertexShorts[aH * 2] = aP;
    vertexShorts[aH * 2 + 1] = aJ;
    aH++;
    vertexBytes[aH * 4] = aR;
    vertexBytes[aH * 4 + 1] = aS;
    vertexBytes[aH * 4 + 2] = az;
    vertexBytes[aH * 4 + 3] = aT;
    aH++;
    vertexShorts[aH * 2] = aG;
    vertexShorts[aH * 2 + 1] = aF;
    aH++;
    vertexShorts[aH * 2] = aM;
    vertexShorts[aH * 2 + 1] = aJ;
    aH++;
    vertexBytes[aH * 4] = aR;
    vertexBytes[aH * 4 + 1] = aS;
    vertexBytes[aH * 4 + 2] = az;
    vertexBytes[aH * 4 + 3] = aT;
    aH++;
    vertexShorts[aH * 2] = aE;
    vertexShorts[aH * 2 + 1] = aF;
    aH++;
    vertexShorts[aH * 2] = aM;
    vertexShorts[aH * 2 + 1] = aQ;
    aH++;
    vertexBytes[aH * 4] = aR;
    vertexBytes[aH * 4 + 1] = aS;
    vertexBytes[aH * 4 + 2] = az;
    vertexBytes[aH * 4 + 3] = aT;
    aH++;
    vertexShorts[aH * 2] = aE;
    vertexShorts[aH * 2 + 1] = aC;
    aH++;
    vertexShorts[aH * 2] = aP;
    vertexShorts[aH * 2 + 1] = aQ;
    aH++;
    vertexBytes[aH * 4] = aR;
    vertexBytes[aH * 4 + 1] = aS;
    vertexBytes[aH * 4 + 2] = az;
    vertexBytes[aH * 4 + 3] = aT;
    aH++;
    vertexShorts[aH * 2] = aG;
    vertexShorts[aH * 2 + 1] = aC;
    aH++;
    d++;
}
function L(
    aA: number,
    aM: number,
    aL: number,
    aJ: number,
    aP: number,
    aI: number,
    aK: number,
    aH: number,
    aO: number,
    aF: number,
    aE: number,
    aD: number,
    aB: number,
    aN: GuiTexture,
    aC: boolean,
    _arg15?: boolean
) {
    renderer.getClipping(ah);
    if (ah[0] !== -1) {
        if (aA > ah[2] && aL > ah[2] && aK > ah[2] && aP > ah[2]) {
            return;
        }
        if (aA < ah[0] && aL < ah[0] && aK < ah[0] && aP < ah[0]) {
            return;
        }
        if (aM > ah[3] && aJ > ah[3] && aH > ah[3] && aI > ah[3]) {
            return;
        }
        if (aM < ah[1] && aJ < ah[1] && aH < ah[1] && aI < ah[1]) {
            return;
        }
    }
    if (d >= R || A !== at || aN !== currentTexture || aC !== M) {
        GUIManager.member1630(d >= R ? bufferFull : stateChanged);
        A = at;
        currentTexture = aN;
        M = aC;
    }
    let aG = (d * 4 * I) / 4;
    const aR = (aO >> 24) & 255;
    const aQ = (aO >> 16) & 255;
    const az = (aO >> 8) & 255;
    const aS = aO & 255;
    ((aF *= uvScale), (aD *= uvScale), (aE *= uvScale), (aB *= uvScale));
    const aT = renderer.getCanvasHeight();
    aM = aT - aM;
    aJ = aT - aJ;
    aI = aT - aI;
    aH = aT - aH;
    vertexShorts[aG * 2] = aP;
    vertexShorts[aG * 2 + 1] = aI;
    aG++;
    vertexBytes[aG * 4] = aR;
    vertexBytes[aG * 4 + 1] = aQ;
    vertexBytes[aG * 4 + 2] = az;
    vertexBytes[aG * 4 + 3] = aS;
    aG++;
    vertexShorts[aG * 2] = aD;
    vertexShorts[aG * 2 + 1] = aE;
    aG++;
    vertexShorts[aG * 2] = aL;
    vertexShorts[aG * 2 + 1] = aJ;
    aG++;
    vertexBytes[aG * 4] = aR;
    vertexBytes[aG * 4 + 1] = aQ;
    vertexBytes[aG * 4 + 2] = az;
    vertexBytes[aG * 4 + 3] = aS;
    aG++;
    vertexShorts[aG * 2] = aD;
    vertexShorts[aG * 2 + 1] = aB;
    aG++;
    vertexShorts[aG * 2] = aA;
    vertexShorts[aG * 2 + 1] = aM;
    aG++;
    vertexBytes[aG * 4] = aR;
    vertexBytes[aG * 4 + 1] = aQ;
    vertexBytes[aG * 4 + 2] = az;
    vertexBytes[aG * 4 + 3] = aS;
    aG++;
    vertexShorts[aG * 2] = aF;
    vertexShorts[aG * 2 + 1] = aB;
    aG++;
    vertexShorts[aG * 2] = aK;
    vertexShorts[aG * 2 + 1] = aH;
    aG++;
    vertexBytes[aG * 4] = aR;
    vertexBytes[aG * 4 + 1] = aQ;
    vertexBytes[aG * 4 + 2] = az;
    vertexBytes[aG * 4 + 3] = aS;
    aG++;
    vertexShorts[aG * 2] = aF;
    vertexShorts[aG * 2 + 1] = aE;
    aG++;
    d++;
}
function au(aN: ArrayLike<number>, az: ArrayLike<number>, aI: number, aB: number, aA: number, aK: GuiTexture, aE: boolean) {
    const aD = 2 + (aB !== undefined ? 0 : 2) + (aI !== undefined ? 0 : 1);
    const aQ = aN.length / aD;
    const aP = aQ * I;
    const aL = v(aP, az.length);
    if (!aL || A !== D || aK !== currentTexture || aE !== M) {
        GUIManager.member1630(aL ? stateChanged : bufferFull);
        A = D;
        currentTexture = aK;
        M = aE;
    }
    let aH: number, aC: number, aU: number, aV: number;
    if (aI !== undefined) {
        aH = (aI >> 24) & 255;
        aC = (aI >> 16) & 255;
        aU = (aI >> 8) & 255;
        aV = aI & 255;
    }
    const aF = o / I;
    let aG = o / 4;
    const aX = renderer.getCanvasHeight();
    const aT = 0;
    const aO = 1;
    let aJ: number, aS: number, aR: number;
    if (aB === undefined && aI === undefined) {
        ((aS = 2), (aR = 3), (aJ = 4));
    } else if (aB === undefined) {
        ((aS = 2), (aR = 3), (aJ = -1));
    } else if (aI === undefined) {
        ((aS = -1), (aR = -1), (aJ = 2));
    } else {
        ((aS = -1), (aR = -1), (aJ = -1));
    }
    if (aB !== undefined) {
        aB *= uvScale;
        aA *= uvScale;
    }
    for (let aW = 0; aW < aN.length; aW += aD) {
        vertexShorts[aG * 2] = aN[aW + aT];
        vertexShorts[aG * 2 + 1] = aX - aN[aW + aO];
        aG++;
        if (aJ < 0) {
            vertexBytes[aG * 4] = aH;
            vertexBytes[aG * 4 + 1] = aC;
            vertexBytes[aG * 4 + 2] = aU;
            vertexBytes[aG * 4 + 3] = aV;
        } else {
            const aM = aN[aW + aJ];
            vertexBytes[aG * 4] = (aM >> 24) & 255;
            vertexBytes[aG * 4 + 1] = (aM >> 16) & 255;
            vertexBytes[aG * 4 + 2] = (aM >> 8) & 255;
            vertexBytes[aG * 4 + 3] = aM & 255;
        }
        aG++;
        if (aS < 0) {
            vertexShorts[aG * 2] = aB;
            vertexShorts[aG * 2 + 1] = aA;
        } else {
            vertexShorts[aG * 2] = aN[aW + aS] * uvScale;
            vertexShorts[aG * 2 + 1] = aN[aW + aR] * uvScale;
        }
        aG++;
    }
    for (let aW = 0; aW < az.length; aW++) {
        indices16[i++] = aF + az[aW];
    }
    o += aP;
}
function ap(aP: ArrayLike<number>, aF: number, aK: number, aQ: number, aJ: number, aA: number, az: number, aM: GuiTexture, aD: boolean) {
    renderer.getClipping(ah);
    if (ah[0] !== -1) {
        if (aF - aQ > ah[2] || aF + aQ < ah[0] || aK - aQ > ah[3] || aK + aQ < ah[1]) {
            return;
        }
    }
    const aC = 2 + (aA !== undefined ? 0 : 2) + (aJ !== undefined ? 0 : 1);
    const aT = aP.length / aC;
    const aS = aT * I;
    const aE = (aT - 1) * 3;
    const aN = v(aS, aE);
    if (!aN || A !== D || aM !== currentTexture || aD !== M) {
        GUIManager.member1630(aN ? stateChanged : bufferFull);
        A = D;
        currentTexture = aM;
        M = aD;
    }
    let aI: number, aB: number, aX: number, aY: number;
    if (aJ !== undefined) {
        aI = (aJ >> 24) & 255;
        aB = (aJ >> 16) & 255;
        aX = (aJ >> 8) & 255;
        aY = aJ & 255;
    }
    const aH = o / I;
    let aG = o / 4;
    const a0 = renderer.getCanvasHeight();
    const aW = 0;
    const aR = 1;
    let aL: number, aV: number, aU: number;
    if (aA === undefined && aJ === undefined) {
        ((aV = 2), (aU = 3), (aL = 4));
    } else if (aA === undefined) {
        ((aV = 2), (aU = 3), (aL = -1));
    } else if (aJ === undefined) {
        ((aV = -1), (aU = -1), (aL = 2));
    } else {
        ((aV = -1), (aU = -1), (aL = -1));
    }
    if (aA !== undefined) {
        aA *= uvScale;
        az *= uvScale;
    }
    aK = a0 - aK;
    for (let aZ = 0; aZ < aP.length; aZ += aC) {
        vertexShorts[aG * 2] = aQ * aP[aZ + aW] + aF;
        vertexShorts[aG * 2 + 1] = aQ * aP[aZ + aR] + aK;
        aG++;
        if (aL < 0) {
            vertexBytes[aG * 4] = aI;
            vertexBytes[aG * 4 + 1] = aB;
            vertexBytes[aG * 4 + 2] = aX;
            vertexBytes[aG * 4 + 3] = aY;
        } else {
            const aO = aP[aZ + aL];
            vertexBytes[aG * 4] = (aO >> 24) & 255;
            vertexBytes[aG * 4 + 1] = (aO >> 16) & 255;
            vertexBytes[aG * 4 + 2] = (aO >> 8) & 255;
            vertexBytes[aG * 4 + 3] = aO & 255;
        }
        aG++;
        if (aV < 0) {
            vertexShorts[aG * 2] = aA;
            vertexShorts[aG * 2 + 1] = az;
        } else {
            vertexShorts[aG * 2] = aP[aZ + aV] * uvScale;
            vertexShorts[aG * 2 + 1] = aP[aZ + aU] * uvScale;
        }
        aG++;
    }
    for (let aZ = 1; aZ < aT; aZ++) {
        if (aZ === aT - 1) {
            indices16[i++] = aH;
            indices16[i++] = aH + aZ;
            indices16[i++] = aH + 1;
        } else {
            indices16[i++] = aH;
            indices16[i++] = aH + aZ;
            indices16[i++] = aH + aZ + 1;
        }
    }
    o += aS;
}
const e = new EffectList([EffectType.member109]);
const V = new EffectList([EffectType.member109, EffectType.TEXTURE_ATLAS]);
const G = new EffectList([EffectType.member109, EffectType.TEXTURE_ATLAS, EffectType.SHADOW_MAP]);

function q() {
    if (canvasWidth !== renderer.getCanvasWidth() || canvasHeight !== renderer.getCanvasHeight()) {
        canvasWidth = renderer.getCanvasWidth();
        canvasHeight = renderer.getCanvasHeight();
        mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, z);
    }
}
