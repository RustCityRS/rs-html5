import type { ClientOptions } from '../../game/runetek5/clientoptions/ClientOptions';
import type { World } from '../../game/runetek5/scene/World';
import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { GameStateManager } from '../GameStateManager';
import type { TransmissionManager } from '../network/TransmissionManager';
import type { HintArrowList } from '../scene/HintArrowList';
import type { HintTrailList } from '../scene/HintTrailList';
import type { NPCList } from '../scene/NPCList';
import type { PlayerList } from '../scene/PlayerList';
import type { ProjectileList } from '../scene/ProjectileList';
import type { SpotAnimationList } from '../scene/SpotAnimationList';
import { MapConstants } from '../../constants/MapConstants';
import { Camera } from '../../game/runetek5/camera/Camera';
import { CameraState } from '../../game/runetek5/camera/CameraState';
import { SplineManager } from '../../game/runetek5/camera/spline/SplineManager';
import { RemoveRoofsOption } from '../../game/runetek5/clientoptions/options/RemoveRoofsOption';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { LinkMapConstants } from '../../game/runetek5/scene/LinkMapConstants';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { quat4 } from '../../glMatrix/quat4';
import { vec3 } from '../../glMatrix/vec3';
import { EffectId } from '../../graphics/runetek7/effects/EffectId';
import { EffectState } from '../../graphics/runetek7/effects/EffectState';
import { DrawOrder } from '../../graphics/runetek7/renderer/DrawOrder';
import { ViewCamera } from '../../graphics/view/ViewCamera';
import { AngleUtils_ } from '../../math/AngleUtils';
import { ClientState } from '../ClientState';

// 858 obf: bootstrap.cu.c
let method_3765: () => unknown;
// 858 obf: bootstrap.cu.b
let method_3766: (arg0: boolean) => void;
// 858 obf: bootstrap.cu.t
let method_3767: () => void;

// 858 obf: bootstrap.cu.F
const field_4271 = 128;
// 858 obf: bootstrap.cu.X
let field_4272: {
    // 858 obf: bootstrap._cll
    getUserDetails: () => unknown;
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
    // 858 obf: bootstrap._bg
    field_33: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    // 858 obf: bootstrap._bi
    js5ResourceProvider: unknown;

    // 858 obf: bootstrap._clx
    getOptions: () => {
        method_1035: (
            arg0: { getCanvasWidth: () => number; getCanvasHeight: () => number },
            arg1: { method_444: () => unknown; enableEffect: (arg0: number) => unknown }
        ) => void;
        method_1031: () => unknown;
    };
    // 858 obf: bootstrap._cmi
    sceneManager: {
        destroyWorlds: () => void;
        createWorldFromWorldArea: (arg0: CoordGrid, arg1: EffectState) => void;
        mainLogic: () => void;
        getActiveWorld: () =>
            | { getHeightMap: () => unknown; method_1125: () => unknown }
            | {
                  method_1125: () => { getTileLink: unknown };
                  getHeightMap: () => { method_1126: unknown };
                  getSceneRootNode: () => { intersectLine: unknown };
              }
            | { getHeightMap: () => { method_1126: unknown } }
            | { method_2058: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
        mainDraw: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                ready: () => boolean;
                method_2299: (arg0: unknown) => void;
                method_916: (arg0: Float32Array) => void;
                method_2298: (arg0: Float32Array) => void;
                method_915: (arg0: Float32Array) => void;
                method_2265: () => number;
            },
            arg3: CoordFine,
            arg4: number,
            arg5: unknown,
            arg6: unknown
        ) => number;
        load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
        method_1432: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
    };
    // 858 obf: bootstrap._crn
    objStackManager: { method_2112: (arg0: null) => void; method_2117: () => void; mainLogic: () => void; mainDraw: () => void };
    // 858 obf: bootstrap._crp
    changeLocationRequestManager: { method_2112: (arg0: null) => void; method_2117: () => void; mainLogic: () => void };
    // 858 obf: bootstrap._cod
    playerList: typeof PlayerList;
    // 858 obf: bootstrap._od
    npcList: typeof NPCList;
    // 858 obf: bootstrap._cok
    projectileList: typeof ProjectileList;
    // 858 obf: bootstrap._cou
    hintArrowList: typeof HintArrowList;
    // 858 obf: bootstrap._cpt
    interfaceManager: { method_1789: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;
    // 858 obf: bootstrap._coo
    spotAnimationList: typeof SpotAnimationList;
    // 858 obf: bootstrap._cor
    hintTrailList: typeof HintTrailList;
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getWorldConnection: () => ServerConnection;
    };
};
// 858 obf: bootstrap.cu.L
let field_4273: ReturnType<typeof field_4272.getOptions>;
// 858 obf: bootstrap.cu.E
const field_4274 = quat4.create();
// 858 obf: bootstrap.cu.K
const field_4275 = new Float32Array(3);
// 858 obf: bootstrap.cu.u
const field_4276 = new Float32Array(3);
// 858 obf: bootstrap.cu.e
const field_4277 = new Float32Array(3);
// 858 obf: bootstrap.cu.d
const field_4278 = new CoordGrid();
// 858 obf: bootstrap.cu.P
const field_4279 = new Float32Array([0, 0, -1]);
// 858 obf: bootstrap.cu.g
const field_4280 = new Float32Array([0, 1, 0]);
// 858 obf: bootstrap.cu.U
const field_4281 = new Float32Array([0, -1, 0]);
// 858 obf: bootstrap.cu.T
const field_4282 = new Float32Array(3);
// 858 obf: bootstrap.cu.I
const field_4283 = 2 * field_4271 + 1;
// 858 obf: bootstrap.cu.G
const field_4284 = new Int32Array(field_4283 * field_4283);
// 858 obf: bootstrap.cu.y
const field_4285 = new Int32Array(field_4283 * field_4283);
// 858 obf: bootstrap.cu.s
const field_4286 = new Int32Array(1e3);
// 858 obf: bootstrap.cu.m
let field_4287 = 0;
// 858 obf: bootstrap.cu.V
let field_4288: EffectState;

// 858 obf: bootstrap.cu.h
let field_4289 = false;

// 858 obf: bootstrap.cu.H
const field_4290 = new ViewCamera();

// 858 obf: bootstrap.cu.S
let field_4291 = false;

// 858 obf: bootstrap.cu.D
let field_4292 = new Camera();

// 858 obf: bootstrap.cu.i
let field_4293 = new Camera({
    // 858 obf: bootstrap.cu._lro
    field_1969: true
});

// 858 obf: bootstrap.cu.O
// 858 obf: bootstrap.cu
export class MainLogicManager {
    private constructor() {}

    // 858 obf: bootstrap.cu._lrd
    static method_1433(): EffectState {
        return field_4288;
    }

    // 858 obf: bootstrap.cu._lrf
    static method_2337(): boolean {
        return field_4289;
    }

    // 858 obf: bootstrap.cu._lrh
    static method_2338(): void {
        field_4289 = !field_4289;
        if (field_4289) {
            const var1 = vec3.create();
            (method_3765() as { method_916: (arg0: Float32Array<ArrayBuffer>) => void }).method_916(var1);
            field_4290.setPosition(var1);
            field_4290.method_918((method_3765() as { getNear: () => unknown }).getNear());
            field_4290.method_919((method_3765() as { getDistanceForLOD: () => number }).getDistanceForLOD() * 4);
        }
    }

    // 858 obf: bootstrap.cu._lri
    static method_2339() {
        return field_4290;
    }

    // 858 obf: bootstrap.cu._lrk
    static method_2340(): boolean {
        return field_4291;
    }

    // 858 obf: bootstrap.cu._lrm
    static method_2341() {
        return field_4292;
    }

    // 858 obf: bootstrap.cu._lrq
    static method_2342() {
        return field_4293;
    }

    // 858 obf: bootstrap.cu._lrr
    static method_2343() {
        if (field_4291) {
            return field_4292;
        }
        return field_4293;
    }

    // 858 obf: bootstrap.cu._lrt
    static method_2344(arg0: boolean): undefined {
        if (arg0 === field_4291) {
            return;
        }
        if (!arg0) {
            method_3766(false);
        }
        field_4291 = arg0;
        if (field_4291) {
            field_4293.method_2294();
        } else {
            field_4292.method_2294();
        }
    }

    // 858 obf: bootstrap.cu._eag
    static method_1030(arg0: boolean): void {
        field_4295 = arg0;
    }

    // 858 obf: bootstrap.cu._lrv
    static method_2345(): typeof SplineManager {
        return field_4297;
    }

    // 858 obf: bootstrap.cu._lrx
    static method_1927(arg0: boolean): void {
        const var1 = (field_4272.getUserDetails() as { getPlayer: () => unknown }).getPlayer();
        if (var1 !== undefined) {
            (field_4293 as typeof field_4293 & { method_2326: (arg0: unknown, arg1: boolean) => void }).method_2326(var1, false);
            field_4293.method_2279();
        } else {
            field_4293 = new Camera({ field_1969: true });
        }
        field_4291 = arg0;
        if (field_4291) {
            field_4292.method_2268(true);
        }
    }

    // 858 obf: bootstrap.cu._lrz
    static method_2346(): undefined {
        if (field_4291) {
            return;
        }
        if (!field_4293.ready() || !field_4292.ready()) {
            return;
        }
        field_4293.method_916(field_4275);
        field_4293.method_2298(field_4276);

        field_4292.method_2330(field_4275, field_4276, field_4272.field_1434.method_1634());
        field_4291 = true;
        field_4292.method_2268(true);
    }

    // 858 obf: bootstrap.cu._lsa
    static method_1340(): unknown {
        return field_4298;
    }

    // 858 obf: bootstrap.cu._lsb
    static getWorldOrigin(): { x: number; z: number } {
        return field_4299;
    }

    // 858 obf: bootstrap.cu._lsc
    static getMapSize(): number {
        return field_4300;
    }

    // 858 obf: bootstrap.cu._lsd
    static method_1974(): number {
        return field_4302;
    }

    // 858 obf: bootstrap.cu._lsf
    static method_2347(arg0: number): void {
        field_4302 = arg0;
    }

    // 858 obf: bootstrap.cu._lsg
    static method_2187(arg0: unknown): void {
        field_4304 = arg0;
    }

    // 858 obf: bootstrap.cu._lsi
    static method_2348(): boolean {
        return field_4304 !== undefined;
    }

    // 858 obf: bootstrap.cu._lsj
    static method_2188(): number {
        return Math.floor(field_4305);
    }

    // 858 obf: bootstrap.cu._bf
    // 858 obf: bootstrap.cu.W
    static method_7(arg0: {
        // 858 obf: bootstrap._cll
        getUserDetails: () => unknown;
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap._bg
        field_33: { getCanvasWidth: () => number; getCanvasHeight: () => number };
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 858 obf: bootstrap._clx
        getOptions: () => ClientOptions;
        // 858 obf: bootstrap._cmi
        sceneManager: {
            destroyWorlds: () => void;
            createWorldFromWorldArea: (arg0: CoordGrid, arg1: EffectState) => void;
            mainLogic: () => void;
            getActiveWorld: () =>
                | World
                | {
                      method_1125: () => { getTileLink: unknown };
                      getHeightMap: () => { method_1126: unknown };
                      getSceneRootNode: () => { intersectLine: unknown };
                  }
                | { getHeightMap: () => { method_1126: unknown } }
                | { method_2058: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
            mainDraw: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    ready: () => boolean;
                    method_2299: (arg0: unknown) => void;
                    method_916: (arg0: Float32Array) => void;
                    method_2298: (arg0: Float32Array) => void;
                    method_915: (arg0: Float32Array) => void;
                    method_2265: () => number;
                },
                arg3: CoordFine,
                arg4: number,
                arg5: unknown,
                arg6: unknown
            ) => number;
            load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
            method_1432: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
        };
        // 858 obf: bootstrap._crn
        objStackManager: { method_2112: (arg0: null) => void; method_2117: () => void; mainLogic: () => void; mainDraw: () => void };
        // 858 obf: bootstrap._crp
        changeLocationRequestManager: { method_2112: (arg0: null) => void; method_2117: () => void; mainLogic: () => void };
        // 858 obf: bootstrap._cod
        playerList: typeof PlayerList;
        // 858 obf: bootstrap._od
        npcList: typeof NPCList;
        // 858 obf: bootstrap._cok
        projectileList: typeof ProjectileList;
        // 858 obf: bootstrap._cou
        hintArrowList: typeof HintArrowList;
        // 858 obf: bootstrap._cpt
        interfaceManager: { method_1789: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        // 858 obf: bootstrap._cob
        transmissionManager: typeof TransmissionManager;
        // 858 obf: bootstrap._coo
        spotAnimationList: typeof SpotAnimationList;
        // 858 obf: bootstrap._cor
        hintTrailList: typeof HintTrailList;
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getWorldConnection: () => ServerConnection;
        };
    }): void {
        field_4272 = arg0;
        {
            field_4288 = (
                EffectState as ((arg0: {
                    field_33: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };
                    js5ResourceProvider: unknown;
                }) => EffectState) &
                    typeof EffectState
            )({
                field_33: field_4272.field_33,
                js5ResourceProvider: field_4272.js5ResourceProvider
            });
            field_4288.method_444();
            field_4288.enableEffect(EffectId.field_344);
            field_4288.enableEffect(EffectId.field_324);
            field_4288.enableEffect(EffectId.SKYBOX);
            field_4288.enableEffect(EffectId.field_346);
            field_4288.enableEffect(EffectId.LEVELS);
            field_4273 = field_4272.getOptions();
            field_4273.method_1035(field_4272.field_33, field_4288);
        }
    }

    // 858 obf: bootstrap.cu._cbq
    static changeMainState(arg0: number, arg1: number): void {
        field_4299 = {
            x: 0,
            z: 0
        };
        if (arg1 === ClientState.GAME && arg0 !== ClientState.field_1585) {
            field_4293 = new Camera({ field_1969: true });
            field_4292 = new Camera();
        }
        if (arg0 === ClientState.GAME) {
            field_4272.sceneManager.destroyWorlds();
            field_4305 = 0;
        }
    }

    // 858 obf: bootstrap.cu._lsl
    static setWorldBuild(
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap._bnu
            z: number;
        }
    ): void {
        field_4298 = arg0;
        field_4299 = arg1;
        field_4301 = true;
        (field_4272.objStackManager.method_2112 as ((arg0: typeof field_4298) => void) & typeof field_4272.objStackManager.method_2112)(
            field_4298
        );
        (
            field_4272.changeLocationRequestManager.method_2112 as ((arg0: typeof field_4298) => void) &
                typeof field_4272.changeLocationRequestManager.method_2112
        )(field_4298);
        field_4272.objStackManager.method_2117();
        field_4272.changeLocationRequestManager.method_2117();
    }

    // 858 obf: bootstrap.cu._lsm
    static method_2349(): void {
        const var1 = new CoordGrid(0, field_4299.x + field_4300 / 2, field_4299.z + field_4300 / 2);
        field_4272.sceneManager.createWorldFromWorldArea(var1, field_4288);
        field_4305 = 0;
    }

    // 858 obf: bootstrap.cu._lsn
    static method_2350(arg0: CoordFine): CoordFine | null {
        const var1 = (field_4272.getUserDetails() as { getPlayer: () => unknown }).getPlayer();
        if (var1 !== undefined) {
            arg0.level = (var1 as typeof var1 & { getLevel: () => number }).getLevel();
        } else {
            arg0.level = 0;
        }
        if (!(method_3765() as { ready: () => unknown }).ready()) {
            return null;
        }
        (method_3765() as { method_2299: (arg0: unknown) => void }).method_2299(arg0.field_851);
        return arg0;
    }

    // 858 obf: bootstrap.cu._fan
    static method_2257(arg0?: unknown): number {
        return (method_3765() as { method_2257: (arg0: unknown) => number }).method_2257(arg0);
    }

    // 858 obf: bootstrap.cu._lso
    static method_2351(): number | null {
        const var1 = method_3769();
        if (var1 === null) {
            return null;
        }
        quat4.fromAngleAxis(field_4280, var1, field_4274);
        quat4.multiplyVec3(field_4274, field_4279, field_4275);
        (method_3765() as { method_2247: (arg0: Float32Array<ArrayBuffer>) => void }).method_2247(field_4274);
        quat4.multiplyVec3(field_4274, field_4275);
        quat4.fromAngleAxis(field_4280, -var1, field_4274);
        quat4.multiplyVec3(field_4274, field_4275);
        if (field_4275[2] >= 0) {
            field_4275[2] = -field_4275[2];
            field_4275[1] = -field_4275[1];
        }
        return AngleUtils_.method_1308(field_4275[1], field_4275[2]);
    }

    // 858 obf: bootstrap.cu._rv
    static mainLogic(arg0: unknown): void {
        field_4272.sceneManager.mainLogic();
        field_4272.playerList.mainLogic();
        field_4272.npcList.mainLogic();
        field_4272.projectileList.mainLogic();
        field_4272.objStackManager.mainLogic();
        field_4272.changeLocationRequestManager.mainLogic();
        field_4272.hintArrowList.mainLogic();
        if (field_4272.getUserDetails() !== undefined) {
            const var1 = (field_4272.getUserDetails() as { getPlayer: () => unknown }).getPlayer();
            if (!field_4293.ready() && var1 !== undefined) {
                (field_4293 as typeof field_4293 & { method_2326: (arg0: unknown) => void }).method_2326(var1);
            }
        }
        let var2 = undefined;
        let var3 = undefined;
        const var4 = field_4272.sceneManager.getActiveWorld();
        if (var4 !== null) {
            var2 = (var4 as typeof var4 & { getHeightMap: () => unknown }).getHeightMap();
            var3 = (var4 as typeof var4 & { method_1125: () => unknown }).method_1125();
        }
        const var5 = method_3765();
        const var6 = field_4272.interfaceManager.method_1789();
        let var7: unknown;
        let var8: unknown;
        if (var6 !== undefined) {
            var7 = var6.getCurrentWidth();
            var8 = var6.getCurrentHeight();
        } else {
            var7 = field_4272.field_33.getCanvasWidth();
            var8 = field_4272.field_33.getCanvasHeight();
        }
        (var5 as { update: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).update(
            arg0,
            var2,
            var3,
            var8,
            var7
        );
        if ((var5 as { method_2276: () => unknown }).method_2276()) {
            field_4272.transmissionManager.method_2336();
        }
    }

    // 858 obf: bootstrap.cu._il
    static mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        field_4304 = undefined;
        field_4272.playerList.mainDraw();
        field_4272.npcList.mainDraw();
        field_4272.objStackManager.mainDraw();
        field_4272.projectileList.mainDraw();
        field_4272.spotAnimationList.mainDraw();
        method_3767();
        field_4272.hintArrowList.mainDraw();
        field_4272.hintTrailList.mainDraw();
        let var1 = method_3765();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return;
        }
        (var1 as { method_2299: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2299(field_4303.field_851);
        if (field_4289) {
            var1 = field_4290;
        }
        let var2 = MapConstants.LEVELS;
        const var3 = (field_4272.getUserDetails() as { getPlayer: () => unknown }).getPlayer();
        const var4 = field_4273.method_1031();
        if (var3 !== undefined) {
            const var5 = (var3 as typeof var3 & { method_1115: () => unknown }).method_1115();
            const var6 = (var3 as typeof var3 & { getLevel: () => unknown }).getLevel();
            field_4303.level = var6 as number;
            if ((var5 as number) < MapConstants.LEVELS - 1) {
                const var7 = field_4272.sceneManager.getActiveWorld();
                if (var4 === RemoveRoofsOption.field_975 || field_4295) {
                    var2 = var5 as number;
                } else if (var4 === RemoveRoofsOption.field_976 && var7 !== null) {
                    const var8 = (var7 as typeof var7 & { method_1125: () => unknown }).method_1125();
                    if (!field_4289) {
                        (var1 as { method_916: (arg0: Float32Array<ArrayBuffer>) => void }).method_916(field_4275);
                        (var1 as typeof var1 & { method_2298: (arg0: Float32Array<ArrayBuffer>) => void }).method_2298(field_4276);
                        const var9 = field_4275[0] >> MapConstants.TILE_BITS;
                        const var10 = field_4275[2] >> MapConstants.TILE_BITS;
                        const var11 = field_4276[0] >> MapConstants.TILE_BITS;
                        const var12 = field_4276[2] >> MapConstants.TILE_BITS;
                        let var13: unknown = (var8 as { getTileLink: (arg0: unknown, arg1: number, arg2: number) => unknown }).getTileLink(
                            var6,
                            var11,
                            var12
                        );
                        if (((var13 as number) & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                            var2 = var5 as number;
                        } else {
                            var13 = (var8 as { getTileLink: (arg0: unknown, arg1: number, arg2: number) => unknown }).getTileLink(
                                var6,
                                var9,
                                var10
                            );
                            if (((var13 as number) & LinkMapConstants.FORCE_HIGH_DETAIL) !== 0) {
                                if (((var7 as typeof var7 & { getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }; }).getHeightMap() as { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }).method_1126(3, field_4275[0], field_4275[2], false) > field_4275[1]) {
                                    var2 = var5 as number;
                                }
                            } else if (((var13 as number) & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                                (var1 as typeof var1 & { method_915: (arg0: Float32Array<ArrayBuffer>) => void }).method_915(field_4277);
                                const var14 = Math.acos(vec3.dot(field_4277, field_4281));
                                if (var14 > field_4296) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                        if (var2 > (var5 as number) && ((var1 as typeof var1 & { method_2265: () => number }).method_2265() === CameraState.SCRIPTED || (var1 as typeof var1 & { method_2265: () => number }).method_2265() === CameraState.FOLLOW)) {
                            (var1 as typeof var1 & { method_915: (arg0: Float32Array<ArrayBuffer>) => void }).method_915(field_4277);
                            const var15 = Math.acos(vec3.dot(field_4277, field_4281));
                            if (var15 > field_4296) {
                                const var16 = { field_1118: var5 };
                                if (((var7 as typeof var7 & { getSceneRootNode: () => { intersectLine: (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown; }; }).getSceneRootNode().intersectLine as (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown)(field_4275, field_4276, -1, -1, var16)) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                    } else {
                        (var1 as { method_916: (arg0: Float32Array<ArrayBuffer>) => void }).method_916(field_4275);
                        const var17 = Math.floor(field_4275[0] / MapConstants.FINE_PER_TILE);
                        const var18 = Math.floor(field_4275[2] / MapConstants.FINE_PER_TILE);
                        const var19: unknown = (
                            var8 as { getTileLink: (arg0: unknown, arg1: number, arg2: number) => unknown }
                        ).getTileLink(var6, var17, var18);
                        if (((var19 as number) & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                            var2 = var5 as number;
                        }
                    }
                }
            }
        }
        field_4305 = (
            field_4272.sceneManager.mainDraw as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof var1,
                arg3_2: typeof field_4303,
                arg4: number,
                arg5: typeof arg2,
                arg6: typeof arg3
            ) => number) &
                typeof field_4272.sceneManager.mainDraw
        )(arg0, arg1, var1, field_4303, var2, arg2, arg3);
        if (field_4301 && field_4305 === 100) {
            const var20 = field_4272.connectionManager.getWorldConnection();
            if (var20.isConnected()) {
                const var21 = var20.createGameMessage(ClientProt.MAP_BUILD_COMPLETE);
                var20.sendClientMessage(var21);
            }
            field_4301 = false;
        }
    }

    // 858 obf: bootstrap.cu.load
    static load(arg0: unknown, arg1: unknown): void {
        const var1 = (field_4272.getUserDetails() as { getPlayer: () => unknown }).getPlayer();
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_1900: (arg0: CoordGrid, arg1: boolean) => void }).method_1900(field_4278, false);
            field_4305 = field_4272.sceneManager.load(arg0, arg1, field_4278, field_4288);
        }
    }

    // 858 obf: bootstrap.cu._isb
    static method_1432(arg0: unknown, arg1: unknown): void {
        if (field_4304 !== undefined) {
            field_4305 = (
                field_4272.sceneManager.method_1432 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2: typeof field_4304,
                    arg3: typeof field_4288
                ) => number) &
                    typeof field_4272.sceneManager.method_1432
            )(arg0, arg1, field_4304, field_4288);
            if (field_4305 >= 100) {
                field_4304 = undefined;
            }
        }
    }

    // 858 obf: bootstrap.cu._lss
    static method_2352(arg0: unknown, arg1: unknown): number {
        const var1 = field_4272.getUserDetails();
        let var2 = 0;
        if (var1 !== undefined) {
            const var3 = (var1 as typeof var1 & { getPlayer: () => unknown }).getPlayer();
            if (var3 !== undefined) {
                var2 = (var3 as typeof var3 & { method_1115: () => number }).method_1115();
            }
        }
        const var4 = field_4272.sceneManager.getActiveWorld();
        if (var4 !== null) {
            return (
                (
                    var4 as typeof var4 & {
                        getHeightMap: () => { method_1126: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    }
                ).getHeightMap() as { method_1126: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number }
            ).method_1126(var2, arg0, arg1, true);
        } else {
            return 0;
        }
    }

    // 858 obf: bootstrap.cu._lst
    static method_2353(arg0: unknown, arg1: unknown): boolean {
        const var1 = method_3765();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return false;
        }
        const var2 = field_4272.sceneManager.getActiveWorld();
        if (var2 === null) {
            return false;
        }
        (
            var2 as typeof var2 & { method_2058: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
        ).method_2058(
            field_4303,
            arg0,
            arg1,
            (var1 as { getNear: () => unknown }).getNear(),
            (var1 as { getDistanceForLOD: () => number }).getDistanceForLOD()
        );
        return true;
    }
}

// 858 obf: bootstrap.cu.c
method_3765 = MainLogicManager.method_2343;

// 858 obf: bootstrap.cu.A
let field_4295 = false;

// 858 obf: bootstrap.cu.B
const field_4296 = Math.PI / 8;
// 858 obf: bootstrap.cu.C
const field_4297 = SplineManager;

// 858 obf: bootstrap.cu.b
method_3766 = MainLogicManager.method_1927;

// 858 obf: bootstrap.cu.z
let field_4298: unknown = null;

// 858 obf: bootstrap.cu.J
let field_4299 = {
    // 858 obf: bootstrap.cu.x
    x: 0,
    // 858 obf: bootstrap.cu._bnu
    z: 0
};

// 858 obf: bootstrap.cu.R
const field_4300 = 168;

// 858 obf: bootstrap.cu.a
let field_4301 = false;
// 858 obf: bootstrap.cu.x
let field_4302: number = DrawOrder.field_1729;

// 858 obf: bootstrap.cu.q
const field_4303 = CoordFine();
// 858 obf: bootstrap.cu.k
let field_4304: unknown = undefined;

// 858 obf: bootstrap.cu.n
let field_4305 = 0;

// 858 obf: bootstrap.cu.r
const method_3769 = MainLogicManager.method_2257;

// 858 obf: bootstrap.cu.t
method_3767 = () => {
    let var1 = undefined;
    const var2 = field_4272.getUserDetails();
    if (var2 !== undefined) {
        const var3: {
            // 858 obf: bootstrap.getWorldPosition
            getWorldPosition: () => unknown;

            // 858 obf: bootstrap._ftz
            getLevel: () => number;

            // 858 obf: bootstrap._wnh
            method_1883: () => unknown;
            // 858 obf: bootstrap._wlx
            field_1688: unknown;

            // 858 obf: bootstrap._ung
            method_1868: () => number;

            // 858 obf: bootstrap._wmq
            method_1872: () => unknown;

            // 858 obf: bootstrap._wni
            method_1884: (arg0: unknown) => void;

            // 858 obf: bootstrap._wnl
            method_1887: (arg0: boolean) => void;
        } = (
            var2 as typeof var2 & {
                getPlayer: () => {
                    // 858 obf: bootstrap.getWorldPosition
                    getWorldPosition: () => unknown;

                    // 858 obf: bootstrap._ftz
                    getLevel: () => number;

                    // 858 obf: bootstrap._wnh
                    method_1883: () => unknown;
                    // 858 obf: bootstrap._wlx
                    field_1688: unknown;

                    // 858 obf: bootstrap._ung
                    method_1868: () => number;

                    // 858 obf: bootstrap._wmq
                    method_1872: () => unknown;

                    // 858 obf: bootstrap._wni
                    method_1884: (arg0: unknown) => void;

                    // 858 obf: bootstrap._wnl
                    method_1887: (arg0: boolean) => void;
                };
            }
        ).getPlayer();
        if (var3 !== undefined) {
            var1 = var3.getWorldPosition();
        }
    }
    if (var1 === undefined) {
        return;
    }
    for (let var4 = 0; var4 <= 3; var4++) {
        for (let var5 = 0; var5 < field_4287; var5++) {
            field_4284[field_4286[var5]] = 0;
        }
        field_4287 = 0;
        for (
            let var6 = field_4272.playerList.getFirst() as {
                // 858 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 858 obf: bootstrap._ftz
                getLevel: () => number;

                // 858 obf: bootstrap._wnh
                method_1883: () => unknown;
                // 858 obf: bootstrap._wlx
                field_1688: unknown;

                // 858 obf: bootstrap._ung
                method_1868: () => number;

                // 858 obf: bootstrap._wmq
                method_1872: () => unknown;

                // 858 obf: bootstrap._wni
                method_1884: (arg0: unknown) => void;

                // 858 obf: bootstrap._wnl
                method_1887: (arg0: boolean) => void;
            };
            var6 !== undefined;
            var6 = field_4272.playerList.getNext() as {
                // 858 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 858 obf: bootstrap._ftz
                getLevel: () => number;

                // 858 obf: bootstrap._wnh
                method_1883: () => unknown;
                // 858 obf: bootstrap._wlx
                field_1688: unknown;

                // 858 obf: bootstrap._ung
                method_1868: () => number;

                // 858 obf: bootstrap._wmq
                method_1872: () => unknown;

                // 858 obf: bootstrap._wni
                method_1884: (arg0: unknown) => void;

                // 858 obf: bootstrap._wnl
                method_1887: (arg0: boolean) => void;
            }
        ) {
            method_3771(var6, var4, var1);
        }
        for (
            let var7 = field_4272.npcList.getFirst() as {
                // 858 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 858 obf: bootstrap._ftz
                getLevel: () => number;

                // 858 obf: bootstrap._wnh
                method_1883: () => unknown;
                // 858 obf: bootstrap._wlx
                field_1688: unknown;

                // 858 obf: bootstrap._ung
                method_1868: () => number;

                // 858 obf: bootstrap._wmq
                method_1872: () => unknown;

                // 858 obf: bootstrap._wni
                method_1884: (arg0: unknown) => void;

                // 858 obf: bootstrap._wnl
                method_1887: (arg0: boolean) => void;
            };
            var7 !== undefined;
            var7 = field_4272.npcList.getNext() as {
                // 858 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 858 obf: bootstrap._ftz
                getLevel: () => number;

                // 858 obf: bootstrap._wnh
                method_1883: () => unknown;
                // 858 obf: bootstrap._wlx
                field_1688: unknown;

                // 858 obf: bootstrap._ung
                method_1868: () => number;

                // 858 obf: bootstrap._wmq
                method_1872: () => unknown;

                // 858 obf: bootstrap._wni
                method_1884: (arg0: unknown) => void;

                // 858 obf: bootstrap._wnl
                method_1887: (arg0: boolean) => void;
            }
        ) {
            method_3771(var7, var4, var1);
        }
        for (
            let var8 = field_4272.playerList.getFirst() as {
                // 858 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 858 obf: bootstrap._ftz
                getLevel: () => number;

                // 858 obf: bootstrap._wnh
                method_1883: () => unknown;
                // 858 obf: bootstrap._wlx
                field_1688: unknown;

                // 858 obf: bootstrap._ung
                method_1868: () => number;

                // 858 obf: bootstrap._wmq
                method_1872: () => unknown;

                // 858 obf: bootstrap._wni
                method_1884: (arg0: unknown) => void;

                // 858 obf: bootstrap._wnl
                method_1887: (arg0: boolean) => void;
            };
            var8 !== undefined;
            var8 = field_4272.playerList.getNext() as {
                // 858 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 858 obf: bootstrap._ftz
                getLevel: () => number;

                // 858 obf: bootstrap._wnh
                method_1883: () => unknown;
                // 858 obf: bootstrap._wlx
                field_1688: unknown;

                // 858 obf: bootstrap._ung
                method_1868: () => number;

                // 858 obf: bootstrap._wmq
                method_1872: () => unknown;

                // 858 obf: bootstrap._wni
                method_1884: (arg0: unknown) => void;

                // 858 obf: bootstrap._wnl
                method_1887: (arg0: boolean) => void;
            }
        ) {
            method_3772(var8, var4, var1);
        }
        for (
            let var9 = field_4272.npcList.getFirst() as {
                // 858 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 858 obf: bootstrap._ftz
                getLevel: () => number;

                // 858 obf: bootstrap._wnh
                method_1883: () => unknown;
                // 858 obf: bootstrap._wlx
                field_1688: unknown;

                // 858 obf: bootstrap._ung
                method_1868: () => number;

                // 858 obf: bootstrap._wmq
                method_1872: () => unknown;

                // 858 obf: bootstrap._wni
                method_1884: (arg0: unknown) => void;

                // 858 obf: bootstrap._wnl
                method_1887: (arg0: boolean) => void;
            };
            var9 !== undefined;
            var9 = field_4272.npcList.getNext() as {
                // 858 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 858 obf: bootstrap._ftz
                getLevel: () => number;

                // 858 obf: bootstrap._wnh
                method_1883: () => unknown;
                // 858 obf: bootstrap._wlx
                field_1688: unknown;

                // 858 obf: bootstrap._ung
                method_1868: () => number;

                // 858 obf: bootstrap._wmq
                method_1872: () => unknown;

                // 858 obf: bootstrap._wni
                method_1884: (arg0: unknown) => void;

                // 858 obf: bootstrap._wnl
                method_1887: (arg0: boolean) => void;
            }
        ) {
            method_3772(var9, var4, var1);
        }
    }
};

// 858 obf: bootstrap.cu.M
const method_3770 = (arg0: number, arg1: number[]): boolean => {
    if ((arg0 & 1) === 0) {
        if ((arg1[0] & MapConstants.FINE_TILE_MASK) !== 0 || (arg1[2] & MapConstants.FINE_TILE_MASK) !== 0) {
            return true;
        }
    } else if ((arg1[0] & MapConstants.FINE_TILE_MASK) !== MapConstants.FINE_HALF_TILE || (arg1[2] & MapConstants.FINE_TILE_MASK) !== MapConstants.FINE_HALF_TILE) {
        return true;
    }

    return false;
};

// 858 obf: bootstrap.cu.j
const method_3771 = (
    arg0: {
        // 858 obf: bootstrap._ftz
        getLevel: () => number;

        // 858 obf: bootstrap._wnh
        method_1883: () => unknown;
        // 858 obf: bootstrap._wlx
        field_1688: unknown;

        // 858 obf: bootstrap._ung
        method_1868: () => number;

        // 858 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;

        // 858 obf: bootstrap._wmq
        method_1872: () => unknown;

        // 858 obf: bootstrap._wni
        method_1884: (arg0: unknown) => void;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.getLevel() !== arg1) {
        return;
    }
    if (arg0.method_1883() === arg0.field_1688) {
        return;
    }
    const var1 = arg0.method_1868();
    const var2 = arg0.getWorldPosition();
    if (method_3770(var1, var2 as number[])) {
        return;
    }
    if (arg0.method_1872()) {
        return;
    }
    (
        vec3.subtract as ((
            arg0: Float32Array<ArrayBufferLike> | number[],
            arg1: typeof arg2,
            arg2_2: typeof field_4282
        ) => number[] | Float32Array<ArrayBufferLike>) &
            typeof vec3.subtract
    )(var2 as number[] | Float32Array<ArrayBufferLike>, arg2, field_4282);
    field_4282[0] -= MapConstants.FINE_HALF_TILE;
    field_4282[2] -= MapConstants.FINE_HALF_TILE;
    if (var1 === 1) {
        const var3 = (field_4282[0] >> MapConstants.TILE_BITS) + field_4271;
        const var4 = (field_4282[2] >> MapConstants.TILE_BITS) + field_4271;
        if (var3 < 0 || var3 > field_4283 || var4 < 0 || var4 > field_4283) {
            arg0.method_1884(arg0.field_1688);
            return;
        }
        const var5 = var3 + var4 * field_4283;
        if ((arg0.method_1883() as number) > field_4284[var5]) {
            field_4284[var5] = arg0.method_1883() as number;
            field_4285[var5] = 1;
            field_4286[field_4287++] = var5;
        } else if (arg0.method_1883() === field_4284[var5]) {
            field_4285[var5]++;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.FINE_HALF_TILE + 60;
        const var7 = ((field_4282[0] - var6) >> MapConstants.TILE_BITS) + field_4271;
        const var8 = ((field_4282[2] - var6) >> MapConstants.TILE_BITS) + field_4271;
        const var9 = ((field_4282[0] + var6) >> MapConstants.TILE_BITS) + field_4271;
        const var10 = ((field_4282[2] + var6) >> MapConstants.TILE_BITS) + field_4271;
        if (var7 < 0 || var9 > field_4283 || var8 < 0 || var10 > field_4283) {
            arg0.method_1884(arg0.field_1688);
            return;
        }
        for (let var11 = var7; var11 <= var9; var11++) {
            for (let var12 = var8; var12 <= var10; var12++) {
                const var13 = var11 + var12 * field_4283;
                if ((arg0.method_1883() as number) > field_4284[var13]) {
                    field_4284[var13] = arg0.method_1883() as number;
                    field_4285[var13] = 1;
                    field_4286[field_4287++] = var13;
                } else if (arg0.method_1883() === field_4284[var13]) {
                    field_4285[var13]++;
                }
            }
        }
    }
};

// 858 obf: bootstrap.cu.Q
const method_3772 = (
    arg0: {
        // 858 obf: bootstrap._ftz
        getLevel: () => number;

        // 858 obf: bootstrap._wnh
        method_1883: () => unknown;
        // 858 obf: bootstrap._wlx
        field_1688: unknown;

        // 858 obf: bootstrap._wnl
        method_1887: (arg0: boolean) => void;

        // 858 obf: bootstrap._ung
        method_1868: () => number;

        // 858 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;

        // 858 obf: bootstrap._wmq
        method_1872: () => unknown;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.getLevel() !== arg1) {
        return;
    }
    if (arg0.method_1883() === arg0.field_1688) {
        arg0.method_1887(false);
        return;
    }
    const var1 = arg0.method_1868();
    const var2 = arg0.getWorldPosition();
    if (method_3770(var1, var2 as number[])) {
        return;
    }
    if (arg0.method_1872()) {
        return;
    }
    (
        vec3.subtract as ((
            arg0: Float32Array<ArrayBufferLike> | number[],
            arg1: typeof arg2,
            arg2_2: typeof field_4282
        ) => number[] | Float32Array<ArrayBufferLike>) &
            typeof vec3.subtract
    )(var2 as number[] | Float32Array<ArrayBufferLike>, arg2, field_4282);
    field_4282[0] -= MapConstants.FINE_HALF_TILE;
    field_4282[2] -= MapConstants.FINE_HALF_TILE;
    if (var1 === 1) {
        const var3 = (field_4282[0] >> MapConstants.TILE_BITS) + field_4271;
        const var4 = (field_4282[2] >> MapConstants.TILE_BITS) + field_4271;
        const var5 = var3 + var4 * field_4283;
        if (arg0.method_1883() != field_4284[var5]) {
            arg0.method_1887(true);
            return;
        }
        if (field_4285[var5] > 1) {
            field_4285[var5]--;
            arg0.method_1887(true);
            return;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.FINE_HALF_TILE + (MapConstants.FINE_HALF_TILE - 4);
        const var7 = ((field_4282[0] - var6) >> MapConstants.TILE_BITS) + field_4271;
        const var8 = ((field_4282[2] - var6) >> MapConstants.TILE_BITS) + field_4271;
        const var9 = ((field_4282[0] + var6) >> MapConstants.TILE_BITS) + field_4271;
        const var10 = ((field_4282[2] + var6) >> MapConstants.TILE_BITS) + field_4271;
        if (!method_3773(arg0.method_1883() as number, var7, var8, var9, var10)) {
            for (let var11 = var7; var11 <= var9; var11++) {
                for (let var12 = var8; var12 <= var10; var12++) {
                    const var13 = var11 + var12 * field_4283;
                    if (arg0.method_1883() === field_4284[var13]) {
                        field_4285[var13]--;
                    }
                }
            }
            arg0.method_1887(true);
            return;
        }
    }
    arg0.method_1887(false);
};

// 858 obf: bootstrap.cu.v
const method_3773 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): boolean => {
    for (let var1 = arg1; var1 <= arg3; var1++) {
        for (let var2 = arg2; var2 <= arg4; var2++) {
            const var3 = var1 + var2 * field_4283;
            if (arg0 === field_4284[var3] && field_4285[var3] <= 1) {
                return true;
            }
        }
    }
    return false;
};
