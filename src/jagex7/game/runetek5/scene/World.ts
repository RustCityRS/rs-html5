// 858 bootstrap.bgh (module 501)
import { mat4 } from '../../../glMatrix/mat4';
import { AABB } from '../../../math/primitives/AABB';
import { SceneGraph } from '../../../graphics/runetek7/scenegraph/SceneGraph';
import { LODLevel } from '../lod/LODLevel';
import { LODConstants } from '../lod/LODConstants';
import { MapEnvironmentSettings } from '../map/MapEnvironmentSettings';
import { MapConstants } from '../../../constants/MapConstants';
import { vec3 } from '../../../glMatrix/vec3';
import { Frustum } from '../../../math/primitives/Frustum';
import { RenderPassType } from '../../../graphics/runetek7/constants/RenderPassType';
import { DrawableQueue } from '../../../graphics/runetek7/renderer/DrawableQueue';
import { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import { HeightMap } from './HeightMap';
import { LinkMap } from './LinkMap';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { SceneTimeOverride } from './SceneTimeOverride';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { ScreenSpace } from './ScreenSpace';
import { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import { LinkMapConstants } from './LinkMapConstants';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { AlphaMode } from '../../../graphics/runetek7/constants/AlphaMode';
import { Js5Archive } from '../config/Js5Archive';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { CoordGrid } from '../../shared/movement/CoordGrid';
import { DebugMonitor } from '../../../core/debug/DebugMonitor';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { MapSquare } from './entities/MapSquare';
import { EntityType } from './EntityType';
export function World(client) {
    const World = {} as {
        member4473: () => any;
        getCurrentWorldMapArea: () => any;
        member8224: () => any;
        getSceneRootNode: () => any;
        member5985: () => any;
        member8225: () => any;
        member8226: () => any;
        getSquare: (squareX?: any, squareZ?: any) => any;
        member4649: () => number[];
        getHeightMap: () => any;
        member4082: () => any;
        member4472: () => any;
        member8228: () => boolean;
        setWorldMapWorld: (cG?: any) => void;
        isWorldMapWorld: () => boolean;
        member8231: () => void;
        member4537: () => number;
        member4724: (cH?: any, cG?: any) => void;
        member4734: (cG?: any) => void;
        member8232: (cG?: any) => any;
        member4719: typeof g;
        member4691: (cG?: any) => void;
        setWorldMap3DViewLighting: (cI?: any, cH?: any, cG?: any, cK?: any, cJ?: any) => void;
        member8234: () => any[];
        member8235: () => void;
        getNear: () => number;
        member8236: () => any;
        member8237: () => any;
        member8221: () => any;
        member8222: () => any;
        getFrustum: () => any;
        member4196: () => any;
        member4198: () => number;
        member4137: () => any;
        member8238: (cG?: any) => void;
        member8239: () => number;
        member8240: () => void;
        member8241: () => boolean;
        member4139: (cG?: any) => void;
        getOptions: () => any;
        member8242: (cG?: any) => void;
        member8243: () => boolean;
        member8244: (cG?: any, cH?: any, cI?: any) => void;
        member8245: (cH?: any, cI?: any, cK?: any, cG?: any, cJ?: any) => void;
        member8246: (cG?: any, cI?: any) => void;
        destroy: () => void;
        reset: () => void;
        member8251: () => any;
        mainLogic: () => void;
        member8252: (cL?: any, cK?: any, cH?: any, cI?: any) => void;
        mainDraw: (gameCycle?: any, c2?: any, camera?: any, cQ?: any, c5?: any, c1?: any, c7?: any) => number;
        member4194: (cP?: any) => boolean;
        member8254: () => void;
        member8255: (cK?: any, cL?: any, cJ?: any, cI?: any, cM?: any) => void;
        member8256: (cG?: any, cI?: any) => void;
        member8257: (cG?: any) => void;
        member7278: (cG?: any, cI?: any, cH?: any) => number;
        member8264: (cK?: any, cH?: any, cJ?: any) => void;
        member4374: (cH?: any, cN?: any, cO?: any) => number;
        member4417: (cJ?: any) => any[];
    };
    let n;
    World.member4473 = function () {
        return n;
    };
    let renderDevice;
    let js5ResourceProvider;
    let configProvider;
    let r;
    let q;
    const T = 250;
    const au = 0.6;
    const cA = 2;
    const ak = 0.5;
    const ah = 1;
    const af = 0.5;
    const position = new Float32Array(3);
    const H = new Float32Array(4);
    const O = new Float32Array(4);
    const ci = mat4.create();
    const a7 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
    const cE = [0, 0, 0];
    let currentWorldMapArea;
    World.getCurrentWorldMapArea = function () {
        return currentWorldMapArea;
    };
    let aA = null;
    World.member8224 = function () {
        return aA;
    };
    const sceneGraph = SceneGraph({});
    World.getSceneRootNode = function () {
        return sceneGraph.getRootNode();
    };
    let effectState;
    World.member5985 = function () {
        return effectState;
    };
    let t;
    let bm = undefined;
    let minSquareX;
    let minSquareZ;
    let maxSquareX;
    let maxSquareZ;
    World.member8225 = function () {
        return maxSquareX;
    };
    World.member8226 = function () {
        return maxSquareZ;
    };
    let bN = -1;
    let cv = -1;
    let bL = -1;
    let cs = -1;
    let D = -1;
    let aO = -1;
    let C = -1;
    let aM = -1;
    let squaresLengthX;
    let squaresLengthZ;
    let squaresLen;
    let squares;
    World.getSquare = function (squareX, squareZ) {
        if (squares === undefined || squares[squareX - minSquareX] === undefined) {
            return undefined;
        }
        return squares[squareX - minSquareX][squareZ - minSquareZ];
    };
    let b5;
    const ax = [0, 0];
    World.member4649 = function () {
        return ax;
    };
    let I = -1,
        F = -1;
    let heightMap;
    World.getHeightMap = function () {
        return heightMap;
    };
    let linkMap;
    World.member4082 = function () {
        return linkMap;
    };
    let br;
    let aI = undefined,
        bb = undefined;
    let bo = undefined;
    World.member4472 = function () {
        return bo;
    };
    World.member8228 = function () {
        return b5 !== undefined && b5.member4058() <= LODLevel.MEDIUM;
    };
    let worldMapWorld = false;
    World.setWorldMapWorld = function (cG) {
        worldMapWorld = cG;
    };
    World.isWorldMapWorld = function () {
        return worldMapWorld;
    };
    let b7 = false;
    World.member8231 = function () {
        b7 = !b7;
    };
    let P;
    let bC = false;
    let u = 0;
    World.member4537 = function () {
        return u++;
    };
    const aQ = {} as Record<string, any>;
    World.member4724 = function (cH, cG) {
        aQ[cH] = cG;
    };
    World.member4734 = function (cG) {
        aQ[cG] = undefined;
    };
    World.member8232 = function (cG) {
        return aQ[cG];
    };
    let Q = undefined;
    let aK = undefined;
    let worldMap3DViewLighting = undefined;
    const g = function () {
        return worldMap3DViewLighting !== undefined;
    };
    World.member4719 = g;
    World.member4691 = function (cG) {
        aB.length = 0;
        if (cG === true) {
            worldMap3DViewLighting = {
                member1605: au,
                member1606: cA,
                worldMap3DViewLightingX: ak,
                worldMap3DViewLightingY: ah,
                worldMap3DViewLightingZ: af
            };
            cD(sceneGraph.getRootNode());
        } else {
            worldMap3DViewLighting = undefined;
        }
        LODConstants.member4691(cG);
        bC = true;
        cc = true;
    };
    World.setWorldMap3DViewLighting = function (cI, cH, cG, cK, cJ) {
        worldMap3DViewLighting.member1605 = cI;
        worldMap3DViewLighting.member1606 = cH;
        worldMap3DViewLighting.worldMap3DViewLightingX = cG;
        worldMap3DViewLighting.worldMap3DViewLightingY = cK;
        worldMap3DViewLighting.worldMap3DViewLightingZ = cJ;
        worldMap3DViewLighting.member1537 = true;
    };
    var aB = new Array(0);
    World.member8234 = function () {
        return aB;
    };
    let cc = false;
    World.member8235 = function () {
        cc = true;
    };
    const az = MapEnvironmentSettings({
        member3222: true
    });
    const bF = MapConstants.FINE_PER_TILE / 2;
    World.getNear = function () {
        return bF;
    };
    const bG = vec3.create();
    const bl = vec3.create();
    const projectionMatrix = mat4.create();
    let bV = projectionMatrix;
    const frustum = Frustum();
    World.member8236 = function () {
        return projectionMatrix;
    };
    World.member8237 = function () {
        return bV;
    };
    const viewMatrix = mat4.create();
    World.member8221 = function () {
        return viewMatrix;
    };
    const K = mat4.create();
    World.member8222 = function () {
        return K;
    };
    World.getFrustum = function () {
        return frustum;
    };
    let x = MapConstants.LEVELS;
    World.member4196 = function () {
        return x;
    };
    let b9 = 0;
    World.member4198 = function () {
        return b9;
    };
    const bS = {
        width: -1,
        height: -1
    };
    const ar = function (width, height) {
        bS.width = width;
        bS.height = height;
    };
    World.member4137 = function () {
        return bS;
    };
    const shadowMapProjMatrix = mat4.create();
    const o = mat4.create();
    const shadowMapViewMatrix = mat4.create();
    const tempShadowProjMatrix = mat4.create();
    const shadowMapFrustum = Frustum();
    const tempFrustum = Frustum();
    const R = new Float32Array([0, 1, 0]);
    var ay = vec3.create();
    const am = new Float32Array([1, 1, -1]);
    const shadowFurstumCorners = new Array(8);
    for (let bh = 0; bh < 8; bh++) {
        shadowFurstumCorners[bh] = vec3.create();
    }
    const shadowFrustumCenter = vec3.create();
    const cg = vec3.create();
    var ay = vec3.create();
    const temp1Vec3 = vec3.create();
    let ai = 0;
    let i = 0;
    let be = 1;
    let y = 0;
    const aq = mat4.create();
    const aX = vec3.create();
    const aF = Frustum();
    const b1 = new Float32Array([0, 1, 0]);
    let bJ = mat4.create();
    const bR = vec3.create();
    let E = 0;
    let al = mat4.create();
    let at = 100;
    World.member8238 = function (cG) {
        if (cG < 1) {
            cG = 1;
        }
        at = cG;
    };
    let a = 1;
    World.member8239 = function () {
        return a;
    };
    const a2 = 0.75;
    let b = false;
    let bE = null;
    let a4 = null;
    let m = null;
    let cm = null;
    const bv = new Array(50);
    let a6 = 0;
    const ap = new Array(1000);
    let b0 = 0;
    let a0 = true;
    let z = true;
    World.member8240 = function () {
        z = !z;
    };
    World.member8241 = function () {
        return z;
    };
    const renderPassQueues = Array(RenderPassType.ENUM_SIZE);
    renderPassQueues[RenderPassType.member2811] = new DrawableQueue(1000, 50, 1000);
    renderPassQueues[RenderPassType.GLOBAL_ENVIRONMENTMAPPING] = new DrawableQueue(1000, 50, 1000);
    renderPassQueues[RenderPassType.member2812] = new DrawableQueue(1000, 50, 1000);
    renderPassQueues[RenderPassType.member96] = new DrawableQueue(1000, 50, 1000);
    renderPassQueues[RenderPassType.member416] = new DrawableQueue(1000, 50, 1000);
    renderPassQueues[RenderPassType.member117] = new DrawableQueue(1000, 50, 1000);
    const drawableQueueManager = new DrawableQueueManager(renderPassQueues, RenderPassType.member2812, DrawableQueue.DrawableGroup.OPAQUE);
    const aw = new Array(1000);
    World.member4139 = function (cG) {
        aw[ad++] = cG;
    };
    var ad = 0;
    const geometryTargetIndex = 0;
    const shadowMapTargetIndex = 1;
    const bj = 2;
    const frustums = new Array(4);
    let frumstumCount = 0;
    World.getOptions = function () {
        return n.getOptions();
    };
    const ch = MapConstants.FINE_PER_TILE * 16;
    const cF = AABB(new Float32Array(3), new Float32Array(3));
    const aV = false;
    const d = undefined;
    const j = undefined;
    const bZ = undefined;
    const bP = undefined;
    const ao = undefined;
    World.member8242 = function (cG) {};
    World.member8243 = function () {
        return aV;
    };
    let bq = false;
    const aW = 5;
    const aS = undefined;
    const bO = undefined;
    const a5 = undefined;
    const bU = undefined;
    const bt = undefined;
    World.member8244 = function (cG, cH, cI) {
        bq = cG;
    };
    let aR = false;
    const b6 = undefined;
    let aD = undefined;
    let bY = undefined;
    World.member8245 = function (cH, cI, cK, cG, cJ) {
        aR = cH;
        aD = cG;
        bY = cJ;
    };
    const init = function () {
        const cH = sceneGraph.getRootNode();
        const worldMapArea = currentWorldMapArea.getBounds(br !== undefined);
        minSquareX = Math.floor(worldMapArea.displayMinX / MapConstants.TILES_PER_SQUARE);
        maxSquareX = Math.floor(worldMapArea.displayMaxX / MapConstants.TILES_PER_SQUARE);
        squaresLengthX = maxSquareX - minSquareX;
        minSquareZ = Math.floor(worldMapArea.displayMinZ / MapConstants.TILES_PER_SQUARE);
        maxSquareZ = Math.floor(worldMapArea.displayMaxZ / MapConstants.TILES_PER_SQUARE);
        squaresLengthZ = maxSquareZ - minSquareZ;
        if (squaresLengthX > squaresLengthZ) {
            squaresLen = squaresLengthX;
        } else {
            squaresLen = squaresLengthZ;
        }
        squares = new Array(squaresLengthX + 1);
        heightMap = HeightMap({
            squares,
            squaresMinX: minSquareX,
            squaresMaxX: maxSquareX,
            squaresMinZ: minSquareZ,
            squaresMaxZ: maxSquareZ
        });
        linkMap = LinkMap({
            squares,
            squaresMinX: minSquareX,
            squaresMaxX: maxSquareX,
            squaresMinZ: minSquareZ,
            squaresMaxZ: maxSquareZ
        });
        for (let x = minSquareX; x <= maxSquareX; x++) {
            squares[x - minSquareX] = new Array(squaresLengthZ + 1);
        }
    };
    World.member8246 = function (cG, cI) {
        if (cG === undefined) {
            throw new Error('1708 ');
        }
        if (br === undefined) {
            throw new Error('1709 ');
        }
        br = cG;
        bo = cI;
        for (let cJ = minSquareX; cJ <= maxSquareX; cJ++) {
            for (let cH = minSquareZ; cH <= maxSquareZ; cH++) {
                const cL = squares[cJ - minSquareX][cH - minSquareZ];
                if (cL === undefined) {
                    continue;
                }
                const cK = B(br, cJ, cH);
                if (!cL.member4737(cK)) {
                    cL.member4739(cK);
                }
            }
        }
    };
    var B = function (cP, cL, cK) {
        const area = currentWorldMapArea.getBounds(cP !== undefined);
        const result = new Array(MapConstants.LEVELS);
        for (let level = 0; level < MapConstants.LEVELS; level++) {
            result[level] = new Array(MapConstants.ZONES_PER_SQUARE);
            for (let zoneX = 0; zoneX < MapConstants.ZONES_PER_SQUARE; zoneX++) {
                result[level][zoneX] = new Array(MapConstants.ZONES_PER_SQUARE);
                for (let zoneZ = 0; zoneZ < MapConstants.ZONES_PER_SQUARE; zoneZ++) {
                    const cJ = cL * MapConstants.ZONES_PER_SQUARE + zoneX - Math.floor(area.displayMinX / MapConstants.TILES_PER_ZONE);
                    const cG = cK * MapConstants.ZONES_PER_SQUARE + zoneZ - Math.floor(area.displayMinZ / MapConstants.TILES_PER_ZONE);
                    if (cJ >= 0 && cJ < cP[level].length && cG >= 0 && cG < cP[level][cJ].length) {
                        const cI = cP[level][cJ][cG];
                        if (cI !== -1) {
                            result[level][zoneX][zoneZ] = {
                                level: (cI >> 24) & 3,
                                zoneX: (cI >> 14) & 1023,
                                zoneZ: (cI >> 3) & 2047,
                                zoneAngle: (cI >> 1) & 3
                            };
                        }
                    }
                }
            }
        }
        return result;
    };
    if (
        client.sceneManager !== undefined &&
        client.rt7Core !== undefined &&
        client.js5ResourceProvider !== undefined &&
        client.configProvider !== undefined &&
        client.assetBuilder !== undefined &&
        client.member8247 !== undefined &&
        client.member953 !== undefined &&
        client.rebuildType !== undefined
    ) {
        n = client.sceneManager;
        renderDevice = client.rt7Core;
        js5ResourceProvider = client.js5ResourceProvider;
        configProvider = client.configProvider;
        r = client.assetBuilder;
        q = client.assetBuilder2;
        currentWorldMapArea = client.member8247;
        effectState = client.member953;
        bo = client.rebuildType;
        if (client.member6037 !== undefined) {
            br = client.member6037;
        }
        if (client.mapDefaults !== undefined) {
            bm = client.mapDefaults;
        }
        init();
    } else {
        throw new Error('1710 ');
    }
    World.destroy = function () {
        m?.decRefCount();
        cm?.decRefCount();
        bE?.decRefCount();
        a4?.decRefCount();
        m = cm = bE = a4 = null;
        for (let cH = 0; cH < squares.length; cH++) {
            for (let cI = 0; cI < squares[cH].length; cI++) {
                if (squares[cH][cI] !== undefined) {
                    destroyMapSquare(squares[cH][cI]);
                }
            }
        }
        squares = undefined;
        sceneGraph.reset();
        for (var cG = 0; cG < aw.length; cG++) {
            aw[cG] = undefined;
        }
        ad = 0;
        for (var cG = 0; cG < ap.length; cG++) {
            ap[cG] = undefined;
        }
        a6 = b0 = 0;
    };
    const b8 = World.destroy;
    World.reset = function () {
        b8();
        init();
    };
    World.member8251 = function () {
        const cG = effectState.isEffectEnabled(EffectId.member502);
        return renderDevice.isColourBufferFloatSupported() && cG;
    };
    World.mainLogic = function () {
        effectState.mainLogic();
        if (!World.member8228()) {
            GameShell.member3548(false);
        }
    };
    World.member8252 = function (cL, cK, cH, cI) {
        const cG = this.member8251();
        if ((!cL && cK > 1) || (cL && cK > 2)) {
            if (cm === null || cm.getWidth() !== cH || cm.getHeight() !== cI || cm.isFramebufferFloat() !== cG) {
                if (cm !== null) {
                    cm.decRefCount();
                }
                cm = renderDevice.createTexture(cH, cI, true, false, cG);
                cm.incRefCount();
            }
        } else if (cm !== null) {
            cm.decRefCount();
            cm = null;
        }
        if (
            m === null ||
            (cL && (bE === null || a4 === null)) ||
            m.getWidth() !== cH ||
            m.getHeight() !== cI ||
            m.isFramebufferFloat() !== cG
        ) {
            if (m !== null) {
                m.decRefCount();
            }
            if (bE !== null) {
                bE.decRefCount();
            }
            if (a4 !== null) {
                a4.decRefCount();
            }
            m = renderDevice.createTexture(cH, cI, true, false, cG);
            m.incRefCount();
            if (cL) {
                let cM = cH * a2,
                    cJ = cI * a2;
                if (cM <= 0) {
                    cM = 1;
                }
                if (cJ <= 0) {
                    cJ = 1;
                }
                bE = renderDevice.createTexture(cM, cJ, true, false, cG);
                bE.incRefCount();
                a4 = renderDevice.createTexture(cM, cJ, true, false, cG);
                a4.incRefCount();
            } else {
                bE = null;
                a4 = null;
            }
        }
    };
    World.mainDraw = function (gameCycle, c2, camera, cQ, c5, c1, c7) {
        a0 = z;
        const cU = c2 - E;
        E = c2;
        // Visibility bounds and picking share the interface's coordinate system.
        ar(c1.w, c1.h);
        x = c5;
        b9 = cQ.level;
        ad = 0;
        a6 = b0 = 0;
        EffectManager.member1267(effectState);
        const effect = effectState.getEffect(EffectId.member407);
        effect.member929(b);
        let cO = effect.isEnabled();
        const db = g() ? new Array(0) : effectState.member1027();
        const scale = g() || cO ? 1 : renderDevice.getSceneScale(c1.w, c1.h, effectState.isEffectEnabled(EffectId.FXAA));
        const width = c1.w * scale;
        const height = c1.h * scale;
        this.member8252(cO, db.length, width, height);
        camera.getViewMatrix(viewMatrix);
        camera.member3621(bG);
        camera.member3620(bl);
        const c3 = g() ? bG[1] - 50 : camera.getNear();
        const cN = g() ? bG[1] + 50 : camera.getDistanceForLOD();
        if (cO) {
            a = a2;
            const c8 = b ? -0.5 : 0.5;
            mat4.member350(
                c8,
                c8,
                width * a2,
                height * a2,
                camera.getFieldOfView() / 2,
                camera.getAspectRatio(c1.w, c1.h),
                c3,
                cN,
                projectionMatrix
            );
            mat4.perspective(camera.getFieldOfView() / 2, camera.getAspectRatio(c1.w, c1.h), c3, cN, bV);
        } else {
            a = 1;
            mat4.perspective(camera.getFieldOfView() / 2, camera.getAspectRatio(c1.w, c1.h), c3, cN, projectionMatrix);
            bV = projectionMatrix;
        }
        frustum.update(viewMatrix, projectionMatrix);
        mat4.multiply(bV, viewMatrix, K);
        let dd = c2;
        if (SceneTimeOverride.member8208() !== -1) {
            dd = SceneTimeOverride.member8208();
        }
        const cM = cl(gameCycle, cQ.position, c2);
        frumstumCount = 0;
        frustums[frumstumCount] = frustum;
        frumstumCount++;
        let cX = false;
        if (b5 !== undefined) {
            if (effectState.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                updateShadowMap(renderDevice, camera.getFieldOfView(), camera.getAspectRatio(c1.w, c1.h), camera.getNear());
                frustums[frumstumCount] = shadowMapFrustum;
                frumstumCount++;
            }
            if (ReflectionManager.member1020()) {
                cX = L(width, height, bG, cU);
                if (cX) {
                    frustums[frumstumCount] = aF;
                    frumstumCount++;
                }
            }
        }
        sceneGraph.visibilityTestFrustums(gameCycle, frustums, undefined, frumstumCount, geometryTargetIndex);
        cF.minPoint[0] = cQ.position[0] - ch;
        cF.minPoint[1] = cQ.position[1] - ch;
        cF.minPoint[2] = cQ.position[2] - ch;
        cF.maxPoint[0] = cQ.position[0] + ch;
        cF.maxPoint[1] = cQ.position[1] + ch;
        cF.maxPoint[2] = cQ.position[2] + ch;
        aC(sceneGraph.getRootNode());
        const cG = effectState.getEffect(EffectId.member102);
        let c4 = false;
        if (b5 !== undefined) {
            if (effectState.isEffectEnabled(EffectId.member102) && sceneGraph.intersectLine(bG, cQ.position, gameCycle, 0)) {
                vec3.set(cQ.position, H);
                ScreenSpace.member8220(H, World, true);
                H[0] = ((H[0] + 1) * renderDevice.getCanvasWidth() * scale) / 2;
                H[1] = ((H[1] + 1) * renderDevice.getCanvasHeight() * scale) / 2;
                cG.member843(H[0], H[1], 100 * scale, H[2]);
                c4 = true;
            } else {
                cG.member843(0, 0, 0, 0);
            }
            if (effectState.isEffectEnabled(EffectId.SUNLIGHT_SHADOWS)) {
                bK(gameCycle, cQ, dd);
            }
            if (cX && ReflectionManager.member1020()) {
                av(gameCycle, cQ, dd, width, height);
            }
            if (!g()) {
                S(cQ, camera.getNear(), camera.getDistanceForLOD());
            }
        }
        sceneGraph.visibilityTest2(gameCycle, frustum, shadowMapTargetIndex);
        let df = undefined;
        if (!g() && effectState.isEffectEnabled(EffectId.SKYBOX)) {
            df = effectState.getEffect(EffectId.SKYBOX);
        } else {
            EffectManager.member1267(effectState);
        }
        const viewTransforms = new ViewTransforms(projectionMatrix, viewMatrix, bl, bG);
        const cZ = effectState.isEffectEnabled(EffectId.member96);
        const cS = effectState.isEffectEnabled(EffectId.member416);
        const c9 = effectState.isEffectEnabled(EffectId.member117);
        if (a0) {
            drawableQueueManager.member8219(RenderPassType.member2812);
            drawableQueueManager.member8201(RenderPassType.member96, cZ);
            drawableQueueManager.member8201(RenderPassType.member416, cS);
            drawableQueueManager.member8201(RenderPassType.member117, c9);
            if (df !== undefined) {
                drawableQueueManager.drawSortMode = DrawableQueue.DrawableGroup.OPAQUE;
                df.gatherDrawCommands(drawableQueueManager, effectState, frustum, bG, false);
            }
            drawSceneGraph(
                drawableQueueManager,
                gameCycle,
                cQ.position,
                viewTransforms,
                viewMatrix,
                projectionMatrix,
                shadowMapTargetIndex,
                dd,
                c5
            );
            sortDrawables(renderPassQueues[RenderPassType.member2812]);
        }
        let da, di, cJ;
        if (db.length <= 1) {
            da = m;
        } else {
            da = db.length & 1 ? m : cm;
        }
        if (cO) {
            if (b) {
                di = bE;
            } else {
                di = a4;
            }
            cJ = di;
            b = !b;
        } else {
            cJ = da;
        }
        renderDevice.bindOnscreenFramebuffer(cJ);
        renderDevice.setViewport(0, 0, width, height);
        renderDevice.gl.clear(renderDevice.gl.COLOR_BUFFER_BIT | renderDevice.gl.DEPTH_BUFFER_BIT);
        if (cO || scale > 1) {
            renderDevice.pushViewportClipping();
            renderDevice.setClipping(0, 0, width * a, height * a);
        }
        if (a0) {
            drawOpaqueDrawList(renderPassQueues[RenderPassType.member2812]);
        } else {
            if (df !== undefined) {
                df.perform(effectState, frustum, bG, false);
            }
            an(gameCycle, cQ.position, viewTransforms, viewMatrix, projectionMatrix, shadowMapTargetIndex, dd, c5, true, false, false);
        }
        if (ReflectionManager.member1020() && cX) {
            renderDevice.pushViewportClipping();
            ReflectionManager.member1193(cJ);
            renderDevice.bindOnscreenFramebuffer(cJ);
            renderDevice.popViewportClipping();
        }
        if (a0) {
            drawAlphaDrawList(renderPassQueues[RenderPassType.member2812]);
            renderPassQueues[RenderPassType.member2812].clearAllGroups();
        } else {
            an(gameCycle, cQ.position, viewTransforms, viewMatrix, projectionMatrix, shadowMapTargetIndex, dd, c5, false, true, true);
        }
        if (c9) {
            ae(gameCycle, cQ, dd, cO ? di : cJ, viewTransforms);
        }
        if (cZ) {
            c(gameCycle, cQ, dd, cO ? di : cJ, viewTransforms);
        }
        if (cS) {
            cy(gameCycle, cQ, dd, cO ? di : cJ, viewTransforms);
        }
        // Crop the render target in texels and resolve directly into the logical scene rectangle.
        const visibleWidth = c1.w - c7.left - c7.right;
        const visibleHeight = c1.h - c7.top - c7.bottom;
        const source = [c7.left * scale, c7.top * scale, visibleWidth * scale, visibleHeight * scale];
        const destination = [c1.x + c7.left, c1.y + c7.top, visibleWidth, visibleHeight];
        if (cO || scale > 1) {
            renderDevice.popViewportClipping();
        }
        if (db.length === 0) {
            renderDevice.member3221(cJ, null, false, 1, source, destination);
        } else {
            while (db.length > 0) {
                const dk = db.shift();
                var colorTexture;
                if (cO) {
                    colorTexture = di.getColorTexture();
                    cO = false;
                } else {
                    colorTexture = db.length % 2 === 0 ? m.getColorTexture() : cm.getColorTexture();
                }
                if (db.length > 0) {
                    dk.perform(colorTexture, db.length % 2 === 0 ? cm : m);
                } else {
                    dk.perform(colorTexture, null, source, destination);
                }
            }
        }
        return cM;
    };
    var aC = function (cJ) {
        const worldBoundingBox = cJ.getWorldBoundingBox();
        if (worldBoundingBox !== undefined && !worldBoundingBox.intersectsBox(cF)) {
            return;
        }
        const entity = cJ.getEntity();
        if (entity !== undefined && entity.member4093 !== undefined) {
            entity.member4093();
        }
        const children = cJ.getChildren();
        if (children !== undefined) {
            for (let cK = 0; cK < children.length; cK++) {
                aC(children[cK]);
            }
        }
    };
    const k = [];
    var updateShadowMap = function (cL, fieldOfView, aspectRatio, near) {
        mat4.perspective(fieldOfView / 2, aspectRatio, near, MapConstants.FINE_PER_SQUARE * 0.5, tempShadowProjMatrix);
        tempFrustum.update(viewMatrix, tempShadowProjMatrix);
        tempFrustum.getNearBottomLeftCorner(shadowFurstumCorners[0]);
        tempFrustum.getNearBottomRightCorner(shadowFurstumCorners[1]);
        tempFrustum.getNearTopLeftCorner(shadowFurstumCorners[2]);
        tempFrustum.getNearTopRightCorner(shadowFurstumCorners[3]);
        tempFrustum.getFarBottomLeftCorner(shadowFurstumCorners[4]);
        tempFrustum.getFarBottomRightCorner(shadowFurstumCorners[5]);
        tempFrustum.getFarTopLeftCorner(shadowFurstumCorners[6]);
        tempFrustum.getFarTopRightCorner(shadowFurstumCorners[7]);
        vec3.identity(shadowFrustumCenter);
        for (let cornerIndex = 0; cornerIndex < shadowFurstumCorners.length; cornerIndex++) {
            vec3.add(shadowFrustumCenter, shadowFurstumCorners[cornerIndex]);
        }
        vec3.scale(shadowFrustumCenter, 1 / 8);
        const cK = effectState.member1016();
        vec3.scale(cK, MapConstants.FINE_PER_SQUARE, cg);
        vec3.add(shadowFrustumCenter, cg, ay);
        mat4.lookAt(ay, shadowFrustumCenter, R, shadowMapViewMatrix);
        mat4.inverse(shadowMapViewMatrix);
        let minX = Number.MAX_VALUE;
        let minY = Number.MAX_VALUE;
        let minZ = Number.MAX_VALUE;
        let maxX = -Number.MAX_VALUE;
        let maxY = -Number.MAX_VALUE;
        let maxZ = -Number.MAX_VALUE;
        for (let i = 0; i < shadowFurstumCorners.length; i++) {
            const corner = shadowFurstumCorners[i];
            mat4.multiplyVec3(shadowMapViewMatrix, corner, temp1Vec3);
            minX = temp1Vec3[0] < minX ? temp1Vec3[0] : minX;
            maxX = temp1Vec3[0] > maxX ? temp1Vec3[0] : maxX;
            minY = temp1Vec3[1] < minY ? temp1Vec3[1] : minY;
            maxY = temp1Vec3[1] > maxY ? temp1Vec3[1] : maxY;
            minZ = temp1Vec3[2] < minZ ? temp1Vec3[2] : minZ;
            maxZ = temp1Vec3[2] > maxZ ? temp1Vec3[2] : maxZ;
        }
        const sunLightShadows = effectState.getEffect(EffectId.SUNLIGHT_SHADOWS);
        position[0] = Math.abs(maxX - minX) / sunLightShadows.getShadowMapResolution();
        position[1] = Math.abs(maxY - minY) / sunLightShadows.getShadowMapResolution();
        minX = Math.floor(minX / position[0]) * position[0];
        minY = Math.floor(minY / position[1]) * position[1];
        maxX = Math.floor(maxX / position[0]) * position[0];
        maxY = Math.floor(maxY / position[1]) * position[1];
        if (renderDevice.isDepthTextureSupported()) {
            mat4.ortho(minX, maxX, minY, maxY, minZ, maxZ + MapConstants.FINE_PER_SQUARE * 2, shadowMapProjMatrix);
        } else {
            mat4.ortho(
                minX,
                maxX,
                minY,
                maxY,
                minZ - MapConstants.FINE_PER_ZONE * 2,
                maxZ + MapConstants.FINE_PER_SQUARE * 2,
                shadowMapProjMatrix
            );
        }
        mat4.ortho(minX, maxX, minY, maxY, minZ - MapConstants.FINE_PER_ZONE * 2, maxZ, o);
        mat4.inverse(shadowMapViewMatrix);
        mat4.scale(shadowMapViewMatrix, am);
        mat4.inverse(shadowMapViewMatrix);
        shadowMapFrustum.update(shadowMapViewMatrix, o);
        sunLightShadows.member959(MapConstants.FINE_PER_SQUARE * 0.4);
        sunLightShadows.member961(MapConstants.FINE_PER_SQUARE * 0.5 - sunLightShadows.member960());
    };
    var bK = function (cG, cI, cH) {
        sceneGraph.visibilityTest2(cG, shadowMapFrustum, shadowMapTargetIndex);
        effectState.member518(EffectId.SUNLIGHT_SHADOWS, {
            shadowMapViewMatrix,
            shadowMapProjMatrix
        });
        const viewTransforms = new ViewTransforms(shadowMapProjMatrix, shadowMapViewMatrix, bl, bG);
        if (a0) {
            drawableQueueManager.member8219(RenderPassType.member2811);
            drawSceneGraph(
                drawableQueueManager,
                cG,
                cI.position,
                viewTransforms,
                viewMatrix,
                projectionMatrix,
                shadowMapTargetIndex,
                cH,
                MapConstants.LEVELS
            );
            sortDrawables(renderPassQueues[RenderPassType.member2811]);
            drawDrawableQueue(renderPassQueues[RenderPassType.member2811], true, true, true);
            renderPassQueues[RenderPassType.member2811].clearAllGroups();
        } else {
            an(
                cG,
                cI.position,
                viewTransforms,
                viewMatrix,
                projectionMatrix,
                shadowMapTargetIndex,
                cH,
                MapConstants.LEVELS,
                true,
                true,
                true
            );
        }
        effectState.member520(EffectId.SUNLIGHT_SHADOWS);
    };
    var c = function (cH, cK, cJ, cL, cI) {
        const cG = effectState.getEffect(EffectId.member96).member1001();
        if (cG !== null) {
            renderDevice.bindOnscreenFramebuffer(cG);
            cG.setDepthRenderbuffer(cL);
        }
        effectState.member518(EffectId.member96);
        if (a0) {
            sortDrawables(renderPassQueues[RenderPassType.member96]);
            drawDrawableQueue(renderPassQueues[RenderPassType.member96], true, false, true);
            renderPassQueues[RenderPassType.member96].clearAllGroups();
        } else {
            an(cH, cK.position, cI, viewMatrix, projectionMatrix, shadowMapTargetIndex, cJ, MapConstants.LEVELS, true, false, true);
        }
        effectState.member520(EffectId.member96, {
            projectionMatrix
        });
    };
    var cy = function (cG, cJ, cI, cK, cH) {
        al = mat4.inverse(cH.projectionMatrix, al);
        effectState.member518(EffectId.member416, {
            member861: al
        });
        if (a0) {
            sortDrawables(renderPassQueues[RenderPassType.member416]);
            drawDrawableQueue(renderPassQueues[RenderPassType.member416], true, true, true);
            renderPassQueues[RenderPassType.member416].clearAllGroups();
        } else {
            an(cG, cJ.position, cH, viewMatrix, projectionMatrix, shadowMapTargetIndex, cI, MapConstants.LEVELS, true, false, true);
        }
        effectState.member520(EffectId.member416, {
            projectionMatrix
        });
    };
    var ae = function (cG, cK, cJ, cL, cI) {
        const cH = effectState.getEffect(EffectId.member117).member576();
        if (cH !== null) {
            renderDevice.bindOnscreenFramebuffer(cH);
            cH.setDepthRenderbuffer(cL);
        }
        effectState.member518(EffectId.member117);
        if (a0) {
            sortDrawables(renderPassQueues[RenderPassType.member117]);
            drawDrawableQueue(renderPassQueues[RenderPassType.member117], true, true, true);
            renderPassQueues[RenderPassType.member117].clearAllGroups();
        } else {
            an(cG, cK.position, cI, viewMatrix, projectionMatrix, shadowMapTargetIndex, cJ, MapConstants.LEVELS, true, false, true);
        }
        effectState.member520(EffectId.member117, {
            projectionMatrix
        });
    };
    var L = function (cX, cI, cU, cY) {
        ReflectionManager.member1189(cX, cI);
        const cP = Math.floor(cU[0] / MapConstants.FINE_PER_SQUARE) - minSquareX;
        const cN = Math.floor(cU[2] / MapConstants.FINE_PER_SQUARE) - minSquareZ;
        let cV = cP - 1;
        if (cV < 0) {
            cV = 0;
        }
        let cR = cP + 1;
        if (cR > squaresLengthX) {
            cR = squaresLengthX;
        }
        let cS = cN - 1;
        if (cS < 0) {
            cS = 0;
        }
        let cQ = cN + 1;
        if (cQ > squaresLengthZ) {
            cQ = squaresLengthZ;
        }
        let cO = -Number.MAX_VALUE;
        let cT = Number.MAX_VALUE;
        let cK = -Number.MAX_VALUE;
        let cW = false;
        for (let cH = cV; cH <= cR; ++cH) {
            for (let cG = cS; cG <= cQ; ++cG) {
                const cJ = squares[cH][cG];
                if (cJ === undefined) {
                    continue;
                }
                const waterContainer = cJ.getWaterContainer();
                if (waterContainer === null) {
                    continue;
                }
                if (!waterContainer.member4516()) {
                    continue;
                }
                cW = true;
                const cZ = waterContainer.member4520();
                if (cZ > cK) {
                    cK = cZ;
                }
                const cM = waterContainer.member4517(frustum, viewMatrix, cU);
                if (cM !== undefined && cM[0] !== undefined && cM[1] < cT) {
                    cO = cM[0];
                    cT = cM[1];
                }
            }
        }
        if (!cW) {
            return false;
        }
        const cL = cY / at;
        const c0 = be - y;
        if (c0 > 0) {
            y += cL;
            if (y >= 1) {
                y = 1;
            }
        } else if (c0 < 0) {
            y -= cL;
        }
        if (y <= 0) {
            y = 0;
            be = 1;
            ai = cO;
        }
        if (cO !== ai) {
            if (Math.abs(cO - ai) < 128) {
                ai = cO;
            } else {
                be = 0;
            }
        }
        i = cK;
        bJ = mat4.member355(b1, -ai);
        mat4.member340(bJ, bl, aX);
        mat4.multiplyVec3(bJ, bG, bR);
        mat4.multiply(viewMatrix, bJ, aq);
        aF.update(aq, projectionMatrix);
        return true;
    };
    var av = function (cI, cK, cJ, cG, cH) {
        ReflectionManager.member1181(ai - i);
        ReflectionManager.member1183(y);
        sceneGraph.visibilityTest2(cI, aF, shadowMapTargetIndex);
        ReflectionManager.member1191();
        let skyboxEffect = undefined;
        let cN = false;
        if (effectState.isEffectEnabled(EffectId.SKYBOX)) {
            skyboxEffect = effectState.getEffect(EffectId.SKYBOX);
            if (P !== undefined && P.member3203() && Q !== null && aK !== null) {
                cN = true;
                skyboxEffect.member946(Q);
            }
        }
        const viewTransforms = new ViewTransforms(projectionMatrix, aq, aX, bG);
        if (a0) {
            drawableQueueManager.member8219(RenderPassType.GLOBAL_ENVIRONMENTMAPPING);
            if (skyboxEffect !== undefined) {
                drawableQueueManager.drawSortMode = DrawableQueue.DrawableGroup.OPAQUE;
                skyboxEffect.gatherDrawCommands(drawableQueueManager, effectState, aF, bR, true);
            }
            drawSceneGraph(
                drawableQueueManager,
                cI,
                cK.position,
                viewTransforms,
                viewMatrix,
                projectionMatrix,
                shadowMapTargetIndex,
                cJ,
                MapConstants.LEVELS
            );
            sortDrawables(renderPassQueues[RenderPassType.GLOBAL_ENVIRONMENTMAPPING]);
            drawDrawableQueue(renderPassQueues[RenderPassType.GLOBAL_ENVIRONMENTMAPPING], true, true, true);
            renderPassQueues[RenderPassType.GLOBAL_ENVIRONMENTMAPPING].clearAllGroups();
        } else {
            if (skyboxEffect !== undefined) {
                skyboxEffect.perform(effectState, aF, bR, true);
            }
            an(
                cI,
                cK.position,
                viewTransforms,
                viewMatrix,
                projectionMatrix,
                shadowMapTargetIndex,
                cJ,
                MapConstants.LEVELS,
                true,
                true,
                true
            );
        }
        if (cN) {
            const effect = effectState.getEffect(EffectId.SKYBOX);
            effect.member946(undefined);
        }
        ReflectionManager.member1199(cG, cH);
    };
    World.member4194 = function (cP) {
        const worldBoundingBox = cP.getNode().getWorldBoundingBox();
        const cW = Math.floor(worldBoundingBox.minPoint[0] / MapConstants.FINE_PER_SQUARE);
        const cU = Math.floor(worldBoundingBox.minPoint[2] / MapConstants.FINE_PER_SQUARE);
        const cV = Math.floor(worldBoundingBox.maxPoint[0] / MapConstants.FINE_PER_SQUARE);
        const cT = Math.floor(worldBoundingBox.maxPoint[2] / MapConstants.FINE_PER_SQUARE);
        let cJ = false;
        let cG = false;
        cP.member4080(cG);
        member8253: for (let cR = cW; cR <= cV; ++cR) {
            for (let cN = cU; cN <= cT; ++cN) {
                const square = this.getSquare(cR, cN);
                if (square === undefined) {
                    continue;
                }
                const waterContainer = square.getWaterContainer();
                if (waterContainer === null) {
                    cJ = true;
                    continue;
                }
                const waterPatches = waterContainer.getWaterPatches();
                if (waterPatches === null) {
                    cJ = true;
                    continue;
                }
                for (let cK = 0; cK < waterPatches.length; ++cK) {
                    const cL = waterPatches[cK];
                    if (!cL.member2286.member2275()) {
                        cJ = true;
                        continue;
                    }
                    if (!cL.member2286.member2239) {
                        continue;
                    }
                    const cH = cL.getNode().getWorldBoundingBox();
                    const cO = bX(worldBoundingBox, cH);
                    cG ||= cO <= MapConstants.FINE_PER_TILE * 20 * MapConstants.FINE_PER_TILE * 20;
                    if (cG) {
                        break member8253;
                    }
                }
            }
        }
        if (!cG && cJ) {
            return false;
        }
        cP.member4080(cG);
        return true;
    };
    var bX = function (cN, cG) {
        let cH = 0;
        const cQ = cN.minPoint[0] - cG.maxPoint[0];
        const cP = cN.maxPoint[0] - cG.maxPoint[0];
        const cO = cN.minPoint[0] - cG.minPoint[0];
        const cM = Math.min(Math.abs(cQ), Math.min(Math.abs(cP), Math.abs(cO)));
        if (cM > 0) {
            cH += cM * cM;
        }
        const cL = cN.minPoint[2] - cG.maxPoint[2];
        const cK = cN.maxPoint[2] - cG.maxPoint[2];
        const cJ = cN.minPoint[2] - cG.minPoint[2];
        const cI = Math.min(Math.abs(cL), Math.min(Math.abs(cK), Math.abs(cJ)));
        if (cI > 0) {
            cH += cI * cI;
        }
        return cH;
    };
    World.member8254 = function () {
        const cV = 4294967295;
        const cL = true;
        let cR = 0;
        const cT = 256;
        const effect = effectState.getEffect(EffectId.SUNLIGHT_SHADOWS);
        if (effect !== null && effect.isEnabled()) {
            const cH = effect.member983();
            if (cH !== null) {
                renderDevice.member3611.member3774(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cH, cL);
                cR += 1;
            }
        }
        const cU = effectState.getEffect(EffectId.member96);
        if (cU !== null && cU.isEnabled()) {
            const cN = cU.member1000();
            if (cN !== null) {
                renderDevice.member3611.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cN, cL);
                cR += 1;
            }
        }
        const cX = effectState.getEffect(EffectId.member416);
        if (cX !== null && cX.isEnabled()) {
            const cJ = cX.member846();
            if (cJ !== null) {
                renderDevice.member3611.member3774(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cJ, cL);
                cR += 1;
            }
        }
        const cG = effectState.getEffect(EffectId.member117);
        if (cG !== null && cG.isEnabled()) {
            const cK = cG.member574();
            if (cK !== null) {
                renderDevice.member3611.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cK, cL);
                cR += 1;
            }
        }
        const cI = ReflectionManager.member1201();
        if (cI !== null) {
            renderDevice.member3611.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cI, cL);
            cR += 1;
        }
        const cS = effectState.getEffect(EffectId.member502);
        if (cS !== null && cS.isEnabled()) {
            const cM = cS.member920();
            if (cM !== null) {
                renderDevice.member3611.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cM, cL);
                cR += 1;
            }
            const cQ = cS.member921();
            if (cQ !== null) {
                renderDevice.member3611.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cQ, cL);
                cR += 1;
            }
            const cP = cS.member922();
            if (cP !== null) {
                renderDevice.member3611.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cP, cL);
                cR += 1;
            }
            const cO = cS.member923();
            if (cO !== null) {
                renderDevice.member3611.member3598(cR * cT, 0, (cR + 1) * cT, cT, cV, 0, 0, 1, 1, cO, cL);
                cR += 1;
            }
        }
    };
    function drawAlphaFirstDrawList(drawableQueue) {
        const drawList = drawableQueue.alphaFirstDrawList.data;
        for (let i = 0; i < drawableQueue.alphaFirstDrawList.drawCount; ++i) {
            drawList[i].execute();
        }
    }
    function drawAlphaLastDrawList(drawableQueue) {
        const drawList = drawableQueue.alphaLastDrawList.data;
        for (let i = 0; i < drawableQueue.alphaLastDrawList.drawCount; ++i) {
            drawList[i].execute();
        }
    }
    function drawAlphaDrawList(drawableQueue) {
        drawAlphaFirstDrawList(drawableQueue);
        drawAlphaLastDrawList(drawableQueue);
    }
    function drawOpaqueDrawList(drawableQueue) {
        const list = drawableQueue.opaqueDrawList.data;
        for (let i = 0; i < drawableQueue.opaqueDrawList.drawCount; ++i) {
            list[i].execute();
        }
    }
    function drawDrawableQueue(drawableQueue, drawOpaque, drawAlphaFirst, drawAlphaLast) {
        if (drawOpaque) {
            drawOpaqueDrawList(drawableQueue);
        }
        if (drawAlphaFirst) {
            drawAlphaFirstDrawList(drawableQueue);
        }
        if (drawAlphaLast) {
            drawAlphaLastDrawList(drawableQueue);
        }
    }
    function drawSceneNode(cJ, node, cycle, cR, viewTransforms, viewMatrix, projectionMatrix, targetIndex, cU, cH) {
        if (node.getVisibilityTestCycle(targetIndex) !== cycle) {
            return;
        }
        const entity = node.getEntity();
        if (
            entity !== undefined &&
            entity.mainDraw !== undefined &&
            !LinkMapConstants.member1178(entity.member4081(), entity.member4054(), cH)
        ) {
            const worldTransform = node.getWorldTransform();
            node.computeEyeDepth(viewTransforms.viewMatrix);
            entity.member3408(cycle, worldTransform, viewMatrix, projectionMatrix, cU);
            if (entity.member4075() && entity.member4077()) {
                const drawSortMode = entity.getDrawSortMode();
                cJ.drawEyeDepth = node.getEyeDepth();
                if ((drawSortMode & DrawableSortFlags.FLAG_ALPHA_LAST) !== 0) {
                    const cT = entity.getDrawSortMode();
                    cJ.drawSortMode = DrawableQueue.DrawableGroup.ALPHA_LAST;
                    entity.gatherDrawCommands(
                        cJ,
                        viewTransforms,
                        worldTransform,
                        cU,
                        (cT & DrawableSortFlags.member4143) === DrawableSortFlags.member4143 ? undefined : AlphaMode.BLENDED
                    );
                } else if ((drawSortMode & DrawableSortFlags.FLAG_ALPHA_FIRST) !== 0) {
                    cJ.drawSortMode = DrawableQueue.DrawableGroup.ALPHA_FIRST;
                    entity.gatherDrawCommands(cJ, viewTransforms, worldTransform, cU, AlphaMode.BLENDED);
                }
                if ((drawSortMode & DrawableSortFlags.FLAG_OPAQUE) !== 0) {
                    cJ.drawSortMode = DrawableQueue.DrawableGroup.OPAQUE;
                    entity.gatherDrawCommands(cJ, viewTransforms, worldTransform, cU, AlphaMode.OPAQUE);
                }
            }
        }
        const children = node.getChildren();
        if (children !== undefined) {
            for (let childIndex = 0; childIndex < children.length; childIndex++) {
                drawSceneNode(cJ, children[childIndex], cycle, cR, viewTransforms, viewMatrix, projectionMatrix, targetIndex, cU, cH);
            }
        }
    }
    const sortOpaqueDrawList = function (cH, cG) {
        if (cH.priority !== cG.priority) {
            return cH.priority - cG.priority;
        }
        if (cH.shaderTypeID !== cG.shaderTypeID) {
            return cH.shaderTypeID - cG.shaderTypeID;
        }
        if (cH.member425 !== cG.member425) {
            return cH.member425 - cG.member425;
        }
        return cH.drawEyeDepth - cG.drawEyeDepth;
    };
    const sortAlphaDrawList = function (drawCommand1, drawCommadn2) {
        if (drawCommand1.drawEyeDepth !== drawCommadn2.drawEyeDepth) {
            return drawCommand1.drawEyeDepth - drawCommadn2.drawEyeDepth;
        }
        if (drawCommand1.member865 !== drawCommadn2.member865) {
            return drawCommand1.member865 - drawCommadn2.member865;
        }
        if (drawCommand1.member864 !== drawCommadn2.member864) {
            return drawCommand1.member864 - drawCommadn2.member864;
        }
        if (drawCommand1.member866 !== drawCommadn2.member866) {
            return drawCommand1.member866 - drawCommadn2.member866;
        }
        if (drawCommand1.shaderTypeID !== drawCommadn2.shaderTypeID) {
            return drawCommand1.shaderTypeID - drawCommadn2.shaderTypeID;
        }
        if (drawCommand1.member425 !== drawCommadn2.member425) {
            return drawCommand1.member425 - drawCommadn2.member425;
        }
        return 0;
    };
    function sortDrawables(drawableQueue) {
        drawableQueue.opaqueDrawList.data.length = drawableQueue.opaqueDrawList.drawCount;
        drawableQueue.opaqueDrawList.data.sort(sortOpaqueDrawList);
        drawableQueue.alphaFirstDrawList.data.length = drawableQueue.alphaFirstDrawList.drawCount;
        drawableQueue.alphaFirstDrawList.data.sort(sortAlphaDrawList);
        drawableQueue.alphaLastDrawList.data.length = drawableQueue.alphaLastDrawList.drawCount;
        drawableQueue.alphaLastDrawList.data.sort(sortAlphaDrawList);
    }
    function drawSceneGraph(cI, gameCycle, cN, viewTransforms, viewMatrix, projectionMatrix, cK, cO, levelCount) {
        drawSceneNode(cI, sceneGraph.getRootNode(), gameCycle, cN, viewTransforms, viewMatrix, projectionMatrix, cK, cO, levelCount);
    }
    const sortByEyeDepth = function (drawable1, drawable2) {
        return drawable1.getEyeDepth() - drawable2.getEyeDepth();
    };
    var an = function (cJ, cQ, cM, cO, cH, cK, cS, cI, cL, cG, cP) {
        if (cL) {
            G(cJ, sceneGraph.getRootNode(), cM, cO, cH, cK, cS, cI);
        }
        if (cG) {
            bv.length = a6;
            bv.sort(sortByEyeDepth);
            for (var cN = 0; cN < a6; cN++) {
                bv[cN].getEntity().mainDraw(cM, bv[cN].getWorldTransform(), cS, AlphaMode.BLENDED);
            }
            a6 = 0;
        }
        if (cP) {
            ap.length = b0;
            ap.sort(sortByEyeDepth);
            for (var cN = 0; cN < b0; cN++) {
                const drawSortMode = ap[cN].getEntity().getDrawSortMode();
                ap[cN]
                    .getEntity()
                    .mainDraw(
                        cM,
                        ap[cN].getWorldTransform(),
                        cS,
                        (drawSortMode & DrawableSortFlags.member4143) === DrawableSortFlags.member4143 ? undefined : AlphaMode.BLENDED
                    );
            }
            b0 = 0;
        }
    };
    var G = function (cJ, cL, cM, cP, cG, cK, cR, cH) {
        if (cL.getVisibilityTestCycle(cK) !== cJ) {
            return;
        }
        const entity = cL.getEntity();
        if (
            entity !== undefined &&
            entity.mainDraw !== undefined &&
            !LinkMapConstants.member1178(entity.member4081(), entity.member4054(), cH)
        ) {
            const worldTransform = cL.getWorldTransform();
            cL.computeEyeDepth(cM.viewMatrix);
            entity.member3408(cJ, worldTransform, cP, cG, cR);
            if (entity.member4075() && entity.member4077()) {
                const drawSortMode = entity.getDrawSortMode();
                if ((drawSortMode & DrawableSortFlags.FLAG_ALPHA_LAST) !== 0) {
                    ap[b0++] = cL;
                } else if ((drawSortMode & DrawableSortFlags.FLAG_ALPHA_FIRST) !== 0) {
                    bv[a6++] = cL;
                }
                if ((drawSortMode & DrawableSortFlags.FLAG_OPAQUE) !== 0) {
                    entity.mainDraw(cM, worldTransform, cR, AlphaMode.OPAQUE);
                }
            }
        }
        const children = cL.getChildren();
        if (children !== undefined) {
            for (let cI = 0; cI < children.length; cI++) {
                G(cJ, children[cI], cM, cP, cG, cK, cR, cH);
            }
        }
    };
    World.member8255 = function (cK, cL, cJ, cI, cM) {
        t = cL;
        if (b5 === undefined) {
            return;
        }
        const cG = b5.member4717();
        if (cG === null) {
            return;
        }
        let cH = cG.member3223(
            Math.floor((cK.position[0] / MapConstants.FINE_PER_ZONE) % MapConstants.ZONES_PER_SQUARE),
            Math.floor((cK.position[2] / MapConstants.FINE_PER_ZONE) % MapConstants.ZONES_PER_SQUARE)
        );
        if (cH === null) {
            return;
        }
        if (t !== undefined) {
            az.member3221(cH);
            az.member3212(t);
            cH = az;
        }
        if (!cH.equals(P)) {
            b4(cH, P === undefined, cJ, cI, cM);
            P = cH;
        }
    };
    var S = function (cK, cJ, cN) {
        const cH = b5.member4717();
        if (cH !== null) {
            let cI = cH.member3223(
                Math.floor((cK.position[0] / MapConstants.FINE_PER_ZONE) % MapConstants.ZONES_PER_SQUARE),
                Math.floor((cK.position[2] / MapConstants.FINE_PER_ZONE) % MapConstants.ZONES_PER_SQUARE)
            );
            if (cI !== null) {
                if (t !== undefined) {
                    az.member3221(cI);
                    az.member3212(t);
                    cI = az;
                }
            }
            if (cI !== null && (!cI.equals(P) || bC)) {
                b4(cI, P === undefined, T, cJ, cN);
                P = cI;
                bC = false;
            }
        }
        if (Q === null) {
            let cG = undefined;
            if (bm !== undefined) {
                cG = bm.member6109();
            }
            Q = P.member3211(js5ResourceProvider, cG);
            if (Q !== null && Q !== undefined) {
                const effect = effectState.getEffect(EffectId.member501);
                effect.member1005(Q);
            }
        }
        if (aK === null) {
            aK = P.member3200(configProvider, js5ResourceProvider);
            if (aK !== null && aK !== undefined) {
                const cL = effectState.getEffect(EffectId.SKYBOX);
                cL.member945(aK, T);
            }
        }
        ca(cJ, cN);
    };
    var b4 = function (cM, cV, cQ, cX, cN) {
        if (cV) {
            cQ = 0;
        }
        const cS = cM.member3193();
        effectState.member1008(
            new Float32Array([((cS >> 24) & 255) / 255, ((cS >> 16) & 255) / 255, ((cS >> 8) & 255) / 255, (cS & 255) / 255]),
            cQ
        );
        const cP = cM.member1471();
        let cG = cM.member3190();
        cG = (0.7 + 0.3) * cG;
        effectState.member1009(
            new Float32Array([(((cP >> 24) & 255) / 255) * cG, (((cP >> 16) & 255) / 255) * cG, (((cP >> 8) & 255) / 255) * cG]),
            cQ
        );
        const cK = cM.member3191();
        effectState.member1010(
            new Float32Array([(((cP >> 24) & 255) / 255) * cK, (((cP >> 16) & 255) / 255) * cK, (((cP >> 8) & 255) / 255) * cK]),
            cQ
        );
        const cL = cM.member3192();
        effectState.member1011(
            new Float32Array([(((cP >> 24) & 255) / 255) * cL, (((cP >> 16) & 255) / 255) * cL, (((cP >> 8) & 255) / 255) * cL]),
            cQ
        );
        const sunDir = cM.getSunDir();
        effectState.member1012(sunDir, cQ);
        const effect = effectState.getEffect(EffectId.member500);
        effect.member879(new Float32Array([0, 0, 0, 0]), cQ);
        effect.member878(LODConstants.member4692(cM.member3194(), cX, cN), cQ);
        let cH = undefined;
        if (bm !== undefined) {
            cH = bm.member6109();
        }
        Q = cM.member3211(js5ResourceProvider, cH);
        if (Q !== null && Q !== undefined) {
            const cR = effectState.getEffect(EffectId.member501);
            cR.member1005(Q);
        }
        const cW = effectState.getEffect(EffectId.member502);
        cW.member924([cM.member3197(), cM.member3196(), cM.member3195()], cQ);
        const cT = effectState.getEffect(EffectId.LEVELS);
        cT.member994([cM.member3204(), cM.member3205(), cM.member3206(), cM.member3207(), cM.member3208()], cQ);
        const cJ = effectState.getEffect(EffectId.member503);
        cJ.member996(cM.member3209(), cM.member3210(), cQ);
        aK = cM.member3200(configProvider, js5ResourceProvider);
        if (aK !== null && aK !== undefined) {
            const cI = effectState.getEffect(EffectId.SKYBOX);
            cI.member945(aK, cQ);
        }
    };
    World.member8256 = function (cG, cI) {
        const effect = effectState.getEffect(EffectId.member500);
        if (P !== undefined) {
            effect.member878(LODConstants.member4692(P.member3194(), cG, cI), T);
        } else {
            effect.member878(LODConstants.member4692(0, cG, cI), T);
        }
    };
    var ca = World.member8256;
    World.member8257 = function (cG) {
        if (P !== undefined) {
            P.member3199(cG);
            aK = null;
        }
    };
    World.member7278 = function (cG, cI, cH) {
        return cl(cG, cH, cI);
    };
    var cl = function (cO, cW, cM) {
        if (cW[0] === 0 && cW[1] === 0 && cW[2] === 0) {
            return;
        }
        bN = -1;
        cv = -1;
        bL = -1;
        cs = -1;
        if (aA === null && js5ResourceProvider.indexReady(Js5Archive.JS5_WORLDMAPLABELS)) {
            const index = js5ResourceProvider.getIndex(Js5Archive.JS5_WORLDMAPLABELS);
            const groupId = index.getGroupId(currentWorldMapArea.getDebugName());
            if (groupId !== undefined) {
                const c0 = js5ResourceProvider.groupReady(Js5Archive.JS5_WORLDMAPLABELS, groupId);
                if (c0) {
                    const packet = js5ResourceProvider.getFile(Js5Archive.JS5_WORLDMAPLABELS, groupId, 0, Js5FetchPriority.member840);
                    if (packet !== undefined) {
                        const cU = packet.g2();
                        aA = new Array(cU);
                        for (let c6 = 0; c6 < cU; c6++) {
                            aA[c6] = {
                                grid: new CoordGrid(packet.g4()),
                                member8258: packet.g2(),
                                member8259: packet.g1() === 1
                            };
                        }
                    }
                }
            } else {
                aA = new Array(0);
            }
        }
        const da = Math.floor(cW[0] / MapConstants.FINE_PER_ZONE);
        const c7 = Math.floor(cW[2] / MapConstants.FINE_PER_ZONE);
        let cX = false;
        if (da !== I || c7 !== F) {
            cX = true;
            if (bb === undefined) {
                bb = Date.now();
            }
            if (aI === undefined) {
                aI = Date.now();
            }
        }
        I = da;
        F = c7;
        const cS = 9;
        let c2 = cS;
        if (cc) {
            c2 = 99999;
        }
        var cQ = true;
        const loadSquareX = Math.floor(cW[0] / MapConstants.FINE_PER_SQUARE) - minSquareX;
        const loadSquareZ = Math.floor(cW[2] / MapConstants.FINE_PER_SQUARE) - minSquareZ;
        const cK = LODConstants.member4687();
        let c5 = 0;
        if (cK === LODLevel.MAX) {
            c5 = Math.floor(LODConstants.getDistanceForMax() / MapConstants.FINE_PER_SQUARE);
        } else if (cK === LODLevel.HIGH) {
            c5 = Math.floor(LODConstants.getDistanceForHigh() / MapConstants.FINE_PER_SQUARE);
        } else if (cK === LODLevel.MEDIUM) {
            c5 = Math.floor(LODConstants.getDistanceForMedium() / MapConstants.FINE_PER_SQUARE);
        } else if (cK === LODLevel.LOW) {
            c5 = Math.floor(LODConstants.getDistanceForLow() / MapConstants.FINE_PER_SQUARE);
        } else if (cK === LODLevel.MIN) {
            c5 = Math.floor(LODConstants.getDistanceForMin(cW[1]) / MapConstants.FINE_PER_SQUARE);
        }
        if (g()) {
            c5 = Math.max(squaresLengthX, squaresLengthZ);
        }
        if (c5 < 1) {
            c5 = 1;
        }
        var cQ = loadSquareX >= 0 && loadSquareX <= squaresLengthX && loadSquareZ >= 0 && loadSquareZ <= squaresLengthZ;
        if (loadSquareX >= 0 && loadSquareX <= squaresLengthX && loadSquareZ >= 0 && loadSquareZ <= squaresLengthZ) {
            if (
                !createMapSquare(
                    loadSquareX,
                    loadSquareZ,
                    cO,
                    renderDevice,
                    js5ResourceProvider,
                    configProvider,
                    r,
                    cW,
                    0,
                    c5,
                    minSquareX + loadSquareX,
                    minSquareZ + loadSquareZ,
                    cX,
                    cM
                )
            ) {
                cQ = false;
                c2--;
            }
            b5 = squares[loadSquareX][loadSquareZ];
            ax[0] = loadSquareX + minSquareX;
            ax[1] = loadSquareZ + minSquareZ;
        }
        if (cQ && aI !== undefined) {
            var cG = 'Centre map square build took: ' + (Date.now() - aI) + 'ms';
            var cZ = DebugMonitor.document.getElementById('lastcentrebuildtime');
            if (cZ !== null) {
                cZ.textContent = cG;
            }
            aI = undefined;
        }
        bN = loadSquareX - c5;
        cv = loadSquareX + c5;
        bL = loadSquareZ - c5;
        cs = loadSquareZ + c5;
        member8260: for (let delta = 1; delta <= c5; delta++) {
            let minLoadSquareX = loadSquareX - delta;
            if (minLoadSquareX < 0) {
                minLoadSquareX = 0;
            }
            let maxLoadSquareX = loadSquareX + delta;
            if (maxLoadSquareX > squaresLengthX) {
                maxLoadSquareX = squaresLengthX;
            }
            let minLoadSquareZ = loadSquareZ - delta + 1;
            if (minLoadSquareZ < 0) {
                minLoadSquareZ = 0;
            }
            let maxLoadSquareZ = loadSquareZ + delta - 1;
            if (maxLoadSquareZ > squaresLengthZ) {
                maxLoadSquareZ = squaresLengthZ;
            }
            if (loadSquareZ + delta >= 0 && loadSquareZ + delta <= squaresLengthZ) {
                for (var c9 = minLoadSquareX; c9 <= maxLoadSquareX; c9++) {
                    if (
                        !createMapSquare(
                            c9,
                            loadSquareZ + delta,
                            cO,
                            renderDevice,
                            js5ResourceProvider,
                            configProvider,
                            r,
                            cW,
                            delta,
                            c5,
                            minSquareX + loadSquareX,
                            minSquareZ + loadSquareZ,
                            cX,
                            cM
                        )
                    ) {
                        c2--;
                        if (c2 === 0) {
                            break member8260;
                        }
                    }
                }
            }
            if (loadSquareZ - delta >= 0 && loadSquareZ - delta <= squaresLengthZ) {
                for (var c9 = minLoadSquareX; c9 <= maxLoadSquareX; c9++) {
                    if (
                        !createMapSquare(
                            c9,
                            loadSquareZ - delta,
                            cO,
                            renderDevice,
                            js5ResourceProvider,
                            configProvider,
                            r,
                            cW,
                            delta,
                            c5,
                            minSquareX + loadSquareX,
                            minSquareZ + loadSquareZ,
                            cX,
                            cM
                        )
                    ) {
                        c2--;
                        if (c2 === 0) {
                            break member8260;
                        }
                    }
                }
            }
            if (loadSquareX + delta >= 0 && loadSquareX + delta <= squaresLengthX) {
                for (var c8 = minLoadSquareZ; c8 <= maxLoadSquareZ; c8++) {
                    if (
                        !createMapSquare(
                            loadSquareX + delta,
                            c8,
                            cO,
                            renderDevice,
                            js5ResourceProvider,
                            configProvider,
                            r,
                            cW,
                            delta,
                            c5,
                            minSquareX + loadSquareX,
                            minSquareZ + loadSquareZ,
                            cX,
                            cM
                        )
                    ) {
                        c2--;
                        if (c2 === 0) {
                            break member8260;
                        }
                    }
                }
            }
            if (loadSquareX - delta >= 0 && loadSquareX - delta <= squaresLengthX) {
                for (var c8 = minLoadSquareZ; c8 <= maxLoadSquareZ; c8++) {
                    if (
                        !createMapSquare(
                            loadSquareX - delta,
                            c8,
                            cO,
                            renderDevice,
                            js5ResourceProvider,
                            configProvider,
                            r,
                            cW,
                            delta,
                            c5,
                            minSquareX + loadSquareX,
                            minSquareZ + loadSquareZ,
                            cX,
                            cM
                        )
                    ) {
                        c2--;
                        if (c2 === 0) {
                            break member8260;
                        }
                    }
                }
            }
        }
        for (var c8 = cs + 1; c8 <= aM; c8++) {
            for (var c9 = D; c9 <= aO; c9++) {
                if (c9 >= 0 && c8 >= 0 && c9 <= squaresLengthX && c8 <= squaresLengthZ) {
                    destroyMapSquare(squares[c9][c8]);
                    squares[c9][c8] = undefined;
                }
            }
        }
        for (var c8 = bL - 1; c8 >= C; c8--) {
            for (var c9 = D; c9 <= aO; c9++) {
                if (c9 >= 0 && c8 >= 0 && c9 <= squaresLengthX && c8 <= squaresLengthZ) {
                    destroyMapSquare(squares[c9][c8]);
                    squares[c9][c8] = undefined;
                }
            }
        }
        for (var c9 = cv + 1; c9 <= aO; c9++) {
            for (var c8 = C; c8 <= aM; c8++) {
                if (c9 >= 0 && c8 >= 0 && c9 <= squaresLengthX && c8 <= squaresLengthZ) {
                    destroyMapSquare(squares[c9][c8]);
                    squares[c9][c8] = undefined;
                }
            }
        }
        for (var c9 = bN - 1; c9 >= D; c9--) {
            for (var c8 = C; c8 <= aM; c8++) {
                if (c9 >= 0 && c8 >= 0 && c9 <= squaresLengthX && c8 <= squaresLengthZ) {
                    destroyMapSquare(squares[c9][c8]);
                    squares[c9][c8] = undefined;
                }
            }
        }
        D = bN;
        aO = cv;
        C = bL;
        aM = cs;
        let cJ = 0,
            cI = 0,
            cP = 0;
        for (var c9 = bN; c9 <= cv; c9++) {
            for (var c8 = bL; c8 <= cs; c8++) {
                if (c9 >= 0 && c8 >= 0 && c9 <= squaresLengthX && c8 <= squaresLengthZ) {
                    const c4 = squares[c9][c8];
                    if (c4 !== undefined) {
                        cJ++;
                        if (c4.member4062()) {
                            cI++;
                        } else if (c4.member4058() <= LODLevel.MEDIUM) {
                            cP++;
                        }
                    }
                }
            }
        }
        cc = false;
        if (g()) {
            worldMap3DViewLighting.member1537 = false;
        }
        if (c2 === cS && bb !== undefined) {
            var cG = 'All map squares build took: ' + (Date.now() - bb) + 'ms';
            var cZ = DebugMonitor.document.getElementById('lastmapbuildtime');
            if (cZ !== null) {
                cZ.textContent = cG;
            }
            bb = undefined;
        }
        if (cJ === 0) {
            return 0;
        } else {
            return ((cI + cP / 2) / cJ) * 100;
        }
    };
    var createMapSquare = function (squareX, squareZ, cL, cV, cS, cH, cY, cP, cJ, cW, cO, cN, cQ, cK) {
        let square = squares[squareX][squareZ];
        if (square === undefined) {
            const node = new GraphNode();
            let cG = undefined;
            if (br !== undefined) {
                cG = B(br, minSquareX + squareX, minSquareZ + squareZ);
            }
            square = squares[squareX][squareZ] = new MapSquare(
                node,
                sceneGraph.getRootNode(),
                World,
                minSquareX + squareX,
                minSquareZ + squareZ,
                cG
            );
            node.setEntity(square);
            position[0] = (minSquareX + squareX) * MapConstants.FINE_PER_SQUARE;
            position[1] = 0;
            position[2] = (minSquareZ + squareZ) * MapConstants.FINE_PER_SQUARE;
            node.setPosition(position);
            sceneGraph.getRootNode().addChild(node);
            if (g()) {
                square.setTerrainImpostor(cV, squareX, squareZ);
            }
        }
        const cT = square.getNode();
        const aabb = cT.getWorldBoundingBox();
        let cX;
        if (g()) {
            a7.setAabb(aabb);
            a7.scale(2);
            const c1 = bG[1] * bG[1];
            const cR = !frustum.intersectsBox(a7);
            cX = LODConstants.getWorldMapLODForDistance(c1, cR);
        } else {
            cX = LODConstants.getLODForDistance(aabb.member1809(cP));
        }
        square.member4061(cX);
        if (!square.member4062() || cQ || cc || (g() && worldMap3DViewLighting.member1537 === true)) {
            const cM = square.build(cL, cV, cS, cH, cY, q, cP, cJ, cW, cO, cN, cK, bo.member4421, worldMap3DViewLighting);
            if (cM && g()) {
                cT.getTranslation(position);
                aB.push({
                    member8261: square,
                    member8262: position[0],
                    member8263: position[2]
                });
                square.clearTerrainImpostor();
            }
            return cM;
        } else {
            return true;
        }
    };
    var destroyMapSquare = function (cH) {
        if (cH !== undefined) {
            cH.destroy();
            const node = cH.getNode();
            sceneGraph.getRootNode().removeChild(node);
        }
    };
    World.member8264 = function (cK, cH, cJ) {
        for (let cG = 0; cG < ad; cG++) {
            const cI = aw[cG].member4066();
            if (cI.member4101(cK, cH)) {
                cJ.push(aw[cG]);
            }
        }
    };
    World.member4374 = function (cH, cN, cO) {
        let position = cH.position;
        if (cO) {
            position = bG;
        }
        const cM = Math.floor(position[0] / MapConstants.FINE_PER_SQUARE) - minSquareX;
        const cK = Math.floor(position[2] / MapConstants.FINE_PER_SQUARE) - minSquareZ;
        if (squares === undefined) {
            return 0;
        }
        if (cM < 0 || cM >= squares.length) {
            return 0;
        }
        if (cK < 0 || cK >= squares[cM].length) {
            return 0;
        }
        let cT = 0;
        let cG = cM,
            cS = cM;
        if (position[0] % MapConstants.FINE_PER_SQUARE > MapConstants.FINE_PER_SQUARE - MapConstants.FINE_PER_TILE * 8) {
            cS++;
        } else if (position[0] % MapConstants.FINE_PER_SQUARE < MapConstants.FINE_PER_TILE * 8) {
            cG--;
        }
        let cV = cK,
            cR = cK;
        if (position[2] % MapConstants.FINE_PER_SQUARE > MapConstants.FINE_PER_SQUARE - MapConstants.FINE_PER_TILE * 8) {
            cR++;
        } else if (position[2] % MapConstants.FINE_PER_SQUARE < MapConstants.FINE_PER_TILE * 8) {
            cV--;
        }
        for (let cP = cG; cP <= cS; cP++) {
            for (let cL = cV; cL <= cR; cL++) {
                if (cP < 0 || cP >= squares.length) {
                    continue;
                }
                if (cL < 0 || cL >= squares[cP].length) {
                    continue;
                }
                const cJ = squares[cP][cL];
                if (cJ === undefined || cJ.getLOD() > LODLevel.LOW || cJ.getLOD() > LODConstants.member4687()) {
                    continue;
                }
                const lightSources = cJ.getLightSources();
                if (lightSources === null) {
                    return -1;
                }
                for (let cI = 0; cI < lightSources.length; cI++) {
                    if (aj(cN, cT, lightSources[cI], cH.level, position, cO)) {
                        cT++;
                    }
                }
            }
        }
        return cT;
    };
    var aj = function (cJ, cP, cM, cH, cL, cK) {
        if (!cM.member4543(cH)) {
            return false;
        }
        let cI;
        if (cK) {
            cI = cM.member4542(bG);
            if (cI >= (MapConstants.FINE_PER_SQUARE / 2) * (MapConstants.FINE_PER_SQUARE / 2)) {
                return false;
            }
            if (!frustum.intersectsBox(cM.getAABB())) {
                return false;
            }
        } else {
            cI = cM.member4541(cL);
            if (cI === -1) {
                return false;
            }
        }
        if (cP === cJ.length) {
            let cN = 0;
            let cO = 0;
            for (let cQ = 0; cQ < cP; cQ++) {
                const cG = cJ[cQ].member4542(cL);
                if (cG > cN) {
                    cN = cG;
                    cO = cQ;
                }
            }
            if (cI < cN) {
                cJ[cO] = cM;
            }
            return false;
        } else {
            cJ[cP] = cM;
            return true;
        }
    };
    World.member4417 = function (cJ) {
        if (cJ === undefined) {
            return undefined;
        } else {
            const cI = new Array(0);
            for (let cG = 0; cG < cJ.length; cG++) {
                const cH = aQ[cJ[cG]];
                if (cH !== undefined) {
                    cI.push(cH);
                }
            }
            return cI;
        }
    };
    var cD = function (cI) {
        const entity = cI.getEntity();
        if (entity !== undefined && entity.getEntityType() === EntityType.MAPSQUARE) {
            cI.getTranslation(position);
            aB.push({
                member8261: entity,
                member8262: position[0],
                member8263: position[2]
            });
            return;
        }
        const children = cI.getChildren();
        if (children !== undefined) {
            for (let cJ = 0; cJ < children.length; cJ++) {
                cD(children[cJ]);
            }
        }
    };
    client = undefined;
    return World;
}
