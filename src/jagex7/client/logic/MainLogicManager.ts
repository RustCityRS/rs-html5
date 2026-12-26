import type { ClientOptions } from '../../game/runetek5/clientoptions/ClientOptions';
import type { World } from '../../game/runetek5/scene/World';
import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { class_28 } from '../../unidentified/class_28';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { GameStateManager } from '../GameStateManager';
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
import { class_15 } from '../../unidentified/class_15';
import { ClientState } from '../ClientState';

// 783 obf: bootstrap.dr.C
let method_4855: () => unknown;
// 783 obf: bootstrap.dr.A
let method_4856: (arg0: boolean) => void;
// 783 obf: bootstrap.dr.o
let method_4857: () => void;

// Candidate method: _lel = setWorldBuild

// 783 obf: bootstrap.dr.D
const field_6079 = 128;
// 783 obf: bootstrap.dr.W
let field_6080: {
    // 783 obf: bootstrap._cjd
    method_1744: () => unknown;
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;

    // 783 obf: bootstrap._cjs
    method_2660: () => boolean;
    // 783 obf: bootstrap._bh
    field_159: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    // 783 obf: bootstrap._bi
    js5ResourceProvider: unknown;

    // 783 obf: bootstrap._cjm
    method_2116: () => {
        method_1589: (
            arg0: { getCanvasWidth: () => number; getCanvasHeight: () => number },
            arg1: { method_1049: () => unknown; method_641: (arg0: number) => unknown }
        ) => void;
        method_1584: () => unknown;
    };
    // 783 obf: bootstrap._cjz
    sceneManager: {
        method_3547: () => void;
        method_3548: (arg0: CoordGrid, arg1: EffectState) => void;
        method_698: () => void;
        method_1745: () =>
            | { method_1671: () => unknown; method_1669: () => unknown }
            | {
                  method_1669: () => { method_2198: unknown };
                  method_1671: () => { method_1672: unknown };
                  method_2437: () => { method_1253: unknown };
              }
            | { method_1671: () => { method_1672: unknown } }
            | { method_3549: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
        mainDraw: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                ready: () => boolean;
                method_1728: (arg0: unknown) => void;
                method_742: (arg0: Float32Array) => void;
                method_1681: (arg0: Float32Array) => void;
                method_741: (arg0: Float32Array) => void;
                method_1680: () => number;
            },
            arg3: CoordFine,
            arg4: number,
            arg5: unknown,
            arg6: unknown
        ) => number;
        load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
        method_644: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
    };
    // 783 obf: bootstrap._cpo
    field_3554: { method_3550: (arg0: null) => void; method_3551: () => void; method_698: () => void; mainDraw: () => void };
    // 783 obf: bootstrap._cpq
    field_3233: { method_3550: (arg0: null) => void; method_3551: () => void; method_698: () => void };
    // 783 obf: bootstrap._clx
    field_2702: typeof PlayerList;
    // 783 obf: bootstrap._od
    field_2701: typeof NPCList;
    // 783 obf: bootstrap._cmc
    field_3234: typeof ProjectileList;
    // 783 obf: bootstrap._cmn
    field_3509: typeof HintArrowList;
    // 783 obf: bootstrap._ckj
    field_1694: { method_1747: () => { getCurrentWidth: () => number; getCurrentHeight: () => number }; method_3552: () => void };
    // 783 obf: bootstrap._cmh
    field_3000: typeof SpotAnimationList;
    // 783 obf: bootstrap._cmk
    field_3510: typeof HintTrailList;
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2258: () => ServerConnection;
    };
};
// 783 obf: bootstrap.dr.K
let field_6081: ReturnType<typeof field_6080.method_2116>;
// 783 obf: bootstrap.dr.B
const field_6082 = quat4.create();
// 783 obf: bootstrap.dr.I
const field_6083 = new Float32Array(3);
// 783 obf: bootstrap.dr.q
const field_6084 = new Float32Array(3);
// 783 obf: bootstrap.dr.d
const field_6085 = new Float32Array(3);
// 783 obf: bootstrap.dr.c
const field_6086 = new CoordGrid();
// 783 obf: bootstrap.dr.y
const field_6087 = new Float32Array([0, 0, -1]);
// 783 obf: bootstrap.dr.e
const field_6088 = new Float32Array([0, 1, 0]);
// 783 obf: bootstrap.dr.U
const field_6089 = new Float32Array([0, -1, 0]);
// 783 obf: bootstrap.dr.T
const field_6090 = new Float32Array(3);
// 783 obf: bootstrap.dr.G
const field_6091 = 2 * field_6079 + 1;
// 783 obf: bootstrap.dr.E
const field_6092 = new Int32Array(field_6091 * field_6091);
// 783 obf: bootstrap.dr.t
const field_6093 = new Int32Array(field_6091 * field_6091);
// 783 obf: bootstrap.dr.n
const field_6094 = new Int32Array(1e3);
// 783 obf: bootstrap.dr.i
let field_6095 = 0;
// 783 obf: bootstrap.dr.P
let field_6096: EffectState;

// 783 obf: bootstrap.dr.L
let field_6097 = false;

// 783 obf: bootstrap.dr.F
const field_6098 = new ViewCamera();

// 783 obf: bootstrap.dr.S
let field_6099 = false;

// 783 obf: bootstrap.dr.z
let field_6100 = new Camera_();

// 783 obf: bootstrap.dr.f
let field_6101 = new Camera_({
    // 783 obf: bootstrap.dr._ldq
    field_3731: true
});

// 783 obf: bootstrap.dr.O
// 783 obf: bootstrap.dr
export class MainLogicManager {
    private constructor() {}

    // 783 obf: bootstrap.dr._ldh
    static method_2665(): EffectState {
        return field_6096;
    }

    // 783 obf: bootstrap.dr._ldi
    static method_2666(): boolean {
        return field_6097;
    }

    // 783 obf: bootstrap.dr._ldj
    static method_2254(): void {
        field_6097 = !field_6097;
        if (field_6097) {
            const var1 = vec3.create();
            (method_4855() as { method_742: (arg0: Float32Array<ArrayBufferLike>) => void }).method_742(var1);
            field_6098.setPosition(var1);
            field_6098.method_747((method_4855() as { getNear: () => unknown }).getNear());
            field_6098.method_748((method_4855() as { getDistanceForLOD: () => number }).getDistanceForLOD() * 4);
        }
    }

    // 783 obf: bootstrap.dr._ldl
    static method_2667() {
        return field_6098;
    }

    // 783 obf: bootstrap.dr._ldn
    static method_1704(): boolean {
        return field_6099;
    }

    // 783 obf: bootstrap.dr._ldo
    static method_1712() {
        return field_6100;
    }

    // 783 obf: bootstrap.dr._lds
    static method_1682() {
        return field_6101;
    }

    // 783 obf: bootstrap.dr._ldt
    static method_1679() {
        if (field_6099) {
            return field_6100;
        }
        return field_6101;
    }

    // 783 obf: bootstrap.dr._ldv
    static method_1705(arg0: boolean): undefined {
        if (arg0 === field_6099) {
            return;
        }
        if (!arg0) {
            method_4856(false);
        }
        field_6099 = arg0;
        if (field_6099) {
            field_6101.method_3532();
        } else {
            field_6100.method_3532();
        }
    }

    // 783 obf: bootstrap.dr._dxj
    static method_1583(arg0: boolean): void {
        field_6103 = arg0;
    }

    // 783 obf: bootstrap.dr._ldw
    static method_1707(): typeof SplineManager {
        return field_6105;
    }

    // 783 obf: bootstrap.dr._ldx
    static method_1701(arg0: boolean): void {
        const var1 = (field_6080.method_1744() as { method_1748: () => unknown }).method_1748();
        if (var1 !== undefined) {
            (field_6101 as typeof field_6101 & { method_3540: (arg0: unknown, arg1: boolean) => void }).method_3540(var1, false);
            field_6101.method_1743();
        } else {
            field_6101 = new Camera_({ field_3731: true });
        }
        field_6099 = arg0;
        if (field_6099) {
            field_6100.method_3528(true);
        }
    }

    // 783 obf: bootstrap.dr._ldz
    static method_1706(): undefined {
        if (field_6099) {
            return;
        }
        if (!field_6101.ready() || !field_6100.ready()) {
            return;
        }
        field_6101.method_742(field_6083);
        field_6101.method_1681(field_6084);

        field_6100.method_3541(field_6083, field_6084, field_6080.field_1693.method_1746());
        field_6099 = true;
        field_6100.method_3528(true);
    }

    // 783 obf: bootstrap.dr._lea
    static method_2241(): unknown {
        return field_6106;
    }

    // 783 obf: bootstrap.dr._leb
    static method_1702(): { x: number; field_1784: number } {
        return field_6107;
    }

    // 783 obf: bootstrap.dr._led
    static method_3553(): number {
        return field_6108;
    }

    // 783 obf: bootstrap.dr._lee
    static method_2499(): number {
        return field_6110;
    }

    // 783 obf: bootstrap.dr._leg
    static method_3554(arg0: number): void {
        field_6110 = arg0;
    }

    // 783 obf: bootstrap.dr._leh
    static method_3555(arg0: unknown): void {
        field_6112 = arg0;
    }

    // 783 obf: bootstrap.dr._lej
    static method_3398(): boolean {
        return field_6112 !== undefined;
    }

    // 783 obf: bootstrap.dr._lek
    static method_3399(): number {
        return Math.floor(field_6113);
    }

    // 783 obf: bootstrap.dr._bg
    // 783 obf: bootstrap.dr.V
    static method_1(arg0: {
        // 783 obf: bootstrap._cjd
        method_1744: () => unknown;
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;

        // 783 obf: bootstrap._cjs
        method_2660: () => boolean;
        // 783 obf: bootstrap._bh
        field_159: { getCanvasWidth: () => number; getCanvasHeight: () => number };
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 783 obf: bootstrap._cjm
        method_2116: () => ClientOptions;
        // 783 obf: bootstrap._cjz
        sceneManager: {
            method_3547: () => void;
            method_3548: (arg0: CoordGrid, arg1: EffectState) => void;
            method_698: () => void;
            method_1745: () =>
                | World
                | {
                      method_1669: () => { method_2198: unknown };
                      method_1671: () => { method_1672: unknown };
                      method_2437: () => { method_1253: unknown };
                  }
                | { method_1671: () => { method_1672: unknown } }
                | { method_3549: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void };
            mainDraw: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    ready: () => boolean;
                    method_1728: (arg0: unknown) => void;
                    method_742: (arg0: Float32Array) => void;
                    method_1681: (arg0: Float32Array) => void;
                    method_741: (arg0: Float32Array) => void;
                    method_1680: () => number;
                },
                arg3: CoordFine,
                arg4: number,
                arg5: unknown,
                arg6: unknown
            ) => number;
            load: (arg0: unknown, arg1: unknown, arg2: CoordGrid, arg3: EffectState) => number;
            method_644: (arg0: unknown, arg1: unknown, arg2: undefined, arg3: EffectState) => number;
        };
        // 783 obf: bootstrap._cpo
        field_3554: { method_3550: (arg0: null) => void; method_3551: () => void; method_698: () => void; mainDraw: () => void };
        // 783 obf: bootstrap._cpq
        field_3233: { method_3550: (arg0: null) => void; method_3551: () => void; method_698: () => void };
        // 783 obf: bootstrap._clx
        field_2702: typeof PlayerList;
        // 783 obf: bootstrap._od
        field_2701: typeof NPCList;
        // 783 obf: bootstrap._cmc
        field_3234: typeof ProjectileList;
        // 783 obf: bootstrap._cmn
        field_3509: typeof HintArrowList;
        // 783 obf: bootstrap._ckj
        field_1694: { method_1747: () => { getCurrentWidth: () => number; getCurrentHeight: () => number }; method_3552: () => void };
        // 783 obf: bootstrap._cmh
        field_3000: typeof SpotAnimationList;
        // 783 obf: bootstrap._cmk
        field_3510: typeof HintTrailList;
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2258: () => ServerConnection;
        };
    }): void {
        field_6080 = arg0;
        if (field_6080.method_2660()) {
            field_6096 = (
                EffectState as ((arg0: {
                    field_159: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };
                    js5ResourceProvider: unknown;
                }) => EffectState) &
                    typeof EffectState
            )({
                field_159: field_6080.field_159,
                js5ResourceProvider: field_6080.js5ResourceProvider
            });
            field_6096.method_1049();
            field_6096.method_641(EffectId.field_371);
            field_6096.method_641(EffectId.field_150);
            field_6096.method_641(EffectId.field_375);
            field_6096.method_641(EffectId.field_374);
            field_6096.method_641(EffectId.field_373);
            field_6081 = field_6080.method_2116();
            field_6081.method_1589(field_6080.field_159, field_6096);
        }
    }

    // 783 obf: bootstrap.dr._cag
    static method_2501(arg0: number, arg1: number): void {
        field_6107 = {
            x: 0,
            field_1784: 0
        };
        if (arg1 === ClientState.field_3067 && arg0 !== ClientState.field_3068) {
            field_6101 = new Camera_({ field_3731: true });
            field_6100 = new Camera_();
        }
        if (arg0 === ClientState.field_3067) {
            field_6080.sceneManager.method_3547();
            field_6113 = 0;
        }
    }

    // 783 obf: bootstrap.dr._lel
    static method_3556(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap._bmu
            field_1784: number;
        }
    ): void {
        field_6106 = arg0;
        field_6107 = arg1;
        field_6109 = true;
        (field_6080.field_3554.method_3550 as ((arg0: typeof field_6106) => void) & typeof field_6080.field_3554.method_3550)(field_6106);
        (field_6080.field_3233.method_3550 as ((arg0: typeof field_6106) => void) & typeof field_6080.field_3233.method_3550)(field_6106);
        field_6080.field_3554.method_3551();
        field_6080.field_3233.method_3551();
    }

    // 783 obf: bootstrap.dr._lep
    static method_3557(): void {
        const var1 = new CoordGrid(0, field_6107.x + field_6108 / 2, field_6107.field_1784 + field_6108 / 2);
        field_6080.sceneManager.method_3548(var1, field_6096);
        field_6113 = 0;
    }

    // 783 obf: bootstrap.dr._ler
    static method_3558(arg0: CoordFine): CoordFine | null {
        const var1 = (field_6080.method_1744() as { method_1748: () => unknown }).method_1748();
        if (var1 !== undefined) {
            arg0.level = (var1 as typeof var1 & { method_1628: () => number }).method_1628();
        } else {
            arg0.level = 0;
        }
        if (!(method_4855() as { ready: () => unknown }).ready()) {
            return null;
        }
        (method_4855() as { method_1728: (arg0: unknown) => void }).method_1728(arg0.field_1452);
        return arg0;
    }

    // 783 obf: bootstrap.dr._eyf
    static method_3525(arg0?: unknown): number {
        return (method_4855() as { method_3525: (arg0: unknown) => number }).method_3525(arg0);
    }

    // 783 obf: bootstrap.dr._leu
    static method_3559(): number | null {
        const var1 = method_4859();
        if (var1 === null) {
            return null;
        }
        quat4.method_626(field_6088, var1, field_6082);
        quat4.method_594(field_6082, field_6087, field_6083);
        (method_4855() as { method_1685: (arg0: Float32Array<ArrayBuffer>) => void }).method_1685(field_6082);
        quat4.method_594(field_6082, field_6083);
        quat4.method_626(field_6088, -var1, field_6082);
        quat4.method_594(field_6082, field_6083);
        if (field_6083[2] >= 0) {
            field_6083[2] = -field_6083[2];
            field_6083[1] = -field_6083[1];
        }
        return AngleUtils_.method_1324(field_6083[1], field_6083[2]);
    }

    // 783 obf: bootstrap.dr._rq
    static method_698(arg0: unknown): void {
        field_6080.sceneManager.method_698();
        field_6080.field_2702.method_698();
        field_6080.field_2701.method_698();
        field_6080.field_3234.method_698();
        field_6080.field_3554.method_698();
        field_6080.field_3233.method_698();
        field_6080.field_3509.method_698();
        if (field_6080.method_1744() !== undefined) {
            const var1 = (field_6080.method_1744() as { method_1748: () => unknown }).method_1748();
            if (!field_6101.ready() && var1 !== undefined) {
                (field_6101 as typeof field_6101 & { method_3540: (arg0: unknown) => void }).method_3540(var1);
            }
        }
        let var2 = undefined;
        let var3 = undefined;
        const var4 = field_6080.sceneManager.method_1745();
        if (var4 !== null) {
            var2 = (var4 as typeof var4 & { method_1671: () => unknown }).method_1671();
            var3 = (var4 as typeof var4 & { method_1669: () => unknown }).method_1669();
        }
        const var5 = method_4855();
        const var6 = field_6080.field_1694.method_1747();
        let var7: unknown;
        let var8: unknown;
        if (var6 !== undefined) {
            var7 = var6.getCurrentWidth();
            var8 = var6.getCurrentHeight();
        } else {
            var7 = field_6080.field_159.getCanvasWidth();
            var8 = field_6080.field_159.getCanvasHeight();
        }
        (var5 as { method_1497: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void }).method_1497(
            arg0,
            var2,
            var3,
            var8,
            var7
        );
        if ((var5 as { method_3530: () => unknown }).method_3530()) {
            field_6080.field_1694.method_3552();
        }
    }

    // 783 obf: bootstrap.dr._io
    static mainDraw(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown): undefined {
        field_6112 = undefined;
        field_6080.field_2702.mainDraw();
        field_6080.field_2701.mainDraw();
        field_6080.field_3554.mainDraw();
        field_6080.field_3234.mainDraw();
        field_6080.field_3000.mainDraw();
        method_4857();
        field_6080.field_3509.mainDraw();
        field_6080.field_3510.mainDraw();
        let var1 = method_4855();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return;
        }
        (var1 as { method_1728: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1728(field_6111.field_1452);
        if (field_6097) {
            var1 = field_6098;
        }
        let var2 = MapConstants.field_373;
        const var3 = (field_6080.method_1744() as { method_1748: () => unknown }).method_1748();
        const var4 = field_6081.method_1584();
        if (var3 !== undefined) {
            const var5 = (var3 as typeof var3 & { method_1656: () => unknown }).method_1656();
            const var6 = (var3 as typeof var3 & { method_1628: () => unknown }).method_1628();
            field_6111.level = var6 as number;
            if ((var5 as number) < MapConstants.field_373 - 1) {
                const var7 = field_6080.sceneManager.method_1745();
                if (var4 === RemoveRoofsOption.field_1466 || field_6103) {
                    var2 = var5 as number;
                } else if (var4 === RemoveRoofsOption.field_1467 && var7 !== null) {
                    const var8 = (var7 as typeof var7 & { method_1669: () => unknown }).method_1669();
                    if (!field_6097) {
                        (var1 as { method_742: (arg0: Float32Array<ArrayBuffer>) => void }).method_742(field_6083);
                        (var1 as typeof var1 & { method_1681: (arg0: Float32Array<ArrayBuffer>) => void }).method_1681(field_6084);
                        const var9 = field_6083[0] >> MapConstants.field_1588;
                        const var10 = field_6083[2] >> MapConstants.field_1588;
                        const var11 = field_6084[0] >> MapConstants.field_1588;
                        const var12 = field_6084[2] >> MapConstants.field_1588;
                        let var13: unknown = (var8 as { method_2198: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_2198(
                            var6,
                            var11,
                            var12
                        );
                        if (((var13 as number) & LinkMapConstants.field_2256) !== 0) {
                            var2 = var5 as number;
                        } else {
                            var13 = (var8 as { method_2198: (arg0: unknown, arg1: number, arg2: number) => unknown }).method_2198(
                                var6,
                                var9,
                                var10
                            );
                            if (((var13 as number) & LinkMapConstants.field_2254) !== 0) {
                                if (((var7 as typeof var7 & { method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }; }).method_1671() as { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number; }).method_1672(3, field_6083[0], field_6083[2], false) > field_6083[1]) {
                                    var2 = var5 as number;
                                }
                            } else if (((var13 as number) & LinkMapConstants.field_2256) !== 0) {
                                (var1 as typeof var1 & { method_741: (arg0: Float32Array<ArrayBuffer>) => void }).method_741(field_6085);
                                const var14 = Math.acos(
                                    (
                                        vec3.method_602 as ((arg0: typeof field_6085, arg1: typeof field_6089) => number) &
                                            typeof vec3.method_602
                                    )(field_6085, field_6089)
                                );
                                if (var14 > field_6104) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                        if (var2 > (var5 as number) && ((var1 as typeof var1 & { method_1680: () => number }).method_1680() === CameraState.field_1658 || (var1 as typeof var1 & { method_1680: () => number }).method_1680() === CameraState.field_1653)) {
                            (var1 as typeof var1 & { method_741: (arg0: Float32Array<ArrayBuffer>) => void }).method_741(field_6085);
                            const var15 = Math.acos(
                                (
                                    vec3.method_602 as ((arg0: typeof field_6085, arg1: typeof field_6089) => number) &
                                        typeof vec3.method_602
                                )(field_6085, field_6089)
                            );
                            if (var15 > field_6104) {
                                const var16 = { field_2339: var5 };
                                if (((var7 as typeof var7 & { method_2437: () => { method_1253: (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown; }; }).method_2437().method_1253 as (arg0: Float32Array<ArrayBuffer>, arg1: Float32Array<ArrayBuffer>, arg2: number, arg3: number, arg4: unknown) => unknown)(field_6083, field_6084, -1, -1, var16)) {
                                    var2 = var5 as number;
                                }
                            }
                        }
                    } else {
                        (var1 as { method_742: (arg0: Float32Array<ArrayBuffer>) => void }).method_742(field_6083);
                        const var17 = Math.floor(field_6083[0] / MapConstants.field_1586);
                        const var18 = Math.floor(field_6083[2] / MapConstants.field_1586);
                        const var19: unknown = (
                            var8 as { method_2198: (arg0: unknown, arg1: number, arg2: number) => unknown }
                        ).method_2198(var6, var17, var18);
                        if (((var19 as number) & LinkMapConstants.field_2256) !== 0) {
                            var2 = var5 as number;
                        }
                    }
                }
            }
        }
        field_6113 = (
            field_6080.sceneManager.mainDraw as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof var1,
                arg3_2: typeof field_6111,
                arg4: number,
                arg5: typeof arg2,
                arg6: typeof arg3
            ) => number) &
                typeof field_6080.sceneManager.mainDraw
        )(arg0, arg1, var1, field_6111, var2, arg2, arg3);
        if (field_6109 && field_6113 === 100) {
            const var20 = field_6080.field_2649.method_2258();
            if (var20.method_2259()) {
                const var21 = var20.method_2172(ClientProt.field_2446);
                var20.method_2173(var21);
            }
            field_6109 = false;
        }
    }

    // 783 obf: bootstrap.dr.load
    static load(arg0: unknown, arg1: number): void {
        const var1 = (field_6080.method_1744() as { method_1748: () => unknown }).method_1748();
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_2250: (arg0: CoordGrid, arg1: boolean) => void }).method_2250(field_6086, false);
            field_6113 = field_6080.sceneManager.load(arg0, arg1, field_6086, field_6096);
        }
    }

    // 783 obf: bootstrap.dr._ihe
    static method_644(arg0: unknown, arg1: unknown): void {
        if (field_6112 !== undefined) {
            field_6113 = (
                field_6080.sceneManager.method_644 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2: typeof field_6112,
                    arg3: typeof field_6096
                ) => number) &
                    typeof field_6080.sceneManager.method_644
            )(arg0, arg1, field_6112, field_6096);
            if (field_6113 >= 100) {
                field_6112 = undefined;
            }
        }
    }

    // 783 obf: bootstrap.dr._lex
    static method_1703(arg0: unknown, arg1: unknown): number {
        const var1 = field_6080.method_1744();
        let var2 = 0;
        if (var1 !== undefined) {
            const var3 = (var1 as typeof var1 & { method_1748: () => unknown }).method_1748();
            if (var3 !== undefined) {
                var2 = (var3 as typeof var3 & { method_1656: () => number }).method_1656();
            }
        }
        const var4 = field_6080.sceneManager.method_1745();
        if (var4 !== null) {
            return (
                (
                    var4 as typeof var4 & {
                        method_1671: () => { method_1672: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number };
                    }
                ).method_1671() as { method_1672: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean) => number }
            ).method_1672(var2, arg0, arg1, true);
        } else {
            return 0;
        }
    }

    // 783 obf: bootstrap.dr._lez
    static method_3560(arg0: class_28 | undefined, arg1: number): boolean {
        const var1 = method_4855();
        if (!(var1 as { ready: () => unknown }).ready()) {
            return false;
        }
        const var2 = field_6080.sceneManager.method_1745();
        if (var2 === null) {
            return false;
        }
        (
            var2 as typeof var2 & { method_3549: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number) => void }
        ).method_3549(
            field_6111,
            arg0,
            arg1,
            (var1 as { getNear: () => unknown }).getNear(),
            (var1 as { getDistanceForLOD: () => number }).getDistanceForLOD()
        );
        return true;
    }
}

// 783 obf: bootstrap.dr.C
method_4855 = MainLogicManager.method_1679;

// 783 obf: bootstrap.dr.u
let field_6103 = false;

// 783 obf: bootstrap.dr.v
const field_6104 = Math.PI / 8;
// 783 obf: bootstrap.dr.x
const field_6105 = SplineManager;

// 783 obf: bootstrap.dr.A
method_4856 = MainLogicManager.method_1701;

// 783 obf: bootstrap.dr.b
let field_6106: unknown = null;

// 783 obf: bootstrap.dr.H
let field_6107 = {
    // 783 obf: bootstrap.dr.x
    x: 0,
    // 783 obf: bootstrap.dr._bmu
    field_1784: 0
};

// 783 obf: bootstrap.dr.R
const field_6108 = 168;

// 783 obf: bootstrap.dr.a
let field_6109 = false;
// 783 obf: bootstrap.dr.s
let field_6110: number = class_15.field_2969;

// 783 obf: bootstrap.dr.m
const field_6111 = CoordFine();
// 783 obf: bootstrap.dr.h
let field_6112: unknown = undefined;

// 783 obf: bootstrap.dr.j
let field_6113 = 0;

// 783 obf: bootstrap.dr.J
const method_4859 = MainLogicManager.method_3525;

// 783 obf: bootstrap.dr.o
method_4857 = () => {
    let var1 = undefined;
    const var2 = field_6080.method_1744();
    if (var2 !== undefined) {
        const var3: {
            // 783 obf: bootstrap.getWorldPosition
            getWorldPosition: () => unknown;

            // 783 obf: bootstrap._fqj
            method_1628: () => number;

            // 783 obf: bootstrap._uyn
            method_2395: () => unknown;
            // 783 obf: bootstrap._uxh
            field_2838: unknown;

            // 783 obf: bootstrap._tcj
            method_1862: () => number;

            // 783 obf: bootstrap._uyo
            method_2396: (arg0: unknown) => void;

            // 783 obf: bootstrap._uyr
            method_2398: (arg0: boolean) => void;
        } = (
            var2 as typeof var2 & {
                method_1748: () => {
                    // 783 obf: bootstrap.getWorldPosition
                    getWorldPosition: () => unknown;

                    // 783 obf: bootstrap._fqj
                    method_1628: () => number;

                    // 783 obf: bootstrap._uyn
                    method_2395: () => unknown;
                    // 783 obf: bootstrap._uxh
                    field_2838: unknown;

                    // 783 obf: bootstrap._tcj
                    method_1862: () => number;

                    // 783 obf: bootstrap._uyo
                    method_2396: (arg0: unknown) => void;

                    // 783 obf: bootstrap._uyr
                    method_2398: (arg0: boolean) => void;
                };
            }
        ).method_1748();
        if (var3 !== undefined) {
            var1 = var3.getWorldPosition();
        }
    }
    if (var1 === undefined) {
        return;
    }
    for (let var4 = 0; var4 <= 3; var4++) {
        for (let var5 = 0; var5 < field_6095; var5++) {
            field_6092[field_6094[var5]] = 0;
        }
        field_6095 = 0;
        for (
            let var6 = field_6080.field_2702.method_386() as {
                // 783 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 783 obf: bootstrap._fqj
                method_1628: () => number;

                // 783 obf: bootstrap._uyn
                method_2395: () => unknown;
                // 783 obf: bootstrap._uxh
                field_2838: unknown;

                // 783 obf: bootstrap._tcj
                method_1862: () => number;

                // 783 obf: bootstrap._uyo
                method_2396: (arg0: unknown) => void;

                // 783 obf: bootstrap._uyr
                method_2398: (arg0: boolean) => void;
            };
            var6 !== undefined;
            var6 = field_6080.field_2702.method_387() as {
                // 783 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 783 obf: bootstrap._fqj
                method_1628: () => number;

                // 783 obf: bootstrap._uyn
                method_2395: () => unknown;
                // 783 obf: bootstrap._uxh
                field_2838: unknown;

                // 783 obf: bootstrap._tcj
                method_1862: () => number;

                // 783 obf: bootstrap._uyo
                method_2396: (arg0: unknown) => void;

                // 783 obf: bootstrap._uyr
                method_2398: (arg0: boolean) => void;
            }
        ) {
            method_4861(var6, var4, var1);
        }
        for (
            let var7 = field_6080.field_2701.method_386() as {
                // 783 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 783 obf: bootstrap._fqj
                method_1628: () => number;

                // 783 obf: bootstrap._uyn
                method_2395: () => unknown;
                // 783 obf: bootstrap._uxh
                field_2838: unknown;

                // 783 obf: bootstrap._tcj
                method_1862: () => number;

                // 783 obf: bootstrap._uyo
                method_2396: (arg0: unknown) => void;

                // 783 obf: bootstrap._uyr
                method_2398: (arg0: boolean) => void;
            };
            var7 !== undefined;
            var7 = field_6080.field_2701.method_387() as {
                // 783 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 783 obf: bootstrap._fqj
                method_1628: () => number;

                // 783 obf: bootstrap._uyn
                method_2395: () => unknown;
                // 783 obf: bootstrap._uxh
                field_2838: unknown;

                // 783 obf: bootstrap._tcj
                method_1862: () => number;

                // 783 obf: bootstrap._uyo
                method_2396: (arg0: unknown) => void;

                // 783 obf: bootstrap._uyr
                method_2398: (arg0: boolean) => void;
            }
        ) {
            method_4861(var7, var4, var1);
        }
        for (
            let var8 = field_6080.field_2702.method_386() as {
                // 783 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 783 obf: bootstrap._fqj
                method_1628: () => number;

                // 783 obf: bootstrap._uyn
                method_2395: () => unknown;
                // 783 obf: bootstrap._uxh
                field_2838: unknown;

                // 783 obf: bootstrap._tcj
                method_1862: () => number;

                // 783 obf: bootstrap._uyo
                method_2396: (arg0: unknown) => void;

                // 783 obf: bootstrap._uyr
                method_2398: (arg0: boolean) => void;
            };
            var8 !== undefined;
            var8 = field_6080.field_2702.method_387() as {
                // 783 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 783 obf: bootstrap._fqj
                method_1628: () => number;

                // 783 obf: bootstrap._uyn
                method_2395: () => unknown;
                // 783 obf: bootstrap._uxh
                field_2838: unknown;

                // 783 obf: bootstrap._tcj
                method_1862: () => number;

                // 783 obf: bootstrap._uyo
                method_2396: (arg0: unknown) => void;

                // 783 obf: bootstrap._uyr
                method_2398: (arg0: boolean) => void;
            }
        ) {
            method_4862(var8, var4, var1);
        }
        for (
            let var9 = field_6080.field_2701.method_386() as {
                // 783 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 783 obf: bootstrap._fqj
                method_1628: () => number;

                // 783 obf: bootstrap._uyn
                method_2395: () => unknown;
                // 783 obf: bootstrap._uxh
                field_2838: unknown;

                // 783 obf: bootstrap._tcj
                method_1862: () => number;

                // 783 obf: bootstrap._uyo
                method_2396: (arg0: unknown) => void;

                // 783 obf: bootstrap._uyr
                method_2398: (arg0: boolean) => void;
            };
            var9 !== undefined;
            var9 = field_6080.field_2701.method_387() as {
                // 783 obf: bootstrap.getWorldPosition
                getWorldPosition: () => unknown;

                // 783 obf: bootstrap._fqj
                method_1628: () => number;

                // 783 obf: bootstrap._uyn
                method_2395: () => unknown;
                // 783 obf: bootstrap._uxh
                field_2838: unknown;

                // 783 obf: bootstrap._tcj
                method_1862: () => number;

                // 783 obf: bootstrap._uyo
                method_2396: (arg0: unknown) => void;

                // 783 obf: bootstrap._uyr
                method_2398: (arg0: boolean) => void;
            }
        ) {
            method_4862(var9, var4, var1);
        }
    }
};

// 783 obf: bootstrap.dr.M
const method_4860 = (arg0: number, arg1: number[]): boolean => {
    if ((arg0 & 1) === 0) {
        if ((arg1[0] & MapConstants.field_1600) !== 0 || (arg1[2] & MapConstants.field_1600) !== 0) {
            return true;
        }
    } else if ((arg1[0] & MapConstants.field_1600) !== MapConstants.field_1601 || (arg1[2] & MapConstants.field_1600) !== MapConstants.field_1601) {
        return true;
    }

    return false;
};

// 783 obf: bootstrap.dr.g
const method_4861 = (
    arg0: {
        // 783 obf: bootstrap._fqj
        method_1628: () => number;

        // 783 obf: bootstrap._uyn
        method_2395: () => unknown;
        // 783 obf: bootstrap._uxh
        field_2838: unknown;

        // 783 obf: bootstrap._tcj
        method_1862: () => number;

        // 783 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;

        // 783 obf: bootstrap._uyo
        method_2396: (arg0: unknown) => void;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1628() !== arg1) {
        return;
    }
    if (arg0.method_2395() === arg0.field_2838) {
        return;
    }
    const var1 = arg0.method_1862();
    const var2 = arg0.getWorldPosition();
    if (method_4860(var1, var2 as number[])) {
        return;
    }
    (vec3.method_597 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6090) => number[]) & typeof vec3.method_597)(
        var2 as number[],
        arg2,
        field_6090
    );
    field_6090[0] -= MapConstants.field_1601;
    field_6090[2] -= MapConstants.field_1601;
    if (var1 === 1) {
        const var3 = (field_6090[0] >> MapConstants.field_1588) + field_6079;
        const var4 = (field_6090[2] >> MapConstants.field_1588) + field_6079;
        if (var3 < 0 || var3 > field_6091 || var4 < 0 || var4 > field_6091) {
            arg0.method_2396(arg0.field_2838);
            return;
        }
        const var5 = var3 + var4 * field_6091;
        if ((arg0.method_2395() as number) > field_6092[var5]) {
            field_6092[var5] = arg0.method_2395() as number;
            field_6093[var5] = 1;
            field_6094[field_6095++] = var5;
        } else if (arg0.method_2395() === field_6092[var5]) {
            field_6093[var5]++;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_1601 + 60;
        const var7 = ((field_6090[0] - var6) >> MapConstants.field_1588) + field_6079;
        const var8 = ((field_6090[2] - var6) >> MapConstants.field_1588) + field_6079;
        const var9 = ((field_6090[0] + var6) >> MapConstants.field_1588) + field_6079;
        const var10 = ((field_6090[2] + var6) >> MapConstants.field_1588) + field_6079;
        if (var7 < 0 || var9 > field_6091 || var8 < 0 || var10 > field_6091) {
            arg0.method_2396(arg0.field_2838);
            return;
        }
        for (let var11 = var7; var11 <= var9; var11++) {
            for (let var12 = var8; var12 <= var10; var12++) {
                const var13 = var11 + var12 * field_6091;
                if ((arg0.method_2395() as number) > field_6092[var13]) {
                    field_6092[var13] = arg0.method_2395() as number;
                    field_6093[var13] = 1;
                    field_6094[field_6095++] = var13;
                } else if (arg0.method_2395() === field_6092[var13]) {
                    field_6093[var13]++;
                }
            }
        }
    }
};

// 783 obf: bootstrap.dr.Q
const method_4862 = (
    arg0: {
        // 783 obf: bootstrap._fqj
        method_1628: () => number;

        // 783 obf: bootstrap._uyn
        method_2395: () => unknown;
        // 783 obf: bootstrap._uxh
        field_2838: unknown;

        // 783 obf: bootstrap._uyr
        method_2398: (arg0: boolean) => void;

        // 783 obf: bootstrap._tcj
        method_1862: () => number;

        // 783 obf: bootstrap.getWorldPosition
        getWorldPosition: () => unknown;
    },
    arg1: number,
    arg2: unknown
) => {
    if (arg0.method_1628() !== arg1) {
        return;
    }
    if (arg0.method_2395() === arg0.field_2838) {
        arg0.method_2398(false);
        return;
    }
    const var1 = arg0.method_1862();
    const var2 = arg0.getWorldPosition();
    if (method_4860(var1, var2 as number[])) {
        return;
    }
    (vec3.method_597 as ((arg0: number[], arg1: typeof arg2, arg2_2: typeof field_6090) => number[]) & typeof vec3.method_597)(
        var2 as number[],
        arg2,
        field_6090
    );
    field_6090[0] -= MapConstants.field_1601;
    field_6090[2] -= MapConstants.field_1601;
    if (var1 === 1) {
        const var3 = (field_6090[0] >> MapConstants.field_1588) + field_6079;
        const var4 = (field_6090[2] >> MapConstants.field_1588) + field_6079;
        const var5 = var3 + var4 * field_6091;
        if (arg0.method_2395() != field_6092[var5]) {
            arg0.method_2398(true);
            return;
        }
        if (field_6093[var5] > 1) {
            field_6093[var5]--;
            arg0.method_2398(true);
            return;
        }
    } else {
        const var6 = (var1 - 1) * MapConstants.field_1601 + (MapConstants.field_1601 - 4);
        const var7 = ((field_6090[0] - var6) >> MapConstants.field_1588) + field_6079;
        const var8 = ((field_6090[2] - var6) >> MapConstants.field_1588) + field_6079;
        const var9 = ((field_6090[0] + var6) >> MapConstants.field_1588) + field_6079;
        const var10 = ((field_6090[2] + var6) >> MapConstants.field_1588) + field_6079;
        if (!method_4863(arg0.method_2395() as number, var7, var8, var9, var10)) {
            for (let var11 = var7; var11 <= var9; var11++) {
                for (let var12 = var8; var12 <= var10; var12++) {
                    const var13 = var11 + var12 * field_6091;
                    if (arg0.method_2395() === field_6092[var13]) {
                        field_6093[var13]--;
                    }
                }
            }
            arg0.method_2398(true);
            return;
        }
    }
    arg0.method_2398(false);
};

// 783 obf: bootstrap.dr.r
const method_4863 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): boolean => {
    for (let var1 = arg1; var1 <= arg3; var1++) {
        for (let var2 = arg2; var2 <= arg4; var2++) {
            const var3 = var1 + var2 * field_6091;
            if (arg0 === field_6092[var3] && field_6093[var3] <= 1) {
                return true;
            }
        }
    }
    return false;
};
