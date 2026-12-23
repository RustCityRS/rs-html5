// 858 bootstrap.bhk (module 611)
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { SpriteAtlasReference } from '../../graphics/runetek7/materials/sprites/SpriteAtlasReference';
import type { World } from '../../game/runetek5/scene/World';
import type { MapElementType } from '../../game/runetek5/config/meltype/MapElementType';
import type { Client } from '../../../Client';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { RT7Core } from '../../graphics/runetek7/RT7Core';
import { mat4 } from '../../glMatrix/mat4';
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

interface MapCategory {
    categoryId: number;
    elements: MapElement[];
}
interface MapOverlaySquare {
    member9267: number;
    member9279?: number;
    member9280?: number;
    builtLOD: number;
    categories: MapCategory[];
    categoryIndices: Record<number, number | undefined>;
    member9266?: boolean;
    member9281: boolean;
    member9282: number;
}
interface AtlasRegion {
    member3577: SpriteAtlasReference;
    member493: number;
    member494: number;
    member495: number;
    member496: number;
    member1292: number;
    member1293: number;
}
interface AtlasBatch {
    texture: Texture2D;
    member1492: Record<number, AtlasRegion>;
    elements: MapElement[] | undefined;
}

interface OverlayBounds {
    x: number;
    y: number;
    w: number;
    h: number;
}
interface MapFlash {
    remainingFlashLoops: number;
    remainingFlashTics: number;
}
interface MapVertex {
    x: number;
    y: number;
    z: number;
    rgba: number;
    member7775?: number;
}
interface MapElement {
    member9263?: boolean;
    member9264?: boolean;
    member9265?: AtlasBatch;
    elementId?: number;
    elementType?: MapElementType;
    member9271?: boolean;
    member9272?: boolean;
    member9273?: number;
    member9274?: boolean;
    member9275?: SpriteAtlasReference;
    member9276?: SpriteAtlasReference;
    member3586?: SpriteAtlasReference;
    member8994?: number;
    member8995?: number;
    listEntry?: { elementId: number; packedCoord: number };
    member9283?: number;
    member9284?: boolean;
    member9285?: { width: number; length: number };
    member9286?: number;
    member9287?: number;
    member9288?: number;
    member9289?: number;
    member9290?: number;
    member9291?: number;
    member9297?: number;
    member9298?: number;
    vertices?: MapVertex[];
    member9294?: number[];
    member491?: WebGLBuffer;
    member492?: WebGLBuffer;
    member9308?: number;
}

export class MapOverlayManager {
    static defaultFlashTics: number;
    static defaultFlashLoops: number;
    static TEXT_SIZE_SMALL: number;
    static TEXT_SIZE_MEDIUM: number;
    static TEXT_SIZE_LARGE: number;

    static changeMainState(aX: number, aW: number) {
        MapOverlayManager.clearMapOverlays();
    }

    static isLoaded() {
        return k && Z;
    }

    static setDisableElements(aW: boolean) {
        aM = aW;
    }

    static getDisableElements() {
        return aM;
    }

    static setDisableElement(aW: number, aX: boolean) {
        ar[aW] = aX;
    }

    static getDisableElement(aW: number) {
        if (ar[aW] === undefined || ar[aW] === true) {
            return true;
        }
        return false;
    }

    static setDisableElementCategory(aW: number, aX: boolean) {
        aE[aW] = aX;
    }

    static getDisableElementCategory(aW: number) {
        if (aE[aW] === undefined || aE[aW] === true) {
            return true;
        }
        return false;
    }

    static setCategoryPriority(aW: number, aX: number) {
        if (aL[aW] === undefined) {
            i(aW, aX);
        } else {
            T[aL[aW]].priority = aX;
        }
    }

    static getCategoryPriority(aW: number) {
        if (aL[aW] === undefined) {
            throw new Error('1610 ');
        }
        return T[aL[aW]].priority;
    }

    static setTextFontIDSmall(fontId: number) {
        textFontIDSmall = fontId;
    }

    static getTextFontIDSmall(): number | undefined {
        return textFontIDSmall;
    }

    static setTextFontIDMedium(fontId: number) {
        textFontIDMedium = fontId;
    }

    static getTextFontIDMedium(): number | undefined {
        return textFontIDMedium;
    }

    static setTextFontIDLarge(fontId: number) {
        textFontIDLarge = fontId;
    }

    static getTextFontIDLarge(): number | undefined {
        return textFontIDLarge;
    }

    static setFlashLoops(_flashLoops: number) {
        flashLoops = _flashLoops < 1 ? MapOverlayManager.defaultFlashLoops : _flashLoops;
    }

    static setFlashTics(_flashTics: number) {
        flashTics = _flashTics < 1 ? MapOverlayManager.defaultFlashTics : _flashTics;
    }

    static setPerpetualFlash(_perpetualFlash: boolean) {
        perpetualFlash = _perpetualFlash;
    }

    static stopCurrentFlashes() {
        elementFlashes.length = 0;
        elementCategoryFlashes.length = 0;
    }

    static setDisableTextSize(aX: number, aW: boolean) {
        if (aX === MapOverlayManager.TEXT_SIZE_SMALL) {
            aO = aW;
        } else if (aX === MapOverlayManager.TEXT_SIZE_MEDIUM) {
            h = aW;
        } else if (aX === MapOverlayManager.TEXT_SIZE_LARGE) {
            z = aW;
        }
    }

    static getDisableTextSize(aW: number) {
        if (aW === MapOverlayManager.TEXT_SIZE_SMALL) {
            return aO;
        } else if (aW === MapOverlayManager.TEXT_SIZE_MEDIUM) {
            return h;
        } else if (aW === MapOverlayManager.TEXT_SIZE_LARGE) {
            return z;
        }
    }

    static setDisableType(aX: number, aW: boolean) {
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

    static getDisableType(aW: number) {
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

    static init(gameClient: typeof Client) {
        client = gameClient;

        configProvider = client.configProvider;

        rt7Core = client.rt7Core;
        i(al, -3);
        i(ap, -2);
        i(r, -1);
        c = true;
        RGBAImage.member1501(aF);
    }

    static clearMapOverlays() {
        for (let aX = 0; aX < ao.length; aX++) {
            const aY = ao[aX];
            for (let aZ = 0; aZ < aY.categories.length; aZ++) {
                const a1 = aY.categories[aZ].elements;
                for (let aW = 0; aW < a1.length; aW++) {
                    const a0 = a1[aW];
                    if (a0.member3586 !== undefined) {
                        a0.member3586.destroy();
                    }
                    a0.member9275?.destroy();
                    a0.member9276?.destroy();
                    if (a0.member9263 !== undefined) {
                        rt7Core.gl.deleteBuffer(a0.member491);
                        rt7Core.gl.deleteBuffer(a0.member492);
                    }
                    if (a0.member9264 !== undefined) {
                        rt7Core.gl.deleteBuffer(a0.member491);
                        for (const region of Object.values(a0.member9265.member1492)) {
                            region.member3577.destroy();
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

    static mainDraw(aX: number, aZ: World, a9: OverlayBounds, a1: number, a0: number) {
        let aW: MapOverlaySquare;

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
        mat4.set(aZ.getViewMatrix(), aj);
        mat4.set(aZ.getViewProjectionMatrix(), C);

        for (let a7 = 0; a7 < ao.length; a7++) {
            aW = ao[a7];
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
            for (let a7 = 0; a7 < ao.length; a7++) {
                aW = ao[a7];
                const aY = aW.categoryIndices[a2];
                if (aY !== undefined) {
                    y(a2, aW.categories[aY].elements, aW.member9266, a8);
                }
            }
        }
        client.rt7Core.pushDebugEvent('MapOverlayManager end');
    }

    static setWorld(aW: World) {
        MapOverlayManager.clearMapOverlays();
        ai = aW;
        O = ((ai.getMaxSquareX() + 1) << 8) | (ai.getMaxSquareZ() + 1);
        A(O, LODLevel.WORLDMAP_HIGH);
    }

    static mainLogic() {
        let bj: number;
        let bh: number;
        let aZ: MapFlash;

        if (ai === undefined) {
            return;
        }
        if (!k && !o()) {
            return;
        }
        const a5 = ai.getMapSquareQueue();
        for (let bt = 0; bt < a5.length; bt++) {
            const a3 = a5[bt];
            const be = a3.square;
            const bq = (be.getSquareX() << 8) | be.getSquareZ();

            if (V[bq] !== undefined) {
                ao[V[bq]].builtLOD = be.getBuiltLOD();
            } else {
                const br = be.member4718();
                if (br === null) {
                    continue;
                }
                const a6 = br.getLocations();
                if (a6 === null) {
                    continue;
                }
                A(bq, be.getBuiltLOD(), a3.fineX, a3.fineZ);
                for (let a9 = 0; a9 < a6.length; a9++) {
                    const aW = a6[a9];
                    let a2 = a3.fineX + aW.x * MapConstants.FINE_PER_TILE;
                    let a1 = a3.fineZ + aW.z * MapConstants.FINE_PER_TILE;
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
                        }
                        if (aW.shape === LocShape.WALL_SQUARECORNER) {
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
                        }
                    }
                    const mapElement = aW.config.getMapElement();
                    if (mapElement !== -1) {
                        I.push({
                            member9267: bq,
                            member9278: {
                                member8994: a2,
                                member8995: a1,
                                elementId: mapElement
                            }
                        });
                    }
                }
            }
            a5.splice(bt, 1);
            bt--;
        }
        if (I.length !== 0) {
            for (let bt = 0; bt < I.length; bt++) {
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
                        const bl = ao[a4].categoryIndices[ap];
                        const bb = ao[a4].categories[bl];
                        if (bb !== undefined) {
                            ab(bb);
                        }
                    }
                }
            }
        }
        b();
        for (const id in elementFlashes) {
            aZ = elementFlashes[id];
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
            aZ = elementCategoryFlashes[id];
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

    static worldToScreen(aX: number, aY: number, aW: number) {
        aw[0] = aX;
        aw[1] = aY;
        aw[2] = aW;
        ScreenSpace.member8220(aw, ai);
        return {
            x: E.x + ((aw[0] + 1) * E.w) / 2,
            y: E.y + ((aw[1] + 1) * E.h) / 2
        };
    }

    static screenToWorld(aX: number, aW: number, aY: number) {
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

    static member9101(aX: number, aW: number, aY: number) {
        const aZ = MapOverlayManager.screenToWorld(aX, aW, aY);
        if (aZ === undefined) {
            return undefined;
        }
        return ai.getCurrentWorldMapArea().member6086(new CoordGrid(aZ));
    }

    static member9302(aZ: number, aY: number, aX: MapElementType[]) {
        for (let aW = 0; aW < a.length; aW++) {
            const a0 = a[aW];
            if (a0.member9271 && a0.elementType !== undefined) {
                aX[aX.length] = a0.elementType;
            }
        }
        return true;
    }

    static flashElement(element: number) {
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

    static flashElementCategory(category: number) {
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

    static firstMapElement() {
        X = 0;
        return MapOverlayManager.nextMapElement();
    }

    static nextMapElement() {
        return G[X++];
    }

    static findNearestElement(be: MapElementType, a8: CoordGrid) {
        const elementId = be.getID();
        const categoryId = be.getCategory();
        let aX = Number.MAX_VALUE;
        const displayCoord = ai.getCurrentWorldMapArea().getDisplayCoord(a8);
        const a3 = displayCoord.x * MapConstants.FINE_PER_TILE;
        const aZ = displayCoord.z * MapConstants.FINE_PER_TILE;
        let a9 = undefined;
        for (let a7 = 0; a7 < ao.length; a7++) {
            const aW = ao[a7];
            const a2 = aW.categoryIndices[categoryId];
            if (a2 !== undefined) {
                const a1 = aW.categories[a2].elements;
                for (let a6 = 0; a6 < a1.length; a6++) {
                    const bb = a1[a6];
                    if (bb.elementId === elementId) {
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
let client: typeof Client;

let configProvider: typeof ConfigProvider;

let rt7Core: typeof RT7Core;
const r = 999999;
const al = 999998;
const ap = 999997;
const g = 0;
const Q = 1;
const aQ = 2;
MapOverlayManager.defaultFlashTics = 50;
MapOverlayManager.defaultFlashLoops = 3;
const aa = 24;
const ak = 16776960;
const e = 0;
const F = 96;
const Y = 5;
const aU = 1.2;
const s = 2;
MapOverlayManager.TEXT_SIZE_SMALL = 0;
MapOverlayManager.TEXT_SIZE_MEDIUM = 1;
MapOverlayManager.TEXT_SIZE_LARGE = 2;
const n = 3 * 4 + 4 * 1;
const aK = 3 * 4 + 2 * 2;
let aS = 0;
let aP: WebGLBuffer | undefined = undefined;
const S = {
    x: 0,
    y: 0
};
const aG = {
    x: 0,
    y: 0
};
const aw = new Float32Array(3);

const av = new Float32Array(4);

const E = {
    x: 0,
    y: 0,
    w: 0,
    h: 0
};
const aj = mat4.identity();
const C = mat4.identity();
const az = mat4.create();
const M = new Float32Array(4);
const H = new Float32Array(4);
const j: number[] = [];
let k = false;
let Z = false;

let ai: World | undefined = undefined;
let O: number | undefined = undefined;
const I: { member9267: number; member9278: MapElement }[] = [];
const ao: MapOverlaySquare[] = [];
let V: Record<string, number | undefined> = {};
let aM = true;
const ar: Record<string, boolean | undefined> = {};
const aE: { [category: number]: boolean | undefined; length?: number } = {};
const aq: Record<string, boolean | undefined> = {};

function P(aW: number) {
    if (aq[aW] === undefined || aq[aW] === false) {
        return false;
    }
    return true;
}
const T: { type: number; priority: number }[] = [];
const aL: Record<string, number | undefined> = {};
let c = false;
let textFontIDSmall: number | undefined;
let textFontIDMedium: number | undefined;
let textFontIDLarge: number | undefined;
const a: MapElement[] = [];
const elementFlashes: MapFlash[] = [];
const elementCategoryFlashes: MapFlash[] = [];
let flashLoops = MapOverlayManager.defaultFlashLoops;
let flashTics = MapOverlayManager.defaultFlashTics;
let perpetualFlash = false;
let X = 0;
const G: { elementId: number; packedCoord: number }[] = [];
let aO = false;
let h = false;
let z = false;

function aF() {
    if (ai === undefined) {
        return true;
    } else {
        return false;
    }
}

function y(aZ: number, a1: MapElement[], aX: boolean, aY?: MapFlash) {
    if (!aX && !MapOverlayManager.getDisableElementCategory(aZ)) {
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
                aY = elementFlashes[a0.elementId];
            }
            W(a0, aY);
        }
    }
}
function N(aW: MapElement) {
    if (aW.elementType !== undefined) {
        if (!MapOverlayManager.getDisableElement(aW.elementType.getID())) {
            return false;
        }
        if (aW.elementType.isVisible() === true) {
            if (aW.elementType.getText() !== undefined) {
                if (aW.elementType.getTextSize() === MapOverlayManager.TEXT_SIZE_SMALL && aO) {
                    return false;
                } else if (aW.elementType.getTextSize() === MapOverlayManager.TEXT_SIZE_MEDIUM && h) {
                    return false;
                } else if (aW.elementType.getTextSize() === MapOverlayManager.TEXT_SIZE_LARGE && z) {
                    return false;
                }
            }
            return true;
        } else {
            return false;
        }
    }
    return true;
}
function m(aW: MapElement) {
    if (aW.member9271) {
        a[a.length] = aW;
    }
}
function W(bE: MapElement, bv?: MapFlash) {
    let a6: number;
    let a0: MapElementType;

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
        if (bE.elementId !== undefined) {
            an(bE.member8994, 0, bE.member8995);
            let a9 = bE.member3586.member1539();
            let a8 = a9.member1285(bE.member3586.member1494());
            let a2 = S.x + a8.member1295.left;
            let bm = S.y + a8.member1295.top;
            if (bE.elementType !== undefined) {
                const horizontalAlignment = bE.elementType.getHorizontalAlignment();
                if (horizontalAlignment === MapElementHorizontalAlignment.member6015) {
                    a2 -= a8.member1292;
                } else if (horizontalAlignment === MapElementHorizontalAlignment.member6016) {
                    a2 -= a8.member1292 / 2;
                } else if (horizontalAlignment === MapElementHorizontalAlignment.member6017) {
                }
                const verticalAlignment = bE.elementType.getVerticalAlignment();
                if (verticalAlignment === MapElementVerticalAlignment.member8975) {
                } else if (verticalAlignment === MapElementVerticalAlignment.member8976) {
                    bm -= a8.member1293 / 2;
                } else if (verticalAlignment === MapElementVerticalAlignment.member8977) {
                    bm -= a8.member1293;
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
                if (bv.remainingFlashTics > flashTics / 2) {
                    a6 = ((flashTics - bv.remainingFlashTics) * 2) / flashTics;
                } else {
                    a6 = (bv.remainingFlashTics * 2) / flashTics;
                }
                const a4 = e + (F - e) * a6;
                const bB = (ak << 8) | (a4 & 255);
                for (let bF = 0; bF < Y; bF++) {
                    const a3 = aU + (bF / (Y - 1)) * (s - aU);
                    const bC = a5 * a3 * 0.5;
                    let aX = S.x;
                    let bA = S.y;
                    if (bE.elementType !== undefined) {
                        const horizontalAlignment1 = bE.elementType.getHorizontalAlignment();
                        if (horizontalAlignment1 === MapElementHorizontalAlignment.member6015) {
                            aX -= a8.member1292 / 2;
                        } else if (horizontalAlignment1 === MapElementHorizontalAlignment.member6016) {
                        } else if (horizontalAlignment1 === MapElementHorizontalAlignment.member6017) {
                            aX -= a8.member1292 / 2;
                        }
                        const verticalAlignment1 = bE.elementType.getVerticalAlignment();
                        if (verticalAlignment1 === MapElementVerticalAlignment.member8975) {
                            bA -= a8.member1293 / 2;
                        } else if (verticalAlignment1 === MapElementVerticalAlignment.member8976) {
                        } else if (verticalAlignment1 === MapElementVerticalAlignment.member8977) {
                            bA += a8.member1293 / 2;
                        }
                    }
                    rt7Core.guiManager.member3769(aX, bA, bC, aa, bB, false);
                }
            }
            rt7Core.guiManager.member3598(
                a2,
                bm,
                bt,
                bq,
                4294967295,
                a8.member493,
                a8.member494,
                a8.member495,
                a8.member496,
                a9.getTexture2D(),
                false
            );
            if (bv !== undefined && bE.member9276 !== undefined && bE.member9276.isLoaded()) {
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
                if (bE.elementType !== undefined) {
                    const horizontalAlignment2 = bE.elementType.getHorizontalAlignment();
                    if (horizontalAlignment2 === MapElementHorizontalAlignment.member6015) {
                        bb -= a1.member1292;
                    } else if (horizontalAlignment2 === MapElementHorizontalAlignment.member6016) {
                        bb -= a1.member1292 / 2;
                    } else if (horizontalAlignment2 === MapElementHorizontalAlignment.member6017) {
                    }
                    const verticalAlignment2 = bE.elementType.getVerticalAlignment();
                    if (verticalAlignment2 === MapElementVerticalAlignment.member8975) {
                    } else if (verticalAlignment2 === MapElementVerticalAlignment.member8976) {
                        bx -= (a1.member1293 / 2 + a8.member1293) / 2;
                    } else if (verticalAlignment2 === MapElementVerticalAlignment.member8977) {
                        bx -= (a1.member1293 + a8.member1293) / 2;
                    }
                }
                const aY = bb + a1.member1292;
                const bG = bx + a1.member1293;
                rt7Core.guiManager.member3598(
                    bb,
                    bx,
                    aY,
                    bG,
                    bo,
                    a1.member493,
                    a1.member494,
                    a1.member495,
                    a1.member496,
                    br.getTexture2D(),
                    false
                );
            }
        }
    }
    if (bE.elementType !== undefined && bE.elementType.getText() !== undefined) {
        a0 = bE.elementType;
        an(bE.member8994 + a0.getOffsetX(), 0, bE.member8995 + a0.getOffsetZ());
        let fontId: number | undefined;
        if (a0.getTextSize() === MapOverlayManager.TEXT_SIZE_SMALL) {
            fontId = textFontIDSmall;
        } else if (a0.getTextSize() === MapOverlayManager.TEXT_SIZE_MEDIUM) {
            fontId = textFontIDMedium;
        } else if (a0.getTextSize() === MapOverlayManager.TEXT_SIZE_LARGE) {
            fontId = textFontIDLarge;
        }
        const bl = fontId === undefined ? undefined : client.fontProvider.member3610(fontId);
        if (bl === undefined || bl === null) {
            return;
        }
        const aW = FontRenderer.member3583(a0.getText(), undefined, 0, bl, null);
        const aZ = FontRenderer.member3584(a0.getText(), undefined, bl, null);
        if (a5 === 0) {
            S.y += aW / 2;
        } else {
            S.y -= a5 / 2;
        }
        const bh = S.x - aZ / 2 - 5;
        const be = S.y - aW - 2;
        if (a0.getLabelFillColour() !== 0) {
            rt7Core.guiManager.member3767(bh, be, aZ + 10, aW + 1, a0.getLabelFillColour(), false);
        }
        if (a0.getLabelOutlineColour() !== 0) {
            rt7Core.guiManager.member3771(bh, be, aZ + 10, aW + 1, 1, a0.getLabelOutlineColour(), false);
        }
        let bD = a0.getTextColour();
        if (bE.member9274 && a0.getHoverTextColour() !== -1) {
            bD = a0.getHoverTextColour();
        }
        FontRenderer.member3575(
            a0.getText(),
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
    if (bE.elementType !== undefined && bE.elementType.getPolygon() !== undefined) {
        a0 = bE.elementType;
        const bj = a0.getPolygon();
        j.length = bj.vertices.length;
        for (let bF = 0; bF < j.length; bF += 2) {
            an(bj.vertices[bF] + bE.member8994, 0, bj.vertices[bF + 1] + bE.member8995);
            j[bF] = S.x;
            j[bF + 1] = S.y;
        }
        rt7Core.guiManager.member3768(j, bj.triangleIndices, bj.fillColour, false);
        for (let bF = 0; bF < j.length - 2; bF += 2) {
            rt7Core.guiManager.member3773(j[bF], j[bF + 1], j[bF + 2], j[bF + 3], 1, bj.edgeColours[bj.edgeColourIndices[bF / 2]], false);
        }
        rt7Core.guiManager.member3773(
            j[j.length - 2],
            j[j.length - 1],
            j[0],
            j[1],
            1,
            bj.edgeColours[bj.edgeColourIndices[j.length / 2 - 1]],
            false
        );
    }
}
function o() {
    const aX = ai.getWorldMapLabels();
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
                        elementId: aZ.mapElementId
                    }
                });
            }
        }
    }
    return true;
}
function A(aZ: number, aY: number, aX?: number, aW?: number) {
    V[aZ] = ao.length;
    ao[ao.length++] = {
        member9267: aZ,
        member9279: aX,
        member9280: aW,
        builtLOD: aY,
        categories: new Array<MapCategory>(),
        categoryIndices: {},
        member9281: false,
        member9282: 0
    };
}
function L(aZ: number, aW: number, aX: MapElement) {
    const aY = V[aZ];
    let a1 = ao[aY].categoryIndices[aW];
    if (a1 === undefined) {
        a1 = ao[aY].categories.length;
        ao[aY].categoryIndices[aW] = a1;
        ao[aY].categories[a1] = {
            categoryId: aW,
            elements: new Array<MapElement>()
        };
    }
    if (aW === al) {
        if (ao[aY].categories[a1].elements.length === 0) {
            ao[aY].categories[a1].elements.push({
                vertices: new Array<MapVertex>(),
                member9294: new Array<number>(),
                member9263: true,
                member9272: false
            });
        }
        const a0 = ao[aY].categories[a1].elements[0];
        aT(a0, aX);
    } else {
        ao[aY].categories[a1].elements.push(aX);
        if (aW === ap && --ao[aY].member9282 === 0) {
            ab(ao[aY].categories[a1]);
        }
    }
    if (aL[aW] === undefined) {
        i(aW, 0);
    }
    if (aX.listEntry !== undefined) {
        G.push(aX.listEntry);
        aX.listEntry = undefined;
    }
}
function i(aW: number, aX: number) {
    aL[aW] = T.length;
    T.push({
        type: aW,
        priority: aX
    });
    c = true;
}
function loadMapElement(a1: MapElement) {
    let a0: number | undefined;

    if (a1.elementId !== undefined) {
        const configType = configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, a1.elementId);
        if (configType === null) {
            return null;
        }
        a0 = configType.graphic;
        let a2 = configType.hoverGraphic;
        let a3 = configType.getWorldMapGraphic();
        if (configType.hasMultiMel()) {
            const aX = configType.getMultiMel();
            if (aX === null) {
                return null;
            }
            if (aX === undefined || !aX.isVisible()) {
                return;
            }
            a0 = aX.graphic;
            a2 = aX.hoverGraphic;
            a3 = aX.getWorldMapGraphic();
        }
        if (!configType.getWorldMap()) {
            return undefined;
        }
        a1.elementType = configType;
        if (a0 !== -1) {
            a1.member3586 = RGBAImage.member1491(a0);
        }
        if (a2 !== -1) {
            a1.member9275 = RGBAImage.member1491(a2);
        }
        if (a3 !== -1) {
            a1.member9276 = RGBAImage.member1491(a3);
        }
        if (configType.getRandomPosition()) {
            const coordGrid = new CoordGrid(0, a1.member8994 / MapConstants.FINE_PER_TILE, a1.member8995 / MapConstants.FINE_PER_TILE);
            a1.listEntry = {
                elementId: a1.elementId,
                packedCoord: coordGrid.pack()
            };
        }
        const category = configType.getCategory();
        aq[category] = true;
        return category;
    } else if (a1.member9273 !== undefined) {
        const aW = configProvider.getConfigType(Js5ConfigGroup.MSITYPE.groupId, a1.member9273);
        if (aW === null) {
            return null;
        }
        a0 = aW.graphic;
        if (a0 === undefined || a0 === -1) {
            console.log('MapOverlayManager.loadMapElement - Cannot load MSI type element, invalid sprite ID');
            return undefined;
        }
        if (a1.member9285 !== undefined) {
            if (!aW.resize || (a1.member9285.width === 1 && a1.member9285.length === 1)) {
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
}
function x(a5: number) {
    const aZ = (a5 >> 8) & 255;
    const aY = a5 & 255;
    const a1 = V[a5];
    const a3 = ao[a1].categoryIndices[al];
    const aW = ao[a1].categories[a3].elements;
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
}
function an(aX: number, aY: number, aW: number) {
    av[0] = C[0] * aX + C[4] * aY + C[8] * aW + C[12];
    av[1] = C[1] * aX + C[5] * aY + C[9] * aW + C[13];
    av[3] = C[3] * aX + C[7] * aY + C[11] * aW + C[15];
    S.x = E.x + ((av[0] / av[3] + 1) * E.w) / 2;
    S.y = E.y + ((-av[1] / av[3] + 1) * E.h) / 2;
}
function au(aW: { priority: number }, aX: { priority: number }) {
    return aW.priority - aX.priority;
}
function v() {
    T.sort(au);
    for (let aW = 0; aW < T.length; aW++) {
        aL[T[aW].type] = aW;
    }
}
function b() {
    const aZ = aG.x - E.x;
    const aY = aG.y - E.y;
    for (let aW = 0; aW < a.length; aW++) {
        const aX = a[aW];
        if (aX.member9274) {
            if (!aX.member9271) {
                aX.member9271 = true;
                client.scriptRunner.runMouseTrigger(
                    ClientTriggerType.WORLDMAPELEMENTMOUSEOVER,
                    aX.elementId,
                    aX.elementType.getCategory(),
                    aZ,
                    aY
                );
            }
            if (aX.member9271) {
                client.scriptRunner.runMouseTrigger(
                    ClientTriggerType.WORLDMAPELEMENTMOUSEREPEAT,
                    aX.elementId,
                    aX.elementType.getCategory(),
                    aZ,
                    aY
                );
            }
        } else if (aX.member9271) {
            aX.member9271 = false;
            client.scriptRunner.runMouseTrigger(
                ClientTriggerType.WORLDMAPELEMENTMOUSELEAVE,
                aX.elementId,
                aX.elementType.getCategory(),
                aZ,
                aY
            );
        }
    }
}
function aT(aY: MapElement, a1: MapElement) {
    let a0: number, aZ: number;
    for (let aX = 0; aX < aY.vertices.length; aX++) {
        if (a1.member9290 !== aY.vertices[aX].member7775) {
            continue;
        }
        const aW = aY.vertices[aX].x;
        const a2 = aY.vertices[aX].z;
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
        a0 = aY.vertices.length;
        aY.vertices.push({
            x: a1.member9286,
            y: 0,
            z: a1.member9287,
            rgba: a1.member9290
        });
    }
    if (aZ === undefined) {
        aZ = aY.vertices.length;
        aY.vertices.push({
            x: a1.member9288,
            y: 0,
            z: a1.member9289,
            rgba: a1.member9290
        });
    }
    aY.member9294.push(a0);
    aY.member9294.push(aZ);
}
function B(a3: MapElement) {
    a3.member9272 = true;
    if (a3.vertices.length === 0) {
        return;
    }
    a3.member491 = rt7Core.gl.createBuffer();
    let aW = new ArrayBuffer(n * a3.vertices.length);
    let a0 = new Uint8Array(aW);
    let a1 = new Float32Array(aW);
    a3.member492 = rt7Core.gl.createBuffer();
    let aY = new ArrayBuffer(a3.member9294.length * 2);
    let aX = new Uint16Array(aY);
    let a4 = 0;
    for (let aZ = 0; aZ < a3.vertices.length; aZ++) {
        const a2 = a3.vertices[aZ];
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
    for (let aZ = 0; aZ < a3.member9294.length; aZ++) {
        aX[a3.member9308++] = a3.member9294[aZ];
    }
    rt7Core.gl.bindBuffer(rt7Core.gl.ELEMENT_ARRAY_BUFFER, a3.member492);
    rt7Core.gl.bufferData(rt7Core.gl.ELEMENT_ARRAY_BUFFER, aY, rt7Core.gl.STATIC_DRAW);
    aW = undefined;
    a0 = undefined;
    a1 = undefined;
    aY = undefined;
    aX = undefined;
    a3.vertices = undefined;
    a3.member9294 = undefined;
}
function U(aW: MapElement) {
    rt7Core.guiManager.member1630();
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
}
function ab(bD: { elements: MapElement[] }) {
    let bH: MapElement;
    let aW: number | undefined;
    let aX: AtlasBatch;
    let aZ;
    let aY;
    let a3;
    let a1;
    let a6;
    let a4;
    let a2;
    let a0;
    let bh: number;

    if (bD.elements.length === 0) {
        return;
    }
    const bb = {
        member9309: new Array<AtlasBatch>(),
        member9310: new Array<WebGLBuffer>(),
        member9311: new Array<WebGLBuffer>(),
        member9294: new Array<number>()
    };
    for (let bI = 0; bI < bD.elements.length; bI++) {
        bH = bD.elements[bI];
        aW = bH.member3586.member1494();
        const bo = bH.member3586.member1539();
        const bq = bo.getTexture2D();

        for (let bE = 0; bE < bb.member9309.length; bE++) {
            if (bb.member9309[bE].texture === bq) {
                aX = bb.member9309[bE];
            }
        }
        if (aX === undefined) {
            bb.member9309.push({
                texture: bq,
                member1492: {},
                elements: new Array<MapElement>()
            });
            aX = bb.member9309[bb.member9309.length - 1];
        }
        if (aX.member1492[aW] === undefined) {
            const bm = bo.member1285(aW);
            aX.member1492[aW] = {
                member3577: bH.member3586,
                member493: bm.member493 * rt7Core.guiManager.member3784,
                member494: bm.member494 * rt7Core.guiManager.member3784,
                member495: bm.member495 * rt7Core.guiManager.member3784,
                member496: bm.member496 * rt7Core.guiManager.member3784,
                member1292: bm.member1292,
                member1293: bm.member1293
            };
        } else {
            bH.member3586.destroy();
        }
        aX.elements.push(bH);
    }
    for (let bI = 0; bI < bb.member9309.length; bI++) {
        aX = bb.member9309[bI];
        const bF = new ArrayBuffer(aK * aX.elements.length * 4);
        const br = new Uint16Array(bF);
        const bG = new Float32Array(bF);
        const bl = 5;
        let bj = 0;
        for (let bE = 0; bE < aX.elements.length; bE++) {
            bH = aX.elements[bE];
            aW = bH.member3586.member1494();
            const a9 = (bH.member9283 & 1) === 1 ? aX.member1492[aW].member1293 : aX.member1492[aW].member1292;
            const a7 = (bH.member9283 & 1) === 1 ? aX.member1492[aW].member1292 : aX.member1492[aW].member1293;
            const bC = bH.member8994;
            const bt = bH.member8995 + MapConstants.FINE_PER_TILE * 2;
            const bx = bt - (MapConstants.FINE_PER_TILE * a7) / 5;
            const bv = bC + (MapConstants.FINE_PER_TILE * a9) / 5;
            const be = bH.member9284 ? aX.member1492[aW].member495 : aX.member1492[aW].member493;
            const a8 = bH.member9284 ? aX.member1492[aW].member493 : aX.member1492[aW].member495;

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
        bh = aX.elements.length * 6;
        if (bh > aS) {
            if (aP !== undefined) {
                rt7Core.gl.deleteBuffer(aP);
            }
            const bB = new ArrayBuffer(bh * 2);
            const bA = new Uint16Array(bB);
            bh = 0;
            for (let bE = 0; bE < aX.elements.length; bE++) {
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
        aX.elements = undefined;
    }
    bD.elements.length = 0;
    for (let bI = 0; bI < bb.member9309.length; bI++) {
        bD.elements.push({
            member9264: true,
            member9265: bb.member9309[bI],
            member491: bb.member9310[bI],
            member9308: bb.member9294[bI]
        });
    }
}
function aN(aW: MapElement) {
    rt7Core.guiManager.member1630();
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
}
