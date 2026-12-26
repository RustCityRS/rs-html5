import type { ClientOptions } from '../../game/runetek5/clientoptions/ClientOptions';
import type { World } from '../../game/runetek5/scene/World';
import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { class_173 } from '../../unidentified/class_173';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { class_108 } from '../../unidentified/class_108';
import type { GameStateManager } from '../GameStateManager';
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
import { ViewCamera } from '../../graphics/view/ViewCamera';
import { AngleUtils_ } from '../../math/AngleUtils';
import { class_1 } from '../../unidentified/class_1';
import { ClientState } from '../ClientState';

// 789 obf: bootstrap.lo.c
let method_4700: () => unknown;
// 789 obf: bootstrap.lo.b
let method_4701: (arg0: boolean) => void;
// 789 obf: bootstrap.lo.r
let method_4702: () => void;

// Candidate method: _liy = setWorldBuild
// Candidate method: _rm = mainLogic

// 789 obf: bootstrap.lo.E
const field_5931 = 128;
// 789 obf: bootstrap.lo.V
let field_5932: {
    // 789 obf: bootstrap._ckb
    method_1784: () => unknown;
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
    // 789 obf: bootstrap._bj
    field_259: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    // 789 obf: bootstrap._bk
    js5ResourceProvider: unknown;

    // 789 obf: bootstrap._cki
    method_2233: () => {
        method_1055: (
            arg0: { getCanvasWidth: () => number; getCanvasHeight: () => number },
            arg1: { method_706: () => unknown; method_546: (arg0: number) => unknown }
        ) => void;
        method_1051: () => unknown;
    };
    // 789 obf: bootstrap._ckr
    sceneManager: {
        method_3037: () => void;
        method_1996: (arg0: CoordGrid, arg1: EffectState) => void;
        method_142: () => void;
        method_1785: () =>
            | { method_1438: () => unknown; method_1436: () => unknown }
            | {
                  method_1436: () => { method_1685: unknown };
                  method_1438: () => { method_1439: unknown };
                  method_1786: () => { method_533: unknown };
              }
            | { method_1438: () => { method_1439: unknown } }
            | { method_3038: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
        mainDraw: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                ready: () => boolean;
                method_2827: (arg0: unknown) => void;
                method_564: (arg0: Float32Array) => void;
                method_3003: (arg0: Float32Array) => void;
                method_563: (arg0: Float32Array) => void;
                method_2973: () => number;
            },
            arg3: CoordFine,
            arg4: number,
            arg5: unknown,
            arg6: unknown
        ) => number;
        load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
        method_1944: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
    };
    // 789 obf: bootstrap._cqk
    field_2691: { method_3039: (arg0: null) => void; method_3040: () => void; method_142: () => void; mainDraw: () => void };
    // 789 obf: bootstrap._cqm
    field_2692: { method_3039: (arg0: null) => void; method_3040: () => void; method_142: () => void };
    // 789 obf: bootstrap._cms
    field_1663: typeof PlayerList;
    // 789 obf: bootstrap._oc
    field_1662: typeof NPCList;
    // 789 obf: bootstrap._cmz
    field_2693: typeof ProjectileList;
    // 789 obf: bootstrap._cnj
    field_3353: typeof HintArrowList;
    // 789 obf: bootstrap._coj
    interfaceManager: { method_3041: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
    // 789 obf: bootstrap._cmp
    field_2371: typeof class_108;
    // 789 obf: bootstrap._cnc
    field_1819: typeof SpotAnimationList;
    // 789 obf: bootstrap._cng
    field_3354: typeof HintTrailList;
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2228: () => ServerConnection;
    };
};
// 789 obf: bootstrap.lo.K
let field_5933: ReturnType<typeof field_5932.method_2233>;
// 789 obf: bootstrap.lo.C
const field_5934 = quat4.create();
// 789 obf: bootstrap.lo.J
const field_5935 = new Float32Array(3);
// 789 obf: bootstrap.lo.t
const field_5936 = new Float32Array(3);
// 789 obf: bootstrap.lo.e
const field_5937 = new Float32Array(3);
// 789 obf: bootstrap.lo.d
const field_5938 = new CoordGrid();
// 789 obf: bootstrap.lo.U
const field_5939 = new Float32Array([0, 0, -1]);
// 789 obf: bootstrap.lo.f
const field_5940 = new Float32Array([0, 1, 0]);
// 789 obf: bootstrap.lo.T
const field_5941 = new Float32Array([0, -1, 0]);
// 789 obf: bootstrap.lo.R
const field_5942 = new Float32Array(3);
// 789 obf: bootstrap.lo.H
const field_5943 = 2 * field_5931 + 1;
// 789 obf: bootstrap.lo.F
const field_5944 = new Int32Array(field_5943 * field_5943);
// 789 obf: bootstrap.lo.x
const field_5945 = new Int32Array(field_5943 * field_5943);
// 789 obf: bootstrap.lo.o
const field_5946 = new Int32Array(1e3);
// 789 obf: bootstrap.lo.j
let field_5947 = 0;
// 789 obf: bootstrap.lo.Q
let field_5948: EffectState;

// 789 obf: bootstrap.lo.m
let field_5949 = false;

// 789 obf: bootstrap.lo.G
const field_5950 = new ViewCamera();

// 789 obf: bootstrap.lo.P
let field_5951 = false;

// 789 obf: bootstrap.lo.B
let field_5952 = new Camera();

// 789 obf: bootstrap.lo.g
let field_5953 = new Camera({
    // 789 obf: bootstrap.lo._lia
    field_3344: true
});

// 789 obf: bootstrap.lo.M
// 789 obf: bootstrap.lo
export class MainLogicManager {
    private constructor() {}

    // 789 obf: bootstrap.lo._lhs
    static method_1998(): EffectState {
        return field_5948;
    }

    // 789 obf: bootstrap.lo._lht
    static method_2813(): boolean {
        return field_5949;
    }

    // 789 obf: bootstrap.lo._lhv
    static method_3043(): void {
        field_5949 = !field_5949;
        if (field_5949) {
            const var1 = vec3.create();
            (method_4700() as { method_564: (arg0: Float32Array<ArrayBufferLike>) => void }).method_564(var1);
            field_5950.setPosition(var1);
            field_5950.method_575((method_4700() as { getNear: () => unknown }).getNear());
            field_5950.method_576((method_4700() as { getDistanceForLOD: () => number }).getDistanceForLOD() * 4);
        }
    }

    // 789 obf: bootstrap.lo._lhw
    static method_2814() {
        return field_5950;
    }

    // 789 obf: bootstrap.lo._lhy
    static method_3044(): boolean {
        return field_5951;
    }

    // 789 obf: bootstrap.lo._lhz
    static method_3045() {
        return field_5952;
    }

    // 789 obf: bootstrap.lo._lic
    static method_2246() {
        return field_5953;
    }

    // 789 obf: bootstrap.lo._lie
    static method_2242() {
        if (field_5951) {
            return field_5952;
        }
        return field_5953;
    }

    // 789 obf: bootstrap.lo._lig
    static method_3046(arg0: boolean): undefined {
        if (arg0 === field_5951) {
            return;
        }
        if (!arg0) {
            method_4701(false);
        }
        field_5951 = arg0;
        if (field_5951) {
            field_5953.method_2999();
        } else {
            field_5952.method_2999();
        }
    }

    // 789 obf: bootstrap.lo._eac
    static method_1050(arg0: boolean): void {
        field_5955 = arg0;
    }

    // 789 obf: bootstrap.lo._lih
    static method_3047(): typeof SplineManager {
        return field_5957;
    }

    // 789 obf: bootstrap.lo._lii
    static method_1787(arg0: boolean): void {
        const var1 = (field_5932.method_1784() as { method_1629: () => unknown }).method_1629();
        if (var1 !== undefined) {
            (field_5953 as typeof field_5953 & { method_3028: (arg0: unknown, arg1: boolean) => void }).method_3028(var1, false);
            field_5953.method_2985();
        } else {
            field_5953 = new Camera({ field_3344: true });
        }
        field_5951 = arg0;
        if (field_5951) {
            field_5952.method_2976(true);
        }
    }

    // 789 obf: bootstrap.lo._lik
    static method_3048(): undefined {
        if (field_5951) {
            return;
        }
        if (!field_5953.ready() || !field_5952.ready()) {
            return;
        }
        field_5953.method_564(field_5935);
        field_5953.method_3003(field_5936);

        field_5952.method_3031(field_5935, field_5936, field_5932.field_1482.method_1492());
        field_5951 = true;
        field_5952.method_2976(true);
    }

    // 789 obf: bootstrap.lo._lim
    static method_2299(): unknown {
        return field_5958;
    }

    // 789 obf: bootstrap.lo._lio
    static method_2298(): { x: number; field_118: number } {
        return field_5959;
    }

    // 789 obf: bootstrap.lo._liq
    static method_3049(): number {
        return field_5960;
    }

    // 789 obf: bootstrap.lo._lis
    static method_1833(): number {
        return field_5962;
    }

    // 789 obf: bootstrap.lo._liu
    static method_3050(arg0: number): void {
        field_5962 = arg0;
    }

    // 789 obf: bootstrap.lo._liv
    static method_3051(arg0: unknown): void {
        field_5964 = arg0;
    }

    // 789 obf: bootstrap.lo._liw
    static method_3052(): boolean {
        return field_5964 !== undefined;
    }

    // 789 obf: bootstrap.lo._lix
    static method_2829(): number {
        return Math.floor(field_5965);
    }

    // 789 obf: bootstrap.lo._bi
    // 789 obf: bootstrap.lo.S
    static method_27(arg0: {
        // 789 obf: bootstrap._ckb
        method_1784: () => unknown;
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._bj
        field_259: { getCanvasWidth: () => number; getCanvasHeight: () => number };
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 789 obf: bootstrap._cki
        method_2233: () => ClientOptions;
        // 789 obf: bootstrap._ckr
        sceneManager: {
            method_3037: () => void;
            method_1996: (arg0: CoordGrid, arg1: EffectState) => void;
            method_142: () => void;
            method_1785: () =>
                | World
                | {
                      method_1436: () => { method_1685: unknown };
                      method_1438: () => { method_1439: unknown };
                      method_1786: () => { method_533: unknown };
                  }
                | { method_1438: () => { method_1439: unknown } }
                | { method_3038: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
            mainDraw: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    ready: () => boolean;
                    method_2827: (arg0: unknown) => void;
                    method_564: (arg0: Float32Array) => void;
                    method_3003: (arg0: Float32Array) => void;
                    method_563: (arg0: Float32Array) => void;
                    method_2973: () => number;
                },
                arg3: CoordFine,
                arg4: number,
                arg5: unknown,
                arg6: unknown
            ) => number;
            load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
            method_1944: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
        };
        // 789 obf: bootstrap._cqk
        field_2691: { method_3039: (arg0: null) => void; method_3040: () => void; method_142: () => void; mainDraw: () => void };
        // 789 obf: bootstrap._cqm
        field_2692: { method_3039: (arg0: null) => void; method_3040: () => void; method_142: () => void };
        // 789 obf: bootstrap._cms
        field_1663: typeof PlayerList;
        // 789 obf: bootstrap._oc
        field_1662: typeof NPCList;
        // 789 obf: bootstrap._cmz
        field_2693: typeof ProjectileList;
        // 789 obf: bootstrap._cnj
        field_3353: typeof HintArrowList;
        // 789 obf: bootstrap._coj
        interfaceManager: { method_3041: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        // 789 obf: bootstrap._cmp
        field_2371: typeof class_108;
        // 789 obf: bootstrap._cnc
        field_1819: typeof SpotAnimationList;
        // 789 obf: bootstrap._cng
        field_3354: typeof HintTrailList;
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2228: () => ServerConnection;
        };
    }): void {
        field_5932 = arg0;
        {
            field_5948 = (
                EffectState as ((arg0: {
                    field_259: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };
                    js5ResourceProvider: unknown;
                }) => EffectState) &
                    typeof EffectState
            )({
                field_259: field_5932.field_259,
                js5ResourceProvider: field_5932.js5ResourceProvider
            });
            field_5948.method_706();
            field_5948.method_546(EffectId.field_543);
            field_5948.method_546(EffectId.field_250);
            field_5948.method_546(EffectId.field_546);
            field_5948.method_546(EffectId.field_545);
            field_5948.method_546(EffectId.field_98);
            field_5933 = field_5932.method_2233();
            field_5933.method_1055(field_5932.field_259, field_5948);
        }
    }

    // 789 obf: bootstrap.lo._cav
    static method_1923(arg0: number, arg1: number): void {
        field_5959 = {
            x: 0,
            field_118: 0
        };
        if (arg1 === ClientState.field_2241 && arg0 !== ClientState.field_2242) {
            field_5953 = new Camera({ field_3344: true });
            field_5952 = new Camera();
        }
        if (arg0 === ClientState.field_2241) {
            field_5932.sceneManager.method_3037();
            field_5965 = 0;
        }
    }

    // 789 obf: bootstrap.lo._liy
    static method_3053(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap._bmw
            field_118: number;
        }
    ): void {
        field_5958 = arg0;
        field_5959 = arg1;
        field_5961 = true;
        (field_5932.field_2691.method_3039 as ((arg0: typeof field_5958) => void) & typeof field_5932.field_2691.method_3039)(field_5958);
        (field_5932.field_2692.method_3039 as ((arg0: typeof field_5958) => void) & typeof field_5932.field_2692.method_3039)(field_5958);
        field_5932.field_2691.method_3040();
        field_5932.field_2692.method_3040();
    }

    // 789 obf: bootstrap.lo._liz
    static method_3054(): void {
        const var1 = new CoordGrid(0, field_5959.x + field_5960 / 2, field_5959.field_118 + field_5960 / 2);
        field_5932.sceneManager.method_1996(var1, field_5948);
        field_5965 = 0;
    }

    // 789 obf: bootstrap.lo._lja
    static method_2652(arg0: CoordFine): CoordFine | null {
        const var1 = (field_5932.method_1784() as { method_1629: () => unknown }).method_1629();
        if (var1 !== undefined) {
            arg0.level = (var1 as typeof var1 & { method_1393: () => number }).method_1393();
        } else {
            arg0.level = 0;
        }
        if (!(method_4700() as { ready: () => unknown }).ready()) {
            return null;
        }
        (method_4700() as { method_2827: (arg0: unknown) => void }).method_2827(arg0.field_117);
        return arg0;
    }

    // 789 obf: bootstrap.lo._faj
    static method_2018(arg0?: unknown): number {
        return (method_4700() as { method_2018: (arg0: unknown) => number }).method_2018(arg0);
    }

    // 789 obf: bootstrap.lo._ljb
    static method_3055(): number | null {
        const var1 = method_4704();
        if (var1 === null) {
            return null;
        }
        quat4.method_567(field_5940, var1, field_5934);
        quat4.method_414(field_5934, field_5939, field_5935);
        (method_4700() as { method_2008: (arg0: Float32Array<ArrayBuffer>) => void }).method_2008(field_5934);
        quat4.method_414(field_5934, field_5935);
        quat4.method_567(field_5940, -var1, field_5934);
        quat4.method_414(field_5934, field_5935);
        if (field_5935[2] >= 0) {
            field_5935[2] = -field_5935[2];
            field_5935[1] = -field_5935[1];
        }
        return AngleUtils_.method_1575(field_5935[1], field_5935[2]);
    }

    // 789 obf: bootstrap.lo._rm
    static method_142(arg0: unknown): void {
        field_5932.sceneManager.method_142();
        field_5932.field_1663.method_142();
        field_5932.field_1662.method_142();
        field_5932.field_2693.method_142();
        field_5932.field_2691.method_142();
        field_5932.field_2692.method_142();
        field_5932.field_3353.method_142();
        if (field_5932.method_1784() !== undefined) {
            const var1 = (field_5932.method_1784() as { method_1629: () => unknown }).method_1629();
            if (!field_5953.ready() && var1 !== undefined) {
                (field_5953 as typeof field_5953 & { method_3028: (arg0: unknown) => void }).method_3028(var1);
            }
        }
        let var2 = undefined;
        let var3 = undefined;
        const var4 = field_5932.sceneManager.method_1785();
        if (var4 !== null) {
            var2 = (var4 as typeof var4 & { method_1438: () => unknown }).method_1438();
            var3 = (var4 as typeof var4 & { method_1436: () => unknown }).method_1436();
        }
        const var5 = method_4700();
        const var6 = field_5932.interfaceManager.method_3041();
        let var7: unknown;
        let var8: unknown;
        if (var6 !== undefined) {
            var7 = var6.getCurrentWidth();
            var8 = var6.getCurrentHeight();
        } else {
            var7 = field_5932.field_259.getCanvasWidth();
            var8 = field_5932.field_259.getCanvasHeight();
        }
        (var5 as { method_1512: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_1512(
            arg0,
            var2,
            var3,
            var8,
            var7
        );
        if ((var5 as { method_2982: () => unknown }).method_2982()) {
            field_5932.field_2371.method_3042();
        }
    }

    // 789 obf: bootstrap.lo._it
    static mainDraw(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown): undefined {
        field_5964 = undefined;
        field_5932.field_1663.mainDraw();
        field_5932.field_1662.mainDraw();
        field_5932.field_2691.mainDraw();
        field_5932.field_2693.mainDraw();
        field_5932.field_1819.mainDraw();
        method_4702();
        field_5932.field_3353.mainDraw();
        field_5932.field_3354.mainDraw();
        let var1 = method_4700();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return;
        }
        (var1 as { method_2827: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2827(field_5963.field_117);
        if (field_5949) {
            var1 = field_5950;
        }
        let var2 = MapConstants.field_98;
        const var3 = (field_5932.method_1784() as { method_1629: () => unknown }).method_1629();
        const var4 = field_5933.method_1051();
        if (var3 !== undefined) {
            const var5 = (var3 as typeof var3 & { method_1422: () => unknown }).method_1422();
            const var6 = (var3 as typeof var3 & { method_1393: () => unknown }).method_1393();
            field_5963.level = var6 as number;
            if ((var5 as number) < MapConstants.field_98 - 1) {
                const var7 = field_5932.sceneManager.method_1785();
                if (var4 === RemoveRoofsOption.field_851 || field_5955) {
                    var2 = var5 as number;
                } else if (var4 === RemoveRoofsOption.field_852 && var7 !== null) {
                    const var8 = (var7 as typeof var7 & { method_1436: () => unknown }).method_1436();
                    if (!field_5949) {
                        (var1 as { method_564: (arg0: Float32Array<ArrayBuffer>) => void }).method_564(field_5935);
                        (var1 as typeof var1 & { method_3003: (arg0: Float32Array<ArrayBuffer>) => void }).method_3003(field_5936);
                        const var9 = field_5935[0] >> MapConstants.field_103;
                        const var10 = field_5935[2] >> MapConstants.field_103;
                        const var11 = field_5936[0] >> MapConstants.field_103;
                        const var12 = field_5936[2] >> MapConstants.field_103;
                        let var13: unknown = (var8 as { method_1685: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_1685(
                            var6,
                            var11,
                            var12
                        );
                        if (((var13 as number) & LinkMapConstants.field_1701) !== 0) {
                            var2 = var5 as number;
                        } else {
                            var13 = (var8 as { method_1685: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_1685(
                                var6,
                                var9,
                                var10
                            );
                            if (((var13 as number) & LinkMapConstants.field_1699) !== 0) {
                                if (((var7 as typeof var7 & { method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }; }).method_1438() as { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }).method_1439(3, field_5935[0], field_5935[2], false) > field_5935[1]) {
                                    var2 = var5 as number;
                                }
                            } else if (((var13 as number) & LinkMapConstants.field_1701) !== 0) {
                                (var1 as typeof var1 & { method_563: (arg0: Float32Array<ArrayBuffer>) => void }).method_563(field_5937);
                                const var14 = Math.acos(
                                    (
                                        vec3.method_375 as ((arg0: typeof field_5937, arg1: typeof field_5941) => number) &
                                            typeof vec3.method_375
                                    )(field_5937, field_5941)
                                );
                                if (var14 > field_5956) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                        if (var2 > (var5 as number) && ((var1 as typeof var1 & { method_2973: () => number }).method_2973() === CameraState.field_3321 || (var1 as typeof var1 & { method_2973: () => number }).method_2973() === CameraState.field_3316)) {
                            (var1 as typeof var1 & { method_563: (arg0: Float32Array<ArrayBuffer>) => void }).method_563(field_5937);
                            const var15 = Math.acos(
                                (
                                    vec3.method_375 as ((arg0: typeof field_5937, arg1: typeof field_5941) => number) &
                                        typeof vec3.method_375
                                )(field_5937, field_5941)
                            );
                            if (var15 > field_5956) {
                                const var16 = { field_3355: var5 };
                                if (((var7 as typeof var7 & { method_1786: () => { method_533: (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown; }; }).method_1786().method_533 as (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown)(field_5935, field_5936, -1, -1, var16)) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                    } else {
                        (var1 as { method_564: (arg0: Float32Array<ArrayBuffer>) => void }).method_564(field_5935);
                        const var17 = Math.floor(field_5935[0] / MapConstants.field_101);
                        const var18 = Math.floor(field_5935[2] / MapConstants.field_101);
                        const var19: unknown = (
                            var8 as { method_1685: (arg0: unknown, arg1: number, arg2: number) => unknown }
                        ).method_1685(var6, var17, var18);
                        if (((var19 as number) & LinkMapConstants.field_1701) !== 0) {
                            var2 = var5 as number;
                        }
                    }
                }
            }
        }
        field_5965 = (
            field_5932.sceneManager.mainDraw as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof var1,
                arg3_2: typeof field_5963,
                arg4: number,
                arg5: typeof arg2,
                arg6: typeof arg3
            ) => number) &
                typeof field_5932.sceneManager.mainDraw
        )(arg0, arg1, var1, field_5963, var2, arg2, arg3);
        if (field_5961 && field_5965 === 100) {
            const var20 = field_5932.field_2370.method_2228();
            if (var20.method_2250()) {
                const var21 = var20.method_2082(ClientProt.field_2328);
                var20.method_2083(var21);
            }
            field_5961 = false;
        }
    }

    // 789 obf: bootstrap.lo.load
    static load(arg0: unknown, arg1: number): void {
        const var1 = (field_5932.method_1784() as { method_1629: () => unknown }).method_1629();
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_1756: (arg0: CoordGrid, arg1: boolean) => void }).method_1756(field_5938, false);
            field_5965 = field_5932.sceneManager.load(arg0, arg1, field_5938, field_5948);
        }
    }

    // 789 obf: bootstrap.lo._ijg
    static method_1944(arg0: unknown, arg1: unknown): void {
        if (field_5964 !== undefined) {
            field_5965 = (
                field_5932.sceneManager.method_1944 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2: typeof field_5964,
                    arg3: typeof field_5948
                ) => number) &
                    typeof field_5932.sceneManager.method_1944
            )(arg0, arg1, field_5964, field_5948);
            if (field_5965 >= 100) {
                field_5964 = undefined;
            }
        }
    }

    // 789 obf: bootstrap.lo._lje
    static method_3056(arg0: unknown, arg1: unknown): number {
        const var1 = field_5932.method_1784();
        let var2 = 0;
        if (var1 !== undefined) {
            const var3 = (var1 as typeof var1 & { method_1629: () => unknown }).method_1629();
            if (var3 !== undefined) {
                var2 = (var3 as typeof var3 & { method_1422: () => number }).method_1422();
            }
        }
        const var4 = field_5932.sceneManager.method_1785();
        if (var4 !== null) {
            return (
                (
                    var4 as typeof var4 & {
                        method_1438: () => { method_1439: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    }
                ).method_1438() as { method_1439: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number }
            ).method_1439(var2, arg0, arg1, true);
        } else {
            return 0;
        }
    }

    // 789 obf: bootstrap.lo._ljf
    static method_3057(arg0: class_173 | undefined, arg1: number): boolean {
        const var1 = method_4700();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return false;
        }
        const var2 = field_5932.sceneManager.method_1785();
        if (var2 === null) {
            return false;
        }
        (
            var2 as typeof var2 & { method_3038: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
        ).method_3038(
            field_5963,
            arg0,
            arg1,
            (var1 as { getNear: () => unknown }).getNear(),
            (var1 as { getDistanceForLOD: () => number }).getDistanceForLOD()
        );
        return true;
    }
}

// 789 obf: bootstrap.lo.c
method_4700 = MainLogicManager.method_2242;

// 789 obf: bootstrap.lo.y
let field_5955 = false;

// 789 obf: bootstrap.lo.z
const field_5956 = Math.PI / 8;
// 789 obf: bootstrap.lo.A
const field_5957 = SplineManager;

// 789 obf: bootstrap.lo.b
method_4701 = MainLogicManager.method_1787;

// 789 obf: bootstrap.lo.s
let field_5958: unknown = null;

// 789 obf: bootstrap.lo.I
let field_5959 = {
    // 789 obf: bootstrap.lo.x
    x: 0,
    // 789 obf: bootstrap.lo._bmw
    field_118: 0
};

// 789 obf: bootstrap.lo.O
const field_5960 = 168;

// 789 obf: bootstrap.lo.a
let field_5961 = false;
// 789 obf: bootstrap.lo.v
let field_5962: number = class_1.field_1750;

// 789 obf: bootstrap.lo.n
const field_5963 = CoordFine();
// 789 obf: bootstrap.lo.i
let field_5964: unknown = undefined;

// 789 obf: bootstrap.lo.k
let field_5965 = 0;

// 789 obf: bootstrap.lo.q
const method_4704 = MainLogicManager.method_2018;

// 789 obf: bootstrap.lo.r
method_4702 = () => {
    let var1 = undefined;
    const var2 = field_5932.method_1784();
    if (var2 !== undefined) {
        const var3: {
            // 789 obf: bootstrap.getWorldPosition
            getWorldPosition: () => unknown;

            // 789 obf: bootstrap._fsv
            method_1393: () => number;

            // 789 obf: bootstrap._vkz
            method_1738: () => unknown;
            // 789 obf: bootstrap._vjt
            field_1704: unknown;

            // 789 obf: bootstrap._tmx
            method_1724: () => number;

            // 789 obf: bootstrap._vla
            method_1739: (arg0: unknown) => void;

            // 789 obf: bootstrap._vle
            method_1742: (arg0: boolean) => void;
        } = (
            var2 as typeof var2 & {
                method_1629: () => {
                    // 789 obf: bootstrap.getWorldPosition
                    getWorldPosition: () => unknown;

                    // 789 obf: bootstrap._fsv
                    method_1393: () => number;

                    // 789 obf: bootstrap._vkz
                    method_1738: () => unknown;
                    // 789 obf: bootstrap._vjt
                    field_1704: unknown;

                    // 789 obf: bootstrap._tmx
                    method_1724: () => number;

                    // 789 obf: bootstrap._vla
                    method_1739: (arg0: unknown) => void;

                    // 789 obf: bootstrap._vle
                    method_1742: (arg0: boolean) => void;
                };
            }
        ).method_1629();
        if (var3 !== undefined) {
            var1 = var3.getWorldPosition();
        }
    }
    if (var1 === undefined) {
        return;
    }
    for (let var4 = 0; var4 <= 3; var4++) {
        for (let var5 = 0; var5 < field_5947; var5++) {
            field_5944[field_5946[var5]] = 0;
        }
        field_5947 = 0;
        for (
            let var6 = field_5932.field_1663.method_150() as {
                // 789 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 789 obf: bootstrap._fsv
                method_1393: () => number;

                // 789 obf: bootstrap._vkz
                method_1738: () => unknown;
                // 789 obf: bootstrap._vjt
                field_1704: unknown;

                // 789 obf: bootstrap._tmx
                method_1724: () => number;

                // 789 obf: bootstrap._vla
                method_1739: (arg0: unknown) => void;

                // 789 obf: bootstrap._vle
                method_1742: (arg0: boolean) => void;
            };
            var6 !== undefined;
            var6 = field_5932.field_1663.method_151() as {
                // 789 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 789 obf: bootstrap._fsv
                method_1393: () => number;

                // 789 obf: bootstrap._vkz
                method_1738: () => unknown;
                // 789 obf: bootstrap._vjt
                field_1704: unknown;

                // 789 obf: bootstrap._tmx
                method_1724: () => number;

                // 789 obf: bootstrap._vla
                method_1739: (arg0: unknown) => void;

                // 789 obf: bootstrap._vle
                method_1742: (arg0: boolean) => void;
            }
        ) {
            method_4706(var6, var4, var1);
        }
        for (
            let var7 = field_5932.field_1662.method_150() as {
                // 789 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 789 obf: bootstrap._fsv
                method_1393: () => number;

                // 789 obf: bootstrap._vkz
                method_1738: () => unknown;
                // 789 obf: bootstrap._vjt
                field_1704: unknown;

                // 789 obf: bootstrap._tmx
                method_1724: () => number;

                // 789 obf: bootstrap._vla
                method_1739: (arg0: unknown) => void;

                // 789 obf: bootstrap._vle
                method_1742: (arg0: boolean) => void;
            };
            var7 !== undefined;
            var7 = field_5932.field_1662.method_151() as {
                // 789 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 789 obf: bootstrap._fsv
                method_1393: () => number;

                // 789 obf: bootstrap._vkz
                method_1738: () => unknown;
                // 789 obf: bootstrap._vjt
                field_1704: unknown;

                // 789 obf: bootstrap._tmx
                method_1724: () => number;

                // 789 obf: bootstrap._vla
                method_1739: (arg0: unknown) => void;

                // 789 obf: bootstrap._vle
                method_1742: (arg0: boolean) => void;
            }
        ) {
            method_4706(var7, var4, var1);
        }
        for (
            let var8 = field_5932.field_1663.method_150() as {
                // 789 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 789 obf: bootstrap._fsv
                method_1393: () => number;

                // 789 obf: bootstrap._vkz
                method_1738: () => unknown;
                // 789 obf: bootstrap._vjt
                field_1704: unknown;

                // 789 obf: bootstrap._tmx
                method_1724: () => number;

                // 789 obf: bootstrap._vla
                method_1739: (arg0: unknown) => void;

                // 789 obf: bootstrap._vle
                method_1742: (arg0: boolean) => void;
            };
            var8 !== undefined;
            var8 = field_5932.field_1663.method_151() as {
                // 789 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 789 obf: bootstrap._fsv
                method_1393: () => number;

                // 789 obf: bootstrap._vkz
                method_1738: () => unknown;
                // 789 obf: bootstrap._vjt
                field_1704: unknown;

                // 789 obf: bootstrap._tmx
                method_1724: () => number;

                // 789 obf: bootstrap._vla
                method_1739: (arg0: unknown) => void;

                // 789 obf: bootstrap._vle
                method_1742: (arg0: boolean) => void;
            }
        ) {
            method_4707(var8, var4, var1);
        }
        for (
            let var9 = field_5932.field_1662.method_150() as {
                // 789 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 789 obf: bootstrap._fsv
                method_1393: () => number;

                // 789 obf: bootstrap._vkz
                method_1738: () => unknown;
                // 789 obf: bootstrap._vjt
                field_1704: unknown;

                // 789 obf: bootstrap._tmx
                method_1724: () => number;

                // 789 obf: bootstrap._vla
                method_1739: (arg0: unknown) => void;

                // 789 obf: bootstrap._vle
                method_1742: (arg0: boolean) => void;
            };
            var9 !== undefined;
            var9 = field_5932.field_1662.method_151() as {
                // 789 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 789 obf: bootstrap._fsv
                method_1393: () => number;

                // 789 obf: bootstrap._vkz
                method_1738: () => unknown;
                // 789 obf: bootstrap._vjt
                field_1704: unknown;

                // 789 obf: bootstrap._tmx
                method_1724: () => number;

                // 789 obf: bootstrap._vla
                method_1739: (arg0: unknown) => void;

                // 789 obf: bootstrap._vle
                method_1742: (arg0: boolean) => void;
            }
        ) {
            method_4707(var9, var4, var1);
        }
    }
};

// 789 obf: bootstrap.lo.L
const method_4705 = (arg0: number, arg1: number[]): boolean => {
    if ((arg0 & 1) === 0) {
        if ((arg1[0] & MapConstants.field_115) !== 0 || (arg1[2] & MapConstants.field_115) !== 0) {
            return true;
        }
    } else if ((arg1[0] & MapConstants.field_115) !== MapConstants.field_116 || (arg1[2] & MapConstants.field_115) !== MapConstants.field_116) {
        return true;
    }

    return false;
};

// 789 obf: bootstrap.lo.h
const method_4706 = (
    arg0: {
        // 789 obf: bootstrap._fsv
        method_1393: () => number;

        // 789 obf: bootstrap._vkz
        method_1738: () => unknown;
        // 789 obf: bootstrap._vjt
        field_1704: unknown;

        // 789 obf: bootstrap._tmx
        method_1724: () => number;

        // 789 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;

        // 789 obf: bootstrap._vla
        method_1739: (arg0: unknown) => void;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1393() !== arg1) {
        return;
    }
    if (arg0.method_1738() === arg0.field_1704) {
        return;
    }
    const var1 = arg0.method_1724();
    const var2 = arg0.getWorldPosition();
    if (method_4705(var1, var2 as number[])) {
        return;
    }
    (vec3.method_370 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_5942) => number[]) & typeof vec3.method_370)(
        var2 as number[],
        arg2,
        field_5942
    );
    field_5942[0] -= MapConstants.field_116;
    field_5942[2] -= MapConstants.field_116;
    if (var1 === 1) {
        const var3 = (field_5942[0] >> MapConstants.field_103) + field_5931;
        const var4 = (field_5942[2] >> MapConstants.field_103) + field_5931;
        if (var3 < 0 || var3 > field_5943 || var4 < 0 || var4 > field_5943) {
            arg0.method_1739(arg0.field_1704);
            return;
        }
        const var5 = var3 + var4 * field_5943;
        if ((arg0.method_1738() as number) > field_5944[var5]) {
            field_5944[var5] = arg0.method_1738() as number;
            field_5945[var5] = 1;
            field_5946[field_5947++] = var5;
        } else if (arg0.method_1738() === field_5944[var5]) {
            field_5945[var5]++;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_116 + 60;
        const var7 = ((field_5942[0] - var6) >> MapConstants.field_103) + field_5931;
        const var8 = ((field_5942[2] - var6) >> MapConstants.field_103) + field_5931;
        const var9 = ((field_5942[0] + var6) >> MapConstants.field_103) + field_5931;
        const var10 = ((field_5942[2] + var6) >> MapConstants.field_103) + field_5931;
        if (var7 < 0 || var9 > field_5943 || var8 < 0 || var10 > field_5943) {
            arg0.method_1739(arg0.field_1704);
            return;
        }
        for (let var11 = var7; var11 <= var9; var11++) {
            for (let var12 = var8; var12 <= var10; var12++) {
                const var13 = var11 + var12 * field_5943;
                if ((arg0.method_1738() as number) > field_5944[var13]) {
                    field_5944[var13] = arg0.method_1738() as number;
                    field_5945[var13] = 1;
                    field_5946[field_5947++] = var13;
                } else if (arg0.method_1738() === field_5944[var13]) {
                    field_5945[var13]++;
                }
            }
        }
    }
};

// 789 obf: bootstrap.lo.N
const method_4707 = (
    arg0: {
        // 789 obf: bootstrap._fsv
        method_1393: () => number;

        // 789 obf: bootstrap._vkz
        method_1738: () => unknown;
        // 789 obf: bootstrap._vjt
        field_1704: unknown;

        // 789 obf: bootstrap._vle
        method_1742: (arg0: boolean) => void;

        // 789 obf: bootstrap._tmx
        method_1724: () => number;

        // 789 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1393() !== arg1) {
        return;
    }
    if (arg0.method_1738() === arg0.field_1704) {
        arg0.method_1742(false);
        return;
    }
    const var1 = arg0.method_1724();
    const var2 = arg0.getWorldPosition();
    if (method_4705(var1, var2 as number[])) {
        return;
    }
    (vec3.method_370 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_5942) => number[]) & typeof vec3.method_370)(
        var2 as number[],
        arg2,
        field_5942
    );
    field_5942[0] -= MapConstants.field_116;
    field_5942[2] -= MapConstants.field_116;
    if (var1 === 1) {
        const var3 = (field_5942[0] >> MapConstants.field_103) + field_5931;
        const var4 = (field_5942[2] >> MapConstants.field_103) + field_5931;
        const var5 = var3 + var4 * field_5943;
        if (arg0.method_1738() != field_5944[var5]) {
            arg0.method_1742(true);
            return;
        }
        if (field_5945[var5] > 1) {
            field_5945[var5]--;
            arg0.method_1742(true);
            return;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_116 + (MapConstants.field_116 - 4);
        const var7 = ((field_5942[0] - var6) >> MapConstants.field_103) + field_5931;
        const var8 = ((field_5942[2] - var6) >> MapConstants.field_103) + field_5931;
        const var9 = ((field_5942[0] + var6) >> MapConstants.field_103) + field_5931;
        const var10 = ((field_5942[2] + var6) >> MapConstants.field_103) + field_5931;
        if (!method_4708(arg0.method_1738() as number, var7, var8, var9, var10)) {
            for (let var11 = var7; var11 <= var9; var11++) {
                for (let var12 = var8; var12 <= var10; var12++) {
                    const var13 = var11 + var12 * field_5943;
                    if (arg0.method_1738() === field_5944[var13]) {
                        field_5945[var13]--;
                    }
                }
            }
            arg0.method_1742(true);
            return;
        }
    }
    arg0.method_1742(false);
};

// 789 obf: bootstrap.lo.u
const method_4708 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): boolean => {
    for (let var1 = arg1; var1 <= arg3; var1++) {
        for (let var2 = arg2; var2 <= arg4; var2++) {
            const var3 = var1 + var2 * field_5943;
            if (arg0 === field_5944[var3] && field_5945[var3] <= 1) {
                return true;
            }
        }
    }
    return false;
};
