import type { ScriptRunner } from './clientscript/ScriptRunner';
import type { MapOverlayManager } from './draw/MapOverlayManager';
import type { InterfaceManager } from './interface/InterfaceManager';
import type { ClientWatch } from './logic/anticheat/ClientWatch';
import type { DelayedStateChange } from './logic/DelayedStateChange';
import type { MainLogicManager } from './logic/MainLogicManager';
import type { RelationshipManager } from './logic/social/RelationshipManager';
import type { AccountCreationManager } from './login/AccountCreationManager';
import type { LoginManager } from './login/LoginManager';
import type { MiniMenu } from './minimenu/MiniMenu';
import type { Js5Preloader } from '../js5/Js5Preloader';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { class_84 } from '../unidentified/class_84';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { GameShell } from '../framework/baseapp/GameShell';
import { SoundSystem } from '../game/runetek5/audio/SoundSystem';
import { DrawDistanceOption } from '../game/runetek5/clientoptions/options/DrawDistanceOption';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { VarDomainType } from '../game/runetek5/config/vartype/constants/VarDomainType';
import { LODConstants } from '../game/runetek5/lod/LODConstants';
import { LODLevel } from '../game/runetek5/lod/LODLevel';
import { PlayerStat } from '../game/runetek5/player/PlayerStat';
import { Keyboard } from '../game/shared/framework/input/Keyboard';
import { Mouse } from '../game/shared/framework/input/Mouse';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { CoordGrid } from '../game/shared/movement/CoordGrid';
import { quat4 } from '../glMatrix/quat4';
import { ShaderManager } from '../graphics/runetek7/materials/shaders/ShaderManager';
import { class_19 } from '../unidentified/class_19';
import { class_66 } from '../unidentified/class_66';
import { class_31 } from '../unidentified/class_31';
import { class_38 } from '../unidentified/class_38';
import { class_145 } from '../unidentified/class_145';
import { class_73 } from '../unidentified/class_73';
import { class_155 } from '../unidentified/class_155';
import { class_87 } from '../unidentified/class_87';
import { class_85 } from '../unidentified/class_85';
import { class_10 } from '../unidentified/class_10';
import { class_133 } from '../unidentified/class_133';
import { ClientState } from './ClientState';
import { DeferredActionQueue } from './logic/DeferredActionQueue';
import { ClientVarDomain } from './logic/var/ClientVarDomain';
import { MiniMenuActionsThreeDView } from './minimenu/MiniMenuActionsThreeDView';

// 783 obf: bootstrap.mh.A
let method_4581: () => void;
// 783 obf: bootstrap.mh.z
let method_4582: () => void;
// 783 obf: bootstrap.mh.d
let field_5645: Float64Array<ArrayBuffer>;
// 783 obf: bootstrap.mh.F
let method_4583: () => void;
// 783 obf: bootstrap.mh.s
let method_4584: () => void;
// 783 obf: bootstrap.mh.B
let method_4585: () => void;

// 783 obf: bootstrap.mh.t
let field_5646: {
    // 783 obf: bootstrap._ie
    field_2052: { method_46: () => void; method_1884: (arg0: unknown, arg1: number) => { method_200: () => number } };

    // 783 obf: bootstrap._pz
    method_1837: () =>
        { method_388: () => void } | { method_46: () => number } | { method_1885: (arg0: { method_200: () => unknown }) => number };

    // 783 obf: bootstrap._cjs
    method_2660: () => unknown;
    // 783 obf: bootstrap._ckb
    field_3046: { method_388: () => void };
    // 783 obf: bootstrap._cod
    field_3072: Js5Preloader;
    // 783 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;

    // 783 obf: bootstrap._cpv
    method_2662: (arg0: string) => void;
    // 783 obf: bootstrap._bh
    field_159: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_698: () => void };

    // 783 obf: bootstrap._cjb
    getMainState: () => number;
    // 783 obf: bootstrap._clv
    field_3073: { method_2663: () => void; method_698: () => void; method_2664: (arg0: boolean) => void };

    // 783 obf: bootstrap._cjd
    method_1744: () => unknown;
    // 783 obf: bootstrap._cmu
    field_1691: {
        method_1679: () => unknown;
        method_698: (arg0: number) => void;
        method_2665: () => unknown;
        method_2666: () => unknown;
        method_2667: () => unknown;
    };

    // 783 obf: bootstrap._cjc
    method_2668: (arg0: number) => void;
    // 783 obf: bootstrap._ckf
    field_2703: { isOpen: () => unknown; method_388: () => void; method_698: () => void };
    // 783 obf: bootstrap._clb
    field_2649: { method_698: () => void; method_2258: () => { method_2173: (arg0: unknown) => void } };
    // 783 obf: bootstrap._ckj
    field_1694: { method_698: (arg0: number) => void; method_2669: (arg0: number) => void };
    // 783 obf: bootstrap._chp
    field_2675: { method_698: () => void };
    // 783 obf: bootstrap._cks
    field_3074: { method_698: () => void };
    // 783 obf: bootstrap._of
    field_2840: { method_698: () => void };
    // 783 obf: bootstrap._cnr
    field_3075: { method_698: () => void };
    // 783 obf: bootstrap._cln
    field_2998: { method_698: () => void };
    // 783 obf: bootstrap._cjg
    field_3076: { method_698: () => void };

    // 783 obf: bootstrap._cjm
    method_2116: () => unknown;
    // 783 obf: bootstrap._cjz
    sceneManager: {
        method_2670: (arg0: class_66 | null) => void;
        method_1745: () => { method_2671: () => void; method_2672: (arg0: unknown, arg1: unknown) => void };
    };
    // 783 obf: bootstrap._cmp
    field_2236: { method_698: () => void };
    // 783 obf: bootstrap._cji
    method_2649: () => class_84;
};
// 783 obf: bootstrap.mh.a
const field_5647 = 0;
// 783 obf: bootstrap.mh.f
const field_5648 = new CoordGrid();
// 783 obf: bootstrap.mh.v
const field_5649 = CoordFine();
// 783 obf: bootstrap.mh.h
let field_5650 = 0;

// 783 obf: bootstrap.mh.c
let field_5651: class_87 | null = null;

// 783 obf: bootstrap.mh.D
let field_5652: class_145 | null = null;

// 783 obf: bootstrap.mh.q
let field_5653: class_38 | null = null;

// 783 obf: bootstrap.mh.b
let field_5654: class_73 | null = null;

// 783 obf: bootstrap.mh.C
let field_5655: class_31 | null = null;

// 783 obf: bootstrap.mh.H
let field_5656: class_66 | null = null;

// 783 obf: bootstrap.mh.e
let field_5657: class_10 | null = null;

// 783 obf: bootstrap.mh.n
let field_5658: ClientVarDomain | null = null;

// 783 obf: bootstrap.mh.j
let field_5659: unknown = undefined;

// 783 obf: bootstrap.mh.m
const field_5661 = {
    // 783 obf: bootstrap.mh._jo
    ready(): boolean {
        return false;
    }
};

// 783 obf: bootstrap.mh.A
method_4581 = () => {
    if (!field_5646.js5ResourceProvider.method_307(Js5Archive.field_1014)) {
        return;
    }
    let var1 = true;
    if (field_5651 === null) {
        const var2 = field_5646.js5ResourceProvider.getFile(Js5Archive.field_1014, class_85.field_3060, 0, Js5FetchPriority.field_393);
        if (var2 === null) {
            var1 = false;
        } else {
            field_5651 = new class_87({
                data: var2
            });
        }
    }
    if (field_5652 === null) {
        const var3 = field_5646.js5ResourceProvider.getFile(Js5Archive.field_1014, class_85.field_2749, 0, Js5FetchPriority.field_393);
        if (var3 === null) {
            var1 = false;
        } else {
            field_5652 = new class_145({
                data: var3
            });
        }
    }
    if (field_5653 === null) {
        const var4 = field_5646.js5ResourceProvider.getFile(Js5Archive.field_1014, class_85.field_2012, 0, Js5FetchPriority.field_393);
        if (var4 === null) {
            var1 = false;
        } else {
            field_5653 = new class_38({
                data: var4
            });
        }
    }
    if (field_5654 === null) {
        const var5 = field_5646.js5ResourceProvider.getFile(Js5Archive.field_1014, class_85.field_3063, 0, Js5FetchPriority.field_393);
        if (var5 === null) {
            var1 = false;
        } else {
            field_5654 = new class_73({
                data: var5
            });
        }
    }
    if (field_5655 === null) {
        const var6 = field_5646.js5ResourceProvider.getFile(Js5Archive.field_1014, class_85.field_3061, 0, Js5FetchPriority.field_393);
        if (var6 === null) {
            var1 = false;
        } else {
            field_5655 = new class_31({
                data: var6
            });
        }
    }
    if (field_5656 === null) {
        const var7 = field_5646.js5ResourceProvider.getFile(Js5Archive.field_1014, class_85.field_2750, 0, Js5FetchPriority.field_393);
        if (var7 === null) {
            var1 = false;
        } else {
            field_5656 = new class_66({
                data: var7
            });
        }
    }
    if (var1) {
        field_5657 = new class_10({
            field_2814: field_5646,
            field_3071: field_5653!.method_2593()
        });
        if (field_5646.method_2660()) {
            method_4587((field_5646.method_2116() as { field_1610: { getValue: () => unknown } }).field_1610.getValue());
            field_5646.sceneManager.method_2670(field_5656);
        }
        const var8 = document.getElementById('loadingImage');
        if (var8 !== null) {
            var8.style.display = 'none';
            const var9 = document.getElementById(GameShell.method_369());
            var9!.style.display = 'block';
        }
        field_5646.method_2668(ClientState.field_3064);
    }
};

// 783 obf: bootstrap.mh.z
method_4582 = (): void => {
    let var1 = (
        field_5646.method_1837() as (
            { method_388: () => void } | { method_46: () => number } | { method_1885: (arg0: { method_200: () => unknown }) => number }
        ) & {
            method_46: () => number;
        }
    ).method_46();
    while (var1 !== -1) {
        method_4586(var1);
        field_5646.field_1694.method_2669(var1);
        var1 = (
            field_5646.method_1837() as (
                { method_388: () => void } | { method_46: () => number } | { method_1885: (arg0: { method_200: () => unknown }) => number }
            ) & {
                method_46: () => number;
            }
        ).method_46();
    }
    field_5646.field_2236.method_698();
};

// 783 obf: bootstrap.mh.E
const method_4586 = (arg0: number) => {
    const var1 = field_5646.field_2052.method_1884(VarDomainType.field_1812, arg0);
    const var2 = var1.method_200();
    if (var2 === 0) {
        return;
    }
    const var3 = (
        field_5646.method_1837() as (
            { method_388: () => void } | { method_46: () => number } | { method_1885: (arg0: { method_200: () => unknown }) => number }
        ) & {
            method_1885: (arg0: { method_200: () => number }) => number;
        }
    ).method_1885(var1);
    if (var2 === 5) {
        (field_5646.method_2116() as { method_1586: (arg0: boolean) => void }).method_1586(var3 !== 0);
    }
    if (var2 === 6) {
        field_5651!.method_2645(var3 === 0);
    }
};

// 783 obf: bootstrap.mh.r
const method_4587 = (arg0: unknown): void => {
    const var1 = field_5646.method_2116();
    let var2: number;
    const selector = arg0;
    if (selector === DrawDistanceOption.field_1503) {
        var2 = LODLevel.field_1183;
    } else if (selector === DrawDistanceOption.LOW) {
        var2 = LODLevel.HIGH;
    } else if (selector === DrawDistanceOption.field_960) {
        var2 = LODLevel.field_960;
    } else if (selector === DrawDistanceOption.HIGH) {
        var2 = LODLevel.LOW;
    } else if (selector === DrawDistanceOption.field_1183) {
        var2 = LODLevel.field_1503;
    } else {
        throw new Error('944 ' + arg0);
    }
    (
        var1 as {
            field_1610: {
                setValue: (
                    arg0: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_698: () => void },
                    arg1: unknown,
                    arg2: unknown
                ) => void;
            };
        }
    ).field_1610.setValue(field_5646.field_159, field_5646.field_1691.method_2665(), arg0);
    if (LODConstants.method_2633() === -1 || LODConstants.method_2633() <= var2) {
        LODConstants.method_2632(var2);
    }
    const var3 = field_5646.field_1691.method_1679();
    if ((var3 as { ready: () => unknown }).ready()) {
        (var3 as { method_1728: (arg0: Float64Array<ArrayBuffer>) => void }).method_1728(field_5645);
        const var4 = field_5646.sceneManager.method_1745();
        if (var4 !== null) {
            var4.method_2671();
            (var3 as { method_2676: () => void }).method_2676();
            var4.method_2672(
                (var3 as { getNear: () => unknown }).getNear(),
                (var3 as { getDistanceForLOD: () => unknown }).getDistanceForLOD()
            );
        }
    }
    (var1 as { method_1587: () => void }).method_1587();
    field_5646.field_3073.method_2664(false);
};

// 783 obf: bootstrap.mh.u
// 783 obf: bootstrap.mh
export class GameStateManager {
    private constructor() {}

    // 783 obf: bootstrap.mh._bzl
    static method_1746(): number {
        return field_5650;
    }

    // 783 obf: bootstrap.mh._bzm
    static getGraphicsDefaults(): class_87 | null {
        return field_5651;
    }

    // 783 obf: bootstrap.mh._bzn
    static method_2560(): class_145 | null {
        return field_5652;
    }

    // 783 obf: bootstrap.mh._bzo
    static method_1919(): class_38 | null {
        return field_5653;
    }

    // 783 obf: bootstrap.mh._bzq
    static method_2495(): class_73 | null {
        return field_5654;
    }

    // 783 obf: bootstrap.mh._bzr
    static method_2673(): class_31 | null {
        return field_5655;
    }

    // 783 obf: bootstrap.mh._bzs
    static method_2674(): class_66 | null {
        return field_5656;
    }

    // 783 obf: bootstrap.mh._bzu
    static method_1921(): class_10 | null {
        return field_5657;
    }

    // 783 obf: bootstrap.mh._bzw
    static method_1913(): ClientVarDomain | null {
        return field_5658;
    }

    // 783 obf: bootstrap.mh._bzy
    static method_1917(): unknown {
        return field_5659;
    }

    // 783 obf: bootstrap.mh._bzz
    static method_1915(): void {
        field_5659 = undefined;
    }

    // 783 obf: bootstrap.mh._caa
    static method_1916(): void {
        if (field_5659 === undefined) {
            field_5659 = new class_19();
        }
    }

    // 783 obf: bootstrap.mh._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ie
        field_2052: { method_46: () => void; method_1884: (arg0: unknown, arg1: number) => { method_200: () => number } };

        // 783 obf: bootstrap._pz
        method_1837: () =>
            { method_388: () => void } | { method_46: () => number } | { method_1885: (arg0: { method_200: () => unknown }) => number };

        // 783 obf: bootstrap._cjs
        method_2660: () => unknown;
        // 783 obf: bootstrap._ckb
        field_3046: { method_388: () => void };
        // 783 obf: bootstrap._cod
        field_3072: Js5Preloader;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 783 obf: bootstrap._cpv
        method_2662: (arg0: string) => void;
        // 783 obf: bootstrap._bh
        field_159: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_698: () => void };

        // 783 obf: bootstrap._cjb
        getMainState: () => number;
        // 783 obf: bootstrap._clv
        field_3073: typeof ClientWatch;

        // 783 obf: bootstrap._cjd
        method_1744: () => unknown;
        // 783 obf: bootstrap._cmu
        field_1691: typeof MainLogicManager;

        // 783 obf: bootstrap._cjc
        method_2668: (arg0: number) => void;
        // 783 obf: bootstrap._ckf
        field_2703: typeof MiniMenu;
        // 783 obf: bootstrap._clb
        field_2649: { method_698: () => void; method_2258: () => { method_2173: (arg0: unknown) => void } };
        // 783 obf: bootstrap._ckj
        field_1694: typeof InterfaceManager;
        // 783 obf: bootstrap._chp
        field_2675: typeof LoginManager;
        // 783 obf: bootstrap._cks
        field_3074: typeof AccountCreationManager;
        // 783 obf: bootstrap._of
        field_2840: typeof ScriptRunner;
        // 783 obf: bootstrap._cnr
        field_3075: typeof MapOverlayManager;
        // 783 obf: bootstrap._cln
        field_2998: typeof RelationshipManager;
        // 783 obf: bootstrap._cjg
        field_3076: { method_698: () => void };

        // 783 obf: bootstrap._cjm
        method_2116: () => unknown;
        // 783 obf: bootstrap._cjz
        sceneManager: {
            method_2670: (arg0: class_66 | null) => void;
            method_1745: () => { method_2671: () => void; method_2672: (arg0: unknown, arg1: unknown) => void };
        };
        // 783 obf: bootstrap._cmp
        field_2236: typeof DelayedStateChange;
        // 783 obf: bootstrap._cji
        method_2649: () => class_84;
    }): void {
        field_5646 = arg0;
    }

    // 783 obf: bootstrap.mh._cag
    static method_2501(arg0: unknown, arg1: number): void {
        const var1 = field_5657!.method_1922();
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = new PlayerStat({
                field_3055: field_5653!.method_1920(var2),
                field_3056: false
            });
            var1[var2] = var3;
        }
        if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_3065) {
            field_5658 = (
                ClientVarDomain as ((arg0: {
                    field_2814: {
                        // 783 obf: bootstrap._ie
                        field_2052: { method_46: () => void; method_1884: (arg0: unknown, arg1: number) => { method_200: () => number } };

                        // 783 obf: bootstrap._pz
                        method_1837: () =>
                            | { method_388: () => void }
                            | { method_46: () => number }
                            | { method_1885: (arg0: { method_200: () => unknown }) => number };

                        // 783 obf: bootstrap._cjs
                        method_2660: () => unknown;
                        // 783 obf: bootstrap._ckb
                        field_3046: { method_388: () => void };
                        // 783 obf: bootstrap._cod
                        field_3072: { method_2661: (arg0: number) => void; method_46: () => void; method_2047: () => void };
                        // 783 obf: bootstrap._bi
                        js5ResourceProvider: typeof Js5ResourceProvider;

                        // 783 obf: bootstrap._cpv
                        method_2662: (arg0: string) => void;
                        // 783 obf: bootstrap._bh
                        field_159: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_698: () => void };

                        // 783 obf: bootstrap._cjb
                        getMainState: () => number;
                        // 783 obf: bootstrap._clv
                        field_3073: { method_2663: () => void; method_698: () => void; method_2664: (arg0: boolean) => void };

                        // 783 obf: bootstrap._cjd
                        method_1744: () => unknown;
                        // 783 obf: bootstrap._cmu
                        field_1691: {
                            method_1679: () => unknown;
                            method_698: (arg0: number) => void;
                            method_2665: () => unknown;
                            method_2666: () => unknown;
                            method_2667: () => unknown;
                        };

                        // 783 obf: bootstrap._cjc
                        method_2668: (arg0: number) => void;
                        // 783 obf: bootstrap._ckf
                        field_2703: { isOpen: () => unknown; method_388: () => void; method_698: () => void };
                        // 783 obf: bootstrap._clb
                        field_2649: { method_698: () => void; method_2258: () => { method_2173: (arg0: unknown) => void } };
                        // 783 obf: bootstrap._ckj
                        field_1694: { method_698: (arg0: number) => void; method_2669: (arg0: number) => void };
                        // 783 obf: bootstrap._chp
                        field_2675: { method_698: () => void };
                        // 783 obf: bootstrap._cks
                        field_3074: { method_698: () => void };
                        // 783 obf: bootstrap._of
                        field_2840: { method_698: () => void };
                        // 783 obf: bootstrap._cnr
                        field_3075: { method_698: () => void };
                        // 783 obf: bootstrap._cln
                        field_2998: { method_698: () => void };
                        // 783 obf: bootstrap._cjg
                        field_3076: { method_698: () => void };

                        // 783 obf: bootstrap._cjm
                        method_2116: () => unknown;
                        // 783 obf: bootstrap._cjz
                        sceneManager: {
                            method_2670: (arg0: class_66 | null) => void;
                            method_1745: () => { method_2671: () => void; method_2672: (arg0: unknown, arg1: unknown) => void };
                        };
                        // 783 obf: bootstrap._cmp
                        field_2236: { method_698: () => void };
                        // 783 obf: bootstrap._cji
                        method_2649: () => class_84;
                    };
                    field_2052: { method_46: () => void; method_1884: (arg0: unknown, arg1: number) => { method_200: () => number } };
                }) => ClientVarDomain) &
                    typeof ClientVarDomain
            )({
                field_2814: field_5646,
                field_2052: field_5646.field_2052
            });
        }
        if (arg1 === ClientState.field_3069 || arg1 === ClientState.field_3070) {
            field_5658!.method_2624();
        }
        (
            field_5646.method_1837() as (
                { method_388: () => void } | { method_46: () => number } | { method_1885: (arg0: { method_200: () => unknown }) => number }
            ) & {
                method_388: () => void;
            }
        ).method_388();
        if (field_5646.method_2660()) {
            field_5646.field_3046.method_388();
        }
        class_155.method_2628();
        let var4: number | undefined;
        if (!field_5646.method_2660() || arg1 === ClientState.field_3067) {
            var4 = 0;
        } else if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_3065 || arg1 === ClientState.field_3066) {
            var4 = 50;
        }

        (field_5646.field_3072.method_2661 as ((arg0: typeof var4) => void) & typeof field_5646.field_3072.method_2661)(var4);
        if (field_5658 !== null) {
            field_5658.method_2625();
        }
    }

    // 783 obf: bootstrap.mh._rq
    static method_698(): void {
        let var1: unknown;

        field_5646.js5ResourceProvider.method_46();
        field_5646.field_3072.method_46();
        if (field_5646.js5ResourceProvider.method_578() > 3) {
            if (window.location.protocol !== 'https:') {
                window.parent.location.href = 'https:' + window.parent.location.href.substring(window.parent.location.protocol.length);
            } else {
                field_5646.method_2662('js5connect');
            }
            GameShell.method_367();
            return;
        }
        const var2 = field_5646.field_159.getCanvasWidth();
        const var3 = field_5646.field_159.getCanvasHeight();
        field_5646.field_159.method_698();
        const var4 = field_5646.field_159.getCanvasWidth();
        const var5 = field_5646.field_159.getCanvasHeight();
        if (field_5646.getMainState() === ClientState.field_3067 && (var4 !== var2 || var5 !== var3)) {
            field_5646.field_3073.method_2663();
        }
        field_5646.field_2052.method_46();
        if (field_5646.method_1744() !== undefined) {
            const var6 = (field_5646.method_1744() as { method_1748: () => unknown }).method_1748();
            if (var6 !== undefined) {
                (var6 as typeof var6 & { method_2412: (arg0: CoordFine) => void }).method_2412(field_5649);
            }
        }
        var1 = field_5646.method_2660() ? (var1 = field_5646.field_1691.method_1679()) : field_5661;
        (
            SoundSystem.method_46 as ((arg0: typeof var1, arg1: typeof field_5649) => ReturnType<typeof SoundSystem.method_46>) &
                typeof SoundSystem.method_46
        )(var1, field_5649);
        if (field_5646.getMainState() === ClientState.STARTUP) {
            method_4581();
        } else if (field_5646.getMainState() === ClientState.field_3064) {
            field_5646.method_2668(ClientState.LOGINSCREEN);
        } else {
            if (!field_5646.field_2703.isOpen()) {
                field_5646.field_2703.method_388();
            }
            field_5646.field_2649.method_698();
            method_4582();
            field_5658!.method_46();
            if (field_5646.method_2660()) {
                field_5646.field_1691.method_698(field_5650);
            }
            field_5646.field_1694.method_698(field_5650);
            field_5646.field_2703.method_698();
            field_5646.field_2675.method_698();
            field_5646.field_3074.method_698();
            field_5646.field_2840.method_698();
            field_5646.field_3073.method_698();
            if (field_5646.method_2660()) {
                field_5646.field_3075.method_698();
                method_4583();
                method_4584();
                method_4585();
            }
            Mouse.method_334();
            field_5646.field_2998.method_698();
            if (field_5646.field_3076 !== undefined) {
                field_5646.field_3076.method_698();
            }
            if (field_5646.getMainState() === ClientState.LOGINSCREEN) {
                if (field_5650 % 1500 === 0) {
                    class_155.method_2628();
                }
            }
            if (field_5655 !== undefined) {
                if (field_5646.getMainState() === ClientState.LOGINSCREEN || field_5646.getMainState() === ClientState.field_3065 || field_5646.getMainState() === ClientState.field_3066) {
                    const var7 = field_5655!.method_2584();
                    SoundSystem.method_1613(var7, true);
                }
            }
        }

        if (field_5646.getMainState() !== ClientState.field_3067) {
            GameShell.method_375(true);
        }
        if (ShaderManager.isShaderDeferred() || ShaderManager.isPreloadingShaders()) {
            GameShell.method_375(false);
        }
        if (field_5646.getMainState() === ClientState.field_3067) {
            DeferredActionQueue.method_46();
        }
        field_5650++;
    }

    // 783 obf: bootstrap.mh._cal
    static readonly method_2675: (arg0: unknown) => void = method_4587;
}

// 783 obf: bootstrap.mh.k
const field_5662 = quat4.create();
// 783 obf: bootstrap.mh.o
const field_5663 = quat4.create();
// 783 obf: bootstrap.mh.d
field_5645 = new Float64Array(3);

// 783 obf: bootstrap.mh.i
const method_4588 = (arg0: unknown): void => {
    const var1 = field_5646.method_2116();
    (var1 as { field_1629: { setValue: (arg0: unknown) => void } }).field_1629.setValue(arg0);
    Js5Archive.method_405(arg0);
    field_5646.js5ResourceProvider.method_555();
    (var1 as { method_1587: () => void }).method_1587();
    field_5646.field_3073.method_2664(false);
    field_5646.field_3072.method_2047();
};

// 783 obf: bootstrap.mh.F
method_4583 = (): void => {
    const var1 = field_5646.method_2116();
    if (field_5646.field_1691.method_2666()) {
        const var2 = field_5646.field_1691.method_2667();
        (var2 as { method_746: (arg0: Float32Array<ArrayBuffer>) => void }).method_746(field_5662);
        quat4.method_628(field_5662);
        let var3 = 300;
        if (Keyboard.method_320()) {
            var3 = 1e4;
        }
        if (Keyboard.isKeyHeld(33)) {
            field_5645[0] = 0;
            field_5645[1] = 0;
            field_5645[2] = var3;
            quat4.method_594(field_5662, field_5645);
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5645);
        } else if (Keyboard.isKeyHeld(49)) {
            field_5645[0] = 0;
            field_5645[1] = 0;
            field_5645[2] = -var3;
            quat4.method_594(field_5662, field_5645);
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5645);
        } else if (Keyboard.isKeyHeld(48)) {
            field_5645[0] = -var3;
            field_5645[1] = 0;
            field_5645[2] = 0;
            quat4.method_594(field_5662, field_5645);
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5645);
        } else if (Keyboard.isKeyHeld(50)) {
            field_5645[0] = var3;
            field_5645[1] = 0;
            field_5645[2] = 0;
            quat4.method_594(field_5662, field_5645);
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5645);
        } else if (Keyboard.isKeyHeld(32)) {
            field_5645[0] = 0;
            field_5645[1] = var3;
            field_5645[2] = 0;
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5645);
        } else if (Keyboard.isKeyHeld(64)) {
            field_5645[0] = 0;
            field_5645[1] = -var3;
            field_5645[2] = 0;
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5645);
        }
    }
};

// 783 obf: bootstrap.mh.s
method_4584 = (): void => {
    if (field_5646.field_1691.method_2666()) {
        if (Mouse.method_330(Mouse.field_513)) {
            const var1 = field_5646.field_1691.method_2667();
            (var1 as { method_746: (arg0: Float32Array<ArrayBuffer>) => void }).method_746(field_5662);
            const var2 = Mouse.method_335();
            field_5645[0] = 1;
            field_5645[1] = 0;
            field_5645[2] = 0;
            quat4.method_626(field_5645, -var2.y / 100, field_5663);
            quat4.method_598(field_5663, field_5662, field_5662);
            field_5645[0] = 0;
            field_5645[1] = 1;
            field_5645[2] = 0;
            quat4.method_594(field_5662, field_5645);
            quat4.method_626(field_5645, -var2.x / 100, field_5663);
            quat4.method_598(field_5663, field_5662, field_5662);
            quat4.normalize(field_5662);
            (var1 as { setOrientation: (arg0: Float32Array<ArrayBuffer>) => void }).setOrientation(field_5662);
        }
    }
};
// 783 obf: bootstrap.mh.g
let field_5664 = -1;

// 783 obf: bootstrap.mh.B
method_4585 = (): void => {
    const var1 = class_133.method_362();
    if (field_5646.field_1691.method_2666()) {
        const var2 = field_5646.field_1691.method_2667() as {
            // 783 obf: bootstrap._tik
            method_746: (arg0: Float32Array) => void;

            // 783 obf: bootstrap.translate
            translate: (arg0: Float64Array) => void;

            // 783 obf: bootstrap.setOrientation
            setOrientation: (arg0: Float32Array) => void;

            // 783 obf: bootstrap._kgs
            method_741: (arg0: Float64Array) => void;

            // 783 obf: bootstrap._exj
            method_1685: (arg0: Float32Array) => void;

            // 783 obf: bootstrap.rotate
            rotate: (arg0: Float32Array) => void;
        };
        var2.method_746(field_5662);
        quat4.method_628(field_5662);
        let var3 = 50;
        if (class_133.method_364(class_133.field_533)) {
            var3 = 10;
        }
        if (class_133.method_364(class_133.field_534)) {
            var3 = 200;
        }
        const var4 = class_133.method_363(class_133.field_523);
        const var5 = class_133.method_363(class_133.field_524);
        if (var4 > var1 || var4 < -var1 || var5 > var1 || var5 < -var1) {
            field_5645[0] = 0;
            field_5645[1] = 0;
            field_5645[2] = -var5 * var3;
            quat4.method_594(field_5662, field_5645);
            var2.translate(field_5645);
            field_5645[0] = var4 * var3;
            field_5645[1] = 0;
            field_5645[2] = 0;
            quat4.method_594(field_5662, field_5645);
            var2.translate(field_5645);
        }
        if (class_133.method_364(class_133.field_531)) {
            field_5645[0] = 0;
            field_5645[1] = var3;
            field_5645[2] = 0;
            var2.translate(field_5645);
        }
        if (class_133.method_364(class_133.field_532)) {
            field_5645[0] = 0;
            field_5645[1] = -var3;
            field_5645[2] = 0;
            var2.translate(field_5645);
        }
        const var6 = class_133.method_363(class_133.field_525);
        const var7 = class_133.method_363(class_133.field_526);
        if (var6 > var1 || var6 < -var1 || var7 > var1 || var7 < -var1) {
            var2.method_746(field_5662);
            field_5645[0] = 1;
            field_5645[1] = 0;
            field_5645[2] = 0;
            quat4.method_626(field_5645, -var7 / 100, field_5663);
            quat4.method_598(field_5663, field_5662, field_5662);
            field_5645[0] = 0;
            field_5645[1] = 1;
            field_5645[2] = 0;
            quat4.method_594(field_5662, field_5645);
            quat4.method_626(field_5645, -var6 / 100, field_5663);
            quat4.method_598(field_5663, field_5662, field_5662);
            var2.setOrientation(field_5662);
        }
    } else {
        const var8 = field_5646.field_1691.method_1679() as {
            // 783 obf: bootstrap._tik
            method_746: (arg0: Float32Array) => void;

            // 783 obf: bootstrap.translate
            translate: (arg0: Float64Array) => void;

            // 783 obf: bootstrap.setOrientation
            setOrientation: (arg0: Float32Array) => void;

            // 783 obf: bootstrap._kgs
            method_741: (arg0: Float64Array) => void;

            // 783 obf: bootstrap._exj
            method_1685: (arg0: Float32Array) => void;

            // 783 obf: bootstrap.rotate
            rotate: (arg0: Float32Array) => void;
        };
        const var9 = class_133.method_363(class_133.field_523);
        const var10 = class_133.method_363(class_133.field_524);
        if (var9 > var1 || var9 < -var1 || var10 > var1 || var10 < -var1) {
            if (field_5664 < field_5650 - 10) {
                const var11 = (field_5646.method_1744() as { method_1748: () => unknown }).method_1748();
                if (var11 !== undefined) {
                    (var11 as typeof var11 & { method_2250: (arg0: CoordGrid, arg1: boolean) => void }).method_2250(field_5648, false);
                    const var12 = (var11 as typeof var11 & { method_2414: () => unknown }).method_2414();
                    const var13 = 2;
                    var8.method_741(field_5645);
                    let var14: number | undefined;
                    let var15: number | undefined;
                    if (var10 < -var1) {
                        var14 = Math.round(field_5648.x - field_5645[0] * var13);
                        var15 = Math.round(field_5648.field_1784 - field_5645[2] * var13);
                    } else if (var10 > var1) {
                        var14 = Math.round(field_5648.x + field_5645[0] * var13);
                        var15 = Math.round(field_5648.field_1784 + field_5645[2] * var13);
                    }

                    const var16 = (
                        MiniMenuActionsThreeDView.method_2606 as ((
                            arg0: typeof var14,
                            arg1: typeof var15,
                            arg2: number
                        ) => ReturnType<typeof MiniMenuActionsThreeDView.method_2606>) &
                            typeof MiniMenuActionsThreeDView.method_2606
                    )(var14, var15, 0);
                    field_5646.field_2649.method_2258().method_2173(var16);
                    field_5664 = field_5650;
                }
            }
        }
        const var17 = class_133.method_363(class_133.field_525);
        const var18 = class_133.method_363(class_133.field_526);
        if (var17 > var1 || var17 < -var1 || var18 > var1 || var18 < -var1) {
            field_5645[0] = 1;
            field_5645[1] = 0;
            field_5645[2] = 0;
            var8.method_1685(field_5662);
            quat4.method_594(field_5662, field_5645);
            quat4.method_626(field_5645, -var18 / 50, field_5662);
            var8.rotate(field_5662);
            field_5645[0] = 0;
            field_5645[1] = 1;
            field_5645[2] = 0;
            quat4.method_626(field_5645, var17 / 50, field_5662);
            quat4.normalize(field_5662);
            var8.rotate(field_5662);
        }
    }
};
