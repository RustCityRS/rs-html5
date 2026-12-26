import type { class_108 } from '../unidentified/class_108';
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
import type { class_96 } from '../unidentified/class_96';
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
import { class_128 } from '../unidentified/class_128';
import { class_132 } from '../unidentified/class_132';
import { class_28 } from '../unidentified/class_28';
import { class_55 } from '../unidentified/class_55';
import { class_177 } from '../unidentified/class_177';
import { class_160 } from '../unidentified/class_160';
import { class_138 } from '../unidentified/class_138';
import { class_80 } from '../unidentified/class_80';
import { class_44 } from '../unidentified/class_44';
import { class_14 } from '../unidentified/class_14';
import { class_60 } from '../unidentified/class_60';
import { ClientState } from './ClientState';
import { DeferredActionQueue } from './logic/DeferredActionQueue';
import { ClientVarDomain } from './logic/var/ClientVarDomain';
import { MiniMenuActionsThreeDView } from './minimenu/MiniMenuActionsThreeDView';

// 789 obf: bootstrap.cbl.B
let method_4667: () => void;
// 789 obf: bootstrap.cbl.A
let method_4668: () => void;
// 789 obf: bootstrap.cbl.f
let field_5834: Float64Array<ArrayBuffer>;
// 789 obf: bootstrap.cbl.H
let method_4669: () => void;
// 789 obf: bootstrap.cbl.u
let method_4670: () => void;
// 789 obf: bootstrap.cbl.D
let method_4671: () => void;

// 789 obf: bootstrap.cbl.x
let field_5835: {
    // 789 obf: bootstrap._ih
    field_1523: { method_138: () => void; method_1829: (arg0: unknown, arg1: number) => { method_2564: () => number } };

    // 789 obf: bootstrap._pw
    method_1868: () =>
        { method_444: () => void } | { method_138: () => number } | { method_1643: (arg0: { method_2564: () => unknown }) => number };
    // 789 obf: bootstrap._ckv
    field_3253: { method_444: () => void };
    // 789 obf: bootstrap._cpj
    field_3254: Js5Preloader;
    // 789 obf: bootstrap._bk
    js5ResourceProvider: typeof Js5ResourceProvider;

    // 789 obf: bootstrap._cqs
    method_2811: (arg0: string) => void;
    // 789 obf: bootstrap._bj
    field_259: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_142: () => void };

    // 789 obf: bootstrap._cjz
    getMainState: () => number;
    // 789 obf: bootstrap._cns
    field_2512: { method_2812: () => void; method_142: () => void; method_2232: (arg0: boolean) => void };

    // 789 obf: bootstrap._ckb
    method_1784: () => unknown;
    // 789 obf: bootstrap._cnp
    field_1706: {
        method_2242: () => unknown;
        method_142: (arg0: number) => void;
        method_1998: () => unknown;
        method_2813: () => unknown;
        method_2814: () => unknown;
    };

    // 789 obf: bootstrap._cka
    method_2229: (arg0: number) => void;
    // 789 obf: bootstrap._cmv
    field_3076: { isOpen: () => unknown; method_444: () => void; method_142: () => void };
    // 789 obf: bootstrap._clq
    field_2370: { method_142: () => void; method_2228: () => { method_2083: (arg0: unknown) => void } };
    // 789 obf: bootstrap._cmp
    field_2371: { method_142: (arg0: number) => void; method_2815: (arg0: number) => void };
    // 789 obf: bootstrap._coj
    interfaceManager: { method_142: () => void };
    // 789 obf: bootstrap._cig
    field_3255: { method_142: () => void };
    // 789 obf: bootstrap._clh
    field_2511: { method_142: () => void };
    // 789 obf: bootstrap._oe
    field_1707: { method_142: () => void };
    // 789 obf: bootstrap._cog
    field_2172: { method_142: () => void };
    // 789 obf: bootstrap._cmd
    field_1815: { method_142: () => void };
    // 789 obf: bootstrap._ckf
    field_3256: { method_142: () => void };

    // 789 obf: bootstrap._cki
    method_2233: () => unknown;
    // 789 obf: bootstrap._ckr
    sceneManager: {
        method_2816: (arg0: class_177 | null) => void;
        method_1785: () => { method_2817: () => void; method_2818: (arg0: unknown, arg1: unknown) => void };
    };
    // 789 obf: bootstrap._cmm
    field_3250: { method_142: () => void };
    // 789 obf: bootstrap._ckg
    method_2755: () => class_96;
};
// 789 obf: bootstrap.cbl.a
const field_5836 = 0;
// 789 obf: bootstrap.cbl.h
const field_5837 = new CoordGrid();
// 789 obf: bootstrap.cbl.z
const field_5838 = CoordFine();
// 789 obf: bootstrap.cbl.C
let field_5839 = 0;

// 789 obf: bootstrap.cbl.e
let field_5840: class_80 | null = null;

// 789 obf: bootstrap.cbl.F
let field_5841: class_14 | null = null;

// 789 obf: bootstrap.cbl.s
let field_5842: class_44 | null = null;

// 789 obf: bootstrap.cbl.d
let field_5843: class_60 | null = null;

// 789 obf: bootstrap.cbl.E
let field_5844: class_28 | null = null;

// 789 obf: bootstrap.cbl.t
let field_5845: class_177 | null = null;

// 789 obf: bootstrap.cbl.g
let field_5846: class_160 | null = null;

// 789 obf: bootstrap.cbl.q
let field_5847: ClientVarDomain | null = null;

// 789 obf: bootstrap.cbl.k
let field_5848: unknown = undefined;

// 789 obf: bootstrap.cbl.o
const field_5850 = {
    // 789 obf: bootstrap.cbl._jv
    ready(): boolean {
        return false;
    }
};

// 789 obf: bootstrap.cbl.B
method_4667 = () => {
    if (!field_5835.js5ResourceProvider.method_129(Js5Archive.field_295)) {
        return;
    }
    let var1 = true;
    {
        if (field_5840 === null) {
            const var2 = field_5835.js5ResourceProvider.getFile(Js5Archive.field_295, class_138.field_3181, 0, Js5FetchPriority.field_210);
            if (var2 === null) {
                var1 = false;
            } else {
                field_5840 = new class_80({
                    data: var2
                });
            }
        }
        if (field_5841 === null) {
            const var3 = field_5835.js5ResourceProvider.getFile(Js5Archive.field_295, class_138.field_3073, 0, Js5FetchPriority.field_210);
            if (var3 === null) {
                var1 = false;
            } else {
                field_5841 = new class_14({
                    data: var3
                });
            }
        }
        if (field_5842 === null) {
            const var4 = field_5835.js5ResourceProvider.getFile(Js5Archive.field_295, class_138.field_2898, 0, Js5FetchPriority.field_210);
            if (var4 === null) {
                var1 = false;
            } else {
                field_5842 = new class_44({
                    data: var4
                });
            }
        }
        if (field_5843 === null) {
            const var5 = field_5835.js5ResourceProvider.getFile(Js5Archive.field_295, class_138.field_3184, 0, Js5FetchPriority.field_210);
            if (var5 === null) {
                var1 = false;
            } else {
                field_5843 = new class_60({
                    data: var5
                });
            }
        }
        if (field_5844 === null) {
            const var6 = field_5835.js5ResourceProvider.getFile(Js5Archive.field_295, class_138.field_3182, 0, Js5FetchPriority.field_210);
            if (var6 === null) {
                var1 = false;
            } else {
                field_5844 = new class_28({
                    data: var6
                });
            }
        }
        if (field_5845 === null) {
            const var7 = field_5835.js5ResourceProvider.getFile(Js5Archive.field_295, class_138.field_3074, 0, Js5FetchPriority.field_210);
            if (var7 === null) {
                var1 = false;
            } else {
                field_5845 = new class_177({
                    data: var7
                });
            }
        }
    }
    if (var1) {
        {
            field_5846 = new class_160({
                field_1481: field_5835,
                field_3179: field_5842!.method_2793()
            });
            {
                method_4673((field_5835.method_2233() as { field_1117: { getValue: () => unknown } }).field_1117.getValue());
                field_5835.sceneManager.method_2816(field_5845);
            }
            const var8 = document.getElementById('loadingImage');
            if (var8 !== null) {
                var8.style.display = 'none';
                const var9 = document.getElementById(GameShell.method_949());
                var9!.style.display = 'block';
            }
        }
        field_5835.method_2229(ClientState.field_2238);
    }
};

// 789 obf: bootstrap.cbl.A
method_4668 = (): void => {
    let var1 = (
        field_5835.method_1868() as (
            { method_444: () => void } | { method_138: () => number } | { method_1643: (arg0: { method_2564: () => unknown }) => number }
        ) & {
            method_138: () => number;
        }
    ).method_138();
    while (var1 !== -1) {
        method_4672(var1);
        field_5835.field_2371.method_2815(var1);
        var1 = (
            field_5835.method_1868() as (
                | { method_444: () => void }
                | { method_138: () => number }
                | { method_1643: (arg0: { method_2564: () => unknown }) => number }
            ) & {
                method_138: () => number;
            }
        ).method_138();
    }
    field_5835.field_3250.method_142();
};

// 789 obf: bootstrap.cbl.G
const method_4672 = (arg0: number) => {
    {
        const var1 = field_5835.field_1523.method_1829(VarDomainType.field_1665, arg0);
        const var2 = var1.method_2564();
        if (var2 === 0) {
            return;
        }
        const var3 = (
            field_5835.method_1868() as (
                | { method_444: () => void }
                | { method_138: () => number }
                | { method_1643: (arg0: { method_2564: () => unknown }) => number }
            ) & {
                method_1643: (arg0: { method_2564: () => number }) => number;
            }
        ).method_1643(var1);
        if (var2 === 5) {
            (field_5835.method_2233() as { method_1053: (arg0: boolean) => void }).method_1053(var3 !== 0);
        }
        if (var2 === 6) {
            field_5840!.method_2788(var3 === 0);
        }
    }
};

// 789 obf: bootstrap.cbl.i
const method_4673 = (arg0: unknown): void => {
    const var1 = field_5835.method_2233();
    let var2: number;
    const selector = arg0;
    if (selector === DrawDistanceOption.field_1100) {
        var2 = LODLevel.field_741;
    } else if (selector === DrawDistanceOption.LOW) {
        var2 = LODLevel.HIGH;
    } else if (selector === DrawDistanceOption.field_213) {
        var2 = LODLevel.field_213;
    } else if (selector === DrawDistanceOption.HIGH) {
        var2 = LODLevel.LOW;
    } else if (selector === DrawDistanceOption.field_741) {
        var2 = LODLevel.field_1100;
    } else {
        throw new Error('482 ' + arg0);
    }
    (
        var1 as {
            field_1117: {
                setValue: (
                    arg0: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_142: () => void },
                    arg1: unknown,
                    arg2: unknown
                ) => void;
            };
        }
    ).field_1117.setValue(field_5835.field_259, field_5835.field_1706.method_1998(), arg0);
    if (LODConstants.method_1979() === -1 || LODConstants.method_1979() <= var2) {
        LODConstants.method_1978(var2);
    }
    const var3 = field_5835.field_1706.method_2242();
    if ((var3 as { ready: () => unknown }).ready()) {
        (var3 as { method_2827: (arg0: Float64Array<ArrayBuffer>) => void }).method_2827(field_5834);
        const var4 = field_5835.sceneManager.method_1785();
        if (var4 !== null) {
            var4.method_2817();
            (var3 as { method_2828: () => void }).method_2828();
            var4.method_2818(
                (var3 as { getNear: () => unknown }).getNear(),
                (var3 as { getDistanceForLOD: () => unknown }).getDistanceForLOD()
            );
        }
    }
    (var1 as { method_1054: () => void }).method_1054();
    field_5835.field_2512.method_2232(false);
};

// 789 obf: bootstrap.cbl.y
// 789 obf: bootstrap.cbl
export class GameStateManager {
    private constructor() {}

    // 789 obf: bootstrap.cbl._cab
    static method_1492(): number {
        return field_5839;
    }

    // 789 obf: bootstrap.cbl._cac
    static getGraphicsDefaults(): class_80 | null {
        return field_5840;
    }

    // 789 obf: bootstrap.cbl._cae
    static method_2372(): class_14 | null {
        return field_5841;
    }

    // 789 obf: bootstrap.cbl._cag
    static method_2819(): class_44 | null {
        return field_5842;
    }

    // 789 obf: bootstrap.cbl._cai
    static method_1826(): class_60 | null {
        return field_5843;
    }

    // 789 obf: bootstrap.cbl._caj
    static method_2820(): class_28 | null {
        return field_5844;
    }

    // 789 obf: bootstrap.cbl._cak
    static method_2821(): class_177 | null {
        return field_5845;
    }

    // 789 obf: bootstrap.cbl._cam
    static method_2822(): class_160 | null {
        return field_5846;
    }

    // 789 obf: bootstrap.cbl._can
    static method_2084(): ClientVarDomain | null {
        return field_5847;
    }

    // 789 obf: bootstrap.cbl._cao
    static method_2823(): unknown {
        return field_5848;
    }

    // 789 obf: bootstrap.cbl._cap
    static method_2824(): void {
        field_5848 = undefined;
    }

    // 789 obf: bootstrap.cbl._caq
    static method_2825(): void {
        if (field_5848 === undefined) {
            field_5848 = new class_132();
        }
    }

    // 789 obf: bootstrap.cbl._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._ih
        field_1523: { method_138: () => void; method_1829: (arg0: unknown, arg1: number) => { method_2564: () => number } };

        // 789 obf: bootstrap._pw
        method_1868: () =>
            { method_444: () => void } | { method_138: () => number } | { method_1643: (arg0: { method_2564: () => unknown }) => number };
        // 789 obf: bootstrap._ckv
        field_3253: { method_444: () => void };
        // 789 obf: bootstrap._cpj
        field_3254: Js5Preloader;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 789 obf: bootstrap._cqs
        method_2811: (arg0: string) => void;
        // 789 obf: bootstrap._bj
        field_259: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_142: () => void };

        // 789 obf: bootstrap._cjz
        getMainState: () => number;
        // 789 obf: bootstrap._cns
        field_2512: typeof ClientWatch;

        // 789 obf: bootstrap._ckb
        method_1784: () => unknown;
        // 789 obf: bootstrap._cnp
        field_1706: typeof MainLogicManager;

        // 789 obf: bootstrap._cka
        method_2229: (arg0: number) => void;
        // 789 obf: bootstrap._cmv
        field_3076: typeof MiniMenu;
        // 789 obf: bootstrap._clq
        field_2370: { method_142: () => void; method_2228: () => { method_2083: (arg0: unknown) => void } };
        // 789 obf: bootstrap._cmp
        field_2371: typeof class_108;
        // 789 obf: bootstrap._coj
        interfaceManager: typeof InterfaceManager;
        // 789 obf: bootstrap._cig
        field_3255: typeof LoginManager;
        // 789 obf: bootstrap._clh
        field_2511: typeof AccountCreationManager;
        // 789 obf: bootstrap._oe
        field_1707: typeof ScriptRunner;
        // 789 obf: bootstrap._cog
        field_2172: typeof MapOverlayManager;
        // 789 obf: bootstrap._cmd
        field_1815: typeof RelationshipManager;
        // 789 obf: bootstrap._ckf
        field_3256: { method_142: () => void };

        // 789 obf: bootstrap._cki
        method_2233: () => unknown;
        // 789 obf: bootstrap._ckr
        sceneManager: {
            method_2816: (arg0: class_177 | null) => void;
            method_1785: () => { method_2817: () => void; method_2818: (arg0: unknown, arg1: unknown) => void };
        };
        // 789 obf: bootstrap._cmm
        field_3250: typeof DelayedStateChange;
        // 789 obf: bootstrap._ckg
        method_2755: () => class_96;
    }): void {
        field_5835 = arg0;
    }

    // 789 obf: bootstrap.cbl._cav
    static method_1923(arg0: unknown, arg1: number): void {
        {
            const var1 = field_5846!.method_2756();
            for (let var2 = 0; var2 < var1.length; var2++) {
                const var3 = new PlayerStat({
                    field_3187: field_5842!.method_2792(var2),
                    field_3188: false
                });
                var1[var2] = var3;
            }
        }
        if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_2239) {
            field_5847 = (
                ClientVarDomain as ((arg0: {
                    field_1481: {
                        // 789 obf: bootstrap._ih
                        field_1523: { method_138: () => void; method_1829: (arg0: unknown, arg1: number) => { method_2564: () => number } };

                        // 789 obf: bootstrap._pw
                        method_1868: () =>
                            | { method_444: () => void }
                            | { method_138: () => number }
                            | { method_1643: (arg0: { method_2564: () => unknown }) => number };
                        // 789 obf: bootstrap._ckv
                        field_3253: { method_444: () => void };
                        // 789 obf: bootstrap._cpj
                        field_3254: { method_2810: (arg0: number) => void; method_138: () => void; method_1541: () => void };
                        // 789 obf: bootstrap._bk
                        js5ResourceProvider: typeof Js5ResourceProvider;

                        // 789 obf: bootstrap._cqs
                        method_2811: (arg0: string) => void;
                        // 789 obf: bootstrap._bj
                        field_259: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_142: () => void };

                        // 789 obf: bootstrap._cjz
                        getMainState: () => number;
                        // 789 obf: bootstrap._cns
                        field_2512: { method_2812: () => void; method_142: () => void; method_2232: (arg0: boolean) => void };

                        // 789 obf: bootstrap._ckb
                        method_1784: () => unknown;
                        // 789 obf: bootstrap._cnp
                        field_1706: {
                            method_2242: () => unknown;
                            method_142: (arg0: number) => void;
                            method_1998: () => unknown;
                            method_2813: () => unknown;
                            method_2814: () => unknown;
                        };

                        // 789 obf: bootstrap._cka
                        method_2229: (arg0: number) => void;
                        // 789 obf: bootstrap._cmv
                        field_3076: { isOpen: () => unknown; method_444: () => void; method_142: () => void };
                        // 789 obf: bootstrap._clq
                        field_2370: { method_142: () => void; method_2228: () => { method_2083: (arg0: unknown) => void } };
                        // 789 obf: bootstrap._cmp
                        field_2371: { method_142: (arg0: number) => void; method_2815: (arg0: number) => void };
                        // 789 obf: bootstrap._coj
                        interfaceManager: { method_142: () => void };
                        // 789 obf: bootstrap._cig
                        field_3255: { method_142: () => void };
                        // 789 obf: bootstrap._clh
                        field_2511: { method_142: () => void };
                        // 789 obf: bootstrap._oe
                        field_1707: { method_142: () => void };
                        // 789 obf: bootstrap._cog
                        field_2172: { method_142: () => void };
                        // 789 obf: bootstrap._cmd
                        field_1815: { method_142: () => void };
                        // 789 obf: bootstrap._ckf
                        field_3256: { method_142: () => void };

                        // 789 obf: bootstrap._cki
                        method_2233: () => unknown;
                        // 789 obf: bootstrap._ckr
                        sceneManager: {
                            method_2816: (arg0: class_177 | null) => void;
                            method_1785: () => { method_2817: () => void; method_2818: (arg0: unknown, arg1: unknown) => void };
                        };
                        // 789 obf: bootstrap._cmm
                        field_3250: { method_142: () => void };
                        // 789 obf: bootstrap._ckg
                        method_2755: () => class_96;
                    };
                    field_1523: { method_138: () => void; method_1829: (arg0: unknown, arg1: number) => { method_2564: () => number } };
                }) => ClientVarDomain) &
                    typeof ClientVarDomain
            )({
                field_1481: field_5835,
                field_1523: field_5835.field_1523
            });
        }
        if (arg1 === ClientState.field_2243 || arg1 === ClientState.field_2244) {
            field_5847!.method_2751();
        }
        (
            field_5835.method_1868() as (
                | { method_444: () => void }
                | { method_138: () => number }
                | { method_1643: (arg0: { method_2564: () => unknown }) => number }
            ) & {
                method_444: () => void;
            }
        ).method_444();
        {
            field_5835.field_3253.method_444();
        }
        class_55.method_2745();
        let var4: number | undefined;
        if (
            !(
                globalThis as typeof globalThis & {
                    // 789 obf: bootstrap._kck
                    field_96: boolean;
                }
            ).field_96 ||
            arg1 === ClientState.field_2241
        ) {
            var4 = 0;
        } else if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_2239 || arg1 === ClientState.field_2240) {
            var4 = 50;
        }

        (field_5835.field_3254.method_2810 as ((arg0: typeof var4) => void) & typeof field_5835.field_3254.method_2810)(var4);
        if (field_5847 !== null) {
            field_5847.method_2752();
        }
    }

    // 789 obf: bootstrap.cbl._rm
    static method_142(): void {
        let var1: unknown;

        field_5835.js5ResourceProvider.method_138();
        field_5835.field_3254.method_138();
        if (field_5835.js5ResourceProvider.method_1178() > 3) {
            if (window.location.protocol !== 'https:') {
                window.parent.location.href = 'https:' + window.parent.location.href.substring(window.parent.location.protocol.length);
            } else {
                field_5835.method_2811('js5connect');
            }
            GameShell.method_947();
            return;
        }
        {
            const var2 = field_5835.field_259.getCanvasWidth();
            const var3 = field_5835.field_259.getCanvasHeight();
            field_5835.field_259.method_142();
            const var4 = field_5835.field_259.getCanvasWidth();
            const var5 = field_5835.field_259.getCanvasHeight();
            if (field_5835.getMainState() === ClientState.field_2241 && (var4 !== var2 || var5 !== var3)) {
                field_5835.field_2512.method_2812();
            }
        }
        field_5835.field_1523.method_138();
        if (field_5835.method_1784() !== undefined) {
            const var6 = (field_5835.method_1784() as { method_1629: () => unknown }).method_1629();
            if (var6 !== undefined) {
                (var6 as typeof var6 & { method_1758: (arg0: CoordFine) => void }).method_1758(field_5838);
            }
        }
        {
            var1 = true ? (var1 = field_5835.field_1706.method_2242()) : {};
            (
                SoundSystem.method_138 as ((arg0: typeof var1, arg1: typeof field_5838) => ReturnType<typeof SoundSystem.method_138>) &
                    typeof SoundSystem.method_138
            )(var1, field_5838);
        }
        if (field_5835.getMainState() === ClientState.STARTUP) {
            method_4667();
        } else if (field_5835.getMainState() === ClientState.field_2238) {
            field_5835.method_2229(ClientState.LOGINSCREEN);
        } else {
            {
                if (!field_5835.field_3076.isOpen()) {
                    field_5835.field_3076.method_444();
                }
            }
            field_5835.field_2370.method_142();
            method_4668();
            field_5847!.method_138();
            field_5835.field_2371.method_142(field_5839);
            {
                {
                    field_5835.field_1706.method_142(field_5839);
                }
                field_5835.interfaceManager.method_142();
                field_5835.field_3076.method_142();
            }
            field_5835.field_3255.method_142();
            field_5835.field_2511.method_142();
            field_5835.field_1707.method_142();
            {
                field_5835.field_2512.method_142();
                field_5835.field_2172.method_142();
                method_4669();
                method_4670();
                method_4671();
            }
            Mouse.method_722();
            field_5835.field_1815.method_142();
            if (field_5835.field_3256 !== undefined) {
                field_5835.field_3256.method_142();
            }
            {
                if (field_5835.getMainState() === ClientState.LOGINSCREEN) {
                    if (field_5839 % 1500 === 0) {
                        class_55.method_2745();
                    }
                }
            }
            {
                if (field_5844 !== undefined) {
                    if (field_5835.getMainState() === ClientState.LOGINSCREEN || field_5835.getMainState() === ClientState.field_2239 || field_5835.getMainState() === ClientState.field_2240) {
                        const var7 = field_5844!.method_2658();
                        SoundSystem.method_1373(var7, true);
                    }
                }
            }
        }

        if (field_5835.getMainState() !== ClientState.field_2241) {
            GameShell.method_955(true);
        }
        {
            if (ShaderManager.isShaderDeferred() || ShaderManager.isPreloadingShaders()) {
                GameShell.method_955(false);
            }
        }
        if (field_5835.getMainState() === ClientState.field_2241) {
            DeferredActionQueue.method_138();
        }
        field_5839++;
    }

    // 789 obf: bootstrap.cbl._cbb
    static readonly method_2826: (arg0: unknown) => void = method_4673;
}

// 789 obf: bootstrap.cbl.m
const field_5851 = quat4.create();
// 789 obf: bootstrap.cbl.r
const field_5852 = quat4.create();
// 789 obf: bootstrap.cbl.f
field_5834 = new Float64Array(3);

// 789 obf: bootstrap.cbl.b
const method_4674 = (arg0: unknown): void => {
    const var1 = field_5835.method_2233();
    (var1 as { field_1109: { setValue: (arg0: unknown) => void } }).field_1109.setValue(arg0);
    Js5Archive.method_148(arg0);
    field_5835.js5ResourceProvider.method_147();
    (var1 as { method_1054: () => void }).method_1054();
    field_5835.field_2512.method_2232(false);
    field_5835.field_3254.method_1541();
};

// 789 obf: bootstrap.cbl.H
method_4669 = (): void => {
    const var1 = field_5835.method_2233();
    if (field_5835.field_1706.method_2813()) {
        const var2 = field_5835.field_1706.method_2814();
        (var2 as { method_574: (arg0: Float32Array<ArrayBuffer>) => void }).method_574(field_5851);
        quat4.method_569(field_5851);
        let var3 = 300;
        if (Keyboard.method_937()) {
            var3 = 1e4;
        }
        if (Keyboard.isKeyHeld(33)) {
            field_5834[0] = 0;
            field_5834[1] = 0;
            field_5834[2] = var3;
            quat4.method_414(field_5851, field_5834);
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5834);
        } else if (Keyboard.isKeyHeld(49)) {
            field_5834[0] = 0;
            field_5834[1] = 0;
            field_5834[2] = -var3;
            quat4.method_414(field_5851, field_5834);
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5834);
        } else if (Keyboard.isKeyHeld(48)) {
            field_5834[0] = -var3;
            field_5834[1] = 0;
            field_5834[2] = 0;
            quat4.method_414(field_5851, field_5834);
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5834);
        } else if (Keyboard.isKeyHeld(50)) {
            field_5834[0] = var3;
            field_5834[1] = 0;
            field_5834[2] = 0;
            quat4.method_414(field_5851, field_5834);
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5834);
        } else if (Keyboard.isKeyHeld(32)) {
            field_5834[0] = 0;
            field_5834[1] = var3;
            field_5834[2] = 0;
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5834);
        } else if (Keyboard.isKeyHeld(64)) {
            field_5834[0] = 0;
            field_5834[1] = -var3;
            field_5834[2] = 0;
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5834);
        }
    }
};

// 789 obf: bootstrap.cbl.u
method_4670 = (): void => {
    if (field_5835.field_1706.method_2813()) {
        if (Mouse.method_718(Mouse.field_760)) {
            const var1 = field_5835.field_1706.method_2814();
            (var1 as { method_574: (arg0: Float32Array<ArrayBuffer>) => void }).method_574(field_5851);
            const var2 = Mouse.method_723();
            field_5834[0] = 1;
            field_5834[1] = 0;
            field_5834[2] = 0;
            quat4.method_567(field_5834, -var2.y / 100, field_5852);
            quat4.method_371(field_5852, field_5851, field_5851);
            field_5834[0] = 0;
            field_5834[1] = 1;
            field_5834[2] = 0;
            quat4.method_414(field_5851, field_5834);
            quat4.method_567(field_5834, -var2.x / 100, field_5852);
            quat4.method_371(field_5852, field_5851, field_5851);
            quat4.normalize(field_5851);
            (var1 as { setOrientation: (arg0: Float32Array<ArrayBuffer>) => void }).setOrientation(field_5851);
        }
    }
};
// 789 obf: bootstrap.cbl.j
let field_5853 = -1;

// 789 obf: bootstrap.cbl.D
method_4671 = (): void => {
    const var1 = class_128.method_732();
    if (field_5835.field_1706.method_2813()) {
        const var2 = field_5835.field_1706.method_2814() as {
            // 789 obf: bootstrap._tto
            method_574: (arg0: Float32Array) => void;

            // 789 obf: bootstrap.translate
            translate: (arg0: Float64Array) => void;

            // 789 obf: bootstrap.setOrientation
            setOrientation: (arg0: Float32Array) => void;

            // 789 obf: bootstrap._kkr
            method_563: (arg0: Float64Array) => void;

            // 789 obf: bootstrap._ezn
            method_2008: (arg0: Float32Array) => void;

            // 789 obf: bootstrap.rotate
            rotate: (arg0: Float32Array) => void;
        };
        var2.method_574(field_5851);
        quat4.method_569(field_5851);
        let var3 = 50;
        if (class_128.method_734(class_128.field_775)) {
            var3 = 10;
        }
        if (class_128.method_734(class_128.field_776)) {
            var3 = 200;
        }
        const var4 = class_128.method_733(class_128.field_765);
        const var5 = class_128.method_733(class_128.field_766);
        if (var4 > var1 || var4 < -var1 || var5 > var1 || var5 < -var1) {
            field_5834[0] = 0;
            field_5834[1] = 0;
            field_5834[2] = -var5 * var3;
            quat4.method_414(field_5851, field_5834);
            var2.translate(field_5834);
            field_5834[0] = var4 * var3;
            field_5834[1] = 0;
            field_5834[2] = 0;
            quat4.method_414(field_5851, field_5834);
            var2.translate(field_5834);
        }
        if (class_128.method_734(class_128.field_773)) {
            field_5834[0] = 0;
            field_5834[1] = var3;
            field_5834[2] = 0;
            var2.translate(field_5834);
        }
        if (class_128.method_734(class_128.field_774)) {
            field_5834[0] = 0;
            field_5834[1] = -var3;
            field_5834[2] = 0;
            var2.translate(field_5834);
        }
        const var6 = class_128.method_733(class_128.field_767);
        const var7 = class_128.method_733(class_128.field_768);
        if (var6 > var1 || var6 < -var1 || var7 > var1 || var7 < -var1) {
            var2.method_574(field_5851);
            field_5834[0] = 1;
            field_5834[1] = 0;
            field_5834[2] = 0;
            quat4.method_567(field_5834, -var7 / 100, field_5852);
            quat4.method_371(field_5852, field_5851, field_5851);
            field_5834[0] = 0;
            field_5834[1] = 1;
            field_5834[2] = 0;
            quat4.method_414(field_5851, field_5834);
            quat4.method_567(field_5834, -var6 / 100, field_5852);
            quat4.method_371(field_5852, field_5851, field_5851);
            var2.setOrientation(field_5851);
        }
    } else {
        const var8 = field_5835.field_1706.method_2242() as {
            // 789 obf: bootstrap._tto
            method_574: (arg0: Float32Array) => void;

            // 789 obf: bootstrap.translate
            translate: (arg0: Float64Array) => void;

            // 789 obf: bootstrap.setOrientation
            setOrientation: (arg0: Float32Array) => void;

            // 789 obf: bootstrap._kkr
            method_563: (arg0: Float64Array) => void;

            // 789 obf: bootstrap._ezn
            method_2008: (arg0: Float32Array) => void;

            // 789 obf: bootstrap.rotate
            rotate: (arg0: Float32Array) => void;
        };
        const var9 = class_128.method_733(class_128.field_765);
        const var10 = class_128.method_733(class_128.field_766);
        if (var9 > var1 || var9 < -var1 || var10 > var1 || var10 < -var1) {
            if (field_5853 < field_5839 - 10) {
                const var11 = (field_5835.method_1784() as { method_1629: () => unknown }).method_1629();
                if (var11 !== undefined) {
                    (var11 as typeof var11 & { method_1756: (arg0: CoordGrid, arg1: boolean) => void }).method_1756(field_5837, false);
                    const var12 = (var11 as typeof var11 & { method_1760: () => unknown }).method_1760();
                    const var13 = 2;
                    var8.method_563(field_5834);
                    let var14: number | undefined;
                    let var15: number | undefined;
                    if (var10 < -var1) {
                        var14 = Math.round(field_5837.x - field_5834[0] * var13);
                        var15 = Math.round(field_5837.field_118 - field_5834[2] * var13);
                    } else if (var10 > var1) {
                        var14 = Math.round(field_5837.x + field_5834[0] * var13);
                        var15 = Math.round(field_5837.field_118 + field_5834[2] * var13);
                    }

                    const var16 = (
                        MiniMenuActionsThreeDView.method_2801 as ((
                            arg0: typeof var14,
                            arg1: typeof var15,
                            arg2: number
                        ) => ReturnType<typeof MiniMenuActionsThreeDView.method_2801>) &
                            typeof MiniMenuActionsThreeDView.method_2801
                    )(var14, var15, 0);
                    field_5835.field_2370.method_2228().method_2083(var16);
                    field_5853 = field_5839;
                }
            }
        }
        const var17 = class_128.method_733(class_128.field_767);
        const var18 = class_128.method_733(class_128.field_768);
        if (var17 > var1 || var17 < -var1 || var18 > var1 || var18 < -var1) {
            field_5834[0] = 1;
            field_5834[1] = 0;
            field_5834[2] = 0;
            var8.method_2008(field_5851);
            quat4.method_414(field_5851, field_5834);
            quat4.method_567(field_5834, -var18 / 50, field_5851);
            var8.rotate(field_5851);
            field_5834[0] = 0;
            field_5834[1] = 1;
            field_5834[2] = 0;
            quat4.method_567(field_5834, var17 / 50, field_5851);
            quat4.normalize(field_5851);
            var8.rotate(field_5851);
        }
    }
};
