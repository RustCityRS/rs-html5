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
import { Camera_ } from '../../game/runetek5/camera/Camera';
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

// 854 obf: bootstrap.zr.a
let method_5039: () => unknown;
// 854 obf: bootstrap.zr.V
let method_5040: (arg0: boolean) => void;
// 854 obf: bootstrap.zr.r
let method_5041: () => void;

// Candidate method: _lst = setWorldBuild
// Candidate method: _rz = mainLogic

// 854 obf: bootstrap.zr.E
const field_6309 = 128;
// 854 obf: bootstrap.zr.S
let field_6310: {
    // 854 obf: bootstrap._ckq
    method_2311: () => unknown;
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
    // 854 obf: bootstrap._bi
    field_261: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    // 854 obf: bootstrap._bj
    js5ResourceProvider: unknown;

    // 854 obf: bootstrap._cld
    method_1704: () => {
        method_1360: (
            arg0: { getCanvasWidth: () => number; getCanvasHeight: () => number },
            arg1: { method_695: () => unknown; method_697: (arg0: number) => unknown }
        ) => void;
        method_1356: () => unknown;
    };
    // 854 obf: bootstrap._clo
    sceneManager: {
        method_3420: () => void;
        method_2518: (arg0: CoordGrid, arg1: EffectState) => void;
        method_291: () => void;
        method_2308: () =>
            | { method_1491: () => unknown; method_1489: () => unknown }
            | {
                  method_1489: () => { method_1796: unknown };
                  method_1491: () => { method_1492: unknown };
                  method_2193: () => { method_74: unknown };
              }
            | { method_1491: () => { method_1492: unknown } }
            | { method_2220: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
        mainDraw: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                ready: () => boolean;
                method_2405: (arg0: unknown) => void;
                method_1239: (arg0: Float32Array) => void;
                method_2359: (arg0: Float32Array) => void;
                method_1238: (arg0: Float32Array) => void;
                method_2358: () => number;
            },
            arg3: CoordFine,
            arg4: number,
            arg5: unknown,
            arg6: unknown
        ) => number;
        load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
        method_2164: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
    };
    // 854 obf: bootstrap._cri
    field_2811: { method_3421: (arg0: null) => void; method_3422: () => void; method_291: () => void; mainDraw: () => void };
    // 854 obf: bootstrap._crk
    field_2812: { method_3421: (arg0: null) => void; method_3422: () => void; method_291: () => void };
    // 854 obf: bootstrap._cns
    field_2342: typeof PlayerList;
    // 854 obf: bootstrap._oi
    field_2341: typeof NPCList;
    // 854 obf: bootstrap._coa
    field_2813: typeof ProjectileList;
    // 854 obf: bootstrap._coi
    field_3215: typeof HintArrowList;
    // 854 obf: bootstrap._cpi
    interfaceManager: { method_2430: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;
    // 854 obf: bootstrap._cod
    field_2826: typeof SpotAnimationList;
    // 854 obf: bootstrap._cof
    field_3430: typeof HintTrailList;
    // 854 obf: bootstrap._cmn
    field_3052: {
        getWorldConnection: () => ServerConnection;
    };
};
// 854 obf: bootstrap.zr.M
let field_6311: ReturnType<typeof field_6310.method_1704>;
// 854 obf: bootstrap.zr.D
const field_6312 = quat4.create();
// 854 obf: bootstrap.zr.K
const field_6313 = new Float32Array(3);
// 854 obf: bootstrap.zr.s
const field_6314 = new Float32Array(3);
// 854 obf: bootstrap.zr.g
const field_6315 = new Float32Array(3);
// 854 obf: bootstrap.zr.e
const field_6316 = new CoordGrid();
// 854 obf: bootstrap.zr.v
const field_6317 = new Float32Array([0, 0, -1]);
// 854 obf: bootstrap.zr.h
const field_6318 = new Float32Array([0, 1, 0]);
// 854 obf: bootstrap.zr.W
const field_6319 = new Float32Array([0, -1, 0]);
// 854 obf: bootstrap.zr.U
const field_6320 = new Float32Array(3);
// 854 obf: bootstrap.zr.I
const field_6321 = 2 * field_6309 + 1;
// 854 obf: bootstrap.zr.G
const field_6322 = new Int32Array(field_6321 * field_6321);
// 854 obf: bootstrap.zr.y
const field_6323 = new Int32Array(field_6321 * field_6321);
// 854 obf: bootstrap.zr.q
const field_6324 = new Int32Array(1e3);
// 854 obf: bootstrap.zr.m
let field_6325 = 0;
// 854 obf: bootstrap.zr.T
let field_6326: EffectState;

// 854 obf: bootstrap.zr.d
let field_6327 = false;

// 854 obf: bootstrap.zr.H
const field_6328 = new ViewCamera();

// 854 obf: bootstrap.zr.R
let field_6329 = false;

// 854 obf: bootstrap.zr.C
let field_6330 = new Camera_();

// 854 obf: bootstrap.zr.i
let field_6331 = new Camera_({
    // 854 obf: bootstrap.zr._lrw
    field_3694: true
});

// 854 obf: bootstrap.zr.O
// 854 obf: bootstrap.zr
export class MainLogicManager {
    private constructor() {}

    // 854 obf: bootstrap.zr._lrj
    static method_2194(): EffectState {
        return field_6326;
    }

    // 854 obf: bootstrap.zr._lrl
    static method_2983(): boolean {
        return field_6327;
    }

    // 854 obf: bootstrap.zr._lrn
    static method_2916(): void {
        field_6327 = !field_6327;
        if (field_6327) {
            const var1 = vec3.create();
            (method_5039() as { method_1239: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1239(var1);
            field_6328.setPosition(var1);
            field_6328.method_1241((method_5039() as { getNear: () => unknown }).getNear());
            field_6328.method_1242((method_5039() as { getDistanceForLOD: () => number }).getDistanceForLOD() * 4);
        }
    }

    // 854 obf: bootstrap.zr._lro
    static method_2984() {
        return field_6328;
    }

    // 854 obf: bootstrap.zr._lrq
    static method_2380(): boolean {
        return field_6329;
    }

    // 854 obf: bootstrap.zr._lrs
    static method_2388() {
        return field_6330;
    }

    // 854 obf: bootstrap.zr._lry
    static method_2360() {
        return field_6331;
    }

    // 854 obf: bootstrap.zr._lrz
    static method_2357() {
        if (field_6329) {
            return field_6330;
        }
        return field_6331;
    }

    // 854 obf: bootstrap.zr._lsa
    static method_2381(arg0: boolean): undefined {
        if (arg0 === field_6329) {
            return;
        }
        if (!arg0) {
            method_5040(false);
        }
        field_6329 = arg0;
        if (field_6329) {
            field_6331.method_3407();
        } else {
            field_6330.method_3407();
        }
    }

    // 854 obf: bootstrap.zr._eae
    static method_1355(arg0: boolean): void {
        field_6333 = arg0;
    }

    // 854 obf: bootstrap.zr._lsb
    static method_2383(): typeof SplineManager {
        return field_6335;
    }

    // 854 obf: bootstrap.zr._lsd
    static method_2378(arg0: boolean): void {
        const var1 = (field_6310.method_2311() as { method_2315: () => unknown }).method_2315();
        if (var1 !== undefined) {
            (field_6331 as typeof field_6331 & { method_3417: (arg0: unknown, arg1: boolean) => void }).method_3417(var1, false);
            field_6331.method_2429();
        } else {
            field_6331 = new Camera_({ field_3694: true });
        }
        field_6329 = arg0;
        if (field_6329) {
            field_6330.method_3402(true);
        }
    }

    // 854 obf: bootstrap.zr._lsf
    static method_2382(): undefined {
        if (field_6329) {
            return;
        }
        if (!field_6331.ready() || !field_6330.ready()) {
            return;
        }
        field_6331.method_1239(field_6313);
        field_6331.method_2359(field_6314);

        field_6330.method_3419(field_6313, field_6314, field_6310.field_2329.method_2107());
        field_6329 = true;
        field_6330.method_3402(true);
    }

    // 854 obf: bootstrap.zr._lsh
    static method_1839(): unknown {
        return field_6336;
    }

    // 854 obf: bootstrap.zr._lsj
    static method_2302(): { x: number; field_948: number } {
        return field_6337;
    }

    // 854 obf: bootstrap.zr._lsl
    static method_3427(): number {
        return field_6338;
    }

    // 854 obf: bootstrap.zr._lsm
    static method_3428(): number {
        return field_6340;
    }

    // 854 obf: bootstrap.zr._lso
    static method_3429(arg0: number): void {
        field_6340 = arg0;
    }

    // 854 obf: bootstrap.zr._lsq
    static method_3430(arg0: unknown): void {
        field_6342 = arg0;
    }

    // 854 obf: bootstrap.zr._lsr
    static method_3431(): boolean {
        return field_6342 !== undefined;
    }

    // 854 obf: bootstrap.zr._lss
    static method_3432(): number {
        return Math.floor(field_6343);
    }

    // 854 obf: bootstrap.zr._bg
    // 854 obf: bootstrap.zr.X
    static method_1(arg0: {
        // 854 obf: bootstrap._ckq
        method_2311: () => unknown;
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._bi
        field_261: { getCanvasWidth: () => number; getCanvasHeight: () => number };
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 854 obf: bootstrap._cld
        method_1704: () => ClientOptions;
        // 854 obf: bootstrap._clo
        sceneManager: {
            method_3420: () => void;
            method_2518: (arg0: CoordGrid, arg1: EffectState) => void;
            method_291: () => void;
            method_2308: () =>
                | World
                | {
                      method_1489: () => { method_1796: unknown };
                      method_1491: () => { method_1492: unknown };
                      method_2193: () => { method_74: unknown };
                  }
                | { method_1491: () => { method_1492: unknown } }
                | { method_2220: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
            mainDraw: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    ready: () => boolean;
                    method_2405: (arg0: unknown) => void;
                    method_1239: (arg0: Float32Array) => void;
                    method_2359: (arg0: Float32Array) => void;
                    method_1238: (arg0: Float32Array) => void;
                    method_2358: () => number;
                },
                arg3: CoordFine,
                arg4: number,
                arg5: unknown,
                arg6: unknown
            ) => number;
            load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
            method_2164: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
        };
        // 854 obf: bootstrap._cri
        field_2811: { method_3421: (arg0: null) => void; method_3422: () => void; method_291: () => void; mainDraw: () => void };
        // 854 obf: bootstrap._crk
        field_2812: { method_3421: (arg0: null) => void; method_3422: () => void; method_291: () => void };
        // 854 obf: bootstrap._cns
        field_2342: typeof PlayerList;
        // 854 obf: bootstrap._oi
        field_2341: typeof NPCList;
        // 854 obf: bootstrap._coa
        field_2813: typeof ProjectileList;
        // 854 obf: bootstrap._coi
        field_3215: typeof HintArrowList;
        // 854 obf: bootstrap._cpi
        interfaceManager: { method_2430: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        // 854 obf: bootstrap._cno
        field_3351: typeof TransmissionManager;
        // 854 obf: bootstrap._cod
        field_2826: typeof SpotAnimationList;
        // 854 obf: bootstrap._cof
        field_3430: typeof HintTrailList;
        // 854 obf: bootstrap._cmn
        field_3052: {
            getWorldConnection: () => ServerConnection;
        };
    }): void {
        field_6310 = arg0;
        {
            field_6326 = (
                EffectState as ((arg0: {
                    field_261: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };
                    js5ResourceProvider: unknown;
                }) => EffectState) &
                    typeof EffectState
            )({
                field_261: field_6310.field_261,
                js5ResourceProvider: field_6310.js5ResourceProvider
            });
            field_6326.method_695();
            field_6326.method_697(EffectId.field_88);
            field_6326.method_697(EffectId.field_89);
            field_6326.method_697(EffectId.field_93);
            field_6326.method_697(EffectId.field_92);
            field_6326.method_697(EffectId.field_91);
            field_6311 = field_6310.method_1704();
            field_6311.method_1360(field_6310.field_261, field_6326);
        }
    }

    // 854 obf: bootstrap.zr._cau
    static changeMainState(arg0: number, arg1: number): void {
        field_6337 = {
            x: 0,
            field_948: 0
        };
        if (arg1 === ClientState.field_3411 && arg0 !== ClientState.field_3412) {
            field_6331 = new Camera_({ field_3694: true });
            field_6330 = new Camera_();
        }
        if (arg0 === ClientState.field_3411) {
            field_6310.sceneManager.method_3420();
            field_6343 = 0;
        }
    }

    // 854 obf: bootstrap.zr._lst
    static method_3433(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap._bni
            field_948: number;
        }
    ): void {
        field_6336 = arg0;
        field_6337 = arg1;
        field_6339 = true;
        (field_6310.field_2811.method_3421 as ((arg0: typeof field_6336) => void) & typeof field_6310.field_2811.method_3421)(field_6336);
        (field_6310.field_2812.method_3421 as ((arg0: typeof field_6336) => void) & typeof field_6310.field_2812.method_3421)(field_6336);
        field_6310.field_2811.method_3422();
        field_6310.field_2812.method_3422();
    }

    // 854 obf: bootstrap.zr._lsu
    static method_2345(): void {
        const var1 = new CoordGrid(0, field_6337.x + field_6338 / 2, field_6337.field_948 + field_6338 / 2);
        field_6310.sceneManager.method_2518(var1, field_6326);
        field_6343 = 0;
    }

    // 854 obf: bootstrap.zr._lsv
    static method_3333(arg0: CoordFine): CoordFine | null {
        const var1 = (field_6310.method_2311() as { method_2315: () => unknown }).method_2315();
        if (var1 !== undefined) {
            arg0.level = (var1 as typeof var1 & { method_1446: () => number }).method_1446();
        } else {
            arg0.level = 0;
        }
        if (!(method_5039() as { ready: () => unknown }).ready()) {
            return null;
        }
        (method_5039() as { method_2405: (arg0: unknown) => void }).method_2405(arg0.field_1468);
        return arg0;
    }

    // 854 obf: bootstrap.zr._fbj
    static method_3334(arg0?: unknown): number {
        return (method_5039() as { method_3334: (arg0: unknown) => number }).method_3334(arg0);
    }

    // 854 obf: bootstrap.zr._lsw
    static method_3434(): number | null {
        const var1 = method_5043();
        if (var1 === null) {
            return null;
        }
        quat4.method_705(field_6318, var1, field_6312);
        quat4.method_40(field_6312, field_6317, field_6313);
        (method_5039() as { method_2363: (arg0: Float32Array<ArrayBuffer>) => void }).method_2363(field_6312);
        quat4.method_40(field_6312, field_6313);
        quat4.method_705(field_6318, -var1, field_6312);
        quat4.method_40(field_6312, field_6313);
        if (field_6313[2] >= 0) {
            field_6313[2] = -field_6313[2];
            field_6313[1] = -field_6313[1];
        }
        return AngleUtils_.method_1846(field_6313[1], field_6313[2]);
    }

    // 854 obf: bootstrap.zr._rz
    static method_291(arg0: unknown): void {
        field_6310.sceneManager.method_291();
        field_6310.field_2342.method_291();
        field_6310.field_2341.method_291();
        field_6310.field_2813.method_291();
        field_6310.field_2811.method_291();
        field_6310.field_2812.method_291();
        field_6310.field_3215.method_291();
        if (field_6310.method_2311() !== undefined) {
            const var1 = (field_6310.method_2311() as { method_2315: () => unknown }).method_2315();
            if (!field_6331.ready() && var1 !== undefined) {
                (field_6331 as typeof field_6331 & { method_3417: (arg0: unknown) => void }).method_3417(var1);
            }
        }
        let var2 = undefined;
        let var3 = undefined;
        const var4 = field_6310.sceneManager.method_2308();
        if (var4 !== null) {
            var2 = (var4 as typeof var4 & { method_1491: () => unknown }).method_1491();
            var3 = (var4 as typeof var4 & { method_1489: () => unknown }).method_1489();
        }
        const var5 = method_5039();
        const var6 = field_6310.interfaceManager.method_2430();
        let var7: unknown;
        let var8: unknown;
        if (var6 !== undefined) {
            var7 = var6.getCurrentWidth();
            var8 = var6.getCurrentHeight();
        } else {
            var7 = field_6310.field_261.getCanvasWidth();
            var8 = field_6310.field_261.getCanvasHeight();
        }
        (var5 as { method_87: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_87(
            arg0,
            var2,
            var3,
            var8,
            var7
        );
        if ((var5 as { method_3404: () => unknown }).method_3404()) {
            field_6310.field_3351.method_3366();
        }
    }

    // 854 obf: bootstrap.zr._jg
    static mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        field_6342 = undefined;
        field_6310.field_2342.mainDraw();
        field_6310.field_2341.mainDraw();
        field_6310.field_2811.mainDraw();
        field_6310.field_2813.mainDraw();
        field_6310.field_2826.mainDraw();
        method_5041();
        field_6310.field_3215.mainDraw();
        field_6310.field_3430.mainDraw();
        let var1 = method_5039();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return;
        }
        (var1 as { method_2405: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2405(field_6341.field_1468);
        if (field_6327) {
            var1 = field_6328;
        }
        let var2 = MapConstants.field_91;
        const var3 = (field_6310.method_2311() as { method_2315: () => unknown }).method_2315();
        const var4 = field_6311.method_1356();
        if (var3 !== undefined) {
            const var5 = (var3 as typeof var3 & { method_1475: () => unknown }).method_1475();
            const var6 = (var3 as typeof var3 & { method_1446: () => unknown }).method_1446();
            field_6341.level = var6 as number;
            if ((var5 as number) < MapConstants.field_91 - 1) {
                const var7 = field_6310.sceneManager.method_2308();
                if (var4 === RemoveRoofsOption.field_1406 || field_6333) {
                    var2 = var5 as number;
                } else if (var4 === RemoveRoofsOption.field_1407 && var7 !== null) {
                    const var8 = (var7 as typeof var7 & { method_1489: () => unknown }).method_1489();
                    if (!field_6327) {
                        (var1 as { method_1239: (arg0: Float32Array<ArrayBuffer>) => void }).method_1239(field_6313);
                        (var1 as typeof var1 & { method_2359: (arg0: Float32Array<ArrayBuffer>) => void }).method_2359(field_6314);
                        const var9 = field_6313[0] >> MapConstants.field_984;
                        const var10 = field_6313[2] >> MapConstants.field_984;
                        const var11 = field_6314[0] >> MapConstants.field_984;
                        const var12 = field_6314[2] >> MapConstants.field_984;
                        let var13: unknown = (var8 as { method_1796: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_1796(
                            var6,
                            var11,
                            var12
                        );
                        if (((var13 as number) & LinkMapConstants.field_1735) !== 0) {
                            var2 = var5 as number;
                        } else {
                            var13 = (var8 as { method_1796: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_1796(
                                var6,
                                var9,
                                var10
                            );
                            if (((var13 as number) & LinkMapConstants.field_1733) !== 0) {
                                if (((var7 as typeof var7 & { method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }; }).method_1491() as { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }).method_1492(3, field_6313[0], field_6313[2], false) > field_6313[1]) {
                                    var2 = var5 as number;
                                }
                            } else if (((var13 as number) & LinkMapConstants.field_1735) !== 0) {
                                (var1 as typeof var1 & { method_1238: (arg0: Float32Array<ArrayBuffer>) => void }).method_1238(field_6315);
                                const var14 = Math.acos(
                                    (
                                        vec3.method_28 as ((arg0: typeof field_6315, arg1: typeof field_6319) => number) &
                                            typeof vec3.method_28
                                    )(field_6315, field_6319)
                                );
                                if (var14 > field_6334) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                        if (var2 > (var5 as number) && ((var1 as typeof var1 & { method_2358: () => number }).method_2358() === CameraState.field_2925 || (var1 as typeof var1 & { method_2358: () => number }).method_2358() === CameraState.field_2920)) {
                            (var1 as typeof var1 & { method_1238: (arg0: Float32Array<ArrayBuffer>) => void }).method_1238(field_6315);
                            const var15 = Math.acos(
                                (vec3.method_28 as ((arg0: typeof field_6315, arg1: typeof field_6319) => number) & typeof vec3.method_28)(
                                    field_6315,
                                    field_6319
                                )
                            );
                            if (var15 > field_6334) {
                                const var16 = { field_1739: var5 };
                                if (((var7 as typeof var7 & { method_2193: () => { method_74: (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown; }; }).method_2193().method_74 as (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown)(field_6313, field_6314, -1, -1, var16)) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                    } else {
                        (var1 as { method_1239: (arg0: Float32Array<ArrayBuffer>) => void }).method_1239(field_6313);
                        const var17 = Math.floor(field_6313[0] / MapConstants.field_982);
                        const var18 = Math.floor(field_6313[2] / MapConstants.field_982);
                        const var19: unknown = (
                            var8 as { method_1796: (arg0: unknown, arg1: number, arg2: number) => unknown }
                        ).method_1796(var6, var17, var18);
                        if (((var19 as number) & LinkMapConstants.field_1735) !== 0) {
                            var2 = var5 as number;
                        }
                    }
                }
            }
        }
        field_6343 = (
            field_6310.sceneManager.mainDraw as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof var1,
                arg3_2: typeof field_6341,
                arg4: number,
                arg5: typeof arg2,
                arg6: typeof arg3
            ) => number) &
                typeof field_6310.sceneManager.mainDraw
        )(arg0, arg1, var1, field_6341, var2, arg2, arg3);
        if (field_6339 && field_6343 === 100) {
            const var20 = field_6310.field_3052.getWorldConnection();
            if (var20.method_2917()) {
                const var21 = var20.method_2435(ClientProt.field_3008);
                var20.method_2436(var21);
            }
            field_6339 = false;
        }
    }

    // 854 obf: bootstrap.zr.load
    static load(arg0: unknown, arg1: unknown): void {
        const var1 = (field_6310.method_2311() as { method_2315: () => unknown }).method_2315();
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_2112: (arg0: CoordGrid, arg1: boolean) => void }).method_2112(field_6316, false);
            field_6343 = field_6310.sceneManager.load(arg0, arg1, field_6316, field_6326);
        }
    }

    // 854 obf: bootstrap.zr._ise
    static method_2164(arg0: unknown, arg1: unknown): void {
        if (field_6342 !== undefined) {
            field_6343 = (
                field_6310.sceneManager.method_2164 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2: typeof field_6342,
                    arg3: typeof field_6326
                ) => number) &
                    typeof field_6310.sceneManager.method_2164
            )(arg0, arg1, field_6342, field_6326);
            if (field_6343 >= 100) {
                field_6342 = undefined;
            }
        }
    }

    // 854 obf: bootstrap.zr._lsz
    static method_2379(arg0: unknown, arg1: unknown): number {
        const var1 = field_6310.method_2311();
        let var2 = 0;
        if (var1 !== undefined) {
            const var3 = (var1 as typeof var1 & { method_2315: () => unknown }).method_2315();
            if (var3 !== undefined) {
                var2 = (var3 as typeof var3 & { method_1475: () => number }).method_1475();
            }
        }
        const var4 = field_6310.sceneManager.method_2308();
        if (var4 !== null) {
            return (
                (
                    var4 as typeof var4 & {
                        method_1491: () => { method_1492: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    }
                ).method_1491() as { method_1492: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number }
            ).method_1492(var2, arg0, arg1, true);
        } else {
            return 0;
        }
    }

    // 854 obf: bootstrap.zr._lta
    static method_2153(arg0: unknown, arg1: unknown): boolean {
        const var1 = method_5039();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return false;
        }
        const var2 = field_6310.sceneManager.method_2308();
        if (var2 === null) {
            return false;
        }
        (
            var2 as typeof var2 & { method_2220: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
        ).method_2220(
            field_6341,
            arg0,
            arg1,
            (var1 as { getNear: () => unknown }).getNear(),
            (var1 as { getDistanceForLOD: () => number }).getDistanceForLOD()
        );
        return true;
    }
}

// 854 obf: bootstrap.zr.a
method_5039 = MainLogicManager.method_2357;

// 854 obf: bootstrap.zr.z
let field_6333 = false;

// 854 obf: bootstrap.zr.A
const field_6334 = Math.PI / 8;
// 854 obf: bootstrap.zr.B
const field_6335 = SplineManager;

// 854 obf: bootstrap.zr.V
method_5040 = MainLogicManager.method_2378;

// 854 obf: bootstrap.zr.u
let field_6336: unknown = null;

// 854 obf: bootstrap.zr.J
let field_6337 = {
    // 854 obf: bootstrap.zr.x
    x: 0,
    // 854 obf: bootstrap.zr._bni
    field_948: 0
};

// 854 obf: bootstrap.zr.Q
const field_6338 = 168;

// 854 obf: bootstrap.zr.b
let field_6339 = false;
// 854 obf: bootstrap.zr.x
let field_6340: number = DrawOrder.field_3680;

// 854 obf: bootstrap.zr.o
const field_6341 = CoordFine();
// 854 obf: bootstrap.zr.k
let field_6342: unknown = undefined;

// 854 obf: bootstrap.zr.n
let field_6343 = 0;

// 854 obf: bootstrap.zr.c
const method_5043 = MainLogicManager.method_3334;

// 854 obf: bootstrap.zr.r
method_5041 = () => {
    let var1 = undefined;
    const var2 = field_6310.method_2311();
    if (var2 !== undefined) {
        const var3: {
            // 854 obf: bootstrap.getWorldPosition
            getWorldPosition: () => unknown;

            // 854 obf: bootstrap._fuk
            method_1446: () => number;

            // 854 obf: bootstrap._wof
            method_3423: () => unknown;
            // 854 obf: bootstrap._wms
            field_3696: unknown;

            // 854 obf: bootstrap._uop
            method_2043: () => number;

            // 854 obf: bootstrap._wno
            method_3424: () => unknown;

            // 854 obf: bootstrap._wog
            method_3425: (arg0: unknown) => void;

            // 854 obf: bootstrap._woi
            method_3426: (arg0: boolean) => void;
        } = (
            var2 as typeof var2 & {
                method_2315: () => {
                    // 854 obf: bootstrap.getWorldPosition
                    getWorldPosition: () => unknown;

                    // 854 obf: bootstrap._fuk
                    method_1446: () => number;

                    // 854 obf: bootstrap._wof
                    method_3423: () => unknown;
                    // 854 obf: bootstrap._wms
                    field_3696: unknown;

                    // 854 obf: bootstrap._uop
                    method_2043: () => number;

                    // 854 obf: bootstrap._wno
                    method_3424: () => unknown;

                    // 854 obf: bootstrap._wog
                    method_3425: (arg0: unknown) => void;

                    // 854 obf: bootstrap._woi
                    method_3426: (arg0: boolean) => void;
                };
            }
        ).method_2315();
        if (var3 !== undefined) {
            var1 = var3.getWorldPosition();
        }
    }
    if (var1 === undefined) {
        return;
    }
    for (let var4 = 0; var4 <= 3; var4++) {
        for (let var5 = 0; var5 < field_6325; var5++) {
            field_6322[field_6324[var5]] = 0;
        }
        field_6325 = 0;
        for (
            let var6 = field_6310.field_2342.method_517() as {
                // 854 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 854 obf: bootstrap._fuk
                method_1446: () => number;

                // 854 obf: bootstrap._wof
                method_3423: () => unknown;
                // 854 obf: bootstrap._wms
                field_3696: unknown;

                // 854 obf: bootstrap._uop
                method_2043: () => number;

                // 854 obf: bootstrap._wno
                method_3424: () => unknown;

                // 854 obf: bootstrap._wog
                method_3425: (arg0: unknown) => void;

                // 854 obf: bootstrap._woi
                method_3426: (arg0: boolean) => void;
            };
            var6 !== undefined;
            var6 = field_6310.field_2342.method_518() as {
                // 854 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 854 obf: bootstrap._fuk
                method_1446: () => number;

                // 854 obf: bootstrap._wof
                method_3423: () => unknown;
                // 854 obf: bootstrap._wms
                field_3696: unknown;

                // 854 obf: bootstrap._uop
                method_2043: () => number;

                // 854 obf: bootstrap._wno
                method_3424: () => unknown;

                // 854 obf: bootstrap._wog
                method_3425: (arg0: unknown) => void;

                // 854 obf: bootstrap._woi
                method_3426: (arg0: boolean) => void;
            }
        ) {
            method_5045(var6, var4, var1);
        }
        for (
            let var7 = field_6310.field_2341.method_517() as {
                // 854 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 854 obf: bootstrap._fuk
                method_1446: () => number;

                // 854 obf: bootstrap._wof
                method_3423: () => unknown;
                // 854 obf: bootstrap._wms
                field_3696: unknown;

                // 854 obf: bootstrap._uop
                method_2043: () => number;

                // 854 obf: bootstrap._wno
                method_3424: () => unknown;

                // 854 obf: bootstrap._wog
                method_3425: (arg0: unknown) => void;

                // 854 obf: bootstrap._woi
                method_3426: (arg0: boolean) => void;
            };
            var7 !== undefined;
            var7 = field_6310.field_2341.method_518() as {
                // 854 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 854 obf: bootstrap._fuk
                method_1446: () => number;

                // 854 obf: bootstrap._wof
                method_3423: () => unknown;
                // 854 obf: bootstrap._wms
                field_3696: unknown;

                // 854 obf: bootstrap._uop
                method_2043: () => number;

                // 854 obf: bootstrap._wno
                method_3424: () => unknown;

                // 854 obf: bootstrap._wog
                method_3425: (arg0: unknown) => void;

                // 854 obf: bootstrap._woi
                method_3426: (arg0: boolean) => void;
            }
        ) {
            method_5045(var7, var4, var1);
        }
        for (
            let var8 = field_6310.field_2342.method_517() as {
                // 854 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 854 obf: bootstrap._fuk
                method_1446: () => number;

                // 854 obf: bootstrap._wof
                method_3423: () => unknown;
                // 854 obf: bootstrap._wms
                field_3696: unknown;

                // 854 obf: bootstrap._uop
                method_2043: () => number;

                // 854 obf: bootstrap._wno
                method_3424: () => unknown;

                // 854 obf: bootstrap._wog
                method_3425: (arg0: unknown) => void;

                // 854 obf: bootstrap._woi
                method_3426: (arg0: boolean) => void;
            };
            var8 !== undefined;
            var8 = field_6310.field_2342.method_518() as {
                // 854 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 854 obf: bootstrap._fuk
                method_1446: () => number;

                // 854 obf: bootstrap._wof
                method_3423: () => unknown;
                // 854 obf: bootstrap._wms
                field_3696: unknown;

                // 854 obf: bootstrap._uop
                method_2043: () => number;

                // 854 obf: bootstrap._wno
                method_3424: () => unknown;

                // 854 obf: bootstrap._wog
                method_3425: (arg0: unknown) => void;

                // 854 obf: bootstrap._woi
                method_3426: (arg0: boolean) => void;
            }
        ) {
            method_5046(var8, var4, var1);
        }
        for (
            let var9 = field_6310.field_2341.method_517() as {
                // 854 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 854 obf: bootstrap._fuk
                method_1446: () => number;

                // 854 obf: bootstrap._wof
                method_3423: () => unknown;
                // 854 obf: bootstrap._wms
                field_3696: unknown;

                // 854 obf: bootstrap._uop
                method_2043: () => number;

                // 854 obf: bootstrap._wno
                method_3424: () => unknown;

                // 854 obf: bootstrap._wog
                method_3425: (arg0: unknown) => void;

                // 854 obf: bootstrap._woi
                method_3426: (arg0: boolean) => void;
            };
            var9 !== undefined;
            var9 = field_6310.field_2341.method_518() as {
                // 854 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 854 obf: bootstrap._fuk
                method_1446: () => number;

                // 854 obf: bootstrap._wof
                method_3423: () => unknown;
                // 854 obf: bootstrap._wms
                field_3696: unknown;

                // 854 obf: bootstrap._uop
                method_2043: () => number;

                // 854 obf: bootstrap._wno
                method_3424: () => unknown;

                // 854 obf: bootstrap._wog
                method_3425: (arg0: unknown) => void;

                // 854 obf: bootstrap._woi
                method_3426: (arg0: boolean) => void;
            }
        ) {
            method_5046(var9, var4, var1);
        }
    }
};

// 854 obf: bootstrap.zr.N
const method_5044 = (arg0: number, arg1: number[]): boolean => {
    if ((arg0 & 1) === 0) {
        if ((arg1[0] & MapConstants.field_996) !== 0 || (arg1[2] & MapConstants.field_996) !== 0) {
            return true;
        }
    } else if ((arg1[0] & MapConstants.field_996) !== MapConstants.field_997 || (arg1[2] & MapConstants.field_996) !== MapConstants.field_997) {
        return true;
    }

    return false;
};

// 854 obf: bootstrap.zr.j
const method_5045 = (
    arg0: {
        // 854 obf: bootstrap._fuk
        method_1446: () => number;

        // 854 obf: bootstrap._wof
        method_3423: () => unknown;
        // 854 obf: bootstrap._wms
        field_3696: unknown;

        // 854 obf: bootstrap._uop
        method_2043: () => number;

        // 854 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;

        // 854 obf: bootstrap._wno
        method_3424: () => unknown;

        // 854 obf: bootstrap._wog
        method_3425: (arg0: unknown) => void;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1446() !== arg1) {
        return;
    }
    if (arg0.method_3423() === arg0.field_3696) {
        return;
    }
    const var1 = arg0.method_2043();
    const var2 = arg0.getWorldPosition();
    if (method_5044(var1, var2 as number[])) {
        return;
    }
    if (arg0.method_3424()) {
        return;
    }
    (vec3.method_23 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6320) => number[]) & typeof vec3.method_23)(
        var2 as number[],
        arg2,
        field_6320
    );
    field_6320[0] -= MapConstants.field_997;
    field_6320[2] -= MapConstants.field_997;
    if (var1 === 1) {
        const var3 = (field_6320[0] >> MapConstants.field_984) + field_6309;
        const var4 = (field_6320[2] >> MapConstants.field_984) + field_6309;
        if (var3 < 0 || var3 > field_6321 || var4 < 0 || var4 > field_6321) {
            arg0.method_3425(arg0.field_3696);
            return;
        }
        const var5 = var3 + var4 * field_6321;
        if ((arg0.method_3423() as number) > field_6322[var5]) {
            field_6322[var5] = arg0.method_3423() as number;
            field_6323[var5] = 1;
            field_6324[field_6325++] = var5;
        } else if (arg0.method_3423() === field_6322[var5]) {
            field_6323[var5]++;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_997 + 60;
        const var7 = ((field_6320[0] - var6) >> MapConstants.field_984) + field_6309;
        const var8 = ((field_6320[2] - var6) >> MapConstants.field_984) + field_6309;
        const var9 = ((field_6320[0] + var6) >> MapConstants.field_984) + field_6309;
        const var10 = ((field_6320[2] + var6) >> MapConstants.field_984) + field_6309;
        if (var7 < 0 || var9 > field_6321 || var8 < 0 || var10 > field_6321) {
            arg0.method_3425(arg0.field_3696);
            return;
        }
        for (let var11 = var7; var11 <= var9; var11++) {
            for (let var12 = var8; var12 <= var10; var12++) {
                const var13 = var11 + var12 * field_6321;
                if ((arg0.method_3423() as number) > field_6322[var13]) {
                    field_6322[var13] = arg0.method_3423() as number;
                    field_6323[var13] = 1;
                    field_6324[field_6325++] = var13;
                } else if (arg0.method_3423() === field_6322[var13]) {
                    field_6323[var13]++;
                }
            }
        }
    }
};

// 854 obf: bootstrap.zr.P
const method_5046 = (
    arg0: {
        // 854 obf: bootstrap._fuk
        method_1446: () => number;

        // 854 obf: bootstrap._wof
        method_3423: () => unknown;
        // 854 obf: bootstrap._wms
        field_3696: unknown;

        // 854 obf: bootstrap._woi
        method_3426: (arg0: boolean) => void;

        // 854 obf: bootstrap._uop
        method_2043: () => number;

        // 854 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;

        // 854 obf: bootstrap._wno
        method_3424: () => unknown;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1446() !== arg1) {
        return;
    }
    if (arg0.method_3423() === arg0.field_3696) {
        arg0.method_3426(false);
        return;
    }
    const var1 = arg0.method_2043();
    const var2 = arg0.getWorldPosition();
    if (method_5044(var1, var2 as number[])) {
        return;
    }
    if (arg0.method_3424()) {
        return;
    }
    (vec3.method_23 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6320) => number[]) & typeof vec3.method_23)(
        var2 as number[],
        arg2,
        field_6320
    );
    field_6320[0] -= MapConstants.field_997;
    field_6320[2] -= MapConstants.field_997;
    if (var1 === 1) {
        const var3 = (field_6320[0] >> MapConstants.field_984) + field_6309;
        const var4 = (field_6320[2] >> MapConstants.field_984) + field_6309;
        const var5 = var3 + var4 * field_6321;
        if (arg0.method_3423() != field_6322[var5]) {
            arg0.method_3426(true);
            return;
        }
        if (field_6323[var5] > 1) {
            field_6323[var5]--;
            arg0.method_3426(true);
            return;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_997 + (MapConstants.field_997 - 4);
        const var7 = ((field_6320[0] - var6) >> MapConstants.field_984) + field_6309;
        const var8 = ((field_6320[2] - var6) >> MapConstants.field_984) + field_6309;
        const var9 = ((field_6320[0] + var6) >> MapConstants.field_984) + field_6309;
        const var10 = ((field_6320[2] + var6) >> MapConstants.field_984) + field_6309;
        if (!method_5047(arg0.method_3423() as number, var7, var8, var9, var10)) {
            for (let var11 = var7; var11 <= var9; var11++) {
                for (let var12 = var8; var12 <= var10; var12++) {
                    const var13 = var11 + var12 * field_6321;
                    if (arg0.method_3423() === field_6322[var13]) {
                        field_6323[var13]--;
                    }
                }
            }
            arg0.method_3426(true);
            return;
        }
    }
    arg0.method_3426(false);
};

// 854 obf: bootstrap.zr.t
const method_5047 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): boolean => {
    for (let var1 = arg1; var1 <= arg3; var1++) {
        for (let var2 = arg2; var2 <= arg4; var2++) {
            const var3 = var1 + var2 * field_6321;
            if (arg0 === field_6322[var3] && field_6323[var3] <= 1) {
                return true;
            }
        }
    }
    return false;
};
