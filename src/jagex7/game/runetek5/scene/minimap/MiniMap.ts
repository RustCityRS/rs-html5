// 858 bootstrap.ge (module 587)
import { CoordFine } from '../../../shared/movement/CoordFine';
import { ViewTransforms } from '../../../../graphics/view/ViewTransforms';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { ViewCamera } from '../../../../graphics/view/ViewCamera';
import { quat4 } from '../../../../glMatrix/quat4';
import { MapConstants } from '../../../../constants/MapConstants';
import { MapSquareConstants } from '../MapSquareConstants';
import { Js5ConfigGroup } from '../../config/Js5ConfigGroup';
import { LODLevel } from '../../lod/LODLevel';
import { ShaderManager } from '../../../../graphics/runetek7/materials/shaders/ShaderManager';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { LODConstants } from '../../lod/LODConstants';
import { LocShape } from '../../config/loctype/LocShape';
import { MapElementHorizontalAlignment } from '../../config/meltype/MapElementHorizontalAlignment';
import { MapElementVerticalAlignment } from '../../config/meltype/MapElementVerticalAlignment';
export function MiniMap(V) {
    const aA = {} as {
        member8978: number;
        member8979: () => any;
        member8980: () => void;
        member8981: () => any;
        destroy: () => void;
        member8985: (aE?: any, aD?: any) => void;
        mainDraw: (aF?: any, aG?: any, aJ?: any, aH?: any, aE?: any) => any;
        member9001: (aI?: any, aH?: any, aF?: any) => void;
        member9008: (aG?: any, aI?: any, aH?: any, aE?: any, aJ?: any, aF?: any, aD?: any) => void;
        member9009: (aE?: any, aH?: any, aG?: any) => void;
        member9015: (aO?: any, aD?: any, aJ?: any, aF?: any, aH?: any) => void;
        member9016: (aD?: any, aG?: any, aJ?: any) => void;
        member9017: (aG?: any, aF?: any) => boolean;
    };
    aA.member8978 = 4;
    const ar = 1;
    const ak = 512;
    const K = false;
    const ag = true;
    const X = true;
    const v = true;
    const k = {
        member2022: 0,
        member2023: 0,
        b: 0,
        a: 0
    };
    const ai = true;
    const Z = true;
    const y = false;
    const at = false;
    const G = false;
    const aj = false;
    let af = false;
    const U = true;
    let gl;
    let configProvider;
    let B;
    let i;
    let az, ax;
    let aw;
    let E;
    aA.member8979 = function () {
        return E.getColorTexture();
    };
    let coordFine = undefined;
    let S = undefined;
    let Q;
    let r, ao;
    let o, al;
    let ac, b;
    let g, F;
    let c = undefined;
    let s;
    let D = true;
    let C = false;
    aA.member8980 = function () {
        M(B);
    };
    const Y = false;
    const j = new Array();
    const av = new Array();
    const m = 100;
    let R;
    aA.member8981 = function () {
        return R.getColorTexture();
    };
    const h = new CoordFine();
    let e = 0;
    const viewTransforms = new ViewTransforms(mat4.identity(), mat4.identity(), vec3.create(), vec3.create());
    const ay = mat4.identity();
    const N = mat4.identity();
    const J = ViewCamera();
    const ae = new Float32Array(3),
        au = new Float32Array(3),
        x = quat4.create(),
        ad = new Float32Array(4);
    const ap = mat4.create();
    const t = {
        x: 0,
        y: 0
    };
    const P = new Array(0);
    const aa = new Float32Array([1, 0, 0]),
        A = new Float32Array([0, 0, 1]);
    const aq = function (aE, aF) {
        let aD = Math.ceil(Math.max(aE, aF) / (MapConstants.TILES_PER_SQUARE * aA.member8978));
        aD = Math.ceil(Math.sqrt(aD * aD + aD * aD));
        return aD + 1;
    };
    const H = new Array();
    const W = new Array();
    if (V.rt7Core !== undefined && V.configProvider !== undefined && V.member8982 !== undefined && V.member8983 !== undefined) {
        gl = V.rt7Core;
        configProvider = V.configProvider;
        az = V.member8982;
        ax = V.member8983;
        aw = V.member8984;
        B = aq(az, ax);
        i = B * MapConstants.TILES_PER_SQUARE * aA.member8978;
        s = i;
        E = gl.createTexture(i, i, true, false, false);
        E.incRefCount();
        R = gl.createTexture(az, ax, true, true, false);
        R.incRefCount();
    } else {
        throw new Error('1143 ');
    }
    aA.destroy = function () {
        E.decRefCount();
        R.decRefCount();
        if (c !== undefined) {
            c.decRefCount();
        }
    };
    aA.member8985 = function (aE, aD) {
        if (aE === az && aD === ax) {
            return;
        }
        viewTransforms.member3437();
        az = aE;
        ax = aD;
        R.decRefCount();
        R = gl.createTexture(az, ax, true, true, false);
        R.incRefCount();
        const aF = aq(az, ax);
        if (aF !== B) {
            M(aF);
        }
    };
    aA.mainDraw = function (aF, aG, aJ, aH, aE) {
        if (!h.equals(aG)) {
            viewTransforms.member3437();
        }
        if (h.level !== aG.level) {
            af = true;
        }
        h.set(aG);
        e = aJ;
        if (coordFine !== undefined) {
            var aI = Math.abs(aG.position[0] - coordFine.position[0]);
            var aD = Math.abs(aG.position[2] - coordFine.position[2]);
            if (
                aG.level !== coordFine.level ||
                aI > MapConstants.FINE_PER_SQUARE ||
                aD > MapConstants.FINE_PER_SQUARE ||
                coordFine.level !== aG.level
            ) {
                M(B);
            }
        }
        if (S !== undefined) {
            var aI = Math.abs(aG.position[0] - S.position[0]) / MapConstants.FINE_PER_TILE;
            var aD = Math.abs(aG.position[2] - S.position[2]) / MapConstants.FINE_PER_TILE;
            if (aI > MapSquareConstants.member4434 || aD > MapSquareConstants.member4434) {
                C = true;
            }
        }
        if (D) {
            z(aF, aG);
        }
        if (coordFine !== undefined) {
            if (C) {
                d(aF, coordFine, aG);
            }
            L(aF, aG, aJ, aH, aE);
        }
        gl.member3611.member3778(gl.member3611.member3782, -1, -1);
        return R.getColorTexture();
    };
    var M = function (aD) {
        B = aD;
        if (!D) {
            s = i;
            if (c !== undefined) {
                c.decRefCount();
            }
            c = E;
        }
        i = B * MapConstants.TILES_PER_SQUARE * aA.member8978;
        E = gl.createTexture(i, i, true, false, false);
        E.incRefCount();
        D = true;
    };
    const u = function (aD, aE) {
        mat4.ortho(-Q / 2, Q / 2, -Q / 2, Q / 2, MapConstants.FINE_PER_TILE, MapConstants.FINE_PER_SQUARE, viewTransforms.projectionMatrix);
        mat4.ortho(-Q / 2, Q / 2, Q / 2, -Q / 2, MapConstants.FINE_PER_TILE, MapConstants.FINE_PER_SQUARE, ay);
        quat4.fromAngleAxis(aa, -Math.PI / 2, x);
        J.setOrientation(x);
        J.setPosition(aE.position);
        J.getViewMatrix(viewTransforms.viewMatrix);
        J.member3620(viewTransforms.member3435);
        gl.bindOnscreenFramebuffer(E);
        gl.setViewport(0, 0, i, i);
        gl.setClipping(0, 0, i, i);
    };
    var z = function (aG, aI) {
        const aE = aG.member8224();
        if (aE === null) {
            return;
        }
        for (var aY = 0; aY < aE.length; aY++) {
            var aH = configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, aE[aY].member8258);
            if (aH === null) {
                return;
            }
        }
        aI.position[1] += MapConstants.FINE_PER_SQUARE / 2;
        aI = new CoordFine(aI);
        const aV = B;
        const aJ = ao;
        const aS = b;
        Q = B * MapConstants.FINE_PER_SQUARE;
        r = (aI.position[2] + Q / 2) / MapConstants.FINE_PER_TILE;
        ao = Math.floor(r / MapConstants.TILES_PER_SQUARE);
        o = (aI.position[2] - Q / 2) / MapConstants.FINE_PER_TILE;
        al = Math.floor(o / MapConstants.TILES_PER_SQUARE);
        ac = (aI.position[0] + Q / 2) / MapConstants.FINE_PER_TILE;
        b = Math.floor(ac / MapConstants.TILES_PER_SQUARE);
        g = (aI.position[0] - Q / 2) / MapConstants.FINE_PER_TILE;
        F = Math.floor(g / MapConstants.TILES_PER_SQUARE);
        aI.position[0] = (F + B / 2) * MapConstants.FINE_PER_SQUARE;
        aI.position[2] = (al + B / 2) * MapConstants.FINE_PER_SQUARE;
        u(aG, aI);
        gl.gl.clearColor(k.member2022, k.member2023, k.b, k.a);
        gl.gl.clear(gl.gl.COLOR_BUFFER_BIT | gl.gl.DEPTH_BUFFER_BIT);
        if (c !== undefined) {
            const aW = ((aI.position[0] - coordFine.position[0]) / MapConstants.FINE_PER_TILE) * aA.member8978;
            const aF = ((coordFine.position[2] - aI.position[2]) / MapConstants.FINE_PER_TILE) * aA.member8978;
            const aQ = i / 2 - s / 2 - aW;
            const aT = i / 2 - s / 2 - aF;
            const aO = i / 2 + s / 2 - aW;
            const aK = i / 2 + s / 2 - aF;
            gl.member3611.member3775(aQ, aT, aO, aK, 4294967295, 0, 0, 1, 1, c.getColorTexture(), true, 0, i / 2, i / 2);
            gl.member3611.member1630();
            gl.gl.clear(gl.gl.DEPTH_BUFFER_BIT);
        }
        if (aV !== B || aJ !== ao || aS !== b) {
            var aU = aI.position[0] / MapConstants.FINE_PER_SQUARE;
            var aR = aI.position[2] / MapConstants.FINE_PER_SQUARE;
            W.push.apply(W, H);
            H.length = 0;
            for (let aZ = F; aZ < b; aZ++) {
                for (let aX = al; aX < ao; aX++) {
                    let aD = undefined;
                    for (var aP = 0; aP != W.length; ++aP) {
                        if (W[aP].squareX === aZ && W[aP].squareZ === aX) {
                            aD = W[aP];
                            break;
                        }
                    }
                    if (aD === undefined) {
                        aD = {
                            level: aI.level,
                            squareX: aZ,
                            squareZ: aX,
                            member8986: LODLevel.NONE,
                            member8987: LODLevel.NONE,
                            member8988: new Array()
                        };
                    }
                    H.push(aD);
                }
            }
            W.length = 0;
            H.sort(function (a1, a0) {
                const a3 = Math.abs(a1.squareX - aU) + Math.abs(a1.squareZ - aR);
                const a2 = Math.abs(a0.squareX - aU) + Math.abs(a0.squareZ - aR);
                const a5 = (LODLevel.NONE - a1.member8986) * LODLevel.NONE + (LODLevel.NONE - a1.member8987);
                const a4 = (LODLevel.NONE - a0.member8986) * LODLevel.NONE + (LODLevel.NONE - a0.member8987);
                return (a5 - a4) * B + (a3 - a2);
            });
        }
        if (af) {
            for (var aP = 0; aP != H.length; ++aP) {
                H[aP].member8986 = LODLevel.NONE;
            }
            af = false;
        }
        j.length = 0;
        for (var aY = 0; aY < aE.length; aY++) {
            const aN = aE[aY].grid;
            if (aN.level !== aI.level) {
                continue;
            }
            let aM = false;
            if (
                aN.x >= g &&
                aN.x <= ac &&
                aN.z >= o &&
                aN.z <= r &&
                aG.getSquare(Math.floor(aN.x / MapConstants.TILES_PER_SQUARE), Math.floor(aN.z / MapConstants.TILES_PER_SQUARE)) !==
                    undefined
            ) {
                aM = true;
            } else {
                var aH = configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, aE[aY].member8258);
                const aL = aH.member8989();
                if (aL !== undefined) {
                    if (aN.x + aL.member8990 < g || aN.x + aL.member8991 > ac || aN.z + aL.member8992 < o || aN.z + aL.member8991 > r) {
                        continue;
                    }
                    aM = true;
                }
            }
            if (aM) {
                j.push({
                    member8993: aE[aY].member8258,
                    member8994: aN.x * MapConstants.FINE_PER_TILE,
                    member8995: aN.z * MapConstants.FINE_PER_TILE
                });
            }
        }
        D = false;
        C = true;
        if (coordFine === undefined) {
            coordFine = new CoordFine(aI);
        } else {
            coordFine.set(aI);
        }
    };
    var d = function (aF, aG, aD) {
        if (ShaderManager.isWarmingUp() || ShaderManager.hasDeferredShaders()) {
            return true;
        }
        u(aF, coordFine);
        const effectState = EffectManager.getEffectState();
        EffectManager.member1267(EffectManager.member1265());
        const aJ = effectState.member1020();
        effectState.member1022();
        gl.member3611.member3778(gl.member3611.member3783, i, i);
        C = H.length > ar;
        av.length = 0;
        av.push.apply(av, j);
        for (var aI = 0; aI < Math.min(H.length, ar); ++aI) {
            const aH = H.shift();
            if (!n(aF, aH, aG)) {
                C = true;
                H.push(aH);
            } else {
                W.push(aH);
            }
        }
        for (var aI = 0; aI < H.length; ++aI) {
            if (H[aI].member8988 !== undefined) {
                av.push.apply(av, H[aI].member8988);
            }
        }
        for (var aI = 0; aI < W.length; ++aI) {
            if (W[aI].member8988 !== undefined) {
                av.push.apply(av, W[aI].member8988);
            }
        }
        gl.member3611.member1630();
        gl.bindOnscreenFramebuffer(null);
        if (aJ) {
            effectState.member1021();
        }
        EffectManager.member1267(effectState);
        if (!C) {
            if (S === undefined) {
                S = new CoordFine(aD);
            } else {
                S.set(aD);
            }
        }
    };
    const aC = function (aF, aE) {
        H.push.apply(H, W);
        W.length = 0;
        for (let aH = 0; aH < H.length; ++aH) {
            const aG = H[aH];
            if (Math.abs(aG.squareX - aF) + Math.abs(aG.squareZ - aE) <= 1) {
                aG.member8987 = LODLevel.NONE;
                if (aG.member8996 !== undefined) {
                    for (let aD = 0; aD != aG.member8996.length; ++aD) {
                        aG.member8996[aD] = LODLevel.NONE;
                    }
                }
            }
        }
    };
    var n = function (aF, aH, aK) {
        let aV = true;
        const bo = aH.squareX;
        const bm = aH.squareZ;
        const square = aF.getSquare(bo, bm);
        if (square === undefined) {
            return false;
        }
        const terrain = square.getTerrain();
        if (terrain !== null) {
            const a5 = aH.member8986 > terrain.member4058();
            if (a5) {
                gl.enableDepthMask();
                terrain.member4201(viewTransforms, terrain.getNode().getWorldTransform(), undefined);
                gl.disableDepthMask();
                aH.member8986 = terrain.member4058();
                aC(bo, bm);
            }
            if (!terrain.member4062()) {
                aV = false;
            }
        } else {
            return false;
        }
        if (aH.member8986 < LODLevel.NONE) {
            const waterContainer = square.getWaterContainer();
            if (waterContainer !== null) {
                if (aH.member8987 > waterContainer.member4058()) {
                    gl.disableDepth();
                    waterContainer.member4201(viewTransforms, waterContainer.getNode().getWorldTransform());
                    gl.enableDepth();
                    aH.member8987 = waterContainer.member4058();
                    if (aH.member8996 !== undefined) {
                        for (var bl = 0; bl != aH.member8996.length; ++bl) {
                            aH.member8996[bl] = LODLevel.NONE;
                        }
                    }
                }
                if (aH.member8987 === LODLevel.NONE || !terrain.member4062()) {
                    aV = false;
                }
            } else if (square.member4716()) {
                aV = false;
            }
        }
        if (aH.member8986 < LODLevel.NONE && aH.member8986 <= LODConstants.member4687()) {
            const a0 = aF.member4082();
            const aW = square.member4718();
            aH.member8988.length = 0;
            if (square.locationContainers !== null) {
                for (var bl = 0; bl < square.locationContainers.length; bl++) {
                    for (let bb = 0; bb < square.locationContainers[bl].length; bb++) {
                        if (square.locationContainers[bl][bb] === null) {
                            return false;
                        }
                        if (square.locationContainers[bl][bb].member4445.length > 0) {
                            if (!aB(square.locationContainers[bl][bb].member4445, aH, bo, bm, a0)) {
                                return false;
                            }
                        }
                    }
                }
            }
            if (aW === null) {
                return false;
            }
            if (!aW.member3224()) {
                return false;
            }
            const a6 = aW.member4506();
            if (a6 === null) {
                return false;
            }
            if (aH.member8996 === undefined) {
                aH.member8996 = new Int8Array(MapConstants.TILES_PER_SQUARE * MapConstants.TILES_PER_SQUARE);
                for (var bl = 0; bl != aH.member8996.length; ++bl) {
                    aH.member8996[bl] = LODLevel.NONE;
                }
            }
            let aP = 0;
            for (let bj = 0; bj < a6.length; bj++) {
                const aU = a6[bj];
                const aS = aU.x + bo * MapConstants.TILES_PER_SQUARE;
                const aQ = aU.z + bm * MapConstants.TILES_PER_SQUARE;
                const mapElement = aU.config.getMapElement();
                if (mapElement !== -1) {
                    const be = aU.x + bo * MapConstants.TILES_PER_SQUARE;
                    const a8 = aU.z + bm * MapConstants.TILES_PER_SQUARE;
                    if (be >= g && be <= ac && a8 >= o && a8 <= r && aU.level === aK.level) {
                        aH.member8988.push({
                            member8993: mapElement,
                            member8994: be * MapConstants.FINE_PER_TILE,
                            member8995: a8 * MapConstants.FINE_PER_TILE
                        });
                    }
                }
                if (U) {
                    if (aP < ak) {
                        const a9 = aS % MapConstants.TILES_PER_SQUARE;
                        const a7 = aQ % MapConstants.TILES_PER_SQUARE;
                        const locationContainer = square.getLocationContainer(a9, a7);
                        if (locationContainer !== undefined && locationContainer !== null) {
                            var bl = a9 + a7 * MapConstants.TILES_PER_SQUARE;
                            if (locationContainer.member4062()) {
                                if (aH.member8996[bl] > locationContainer.member4058()) {
                                    gl.disableDepth();
                                    const node = locationContainer.getNode();
                                    const children = node.getChildren();
                                    if (children !== undefined) {
                                        let worldTransform = node.getWorldTransform();
                                        aP += children.length;
                                        aH.member8996[bl] = locationContainer.member4058();
                                        for (let aG = 0; aG < children.length; aG++) {
                                            worldTransform = node.getWorldTransform();
                                            const entity = children[aG].getEntity();
                                            if (entity !== undefined) {
                                                if (entity.member4345 !== undefined) {
                                                    const aN = mat4.create();
                                                    mat4.set(worldTransform, aN);
                                                    if (entity.member4123() === null) {
                                                        return false;
                                                    }
                                                    const aJ = entity.member4123().getLocWidth(entity.angle) * MapConstants.FINE_PER_TILE;
                                                    const aE = entity.member4123().getLocLength(entity.angle) * MapConstants.FINE_PER_TILE;
                                                    aN[12] += entity.member4345 * MapConstants.FINE_PER_TILE + aJ / 2;
                                                    aN[14] += entity.member4344 * MapConstants.FINE_PER_TILE + aE / 2;
                                                    entity.member4193(
                                                        0,
                                                        aN,
                                                        viewTransforms.viewMatrix,
                                                        viewTransforms.projectionMatrix,
                                                        0,
                                                        h.level
                                                    );
                                                    entity.member4201(viewTransforms, aN, 0, 0);
                                                } else {
                                                    entity.member4193(
                                                        0,
                                                        worldTransform,
                                                        viewTransforms.viewMatrix,
                                                        viewTransforms.projectionMatrix,
                                                        0,
                                                        h.level
                                                    );
                                                    entity.member4201(viewTransforms, worldTransform, 0, 0);
                                                }
                                            }
                                        }
                                        if (aP >= ak) {
                                            aV = false;
                                        }
                                    }
                                    gl.enableDepth();
                                }
                            } else {
                                aV = false;
                                gl.enableDepth();
                            }
                        } else {
                            aV = false;
                        }
                    } else {
                        aV = false;
                    }
                } else {
                    if (aU.level !== aK.level || !a0.isVisibleFrom(aK.level, aU.level, aS, aQ)) {
                        continue;
                    }
                    const msi = aU.config.getMSI();
                    if (msi !== -1) {
                        const configType = configProvider.getConfigType(Js5ConfigGroup.MSITYPE.groupId, msi);
                        if (configType === null) {
                            aV = false;
                        }
                        let a4 = 0;
                        if (aU.config.getMSIRotate()) {
                            a4 = (aU.angle + aU.config.getMSIAngle()) & 3;
                        }
                        const aZ = configType.member8635(gl, a4, aU.config.getMSIMirror());
                        if (aZ === null) {
                            aV = false;
                        } else if (aZ !== undefined) {
                            let aR = configType.member8634();
                            if (aR === undefined || aR === 0) {
                                aR = 4294967295;
                            } else {
                                aR = (aR << 8) | 255;
                            }
                            gl.member3611.member3776(
                                ae,
                                aZ.getWidth(),
                                aZ.getHeight(),
                                ay,
                                viewTransforms.viewMatrix,
                                aR,
                                0,
                                0,
                                1,
                                1,
                                aZ,
                                false
                            );
                        }
                    }
                }
                if (aU.level !== aK.level || !a0.isVisibleFrom(aK.level, aU.level, aS, aQ)) {
                    continue;
                }
                if (aU.config.getMSI() !== -1) {
                    continue;
                }
                ae[0] = aS * MapConstants.FINE_PER_TILE;
                ae[2] = aQ * MapConstants.FINE_PER_TILE;
                let aY = 4294967295;
                if (aU.config.getActive()) {
                    aY = 4278190335;
                }
                if (aU.shape === LocShape.WALL_STRAIGHT || aU.shape === LocShape.WALL_L) {
                    if (aU.angle === 0) {
                        au[0] = ae[0];
                        au[2] = ae[2] + MapConstants.FINE_PER_TILE;
                    } else if (aU.angle === 1) {
                        au[0] = ae[0] + MapConstants.FINE_PER_TILE;
                        au[2] = ae[2] = ae[2] + MapConstants.FINE_PER_TILE;
                    } else if (aU.angle === 2) {
                        au[0] = ae[0] = ae[0] + MapConstants.FINE_PER_TILE;
                        au[2] = ae[2] + MapConstants.FINE_PER_TILE;
                    } else if (aU.angle === 3) {
                        au[0] = ae[0] + MapConstants.FINE_PER_TILE;
                        au[2] = ae[2];
                    }
                    gl.member3611.member3777(ae, au, 1, ay, viewTransforms.viewMatrix, aY, false);
                }
                if (aU.shape === LocShape.WALL_SQUARECORNER) {
                    if (aU.angle === 0) {
                        au[0] = ae[0];
                        au[2] = ae[2];
                    } else if (aU.angle === 1) {
                        au[0] = ae[0] = ae[0] + MapConstants.FINE_PER_TILE;
                        au[2] = ae[2];
                    } else if (aU.angle === 2) {
                        au[0] = ae[0] = ae[0] + MapConstants.FINE_PER_TILE;
                        au[2] = ae[2] = ae[2] + MapConstants.FINE_PER_TILE;
                    } else if (aU.angle === 3) {
                        au[0] = ae[0];
                        au[2] = ae[2] = ae[2] + MapConstants.FINE_PER_TILE;
                    }
                    gl.member3611.member3777(ae, au, 1, ay, viewTransforms.viewMatrix, aY, false);
                }
                if (aU.shape === LocShape.WALL_DIAGONAL) {
                    if (aU.angle === 0 || aU.angle === 2) {
                        au[0] = ae[0] + MapConstants.FINE_PER_TILE;
                        au[2] = ae[2] + MapConstants.FINE_PER_TILE;
                    } else {
                        au[0] = ae[0] + MapConstants.FINE_PER_TILE;
                        au[2] = ae[2];
                        ae[2] += MapConstants.FINE_PER_TILE;
                    }
                    gl.member3611.member3777(ae, au, 1, ay, viewTransforms.viewMatrix, aY, false);
                }
            }
        }
        return aV;
    };
    var aB = function (aN, aD, aG, aF, aM, aJ?: any) {
        for (let aK = 0; aK < aN.length; aK++) {
            const aL = aN[aK];
            if (aL.config === null) {
                return false;
            }
            if (aL.config === undefined) {
                continue;
            }
            const mapElement = aL.config.getMapElement();
            if (mapElement !== -1) {
                const aI = aL.coord.x;
                const aH = aL.coord.z;
                if (aI >= g && aI <= ac && aH >= o && aH <= r) {
                    aD.member8988.push({
                        member8993: mapElement,
                        member8994: aI * MapConstants.FINE_PER_TILE,
                        member8995: aH * MapConstants.FINE_PER_TILE
                    });
                }
            }
        }
        return true;
    };
    var L = function (aJ, aK, aM, aE, aP) {
        gl.bindOnscreenFramebuffer(R);
        gl.setViewport(0, 0, az, ax);
        gl.setClipping(0, 0, az, ax);
        gl.gl.clearColor(0, 0, 0, 0);
        gl.gl.clear(gl.gl.COLOR_BUFFER_BIT | gl.gl.DEPTH_BUFFER_BIT);
        gl.member3611.member3778(gl.member3611.member3783, az, ax);
        const aV = ((aK.position[0] - coordFine.position[0]) / MapConstants.FINE_PER_TILE) * aA.member8978;
        const aI = ((coordFine.position[2] - aK.position[2]) / MapConstants.FINE_PER_TILE) * aA.member8978;
        const aQ = (az / 2 - i / 2 - aV) * aE;
        const aR = (ax / 2 - i / 2 - aI) * aE;
        const aO = (az / 2 + i / 2 - aV) * aE;
        const aN = (ax / 2 + i / 2 - aI) * aE;
        gl.member3611.member3775(aQ, aR, aO, aN, 4294967295, 0, 0, 1, 1, E.getColorTexture(), true, -aM, az / 2, ax / 2);
        const aU = ((az / aA.member8978) * MapConstants.FINE_PER_TILE) / 2;
        const aT = ((ax / aA.member8978) * MapConstants.FINE_PER_TILE) / 2;
        mat4.ortho(-aU, aU, aT, -aT, MapConstants.FINE_PER_TILE, MapConstants.FINE_PER_SQUARE, viewTransforms.projectionMatrix);
        quat4.fromAngleAxis(aa, -Math.PI / 2, x);
        J.setOrientation(x);
        quat4.fromAngleAxis(A, aM, x);
        J.rotate(x);
        aK.position[1] += MapConstants.FINE_PER_SQUARE / 2;
        J.setPosition(aK.position);
        J.getViewMatrix(viewTransforms.viewMatrix);
        J.member3620(viewTransforms.member3435);
        const aG = az * (MapConstants.FINE_PER_TILE * aA.member8978);
        const aX = ax * (MapConstants.FINE_PER_TILE * aA.member8978);
        const aS = aK.position[0] - aG;
        const aD = aK.position[0] + aG;
        const aW = aK.position[2] - aX;
        const aH = aK.position[2] + aX;
        mat4.multiply(viewTransforms.projectionMatrix, viewTransforms.viewMatrix, ap);
        for (let aL = 0; aL < av.length; aL++) {
            const aF = av[aL];
            if (aF.member8994 >= aS && aF.member8994 < aD) {
                if (aF.member8995 >= aW && aF.member8995 < aH) {
                    an(aF.member8993, aF.member8994 + MapConstants.FINE_PER_TILE / 2, aF.member8995 + MapConstants.FINE_PER_TILE / 2);
                }
            }
        }
        if (aP !== undefined) {
            aP(aA, aK);
        }
        gl.member3611.member1630();
        gl.bindOnscreenFramebuffer(null);
    };
    aA.member9001 = function (aI, aH, aF) {
        let configType = configProvider.getConfigType(Js5ConfigGroup.MELTYPE.groupId, aI);
        if (configType === null) {
            return;
        }
        if (configType.member9002()) {
            configType = configType.member9003();
            if (configType === undefined || configType === null) {
                return;
            }
        }
        if (!configType.member9004()) {
            return;
        }
        if (!configType.getMinimap()) {
            return;
        }
        if (configType.member8989() !== undefined) {
            ah(configType.member8989(), aH, aF);
            return;
        }
        const aG = configType.member8635(gl);
        if (aG === undefined || aG === null) {
            return;
        }
        let aJ = aw;
        if (configType.member9005() > 0) {
            aJ = configType.member9005();
        }
        const aD = aJ / m;
        let aE = 0;
        let aM = 0;
        let aN = 0;
        let aK = 0;
        switch (configType.member9006()) {
            case MapElementHorizontalAlignment.member6015:
                aE = 0;
                aM = aG.width * aD;
                break;
            case MapElementHorizontalAlignment.member6016:
                aE = Math.floor(aG.width / 2) * aD;
                aM = Math.ceil(aG.width / 2) * aD;
                break;
            case MapElementHorizontalAlignment.member6017:
                aE = aG.width * aD;
                aM = 0;
                break;
        }
        switch (configType.member9007()) {
            case MapElementVerticalAlignment.member8975:
                aN = 0;
                aK = aG.height * aD;
                break;
            case MapElementVerticalAlignment.member8976:
                aN = Math.floor(aG.height / 2) * aD;
                aK = Math.ceil(aG.height / 2) * aD;
                break;
            case MapElementVerticalAlignment.member8977:
                aN = aG.height * aD;
                aK = 0;
                break;
        }
        am(aG, aH, aF, aE, aN, aM, aK);
    };
    var an = aA.member9001;
    aA.member9008 = function (aG, aI, aH, aE, aJ, aF, aD) {
        ab(aI, aH, ap);
        gl.member3611.member3598(t.x - aE, t.y - aJ, t.x + aF, t.y + aD, 4294967295, 0, 0, 1, 1, aG, false);
    };
    var am = aA.member9008;
    aA.member9009 = function (aE, aH, aG) {
        ae[0] = aH;
        ae[2] = aG;
        const aD = aE.member1539();
        const aF = aD.member1285(aE.member1494());
        gl.member3611.member3776(
            ae,
            aF.member1292,
            aF.member1293,
            viewTransforms.projectionMatrix,
            viewTransforms.viewMatrix,
            4294967295,
            aF.member493,
            aF.member494,
            aF.member495,
            aF.member496,
            aD.member1277(),
            false
        );
    };
    var ah = function (aF, aG, aE) {
        P.length = aF.member9010.length;
        for (var aD = 0; aD < P.length; aD += 2) {
            ab(aF.member9010[aD] + aG, aF.member9010[aD + 1] + aE, ap);
            P[aD] = t.x;
            P[aD + 1] = t.y;
        }
        gl.member3611.member3768(P, aF.member9011, aF.member9012, false);
        for (var aD = 0; aD < P.length - 2; aD += 2) {
            gl.member3611.member3773(P[aD], P[aD + 1], P[aD + 2], P[aD + 3], 1, aF.member9013[aF.member9014[aD / 2]], false);
        }
        gl.member3611.member3773(P[P.length - 2], P[P.length - 1], P[0], P[1], 1, aF.member9013[aF.member9014[P.length / 2 - 1]], false);
    };
    var ab = function (aF, aE, aD) {
        ad[0] = aD[0] * aF + aD[8] * aE + aD[12];
        ad[1] = aD[1] * aF + aD[9] * aE + aD[13];
        ad[3] = aD[3] * aF + aD[11] * aE + aD[15];
        t.x = ((ad[0] / ad[3] + 1) * az) / 2;
        t.y = ((ad[1] / ad[3] + 1) * ax) / 2;
    };
    aA.member9015 = function (aO, aD, aJ, aF, aH) {
        vec3.set(aH, ae);
        aA.member9016(h.position, ae, e);
        const aE = ((az / aA.member8978) * MapConstants.FINE_PER_TILE) / 2;
        const aM = ((ax / aA.member8978) * MapConstants.FINE_PER_TILE) / 2;
        const aU = Math.atan(Math.abs(ae[2]) / Math.abs(ae[0]));
        const aI = Math.atan(aM / aE);
        let aP = 0;
        let aG;
        if (aU < aI) {
            aG = e - aO;
            aP = az / 2;
        } else {
            aG = Math.PI / 2 - e + aO;
            aP = ax / 2;
        }
        let aK = (aP * Math.sin(Math.PI / 2)) / Math.sin(aG);
        aK = Math.abs(aK);
        const aS = az / 2 - aJ / 2;
        const aT = ax / 2 - aF / 2 - aK + aF / 2;
        const aR = az / 2 + aJ / 2;
        const aQ = ax / 2 + aF / 2 - aK + aF / 2;
        const aN = aD.member1539();
        const aL = aN.member1285(aD.member1494());
        gl.member3611.member3775(
            aS,
            aT,
            aR,
            aQ,
            4294967295,
            aL.member493,
            aL.member494,
            aL.member495,
            aL.member496,
            aN.member1277(),
            false,
            aO - e,
            az / 2,
            ax / 2
        );
    };
    aA.member9016 = function (aD, aG, aJ) {
        const aF = Math.sin(aJ);
        const aI = Math.cos(aJ);
        aG[0] -= aD[0];
        aG[2] -= aD[2];
        const aH = aG[0] * aI - aG[2] * aF;
        const aE = aG[0] * aF + aG[2] * aI;
        aG[0] = aH;
        aG[2] = aE;
    };
    aA.member9017 = function (aG, aF) {
        vec3.set(aG, ae);
        aA.member9016(h.position, ae, e);
        const aD = ((az / aA.member8978) * MapConstants.FINE_PER_TILE) / 2;
        if (ae[0] > aD || ae[0] < -aD) {
            return false;
        }
        const aE = ((ax / aA.member8978) * MapConstants.FINE_PER_TILE) / 2;
        if (ae[2] > aE || ae[2] < -aE) {
            return false;
        }
        return true;
    };
    V = undefined;
    return aA;
}
