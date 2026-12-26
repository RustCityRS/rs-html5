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

// 855 obf: bootstrap.buy.W
let method_4731: () => unknown;
// 855 obf: bootstrap.buy.S
let method_4732: (arg0: boolean) => void;
// 855 obf: bootstrap.buy.r
let method_4733: () => void;

// Candidate method: _lsw = setWorldBuild
// Candidate method: _rw = mainLogic

// 855 obf: bootstrap.buy.E
const field_5759 = 128;
// 855 obf: bootstrap.buy.U
let field_5760: {
    // 855 obf: bootstrap._cka
    method_1149: () => unknown;
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
    // 855 obf: bootstrap._bi
    field_129: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    // 855 obf: bootstrap._bj
    js5ResourceProvider: unknown;

    // 855 obf: bootstrap._ckn
    method_1315: () => {
        method_1645: (
            arg0: { getCanvasWidth: () => number; getCanvasHeight: () => number },
            arg1: { method_611: () => unknown; method_616: (arg0: number) => unknown }
        ) => void;
        method_1642: () => unknown;
    };
    // 855 obf: bootstrap._ckv
    sceneManager: {
        method_2373: () => void;
        method_2374: (arg0: CoordGrid, arg1: EffectState) => void;
        method_124: () => void;
        method_1323: () =>
            | { method_1330: () => unknown; method_1328: () => unknown }
            | {
                  method_1328: () => { method_2375: unknown };
                  method_1330: () => { method_1331: unknown };
                  method_2376: () => { method_934: unknown };
              }
            | { method_1330: () => { method_1331: unknown } }
            | { method_2377: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
        mainDraw: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                ready: () => boolean;
                method_2336: (arg0: unknown) => void;
                method_1513: (arg0: Float32Array) => void;
                method_2335: (arg0: Float32Array) => void;
                method_1512: (arg0: Float32Array) => void;
                method_2302: () => number;
            },
            arg3: CoordFine,
            arg4: number,
            arg5: unknown,
            arg6: unknown
        ) => number;
        load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
        method_2378: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
    };
    // 855 obf: bootstrap._cqq
    field_2485: { method_2379: (arg0: null) => void; method_2380: () => void; method_124: () => void; mainDraw: () => void };
    // 855 obf: bootstrap._cqr
    field_2486: { method_2379: (arg0: null) => void; method_2380: () => void; method_124: () => void };
    // 855 obf: bootstrap._cmw
    field_1583: typeof PlayerList;
    // 855 obf: bootstrap._ol
    field_2318: typeof NPCList;
    // 855 obf: bootstrap._cnb
    field_2487: typeof ProjectileList;
    // 855 obf: bootstrap._cnl
    field_2488: typeof HintArrowList;
    // 855 obf: bootstrap._coj
    interfaceManager: { method_2381: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;
    // 855 obf: bootstrap._cne
    field_2490: typeof SpotAnimationList;
    // 855 obf: bootstrap._cnh
    field_2491: typeof HintTrailList;
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1155: () => ServerConnection;
    };
};
// 855 obf: bootstrap.buy.L
let field_5761: ReturnType<typeof field_5760.method_1315>;
// 855 obf: bootstrap.buy.D
const field_5762 = quat4.create();
// 855 obf: bootstrap.buy.K
const field_5763 = new Float32Array(3);
// 855 obf: bootstrap.buy.s
const field_5764 = new Float32Array(3);
// 855 obf: bootstrap.buy.e
const field_5765 = new Float32Array(3);
// 855 obf: bootstrap.buy.d
const field_5766 = new CoordGrid();
// 855 obf: bootstrap.buy.y
const field_5767 = new Float32Array([0, 0, -1]);
// 855 obf: bootstrap.buy.g
const field_5768 = new Float32Array([0, 1, 0]);
// 855 obf: bootstrap.buy.V
const field_5769 = new Float32Array([0, -1, 0]);
// 855 obf: bootstrap.buy.T
const field_5770 = new Float32Array(3);
// 855 obf: bootstrap.buy.H
const field_5771 = 2 * field_5759 + 1;
// 855 obf: bootstrap.buy.F
const field_5772 = new Int32Array(field_5771 * field_5771);
// 855 obf: bootstrap.buy.x
const field_5773 = new Int32Array(field_5771 * field_5771);
// 855 obf: bootstrap.buy.q
const field_5774 = new Int32Array(1e3);
// 855 obf: bootstrap.buy.k
let field_5775 = 0;
// 855 obf: bootstrap.buy.c
let field_5776: EffectState;

// 855 obf: bootstrap.buy.b
let field_5777 = false;

// 855 obf: bootstrap.buy.G
const field_5778 = new ViewCamera();

// 855 obf: bootstrap.buy.R
let field_5779 = false;

// 855 obf: bootstrap.buy.C
let field_5780 = new Camera();

// 855 obf: bootstrap.buy.h
let field_5781 = new Camera({
    // 855 obf: bootstrap.buy._lrz
    field_2482: true
});

// 855 obf: bootstrap.buy.O
// 855 obf: bootstrap.buy
export class MainLogicManager {
    private constructor() {}

    // 855 obf: bootstrap.buy._lro
    static method_2387(): EffectState {
        return field_5776;
    }

    // 855 obf: bootstrap.buy._lrr
    static method_2388(): boolean {
        return field_5777;
    }

    // 855 obf: bootstrap.buy._lrs
    static method_2389(): void {
        field_5777 = !field_5777;
        if (field_5777) {
            const var1 = vec3.create();
            (method_4731() as { method_1513: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1513(var1);
            field_5778.setPosition(var1);
            field_5778.method_1632((method_4731() as { getNear: () => unknown }).getNear());
            field_5778.method_1633((method_4731() as { getDistanceForLOD: () => number }).getDistanceForLOD() * 4);
        }
    }

    // 855 obf: bootstrap.buy._lrv
    static method_2390() {
        return field_5778;
    }

    // 855 obf: bootstrap.buy._lrx
    static method_2391(): boolean {
        return field_5779;
    }

    // 855 obf: bootstrap.buy._lry
    static method_2392() {
        return field_5780;
    }

    // 855 obf: bootstrap.buy._lsb
    static method_2393() {
        return field_5781;
    }

    // 855 obf: bootstrap.buy._lsc
    static method_2394() {
        if (field_5779) {
            return field_5780;
        }
        return field_5781;
    }

    // 855 obf: bootstrap.buy._lse
    static method_2395(arg0: boolean): undefined {
        if (arg0 === field_5779) {
            return;
        }
        if (!arg0) {
            method_4732(false);
        }
        field_5779 = arg0;
        if (field_5779) {
            field_5781.method_2331();
        } else {
            field_5780.method_2331();
        }
    }

    // 855 obf: bootstrap.buy._dzn
    static method_1641(arg0: boolean): void {
        field_5783 = arg0;
    }

    // 855 obf: bootstrap.buy._lsf
    static method_2396(): typeof SplineManager {
        return field_5785;
    }

    // 855 obf: bootstrap.buy._lsg
    static method_2397(arg0: boolean): void {
        const var1 = (field_5760.method_1149() as { method_1150: () => unknown }).method_1150();
        if (var1 !== undefined) {
            (field_5781 as typeof field_5781 & { method_2363: (arg0: unknown, arg1: boolean) => void }).method_2363(var1, false);
            field_5781.method_2316();
        } else {
            field_5781 = new Camera({ field_2482: true });
        }
        field_5779 = arg0;
        if (field_5779) {
            field_5780.method_2305(true);
        }
    }

    // 855 obf: bootstrap.buy._lsi
    static method_2398(): undefined {
        if (field_5779) {
            return;
        }
        if (!field_5781.ready() || !field_5780.ready()) {
            return;
        }
        field_5781.method_1513(field_5763);
        field_5781.method_2335(field_5764);

        field_5780.method_2367(field_5763, field_5764, field_5760.field_1322.method_2287());
        field_5779 = true;
        field_5780.method_2305(true);
    }

    // 855 obf: bootstrap.buy._lsj
    static method_2399(): unknown {
        return field_5786;
    }

    // 855 obf: bootstrap.buy._lsl
    static method_2400(): { x: number; field_1636: number } {
        return field_5787;
    }

    // 855 obf: bootstrap.buy._lsm
    static method_2401(): number {
        return field_5788;
    }

    // 855 obf: bootstrap.buy._lso
    static method_2402(): number {
        return field_5790;
    }

    // 855 obf: bootstrap.buy._lsq
    static method_2403(arg0: number): void {
        field_5790 = arg0;
    }

    // 855 obf: bootstrap.buy._lsr
    static method_2404(arg0: unknown): void {
        field_5792 = arg0;
    }

    // 855 obf: bootstrap.buy._lss
    static method_2405(): boolean {
        return field_5792 !== undefined;
    }

    // 855 obf: bootstrap.buy._lsu
    static method_2406(): number {
        return Math.floor(field_5793);
    }

    // 855 obf: bootstrap.buy._bg
    // 855 obf: bootstrap.buy.X
    static method_1(arg0: {
        // 855 obf: bootstrap._cka
        method_1149: () => unknown;
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._bi
        field_129: { getCanvasWidth: () => number; getCanvasHeight: () => number };
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 855 obf: bootstrap._ckn
        method_1315: () => ClientOptions;
        // 855 obf: bootstrap._ckv
        sceneManager: {
            method_2373: () => void;
            method_2374: (arg0: CoordGrid, arg1: EffectState) => void;
            method_124: () => void;
            method_1323: () =>
                | World
                | {
                      method_1328: () => { method_2375: unknown };
                      method_1330: () => { method_1331: unknown };
                      method_2376: () => { method_934: unknown };
                  }
                | { method_1330: () => { method_1331: unknown } }
                | { method_2377: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
            mainDraw: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    ready: () => boolean;
                    method_2336: (arg0: unknown) => void;
                    method_1513: (arg0: Float32Array) => void;
                    method_2335: (arg0: Float32Array) => void;
                    method_1512: (arg0: Float32Array) => void;
                    method_2302: () => number;
                },
                arg3: CoordFine,
                arg4: number,
                arg5: unknown,
                arg6: unknown
            ) => number;
            load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
            method_2378: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
        };
        // 855 obf: bootstrap._cqq
        field_2485: { method_2379: (arg0: null) => void; method_2380: () => void; method_124: () => void; mainDraw: () => void };
        // 855 obf: bootstrap._cqr
        field_2486: { method_2379: (arg0: null) => void; method_2380: () => void; method_124: () => void };
        // 855 obf: bootstrap._cmw
        field_1583: typeof PlayerList;
        // 855 obf: bootstrap._ol
        field_2318: typeof NPCList;
        // 855 obf: bootstrap._cnb
        field_2487: typeof ProjectileList;
        // 855 obf: bootstrap._cnl
        field_2488: typeof HintArrowList;
        // 855 obf: bootstrap._coj
        interfaceManager: { method_2381: () => { getCurrentWidth: () => number; getCurrentHeight: () => number } };
        // 855 obf: bootstrap._cmt
        field_2489: typeof TransmissionManager;
        // 855 obf: bootstrap._cne
        field_2490: typeof SpotAnimationList;
        // 855 obf: bootstrap._cnh
        field_2491: typeof HintTrailList;
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1155: () => ServerConnection;
        };
    }): void {
        field_5760 = arg0;
        {
            field_5776 = (
                EffectState as ((arg0: {
                    field_129: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };
                    js5ResourceProvider: unknown;
                }) => EffectState) &
                    typeof EffectState
            )({
                field_129: field_5760.field_129,
                js5ResourceProvider: field_5760.js5ResourceProvider
            });
            field_5776.method_611();
            field_5776.method_616(EffectId.field_743);
            field_5776.method_616(EffectId.field_102);
            field_5776.method_616(EffectId.field_710);
            field_5776.method_616(EffectId.field_745);
            field_5776.method_616(EffectId.field_722);
            field_5761 = field_5760.method_1315();
            field_5761.method_1645(field_5760.field_129, field_5776);
        }
    }

    // 855 obf: bootstrap.buy._cag
    static changeMainState(arg0: number, arg1: number): void {
        field_5787 = {
            x: 0,
            field_1636: 0
        };
        if (arg1 === ClientState.field_787 && arg0 !== ClientState.field_788) {
            field_5781 = new Camera({ field_2482: true });
            field_5780 = new Camera();
        }
        if (arg0 === ClientState.field_787) {
            field_5760.sceneManager.method_2373();
            field_5793 = 0;
        }
    }

    // 855 obf: bootstrap.buy._lsw
    static method_2407(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap._bmz
            field_1636: number;
        }
    ): void {
        field_5786 = arg0;
        field_5787 = arg1;
        field_5789 = true;
        (field_5760.field_2485.method_2379 as ((arg0: typeof field_5786) => void) & typeof field_5760.field_2485.method_2379)(field_5786);
        (field_5760.field_2486.method_2379 as ((arg0: typeof field_5786) => void) & typeof field_5760.field_2486.method_2379)(field_5786);
        field_5760.field_2485.method_2380();
        field_5760.field_2486.method_2380();
    }

    // 855 obf: bootstrap.buy._lsx
    static method_2408(): void {
        const var1 = new CoordGrid(0, field_5787.x + field_5788 / 2, field_5787.field_1636 + field_5788 / 2);
        field_5760.sceneManager.method_2374(var1, field_5776);
        field_5793 = 0;
    }

    // 855 obf: bootstrap.buy._lsy
    static method_2409(arg0: CoordFine): CoordFine | null {
        const var1 = (field_5760.method_1149() as { method_1150: () => unknown }).method_1150();
        if (var1 !== undefined) {
            arg0.level = (var1 as typeof var1 & { method_1151: () => number }).method_1151();
        } else {
            arg0.level = 0;
        }
        if (!(method_4731() as { ready: () => unknown }).ready()) {
            return null;
        }
        (method_4731() as { method_2336: (arg0: unknown) => void }).method_2336(arg0.field_1638);
        return arg0;
    }

    // 855 obf: bootstrap.buy._fam
    static method_2218(arg0?: unknown): number {
        return (method_4731() as { method_2218: (arg0: unknown) => number }).method_2218(arg0);
    }

    // 855 obf: bootstrap.buy._lsz
    static method_2410(): number | null {
        const var1 = method_4735();
        if (var1 === null) {
            return null;
        }
        quat4.method_781(field_5768, var1, field_5762);
        quat4.method_322(field_5762, field_5767, field_5763);
        (method_4731() as { method_2208: (arg0: Float32Array<ArrayBuffer>) => void }).method_2208(field_5762);
        quat4.method_322(field_5762, field_5763);
        quat4.method_781(field_5768, -var1, field_5762);
        quat4.method_322(field_5762, field_5763);
        if (field_5763[2] >= 0) {
            field_5763[2] = -field_5763[2];
            field_5763[1] = -field_5763[1];
        }
        return AngleUtils_.method_309(field_5763[1], field_5763[2]);
    }

    // 855 obf: bootstrap.buy._rw
    static method_124(arg0: unknown): void {
        field_5760.sceneManager.method_124();
        field_5760.field_1583.method_124();
        field_5760.field_2318.method_124();
        field_5760.field_2487.method_124();
        field_5760.field_2485.method_124();
        field_5760.field_2486.method_124();
        field_5760.field_2488.method_124();
        if (field_5760.method_1149() !== undefined) {
            const var1 = (field_5760.method_1149() as { method_1150: () => unknown }).method_1150();
            if (!field_5781.ready() && var1 !== undefined) {
                (field_5781 as typeof field_5781 & { method_2363: (arg0: unknown) => void }).method_2363(var1);
            }
        }
        let var2 = undefined;
        let var3 = undefined;
        const var4 = field_5760.sceneManager.method_1323();
        if (var4 !== null) {
            var2 = (var4 as typeof var4 & { method_1330: () => unknown }).method_1330();
            var3 = (var4 as typeof var4 & { method_1328: () => unknown }).method_1328();
        }
        const var5 = method_4731();
        const var6 = field_5760.interfaceManager.method_2381();
        let var7: unknown;
        let var8: unknown;
        if (var6 !== undefined) {
            var7 = var6.getCurrentWidth();
            var8 = var6.getCurrentHeight();
        } else {
            var7 = field_5760.field_129.getCanvasWidth();
            var8 = field_5760.field_129.getCanvasHeight();
        }
        (var5 as { method_356: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_356(
            arg0,
            var2,
            var3,
            var8,
            var7
        );
        if ((var5 as { method_2313: () => unknown }).method_2313()) {
            field_5760.field_2489.method_2382();
        }
    }

    // 855 obf: bootstrap.buy._iu
    static mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        field_5792 = undefined;
        field_5760.field_1583.mainDraw();
        field_5760.field_2318.mainDraw();
        field_5760.field_2485.mainDraw();
        field_5760.field_2487.mainDraw();
        field_5760.field_2490.mainDraw();
        method_4733();
        field_5760.field_2488.mainDraw();
        field_5760.field_2491.mainDraw();
        let var1 = method_4731();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return;
        }
        (var1 as { method_2336: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2336(field_5791.field_1638);
        if (field_5777) {
            var1 = field_5778;
        }
        let var2 = MapConstants.field_722;
        const var3 = (field_5760.method_1149() as { method_1150: () => unknown }).method_1150();
        const var4 = field_5761.method_1642();
        if (var3 !== undefined) {
            const var5 = (var3 as typeof var3 & { method_1838: () => unknown }).method_1838();
            const var6 = (var3 as typeof var3 & { method_1151: () => unknown }).method_1151();
            field_5791.level = var6 as number;
            if ((var5 as number) < MapConstants.field_722 - 1) {
                const var7 = field_5760.sceneManager.method_1323();
                if (var4 === RemoveRoofsOption.field_1900 || field_5783) {
                    var2 = var5 as number;
                } else if (var4 === RemoveRoofsOption.field_1901 && var7 !== null) {
                    const var8 = (var7 as typeof var7 & { method_1328: () => unknown }).method_1328();
                    if (!field_5777) {
                        (var1 as { method_1513: (arg0: Float32Array<ArrayBuffer>) => void }).method_1513(field_5763);
                        (var1 as typeof var1 & { method_2335: (arg0: Float32Array<ArrayBuffer>) => void }).method_2335(field_5764);
                        const var9 = field_5763[0] >> MapConstants.field_1420;
                        const var10 = field_5763[2] >> MapConstants.field_1420;
                        const var11 = field_5764[0] >> MapConstants.field_1420;
                        const var12 = field_5764[2] >> MapConstants.field_1420;
                        let var13: unknown = (var8 as { method_2375: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_2375(
                            var6,
                            var11,
                            var12
                        );
                        if (((var13 as number) & LinkMapConstants.field_1593) !== 0) {
                            var2 = var5 as number;
                        } else {
                            var13 = (var8 as { method_2375: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_2375(
                                var6,
                                var9,
                                var10
                            );
                            if (((var13 as number) & LinkMapConstants.field_1591) !== 0) {
                                if (((var7 as typeof var7 & { method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }; }).method_1330() as { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }).method_1331(3, field_5763[0], field_5763[2], false) > field_5763[1]) {
                                    var2 = var5 as number;
                                }
                            } else if (((var13 as number) & LinkMapConstants.field_1593) !== 0) {
                                (var1 as typeof var1 & { method_1512: (arg0: Float32Array<ArrayBuffer>) => void }).method_1512(field_5765);
                                const var14 = Math.acos(
                                    (
                                        vec3.method_330 as ((arg0: typeof field_5765, arg1: typeof field_5769) => number) &
                                            typeof vec3.method_330
                                    )(field_5765, field_5769)
                                );
                                if (var14 > field_5784) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                        if (var2 > (var5 as number) && ((var1 as typeof var1 & { method_2302: () => number }).method_2302() === CameraState.field_2481 || (var1 as typeof var1 & { method_2302: () => number }).method_2302() === CameraState.field_2476)) {
                            (var1 as typeof var1 & { method_1512: (arg0: Float32Array<ArrayBuffer>) => void }).method_1512(field_5765);
                            const var15 = Math.acos(
                                (
                                    vec3.method_330 as ((arg0: typeof field_5765, arg1: typeof field_5769) => number) &
                                        typeof vec3.method_330
                                )(field_5765, field_5769)
                            );
                            if (var15 > field_5784) {
                                const var16 = { field_2493: var5 };
                                if (((var7 as typeof var7 & { method_2376: () => { method_934: (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown; }; }).method_2376().method_934 as (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown)(field_5763, field_5764, -1, -1, var16)) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                    } else {
                        (var1 as { method_1513: (arg0: Float32Array<ArrayBuffer>) => void }).method_1513(field_5763);
                        const var17 = Math.floor(field_5763[0] / MapConstants.field_1418);
                        const var18 = Math.floor(field_5763[2] / MapConstants.field_1418);
                        const var19: unknown = (
                            var8 as { method_2375: (arg0: unknown, arg1: number, arg2: number) => unknown }
                        ).method_2375(var6, var17, var18);
                        if (((var19 as number) & LinkMapConstants.field_1593) !== 0) {
                            var2 = var5 as number;
                        }
                    }
                }
            }
        }
        field_5793 = (
            field_5760.sceneManager.mainDraw as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof var1,
                arg3_2: typeof field_5791,
                arg4: number,
                arg5: typeof arg2,
                arg6: typeof arg3
            ) => number) &
                typeof field_5760.sceneManager.mainDraw
        )(arg0, arg1, var1, field_5791, var2, arg2, arg3);
        if (field_5789 && field_5793 === 100) {
            const var20 = field_5760.field_1579.method_1155();
            if (var20.method_2383()) {
                const var21 = var20.method_1157(ClientProt.field_1510);
                var20.method_1156(var21);
            }
            field_5789 = false;
        }
    }

    // 855 obf: bootstrap.buy.load
    static load(arg0: unknown, arg1: unknown): void {
        const var1 = (field_5760.method_1149() as { method_1150: () => unknown }).method_1150();
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_2413: (arg0: CoordGrid, arg1: boolean) => void }).method_2413(field_5766, false);
            field_5793 = field_5760.sceneManager.load(arg0, arg1, field_5766, field_5776);
        }
    }

    // 855 obf: bootstrap.buy._isf
    static method_2378(arg0: unknown, arg1: unknown): void {
        if (field_5792 !== undefined) {
            field_5793 = (
                field_5760.sceneManager.method_2378 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2: typeof field_5792,
                    arg3: typeof field_5776
                ) => number) &
                    typeof field_5760.sceneManager.method_2378
            )(arg0, arg1, field_5792, field_5776);
            if (field_5793 >= 100) {
                field_5792 = undefined;
            }
        }
    }

    // 855 obf: bootstrap.buy._ltc
    static method_2411(arg0: unknown, arg1: unknown): number {
        const var1 = field_5760.method_1149();
        let var2 = 0;
        if (var1 !== undefined) {
            const var3 = (var1 as typeof var1 & { method_1150: () => unknown }).method_1150();
            if (var3 !== undefined) {
                var2 = (var3 as typeof var3 & { method_1838: () => number }).method_1838();
            }
        }
        const var4 = field_5760.sceneManager.method_1323();
        if (var4 !== null) {
            return (
                (
                    var4 as typeof var4 & {
                        method_1330: () => { method_1331: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    }
                ).method_1330() as { method_1331: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number }
            ).method_1331(var2, arg0, arg1, true);
        } else {
            return 0;
        }
    }

    // 855 obf: bootstrap.buy._lte
    static method_2412(arg0: unknown, arg1: unknown): boolean {
        const var1 = method_4731();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return false;
        }
        const var2 = field_5760.sceneManager.method_1323();
        if (var2 === null) {
            return false;
        }
        (
            var2 as typeof var2 & { method_2377: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
        ).method_2377(
            field_5791,
            arg0,
            arg1,
            (var1 as { getNear: () => unknown }).getNear(),
            (var1 as { getDistanceForLOD: () => number }).getDistanceForLOD()
        );
        return true;
    }
}

// 855 obf: bootstrap.buy.W
method_4731 = MainLogicManager.method_2394;

// 855 obf: bootstrap.buy.z
let field_5783 = false;

// 855 obf: bootstrap.buy.A
const field_5784 = Math.PI / 8;
// 855 obf: bootstrap.buy.B
const field_5785 = SplineManager;

// 855 obf: bootstrap.buy.S
method_4732 = MainLogicManager.method_2397;

// 855 obf: bootstrap.buy.u
let field_5786: unknown = null;

// 855 obf: bootstrap.buy.J
let field_5787 = {
    // 855 obf: bootstrap.buy.x
    x: 0,
    // 855 obf: bootstrap.buy._bmz
    field_1636: 0
};

// 855 obf: bootstrap.buy.Q
const field_5788 = 168;

// 855 obf: bootstrap.buy.a
let field_5789 = false;
// 855 obf: bootstrap.buy.v
let field_5790: number = DrawOrder.field_2471;

// 855 obf: bootstrap.buy.n
const field_5791 = CoordFine();
// 855 obf: bootstrap.buy.j
let field_5792: unknown = undefined;

// 855 obf: bootstrap.buy.m
let field_5793 = 0;

// 855 obf: bootstrap.buy.o
const method_4735 = MainLogicManager.method_2218;

// 855 obf: bootstrap.buy.r
method_4733 = () => {
    let var1 = undefined;
    const var2 = field_5760.method_1149();
    if (var2 !== undefined) {
        const var3: {
            // 855 obf: bootstrap.getWorldPosition
            getWorldPosition: () => unknown;

            // 855 obf: bootstrap._ful
            method_1151: () => number;

            // 855 obf: bootstrap._wnt
            method_1334: () => unknown;
            // 855 obf: bootstrap._wmg
            field_2492: unknown;

            // 855 obf: bootstrap._uot
            method_1318: () => number;

            // 855 obf: bootstrap._wnb
            method_2384: () => unknown;

            // 855 obf: bootstrap._wnv
            method_2385: (arg0: unknown) => void;

            // 855 obf: bootstrap._wnx
            method_2386: (arg0: boolean) => void;
        } = (
            var2 as typeof var2 & {
                method_1150: () => {
                    // 855 obf: bootstrap.getWorldPosition
                    getWorldPosition: () => unknown;

                    // 855 obf: bootstrap._ful
                    method_1151: () => number;

                    // 855 obf: bootstrap._wnt
                    method_1334: () => unknown;
                    // 855 obf: bootstrap._wmg
                    field_2492: unknown;

                    // 855 obf: bootstrap._uot
                    method_1318: () => number;

                    // 855 obf: bootstrap._wnb
                    method_2384: () => unknown;

                    // 855 obf: bootstrap._wnv
                    method_2385: (arg0: unknown) => void;

                    // 855 obf: bootstrap._wnx
                    method_2386: (arg0: boolean) => void;
                };
            }
        ).method_1150();
        if (var3 !== undefined) {
            var1 = var3.getWorldPosition();
        }
    }
    if (var1 === undefined) {
        return;
    }
    for (let var4 = 0; var4 <= 3; var4++) {
        for (let var5 = 0; var5 < field_5775; var5++) {
            field_5772[field_5774[var5]] = 0;
        }
        field_5775 = 0;
        for (
            let var6 = field_5760.field_1583.getFirst() as {
                // 855 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 855 obf: bootstrap._ful
                method_1151: () => number;

                // 855 obf: bootstrap._wnt
                method_1334: () => unknown;
                // 855 obf: bootstrap._wmg
                field_2492: unknown;

                // 855 obf: bootstrap._uot
                method_1318: () => number;

                // 855 obf: bootstrap._wnb
                method_2384: () => unknown;

                // 855 obf: bootstrap._wnv
                method_2385: (arg0: unknown) => void;

                // 855 obf: bootstrap._wnx
                method_2386: (arg0: boolean) => void;
            };
            var6 !== undefined;
            var6 = field_5760.field_1583.getNext() as {
                // 855 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 855 obf: bootstrap._ful
                method_1151: () => number;

                // 855 obf: bootstrap._wnt
                method_1334: () => unknown;
                // 855 obf: bootstrap._wmg
                field_2492: unknown;

                // 855 obf: bootstrap._uot
                method_1318: () => number;

                // 855 obf: bootstrap._wnb
                method_2384: () => unknown;

                // 855 obf: bootstrap._wnv
                method_2385: (arg0: unknown) => void;

                // 855 obf: bootstrap._wnx
                method_2386: (arg0: boolean) => void;
            }
        ) {
            method_4737(var6, var4, var1);
        }
        for (
            let var7 = field_5760.field_2318.getFirst() as {
                // 855 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 855 obf: bootstrap._ful
                method_1151: () => number;

                // 855 obf: bootstrap._wnt
                method_1334: () => unknown;
                // 855 obf: bootstrap._wmg
                field_2492: unknown;

                // 855 obf: bootstrap._uot
                method_1318: () => number;

                // 855 obf: bootstrap._wnb
                method_2384: () => unknown;

                // 855 obf: bootstrap._wnv
                method_2385: (arg0: unknown) => void;

                // 855 obf: bootstrap._wnx
                method_2386: (arg0: boolean) => void;
            };
            var7 !== undefined;
            var7 = field_5760.field_2318.getNext() as {
                // 855 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 855 obf: bootstrap._ful
                method_1151: () => number;

                // 855 obf: bootstrap._wnt
                method_1334: () => unknown;
                // 855 obf: bootstrap._wmg
                field_2492: unknown;

                // 855 obf: bootstrap._uot
                method_1318: () => number;

                // 855 obf: bootstrap._wnb
                method_2384: () => unknown;

                // 855 obf: bootstrap._wnv
                method_2385: (arg0: unknown) => void;

                // 855 obf: bootstrap._wnx
                method_2386: (arg0: boolean) => void;
            }
        ) {
            method_4737(var7, var4, var1);
        }
        for (
            let var8 = field_5760.field_1583.getFirst() as {
                // 855 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 855 obf: bootstrap._ful
                method_1151: () => number;

                // 855 obf: bootstrap._wnt
                method_1334: () => unknown;
                // 855 obf: bootstrap._wmg
                field_2492: unknown;

                // 855 obf: bootstrap._uot
                method_1318: () => number;

                // 855 obf: bootstrap._wnb
                method_2384: () => unknown;

                // 855 obf: bootstrap._wnv
                method_2385: (arg0: unknown) => void;

                // 855 obf: bootstrap._wnx
                method_2386: (arg0: boolean) => void;
            };
            var8 !== undefined;
            var8 = field_5760.field_1583.getNext() as {
                // 855 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 855 obf: bootstrap._ful
                method_1151: () => number;

                // 855 obf: bootstrap._wnt
                method_1334: () => unknown;
                // 855 obf: bootstrap._wmg
                field_2492: unknown;

                // 855 obf: bootstrap._uot
                method_1318: () => number;

                // 855 obf: bootstrap._wnb
                method_2384: () => unknown;

                // 855 obf: bootstrap._wnv
                method_2385: (arg0: unknown) => void;

                // 855 obf: bootstrap._wnx
                method_2386: (arg0: boolean) => void;
            }
        ) {
            method_4738(var8, var4, var1);
        }
        for (
            let var9 = field_5760.field_2318.getFirst() as {
                // 855 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 855 obf: bootstrap._ful
                method_1151: () => number;

                // 855 obf: bootstrap._wnt
                method_1334: () => unknown;
                // 855 obf: bootstrap._wmg
                field_2492: unknown;

                // 855 obf: bootstrap._uot
                method_1318: () => number;

                // 855 obf: bootstrap._wnb
                method_2384: () => unknown;

                // 855 obf: bootstrap._wnv
                method_2385: (arg0: unknown) => void;

                // 855 obf: bootstrap._wnx
                method_2386: (arg0: boolean) => void;
            };
            var9 !== undefined;
            var9 = field_5760.field_2318.getNext() as {
                // 855 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 855 obf: bootstrap._ful
                method_1151: () => number;

                // 855 obf: bootstrap._wnt
                method_1334: () => unknown;
                // 855 obf: bootstrap._wmg
                field_2492: unknown;

                // 855 obf: bootstrap._uot
                method_1318: () => number;

                // 855 obf: bootstrap._wnb
                method_2384: () => unknown;

                // 855 obf: bootstrap._wnv
                method_2385: (arg0: unknown) => void;

                // 855 obf: bootstrap._wnx
                method_2386: (arg0: boolean) => void;
            }
        ) {
            method_4738(var9, var4, var1);
        }
    }
};

// 855 obf: bootstrap.buy.M
const method_4736 = (arg0: number, arg1: number[]): boolean => {
    if ((arg0 & 1) === 0) {
        if ((arg1[0] & MapConstants.field_1432) !== 0 || (arg1[2] & MapConstants.field_1432) !== 0) {
            return true;
        }
    } else if ((arg1[0] & MapConstants.field_1432) !== MapConstants.field_1433 || (arg1[2] & MapConstants.field_1432) !== MapConstants.field_1433) {
        return true;
    }

    return false;
};

// 855 obf: bootstrap.buy.i
const method_4737 = (
    arg0: {
        // 855 obf: bootstrap._ful
        method_1151: () => number;

        // 855 obf: bootstrap._wnt
        method_1334: () => unknown;
        // 855 obf: bootstrap._wmg
        field_2492: unknown;

        // 855 obf: bootstrap._uot
        method_1318: () => number;

        // 855 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;

        // 855 obf: bootstrap._wnb
        method_2384: () => unknown;

        // 855 obf: bootstrap._wnv
        method_2385: (arg0: unknown) => void;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1151() !== arg1) {
        return;
    }
    if (arg0.method_1334() === arg0.field_2492) {
        return;
    }
    const var1 = arg0.method_1318();
    const var2 = arg0.getWorldPosition();
    if (method_4736(var1, var2 as number[])) {
        return;
    }
    if (arg0.method_2384()) {
        return;
    }
    (vec3.method_325 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_5770) => number[]) & typeof vec3.method_325)(
        var2 as number[],
        arg2,
        field_5770
    );
    field_5770[0] -= MapConstants.field_1433;
    field_5770[2] -= MapConstants.field_1433;
    if (var1 === 1) {
        const var3 = (field_5770[0] >> MapConstants.field_1420) + field_5759;
        const var4 = (field_5770[2] >> MapConstants.field_1420) + field_5759;
        if (var3 < 0 || var3 > field_5771 || var4 < 0 || var4 > field_5771) {
            arg0.method_2385(arg0.field_2492);
            return;
        }
        const var5 = var3 + var4 * field_5771;
        if ((arg0.method_1334() as number) > field_5772[var5]) {
            field_5772[var5] = arg0.method_1334() as number;
            field_5773[var5] = 1;
            field_5774[field_5775++] = var5;
        } else if (arg0.method_1334() === field_5772[var5]) {
            field_5773[var5]++;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_1433 + 60;
        const var7 = ((field_5770[0] - var6) >> MapConstants.field_1420) + field_5759;
        const var8 = ((field_5770[2] - var6) >> MapConstants.field_1420) + field_5759;
        const var9 = ((field_5770[0] + var6) >> MapConstants.field_1420) + field_5759;
        const var10 = ((field_5770[2] + var6) >> MapConstants.field_1420) + field_5759;
        if (var7 < 0 || var9 > field_5771 || var8 < 0 || var10 > field_5771) {
            arg0.method_2385(arg0.field_2492);
            return;
        }
        for (let var11 = var7; var11 <= var9; var11++) {
            for (let var12 = var8; var12 <= var10; var12++) {
                const var13 = var11 + var12 * field_5771;
                if ((arg0.method_1334() as number) > field_5772[var13]) {
                    field_5772[var13] = arg0.method_1334() as number;
                    field_5773[var13] = 1;
                    field_5774[field_5775++] = var13;
                } else if (arg0.method_1334() === field_5772[var13]) {
                    field_5773[var13]++;
                }
            }
        }
    }
};

// 855 obf: bootstrap.buy.P
const method_4738 = (
    arg0: {
        // 855 obf: bootstrap._ful
        method_1151: () => number;

        // 855 obf: bootstrap._wnt
        method_1334: () => unknown;
        // 855 obf: bootstrap._wmg
        field_2492: unknown;

        // 855 obf: bootstrap._wnx
        method_2386: (arg0: boolean) => void;

        // 855 obf: bootstrap._uot
        method_1318: () => number;

        // 855 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;

        // 855 obf: bootstrap._wnb
        method_2384: () => unknown;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1151() !== arg1) {
        return;
    }
    if (arg0.method_1334() === arg0.field_2492) {
        arg0.method_2386(false);
        return;
    }
    const var1 = arg0.method_1318();
    const var2 = arg0.getWorldPosition();
    if (method_4736(var1, var2 as number[])) {
        return;
    }
    if (arg0.method_2384()) {
        return;
    }
    (vec3.method_325 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_5770) => number[]) & typeof vec3.method_325)(
        var2 as number[],
        arg2,
        field_5770
    );
    field_5770[0] -= MapConstants.field_1433;
    field_5770[2] -= MapConstants.field_1433;
    if (var1 === 1) {
        const var3 = (field_5770[0] >> MapConstants.field_1420) + field_5759;
        const var4 = (field_5770[2] >> MapConstants.field_1420) + field_5759;
        const var5 = var3 + var4 * field_5771;
        if (arg0.method_1334() != field_5772[var5]) {
            arg0.method_2386(true);
            return;
        }
        if (field_5773[var5] > 1) {
            field_5773[var5]--;
            arg0.method_2386(true);
            return;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_1433 + (MapConstants.field_1433 - 4);
        const var7 = ((field_5770[0] - var6) >> MapConstants.field_1420) + field_5759;
        const var8 = ((field_5770[2] - var6) >> MapConstants.field_1420) + field_5759;
        const var9 = ((field_5770[0] + var6) >> MapConstants.field_1420) + field_5759;
        const var10 = ((field_5770[2] + var6) >> MapConstants.field_1420) + field_5759;
        if (!method_4739(arg0.method_1334() as number, var7, var8, var9, var10)) {
            for (let var11 = var7; var11 <= var9; var11++) {
                for (let var12 = var8; var12 <= var10; var12++) {
                    const var13 = var11 + var12 * field_5771;
                    if (arg0.method_1334() === field_5772[var13]) {
                        field_5773[var13]--;
                    }
                }
            }
            arg0.method_2386(true);
            return;
        }
    }
    arg0.method_2386(false);
};

// 855 obf: bootstrap.buy.t
const method_4739 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): boolean => {
    for (let var1 = arg1; var1 <= arg3; var1++) {
        for (let var2 = arg2; var2 <= arg4; var2++) {
            const var3 = var1 + var2 * field_5771;
            if (arg0 === field_5772[var3] && field_5773[var3] <= 1) {
                return true;
            }
        }
    }
    return false;
};
