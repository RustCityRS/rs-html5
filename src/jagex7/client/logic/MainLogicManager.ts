import type { ClientOptions } from '../../game/runetek5/clientoptions/ClientOptions';
import type { World } from '../../game/runetek5/scene/World';
import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { class_71 } from '../../unidentified/class_71';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { class_120 } from '../../unidentified/class_120';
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
import { class_129 } from '../../unidentified/class_129';
import { ClientState } from '../ClientState';

// 822 obf: bootstrap.bac.L
let method_4844: () => unknown;
// 822 obf: bootstrap.bac.J
let method_4845: (arg0: boolean) => void;
// 822 obf: bootstrap.bac.r
let method_4846: () => void;

// Candidate method: _lni = setWorldBuild
// Candidate method: _rt = mainLogic

// 822 obf: bootstrap.bac.D
const field_6139 = 128;
// 822 obf: bootstrap.bac.V
let field_6140: {
    // 822 obf: bootstrap._cke
    method_1809: () => unknown;
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
    // 822 obf: bootstrap._bi
    field_236: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    // 822 obf: bootstrap._bj
    js5ResourceProvider: unknown;

    // 822 obf: bootstrap._ckr
    method_2034: () => {
        method_1035: (
            arg0: { getCanvasWidth: () => number; getCanvasHeight: () => number },
            arg1: { method_533: () => unknown; method_370: (arg0: number) => unknown }
        ) => void;
        method_1031: () => unknown;
    };
    // 822 obf: bootstrap._cla
    sceneManager: {
        method_3281: () => void;
        method_3282: (arg0: CoordGrid, arg1: EffectState) => void;
        method_196: () => void;
        method_1810: () =>
            | { method_1674: () => unknown; method_1672: () => unknown }
            | {
                  method_1672: () => { method_1710: unknown };
                  method_1674: () => { method_1675: unknown };
                  method_1811: () => { method_631: unknown };
              }
            | { method_1674: () => { method_1675: unknown } }
            | { method_3283: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
        mainDraw: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                ready: () => boolean;
                method_2614: (arg0: unknown[]) => void;
                method_698: (arg0: Float32Array) => void;
                method_2613: (arg0: Float32Array) => void;
                method_697: (arg0: Float32Array) => void;
                method_2580: () => number;
            },
            arg3: CoordFine,
            arg4: number,
            arg5: unknown,
            arg6: unknown
        ) => number;
        load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
        method_2182: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
    };
    // 822 obf: bootstrap._cqz
    field_2997: { method_2345: (arg0: null) => void; method_2350: () => void; method_196: () => void; mainDraw: () => void };
    // 822 obf: bootstrap._crb
    field_2998: { method_2345: (arg0: null) => void; method_2350: () => void; method_196: () => void };
    // 822 obf: bootstrap._cnc
    field_1592: typeof PlayerList;
    // 822 obf: bootstrap._oe
    field_1591: typeof NPCList;
    // 822 obf: bootstrap._cnk
    field_2999: typeof ProjectileList;
    // 822 obf: bootstrap._cnv
    field_3259: typeof HintArrowList;
    // 822 obf: bootstrap._coy
    interfaceManager: { method_3284: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
    // 822 obf: bootstrap._cmy
    field_3103: typeof class_120;
    // 822 obf: bootstrap._cno
    field_1823: typeof SpotAnimationList;
    // 822 obf: bootstrap._cns
    field_3393: typeof HintTrailList;
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2173: () => ServerConnection;
    };
};
// 822 obf: bootstrap.bac.M
let field_6141: ReturnType<typeof field_6140.method_2034>;
// 822 obf: bootstrap.bac.C
const field_6142 = quat4.create();
// 822 obf: bootstrap.bac.K
const field_6143 = new Float32Array(3);
// 822 obf: bootstrap.bac.s
const field_6144 = new Float32Array(3);
// 822 obf: bootstrap.bac.g
const field_6145 = new Float32Array(3);
// 822 obf: bootstrap.bac.d
const field_6146 = new CoordGrid();
// 822 obf: bootstrap.bac.b
const field_6147 = new Float32Array([0, 0, -1]);
// 822 obf: bootstrap.bac.h
const field_6148 = new Float32Array([0, 1, 0]);
// 822 obf: bootstrap.bac.W
const field_6149 = new Float32Array([0, -1, 0]);
// 822 obf: bootstrap.bac.U
const field_6150 = new Float32Array(3);
// 822 obf: bootstrap.bac.H
const field_6151 = 2 * field_6139 + 1;
// 822 obf: bootstrap.bac.E
const field_6152 = new Int32Array(field_6151 * field_6151);
// 822 obf: bootstrap.bac.x
const field_6153 = new Int32Array(field_6151 * field_6151);
// 822 obf: bootstrap.bac.q
const field_6154 = new Int32Array(1e3);
// 822 obf: bootstrap.bac.m
let field_6155 = 0;
// 822 obf: bootstrap.bac.c
let field_6156: EffectState;

// 822 obf: bootstrap.bac.S
let field_6157 = false;

// 822 obf: bootstrap.bac.G
const field_6158 = new ViewCamera();

// 822 obf: bootstrap.bac.T
let field_6159 = false;

// 822 obf: bootstrap.bac.B
let field_6160 = new Camera();

// 822 obf: bootstrap.bac.i
let field_6161 = new Camera({
    // 822 obf: bootstrap.bac._lmm
    field_3072: true
});

// 822 obf: bootstrap.bac.P
// 822 obf: bootstrap.bac
export class MainLogicManager {
    private constructor() {}

    // 822 obf: bootstrap.bac._lme
    static method_2354(): EffectState {
        return field_6156;
    }

    // 822 obf: bootstrap.bac._lmf
    static method_3020(): boolean {
        return field_6157;
    }

    // 822 obf: bootstrap.bac._lmg
    static method_2172(): void {
        field_6157 = !field_6157;
        if (field_6157) {
            const var1 = vec3.create();
            (method_4844() as { method_698: (arg0: Float32Array<ArrayBufferLike>) => void }).method_698(var1);
            field_6158.setPosition(var1);
            field_6158.method_700((method_4844() as { getNear: () => unknown }).getNear());
            field_6158.method_701((method_4844() as { getDistanceForLOD: () => number }).getDistanceForLOD() * 4);
        }
    }

    // 822 obf: bootstrap.bac._lmh
    static method_3021() {
        return field_6158;
    }

    // 822 obf: bootstrap.bac._lmj
    static method_3285(): boolean {
        return field_6159;
    }

    // 822 obf: bootstrap.bac._lml
    static method_3286() {
        return field_6160;
    }

    // 822 obf: bootstrap.bac._lmo
    static method_2170() {
        return field_6161;
    }

    // 822 obf: bootstrap.bac._lmq
    static method_3019() {
        if (field_6159) {
            return field_6160;
        }
        return field_6161;
    }

    // 822 obf: bootstrap.bac._lmr
    static method_3287(arg0: boolean): undefined {
        if (arg0 === field_6159) {
            return;
        }
        if (!arg0) {
            method_4845(false);
        }
        field_6159 = arg0;
        if (field_6159) {
            field_6161.method_2609();
        } else {
            field_6160.method_2609();
        }
    }

    // 822 obf: bootstrap.bac._ecr
    static method_1030(arg0: boolean): void {
        field_6163 = arg0;
    }

    // 822 obf: bootstrap.bac._lms
    static method_3288(): typeof SplineManager {
        return field_6165;
    }

    // 822 obf: bootstrap.bac._lmt
    static method_1812(arg0: boolean): void {
        const var1 = (field_6140.method_1809() as { method_1608: () => unknown }).method_1608();
        if (var1 !== undefined) {
            (field_6161 as typeof field_6161 & { method_2640: (arg0: unknown, arg1: boolean) => void }).method_2640(var1, false);
            field_6161.method_2594();
        } else {
            field_6161 = new Camera({ field_3072: true });
        }
        field_6159 = arg0;
        if (field_6159) {
            field_6160.method_2583(true);
        }
    }

    // 822 obf: bootstrap.bac._lmu
    static method_3289(): undefined {
        if (field_6159) {
            return;
        }
        if (!field_6161.ready() || !field_6160.ready()) {
            return;
        }
        field_6161.method_698(field_6143);
        field_6161.method_2613(field_6144);

        field_6160.method_2644(field_6143, field_6144, field_6140.field_1612.method_1681());
        field_6159 = true;
        field_6160.method_2583(true);
    }

    // 822 obf: bootstrap.bac._lmw
    static method_2155(): unknown {
        return field_6166;
    }

    // 822 obf: bootstrap.bac._lmx
    static method_2352(): { x: number; field_1519: number } {
        return field_6167;
    }

    // 822 obf: bootstrap.bac._lmy
    static method_2353(): number {
        return field_6168;
    }

    // 822 obf: bootstrap.bac._lna
    static method_1863(): number {
        return field_6170;
    }

    // 822 obf: bootstrap.bac._lnc
    static method_3290(arg0: number): void {
        field_6170 = arg0;
    }

    // 822 obf: bootstrap.bac._lnd
    static method_3291(arg0: unknown): void {
        field_6172 = arg0;
    }

    // 822 obf: bootstrap.bac._lnf
    static method_3292(): boolean {
        return field_6172 !== undefined;
    }

    // 822 obf: bootstrap.bac._lnh
    static method_3293(): number {
        return Math.floor(field_6173);
    }

    // 822 obf: bootstrap.bac._bg
    // 822 obf: bootstrap.bac.X
    static method_1(arg0: {
        // 822 obf: bootstrap._cke
        method_1809: () => unknown;
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._bi
        field_236: { getCanvasWidth: () => number; getCanvasHeight: () => number };
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 822 obf: bootstrap._ckr
        method_2034: () => ClientOptions;
        // 822 obf: bootstrap._cla
        sceneManager: {
            method_3281: () => void;
            method_3282: (arg0: CoordGrid, arg1: EffectState) => void;
            method_196: () => void;
            method_1810: () =>
                | World
                | {
                      method_1672: () => { method_1710: unknown };
                      method_1674: () => { method_1675: unknown };
                      method_1811: () => { method_631: unknown };
                  }
                | { method_1674: () => { method_1675: unknown } }
                | { method_3283: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
            mainDraw: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    ready: () => boolean;
                    method_2614: (arg0: unknown[]) => void;
                    method_698: (arg0: Float32Array) => void;
                    method_2613: (arg0: Float32Array) => void;
                    method_697: (arg0: Float32Array) => void;
                    method_2580: () => number;
                },
                arg3: CoordFine,
                arg4: number,
                arg5: unknown,
                arg6: unknown
            ) => number;
            load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
            method_2182: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
        };
        // 822 obf: bootstrap._cqz
        field_2997: { method_2345: (arg0: null) => void; method_2350: () => void; method_196: () => void; mainDraw: () => void };
        // 822 obf: bootstrap._crb
        field_2998: { method_2345: (arg0: null) => void; method_2350: () => void; method_196: () => void };
        // 822 obf: bootstrap._cnc
        field_1592: typeof PlayerList;
        // 822 obf: bootstrap._oe
        field_1591: typeof NPCList;
        // 822 obf: bootstrap._cnk
        field_2999: typeof ProjectileList;
        // 822 obf: bootstrap._cnv
        field_3259: typeof HintArrowList;
        // 822 obf: bootstrap._coy
        interfaceManager: { method_3284: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        // 822 obf: bootstrap._cmy
        field_3103: typeof class_120;
        // 822 obf: bootstrap._cno
        field_1823: typeof SpotAnimationList;
        // 822 obf: bootstrap._cns
        field_3393: typeof HintTrailList;
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2173: () => ServerConnection;
        };
    }): void {
        field_6140 = arg0;
        {
            field_6156 = (
                EffectState as ((arg0: {
                    field_236: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };
                    js5ResourceProvider: unknown;
                }) => EffectState) &
                    typeof EffectState
            )({
                field_236: field_6140.field_236,
                js5ResourceProvider: field_6140.js5ResourceProvider
            });
            field_6156.method_533();
            field_6156.method_370(EffectId.field_385);
            field_6156.method_370(EffectId.field_224);
            field_6156.method_370(EffectId.field_389);
            field_6156.method_370(EffectId.field_388);
            field_6156.method_370(EffectId.field_387);
            field_6141 = field_6140.method_2034();
            field_6141.method_1035(field_6140.field_236, field_6156);
        }
    }

    // 822 obf: bootstrap.bac._car
    static method_2255(arg0: number, arg1: number): void {
        field_6167 = {
            x: 0,
            field_1519: 0
        };
        if (arg1 === ClientState.field_3250 && arg0 !== ClientState.field_3251) {
            field_6161 = new Camera({ field_3072: true });
            field_6160 = new Camera();
        }
        if (arg0 === ClientState.field_3250) {
            field_6140.sceneManager.method_3281();
            field_6173 = 0;
        }
    }

    // 822 obf: bootstrap.bac._lni
    static method_3294(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap._bnc
            field_1519: number;
        }
    ): void {
        field_6166 = arg0;
        field_6167 = arg1;
        field_6169 = true;
        (field_6140.field_2997.method_2345 as ((arg0: typeof field_6166) => void) & typeof field_6140.field_2997.method_2345)(field_6166);
        (field_6140.field_2998.method_2345 as ((arg0: typeof field_6166) => void) & typeof field_6140.field_2998.method_2345)(field_6166);
        field_6140.field_2997.method_2350();
        field_6140.field_2998.method_2350();
    }

    // 822 obf: bootstrap.bac._lnj
    static method_3295(): void {
        const var1 = new CoordGrid(0, field_6167.x + field_6168 / 2, field_6167.field_1519 + field_6168 / 2);
        field_6140.sceneManager.method_3282(var1, field_6156);
        field_6173 = 0;
    }

    // 822 obf: bootstrap.bac._lnl
    static method_3064(arg0: CoordFine): CoordFine | null {
        const var1 = (field_6140.method_1809() as { method_1608: () => unknown }).method_1608();
        if (var1 !== undefined) {
            arg0.level = (var1 as typeof var1 & { method_1630: () => number }).method_1630();
        } else {
            arg0.level = 0;
        }
        if (!(method_4844() as { ready: () => unknown }).ready()) {
            return null;
        }
        (method_4844() as { method_2614: (arg0: unknown) => void }).method_2614(arg0.field_1460);
        return arg0;
    }

    // 822 obf: bootstrap.bac._fec
    static method_2527(arg0?: unknown): number {
        return (method_4844() as { method_2527: (arg0: unknown) => number }).method_2527(arg0);
    }

    // 822 obf: bootstrap.bac._lnm
    static method_3296(): number | null {
        const var1 = method_4848();
        if (var1 === null) {
            return null;
        }
        quat4.method_546(field_6148, var1, field_6142);
        quat4.method_243(field_6142, field_6147, field_6143);
        (method_4844() as { method_2171: (arg0: Float32Array<ArrayBuffer>) => void }).method_2171(field_6142);
        quat4.method_243(field_6142, field_6143);
        quat4.method_546(field_6148, -var1, field_6142);
        quat4.method_243(field_6142, field_6143);
        if (field_6143[2] >= 0) {
            field_6143[2] = -field_6143[2];
            field_6143[1] = -field_6143[1];
        }
        return AngleUtils_.method_1592(field_6143[1], field_6143[2]);
    }

    // 822 obf: bootstrap.bac._rt
    static method_196(arg0: unknown): void {
        field_6140.sceneManager.method_196();
        field_6140.field_1592.method_196();
        field_6140.field_1591.method_196();
        field_6140.field_2999.method_196();
        field_6140.field_2997.method_196();
        field_6140.field_2998.method_196();
        field_6140.field_3259.method_196();
        if (field_6140.method_1809() !== undefined) {
            const var1 = (field_6140.method_1809() as { method_1608: () => unknown }).method_1608();
            if (!field_6161.ready() && var1 !== undefined) {
                (field_6161 as typeof field_6161 & { method_2640: (arg0: unknown) => void }).method_2640(var1);
            }
        }
        let var2 = undefined;
        let var3 = undefined;
        const var4 = field_6140.sceneManager.method_1810();
        if (var4 !== null) {
            var2 = (var4 as typeof var4 & { method_1674: () => unknown }).method_1674();
            var3 = (var4 as typeof var4 & { method_1672: () => unknown }).method_1672();
        }
        const var5 = method_4844();
        const var6 = field_6140.interfaceManager.method_3284();
        let var7: unknown;
        let var8: unknown;
        if (var6 !== undefined) {
            var7 = var6.getCurrentWidth();
            var8 = var6.getCurrentHeight();
        } else {
            var7 = field_6140.field_236.getCanvasWidth();
            var8 = field_6140.field_236.getCanvasHeight();
        }
        (var5 as { method_1052: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_1052(
            arg0,
            var2,
            var3,
            var8,
            var7
        );
        if ((var5 as { method_2591: () => unknown }).method_2591()) {
            field_6140.field_3103.method_3128();
        }
    }

    // 822 obf: bootstrap.bac._jf
    static mainDraw(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown): undefined {
        field_6172 = undefined;
        field_6140.field_1592.mainDraw();
        field_6140.field_1591.mainDraw();
        field_6140.field_2997.mainDraw();
        field_6140.field_2999.mainDraw();
        field_6140.field_1823.mainDraw();
        method_4846();
        field_6140.field_3259.mainDraw();
        field_6140.field_3393.mainDraw();
        let var1 = method_4844();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return;
        }
        (var1 as { method_2614: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2614(field_6171.field_1460);
        if (field_6171.field_1460[0] === 0 && field_6171.field_1460[2] === 0) {
            return;
        }
        if (field_6157) {
            var1 = field_6158;
        }
        let var2 = MapConstants.field_387;
        const var3 = (field_6140.method_1809() as { method_1608: () => unknown }).method_1608();
        const var4 = field_6141.method_1031();
        if (var3 !== undefined) {
            const var5 = (var3 as typeof var3 & { method_1658: () => unknown }).method_1658();
            const var6 = (var3 as typeof var3 & { method_1630: () => unknown }).method_1630();
            field_6171.level = var6 as number;
            if ((var5 as number) < MapConstants.field_387 - 1) {
                const var7 = field_6140.sceneManager.method_1810();
                if (var4 === RemoveRoofsOption.field_1014 || field_6163) {
                    var2 = var5 as number;
                } else if (var4 === RemoveRoofsOption.field_1015 && var7 !== null) {
                    const var8 = (var7 as typeof var7 & { method_1672: () => unknown }).method_1672();
                    if (!field_6157) {
                        (var1 as { method_698: (arg0: Float32Array<ArrayBuffer>) => void }).method_698(field_6143);
                        (var1 as typeof var1 & { method_2613: (arg0: Float32Array<ArrayBuffer>) => void }).method_2613(field_6144);
                        const var9 = field_6143[0] >> MapConstants.field_1135;
                        const var10 = field_6143[2] >> MapConstants.field_1135;
                        const var11 = field_6144[0] >> MapConstants.field_1135;
                        const var12 = field_6144[2] >> MapConstants.field_1135;
                        let var13: unknown = (var8 as { method_1710: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_1710(
                            var6,
                            var11,
                            var12
                        );
                        if (((var13 as number) & LinkMapConstants.field_1578) !== 0) {
                            var2 = var5 as number;
                        } else {
                            var13 = (var8 as { method_1710: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_1710(
                                var6,
                                var9,
                                var10
                            );
                            if (((var13 as number) & LinkMapConstants.field_1576) !== 0) {
                                if (((var7 as typeof var7 & { method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }; }).method_1674() as { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }).method_1675(3, field_6143[0], field_6143[2], false) > field_6143[1]) {
                                    var2 = var5 as number;
                                }
                            } else if (((var13 as number) & LinkMapConstants.field_1578) !== 0) {
                                (var1 as typeof var1 & { method_697: (arg0: Float32Array<ArrayBuffer>) => void }).method_697(field_6145);
                                const var14 = Math.acos(
                                    (
                                        vec3.method_231 as ((arg0: typeof field_6145, arg1: typeof field_6149) => number) &
                                            typeof vec3.method_231
                                    )(field_6145, field_6149)
                                );
                                if (var14 > field_6164) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                        if (var2 > (var5 as number) && ((var1 as typeof var1 & { method_2580: () => number }).method_2580() === CameraState.field_3040 || (var1 as typeof var1 & { method_2580: () => number }).method_2580() === CameraState.field_3035)) {
                            (var1 as typeof var1 & { method_697: (arg0: Float32Array<ArrayBuffer>) => void }).method_697(field_6145);
                            const var15 = Math.acos(
                                (
                                    vec3.method_231 as ((arg0: typeof field_6145, arg1: typeof field_6149) => number) &
                                        typeof vec3.method_231
                                )(field_6145, field_6149)
                            );
                            if (var15 > field_6164) {
                                const var16 = { field_2100: var5 };
                                if (((var7 as typeof var7 & { method_1811: () => { method_631: (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown; }; }).method_1811().method_631 as (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown)(field_6143, field_6144, -1, -1, var16)) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                    } else {
                        (var1 as { method_698: (arg0: Float32Array<ArrayBuffer>) => void }).method_698(field_6143);
                        const var17 = Math.floor(field_6143[0] / MapConstants.field_1133);
                        const var18 = Math.floor(field_6143[2] / MapConstants.field_1133);
                        const var19: unknown = (
                            var8 as { method_1710: (arg0: unknown, arg1: number, arg2: number) => unknown }
                        ).method_1710(var6, var17, var18);
                        if (((var19 as number) & LinkMapConstants.field_1578) !== 0) {
                            var2 = var5 as number;
                        }
                    }
                }
            }
        }
        field_6173 = (
            field_6140.sceneManager.mainDraw as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof var1,
                arg3_2: typeof field_6171,
                arg4: number,
                arg5: typeof arg2,
                arg6: typeof arg3
            ) => number) &
                typeof field_6140.sceneManager.mainDraw
        )(arg0, arg1, var1, field_6171, var2, arg2, arg3);
        if (field_6169 && field_6173 === 100) {
            const var20 = field_6140.field_2356.method_2173();
            if (var20.method_2174()) {
                const var21 = var20.method_2087(ClientProt.field_1979);
                var20.method_2088(var21);
            }
            field_6169 = false;
        }
    }

    // 822 obf: bootstrap.bac.load
    static load(arg0: unknown, arg1: number): void {
        const var1 = (field_6140.method_1809() as { method_1608: () => unknown }).method_1608();
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_1781: (arg0: CoordGrid, arg1: boolean) => void }).method_1781(field_6146, false);
            field_6173 = field_6140.sceneManager.load(arg0, arg1, field_6146, field_6156);
        }
    }

    // 822 obf: bootstrap.bac._ion
    static method_2182(arg0: unknown, arg1: unknown): void {
        if (field_6172 !== undefined) {
            field_6173 = (
                field_6140.sceneManager.method_2182 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2: typeof field_6172,
                    arg3: typeof field_6156
                ) => number) &
                    typeof field_6140.sceneManager.method_2182
            )(arg0, arg1, field_6172, field_6156);
            if (field_6173 >= 100) {
                field_6172 = undefined;
            }
        }
    }

    // 822 obf: bootstrap.bac._lnq
    static method_3297(arg0: unknown, arg1: unknown): number {
        const var1 = field_6140.method_1809();
        let var2 = 0;
        if (var1 !== undefined) {
            const var3 = (var1 as typeof var1 & { method_1608: () => unknown }).method_1608();
            if (var3 !== undefined) {
                var2 = (var3 as typeof var3 & { method_1658: () => number }).method_1658();
            }
        }
        const var4 = field_6140.sceneManager.method_1810();
        if (var4 !== null) {
            return (
                (
                    var4 as typeof var4 & {
                        method_1674: () => { method_1675: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    }
                ).method_1674() as { method_1675: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number }
            ).method_1675(var2, arg0, arg1, true);
        } else {
            return 0;
        }
    }

    // 822 obf: bootstrap.bac._lnr
    static method_3298(arg0: class_71 | undefined, arg1: number): boolean {
        const var1 = method_4844();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return false;
        }
        const var2 = field_6140.sceneManager.method_1810();
        if (var2 === null) {
            return false;
        }
        (
            var2 as typeof var2 & { method_3283: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
        ).method_3283(
            field_6171,
            arg0,
            arg1,
            (var1 as { getNear: () => unknown }).getNear(),
            (var1 as { getDistanceForLOD: () => number }).getDistanceForLOD()
        );
        return true;
    }
}

// 822 obf: bootstrap.bac.L
method_4844 = MainLogicManager.method_3019;

// 822 obf: bootstrap.bac.y
let field_6163 = false;

// 822 obf: bootstrap.bac.z
const field_6164 = Math.PI / 8;
// 822 obf: bootstrap.bac.A
const field_6165 = SplineManager;

// 822 obf: bootstrap.bac.J
method_4845 = MainLogicManager.method_1812;

// 822 obf: bootstrap.bac.O
let field_6166: unknown = null;

// 822 obf: bootstrap.bac.I
let field_6167 = {
    // 822 obf: bootstrap.bac.x
    x: 0,
    // 822 obf: bootstrap.bac._bnc
    field_1519: 0
};

// 822 obf: bootstrap.bac.R
const field_6168 = 168;

// 822 obf: bootstrap.bac.a
let field_6169 = false;
// 822 obf: bootstrap.bac.v
let field_6170: number = class_129.field_42;

// 822 obf: bootstrap.bac.o
const field_6171 = CoordFine();
// 822 obf: bootstrap.bac.k
let field_6172: unknown = undefined;

// 822 obf: bootstrap.bac.n
let field_6173 = 0;

// 822 obf: bootstrap.bac.e
const method_4848 = MainLogicManager.method_2527;

// 822 obf: bootstrap.bac.r
method_4846 = () => {
    let var1 = undefined;
    const var2 = field_6140.method_1809();
    if (var2 !== undefined) {
        const var3: {
            // 822 obf: bootstrap.getWorldPosition
            getWorldPosition: () => unknown;

            // 822 obf: bootstrap._fwe
            method_1630: () => number;

            // 822 obf: bootstrap._wah
            method_1763: () => unknown;
            // 822 obf: bootstrap._vyu
            field_1651: unknown;

            // 822 obf: bootstrap._ubq
            method_1749: () => number;

            // 822 obf: bootstrap._wai
            method_1764: (arg0: unknown) => void;

            // 822 obf: bootstrap._wam
            method_1767: (arg0: boolean) => void;
        } = (
            var2 as typeof var2 & {
                method_1608: () => {
                    // 822 obf: bootstrap.getWorldPosition
                    getWorldPosition: () => unknown;

                    // 822 obf: bootstrap._fwe
                    method_1630: () => number;

                    // 822 obf: bootstrap._wah
                    method_1763: () => unknown;
                    // 822 obf: bootstrap._vyu
                    field_1651: unknown;

                    // 822 obf: bootstrap._ubq
                    method_1749: () => number;

                    // 822 obf: bootstrap._wai
                    method_1764: (arg0: unknown) => void;

                    // 822 obf: bootstrap._wam
                    method_1767: (arg0: boolean) => void;
                };
            }
        ).method_1608();
        if (var3 !== undefined) {
            var1 = var3.getWorldPosition();
        }
    }
    if (var1 === undefined) {
        return;
    }
    for (let var4 = 0; var4 <= 3; var4++) {
        for (let var5 = 0; var5 < field_6155; var5++) {
            field_6152[field_6154[var5]] = 0;
        }
        field_6155 = 0;
        for (
            let var6 = field_6140.field_1592.method_474() as {
                // 822 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 822 obf: bootstrap._fwe
                method_1630: () => number;

                // 822 obf: bootstrap._wah
                method_1763: () => unknown;
                // 822 obf: bootstrap._vyu
                field_1651: unknown;

                // 822 obf: bootstrap._ubq
                method_1749: () => number;

                // 822 obf: bootstrap._wai
                method_1764: (arg0: unknown) => void;

                // 822 obf: bootstrap._wam
                method_1767: (arg0: boolean) => void;
            };
            var6 !== undefined;
            var6 = field_6140.field_1592.method_475() as {
                // 822 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 822 obf: bootstrap._fwe
                method_1630: () => number;

                // 822 obf: bootstrap._wah
                method_1763: () => unknown;
                // 822 obf: bootstrap._vyu
                field_1651: unknown;

                // 822 obf: bootstrap._ubq
                method_1749: () => number;

                // 822 obf: bootstrap._wai
                method_1764: (arg0: unknown) => void;

                // 822 obf: bootstrap._wam
                method_1767: (arg0: boolean) => void;
            }
        ) {
            method_4850(var6, var4, var1);
        }
        for (
            let var7 = field_6140.field_1591.method_474() as {
                // 822 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 822 obf: bootstrap._fwe
                method_1630: () => number;

                // 822 obf: bootstrap._wah
                method_1763: () => unknown;
                // 822 obf: bootstrap._vyu
                field_1651: unknown;

                // 822 obf: bootstrap._ubq
                method_1749: () => number;

                // 822 obf: bootstrap._wai
                method_1764: (arg0: unknown) => void;

                // 822 obf: bootstrap._wam
                method_1767: (arg0: boolean) => void;
            };
            var7 !== undefined;
            var7 = field_6140.field_1591.method_475() as {
                // 822 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 822 obf: bootstrap._fwe
                method_1630: () => number;

                // 822 obf: bootstrap._wah
                method_1763: () => unknown;
                // 822 obf: bootstrap._vyu
                field_1651: unknown;

                // 822 obf: bootstrap._ubq
                method_1749: () => number;

                // 822 obf: bootstrap._wai
                method_1764: (arg0: unknown) => void;

                // 822 obf: bootstrap._wam
                method_1767: (arg0: boolean) => void;
            }
        ) {
            method_4850(var7, var4, var1);
        }
        for (
            let var8 = field_6140.field_1592.method_474() as {
                // 822 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 822 obf: bootstrap._fwe
                method_1630: () => number;

                // 822 obf: bootstrap._wah
                method_1763: () => unknown;
                // 822 obf: bootstrap._vyu
                field_1651: unknown;

                // 822 obf: bootstrap._ubq
                method_1749: () => number;

                // 822 obf: bootstrap._wai
                method_1764: (arg0: unknown) => void;

                // 822 obf: bootstrap._wam
                method_1767: (arg0: boolean) => void;
            };
            var8 !== undefined;
            var8 = field_6140.field_1592.method_475() as {
                // 822 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 822 obf: bootstrap._fwe
                method_1630: () => number;

                // 822 obf: bootstrap._wah
                method_1763: () => unknown;
                // 822 obf: bootstrap._vyu
                field_1651: unknown;

                // 822 obf: bootstrap._ubq
                method_1749: () => number;

                // 822 obf: bootstrap._wai
                method_1764: (arg0: unknown) => void;

                // 822 obf: bootstrap._wam
                method_1767: (arg0: boolean) => void;
            }
        ) {
            method_4851(var8, var4, var1);
        }
        for (
            let var9 = field_6140.field_1591.method_474() as {
                // 822 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 822 obf: bootstrap._fwe
                method_1630: () => number;

                // 822 obf: bootstrap._wah
                method_1763: () => unknown;
                // 822 obf: bootstrap._vyu
                field_1651: unknown;

                // 822 obf: bootstrap._ubq
                method_1749: () => number;

                // 822 obf: bootstrap._wai
                method_1764: (arg0: unknown) => void;

                // 822 obf: bootstrap._wam
                method_1767: (arg0: boolean) => void;
            };
            var9 !== undefined;
            var9 = field_6140.field_1591.method_475() as {
                // 822 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 822 obf: bootstrap._fwe
                method_1630: () => number;

                // 822 obf: bootstrap._wah
                method_1763: () => unknown;
                // 822 obf: bootstrap._vyu
                field_1651: unknown;

                // 822 obf: bootstrap._ubq
                method_1749: () => number;

                // 822 obf: bootstrap._wai
                method_1764: (arg0: unknown) => void;

                // 822 obf: bootstrap._wam
                method_1767: (arg0: boolean) => void;
            }
        ) {
            method_4851(var9, var4, var1);
        }
    }
};

// 822 obf: bootstrap.bac.N
const method_4849 = (arg0: number, arg1: number[]): boolean => {
    if ((arg0 & 1) === 0) {
        if ((arg1[0] & MapConstants.field_1147) !== 0 || (arg1[2] & MapConstants.field_1147) !== 0) {
            return true;
        }
    } else if ((arg1[0] & MapConstants.field_1147) !== MapConstants.field_1148 || (arg1[2] & MapConstants.field_1147) !== MapConstants.field_1148) {
        return true;
    }

    return false;
};

// 822 obf: bootstrap.bac.j
const method_4850 = (
    arg0: {
        // 822 obf: bootstrap._fwe
        method_1630: () => number;

        // 822 obf: bootstrap._wah
        method_1763: () => unknown;
        // 822 obf: bootstrap._vyu
        field_1651: unknown;

        // 822 obf: bootstrap._ubq
        method_1749: () => number;

        // 822 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;

        // 822 obf: bootstrap._wai
        method_1764: (arg0: unknown) => void;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1630() !== arg1) {
        return;
    }
    if (arg0.method_1763() === arg0.field_1651) {
        return;
    }
    const var1 = arg0.method_1749();
    const var2 = arg0.getWorldPosition();
    if (method_4849(var1, var2 as number[])) {
        return;
    }
    (vec3.method_226 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6150) => number[]) & typeof vec3.method_226)(
        var2 as number[],
        arg2,
        field_6150
    );
    field_6150[0] -= MapConstants.field_1148;
    field_6150[2] -= MapConstants.field_1148;
    if (var1 === 1) {
        const var3 = (field_6150[0] >> MapConstants.field_1135) + field_6139;
        const var4 = (field_6150[2] >> MapConstants.field_1135) + field_6139;
        if (var3 < 0 || var3 > field_6151 || var4 < 0 || var4 > field_6151) {
            arg0.method_1764(arg0.field_1651);
            return;
        }
        const var5 = var3 + var4 * field_6151;
        if ((arg0.method_1763() as number) > field_6152[var5]) {
            field_6152[var5] = arg0.method_1763() as number;
            field_6153[var5] = 1;
            field_6154[field_6155++] = var5;
        } else if (arg0.method_1763() === field_6152[var5]) {
            field_6153[var5]++;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_1148 + 60;
        const var7 = ((field_6150[0] - var6) >> MapConstants.field_1135) + field_6139;
        const var8 = ((field_6150[2] - var6) >> MapConstants.field_1135) + field_6139;
        const var9 = ((field_6150[0] + var6) >> MapConstants.field_1135) + field_6139;
        const var10 = ((field_6150[2] + var6) >> MapConstants.field_1135) + field_6139;
        if (var7 < 0 || var9 > field_6151 || var8 < 0 || var10 > field_6151) {
            arg0.method_1764(arg0.field_1651);
            return;
        }
        for (let var11 = var7; var11 <= var9; var11++) {
            for (let var12 = var8; var12 <= var10; var12++) {
                const var13 = var11 + var12 * field_6151;
                if ((arg0.method_1763() as number) > field_6152[var13]) {
                    field_6152[var13] = arg0.method_1763() as number;
                    field_6153[var13] = 1;
                    field_6154[field_6155++] = var13;
                } else if (arg0.method_1763() === field_6152[var13]) {
                    field_6153[var13]++;
                }
            }
        }
    }
};

// 822 obf: bootstrap.bac.Q
const method_4851 = (
    arg0: {
        // 822 obf: bootstrap._fwe
        method_1630: () => number;

        // 822 obf: bootstrap._wah
        method_1763: () => unknown;
        // 822 obf: bootstrap._vyu
        field_1651: unknown;

        // 822 obf: bootstrap._wam
        method_1767: (arg0: boolean) => void;

        // 822 obf: bootstrap._ubq
        method_1749: () => number;

        // 822 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1630() !== arg1) {
        return;
    }
    if (arg0.method_1763() === arg0.field_1651) {
        arg0.method_1767(false);
        return;
    }
    const var1 = arg0.method_1749();
    const var2 = arg0.getWorldPosition();
    if (method_4849(var1, var2 as number[])) {
        return;
    }
    (vec3.method_226 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6150) => number[]) & typeof vec3.method_226)(
        var2 as number[],
        arg2,
        field_6150
    );
    field_6150[0] -= MapConstants.field_1148;
    field_6150[2] -= MapConstants.field_1148;
    if (var1 === 1) {
        const var3 = (field_6150[0] >> MapConstants.field_1135) + field_6139;
        const var4 = (field_6150[2] >> MapConstants.field_1135) + field_6139;
        const var5 = var3 + var4 * field_6151;
        if (arg0.method_1763() != field_6152[var5]) {
            arg0.method_1767(true);
            return;
        }
        if (field_6153[var5] > 1) {
            field_6153[var5]--;
            arg0.method_1767(true);
            return;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_1148 + (MapConstants.field_1148 - 4);
        const var7 = ((field_6150[0] - var6) >> MapConstants.field_1135) + field_6139;
        const var8 = ((field_6150[2] - var6) >> MapConstants.field_1135) + field_6139;
        const var9 = ((field_6150[0] + var6) >> MapConstants.field_1135) + field_6139;
        const var10 = ((field_6150[2] + var6) >> MapConstants.field_1135) + field_6139;
        if (!method_4852(arg0.method_1763() as number, var7, var8, var9, var10)) {
            for (let var11 = var7; var11 <= var9; var11++) {
                for (let var12 = var8; var12 <= var10; var12++) {
                    const var13 = var11 + var12 * field_6151;
                    if (arg0.method_1763() === field_6152[var13]) {
                        field_6153[var13]--;
                    }
                }
            }
            arg0.method_1767(true);
            return;
        }
    }
    arg0.method_1767(false);
};

// 822 obf: bootstrap.bac.t
const method_4852 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): boolean => {
    for (let var1 = arg1; var1 <= arg3; var1++) {
        for (let var2 = arg2; var2 <= arg4; var2++) {
            const var3 = var1 + var2 * field_6151;
            if (arg0 === field_6152[var3] && field_6153[var3] <= 1) {
                return true;
            }
        }
    }
    return false;
};
