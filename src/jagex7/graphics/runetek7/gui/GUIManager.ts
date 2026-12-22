// 858 bootstrap.bep (module 323)
import { GUIBase } from './GUIBase';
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
const Y = false;
export const GUIManager = GUIBase();
let renderer;
let g = false;
GUIManager.member3766 = function () {
    g = !g;
};
const B = 0;
const ay = 1;
const X = 2;
GUIManager.member3782 = 1;
GUIManager.member3783 = 2;
let C = GUIManager.member3782;
const z = mat4.create();
let canvasWidth = -1,
    canvasHeight = -1;
const ah = new Float32Array(4);
const aq = mat4.identity();
const m = {} as Record<string, any>;
const af = vec2.create();
const ab = vec2.create();
const ac = vec2.create();
const t = vec2.create();
const H = vec2.create();
const a = mat2.create();
let an = undefined;
let ag = undefined;
let aa = undefined;
const R = 512;
const I = 2 * 2 + 2 * 2 + 4 * 1;
const ao = 2 * 2 + 4 * 1;
const ae = R * 4 * I;
const Z = R * 6;
let al = -1;
let am = null;
let Q = null;
let U = null;
let W = -1;
let F = -1;
let E = -1;
let aw = null;
let P = null;
let o = 0;
let i = 0;
let d = 0;
const x = I * 4;
const b = 6;
const c = ao * 2;
const s = 2;
const k = Math.pow(2, 15) - 1;
GUIManager.member3784 = k;
const D = 0;
const at = 1;
const u = 2;
let A = at;
let ar = 1;
let ai = null;
let M = false;
let J = false;
GUIManager.init = function (aB) {
    renderer = aB.rt7Core;
    if (renderer.gl !== undefined) {
        al = renderer.gl.createBuffer();
        am = new ArrayBuffer(ae);
        Q = new Uint16Array(am);
        U = new Uint8Array(am);
        E = renderer.gl.createBuffer();
        aw = new ArrayBuffer(Z * 2);
        P = new Uint16Array(aw);
        const aE = new ArrayBuffer(R * 6 * 2);
        const aD = new Uint16Array(aE);
        W = renderer.gl.createBuffer();
        let aA = 0;
        for (var az = 0; az < R; az++) {
            aD[aA++] = az * 4;
            aD[aA++] = az * 4 + 1;
            aD[aA++] = az * 4 + 2;
            aD[aA++] = az * 4;
            aD[aA++] = az * 4 + 2;
            aD[aA++] = az * 4 + 3;
        }
        renderer.gl.bindBuffer(renderer.gl.ELEMENT_ARRAY_BUFFER, W);
        renderer.gl.bufferData(renderer.gl.ELEMENT_ARRAY_BUFFER, aE, renderer.gl.STATIC_DRAW);
        F = renderer.gl.createBuffer();
        aA = 0;
        for (var az = 0; az < R; az++) {
            aD[aA++] = az * 2 + 1;
            aD[aA++] = az * 2;
        }
        renderer.gl.bindBuffer(renderer.gl.ELEMENT_ARRAY_BUFFER, F);
        renderer.gl.bufferData(renderer.gl.ELEMENT_ARRAY_BUFFER, aE, renderer.gl.STATIC_DRAW);
    }
    const aC = new ArrayBuffer(4 * 4 * 4);
    const aF = new Uint32Array(aC);
    for (var az = 0; az < 16; az++) {
        aF[az] = 4294967295;
    }
    an = RGBAImage.member1495(aC, 4, 4, 1);
    av();
};
const T = GUIManager.init;
const v = function (az, aA) {
    if (o + az >= ae || i + aA >= Z) {
        return false;
    }
    return true;
};
const n = function (aA, az) {
    if (az !== M) {
        if ((aA & 255) === 255) {
            az = M;
        }
    }
    return az;
};
var av = function () {
    if (an.member1541(true)) {
        const az = an.member1539();
        ag = az.member1285(an.member1494());
        aa = az.member1277();
    }
};
const ad = function (aA) {
    const aD = (m[aA] = new Array(0));
    aD.push(0);
    aD.push(0);
    const aB = (Math.PI * 2) / aA;
    let aC = 0;
    for (let az = 0; az < aA; az++, aC += aB) {
        aD.push(Math.cos(aC));
        aD.push(Math.sin(aC));
    }
};
GUIManager.member3767 = function (aA, aE, aC, az, aD, aB) {
    if (!renderer.isClipped(aA, aE, aA + aC, aE + az)) {
        return;
    }
    aB = n(aD, aB);
    av();
    r(aA, aE, aA + aC, aE + az, aD, ag.member493, ag.member494, ag.member495, ag.member496, aa, aB, false);
};
const O = GUIManager.member3767;
GUIManager.member3768 = function (az, aC, aB, aA) {
    aA = n(aB, aA);
    au(az, aC, aB, ag.member493, ag.member494, aa, aA);
};
GUIManager.member3769 = function (aE, az, aD, aA, aC, aB) {
    aB = n(aC, aB);
    aA = Math.floor(aA);
    if (m[aA] === undefined) {
        ad(aA);
    }
    ap(m[aA], aE, az, aD, aC, ag.member493, ag.member494, aa, aB);
};
GUIManager.member3770 = function (az, aE, aD, aC, aB) {
    aB = n(aD, aB);
    let aA = undefined;
    let aF = undefined;
    if (aC === undefined) {
        aA = ag.member493;
        aF = ag.member494;
        aC = aa;
    }
    au(az, aE, aD, aA, aF, aC, aB);
};
GUIManager.member3594 = function (aE, aC, az, aI, aD, aJ, aH, aG, aB, aA, aF) {
    r(aE, aC, aE + az, aC + aI, aD, aJ, aH, aG, aB, aA, aF, false);
};
const N = GUIManager.member3594;
GUIManager.member3771 = function (aA, aF, aD, az, aB, aE, aC) {
    aD--;
    az--;
    O(aA, aF, aD, aB, aE, aC);
    O(aA, aF + az, aD + 1, aB, aE, aC);
    O(aA, aF, aB, az, aE, aC);
    O(aA + aD, aF, aB, az, aE, aC);
};
GUIManager.member3772 = function (az, aE, aC, aA, aD, aB) {
    O(az, aE, aA, aC, aD, aB);
};
GUIManager.member3595 = function (az, aE, aC, aA, aD, aB) {
    O(az, aE, aC, aA, aD, aB);
};
GUIManager.member3598 = function (aJ, aA, aH, az, aD, aI, aG, aF, aC, aB, aE) {
    r(aJ, aA, aH, az, aD, aI, aG, aF, aC, aB, aE, false);
};
const K = GUIManager.member3598;
GUIManager.member3774 = function (aJ, aA, aH, az, aD, aI, aG, aF, aC, aB, aE) {
    r(aJ, aA, aH, az, aD, aI, aG, aF, aC, aB, aE, true);
};
GUIManager.member3775 = function (aO, aA, aJ, az, aF, aM, aI, aH, aE, aC, aG, aB, aN, aL) {
    if (aB === 0) {
        r(aO, aA, aJ, az, aF, aM, aI, aH, aE, aC, aG, false);
        return;
    }
    if (aN === undefined) {
        af[0] = (aO + aJ) / 2;
        af[1] = (aA + az) / 2;
    } else {
        af[0] = aN;
        af[1] = aL;
    }
    ab[0] = aO - af[0];
    ab[1] = aA - af[1];
    ac[0] = aJ - af[0];
    ac[1] = aA - af[1];
    H[0] = aJ - af[0];
    H[1] = az - af[1];
    t[0] = aO - af[0];
    t[1] = az - af[1];
    const aD = Math.sin(aB);
    const aK = Math.cos(aB);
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
    L(ab[0], ab[1], ac[0], ac[1], H[0], H[1], t[0], t[1], aF, aM, aI, aH, aE, aC, aG, false);
};
const aj = GUIManager.member3775;
GUIManager.member3612 = function (aP, aQ, aN, aM, aO, aH, aG, aE, aB, aL, aC) {
    const az = aL.getWidth() * Math.abs(aE - aH);
    const aR = aL.getHeight() * Math.abs(aB - aG);
    const aI = aN - aP;
    const aA = aM - aQ;
    const aF = Math.ceil(aI / az);
    const aD = Math.ceil(aA / aR);
    for (let aK = 0; aK < aF; aK++) {
        for (let aJ = 0; aJ < aD; aJ++) {
            r(aP + aK * az, aQ + aJ * aR, aP + aK * az + az, aQ + aJ * aR + aR, aO, aH, aG, aE, aB, aL, aC, false);
        }
    }
};
GUIManager.member3613 = function (aW, aX, aU, aR, aV, aL, aK, aJ, aF, aQ, aH, aC, aT, aS) {
    let aA = aQ.getWidth() * Math.abs(aJ - aL);
    let aY = aQ.getHeight() * Math.abs(aF - aK);
    if (aT === undefined) {
        af[0] = aW + aA / 2;
        af[1] = aX + aY / 2;
    } else {
        af[0] = aT;
        af[1] = aS;
    }
    ab[0] = aW - af[0];
    ab[1] = aX - af[1];
    ac[0] = aW + aA - af[0];
    ac[1] = aX - af[1];
    H[0] = aW + aA - af[0];
    H[1] = aX + aY - af[1];
    t[0] = aW - af[0];
    t[1] = aX + aY - af[1];
    const az = Math.sin(aC);
    const aB = Math.cos(aC);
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
    af[0] = Math.min(ab[0], ac[0], t[0], H[0]) - aW;
    af[1] = Math.min(ab[1], ac[1], t[1], H[1]) - aX;
    vec2.subtract(ab, af);
    vec2.subtract(ac, af);
    vec2.subtract(H, af);
    vec2.subtract(t, af);
    const aN = aU - aW;
    const aE = aR - aX;
    const aD = aA;
    const aM = aY;
    aA = Math.abs(Math.cos(aC) * aD) + Math.abs(Math.sin(aC) * aM);
    aY = Math.abs(Math.cos(aC) * aM) + Math.abs(Math.sin(aC) * aD);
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
                aV,
                aL,
                aK,
                aJ,
                aF,
                aQ,
                aH,
                false
            );
        }
    }
};
GUIManager.member3776 = function (aQ, aJ, aH, aO, aM, aI, aF, aD, aC, az, aG, aA, aP, aK) {
    ah[0] = aQ[0];
    ah[1] = aQ[1];
    ah[2] = aQ[2];
    ah[3] = 1;
    mat4.multiply(aO, aM, aq);
    mat4.multiplyVec4(aq, ah);
    ah[0] /= ah[3];
    ah[1] /= ah[3];
    ah[2] /= ah[3];
    ah[0] = ((ah[0] + 1) / 2) * canvasWidth;
    ah[1] = ((ah[1] + 1) / 2) * canvasHeight;
    let aL, aE, aN, aB;
    if (aP === undefined || aK === undefined) {
        aL = ah[0] - aJ / 2;
        aE = ah[1] - aH / 2;
        aN = ah[0] + aJ / 2;
        aB = ah[1] + aH / 2;
    } else {
        aL = ah[0] - aP;
        aE = ah[1] - aK;
        aN = ah[0] - aP + aJ;
        aB = ah[1] - aK + aH;
    }
    r(aL, aE, aN, aB, aI, aF, aD, aC, az, aG, aA, false);
};
var r = function (aP, aQ, aM, aJ, aO, aG, aF, aE, aC, aI, aD, aL) {
    if (!renderer.isClipped(aP, aQ, aM, aJ)) {
        return;
    }
    if (d >= R || A !== at || aI !== ai || aD !== M || aL !== J) {
        y(d >= R ? B : X);
        A = at;
        ai = aI;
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
    ((aG *= k), (aE *= k), (aF *= k), (aC *= k));
    Q[aH * 2] = aP;
    Q[aH * 2 + 1] = aJ;
    aH++;
    U[aH * 4] = aR;
    U[aH * 4 + 1] = aS;
    U[aH * 4 + 2] = az;
    U[aH * 4 + 3] = aT;
    aH++;
    Q[aH * 2] = aG;
    Q[aH * 2 + 1] = aF;
    aH++;
    Q[aH * 2] = aM;
    Q[aH * 2 + 1] = aJ;
    aH++;
    U[aH * 4] = aR;
    U[aH * 4 + 1] = aS;
    U[aH * 4 + 2] = az;
    U[aH * 4 + 3] = aT;
    aH++;
    Q[aH * 2] = aE;
    Q[aH * 2 + 1] = aF;
    aH++;
    Q[aH * 2] = aM;
    Q[aH * 2 + 1] = aQ;
    aH++;
    U[aH * 4] = aR;
    U[aH * 4 + 1] = aS;
    U[aH * 4 + 2] = az;
    U[aH * 4 + 3] = aT;
    aH++;
    Q[aH * 2] = aE;
    Q[aH * 2 + 1] = aC;
    aH++;
    Q[aH * 2] = aP;
    Q[aH * 2 + 1] = aQ;
    aH++;
    U[aH * 4] = aR;
    U[aH * 4 + 1] = aS;
    U[aH * 4 + 2] = az;
    U[aH * 4 + 3] = aT;
    aH++;
    Q[aH * 2] = aG;
    Q[aH * 2 + 1] = aC;
    aH++;
    d++;
};
var L = function (aA, aM, aL, aJ, aP, aI, aK, aH, aO, aF, aE, aD, aB, aN, aC, _arg15?: unknown) {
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
    if (d >= R || A !== at || aN !== ai || aC !== M) {
        y(d >= R ? B : X);
        A = at;
        ai = aN;
        M = aC;
    }
    let aG = (d * 4 * I) / 4;
    const aR = (aO >> 24) & 255;
    const aQ = (aO >> 16) & 255;
    const az = (aO >> 8) & 255;
    const aS = aO & 255;
    ((aF *= k), (aD *= k), (aE *= k), (aB *= k));
    const aT = renderer.getCanvasHeight();
    aM = aT - aM;
    aJ = aT - aJ;
    aI = aT - aI;
    aH = aT - aH;
    Q[aG * 2] = aP;
    Q[aG * 2 + 1] = aI;
    aG++;
    U[aG * 4] = aR;
    U[aG * 4 + 1] = aQ;
    U[aG * 4 + 2] = az;
    U[aG * 4 + 3] = aS;
    aG++;
    Q[aG * 2] = aD;
    Q[aG * 2 + 1] = aE;
    aG++;
    Q[aG * 2] = aL;
    Q[aG * 2 + 1] = aJ;
    aG++;
    U[aG * 4] = aR;
    U[aG * 4 + 1] = aQ;
    U[aG * 4 + 2] = az;
    U[aG * 4 + 3] = aS;
    aG++;
    Q[aG * 2] = aD;
    Q[aG * 2 + 1] = aB;
    aG++;
    Q[aG * 2] = aA;
    Q[aG * 2 + 1] = aM;
    aG++;
    U[aG * 4] = aR;
    U[aG * 4 + 1] = aQ;
    U[aG * 4 + 2] = az;
    U[aG * 4 + 3] = aS;
    aG++;
    Q[aG * 2] = aF;
    Q[aG * 2 + 1] = aB;
    aG++;
    Q[aG * 2] = aK;
    Q[aG * 2 + 1] = aH;
    aG++;
    U[aG * 4] = aR;
    U[aG * 4 + 1] = aQ;
    U[aG * 4 + 2] = az;
    U[aG * 4 + 3] = aS;
    aG++;
    Q[aG * 2] = aF;
    Q[aG * 2 + 1] = aE;
    aG++;
    d++;
};
var au = function (aN, az, aI, aB, aA, aK, aE) {
    const aD = 2 + (aB !== undefined ? 0 : 2) + (aI !== undefined ? 0 : 1);
    const aQ = aN.length / aD;
    const aP = aQ * I;
    const aL = v(aP, az.length);
    if (!aL || A !== D || aK !== ai || aE !== M) {
        y(aL ? X : B);
        A = D;
        ai = aK;
        M = aE;
    }
    let aH, aC, aU, aV;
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
    let aJ, aS, aR;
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
        aB *= k;
        aA *= k;
    }
    for (var aW = 0; aW < aN.length; aW += aD) {
        Q[aG * 2] = aN[aW + aT];
        Q[aG * 2 + 1] = aX - aN[aW + aO];
        aG++;
        if (aJ < 0) {
            U[aG * 4] = aH;
            U[aG * 4 + 1] = aC;
            U[aG * 4 + 2] = aU;
            U[aG * 4 + 3] = aV;
        } else {
            const aM = aN[aW + aJ];
            U[aG * 4] = (aM >> 24) & 255;
            U[aG * 4 + 1] = (aM >> 16) & 255;
            U[aG * 4 + 2] = (aM >> 8) & 255;
            U[aG * 4 + 3] = aM & 255;
        }
        aG++;
        if (aS < 0) {
            Q[aG * 2] = aB;
            Q[aG * 2 + 1] = aA;
        } else {
            Q[aG * 2] = aN[aW + aS] * k;
            Q[aG * 2 + 1] = aN[aW + aR] * k;
        }
        aG++;
    }
    for (var aW = 0; aW < az.length; aW++) {
        P[i++] = aF + az[aW];
    }
    o += aP;
};
var ap = function (aP, aF, aK, aQ, aJ, aA, az, aM, aD) {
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
    if (!aN || A !== D || aM !== ai || aD !== M) {
        y(aN ? X : B);
        A = D;
        ai = aM;
        M = aD;
    }
    let aI, aB, aX, aY;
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
    let aL, aV, aU;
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
        aA *= k;
        az *= k;
    }
    aK = a0 - aK;
    for (var aZ = 0; aZ < aP.length; aZ += aC) {
        Q[aG * 2] = aQ * aP[aZ + aW] + aF;
        Q[aG * 2 + 1] = aQ * aP[aZ + aR] + aK;
        aG++;
        if (aL < 0) {
            U[aG * 4] = aI;
            U[aG * 4 + 1] = aB;
            U[aG * 4 + 2] = aX;
            U[aG * 4 + 3] = aY;
        } else {
            const aO = aP[aZ + aL];
            U[aG * 4] = (aO >> 24) & 255;
            U[aG * 4 + 1] = (aO >> 16) & 255;
            U[aG * 4 + 2] = (aO >> 8) & 255;
            U[aG * 4 + 3] = aO & 255;
        }
        aG++;
        if (aV < 0) {
            Q[aG * 2] = aA;
            Q[aG * 2 + 1] = az;
        } else {
            Q[aG * 2] = aP[aZ + aV] * k;
            Q[aG * 2 + 1] = aP[aZ + aU] * k;
        }
        aG++;
    }
    for (var aZ = 1; aZ < aT; aZ++) {
        if (aZ === aT - 1) {
            P[i++] = aH;
            P[i++] = aH + aZ;
            P[i++] = aH + 1;
        } else {
            P[i++] = aH;
            P[i++] = aH + aZ;
            P[i++] = aH + aZ + 1;
        }
    }
    o += aS;
};
GUIManager.member3777 = function (aA, aE, aI, aD, aC, aH, aJ) {
    mat4.multiply(aD, aC, aq);
    ah[0] = aA[0];
    ah[1] = aA[1];
    ah[2] = aA[2];
    ah[3] = 1;
    mat4.multiplyVec4(aq, ah);
    ah[0] /= ah[3];
    ah[1] /= ah[3];
    ah[2] /= ah[3];
    ah[0] = ((ah[0] + 1) / 2) * canvasWidth;
    ah[1] = ((ah[1] + 1) / 2) * canvasHeight;
    const aB = ah[0];
    const aG = ah[1];
    ah[0] = aE[0];
    ah[1] = aE[1];
    ah[2] = aE[2];
    ah[3] = 1;
    mat4.multiplyVec4(aq, ah);
    ah[0] /= ah[3];
    ah[1] /= ah[3];
    ah[2] /= ah[3];
    ah[0] = ((ah[0] + 1) / 2) * canvasWidth;
    ah[1] = ((ah[1] + 1) / 2) * canvasHeight;
    const az = ah[0];
    const aF = ah[1];
    ak(aB, aG, az, aF, aI, aH, aJ);
};
GUIManager.member3773 = function (aB, aF, aA, aE, aJ, aI, aK) {
    renderer.getClipping(ah);
    if (ah[0] !== -1) {
        if (aB > ah[2] && aA > ah[2]) {
            return;
        }
        if (aB < ah[0] && aA < ah[0]) {
            return;
        }
        if (aF > ah[3] && aE > ah[3]) {
            return;
        }
        if (aF < ah[1] && aE < ah[1]) {
            return;
        }
    }
    if (d >= R || A !== u || ar !== aJ || aK !== M) {
        y(d >= R ? B : X);
        A = u;
        ar = aJ;
        M = aK;
    }
    let aL = (d * 2 * ao) / 4;
    const aG = (aI >> 24) & 255;
    const az = (aI >> 16) & 255;
    const aC = (aI >> 8) & 255;
    const aH = aI & 255;
    const aD = renderer.getCanvasHeight();
    aF = aD - aF;
    aE = aD - aE;
    Q[aL * 2] = aB;
    Q[aL * 2 + 1] = aF;
    aL++;
    U[aL * 4] = aG;
    U[aL * 4 + 1] = az;
    U[aL * 4 + 2] = aC;
    U[aL * 4 + 3] = aH;
    aL++;
    Q[aL * 2] = aA;
    Q[aL * 2 + 1] = aE;
    aL++;
    U[aL * 4] = aG;
    U[aL * 4 + 1] = az;
    U[aL * 4 + 2] = aC;
    U[aL * 4 + 3] = aH;
    aL++;
    d++;
};
var ak = GUIManager.member3773;
const e = new EffectList([EffectType.member109]);
const V = new EffectList([EffectType.member109, EffectType.TEXTURE_ATLAS]);
const G = new EffectList([EffectType.member109, EffectType.TEXTURE_ATLAS, EffectType.SHADOW_MAP]);
GUIManager.member1630 = function (aB) {
    if (A === D) {
        if (i === 0) {
            return;
        }
    } else if (d === 0) {
        return;
    }
    if (C === GUIManager.member3782) {
        q();
    }
    renderer.setBlendState(!M);
    let shader;
    let aA;
    if (A === u) {
        var az = e;
        shader = ShaderManager.getShader(ShaderType.LINE.id, az);
        renderer.gl.lineWidth(ar);
        aA = ao;
    } else {
        var az = e;
        if (J && ai !== null) {
            az = G;
        } else if (ai !== null) {
            az = V;
        }
        shader = ShaderManager.getShader(ShaderType.member393.id, az);
        aA = I;
    }
    ShaderManager.bindShader(shader, true);
    renderer.gl.bindBuffer(renderer.gl.ARRAY_BUFFER, al);
    renderer.gl.bufferData(renderer.gl.ARRAY_BUFFER, am, renderer.gl.DYNAMIC_DRAW);
    if (A !== u && ai !== null) {
        const aC = renderer.bindTexture(TextureUnits.member393, ai.getTextureId(), renderer.gl.TEXTURE_2D);
        renderer.gl.uniform1i(shader.getUniformLocation(ShaderElement.member159.id), aC);
    }
    renderer.gl.uniformMatrix4fv(shader.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, z);
    renderer.gl.vertexAttribPointer(shader.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, renderer.gl.SHORT, false, aA, 0);
    renderer.gl.vertexAttribPointer(shader.getAttributeLocation(ShaderElement.member265.id), 4, renderer.gl.UNSIGNED_BYTE, false, aA, 4);
    if (A !== u && ai !== null) {
        renderer.gl.vertexAttribPointer(shader.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, renderer.gl.SHORT, false, aA, 8);
    }
    if (!g) {
        if (A === at) {
            renderer.gl.bindBuffer(renderer.gl.ELEMENT_ARRAY_BUFFER, W);
            renderer.gl.drawElements(renderer.gl.TRIANGLES, d * 6, renderer.gl.UNSIGNED_SHORT, 0);
        } else if (A === D) {
            renderer.gl.bindBuffer(renderer.gl.ELEMENT_ARRAY_BUFFER, E);
            renderer.gl.bufferData(renderer.gl.ELEMENT_ARRAY_BUFFER, aw, renderer.gl.DYNAMIC_DRAW);
            renderer.gl.drawElements(renderer.gl.TRIANGLES, i, renderer.gl.UNSIGNED_SHORT, 0);
        } else if (A === u) {
            renderer.gl.bindBuffer(renderer.gl.ELEMENT_ARRAY_BUFFER, F);
            renderer.gl.drawElements(renderer.gl.LINES, d * 2, renderer.gl.UNSIGNED_SHORT, 0);
        }
    }
    renderer.incrementTotalBatchesCount();
    renderer.member587();
    o = 0;
    i = 0;
    d = 0;
};
var y = GUIManager.member1630;
GUIManager.member3778 = function (aA, aB, az) {
    C = aA;
    if (C === GUIManager.member3783) {
        canvasWidth = aB;
        canvasHeight = az;
    } else {
        canvasWidth = renderer.getCanvasWidth();
        canvasHeight = renderer.getCanvasHeight();
    }
    mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, z);
};
var q = function () {
    if (canvasWidth !== renderer.getCanvasWidth() || canvasHeight !== renderer.getCanvasHeight()) {
        canvasWidth = renderer.getCanvasWidth();
        canvasHeight = renderer.getCanvasHeight();
        mat4.ortho(0, canvasWidth, 0, canvasHeight, 0.1, 5000, z);
    }
};
