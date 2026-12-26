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
import { ViewCamera } from '../../graphics/view/ViewCamera';
import { AngleUtils_ } from '../../math/AngleUtils';
import { class_8 } from '../../unidentified/class_8';
import { ClientState } from '../ClientState';

// 831 obf: bootstrap.yv.D
let method_4821: () => unknown;
// 831 obf: bootstrap.yv.B
let method_4822: (arg0: boolean) => void;
// 831 obf: bootstrap.yv.r
let method_4823: () => void;

// Candidate method: _ltr = setWorldBuild
// Candidate method: _sg = mainLogic

// 831 obf: bootstrap.yv.E
const field_6157 = 128;
// 831 obf: bootstrap.yv.U
let field_6158: {
    // 831 obf: bootstrap._clb
    method_1810: () => unknown;
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
    // 831 obf: bootstrap._bh
    field_936: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    // 831 obf: bootstrap._bi
    js5ResourceProvider: unknown;

    // 831 obf: bootstrap._clk
    method_2743: () => {
        method_1429: (
            arg0: { getCanvasWidth: () => number; getCanvasHeight: () => number },
            arg1: { method_595: () => unknown; method_600: (arg0: number) => unknown }
        ) => void;
        method_1425: () => unknown;
    };
    // 831 obf: bootstrap._clu
    sceneManager: {
        method_3064: () => void;
        method_3065: (arg0: CoordGrid, arg1: EffectState) => void;
        method_434: () => void;
        method_1811: () =>
            | { method_1681: () => unknown; method_1679: () => unknown }
            | {
                  method_1679: () => { method_1707: unknown };
                  method_1681: () => { method_1682: unknown };
                  method_1812: () => { intersectLine: unknown };
              }
            | { method_1681: () => { method_1682: unknown } }
            | { method_3066: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
        mainDraw: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                ready: () => boolean;
                method_3032: (arg0: unknown) => void;
                method_1278: (arg0: Float32Array) => void;
                method_2732: (arg0: Float32Array) => void;
                method_1277: (arg0: Float32Array) => void;
                method_3001: () => number;
            },
            arg3: CoordFine,
            arg4: number,
            arg5: unknown,
            arg6: unknown
        ) => number;
        load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
        method_140: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
    };
    // 831 obf: bootstrap._crv
    field_2377: { method_2672: (arg0: null) => void; method_2674: () => void; method_434: () => void; mainDraw: () => void };
    // 831 obf: bootstrap._crw
    field_2411: { method_2672: (arg0: null) => void; method_2674: () => void; method_434: () => void };
    // 831 obf: bootstrap._cnv
    field_2178: typeof PlayerList;
    // 831 obf: bootstrap._om
    field_2177: typeof NPCList;
    // 831 obf: bootstrap._coc
    field_2412: typeof ProjectileList;
    // 831 obf: bootstrap._cop
    field_3534: typeof HintArrowList;
    // 831 obf: bootstrap._cpq
    interfaceManager: { method_3067: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
    // 831 obf: bootstrap._cnt
    field_2485: typeof TransmissionManager;
    // 831 obf: bootstrap._coe
    field_2328: typeof SpotAnimationList;
    // 831 obf: bootstrap._coi
    field_3535: typeof HintTrailList;
    // 831 obf: bootstrap._cms
    field_3318: {
        method_3069: () => ServerConnection;
    };
};
// 831 obf: bootstrap.yv.K
let field_6159: ReturnType<typeof field_6158.method_2743>;
// 831 obf: bootstrap.yv.C
const field_6160 = quat4.create();
// 831 obf: bootstrap.yv.J
const field_6161 = new Float32Array(3);
// 831 obf: bootstrap.yv.s
const field_6162 = new Float32Array(3);
// 831 obf: bootstrap.yv.d
const field_6163 = new Float32Array(3);
// 831 obf: bootstrap.yv.c
const field_6164 = new CoordGrid();
// 831 obf: bootstrap.yv.L
const field_6165 = new Float32Array([0, 0, -1]);
// 831 obf: bootstrap.yv.e
const field_6166 = new Float32Array([0, 1, 0]);
// 831 obf: bootstrap.yv.V
const field_6167 = new Float32Array([0, -1, 0]);
// 831 obf: bootstrap.yv.T
const field_6168 = new Float32Array(3);
// 831 obf: bootstrap.yv.H
const field_6169 = 2 * field_6157 + 1;
// 831 obf: bootstrap.yv.F
const field_6170 = new Int32Array(field_6169 * field_6169);
// 831 obf: bootstrap.yv.v
const field_6171 = new Int32Array(field_6169 * field_6169);
// 831 obf: bootstrap.yv.o
const field_6172 = new Int32Array(1e3);
// 831 obf: bootstrap.yv.j
let field_6173 = 0;
// 831 obf: bootstrap.yv.X
let field_6174: EffectState;

// 831 obf: bootstrap.yv.N
let field_6175 = false;

// 831 obf: bootstrap.yv.G
const field_6176 = new ViewCamera();

// 831 obf: bootstrap.yv.S
let field_6177 = false;

// 831 obf: bootstrap.yv.A
let field_6178 = new Camera_();

// 831 obf: bootstrap.yv.g
let field_6179 = new Camera_({
    // 831 obf: bootstrap.yv._lsx
    field_3533: true
});

// 831 obf: bootstrap.yv.O
// 831 obf: bootstrap.yv
export class MainLogicManager {
    private constructor() {}

    // 831 obf: bootstrap.yv._lsp
    static method_2744(): EffectState {
        return field_6174;
    }

    // 831 obf: bootstrap.yv._lsq
    static method_3070(): boolean {
        return field_6175;
    }

    // 831 obf: bootstrap.yv._lsr
    static method_3071(): void {
        field_6175 = !field_6175;
        if (field_6175) {
            const var1 = vec3.create();
            (method_4821() as { method_1278: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1278(var1);
            field_6176.setPosition(var1);
            field_6176.method_1413((method_4821() as { getNear: () => unknown }).getNear());
            field_6176.method_1414((method_4821() as { getDistanceForLOD: () => number }).getDistanceForLOD() * 4);
        }
    }

    // 831 obf: bootstrap.yv._lss
    static method_3072() {
        return field_6176;
    }

    // 831 obf: bootstrap.yv._lsu
    static method_2739(): boolean {
        return field_6177;
    }

    // 831 obf: bootstrap.yv._lsv
    static method_2731() {
        return field_6178;
    }

    // 831 obf: bootstrap.yv._lsz
    static method_2734() {
        return field_6179;
    }

    // 831 obf: bootstrap.yv._lta
    static method_2740() {
        if (field_6177) {
            return field_6178;
        }
        return field_6179;
    }

    // 831 obf: bootstrap.yv._ltb
    static method_2733(arg0: boolean): undefined {
        if (arg0 === field_6177) {
            return;
        }
        if (!arg0) {
            method_4822(false);
        }
        field_6177 = arg0;
        if (field_6177) {
            field_6179.method_3028();
        } else {
            field_6178.method_3028();
        }
    }

    // 831 obf: bootstrap.yv._ecv
    static method_1424(arg0: boolean): void {
        field_6181 = arg0;
    }

    // 831 obf: bootstrap.yv._ltd
    static method_3073(): typeof SplineManager {
        return field_6183;
    }

    // 831 obf: bootstrap.yv._lte
    static method_1813(arg0: boolean): void {
        const var1 = (field_6158.method_1810() as { method_1690: () => unknown }).method_1690();
        if (var1 !== undefined) {
            (field_6179 as typeof field_6179 & { method_3059: (arg0: unknown, arg1: boolean) => void }).method_3059(var1, false);
            field_6179.method_3013();
        } else {
            field_6179 = new Camera_({ field_3533: true });
        }
        field_6177 = arg0;
        if (field_6177) {
            field_6178.method_3004(true);
        }
    }

    // 831 obf: bootstrap.yv._ltf
    static method_2741(): undefined {
        if (field_6177) {
            return;
        }
        if (!field_6179.ready() || !field_6178.ready()) {
            return;
        }
        field_6179.method_1278(field_6161);
        field_6179.method_2732(field_6162);

        field_6178.method_3062(field_6161, field_6162, field_6158.field_2119.method_1607());
        field_6177 = true;
        field_6178.method_3004(true);
    }

    // 831 obf: bootstrap.yv._ltg
    static method_2671(): unknown {
        return field_6184;
    }

    // 831 obf: bootstrap.yv._lth
    static method_1897(): { x: number; field_1989: number } {
        return field_6185;
    }

    // 831 obf: bootstrap.yv._lti
    static method_2676(): number {
        return field_6186;
    }

    // 831 obf: bootstrap.yv._ltj
    static method_1878(): number {
        return field_6188;
    }

    // 831 obf: bootstrap.yv._ltl
    static method_3074(arg0: number): void {
        field_6188 = arg0;
    }

    // 831 obf: bootstrap.yv._ltn
    static method_3075(arg0: unknown): void {
        field_6190 = arg0;
    }

    // 831 obf: bootstrap.yv._lto
    static method_3076(): boolean {
        return field_6190 !== undefined;
    }

    // 831 obf: bootstrap.yv._ltq
    static method_3077(): number {
        return Math.floor(field_6191);
    }

    // 831 obf: bootstrap.yv._bg
    // 831 obf: bootstrap.yv.W
    static method_21(arg0: {
        // 831 obf: bootstrap._clb
        method_1810: () => unknown;
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._bh
        field_936: { getCanvasWidth: () => number; getCanvasHeight: () => number };
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 831 obf: bootstrap._clk
        method_2743: () => ClientOptions;
        // 831 obf: bootstrap._clu
        sceneManager: {
            method_3064: () => void;
            method_3065: (arg0: CoordGrid, arg1: EffectState) => void;
            method_434: () => void;
            method_1811: () =>
                | World
                | {
                      method_1679: () => { method_1707: unknown };
                      method_1681: () => { method_1682: unknown };
                      method_1812: () => { intersectLine: unknown };
                  }
                | { method_1681: () => { method_1682: unknown } }
                | { method_3066: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
            mainDraw: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    ready: () => boolean;
                    method_3032: (arg0: unknown) => void;
                    method_1278: (arg0: Float32Array) => void;
                    method_2732: (arg0: Float32Array) => void;
                    method_1277: (arg0: Float32Array) => void;
                    method_3001: () => number;
                },
                arg3: CoordFine,
                arg4: number,
                arg5: unknown,
                arg6: unknown
            ) => number;
            load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
            method_140: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
        };
        // 831 obf: bootstrap._crv
        field_2377: { method_2672: (arg0: null) => void; method_2674: () => void; method_434: () => void; mainDraw: () => void };
        // 831 obf: bootstrap._crw
        field_2411: { method_2672: (arg0: null) => void; method_2674: () => void; method_434: () => void };
        // 831 obf: bootstrap._cnv
        field_2178: typeof PlayerList;
        // 831 obf: bootstrap._om
        field_2177: typeof NPCList;
        // 831 obf: bootstrap._coc
        field_2412: typeof ProjectileList;
        // 831 obf: bootstrap._cop
        field_3534: typeof HintArrowList;
        // 831 obf: bootstrap._cpq
        interfaceManager: { method_3067: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        // 831 obf: bootstrap._cnt
        field_2485: typeof TransmissionManager;
        // 831 obf: bootstrap._coe
        field_2328: typeof SpotAnimationList;
        // 831 obf: bootstrap._coi
        field_3535: typeof HintTrailList;
        // 831 obf: bootstrap._cms
        field_3318: {
            method_3069: () => ServerConnection;
        };
    }): void {
        field_6158 = arg0;
        {
            field_6174 = (
                EffectState as ((arg0: {
                    field_936: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };
                    js5ResourceProvider: unknown;
                }) => EffectState) &
                    typeof EffectState
            )({
                field_936: field_6158.field_936,
                js5ResourceProvider: field_6158.js5ResourceProvider
            });
            field_6174.method_595();
            field_6174.method_600(EffectId.field_646);
            field_6174.method_600(EffectId.field_647);
            field_6174.method_600(EffectId.field_651);
            field_6174.method_600(EffectId.field_650);
            field_6174.method_600(EffectId.field_649);
            field_6159 = field_6158.method_2743();
            field_6159.method_1429(field_6158.field_936, field_6174);
        }
    }

    // 831 obf: bootstrap.yv._cbr
    static method_1898(arg0: number, arg1: number): void {
        field_6185 = {
            x: 0,
            field_1989: 0
        };
        if (arg1 === ClientState.field_557 && arg0 !== ClientState.field_558) {
            field_6179 = new Camera_({ field_3533: true });
            field_6178 = new Camera_();
        }
        if (arg0 === ClientState.field_557) {
            field_6158.sceneManager.method_3064();
            field_6191 = 0;
        }
    }

    // 831 obf: bootstrap.yv._ltr
    static method_3078(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap._bob
            field_1989: number;
        }
    ): void {
        field_6184 = arg0;
        field_6185 = arg1;
        field_6187 = true;
        (field_6158.field_2377.method_2672 as ((arg0: typeof field_6184) => void) & typeof field_6158.field_2377.method_2672)(field_6184);
        (field_6158.field_2411.method_2672 as ((arg0: typeof field_6184) => void) & typeof field_6158.field_2411.method_2672)(field_6184);
        field_6158.field_2377.method_2674();
        field_6158.field_2411.method_2674();
    }

    // 831 obf: bootstrap.yv._lts
    static method_2745(): void {
        const var1 = new CoordGrid(0, field_6185.x + field_6186 / 2, field_6185.field_1989 + field_6186 / 2);
        field_6158.sceneManager.method_3065(var1, field_6174);
        field_6191 = 0;
    }

    // 831 obf: bootstrap.yv._ltt
    static method_3079(arg0: CoordFine): CoordFine | null {
        const var1 = (field_6158.method_1810() as { method_1690: () => unknown }).method_1690();
        if (var1 !== undefined) {
            arg0.level = (var1 as typeof var1 & { method_1637: () => number }).method_1637();
        } else {
            arg0.level = 0;
        }
        if (!(method_4821() as { ready: () => unknown }).ready()) {
            return null;
        }
        (method_4821() as { method_3032: (arg0: unknown) => void }).method_3032(arg0.field_1920);
        return arg0;
    }

    // 831 obf: bootstrap.yv._fej
    static method_2996(arg0?: unknown): number {
        return (method_4821() as { method_2996: (arg0: unknown) => number }).method_2996(arg0);
    }

    // 831 obf: bootstrap.yv._ltu
    static method_3080(): number | null {
        const var1 = method_4825();
        if (var1 === null) {
            return null;
        }
        quat4.method_605(field_6166, var1, field_6160);
        quat4.method_368(field_6160, field_6165, field_6161);
        (method_4821() as { method_2991: (arg0: Float32Array<ArrayBuffer>) => void }).method_2991(field_6160);
        quat4.method_368(field_6160, field_6161);
        quat4.method_605(field_6166, -var1, field_6160);
        quat4.method_368(field_6160, field_6161);
        if (field_6161[2] >= 0) {
            field_6161[2] = -field_6161[2];
            field_6161[1] = -field_6161[1];
        }
        return AngleUtils_.method_1628(field_6161[1], field_6161[2]);
    }

    // 831 obf: bootstrap.yv._sg
    static method_434(arg0: unknown): void {
        field_6158.sceneManager.method_434();
        field_6158.field_2178.method_434();
        field_6158.field_2177.method_434();
        field_6158.field_2412.method_434();
        field_6158.field_2377.method_434();
        field_6158.field_2411.method_434();
        field_6158.field_3534.method_434();
        if (field_6158.method_1810() !== undefined) {
            const var1 = (field_6158.method_1810() as { method_1690: () => unknown }).method_1690();
            if (!field_6179.ready() && var1 !== undefined) {
                (field_6179 as typeof field_6179 & { method_3059: (arg0: unknown) => void }).method_3059(var1);
            }
        }
        let var2 = undefined;
        let var3 = undefined;
        const var4 = field_6158.sceneManager.method_1811();
        if (var4 !== null) {
            var2 = (var4 as typeof var4 & { method_1681: () => unknown }).method_1681();
            var3 = (var4 as typeof var4 & { method_1679: () => unknown }).method_1679();
        }
        const var5 = method_4821();
        const var6 = field_6158.interfaceManager.method_3067();
        let var7: unknown;
        let var8: unknown;
        if (var6 !== undefined) {
            var7 = var6.getCurrentWidth();
            var8 = var6.getCurrentHeight();
        } else {
            var7 = field_6158.field_936.getCanvasWidth();
            var8 = field_6158.field_936.getCanvasHeight();
        }
        (var5 as { method_1367: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_1367(
            arg0,
            var2,
            var3,
            var8,
            var7
        );
        if ((var5 as { method_3011: () => unknown }).method_3011()) {
            field_6158.field_2485.method_3068();
        }
    }

    // 831 obf: bootstrap.yv._iv
    static mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        field_6190 = undefined;
        field_6158.field_2178.mainDraw();
        field_6158.field_2177.mainDraw();
        field_6158.field_2377.mainDraw();
        field_6158.field_2412.mainDraw();
        field_6158.field_2328.mainDraw();
        method_4823();
        field_6158.field_3534.mainDraw();
        field_6158.field_3535.mainDraw();
        let var1 = method_4821();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return;
        }
        (var1 as { method_3032: (arg0: Float32Array<ArrayBufferLike>) => void }).method_3032(field_6189.field_1920);
        if (field_6175) {
            var1 = field_6176;
        }
        let var2 = MapConstants.field_649;
        const var3 = (field_6158.method_1810() as { method_1690: () => unknown }).method_1690();
        const var4 = field_6159.method_1425();
        if (var3 !== undefined) {
            const var5 = (var3 as typeof var3 & { method_1665: () => unknown }).method_1665();
            const var6 = (var3 as typeof var3 & { method_1637: () => unknown }).method_1637();
            field_6189.level = var6 as number;
            if ((var5 as number) < MapConstants.field_649 - 1) {
                const var7 = field_6158.sceneManager.method_1811();
                if (var4 === RemoveRoofsOption.field_1836 || field_6181) {
                    var2 = var5 as number;
                } else if (var4 === RemoveRoofsOption.field_1837 && var7 !== null) {
                    const var8 = (var7 as typeof var7 & { method_1679: () => unknown }).method_1679();
                    if (!field_6175) {
                        (var1 as { method_1278: (arg0: Float32Array<ArrayBuffer>) => void }).method_1278(field_6161);
                        (var1 as typeof var1 & { method_2732: (arg0: Float32Array<ArrayBuffer>) => void }).method_2732(field_6162);
                        const var9 = field_6161[0] >> MapConstants.field_914;
                        const var10 = field_6161[2] >> MapConstants.field_914;
                        const var11 = field_6162[0] >> MapConstants.field_914;
                        const var12 = field_6162[2] >> MapConstants.field_914;
                        let var13: unknown = (var8 as { method_1707: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_1707(
                            var6,
                            var11,
                            var12
                        );
                        if (((var13 as number) & LinkMapConstants.field_1608) !== 0) {
                            var2 = var5 as number;
                        } else {
                            var13 = (var8 as { method_1707: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_1707(
                                var6,
                                var9,
                                var10
                            );
                            if (((var13 as number) & LinkMapConstants.field_1606) !== 0) {
                                if (((var7 as typeof var7 & { method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }; }).method_1681() as { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }).method_1682(3, field_6161[0], field_6161[2], false) > field_6161[1]) {
                                    var2 = var5 as number;
                                }
                            } else if (((var13 as number) & LinkMapConstants.field_1608) !== 0) {
                                (var1 as typeof var1 & { method_1277: (arg0: Float32Array<ArrayBuffer>) => void }).method_1277(field_6163);
                                const var14 = Math.acos(
                                    (
                                        vec3.method_189 as ((arg0: typeof field_6163, arg1: typeof field_6167) => number) &
                                            typeof vec3.method_189
                                    )(field_6163, field_6167)
                                );
                                if (var14 > field_6182) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                        if (var2 > (var5 as number) && ((var1 as typeof var1 & { method_3001: () => number }).method_3001() === CameraState.field_3521 || (var1 as typeof var1 & { method_3001: () => number }).method_3001() === CameraState.field_3516)) {
                            (var1 as typeof var1 & { method_1277: (arg0: Float32Array<ArrayBuffer>) => void }).method_1277(field_6163);
                            const var15 = Math.acos(
                                (
                                    vec3.method_189 as ((arg0: typeof field_6163, arg1: typeof field_6167) => number) &
                                        typeof vec3.method_189
                                )(field_6163, field_6167)
                            );
                            if (var15 > field_6182) {
                                const var16 = { field_3536: var5 };
                                if (((var7 as typeof var7 & { method_1812: () => { intersectLine: (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown; }; }).method_1812().intersectLine as (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown)(field_6161, field_6162, -1, -1, var16)) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                    } else {
                        (var1 as { method_1278: (arg0: Float32Array<ArrayBuffer>) => void }).method_1278(field_6161);
                        const var17 = Math.floor(field_6161[0] / MapConstants.field_912);
                        const var18 = Math.floor(field_6161[2] / MapConstants.field_912);
                        const var19: unknown = (
                            var8 as { method_1707: (arg0: unknown, arg1: number, arg2: number) => unknown }
                        ).method_1707(var6, var17, var18);
                        if (((var19 as number) & LinkMapConstants.field_1608) !== 0) {
                            var2 = var5 as number;
                        }
                    }
                }
            }
        }
        field_6191 = (
            field_6158.sceneManager.mainDraw as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof var1,
                arg3_2: typeof field_6189,
                arg4: number,
                arg5: typeof arg2,
                arg6: typeof arg3
            ) => number) &
                typeof field_6158.sceneManager.mainDraw
        )(arg0, arg1, var1, field_6189, var2, arg2, arg3);
        if (field_6187 && field_6191 === 100) {
            const var20 = field_6158.field_3318.method_3069();
            if (var20.method_2376()) {
                const var21 = var20.method_2384(ClientProt.field_3274);
                var20.method_2385(var21);
            }
            field_6187 = false;
        }
    }

    // 831 obf: bootstrap.yv.load
    static load(arg0: unknown, arg1: unknown): void {
        const var1 = (field_6158.method_1810() as { method_1690: () => unknown }).method_1690();
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_1782: (arg0: CoordGrid, arg1: boolean) => void }).method_1782(field_6164, false);
            field_6191 = field_6158.sceneManager.load(arg0, arg1, field_6164, field_6174);
        }
    }

    // 831 obf: bootstrap.yv._iuf
    static method_140(arg0: unknown, arg1: unknown): void {
        if (field_6190 !== undefined) {
            field_6191 = (
                field_6158.sceneManager.method_140 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2: typeof field_6190,
                    arg3: typeof field_6174
                ) => number) &
                    typeof field_6158.sceneManager.method_140
            )(arg0, arg1, field_6190, field_6174);
            if (field_6191 >= 100) {
                field_6190 = undefined;
            }
        }
    }

    // 831 obf: bootstrap.yv._ltx
    static method_2738(arg0: unknown, arg1: unknown): number {
        const var1 = field_6158.method_1810();
        let var2 = 0;
        if (var1 !== undefined) {
            const var3 = (var1 as typeof var1 & { method_1690: () => unknown }).method_1690();
            if (var3 !== undefined) {
                var2 = (var3 as typeof var3 & { method_1665: () => number }).method_1665();
            }
        }
        const var4 = field_6158.sceneManager.method_1811();
        if (var4 !== null) {
            return (
                (
                    var4 as typeof var4 & {
                        method_1681: () => { method_1682: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    }
                ).method_1681() as { method_1682: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number }
            ).method_1682(var2, arg0, arg1, true);
        } else {
            return 0;
        }
    }

    // 831 obf: bootstrap.yv._ltz
    static method_2125(arg0: unknown, arg1: unknown): boolean {
        const var1 = method_4821();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return false;
        }
        const var2 = field_6158.sceneManager.method_1811();
        if (var2 === null) {
            return false;
        }
        (
            var2 as typeof var2 & { method_3066: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
        ).method_3066(
            field_6189,
            arg0,
            arg1,
            (var1 as { getNear: () => unknown }).getNear(),
            (var1 as { getDistanceForLOD: () => number }).getDistanceForLOD()
        );
        return true;
    }
}

// 831 obf: bootstrap.yv.D
method_4821 = MainLogicManager.method_2740;

// 831 obf: bootstrap.yv.x
let field_6181 = false;

// 831 obf: bootstrap.yv.y
const field_6182 = Math.PI / 8;
// 831 obf: bootstrap.yv.z
const field_6183 = SplineManager;

// 831 obf: bootstrap.yv.B
method_4822 = MainLogicManager.method_1813;

// 831 obf: bootstrap.yv.R
let field_6184: unknown = null;

// 831 obf: bootstrap.yv.I
let field_6185 = {
    // 831 obf: bootstrap.yv.x
    x: 0,
    // 831 obf: bootstrap.yv._bob
    field_1989: 0
};

// 831 obf: bootstrap.yv.Q
const field_6186 = 168;

// 831 obf: bootstrap.yv.a
let field_6187 = false;
// 831 obf: bootstrap.yv.u
let field_6188: number = class_8.field_2251;

// 831 obf: bootstrap.yv.n
const field_6189 = CoordFine();
// 831 obf: bootstrap.yv.i
let field_6190: unknown = undefined;

// 831 obf: bootstrap.yv.k
let field_6191 = 0;

// 831 obf: bootstrap.yv.b
const method_4825 = MainLogicManager.method_2996;

// 831 obf: bootstrap.yv.r
method_4823 = () => {
    let var1 = undefined;
    const var2 = field_6158.method_1810();
    if (var2 !== undefined) {
        const var3: {
            // 831 obf: bootstrap.getWorldPosition
            getWorldPosition: () => unknown;

            // 831 obf: bootstrap._fxc
            method_1637: () => number;

            // 831 obf: bootstrap._wkg
            method_1764: () => unknown;
            // 831 obf: bootstrap._wja
            field_2253: unknown;

            // 831 obf: bootstrap._ulx
            method_1750: () => number;

            // 831 obf: bootstrap._wkh
            method_1765: (arg0: unknown) => void;

            // 831 obf: bootstrap._wkl
            method_1768: (arg0: boolean) => void;
        } = (
            var2 as typeof var2 & {
                method_1690: () => {
                    // 831 obf: bootstrap.getWorldPosition
                    getWorldPosition: () => unknown;

                    // 831 obf: bootstrap._fxc
                    method_1637: () => number;

                    // 831 obf: bootstrap._wkg
                    method_1764: () => unknown;
                    // 831 obf: bootstrap._wja
                    field_2253: unknown;

                    // 831 obf: bootstrap._ulx
                    method_1750: () => number;

                    // 831 obf: bootstrap._wkh
                    method_1765: (arg0: unknown) => void;

                    // 831 obf: bootstrap._wkl
                    method_1768: (arg0: boolean) => void;
                };
            }
        ).method_1690();
        if (var3 !== undefined) {
            var1 = var3.getWorldPosition();
        }
    }
    if (var1 === undefined) {
        return;
    }
    for (let var4 = 0; var4 <= 3; var4++) {
        for (let var5 = 0; var5 < field_6173; var5++) {
            field_6170[field_6172[var5]] = 0;
        }
        field_6173 = 0;
        for (
            let var6 = field_6158.field_2178.getFirst() as {
                // 831 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 831 obf: bootstrap._fxc
                method_1637: () => number;

                // 831 obf: bootstrap._wkg
                method_1764: () => unknown;
                // 831 obf: bootstrap._wja
                field_2253: unknown;

                // 831 obf: bootstrap._ulx
                method_1750: () => number;

                // 831 obf: bootstrap._wkh
                method_1765: (arg0: unknown) => void;

                // 831 obf: bootstrap._wkl
                method_1768: (arg0: boolean) => void;
            };
            var6 !== undefined;
            var6 = field_6158.field_2178.getNext() as {
                // 831 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 831 obf: bootstrap._fxc
                method_1637: () => number;

                // 831 obf: bootstrap._wkg
                method_1764: () => unknown;
                // 831 obf: bootstrap._wja
                field_2253: unknown;

                // 831 obf: bootstrap._ulx
                method_1750: () => number;

                // 831 obf: bootstrap._wkh
                method_1765: (arg0: unknown) => void;

                // 831 obf: bootstrap._wkl
                method_1768: (arg0: boolean) => void;
            }
        ) {
            method_4827(var6, var4, var1);
        }
        for (
            let var7 = field_6158.field_2177.getFirst() as {
                // 831 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 831 obf: bootstrap._fxc
                method_1637: () => number;

                // 831 obf: bootstrap._wkg
                method_1764: () => unknown;
                // 831 obf: bootstrap._wja
                field_2253: unknown;

                // 831 obf: bootstrap._ulx
                method_1750: () => number;

                // 831 obf: bootstrap._wkh
                method_1765: (arg0: unknown) => void;

                // 831 obf: bootstrap._wkl
                method_1768: (arg0: boolean) => void;
            };
            var7 !== undefined;
            var7 = field_6158.field_2177.getNext() as {
                // 831 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 831 obf: bootstrap._fxc
                method_1637: () => number;

                // 831 obf: bootstrap._wkg
                method_1764: () => unknown;
                // 831 obf: bootstrap._wja
                field_2253: unknown;

                // 831 obf: bootstrap._ulx
                method_1750: () => number;

                // 831 obf: bootstrap._wkh
                method_1765: (arg0: unknown) => void;

                // 831 obf: bootstrap._wkl
                method_1768: (arg0: boolean) => void;
            }
        ) {
            method_4827(var7, var4, var1);
        }
        for (
            let var8 = field_6158.field_2178.getFirst() as {
                // 831 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 831 obf: bootstrap._fxc
                method_1637: () => number;

                // 831 obf: bootstrap._wkg
                method_1764: () => unknown;
                // 831 obf: bootstrap._wja
                field_2253: unknown;

                // 831 obf: bootstrap._ulx
                method_1750: () => number;

                // 831 obf: bootstrap._wkh
                method_1765: (arg0: unknown) => void;

                // 831 obf: bootstrap._wkl
                method_1768: (arg0: boolean) => void;
            };
            var8 !== undefined;
            var8 = field_6158.field_2178.getNext() as {
                // 831 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 831 obf: bootstrap._fxc
                method_1637: () => number;

                // 831 obf: bootstrap._wkg
                method_1764: () => unknown;
                // 831 obf: bootstrap._wja
                field_2253: unknown;

                // 831 obf: bootstrap._ulx
                method_1750: () => number;

                // 831 obf: bootstrap._wkh
                method_1765: (arg0: unknown) => void;

                // 831 obf: bootstrap._wkl
                method_1768: (arg0: boolean) => void;
            }
        ) {
            method_4828(var8, var4, var1);
        }
        for (
            let var9 = field_6158.field_2177.getFirst() as {
                // 831 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 831 obf: bootstrap._fxc
                method_1637: () => number;

                // 831 obf: bootstrap._wkg
                method_1764: () => unknown;
                // 831 obf: bootstrap._wja
                field_2253: unknown;

                // 831 obf: bootstrap._ulx
                method_1750: () => number;

                // 831 obf: bootstrap._wkh
                method_1765: (arg0: unknown) => void;

                // 831 obf: bootstrap._wkl
                method_1768: (arg0: boolean) => void;
            };
            var9 !== undefined;
            var9 = field_6158.field_2177.getNext() as {
                // 831 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 831 obf: bootstrap._fxc
                method_1637: () => number;

                // 831 obf: bootstrap._wkg
                method_1764: () => unknown;
                // 831 obf: bootstrap._wja
                field_2253: unknown;

                // 831 obf: bootstrap._ulx
                method_1750: () => number;

                // 831 obf: bootstrap._wkh
                method_1765: (arg0: unknown) => void;

                // 831 obf: bootstrap._wkl
                method_1768: (arg0: boolean) => void;
            }
        ) {
            method_4828(var9, var4, var1);
        }
    }
};

// 831 obf: bootstrap.yv.M
const method_4826 = (arg0: number, arg1: number[]): boolean => {
    if ((arg0 & 1) === 0) {
        if ((arg1[0] & MapConstants.field_926) !== 0 || (arg1[2] & MapConstants.field_926) !== 0) {
            return true;
        }
    } else if ((arg1[0] & MapConstants.field_926) !== MapConstants.field_927 || (arg1[2] & MapConstants.field_926) !== MapConstants.field_927) {
        return true;
    }

    return false;
};

// 831 obf: bootstrap.yv.h
const method_4827 = (
    arg0: {
        // 831 obf: bootstrap._fxc
        method_1637: () => number;

        // 831 obf: bootstrap._wkg
        method_1764: () => unknown;
        // 831 obf: bootstrap._wja
        field_2253: unknown;

        // 831 obf: bootstrap._ulx
        method_1750: () => number;

        // 831 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;

        // 831 obf: bootstrap._wkh
        method_1765: (arg0: unknown) => void;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1637() !== arg1) {
        return;
    }
    if (arg0.method_1764() === arg0.field_2253) {
        return;
    }
    const var1 = arg0.method_1750();
    const var2 = arg0.getWorldPosition();
    if (method_4826(var1, var2 as number[])) {
        return;
    }
    (vec3.method_184 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6168) => number[]) & typeof vec3.method_184)(
        var2 as number[],
        arg2,
        field_6168
    );
    field_6168[0] -= MapConstants.field_927;
    field_6168[2] -= MapConstants.field_927;
    if (var1 === 1) {
        const var3 = (field_6168[0] >> MapConstants.field_914) + field_6157;
        const var4 = (field_6168[2] >> MapConstants.field_914) + field_6157;
        if (var3 < 0 || var3 > field_6169 || var4 < 0 || var4 > field_6169) {
            arg0.method_1765(arg0.field_2253);
            return;
        }
        const var5 = var3 + var4 * field_6169;
        if ((arg0.method_1764() as number) > field_6170[var5]) {
            field_6170[var5] = arg0.method_1764() as number;
            field_6171[var5] = 1;
            field_6172[field_6173++] = var5;
        } else if (arg0.method_1764() === field_6170[var5]) {
            field_6171[var5]++;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_927 + 60;
        const var7 = ((field_6168[0] - var6) >> MapConstants.field_914) + field_6157;
        const var8 = ((field_6168[2] - var6) >> MapConstants.field_914) + field_6157;
        const var9 = ((field_6168[0] + var6) >> MapConstants.field_914) + field_6157;
        const var10 = ((field_6168[2] + var6) >> MapConstants.field_914) + field_6157;
        if (var7 < 0 || var9 > field_6169 || var8 < 0 || var10 > field_6169) {
            arg0.method_1765(arg0.field_2253);
            return;
        }
        for (let var11 = var7; var11 <= var9; var11++) {
            for (let var12 = var8; var12 <= var10; var12++) {
                const var13 = var11 + var12 * field_6169;
                if ((arg0.method_1764() as number) > field_6170[var13]) {
                    field_6170[var13] = arg0.method_1764() as number;
                    field_6171[var13] = 1;
                    field_6172[field_6173++] = var13;
                } else if (arg0.method_1764() === field_6170[var13]) {
                    field_6171[var13]++;
                }
            }
        }
    }
};

// 831 obf: bootstrap.yv.P
const method_4828 = (
    arg0: {
        // 831 obf: bootstrap._fxc
        method_1637: () => number;

        // 831 obf: bootstrap._wkg
        method_1764: () => unknown;
        // 831 obf: bootstrap._wja
        field_2253: unknown;

        // 831 obf: bootstrap._wkl
        method_1768: (arg0: boolean) => void;

        // 831 obf: bootstrap._ulx
        method_1750: () => number;

        // 831 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1637() !== arg1) {
        return;
    }
    if (arg0.method_1764() === arg0.field_2253) {
        arg0.method_1768(false);
        return;
    }
    const var1 = arg0.method_1750();
    const var2 = arg0.getWorldPosition();
    if (method_4826(var1, var2 as number[])) {
        return;
    }
    (vec3.method_184 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6168) => number[]) & typeof vec3.method_184)(
        var2 as number[],
        arg2,
        field_6168
    );
    field_6168[0] -= MapConstants.field_927;
    field_6168[2] -= MapConstants.field_927;
    if (var1 === 1) {
        const var3 = (field_6168[0] >> MapConstants.field_914) + field_6157;
        const var4 = (field_6168[2] >> MapConstants.field_914) + field_6157;
        const var5 = var3 + var4 * field_6169;
        if (arg0.method_1764() != field_6170[var5]) {
            arg0.method_1768(true);
            return;
        }
        if (field_6171[var5] > 1) {
            field_6171[var5]--;
            arg0.method_1768(true);
            return;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_927 + (MapConstants.field_927 - 4);
        const var7 = ((field_6168[0] - var6) >> MapConstants.field_914) + field_6157;
        const var8 = ((field_6168[2] - var6) >> MapConstants.field_914) + field_6157;
        const var9 = ((field_6168[0] + var6) >> MapConstants.field_914) + field_6157;
        const var10 = ((field_6168[2] + var6) >> MapConstants.field_914) + field_6157;
        if (!method_4829(arg0.method_1764() as number, var7, var8, var9, var10)) {
            for (let var11 = var7; var11 <= var9; var11++) {
                for (let var12 = var8; var12 <= var10; var12++) {
                    const var13 = var11 + var12 * field_6169;
                    if (arg0.method_1764() === field_6170[var13]) {
                        field_6171[var13]--;
                    }
                }
            }
            arg0.method_1768(true);
            return;
        }
    }
    arg0.method_1768(false);
};

// 831 obf: bootstrap.yv.t
const method_4829 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): boolean => {
    for (let var1 = arg1; var1 <= arg3; var1++) {
        for (let var2 = arg2; var2 <= arg4; var2++) {
            const var3 = var1 + var2 * field_6169;
            if (arg0 === field_6170[var3] && field_6171[var3] <= 1) {
                return true;
            }
        }
    }
    return false;
};
