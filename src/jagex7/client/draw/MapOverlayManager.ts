// 858 bootstrap.bhk (module 611)
import { mat4 } from '../../glMatrix/mat4';
import { AABB } from '../../math/primitives/AABB';
import { RGBAImage } from '../../image/RGBAImage';
import { MapElementHorizontalAlignment } from '../../game/runetek5/config/meltype/MapElementHorizontalAlignment';
import { MapElementVerticalAlignment } from '../../game/runetek5/config/meltype/MapElementVerticalAlignment';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { LODLevel } from '../../game/runetek5/lod/LODLevel';
import { MapConstants } from '../../constants/MapConstants';
import { LocShape } from '../../game/runetek5/config/loctype/LocShape';
import { Js5ConfigGroup } from '../../game/runetek5/config/Js5ConfigGroup';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { ScreenSpace } from '../../game/runetek5/scene/ScreenSpace';
import { vec3 } from '../../glMatrix/vec3';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { ShaderManager } from '../../graphics/runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../graphics/runetek7/materials/shaders/ShaderType';
import { EffectList } from '../../graphics/runetek7/effects/EffectList';
import { EffectType } from '../../graphics/runetek7/effects/EffectType';
import { ShaderElement } from '../../graphics/runetek7/materials/shaders/ShaderElement';
import { TextureUnits } from '../../graphics/runetek7/materials/textures/TextureUnits';
export class MapOverlayManager {
    declare static defaultFlashTics: number;
    declare static defaultFlashLoops: number;
    declare static member9239: number;
    declare static member9240: number;
    declare static member9241: number;
    declare static changeMainState: typeof aI;
    static isLoaded() {
        return k && Z;
    }
    static setDisableElements(aW) {
        aM = aW;
    }
    static getDisableElements() {
        return aM;
    }
    static setDisableElement(aW, aX) {
        ar[aW] = aX;
    }
    static getDisableElement(aW) {
        if (ar[aW] === undefined || ar[aW] === true) {
            return true;
        }
        return false;
    }
    static setDisableElementCategory(aW, aX) {
        aE[aW] = aX;
    }
    static getDisableElementCategory(aW) {
        if (aE[aW] === undefined || aE[aW] === true) {
            return true;
        }
        return false;
    }
    static setCategoryPriority(aW, aX) {
        if (aL[aW] === undefined) {
            i(aW, aX);
        } else {
            T[aL[aW]].priority = aX;
        }
    }
    static getCategoryPriority(aW) {
        if (aL[aW] === undefined) {
            throw new Error('1610 ');
        }
        return T[aL[aW]].priority;
    }
    static setTextFontIDSmall(_textFontIDSmall) {
        textFontIDSmall = _textFontIDSmall;
    }
    static setTextFontIDMedium(_textFontIDMedium) {
        textFontIDMedium = _textFontIDMedium;
    }
    static setTextFontIDLarge(_textFontIDLarge) {
        textFontIDLarge = _textFontIDLarge;
    }
    static setFlashLoops(_flashLoops) {
        flashLoops = _flashLoops < 1 ? MapOverlayManager.defaultFlashLoops : _flashLoops;
    }
    static setFlashTics(_flashTics) {
        flashTics = _flashTics < 1 ? MapOverlayManager.defaultFlashTics : _flashTics;
    }
    static setPerpetualFlash(_perpetualFlash) {
        perpetualFlash = _perpetualFlash;
    }
    static stopCurrentFlashes() {
        elementFlashes.length = 0;
        elementCategoryFlashes.length = 0;
    }
    static setDisableTextSize(aX, aW) {
        if (aX === MapOverlayManager.member9239) {
            aO = aW;
        } else if (aX === MapOverlayManager.member9240) {
            h = aW;
        } else if (aX === MapOverlayManager.member9241) {
            z = aW;
        }
    }
    static getDisableTextSize(aW) {
        if (aW === MapOverlayManager.member9239) {
            return aO;
        } else if (aW === MapOverlayManager.member9240) {
            return h;
        } else if (aW === MapOverlayManager.member9241) {
            return z;
        }
    }
    static setDisableType(aX, aW) {
        if (aX === g) {
            MapOverlayManager.setDisableElementCategory(r, !aW);
        } else if (aX === Q) {
            MapOverlayManager.setDisableElementCategory(al, !aW);
        } else if (aX === aQ) {
            MapOverlayManager.setDisableElementCategory(ap, !aW);
        } else {
            return false;
        }
        return true;
    }
    static getDisableType(aW) {
        if (aW === g) {
            return !MapOverlayManager.getDisableElementCategory(r);
        } else if (aW === Q) {
            return !MapOverlayManager.getDisableElementCategory(al);
        } else if (aW === aQ) {
            return !MapOverlayManager.getDisableElementCategory(ap);
        } else {
            return undefined;
        }
    }
    static init(aW) {
        ah = aW;
        D = ah.gameStateManager;
        configProvider = ah.configProvider;
        js5ResourceProvider = ah.js5ResourceProvider;
        rt7Core = ah.rt7Core;
        i(al, -3);
        i(ap, -2);
        i(r, -1);
        c = true;
        RGBAImage.member1501(aF);
    }
    static member9261() {
        for (let aX = 0; aX < ao.length; aX++) {
            const aY = ao[aX];
            for (let aZ = 0; aZ < aY.member9262.length; aZ++) {
                const a1 = aY.member9262[aZ];
                for (let aW = 0; aW < a1.length; aW++) {
                    const a0 = a1[aW];
                    if (a0.member3586 !== undefined) {
                        a0.member3586.destroy();
                    }
                    if (a0.member9263 !== undefined) {
                        rt7Core.gl.deleteBuffer(a0.member491);
                        rt7Core.gl.deleteBuffer(a0.member492);
                    }
                    if (a0.member9264 !== undefined) {
                        rt7Core.gl.deleteBuffer(a0.member491);
                        for (const buffer of a0.member9264.member9265.member1492) {
                            buffer.destroy();
                        }
                    }
                }
            }
        }
        rt7Core.gl.deleteBuffer(aP);
        aP = undefined;
        aS = 0;
        V = {};
        ao.length = 0;
        aE.length = 0;
        I.length = 0;
        j.length = 0;
        ai = undefined;
        O = undefined;
        k = false;
        Z = false;
        X = 0;
        G.length = 0;
    }
    static mainDraw(aX, aZ, a9, a1, a0) {
        if (!k || ao.length === 0) {
            return;
        }
        Z = true;
        a.length = 0;
        E.x = a9.x;
        E.y = a9.y;
        E.w = a9.w;
        E.h = a9.h;
        aG.x = a1;
        aG.y = a0;
        mat4.set(aZ.member8221(), aj);
        mat4.set(aZ.member8222(), C);
        const a6 = 0;
        for (var a7 = 0; a7 < ao.length; a7++) {
            var aW = ao[a7];
            aW.member9266 = false;
            if (aW.member9267 !== O) {
                const a5 = (aW.member9267 >> 8) & 255;
                const a4 = aW.member9267 & 255;
                const square = ai.getSquare(a5, a4);
                if (square === undefined || square.getNode().getVisibilityTestCycle(1) !== aX) {
                    aW.member9266 = true;
                }
            }
        }
        if (c) {
            v();
            c = false;
        }
        for (let bb = 0; bb < T.length; bb++) {
            const a2 = T[bb].type;
            const a8 = elementCategoryFlashes[a2];
            for (var a7 = 0; a7 < ao.length; a7++) {
                var aW = ao[a7];
                const aY = aW.member9268[a2];
                if (aY !== undefined) {
                    y(a2, aW.member9262[aY].member7311, aW.member9266, a8);
                }
            }
        }
        ah.rt7Core.pushDebugEvent('MapOverlayManager end');
    }
    static setWorld(aW) {
        am();
        ai = aW;
        O = ((ai.member8225() + 1) << 8) | (ai.member8226() + 1);
        A(O, LODLevel.WORLDMAP_HIGH);
    }
    static mainLogic() {
        if (ai === undefined) {
            return;
        }
        if (!k && !o()) {
            return;
        }
        const a5 = ai.member8234();
        for (var bt = 0; bt < a5.length; bt++) {
            const a3 = a5[bt];
            const be = a3.member8261;
            const bq = (be.getSquareX() << 8) | be.getSquareZ();
            let aX = false;
            if (V[bq] !== undefined) {
                ao[V[bq]].member4042 = be.member4058();
            } else {
                const br = be.member4718();
                if (br === null) {
                    continue;
                }
                const a6 = br.member4506();
                if (a6 === null) {
                    continue;
                }
                A(bq, be.member4058(), a3.member8262, a3.member8263);
                for (let a9 = 0; a9 < a6.length; a9++) {
                    const aW = a6[a9];
                    let a2 = a3.member8262 + aW.x * MapConstants.FINE_PER_TILE;
                    let a1 = a3.member8263 + aW.z * MapConstants.FINE_PER_TILE;
                    const msi = aW.config.getMSI();
                    if (msi !== -1) {
                        ao[V[bq]].member9282++;
                        let a8 = 0;
                        if (aW.config.getMSIRotate()) {
                            a8 = (aW.angle + aW.config.getMSIAngle()) & 3;
                        }
                        I.push({
                            member9267: bq,
                            member9278: {
                                member8994: a2,
                                member8995: a1,
                                member9273: msi,
                                member9283: a8,
                                member9284: aW.config.getMSIMirror(),
                                member9285: {
                                    width: aW.config.getLocWidth(),
                                    length: aW.config.getLocLength()
                                }
                            }
                        });
                    } else {
                        if (aW.level !== 0) {
                            continue;
                        }
                        let a0 = 4294967295;
                        if (aW.config.getActive()) {
                            a0 = 4278190335;
                        }
                        if (aW.shape === LocShape.WALL_STRAIGHT || aW.shape === LocShape.WALL_L) {
                            var bj, bh;
                            if (aW.angle === 0) {
                                bj = a2;
                                bh = a1 + MapConstants.FINE_PER_TILE;
                            } else if (aW.angle === 1) {
                                bj = a2 + MapConstants.FINE_PER_TILE;
                                bh = a1 = a1 + MapConstants.FINE_PER_TILE;
                            } else if (aW.angle === 2) {
                                bj = a2 = a2 + MapConstants.FINE_PER_TILE;
                                bh = a1 + MapConstants.FINE_PER_TILE;
                            } else if (aW.angle === 3) {
                                bj = a2 + MapConstants.FINE_PER_TILE;
                                bh = a1;
                            }
                            L(bq, al, {
                                member9286: a2,
                                member9287: a1,
                                member9288: bj,
                                member9289: bh,
                                member9290: a0,
                                member9291: aW.level
                            });
                            aX = true;
                        }
                        if (aW.shape === LocShape.WALL_SQUARECORNER) {
                            var bj, bh;
                            if (aW.angle === 0) {
                                bj = a2;
                                bh = a1;
                            } else if (aW.angle === 1) {
                                bj = a2 = a2 + MapConstants.FINE_PER_TILE;
                                bh = a1;
                            } else if (aW.angle === 2) {
                                bj = a2 = a2 + MapConstants.FINE_PER_TILE;
                                bh = a1 = a1 + MapConstants.FINE_PER_TILE;
                            } else if (aW.angle === 3) {
                                bj = a2;
                                bh = a1 = a1 + MapConstants.FINE_PER_TILE;
                            }
                            L(bq, al, {
                                member9286: a2,
                                member9287: a1,
                                member9288: bj,
                                member9289: bh,
                                member9290: a0,
                                member9291: aW.level
                            });
                            aX = true;
                        }
                        if (aW.shape === LocShape.WALL_DIAGONAL) {
                            if (aW.angle === 0 || aW.angle == 2) {
                                bj = a2 + MapConstants.FINE_PER_TILE;
                                bh = a1 + MapConstants.FINE_PER_TILE;
                            } else {
                                bj = a2 + MapConstants.FINE_PER_TILE;
                                bh = a1;
                                a1 += MapConstants.FINE_PER_TILE;
                            }
                            L(bq, al, {
                                member9286: a2,
                                member9287: a1,
                                member9288: bj,
                                member9289: bh,
                                member9290: a0,
                                member9291: aW.level
                            });
                            aX = true;
                        }
                    }
                    const mapElement = aW.config.getMapElement();
                    if (mapElement !== -1) {
                        I.push({
                            member9267: bq,
                            member9278: {
                                member8994: a2,
                                member8995: a1,
                                member9269: mapElement
                            }
                        });
                    }
                }
            }
            a5.splice(bt, 1);
            bt--;
        }
        if (I.length !== 0) {
            for (var bt = 0; bt < I.length; bt++) {
                const bo = I[bt];
                let aY = loadMapElement(bo.member9278);
                if (aY === null) {
                    continue;
                }
                I.splice(bt, 1);
                bt--;
                if (aY === -1) {
                    aY = r;
                }
                if (aY !== undefined) {
                    L(bo.member9267, aY, bo.member9278);
                } else if (bo.member9278.member9273 !== undefined) {
                    const a4 = V[bo.member9267];
                    if (--ao[a4].member9282 === 0) {
                        const bl = ao[a4].member9268[ap];
                        const bb = ao[a4].member9262[bl];
                        if (bb !== undefined) {
                            ab(bb);
                        }
                    }
                }
            }
        }
        b();
        for (const id in elementFlashes) {
            var aZ = elementFlashes[id];
            if (aZ === undefined) {
                continue;
            }
            aZ.remainingFlashTics--;
            if (aZ.remainingFlashTics === 0) {
                if (aZ.remainingFlashLoops <= 1 && !perpetualFlash) {
                    elementFlashes[id] = undefined;
                } else {
                    aZ.remainingFlashLoops--;
                    aZ.remainingFlashTics = flashTics;
                }
            }
        }
        for (const id in elementCategoryFlashes) {
            var aZ = elementCategoryFlashes[id];
            if (aZ === undefined) {
                continue;
            }
            aZ.remainingFlashTics--;
            if (aZ.remainingFlashTics === 0) {
                if (aZ.remainingFlashLoops <= 1 && !perpetualFlash) {
                    elementCategoryFlashes[id] = undefined;
                } else {
                    aZ.remainingFlashLoops--;
                    aZ.remainingFlashTics = flashTics;
                }
            }
        }
    }
    static member9299(aX, aY, aW) {
        aw[0] = aX;
        aw[1] = aY;
        aw[2] = aW;
        ScreenSpace.member8220(aw, ai);
        return {
            x: E.x + ((aw[0] + 1) * E.w) / 2,
            y: E.y + ((aw[1] + 1) * E.h) / 2
        };
    }
    static member9300(aX, aW, aY) {
        aW = E.h - aW;
        mat4.set(C, az);
        const aZ = mat4.inverse(az);
        if (aZ === null) {
            return undefined;
        }
        H[0] = M[0] = (2 * aX) / E.w - 1;
        H[1] = M[1] = (2 * aW) / E.h - 1;
        H[3] = M[3] = 1;
        H[2] = 1;
        M[2] = -1;
        mat4.multiplyVec4(az, M);
        mat4.multiplyVec4(az, H);
        M[0] /= M[3];
        M[1] /= M[3];
        M[2] /= M[3];
        H[0] /= H[3];
        H[1] /= H[3];
        H[2] /= H[3];
        vec3.normalize(vec3.subtract(M, H, aw));
        const a0 = M[1] / aw[1];
        vec3.scale(aw, a0);
        vec3.add(M, aw);
        return new CoordFine(0, M[0], M[1], M[2]);
    }
    static member9101(aX, aW, aY) {
        const aZ = u(aX, aW, aY);
        if (aZ === undefined) {
            return undefined;
        }
        return ai.getCurrentWorldMapArea().member6086(new CoordGrid(aZ));
    }
    static member9302(aZ, aY, aX) {
        for (let aW = 0; aW < a.length; aW++) {
            const a0 = a[aW];
            if (a0.member9271 && a0.member9270 !== undefined) {
                aX[aX.length] = a0.member9270;
            }
        }
        return true;
    }
    static flashElement(element) {
        const flash = elementFlashes[element];
        if (flash === undefined) {
            elementFlashes[element] = {
                remainingFlashLoops: flashLoops,
                remainingFlashTics: flashTics
            };
        } else {
            flash.remainingFlashLoops = flashLoops;
            flash.remainingFlashTics = flashTics;
        }
    }
    static flashElementCategory(category) {
        const flash = elementCategoryFlashes[category];
        if (flash === undefined) {
            elementCategoryFlashes[category] = {
                remainingFlashLoops: flashLoops,
                remainingFlashTics: flashTics
            };
        } else {
            flash.remainingFlashLoops = flashLoops;
            flash.remainingFlashTics = flashTics;
        }
    }
    static member9305() {
        X = 0;
        return MapOverlayManager.member9306();
    }
    static member9306() {
        return G[X++];
    }
    static findNearestElement(be, a8) {
        const elementId = be.member682();
        const categoryId = be.getCategory();
        let aX = Number.MAX_VALUE;
        const displayCoord = ai.getCurrentWorldMapArea().getDisplayCoord(a8);
        const a3 = displayCoord.x * MapConstants.FINE_PER_TILE;
        const aZ = displayCoord.z * MapConstants.FINE_PER_TILE;
        let a9 = undefined;
        for (let a7 = 0; a7 < ao.length; a7++) {
            const aW = ao[a7];
            const a2 = aW.member9268[categoryId];
            if (a2 !== undefined) {
                const a1 = aW.member9262[a2].member7311;
                for (let a6 = 0; a6 < a1.length; a6++) {
                    const bb = a1[a6];
                    if (bb.member9269 === elementId) {
                        const a0 = (a3 - bb.member8994) * (a3 - bb.member8994) + (aZ - bb.member8995) * (aZ - bb.member8995);
                        if (a0 < aX) {
                            aX = a0;
                            a9 = bb;
                        }
                    }
                }
            }
        }
        if (a9 === undefined) {
            return undefined;
        } else {
            return new CoordGrid(0, a9.member8994 / MapConstants.FINE_PER_TILE, a9.member8995 / MapConstants.FINE_PER_TILE);
        }
    }
}
var ah;
let D;
let configProvider;
let js5ResourceProvider;
var rt7Core;
var r = 999999;
var al = 999998;
var ap = 999997;
var g = 0;
var Q = 1;
var aQ = 2;
MapOverlayManager.defaultFlashTics = 50;
MapOverlayManager.defaultFlashLoops = 3;
const aa = 24;
const ak = 16776960;
const e = 0;
const F = 96;
const Y = 5;
const aU = 1.2;
const s = 2;
MapOverlayManager.member9239 = 0;
MapOverlayManager.member9240 = 1;
MapOverlayManager.member9241 = 2;
const n = 3 * 4 + 4 * 1;
const aK = 3 * 4 + 2 * 2;
let aS = 0;
var aP = undefined;
const S = {
    x: 0,
    y: 0
};
var aG = {
    x: 0,
    y: 0
};
var aw = new Float32Array(3);
const aJ = new Float32Array(3);
const av = new Float32Array(4);
const aH = mat4.identity();
const ag = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
var E = {
    x: 0,
    y: 0,
    w: 0,
    h: 0
};
var aj = mat4.identity();
var C = mat4.identity();
var az = mat4.create();
var M = new Float32Array(4);
var H = new Float32Array(4);
var j = new Array(0);
var k = false;
var Z = false;
const aV = undefined;
var ai = undefined;
var O = undefined;
var I = new Array(0);
var ao = new Array(0);
var V = {} as Record<string, any>;
var aM = true;
var ar = {} as Record<string, any>;
const aC = MapOverlayManager.setDisableElement;
const aA = MapOverlayManager.getDisableElement;
var aE = {} as { length: number };
const ay = MapOverlayManager.getDisableElementCategory;
const aq = {} as Record<string, any>;
const P = function (aW) {
    if (aq[aW] === undefined || aq[aW] === false) {
        return false;
    }
    return true;
};
var T = new Array(0);
var aL = {} as Record<string, any>;
var c = false;
let textFontIDSmall = undefined;
let textFontIDMedium = undefined;
let textFontIDLarge = undefined;
var a = new Array(0);
var elementFlashes = [];
var elementCategoryFlashes = [];
var flashLoops = MapOverlayManager.defaultFlashLoops;
var flashTics = MapOverlayManager.defaultFlashTics;
var perpetualFlash = false;
var X = 0;
var G = new Array(0);
var aO = false;
var h = false;
var z = false;
var aF = function () {
    if (ai === undefined) {
        return true;
    } else {
        return false;
    }
};
const ae = MapOverlayManager.init;
const aI = function (aX, aW) {
    am();
};
MapOverlayManager.changeMainState = aI;
var am = MapOverlayManager.member9261;
const J = MapOverlayManager.mainDraw;
var y = function (aZ, a1, aX, aY) {
    if (!aX && !ay(aZ)) {
        aX = true;
    }
    if (!aX && !aM && !(aZ === al || aZ === ap)) {
        aX = true;
    }
    if (aX && !P(aZ)) {
        return;
    }
    for (let aW = 0; aW < a1.length; aW++) {
        const a0 = a1[aW];
        const a2 = N(a0);
        if (aX || !a2) {
            m(a0);
        } else if (a2) {
            if (aY === undefined) {
                aY = elementFlashes[a0.member9269];
            }
            W(a0, aY);
        }
    }
};
var N = function (aW) {
    if (aW.member9270 !== undefined) {
        if (!aA(aW.member9270)) {
            return false;
        }
        if (aW.member9270.member9004() === true) {
            if (aW.member9270.member3608() !== undefined) {
                if (aW.member9270.member9221() === MapOverlayManager.member9239 && aO) {
                    return false;
                } else if (aW.member9270.member9221() === MapOverlayManager.member9240 && h) {
                    return false;
                } else if (aW.member9270.member9221() === MapOverlayManager.member9241 && z) {
                    return false;
                }
            }
            return true;
        } else {
            return false;
        }
    }
    return true;
};
var m = function (aW) {
    if (aW.member9271) {
        a[a.length] = aW;
    }
};
var W = function (bE, bv) {
    if (bE.member9263 !== undefined) {
        if (!bE.member9272) {
            B(bE);
        }
        U(bE);
        return;
    }
    if (bE.member9273 !== undefined) {
        return;
    }
    if (bE.member9264 !== undefined) {
        aN(bE);
        return;
    }
    let a5 = 0;
    if (bE.member3586 !== undefined && bE.member3586.isLoaded()) {
        if (bE.member9269 !== undefined) {
            an(bE.member8994, 0, bE.member8995);
            let a9 = bE.member3586.member1539();
            let a8 = a9.member1285(bE.member3586.member1494());
            let a2 = S.x + a8.member1295.left;
            let bm = S.y + a8.member1295.top;
            if (bE.member9270 !== undefined) {
                switch (bE.member9270.member9006()) {
                    case MapElementHorizontalAlignment.member6015:
                        a2 -= a8.member1292;
                        break;
                    case MapElementHorizontalAlignment.member6016:
                        a2 -= a8.member1292 / 2;
                        break;
                    case MapElementHorizontalAlignment.member6017:
                        break;
                }
                switch (bE.member9270.member9007()) {
                    case MapElementVerticalAlignment.member8975:
                        break;
                    case MapElementVerticalAlignment.member8976:
                        bm -= a8.member1293 / 2;
                        break;
                    case MapElementVerticalAlignment.member8977:
                        bm -= a8.member1293;
                        break;
                }
            }
            const bt = a2 + a8.member1292;
            const bq = bm + a8.member1293;
            a5 = a8.member1293;
            a[a.length] = bE;
            if (bt < 0 || bq < 0 || a2 > E.w || bm > E.h) {
                bE.member9274 = false;
                return;
            }
            if (aG.x < a2 || aG.x > bt || aG.y < bm || aG.y > bq) {
                bE.member9274 = false;
            } else {
                bE.member9274 = true;
                if (bE.member9275 !== undefined && bE.member9275.isLoaded()) {
                    a9 = bE.member9275.member1539();
                    a8 = a9.member1285(bE.member9275.member1494());
                }
            }
            if (bv !== undefined && bE.member9276 === undefined) {
                var a6;
                if (bv.remainingFlashTics > flashTics / 2) {
                    a6 = ((flashTics - bv.remainingFlashTics) * 2) / flashTics;
                } else {
                    a6 = (bv.remainingFlashTics * 2) / flashTics;
                }
                const a4 = e + (F - e) * a6;
                const bB = (ak << 8) | (a4 & 255);
                for (var bF = 0; bF < Y; bF++) {
                    const a3 = aU + (bF / (Y - 1)) * (s - aU);
                    const bC = a5 * a3 * 0.5;
                    let aX = S.x;
                    let bA = S.y;
                    if (bE.member9270 !== undefined) {
                        switch (bE.member9270.member9006()) {
                            case MapElementHorizontalAlignment.member6015:
                                aX -= a8.member1292 / 2;
                                break;
                            case MapElementHorizontalAlignment.member6016:
                                break;
                            case MapElementHorizontalAlignment.member6017:
                                aX -= a8.member1292 / 2;
                                break;
                        }
                        switch (bE.member9270.member9007()) {
                            case MapElementVerticalAlignment.member8975:
                                bA -= a8.member1293 / 2;
                                break;
                            case MapElementVerticalAlignment.member8976:
                                break;
                            case MapElementVerticalAlignment.member8977:
                                bA += a8.member1293 / 2;
                                break;
                        }
                    }
                    rt7Core.member3611.member3769(aX, bA, bC, aa, bB, false);
                }
            }
            rt7Core.member3611.member3598(
                a2,
                bm,
                bt,
                bq,
                4294967295,
                a8.member493,
                a8.member494,
                a8.member495,
                a8.member496,
                a9.member1277(),
                false
            );
            if (bv !== undefined && bE.member9276 !== undefined && bE.member9276.isLoaded()) {
                var a6;
                if (bv.remainingFlashTics > flashTics / 2) {
                    a6 = ((flashTics - bv.remainingFlashTics) * 2) / flashTics;
                } else {
                    a6 = (bv.remainingFlashTics * 2) / flashTics;
                }
                const a7 = e + (F - e) * a6;
                const bo = (ak << 8) | (a7 & 255);
                const br = bE.member3586.member1539();
                const a1 = br.member1285(bE.member9276.member1494());
                let bb = S.x + a1.member1295.left;
                let bx = S.y + a1.member1295.top;
                if (bE.member9270 !== undefined) {
                    switch (bE.member9270.member9006()) {
                        case MapElementHorizontalAlignment.member6015:
                            bb -= a1.member1292;
                            break;
                        case MapElementHorizontalAlignment.member6016:
                            bb -= a1.member1292 / 2;
                            break;
                        case MapElementHorizontalAlignment.member6017:
                            break;
                    }
                    switch (bE.member9270.member9007()) {
                        case MapElementVerticalAlignment.member8975:
                            break;
                        case MapElementVerticalAlignment.member8976:
                            bx -= (a1.member1293 / 2 + a8.member1293) / 2;
                            break;
                        case MapElementVerticalAlignment.member8977:
                            bx -= (a1.member1293 + a8.member1293) / 2;
                            break;
                    }
                }
                const aY = bb + a1.member1292;
                const bG = bx + a1.member1293;
                rt7Core.member3611.member3598(
                    bb,
                    bx,
                    aY,
                    bG,
                    bo,
                    a1.member493,
                    a1.member494,
                    a1.member495,
                    a1.member496,
                    br.member1277(),
                    false
                );
            }
        }
    }
    if (bE.member9270 !== undefined && bE.member9270.member3608() !== undefined) {
        var a0 = bE.member9270;
        an(bE.member8994 + a0.member9222(), 0, bE.member8995 + a0.member9223());
        let bl = undefined;
        if (a0.member9221() === MapOverlayManager.member9239) {
            bl = textFontIDSmall;
        } else if (a0.member9221() === MapOverlayManager.member9240) {
            bl = textFontIDMedium;
        } else if (a0.member9221() === MapOverlayManager.member9241) {
            bl = textFontIDLarge;
        }
        if (bl !== undefined) {
            bl = ah.fontProvider.member3610(bl);
            if (bl === null) {
                bl = undefined;
            }
        }
        if (bl === undefined) {
            return;
        }
        const aW = FontRenderer.member3583(a0.member3608(), undefined, 0, bl, null);
        const aZ = FontRenderer.member3584(a0.member3608(), undefined, bl, null);
        if (a5 === 0) {
            S.y += aW / 2;
        } else {
            S.y -= a5 / 2;
        }
        const bh = S.x - aZ / 2 - 5;
        const be = S.y - aW - 2;
        if (a0.member9224() !== 0) {
            rt7Core.member3611.member3767(bh, be, aZ + 10, aW + 1, a0.member9224(), false);
        }
        if (a0.member9225() !== 0) {
            rt7Core.member3611.member3771(bh, be, aZ + 10, aW + 1, 1, a0.member9225(), false);
        }
        let bD = a0.member9219();
        if (bE.member9274 && a0.member9220() !== -1) {
            bD = a0.member9220();
        }
        FontRenderer.member3575(
            a0.member3608(),
            S.x,
            S.y,
            bl,
            -1,
            -1,
            TextAlignment.member3566,
            TextAlignment.member3567,
            0,
            0,
            bD,
            255,
            null,
            null
        );
    }
    if (bE.member9270 !== undefined && bE.member9270.member8989() !== undefined) {
        var a0 = bE.member9270;
        const bj = a0.member8989();
        j.length = bj.member9010.length;
        for (var bF = 0; bF < j.length; bF += 2) {
            an(bj.member9010[bF] + bE.member8994, 0, bj.member9010[bF + 1] + bE.member8995);
            j[bF] = S.x;
            j[bF + 1] = S.y;
        }
        rt7Core.member3611.member3768(j, bj.member9011, bj.member9012, false);
        for (var bF = 0; bF < j.length - 2; bF += 2) {
            rt7Core.member3611.member3773(j[bF], j[bF + 1], j[bF + 2], j[bF + 3], 1, bj.member9013[bj.member9014[bF / 2]], false);
        }
        rt7Core.member3611.member3773(
            j[j.length - 2],
            j[j.length - 1],
            j[0],
            j[1],
            1,
            bj.member9013[bj.member9014[j.length / 2 - 1]],
            false
        );
    }
};
var o = function () {
    const aX = ai.member8224();
    if (aX === undefined || aX === null) {
        return false;
    }
    k = true;
    if (aX.length === 0) {
        return true;
    }
    for (let aW = 0; aW < aX.length; aW++) {
        const aZ = aX[aW];
        if (aZ !== undefined) {
            const displayCoord = ai.getCurrentWorldMapArea().getDisplayCoord(aZ.grid);
            if (displayCoord !== undefined) {
                I.push({
                    member9267: O,
                    member9278: {
                        member8994: displayCoord.x * MapConstants.FINE_PER_TILE,
                        member8995: displayCoord.z * MapConstants.FINE_PER_TILE,
                        member9269: aZ.member8258
                    }
                });
            }
        }
    }
    return true;
};
var A = function (aZ, aY, aX?: any, aW?: any) {
    V[aZ] = ao.length;
    ao[ao.length++] = {
        member9267: aZ,
        member9279: aX,
        member9280: aW,
        member4042: aY,
        member9262: new Array(0),
        member9268: {},
        member9281: false,
        member9282: 0
    };
};
var L = function (aZ, aW, aX) {
    const aY = V[aZ];
    let a1 = ao[aY].member9268[aW];
    if (a1 === undefined) {
        a1 = ao[aY].member9262.length;
        ao[aY].member9268[aW] = a1;
        ao[aY].member9262[a1] = {
            member9293: aW,
            member7311: new Array(0)
        };
    }
    if (aW === al) {
        if (ao[aY].member9262[a1].member7311.length === 0) {
            ao[aY].member9262[a1].member7311.push({
                member9010: new Array(0),
                member9294: new Array(0),
                member9263: true,
                member9272: false
            });
        }
        const a0 = ao[aY].member9262[a1].member7311[0];
        aT(a0, aX);
    } else {
        ao[aY].member9262[a1].member7311.push(aX);
        if (aW === ap && --ao[aY].member9282 === 0) {
            ab(ao[aY].member9262[a1]);
        }
    }
    if (aL[aW] === undefined) {
        i(aW, 0);
    }
    if (aX.member9211 !== undefined) {
        G.push(aX.member9211);
        aX.member9211 = undefined;
    }
};
var i = function (aW, aX) {
    aL[aW] = T.length;
    T.push({
        type: aW,
        priority: aX
    });
    c = true;
};
var loadMapElement = function (a1) {
    if (a1.member9269 !== undefined) {
        const configType = configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, a1.member9269);
        if (configType === null) {
            return null;
        }
        var a0 = configType.getGraphic$0();
        let a2 = configType.member9218();
        let a3 = configType.member9230();
        if (configType.member9002()) {
            const aX = configType.member9003();
            if (aX === null) {
                return null;
            }
            if (aX === undefined || !aX.member9004()) {
                return;
            }
            a0 = aX.getGraphic$0();
            a2 = aX.member9218();
            a3 = aX.member9230();
        }
        if (!configType.member9226()) {
            return undefined;
        }
        a1.member9270 = configType;
        if (a0 !== -1) {
            a1.member3586 = RGBAImage.member1491(a0);
        }
        if (a2 !== -1) {
            a1.member9275 = RGBAImage.member1491(a2);
        }
        if (a3 !== -1) {
            a1.member9276 = RGBAImage.member1491(a3);
        }
        if (configType.member9217()) {
            const coordGrid = new CoordGrid(0, a1.member8994 / MapConstants.FINE_PER_TILE, a1.member8995 / MapConstants.FINE_PER_TILE);
            a1.member9211 = {
                member9295: a1.member9269,
                member9296: coordGrid.pack()
            };
        }
        aq[configType.getCategory] = true;
        return configType.getCategory();
    } else if (a1.member9273 !== undefined) {
        const aW = configProvider.getConfigType(Js5ConfigGroup.MSITYPE.groupId, a1.member9273);
        if (aW === null) {
            return null;
        }
        var a0 = aW.getGraphic$0();
        if (a0 === undefined || a0 === -1) {
            console.log('MapOverlayManager.loadMapElement - Cannot load MSI type element, invalid sprite ID');
            return undefined;
        }
        if (a1.member9285 !== undefined) {
            if (!aW.getResize() || (a1.member9285.width === 1 && a1.member9285.length === 1)) {
                a1.member9285 = undefined;
            }
        }
        if (a1.member3586 === undefined) {
            a1.member3586 = RGBAImage.member1491(a0);
        }
        if (!a1.member3586.isLoaded()) {
            return null;
        }
        return ap;
    } else {
        throw new Error('1611 ');
    }
};
const x = function (a5) {
    const aZ = (a5 >> 8) & 255;
    const aY = a5 & 255;
    const a1 = V[a5];
    const a3 = ao[a1].member9268[al];
    const aW = ao[a1].member9262[a3].member7311;
    const square = ai.getSquare(aZ, aY);
    if (square === undefined) {
        return;
    }
    for (let a0 = 0; a0 < aW.length; a0++) {
        const a2 = aW[a0];
        let a4 = ai.getHeightMap().member4086(a2.member9291, a2.member9286, a2.member9287, false, false);
        if (a4 === -1) {
            return;
        }
        a2.member9297 = a2.member9291;
        a4 = ai.getHeightMap().member4086(a2.member9291, a2.member9288, a2.member9289, false, false);
        if (a4 === -1) {
            return;
        }
        a2.member9298 = a2.member9291;
    }
};
var an = function (aX, aY, aW) {
    av[0] = C[0] * aX + C[4] * aY + C[8] * aW + C[12];
    av[1] = C[1] * aX + C[5] * aY + C[9] * aW + C[13];
    av[3] = C[3] * aX + C[7] * aY + C[11] * aW + C[15];
    S.x = E.x + ((av[0] / av[3] + 1) * E.w) / 2;
    S.y = E.y + ((-av[1] / av[3] + 1) * E.h) / 2;
};
var u = MapOverlayManager.member9300;
const au = function (aW, aX) {
    return aW.priority - aX.priority;
};
var v = function () {
    T.sort(au);
    for (let aW = 0; aW < T.length; aW++) {
        aL[T[aW].type] = aW;
    }
};
var b = function () {
    const aZ = aG.x - E.x;
    const aY = aG.y - E.y;
    for (let aW = 0; aW < a.length; aW++) {
        const aX = a[aW];
        if (aX.member9274) {
            if (!aX.member9271) {
                aX.member9271 = true;
                ah.scriptRunner.member9301(ClientTriggerType.WORLDMAPELEMENTMOUSEOVER, aX.member9269, aX.member9270.getCategory(), aZ, aY);
            }
            if (aX.member9271) {
                ah.scriptRunner.member9301(
                    ClientTriggerType.WORLDMAPELEMENTMOUSEREPEAT,
                    aX.member9269,
                    aX.member9270.getCategory(),
                    aZ,
                    aY
                );
            }
        } else if (aX.member9271) {
            aX.member9271 = false;
            ah.scriptRunner.member9301(ClientTriggerType.WORLDMAPELEMENTMOUSELEAVE, aX.member9270, aX.member9270.getCategory(), aZ, aY);
        }
    }
};
var aT = function (aY, a1) {
    let a0, aZ;
    for (let aX = 0; aX < aY.member9010.length; aX++) {
        if (a1.member9290 !== aY.member9010[aX].member7775) {
            continue;
        }
        const aW = aY.member9010[aX].x;
        const a2 = aY.member9010[aX].z;
        if (a0 === undefined) {
            if (a1.member9286 === aW && a1.member9287 === a2) {
                a0 = aX;
            }
        }
        if (aZ === undefined) {
            if (a1.member9288 === aW && a1.member9289 === a2 && a0 !== aX) {
                aZ = aX;
            }
        } else {
            break;
        }
    }
    if (a0 === undefined) {
        a0 = aY.member9010.length;
        aY.member9010.push({
            x: a1.member9286,
            y: 0,
            z: a1.member9287,
            rgba: a1.member9290
        });
    }
    if (aZ === undefined) {
        aZ = aY.member9010.length;
        aY.member9010.push({
            x: a1.member9288,
            y: 0,
            z: a1.member9289,
            rgba: a1.member9290
        });
    }
    aY.member9294.push(a0);
    aY.member9294.push(aZ);
};
var B = function (a3) {
    a3.member9272 = true;
    if (a3.member9010.length === 0) {
        return;
    }
    a3.member491 = rt7Core.gl.createBuffer();
    let aW = new ArrayBuffer(n * a3.member9010.length);
    let a0 = new Uint8Array(aW);
    let a1 = new Float32Array(aW);
    a3.member492 = rt7Core.gl.createBuffer();
    let aY = new ArrayBuffer(a3.member9294.length * 2);
    let aX = new Uint16Array(aY);
    let a4 = 0;
    for (var aZ = 0; aZ < a3.member9010.length; aZ++) {
        const a2 = a3.member9010[aZ];
        a1[a4++] = a2.x;
        a1[a4++] = a2.y;
        a1[a4++] = a2.z;
        a0[a4 * 4] = (a2.rgba >> 24) & 255;
        a0[a4 * 4 + 1] = (a2.rgba >> 16) & 255;
        a0[a4 * 4 + 2] = (a2.rgba >> 8) & 255;
        a0[a4 * 4 + 3] = a2.rgba & 255;
        a4++;
    }
    rt7Core.gl.bindBuffer(rt7Core.gl.ARRAY_BUFFER, a3.member491);
    rt7Core.gl.bufferData(rt7Core.gl.ARRAY_BUFFER, aW, rt7Core.gl.STATIC_DRAW);
    a3.member9308 = 0;
    for (var aZ = 0; aZ < a3.member9294.length; aZ++) {
        aX[a3.member9308++] = a3.member9294[aZ];
    }
    rt7Core.gl.bindBuffer(rt7Core.gl.ELEMENT_ARRAY_BUFFER, a3.member492);
    rt7Core.gl.bufferData(rt7Core.gl.ELEMENT_ARRAY_BUFFER, aY, rt7Core.gl.STATIC_DRAW);
    aW = undefined;
    a0 = undefined;
    a1 = undefined;
    aY = undefined;
    aX = undefined;
    a3.member9010 = undefined;
    a3.member9294 = undefined;
};
var U = function (aW) {
    rt7Core.member3611.member1630();
    const shader = ShaderManager.getShader(ShaderType.member408.id, new EffectList([EffectType.member109]));
    ShaderManager.bindShader(shader, true);
    rt7Core.gl.lineWidth(1);
    rt7Core.gl.bindBuffer(rt7Core.gl.ARRAY_BUFFER, aW.member491);
    rt7Core.gl.bindBuffer(rt7Core.gl.ELEMENT_ARRAY_BUFFER, aW.member492);
    rt7Core.gl.uniformMatrix4fv(shader.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, C);
    rt7Core.gl.vertexAttribPointer(shader.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, rt7Core.gl.FLOAT, false, n, 0);
    rt7Core.gl.vertexAttribPointer(shader.getAttributeLocation(ShaderElement.member265.id), 4, rt7Core.gl.UNSIGNED_BYTE, false, n, 12);
    rt7Core.gl.drawElements(rt7Core.gl.LINES, aW.member9308, rt7Core.gl.UNSIGNED_SHORT, 0);
    rt7Core.incrementActiveBatchesCount();
    rt7Core.member587();
};
var ab = function (bD) {
    if (bD.member7311.length === 0) {
        return;
    }
    const bb = {
        member9309: new Array(0),
        member9310: new Array(0),
        member9311: new Array(0),
        member9294: new Array(0)
    };
    for (var bI = 0; bI < bD.member7311.length; bI++) {
        var bH = bD.member7311[bI];
        var aW = bH.member3586.member1494();
        const bo = bH.member3586.member1539();
        const bq = bo.member1277();
        var aX;
        for (var bE = 0; bE < bb.member9309.length; bE++) {
            if (bb.member9309[bE].texture === bq) {
                aX = bb.member9309[bE];
            }
        }
        if (aX === undefined) {
            bb.member9309.push({
                texture: bq,
                member1492: {},
                member7311: new Array(0)
            });
            aX = bb.member9309[bb.member9309.length - 1];
        }
        if (aX.member1492[aW] === undefined) {
            const bm = bo.member1285(aW);
            aX.member1492[aW] = {
                member3577: bH.member3586,
                member493: bm.member493 * rt7Core.member3611.member3784,
                member494: bm.member494 * rt7Core.member3611.member3784,
                member495: bm.member495 * rt7Core.member3611.member3784,
                member496: bm.member496 * rt7Core.member3611.member3784,
                member1292: bm.member1292,
                member1293: bm.member1293
            };
        } else {
            bH.member3586.destroy();
        }
        aX.member7311.push(bH);
    }
    for (var bI = 0; bI < bb.member9309.length; bI++) {
        var aX = bb.member9309[bI];
        const bF = new ArrayBuffer(aK * aX.member7311.length * 4);
        const br = new Uint16Array(bF);
        const bG = new Float32Array(bF);
        const bl = 5;
        let bj = 0;
        for (var bE = 0; bE < aX.member7311.length; bE++) {
            var bH = aX.member7311[bE];
            var aW = bH.member3586.member1494();
            const a9 = (bH.member9283 & 1) === 1 ? aX.member1492[aW].member1293 : aX.member1492[aW].member1292;
            const a7 = (bH.member9283 & 1) === 1 ? aX.member1492[aW].member1292 : aX.member1492[aW].member1293;
            const bC = bH.member8994;
            const bt = bH.member8995 + MapConstants.FINE_PER_TILE * 2;
            const bx = bt - (MapConstants.FINE_PER_TILE * a7) / 5;
            const bv = bC + (MapConstants.FINE_PER_TILE * a9) / 5;
            const be = bH.member9284 ? aX.member1492[aW].member495 : aX.member1492[aW].member493;
            const a8 = bH.member9284 ? aX.member1492[aW].member493 : aX.member1492[aW].member495;
            var aZ, aY, a3, a1, a6, a4, a2, a0;
            if (bH.member9283 === 0) {
                aZ = a2 = be;
                aY = a1 = aX.member1492[aW].member496;
                a3 = a6 = a8;
                a0 = a4 = aX.member1492[aW].member494;
            } else if (bH.member9283 === 1) {
                aZ = a3 = be;
                a1 = a4 = aX.member1492[aW].member496;
                a2 = a6 = a8;
                a0 = aY = aX.member1492[aW].member494;
            } else if (bH.member9283 === 2) {
                a3 = a6 = be;
                a0 = a4 = aX.member1492[aW].member496;
                aZ = a2 = a8;
                aY = a1 = aX.member1492[aW].member494;
            } else {
                a6 = a2 = be;
                a0 = aY = aX.member1492[aW].member496;
                aZ = a3 = a8;
                a1 = a4 = aX.member1492[aW].member494;
            }
            bG[bj++] = bC;
            bG[bj++] = bl;
            bG[bj++] = bx;
            br[bj * 2] = a2;
            br[bj * 2 + 1] = a0;
            bj++;
            bG[bj++] = bC;
            bG[bj++] = bl;
            bG[bj++] = bt;
            br[bj * 2] = aZ;
            br[bj * 2 + 1] = aY;
            bj++;
            bG[bj++] = bv;
            bG[bj++] = bl;
            bG[bj++] = bt;
            br[bj * 2] = a3;
            br[bj * 2 + 1] = a1;
            bj++;
            bG[bj++] = bv;
            bG[bj++] = bl;
            bG[bj++] = bx;
            br[bj * 2] = a6;
            br[bj * 2 + 1] = a4;
            bj++;
        }
        const a5 = rt7Core.gl.createBuffer();
        rt7Core.gl.bindBuffer(rt7Core.gl.ARRAY_BUFFER, a5);
        rt7Core.gl.bufferData(rt7Core.gl.ARRAY_BUFFER, bF, rt7Core.gl.STATIC_DRAW);
        var bh = aX.member7311.length * 6;
        if (bh > aS) {
            if (aP !== undefined) {
                rt7Core.gl.deleteBuffer(aP);
            }
            const bB = new ArrayBuffer(bh * 2);
            const bA = new Uint16Array(bB);
            var bh = 0;
            for (var bE = 0; bE < aX.member7311.length; bE++) {
                bA[bh++] = bE * 4 + 0;
                bA[bh++] = bE * 4 + 2;
                bA[bh++] = bE * 4 + 1;
                bA[bh++] = bE * 4 + 0;
                bA[bh++] = bE * 4 + 3;
                bA[bh++] = bE * 4 + 2;
            }
            aS = bh;
            aP = rt7Core.gl.createBuffer();
            rt7Core.gl.bindBuffer(rt7Core.gl.ELEMENT_ARRAY_BUFFER, aP);
            rt7Core.gl.bufferData(rt7Core.gl.ELEMENT_ARRAY_BUFFER, bB, rt7Core.gl.STATIC_DRAW);
        }
        bb.member9294.push(bh);
        bb.member9310.push(a5);
        aX.member7311 = undefined;
    }
    bD.member7311.length = 0;
    for (var bI = 0; bI < bb.member9309.length; bI++) {
        bD.member7311.push({
            member9264: true,
            member9265: bb.member9309[bI],
            member491: bb.member9310[bI],
            member9308: bb.member9294[bI]
        });
    }
};
var aN = function (aW) {
    rt7Core.member3611.member1630();
    rt7Core.setBlendState(true);
    const program = ShaderManager.getShader(ShaderType.member409.id, new EffectList([EffectType.TEXTURE_ATLAS]));
    ShaderManager.bindShader(program, true);
    rt7Core.gl.bindBuffer(rt7Core.gl.ARRAY_BUFFER, aW.member491);
    rt7Core.gl.bindBuffer(rt7Core.gl.ELEMENT_ARRAY_BUFFER, aP);
    const aX = rt7Core.bindTexture(TextureUnits.member393, aW.member9265.texture.getTextureId(), rt7Core.gl.TEXTURE_2D);
    rt7Core.gl.uniform1i(program.getUniformLocation(ShaderElement.member159.id), aX);
    rt7Core.gl.uniformMatrix4fv(program.getUniformLocation(ShaderElement.uProjectionMatrix.id), false, C);
    rt7Core.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, rt7Core.gl.FLOAT, false, aK, 0);
    rt7Core.gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, rt7Core.gl.SHORT, false, aK, 12);
    rt7Core.gl.drawElements(rt7Core.gl.TRIANGLES, aW.member9308, rt7Core.gl.UNSIGNED_SHORT, 0);
    rt7Core.incrementActiveBatchesCount();
    rt7Core.member587();
};
