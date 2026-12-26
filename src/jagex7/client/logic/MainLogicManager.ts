import type { ClientOptions } from '../../game/runetek5/clientoptions/ClientOptions';
import type { World } from '../../game/runetek5/scene/World';
import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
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
import { class_136 } from '../../unidentified/class_136';
import { ClientState } from '../ClientState';

// 780 obf: bootstrap.lr.q
let method_4505: () => unknown;
// 780 obf: bootstrap.lr.o
let method_4506: (arg0: boolean) => void;
// 780 obf: bootstrap.lr.p
let method_4507: () => void;

// Candidate method: _lfa = setWorldBuild

// 780 obf: bootstrap.lr.F
const field_5573 = 128;
// 780 obf: bootstrap.lr.a
let field_5574: {
    // 780 obf: bootstrap._cjq
    method_1523: () => unknown;
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;

    // 780 obf: bootstrap._cke
    method_2624: () => boolean;
    // 780 obf: bootstrap._bk
    field_266: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    // 780 obf: bootstrap._bo
    js5ResourceProvider: unknown;

    // 780 obf: bootstrap._cjx
    method_2625: () => {
        method_1325: (
            arg0: { getCanvasWidth: () => number; getCanvasHeight: () => number },
            arg1: { method_730: () => unknown; method_169: (arg0: number) => unknown }
        ) => void;
        method_1320: () => unknown;
    };
    // 780 obf: bootstrap._ckk
    sceneManager: {
        method_2626: () => void;
        method_2627: (arg0: CoordGrid, arg1: EffectState) => void;
        method_567: () => void;
        method_1518: () =>
            | { method_1438: () => unknown; method_1436: () => unknown }
            | {
                  method_1436: () => { method_2628: unknown };
                  method_1438: () => { method_1439: unknown };
                  method_1548: () => { method_1030: unknown };
              }
            | { method_1438: () => { method_1439: unknown } };
        mainDraw: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                ready: () => boolean;
                method_2373: (arg0: unknown) => void;
                method_1308: (arg0: Float32Array) => void;
                method_2372: (arg0: Float32Array) => void;
                method_1307: (arg0: Float32Array) => void;
                method_2339: () => number;
            },
            arg3: CoordFine,
            arg4: number,
            arg5: unknown,
            arg6: unknown
        ) => number;
        load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
        method_1551: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
    };
    // 780 obf: bootstrap._cpw
    field_1691: { method_2629: (arg0: null) => void; method_2630: () => void; method_567: () => void; mainDraw: () => void };
    // 780 obf: bootstrap._cpx
    field_1692: { method_2629: (arg0: null) => void; method_2630: () => void; method_567: () => void };
    // 780 obf: bootstrap._cmm
    field_1460: typeof PlayerList;
    // 780 obf: bootstrap._nv
    field_1461: typeof NPCList;
    // 780 obf: bootstrap._cms
    field_1693: typeof ProjectileList;
    // 780 obf: bootstrap._cmy
    field_3093: typeof HintArrowList;
    // 780 obf: bootstrap._cku
    field_3094: { method_2631: () => { getCurrentWidth: () => number; getCurrentHeight: () => number }; method_2632: () => void };
    // 780 obf: bootstrap._cmu
    field_1694: typeof SpotAnimationList;
    // 780 obf: bootstrap._cmw
    field_3095: typeof HintTrailList;
    // 780 obf: bootstrap._clm
    field_2013: {
        method_2633: () => ServerConnection;
    };
};
// 780 obf: bootstrap.lr.M
let field_5575: ReturnType<typeof field_5574.method_2625>;
// 780 obf: bootstrap.lr.D
const field_5576 = quat4.create();
// 780 obf: bootstrap.lr.K
const field_5577 = new Float32Array(3);
// 780 obf: bootstrap.lr.r
const field_5578 = new Float32Array(3);
// 780 obf: bootstrap.lr.e
const field_5579 = new Float32Array(3);
// 780 obf: bootstrap.lr.d
const field_5580 = new CoordGrid();
// 780 obf: bootstrap.lr.t
const field_5581 = new Float32Array([0, 0, -1]);
// 780 obf: bootstrap.lr.f
const field_5582 = new Float32Array([0, 1, 0]);
// 780 obf: bootstrap.lr.V
const field_5583 = new Float32Array([0, -1, 0]);
// 780 obf: bootstrap.lr.T
const field_5584 = new Float32Array(3);
// 780 obf: bootstrap.lr.I
const field_5585 = 2 * field_5573 + 1;
// 780 obf: bootstrap.lr.G
const field_5586 = new Int32Array(field_5585 * field_5585);
// 780 obf: bootstrap.lr.v
const field_5587 = new Int32Array(field_5585 * field_5585);
// 780 obf: bootstrap.lr.n
const field_5588 = new Int32Array(1e3);
// 780 obf: bootstrap.lr.j
let field_5589 = 0;
// 780 obf: bootstrap.lr.C
let field_5590: EffectState;

// 780 obf: bootstrap.lr.E
let field_5591 = false;

// 780 obf: bootstrap.lr.H
const field_5592 = new ViewCamera();

// 780 obf: bootstrap.lr.S
let field_5593 = false;

// 780 obf: bootstrap.lr.A
let field_5594 = new Camera();

// 780 obf: bootstrap.lr.g
let field_5595 = new Camera({
    // 780 obf: bootstrap.lr._lea
    field_2934: true
});

// 780 obf: bootstrap.lr.O
// 780 obf: bootstrap.lr
export class MainLogicManager {
    private constructor() {}

    // 780 obf: bootstrap.lr._ldr
    static method_2637(): EffectState {
        return field_5590;
    }

    // 780 obf: bootstrap.lr._ldt
    static method_2638(): boolean {
        return field_5591;
    }

    // 780 obf: bootstrap.lr._ldu
    static method_2639(): void {
        field_5591 = !field_5591;
        if (field_5591) {
            const var1 = vec3.create();
            (method_4505() as { method_1308: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1308(var1);
            field_5592.setPosition(var1);
        }
    }

    // 780 obf: bootstrap.lr._ldv
    static method_2640() {
        return field_5592;
    }

    // 780 obf: bootstrap.lr._ldx
    static method_2641(): boolean {
        return field_5593;
    }

    // 780 obf: bootstrap.lr._ldy
    static method_2642() {
        return field_5594;
    }

    // 780 obf: bootstrap.lr._lec
    static method_2643() {
        return field_5595;
    }

    // 780 obf: bootstrap.lr._lee
    static method_2644() {
        if (field_5593) {
            return field_5594;
        }
        return field_5595;
    }

    // 780 obf: bootstrap.lr._leg
    static method_2645(arg0: boolean): undefined {
        if (arg0 === field_5593) {
            return;
        }
        if (!arg0) {
            method_4506(false);
        }
        field_5593 = arg0;
        if (field_5593) {
            field_5595.method_2368();
        } else {
            field_5594.method_2368();
        }
    }

    // 780 obf: bootstrap.lr._dyc
    static method_1319(arg0: boolean): void {
        field_5597 = arg0;
    }

    // 780 obf: bootstrap.lr._leh
    static method_2646(): typeof SplineManager {
        return field_5599;
    }

    // 780 obf: bootstrap.lr._lei
    static method_2647(arg0: boolean): void {
        const var1 = (field_5574.method_1523() as { method_1481: () => unknown }).method_1481();
        if (var1 !== undefined) {
            (field_5595 as typeof field_5595 & { method_2399: (arg0: unknown, arg1: boolean) => void }).method_2399(var1, false);
            field_5595.method_2351();
        } else {
            field_5595 = new Camera({ field_2934: true });
        }
        field_5593 = arg0;
        if (field_5593) {
            field_5594.method_2342(true);
        }
    }

    // 780 obf: bootstrap.lr._lek
    static method_2648(): undefined {
        if (field_5593) {
            return;
        }
        if (!field_5595.ready() || !field_5594.ready()) {
            return;
        }
        field_5595.method_1308(field_5577);
        field_5595.method_2372(field_5578);

        field_5594.method_2403(field_5577, field_5578, field_5574.field_1459.method_1480());
        field_5593 = true;
        field_5594.method_2342(true);
    }

    // 780 obf: bootstrap.lr._lem
    static method_1512(): unknown {
        return field_5600;
    }

    // 780 obf: bootstrap.lr._leo
    static method_1511(): { x: number; field_954: number } {
        return field_5601;
    }

    // 780 obf: bootstrap.lr._leq
    static method_2649(): number {
        return field_5602;
    }

    // 780 obf: bootstrap.lr._les
    static method_2650(): number {
        return field_5604;
    }

    // 780 obf: bootstrap.lr._leu
    static method_2651(arg0: number): void {
        field_5604 = arg0;
    }

    // 780 obf: bootstrap.lr._lev
    static method_2652(arg0: unknown): void {
        field_5606 = arg0;
    }

    // 780 obf: bootstrap.lr._lew
    static method_2653(): boolean {
        return field_5606 !== undefined;
    }

    // 780 obf: bootstrap.lr._ley
    static method_2654(): number {
        return Math.floor(field_5607);
    }

    // 780 obf: bootstrap.lr._bi
    // 780 obf: bootstrap.lr.U
    static method_7(arg0: {
        // 780 obf: bootstrap._cjq
        method_1523: () => unknown;
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;

        // 780 obf: bootstrap._cke
        method_2624: () => boolean;
        // 780 obf: bootstrap._bk
        field_266: { getCanvasWidth: () => number; getCanvasHeight: () => number };
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 780 obf: bootstrap._cjx
        method_2625: () => ClientOptions;
        // 780 obf: bootstrap._ckk
        sceneManager: {
            method_2626: () => void;
            method_2627: (arg0: CoordGrid, arg1: EffectState) => void;
            method_567: () => void;
            method_1518: () =>
                | World
                | {
                      method_1436: () => { method_2628: unknown };
                      method_1438: () => { method_1439: unknown };
                      method_1548: () => { method_1030: unknown };
                  }
                | { method_1438: () => { method_1439: unknown } };
            mainDraw: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    ready: () => boolean;
                    method_2373: (arg0: unknown) => void;
                    method_1308: (arg0: Float32Array) => void;
                    method_2372: (arg0: Float32Array) => void;
                    method_1307: (arg0: Float32Array) => void;
                    method_2339: () => number;
                },
                arg3: CoordFine,
                arg4: number,
                arg5: unknown,
                arg6: unknown
            ) => number;
            load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
            method_1551: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
        };
        // 780 obf: bootstrap._cpw
        field_1691: { method_2629: (arg0: null) => void; method_2630: () => void; method_567: () => void; mainDraw: () => void };
        // 780 obf: bootstrap._cpx
        field_1692: { method_2629: (arg0: null) => void; method_2630: () => void; method_567: () => void };
        // 780 obf: bootstrap._cmm
        field_1460: typeof PlayerList;
        // 780 obf: bootstrap._nv
        field_1461: typeof NPCList;
        // 780 obf: bootstrap._cms
        field_1693: typeof ProjectileList;
        // 780 obf: bootstrap._cmy
        field_3093: typeof HintArrowList;
        // 780 obf: bootstrap._cku
        field_3094: { method_2631: () => { getCurrentWidth: () => number; getCurrentHeight: () => number }; method_2632: () => void };
        // 780 obf: bootstrap._cmu
        field_1694: typeof SpotAnimationList;
        // 780 obf: bootstrap._cmw
        field_3095: typeof HintTrailList;
        // 780 obf: bootstrap._clm
        field_2013: {
            method_2633: () => ServerConnection;
        };
    }): void {
        field_5574 = arg0;
        if (field_5574.method_2624()) {
            field_5590 = (
                EffectState as ((arg0: {
                    field_266: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };
                    js5ResourceProvider: unknown;
                }) => EffectState) &
                    typeof EffectState
            )({
                field_266: field_5574.field_266,
                js5ResourceProvider: field_5574.js5ResourceProvider
            });
            field_5590.method_730();
            field_5590.method_169(EffectId.field_386);
            field_5590.method_169(EffectId.field_387);
            field_5590.method_169(EffectId.field_391);
            field_5590.method_169(EffectId.field_390);
            field_5590.method_169(EffectId.field_389);
            field_5575 = field_5574.method_2625();
            field_5575.method_1325(field_5574.field_266, field_5590);
        }
    }

    // 780 obf: bootstrap.lr._can
    static method_1549(arg0: number, arg1: number): void {
        field_5601 = {
            x: 0,
            field_954: 0
        };
        if (arg1 === ClientState.field_3078 && arg0 !== ClientState.field_3079) {
            field_5595 = new Camera({ field_2934: true });
            field_5594 = new Camera();
        }
        if (arg0 === ClientState.field_3078) {
            field_5574.sceneManager.method_2626();
            field_5607 = 0;
        }
    }

    // 780 obf: bootstrap.lr._lfa
    static method_2655(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap._bnf
            field_954: number;
        }
    ): void {
        field_5600 = arg0;
        field_5601 = arg1;
        field_5603 = true;
        (field_5574.field_1691.method_2629 as ((arg0: typeof field_5600) => void) & typeof field_5574.field_1691.method_2629)(field_5600);
        (field_5574.field_1692.method_2629 as ((arg0: typeof field_5600) => void) & typeof field_5574.field_1692.method_2629)(field_5600);
        field_5574.field_1691.method_2630();
        field_5574.field_1692.method_2630();
    }

    // 780 obf: bootstrap.lr._lfc
    static method_2656(): void {
        const var1 = new CoordGrid(0, field_5601.x + field_5602 / 2, field_5601.field_954 + field_5602 / 2);
        field_5574.sceneManager.method_2627(var1, field_5590);
        field_5607 = 0;
    }

    // 780 obf: bootstrap.lr._lfd
    static method_2657(arg0: CoordFine): CoordFine | null {
        const var1 = (field_5574.method_1523() as { method_1481: () => unknown }).method_1481();
        if (var1 !== undefined) {
            arg0.level = (var1 as typeof var1 & { method_1394: () => number }).method_1394();
        } else {
            arg0.level = 0;
        }
        if (!(method_4505() as { ready: () => unknown }).ready()) {
            return null;
        }
        (method_4505() as { method_2373: (arg0: unknown) => void }).method_2373(arg0.field_953);
        return arg0;
    }

    // 780 obf: bootstrap.lr._eyr
    static method_2337(arg0?: unknown): number {
        return (method_4505() as { method_2337: (arg0: unknown) => number }).method_2337(arg0);
    }

    // 780 obf: bootstrap.lr._lff
    static method_2658(): number | null {
        const var1 = method_4509();
        if (var1 === null) {
            return null;
        }
        quat4.method_957(field_5582, var1, field_5576);
        quat4.method_38(field_5576, field_5581, field_5577);
        (method_4505() as { method_2329: (arg0: Float32Array<ArrayBuffer>) => void }).method_2329(field_5576);
        quat4.method_38(field_5576, field_5577);
        quat4.method_957(field_5582, -var1, field_5576);
        quat4.method_38(field_5576, field_5577);
        if (field_5577[2] >= 0) {
            field_5577[2] = -field_5577[2];
            field_5577[1] = -field_5577[1];
        }
        return AngleUtils_.method_1478(field_5577[1], field_5577[2]);
    }

    // 780 obf: bootstrap.lr._rn
    static method_567(arg0: unknown): void {
        field_5574.sceneManager.method_567();
        field_5574.field_1460.method_567();
        field_5574.field_1461.method_567();
        field_5574.field_1693.method_567();
        field_5574.field_1691.method_567();
        field_5574.field_1692.method_567();
        field_5574.field_3093.method_567();
        if (field_5574.method_1523() !== undefined) {
            const var1 = (field_5574.method_1523() as { method_1481: () => unknown }).method_1481();
            if (!field_5595.ready() && var1 !== undefined) {
                (field_5595 as typeof field_5595 & { method_2399: (arg0: unknown) => void }).method_2399(var1);
            }
        }
        let var2 = undefined;
        let var3 = undefined;
        const var4 = field_5574.sceneManager.method_1518();
        if (var4 !== null) {
            var2 = var4.method_1438();
            var3 = (var4 as typeof var4 & { method_1436: () => unknown }).method_1436();
        }
        const var5 = method_4505();
        const var6 = field_5574.field_3094.method_2631();
        let var7: unknown;
        let var8: unknown;
        if (var6 !== undefined) {
            var7 = var6.getCurrentWidth();
            var8 = var6.getCurrentHeight();
        } else {
            var7 = field_5574.field_266.getCanvasWidth();
            var8 = field_5574.field_266.getCanvasHeight();
        }
        (var5 as { method_60: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_60(
            arg0,
            var2,
            var3,
            var8,
            var7
        );
        if ((var5 as { method_2348: () => unknown }).method_2348()) {
            field_5574.field_3094.method_2632();
        }
    }

    // 780 obf: bootstrap.lr._ij
    static mainDraw(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown): undefined {
        field_5606 = undefined;
        field_5574.field_1460.mainDraw();
        field_5574.field_1461.mainDraw();
        field_5574.field_1691.mainDraw();
        field_5574.field_1693.mainDraw();
        field_5574.field_1694.mainDraw();
        method_4507();
        field_5574.field_3093.mainDraw();
        field_5574.field_3095.mainDraw();
        let var1 = method_4505();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return;
        }
        (var1 as { method_2373: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2373(field_5605.field_953);
        if (field_5591) {
            var1 = field_5592;
        }
        let var2 = MapConstants.field_389;
        const var3 = (field_5574.method_1523() as { method_1481: () => unknown }).method_1481();
        const var4 = field_5575.method_1320();
        if (var3 !== undefined) {
            const var5 = (var3 as typeof var3 & { method_1422: () => unknown }).method_1422();
            const var6 = (var3 as typeof var3 & { method_1394: () => unknown }).method_1394();
            field_5605.level = var6 as number;
            if ((var5 as number) < MapConstants.field_389 - 1) {
                const var7 = field_5574.sceneManager.method_1518();
                if (var4 === RemoveRoofsOption.field_1286 || field_5597) {
                    var2 = var5 as number;
                } else if (var4 === RemoveRoofsOption.field_1287 && var7 !== null) {
                    const var8 = (var7 as typeof var7 & { method_1436: () => unknown }).method_1436();
                    if (!field_5591) {
                        (var1 as { method_1308: (arg0: Float32Array<ArrayBuffer>) => void }).method_1308(field_5577);
                        (var1 as typeof var1 & { method_2372: (arg0: Float32Array<ArrayBuffer>) => void }).method_2372(field_5578);
                        const var9 = field_5577[0] >> MapConstants.field_939;
                        const var10 = field_5577[2] >> MapConstants.field_939;
                        const var11 = field_5578[0] >> MapConstants.field_939;
                        const var12 = field_5578[2] >> MapConstants.field_939;
                        let var13: unknown = (var8 as { method_2628: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_2628(
                            var6,
                            var11,
                            var12
                        );
                        if (((var13 as number) & LinkMapConstants.field_3091) !== 0) {
                            var2 = var5 as number;
                        } else {
                            var13 = (var8 as { method_2628: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_2628(
                                var6,
                                var9,
                                var10
                            );
                            if (((var13 as number) & LinkMapConstants.field_3089) !== 0) {
                                if ((var7.method_1438() as { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }).method_1439(3, field_5577[0], field_5577[2], false) > field_5577[1]) {
                                    var2 = var5 as number;
                                }
                            } else if (((var13 as number) & LinkMapConstants.field_3091) !== 0) {
                                (var1 as typeof var1 & { method_1307: (arg0: Float32Array<ArrayBuffer>) => void }).method_1307(field_5579);
                                const var14 = Math.acos(
                                    (
                                        vec3.method_28 as ((arg0: typeof field_5579, arg1: typeof field_5583) => number) &
                                            typeof vec3.method_28
                                    )(field_5579, field_5583)
                                );
                                if (var14 > field_5598) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                        if (var2 > (var5 as number) && ((var1 as typeof var1 & { method_2339: () => number }).method_2339() === CameraState.field_2925 || (var1 as typeof var1 & { method_2339: () => number }).method_2339() === CameraState.field_2920)) {
                            (var1 as typeof var1 & { method_1307: (arg0: Float32Array<ArrayBuffer>) => void }).method_1307(field_5579);
                            const var15 = Math.acos(
                                (vec3.method_28 as ((arg0: typeof field_5579, arg1: typeof field_5583) => number) & typeof vec3.method_28)(
                                    field_5579,
                                    field_5583
                                )
                            );
                            if (var15 > field_5598) {
                                const var16 = { field_3097: var5 };
                                if (((var7 as typeof var7 & { method_1548: () => { method_1030: (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown; }; }).method_1548().method_1030 as (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown)(field_5577, field_5578, -1, -1, var16)) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                    } else {
                        (var1 as { method_1308: (arg0: Float32Array<ArrayBuffer>) => void }).method_1308(field_5577);
                        const var17 = Math.floor(field_5577[0] / MapConstants.field_937);
                        const var18 = Math.floor(field_5577[2] / MapConstants.field_937);
                        const var19: unknown = (
                            var8 as { method_2628: (arg0: unknown, arg1: number, arg2: number) => unknown }
                        ).method_2628(var6, var17, var18);
                        if (((var19 as number) & LinkMapConstants.field_3091) !== 0) {
                            var2 = var5 as number;
                        }
                    }
                }
            }
        }
        field_5607 = (
            field_5574.sceneManager.mainDraw as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof var1,
                arg3_2: typeof field_5605,
                arg4: number,
                arg5: typeof arg2,
                arg6: typeof arg3
            ) => number) &
                typeof field_5574.sceneManager.mainDraw
        )(arg0, arg1, var1, field_5605, var2, arg2, arg3);
        if (field_5603 && field_5607 === 100) {
            const var20 = field_5574.field_2013.method_2633();
            if (var20.method_1556()) {
                const var21 = var20.method_1557(ClientProt.field_1806);
                var20.method_1558(var21);
            }
            field_5603 = false;
        }
    }

    // 780 obf: bootstrap.lr.load
    static load(arg0: unknown, arg1: number): void {
        const var1 = (field_5574.method_1523() as { method_1481: () => unknown }).method_1481();
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_2660: (arg0: CoordGrid, arg1: boolean) => void }).method_2660(field_5580, false);
            field_5607 = field_5574.sceneManager.load(arg0, arg1, field_5580, field_5590);
        }
    }

    // 780 obf: bootstrap.lr._ihz
    static method_1551(arg0: unknown, arg1: unknown): void {
        if (field_5606 !== undefined) {
            field_5607 = (
                field_5574.sceneManager.method_1551 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2: typeof field_5606,
                    arg3: typeof field_5590
                ) => number) &
                    typeof field_5574.sceneManager.method_1551
            )(arg0, arg1, field_5606, field_5590);
            if (field_5607 >= 100) {
                field_5606 = undefined;
            }
        }
    }

    // 780 obf: bootstrap.lr._lfi
    static method_2659(arg0: unknown, arg1: unknown): number {
        const var1 = field_5574.method_1523();
        let var2 = 0;
        if (var1 !== undefined) {
            const var3 = (var1 as typeof var1 & { method_1481: () => unknown }).method_1481();
            if (var3 !== undefined) {
                var2 = (var3 as typeof var3 & { method_1422: () => number }).method_1422();
            }
        }
        const var4 = field_5574.sceneManager.method_1518();
        if (var4 !== null) {
            return (
                var4.method_1438() as { method_1439: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number }
            ).method_1439(var2, arg0, arg1, true);
        } else {
            return 0;
        }
    }
}

// 780 obf: bootstrap.lr.q
method_4505 = MainLogicManager.method_2644;

// 780 obf: bootstrap.lr.x
let field_5597 = false;

// 780 obf: bootstrap.lr.y
const field_5598 = Math.PI / 8;
// 780 obf: bootstrap.lr.z
const field_5599 = SplineManager;

// 780 obf: bootstrap.lr.o
method_4506 = MainLogicManager.method_2647;

// 780 obf: bootstrap.lr.R
let field_5600: unknown = null;

// 780 obf: bootstrap.lr.J
let field_5601 = {
    // 780 obf: bootstrap.lr.x
    x: 0,
    // 780 obf: bootstrap.lr._bnf
    field_954: 0
};

// 780 obf: bootstrap.lr.Q
const field_5602 = 168;

// 780 obf: bootstrap.lr.b
let field_5603 = false;
// 780 obf: bootstrap.lr.u
let field_5604: number = class_136.field_3059;

// 780 obf: bootstrap.lr.m
const field_5605 = CoordFine();
// 780 obf: bootstrap.lr.i
let field_5606: unknown = undefined;

// 780 obf: bootstrap.lr.k
let field_5607 = 0;

// 780 obf: bootstrap.lr.B
const method_4509 = MainLogicManager.method_2337;

// 780 obf: bootstrap.lr.p
method_4507 = () => {
    let var1 = undefined;
    const var2 = field_5574.method_1523();
    if (var2 !== undefined) {
        const var3: {
            // 780 obf: bootstrap.getWorldPosition
            getWorldPosition: () => unknown;

            // 780 obf: bootstrap._fqn
            method_1394: () => number;

            // 780 obf: bootstrap._uxg
            method_2634: () => unknown;
            // 780 obf: bootstrap._uwc
            field_3096: unknown;

            // 780 obf: bootstrap._tbc
            method_2179: () => number;

            // 780 obf: bootstrap._uxi
            method_2635: (arg0: unknown) => void;

            // 780 obf: bootstrap._uxl
            method_2636: (arg0: boolean) => void;
        } = (
            var2 as typeof var2 & {
                method_1481: () => {
                    // 780 obf: bootstrap.getWorldPosition
                    getWorldPosition: () => unknown;

                    // 780 obf: bootstrap._fqn
                    method_1394: () => number;

                    // 780 obf: bootstrap._uxg
                    method_2634: () => unknown;
                    // 780 obf: bootstrap._uwc
                    field_3096: unknown;

                    // 780 obf: bootstrap._tbc
                    method_2179: () => number;

                    // 780 obf: bootstrap._uxi
                    method_2635: (arg0: unknown) => void;

                    // 780 obf: bootstrap._uxl
                    method_2636: (arg0: boolean) => void;
                };
            }
        ).method_1481();
        if (var3 !== undefined) {
            var1 = var3.getWorldPosition();
        }
    }
    if (var1 === undefined) {
        return;
    }
    for (let var4 = 0; var4 <= 3; var4++) {
        for (let var5 = 0; var5 < field_5589; var5++) {
            field_5586[field_5588[var5]] = 0;
        }
        field_5589 = 0;
        for (
            let var6 = field_5574.field_1460.method_382() as {
                // 780 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 780 obf: bootstrap._fqn
                method_1394: () => number;

                // 780 obf: bootstrap._uxg
                method_2634: () => unknown;
                // 780 obf: bootstrap._uwc
                field_3096: unknown;

                // 780 obf: bootstrap._tbc
                method_2179: () => number;

                // 780 obf: bootstrap._uxi
                method_2635: (arg0: unknown) => void;

                // 780 obf: bootstrap._uxl
                method_2636: (arg0: boolean) => void;
            };
            var6 !== undefined;
            var6 = field_5574.field_1460.method_383() as {
                // 780 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 780 obf: bootstrap._fqn
                method_1394: () => number;

                // 780 obf: bootstrap._uxg
                method_2634: () => unknown;
                // 780 obf: bootstrap._uwc
                field_3096: unknown;

                // 780 obf: bootstrap._tbc
                method_2179: () => number;

                // 780 obf: bootstrap._uxi
                method_2635: (arg0: unknown) => void;

                // 780 obf: bootstrap._uxl
                method_2636: (arg0: boolean) => void;
            }
        ) {
            method_4511(var6, var4, var1);
        }
        for (
            let var7 = field_5574.field_1461.method_382() as {
                // 780 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 780 obf: bootstrap._fqn
                method_1394: () => number;

                // 780 obf: bootstrap._uxg
                method_2634: () => unknown;
                // 780 obf: bootstrap._uwc
                field_3096: unknown;

                // 780 obf: bootstrap._tbc
                method_2179: () => number;

                // 780 obf: bootstrap._uxi
                method_2635: (arg0: unknown) => void;

                // 780 obf: bootstrap._uxl
                method_2636: (arg0: boolean) => void;
            };
            var7 !== undefined;
            var7 = field_5574.field_1461.method_383() as {
                // 780 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 780 obf: bootstrap._fqn
                method_1394: () => number;

                // 780 obf: bootstrap._uxg
                method_2634: () => unknown;
                // 780 obf: bootstrap._uwc
                field_3096: unknown;

                // 780 obf: bootstrap._tbc
                method_2179: () => number;

                // 780 obf: bootstrap._uxi
                method_2635: (arg0: unknown) => void;

                // 780 obf: bootstrap._uxl
                method_2636: (arg0: boolean) => void;
            }
        ) {
            method_4511(var7, var4, var1);
        }
        for (
            let var8 = field_5574.field_1460.method_382() as {
                // 780 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 780 obf: bootstrap._fqn
                method_1394: () => number;

                // 780 obf: bootstrap._uxg
                method_2634: () => unknown;
                // 780 obf: bootstrap._uwc
                field_3096: unknown;

                // 780 obf: bootstrap._tbc
                method_2179: () => number;

                // 780 obf: bootstrap._uxi
                method_2635: (arg0: unknown) => void;

                // 780 obf: bootstrap._uxl
                method_2636: (arg0: boolean) => void;
            };
            var8 !== undefined;
            var8 = field_5574.field_1460.method_383() as {
                // 780 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 780 obf: bootstrap._fqn
                method_1394: () => number;

                // 780 obf: bootstrap._uxg
                method_2634: () => unknown;
                // 780 obf: bootstrap._uwc
                field_3096: unknown;

                // 780 obf: bootstrap._tbc
                method_2179: () => number;

                // 780 obf: bootstrap._uxi
                method_2635: (arg0: unknown) => void;

                // 780 obf: bootstrap._uxl
                method_2636: (arg0: boolean) => void;
            }
        ) {
            method_4512(var8, var4, var1);
        }
        for (
            let var9 = field_5574.field_1461.method_382() as {
                // 780 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 780 obf: bootstrap._fqn
                method_1394: () => number;

                // 780 obf: bootstrap._uxg
                method_2634: () => unknown;
                // 780 obf: bootstrap._uwc
                field_3096: unknown;

                // 780 obf: bootstrap._tbc
                method_2179: () => number;

                // 780 obf: bootstrap._uxi
                method_2635: (arg0: unknown) => void;

                // 780 obf: bootstrap._uxl
                method_2636: (arg0: boolean) => void;
            };
            var9 !== undefined;
            var9 = field_5574.field_1461.method_383() as {
                // 780 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 780 obf: bootstrap._fqn
                method_1394: () => number;

                // 780 obf: bootstrap._uxg
                method_2634: () => unknown;
                // 780 obf: bootstrap._uwc
                field_3096: unknown;

                // 780 obf: bootstrap._tbc
                method_2179: () => number;

                // 780 obf: bootstrap._uxi
                method_2635: (arg0: unknown) => void;

                // 780 obf: bootstrap._uxl
                method_2636: (arg0: boolean) => void;
            }
        ) {
            method_4512(var9, var4, var1);
        }
    }
};

// 780 obf: bootstrap.lr.N
const method_4510 = (arg0: number, arg1: number[]): boolean => {
    if ((arg0 & 1) === 0) {
        if ((arg1[0] & MapConstants.field_951) !== 0 || (arg1[2] & MapConstants.field_951) !== 0) {
            return true;
        }
    } else if ((arg1[0] & MapConstants.field_951) !== MapConstants.field_952 || (arg1[2] & MapConstants.field_951) !== MapConstants.field_952) {
        return true;
    }

    return false;
};

// 780 obf: bootstrap.lr.h
const method_4511 = (
    arg0: {
        // 780 obf: bootstrap._fqn
        method_1394: () => number;

        // 780 obf: bootstrap._uxg
        method_2634: () => unknown;
        // 780 obf: bootstrap._uwc
        field_3096: unknown;

        // 780 obf: bootstrap._tbc
        method_2179: () => number;

        // 780 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;

        // 780 obf: bootstrap._uxi
        method_2635: (arg0: unknown) => void;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1394() !== arg1) {
        return;
    }
    if (arg0.method_2634() === arg0.field_3096) {
        return;
    }
    const var1 = arg0.method_2179();
    const var2 = arg0.getWorldPosition();
    if (method_4510(var1, var2 as number[])) {
        return;
    }
    (vec3.method_23 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_5584) => number[]) & typeof vec3.method_23)(
        var2 as number[],
        arg2,
        field_5584
    );
    field_5584[0] -= MapConstants.field_952;
    field_5584[2] -= MapConstants.field_952;
    if (var1 === 1) {
        const var3 = (field_5584[0] >> MapConstants.field_939) + field_5573;
        const var4 = (field_5584[2] >> MapConstants.field_939) + field_5573;
        if (var3 < 0 || var3 > field_5585 || var4 < 0 || var4 > field_5585) {
            arg0.method_2635(arg0.field_3096);
            return;
        }
        const var5 = var3 + var4 * field_5585;
        if ((arg0.method_2634() as number) > field_5586[var5]) {
            field_5586[var5] = arg0.method_2634() as number;
            field_5587[var5] = 1;
            field_5588[field_5589++] = var5;
        } else if (arg0.method_2634() === field_5586[var5]) {
            field_5587[var5]++;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_952 + 60;
        const var7 = ((field_5584[0] - var6) >> MapConstants.field_939) + field_5573;
        const var8 = ((field_5584[2] - var6) >> MapConstants.field_939) + field_5573;
        const var9 = ((field_5584[0] + var6) >> MapConstants.field_939) + field_5573;
        const var10 = ((field_5584[2] + var6) >> MapConstants.field_939) + field_5573;
        if (var7 < 0 || var9 > field_5585 || var8 < 0 || var10 > field_5585) {
            arg0.method_2635(arg0.field_3096);
            return;
        }
        for (let var11 = var7; var11 <= var9; var11++) {
            for (let var12 = var8; var12 <= var10; var12++) {
                const var13 = var11 + var12 * field_5585;
                if ((arg0.method_2634() as number) > field_5586[var13]) {
                    field_5586[var13] = arg0.method_2634() as number;
                    field_5587[var13] = 1;
                    field_5588[field_5589++] = var13;
                } else if (arg0.method_2634() === field_5586[var13]) {
                    field_5587[var13]++;
                }
            }
        }
    }
};

// 780 obf: bootstrap.lr.P
const method_4512 = (
    arg0: {
        // 780 obf: bootstrap._fqn
        method_1394: () => number;

        // 780 obf: bootstrap._uxg
        method_2634: () => unknown;
        // 780 obf: bootstrap._uwc
        field_3096: unknown;

        // 780 obf: bootstrap._uxl
        method_2636: (arg0: boolean) => void;

        // 780 obf: bootstrap._tbc
        method_2179: () => number;

        // 780 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1394() !== arg1) {
        return;
    }
    if (arg0.method_2634() === arg0.field_3096) {
        arg0.method_2636(false);
        return;
    }
    const var1 = arg0.method_2179();
    const var2 = arg0.getWorldPosition();
    if (method_4510(var1, var2 as number[])) {
        return;
    }
    (vec3.method_23 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_5584) => number[]) & typeof vec3.method_23)(
        var2 as number[],
        arg2,
        field_5584
    );
    field_5584[0] -= MapConstants.field_952;
    field_5584[2] -= MapConstants.field_952;
    if (var1 === 1) {
        const var3 = (field_5584[0] >> MapConstants.field_939) + field_5573;
        const var4 = (field_5584[2] >> MapConstants.field_939) + field_5573;
        const var5 = var3 + var4 * field_5585;
        if (arg0.method_2634() != field_5586[var5]) {
            arg0.method_2636(true);
            return;
        }
        if (field_5587[var5] > 1) {
            field_5587[var5]--;
            arg0.method_2636(true);
            return;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_952 + (MapConstants.field_952 - 4);
        const var7 = ((field_5584[0] - var6) >> MapConstants.field_939) + field_5573;
        const var8 = ((field_5584[2] - var6) >> MapConstants.field_939) + field_5573;
        const var9 = ((field_5584[0] + var6) >> MapConstants.field_939) + field_5573;
        const var10 = ((field_5584[2] + var6) >> MapConstants.field_939) + field_5573;
        if (!method_4513(arg0.method_2634() as number, var7, var8, var9, var10)) {
            for (let var11 = var7; var11 <= var9; var11++) {
                for (let var12 = var8; var12 <= var10; var12++) {
                    const var13 = var11 + var12 * field_5585;
                    if (arg0.method_2634() === field_5586[var13]) {
                        field_5587[var13]--;
                    }
                }
            }
            arg0.method_2636(true);
            return;
        }
    }
    arg0.method_2636(false);
};

// 780 obf: bootstrap.lr.s
const method_4513 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): boolean => {
    for (let var1 = arg1; var1 <= arg3; var1++) {
        for (let var2 = arg2; var2 <= arg4; var2++) {
            const var3 = var1 + var2 * field_5585;
            if (arg0 === field_5586[var3] && field_5587[var3] <= 1) {
                return true;
            }
        }
    }
    return false;
};
