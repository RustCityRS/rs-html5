import type { class_120 } from '../unidentified/class_120';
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
import type { class_94 } from '../unidentified/class_94';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { GameShell } from '../framework/baseapp/GameShell';
import { SoundSystem } from '../game/runetek5/audio/SoundSystem';
import { DrawDistanceOption } from '../game/runetek5/clientoptions/options/DrawDistanceOption';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { DefaultsGroup } from '../game/runetek5/config/defaults/DefaultsGroup';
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
import { class_60 } from '../unidentified/class_60';
import { class_74 } from '../unidentified/class_74';
import { class_122 } from '../unidentified/class_122';
import { class_69 } from '../unidentified/class_69';
import { class_2 } from '../unidentified/class_2';
import { class_10 } from '../unidentified/class_10';
import { class_4 } from '../unidentified/class_4';
import { class_65 } from '../unidentified/class_65';
import { class_128 } from '../unidentified/class_128';
import { ClientState } from './ClientState';
import { DeferredActionQueue } from './logic/DeferredActionQueue';
import { ClientVarDomain } from './logic/var/ClientVarDomain';
import { MiniMenuActionsThreeDView } from './minimenu/MiniMenuActionsThreeDView';
import { BrowserCallbacks } from './web/BrowserCallbacks';

// 822 obf: bootstrap.yl.A
let method_4811: () => void;
// 822 obf: bootstrap.yl.z
let method_4812: () => void;
// 822 obf: bootstrap.yl.c
let field_5996: Float64Array<ArrayBuffer>;
// 822 obf: bootstrap.yl.I
let method_4813: () => void;
// 822 obf: bootstrap.yl.u
let method_4814: () => void;
// 822 obf: bootstrap.yl.g
let field_5997: number;
// 822 obf: bootstrap.yl.D
let method_4815: () => void;

// 822 obf: bootstrap.yl.t
let field_5998: {
    // 822 obf: bootstrap._ir
    field_1488: { service: () => void; method_1858: (arg0: unknown, arg1: number) => { method_2789: () => number } };

    // 822 obf: bootstrap._qa
    method_2415: () =>
        { method_33: () => void } | { service: () => number } | { method_1698: (arg0: { method_2789: () => unknown }) => number };
    // 822 obf: bootstrap._clc
    field_3246: { method_33: () => void };
    // 822 obf: bootstrap._cpy
    field_3361: Js5Preloader;
    // 822 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;

    // 822 obf: bootstrap._crg
    method_3018: (arg0: string) => void;
    // 822 obf: bootstrap._bi
    field_236: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_196: () => void };

    // 822 obf: bootstrap._ckb
    getMainState: () => number;
    // 822 obf: bootstrap._cog
    field_2876: { method_2928: () => void; method_196: () => void; method_2355: (arg0: boolean) => void };

    // 822 obf: bootstrap._cke
    method_1809: () => unknown;
    // 822 obf: bootstrap._coc
    field_1653: {
        method_3019: () => unknown;
        method_196: (arg0: number) => void;
        method_2354: () => unknown;
        method_3020: () => unknown;
        method_3021: () => unknown;
    };

    // 822 obf: bootstrap._ckc
    method_3022: (arg0: number) => void;
    // 822 obf: bootstrap._cng
    field_3362: { isOpen: () => unknown; method_33: () => void; method_196: () => void };
    // 822 obf: bootstrap._clv
    field_2356: { method_196: () => void; method_2173: () => { method_2088: (arg0: unknown) => void } };
    // 822 obf: bootstrap._cmy
    field_3103: { method_196: (arg0: number) => void; method_3023: (arg0: number) => void };
    // 822 obf: bootstrap._coy
    interfaceManager: { method_196: () => void };
    // 822 obf: bootstrap._cik
    field_2578: { method_196: () => void };
    // 822 obf: bootstrap._cln
    field_3363: { method_196: () => void };
    // 822 obf: bootstrap._og
    field_1654: { method_196: () => void };
    // 822 obf: bootstrap._cov
    field_3364: { method_196: () => void };
    // 822 obf: bootstrap._cmp
    field_1819: { method_196: () => void };
    // 822 obf: bootstrap._ckm
    field_3365: { method_196: () => void };

    // 822 obf: bootstrap._ckr
    method_2034: () => unknown;
    // 822 obf: bootstrap._cla
    sceneManager: {
        method_3024: (arg0: class_10 | null) => void;
        method_1810: () => { method_3025: () => void; method_3026: (arg0: unknown, arg1: unknown) => void };
    };
    // 822 obf: bootstrap._cmv
    field_3261: { method_196: () => void };
    // 822 obf: bootstrap._cko
    method_2314: () => class_94;
};
// 822 obf: bootstrap.yl.a
const field_5999 = 0;
// 822 obf: bootstrap.yl.e
const field_6000 = new CoordGrid();
// 822 obf: bootstrap.yl.x
const field_6001 = CoordFine();
// 822 obf: bootstrap.yl.C
let field_6002 = 0;

// 822 obf: bootstrap.yl.B
let field_6003: class_69 | null = null;

// 822 obf: bootstrap.yl.G
let field_6004: class_128 | null = null;

// 822 obf: bootstrap.yl.s
let field_6005: class_2 | null = null;

// 822 obf: bootstrap.yl.b
let field_6006: class_65 | null = null;

// 822 obf: bootstrap.yl.E
let field_6007: class_4 | null = null;

// 822 obf: bootstrap.yl.i
let field_6008: class_10 | null = null;

// 822 obf: bootstrap.yl.d
let field_6009: class_122 | null = null;

// 822 obf: bootstrap.yl.q
let field_6010: ClientVarDomain | null = null;

// 822 obf: bootstrap.yl.j
let field_6011: unknown = undefined;

// 822 obf: bootstrap.yl.o
const field_6013 = {
    // 822 obf: bootstrap.yl._kb
    ready(): boolean {
        return false;
    }
};

// 822 obf: bootstrap.yl.A
method_4811 = () => {
    if (!field_5998.js5ResourceProvider.method_144(Js5Archive.field_586)) {
        return;
    }
    let var1 = true;
    if (field_6005 === null) {
        const var2 = field_5998.js5ResourceProvider.getFile(Js5Archive.field_586, DefaultsGroup.field_2496, 0, Js5FetchPriority.field_191);
        if (var2 === null) {
            var1 = false;
        } else {
            field_6005 = new class_2({
                data: var2
            });
        }
    }
    {
        if (field_6003 === null) {
            const var3 = field_5998.js5ResourceProvider.getFile(
                Js5Archive.field_586,
                DefaultsGroup.field_3356,
                0,
                Js5FetchPriority.field_191
            );
            if (var3 === null) {
                var1 = false;
            } else {
                field_6003 = new class_69({
                    data: var3
                });
            }
        }
        if (field_6004 === null) {
            const var4 = field_5998.js5ResourceProvider.getFile(
                Js5Archive.field_586,
                DefaultsGroup.field_3265,
                0,
                Js5FetchPriority.field_191
            );
            if (var4 === null) {
                var1 = false;
            } else {
                field_6004 = new class_128({
                    data: var4
                });
            }
        }
        if (field_6006 === null) {
            const var5 = field_5998.js5ResourceProvider.getFile(
                Js5Archive.field_586,
                DefaultsGroup.field_3359,
                0,
                Js5FetchPriority.field_191
            );
            if (var5 === null) {
                var1 = false;
            } else {
                field_6006 = new class_65({
                    data: var5
                });
            }
        }
        if (field_6007 === null) {
            const var6 = field_5998.js5ResourceProvider.getFile(
                Js5Archive.field_586,
                DefaultsGroup.field_3357,
                0,
                Js5FetchPriority.field_191
            );
            if (var6 === null) {
                var1 = false;
            } else {
                field_6007 = new class_4({
                    data: var6
                });
            }
        }
        if (field_6008 === null) {
            const var7 = field_5998.js5ResourceProvider.getFile(
                Js5Archive.field_586,
                DefaultsGroup.field_3266,
                0,
                Js5FetchPriority.field_191
            );
            if (var7 === null) {
                var1 = false;
            } else {
                field_6008 = new class_10({
                    data: var7
                });
            }
        }
    }
    if (var1) {
        field_6009 = new class_122({
            field_1611: field_5998,
            field_2839: field_6005!.method_2937()
        });
        {
            {
                method_4817((field_5998.method_2034() as { field_1033: { getValue: () => unknown } }).field_1033.getValue());
                field_5998.sceneManager.method_3024(field_6008);
            }
            const var8 = document.getElementById('loadingImage');
            if (var8 !== null) {
                var8.style.display = 'none';
                const var9 = document.getElementById(GameShell.method_1000());
                var9!.style.display = 'block';
            }
        }
        field_5998.method_3022(ClientState.field_3247);
    }
};

// 822 obf: bootstrap.yl.z
method_4812 = (): void => {
    let var1 = (
        field_5998.method_2415() as (
            { method_33: () => void } | { service: () => number } | { method_1698: (arg0: { method_2789: () => unknown }) => number }
        ) & {
            service: () => number;
        }
    ).service();
    while (var1 !== -1) {
        method_4816(var1);
        field_5998.field_3103.method_3023(var1);
        var1 = (
            field_5998.method_2415() as (
                { method_33: () => void } | { service: () => number } | { method_1698: (arg0: { method_2789: () => unknown }) => number }
            ) & {
                service: () => number;
            }
        ).service();
    }
    field_5998.field_3261.method_196();
};

// 822 obf: bootstrap.yl.H
const method_4816 = (arg0: number) => {
    {
        const var1 = field_5998.field_1488.method_1858(VarDomainType.field_1548, arg0);
        const var2 = var1.method_2789();
        if (var2 === 0) {
            return;
        }
        const var3 = (
            field_5998.method_2415() as (
                { method_33: () => void } | { service: () => number } | { method_1698: (arg0: { method_2789: () => unknown }) => number }
            ) & {
                method_1698: (arg0: { method_2789: () => number }) => number;
            }
        ).method_1698(var1);
        if (var2 === 5) {
            (field_5998.method_2034() as { method_1033: (arg0: boolean) => void }).method_1033(var3 !== 0);
        }
        if (var2 === 6) {
            field_6003!.method_2334(var3 === 0);
        }
    }
};

// 822 obf: bootstrap.yl.k
const method_4817 = (arg0: unknown): void => {
    {
        const var1 = field_5998.method_2034();
        let var2: number;
        const selector = arg0;
        if (selector === DrawDistanceOption.field_1024) {
            var2 = LODLevel.field_395;
        } else if (selector === DrawDistanceOption.LOW) {
            var2 = LODLevel.HIGH;
        } else if (selector === DrawDistanceOption.field_206) {
            var2 = LODLevel.field_206;
        } else if (selector === DrawDistanceOption.HIGH) {
            var2 = LODLevel.LOW;
        } else if (selector === DrawDistanceOption.field_395) {
            var2 = LODLevel.field_1024;
        } else {
            throw new Error('777 ' + arg0);
        }
        (
            var1 as {
                field_1033: {
                    setValue: (
                        arg0: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_196: () => void },
                        arg1: unknown,
                        arg2: unknown
                    ) => void;
                };
            }
        ).field_1033.setValue(field_5998.field_236, field_5998.field_1653.method_2354(), arg0);
        if (LODConstants.method_2360() === -1 || LODConstants.method_2360() <= var2) {
            LODConstants.method_2359(var2);
        }
        const var3 = field_5998.field_1653.method_3019();
        if ((var3 as { ready: () => unknown }).ready()) {
            (var3 as { method_2614: (arg0: Float64Array<ArrayBuffer>) => void }).method_2614(field_5996);
            const var4 = field_5998.sceneManager.method_1810();
            if (var4 !== null) {
                var4.method_3025();
                (var3 as { method_2608: () => void }).method_2608();
                var4.method_3026(
                    (var3 as { getNear: () => unknown }).getNear(),
                    (var3 as { getDistanceForLOD: () => unknown }).getDistanceForLOD()
                );
            }
        }
        (var1 as { method_1034: () => void }).method_1034();
        field_5998.field_2876.method_2355(false);
    }
};

// 822 obf: bootstrap.yl.v
// 822 obf: bootstrap.yl
export class GameStateManager {
    private constructor() {}

    // 822 obf: bootstrap.yl._caa
    static method_1681(): number {
        return field_6002;
    }

    // 822 obf: bootstrap.yl._cab
    static getGraphicsDefaults(): class_69 | null {
        return field_6003;
    }

    // 822 obf: bootstrap.yl._cad
    static method_3027(): class_128 | null {
        return field_6004;
    }

    // 822 obf: bootstrap.yl._cae
    static method_2936(): class_2 | null {
        return field_6005;
    }

    // 822 obf: bootstrap.yl._caf
    static method_1856(): class_65 | null {
        return field_6006;
    }

    // 822 obf: bootstrap.yl._cag
    static method_3028(): class_4 | null {
        return field_6007;
    }

    // 822 obf: bootstrap.yl._cah
    static method_3029(): class_10 | null {
        return field_6008;
    }

    // 822 obf: bootstrap.yl._cai
    static method_3030(): class_122 | null {
        return field_6009;
    }

    // 822 obf: bootstrap.yl._cak
    static method_3031(): ClientVarDomain | null {
        return field_6010;
    }

    // 822 obf: bootstrap.yl._cal
    static method_2212(): unknown {
        return field_6011;
    }

    // 822 obf: bootstrap.yl._cam
    static method_3032(): void {
        field_6011 = undefined;
    }

    // 822 obf: bootstrap.yl._can
    static method_3033(): void {
        if (field_6011 === undefined) {
            field_6011 = new class_74();
        }
    }

    // 822 obf: bootstrap.yl._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._ir
        field_1488: { service: () => void; method_1858: (arg0: unknown, arg1: number) => { method_2789: () => number } };

        // 822 obf: bootstrap._qa
        method_2415: () =>
            { method_33: () => void } | { service: () => number } | { method_1698: (arg0: { method_2789: () => unknown }) => number };
        // 822 obf: bootstrap._clc
        field_3246: { method_33: () => void };
        // 822 obf: bootstrap._cpy
        field_3361: Js5Preloader;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 822 obf: bootstrap._crg
        method_3018: (arg0: string) => void;
        // 822 obf: bootstrap._bi
        field_236: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_196: () => void };

        // 822 obf: bootstrap._ckb
        getMainState: () => number;
        // 822 obf: bootstrap._cog
        field_2876: typeof ClientWatch;

        // 822 obf: bootstrap._cke
        method_1809: () => unknown;
        // 822 obf: bootstrap._coc
        field_1653: typeof MainLogicManager;

        // 822 obf: bootstrap._ckc
        method_3022: (arg0: number) => void;
        // 822 obf: bootstrap._cng
        field_3362: typeof MiniMenu;
        // 822 obf: bootstrap._clv
        field_2356: { method_196: () => void; method_2173: () => { method_2088: (arg0: unknown) => void } };
        // 822 obf: bootstrap._cmy
        field_3103: typeof class_120;
        // 822 obf: bootstrap._coy
        interfaceManager: typeof InterfaceManager;
        // 822 obf: bootstrap._cik
        field_2578: typeof LoginManager;
        // 822 obf: bootstrap._cln
        field_3363: typeof AccountCreationManager;
        // 822 obf: bootstrap._og
        field_1654: typeof ScriptRunner;
        // 822 obf: bootstrap._cov
        field_3364: typeof MapOverlayManager;
        // 822 obf: bootstrap._cmp
        field_1819: typeof RelationshipManager;
        // 822 obf: bootstrap._ckm
        field_3365: { method_196: () => void };

        // 822 obf: bootstrap._ckr
        method_2034: () => unknown;
        // 822 obf: bootstrap._cla
        sceneManager: {
            method_3024: (arg0: class_10 | null) => void;
            method_1810: () => { method_3025: () => void; method_3026: (arg0: unknown, arg1: unknown) => void };
        };
        // 822 obf: bootstrap._cmv
        field_3261: typeof DelayedStateChange;
        // 822 obf: bootstrap._cko
        method_2314: () => class_94;
    }): void {
        field_5998 = arg0;
    }

    // 822 obf: bootstrap.yl._car
    static method_2255(arg0: unknown, arg1: number): void {
        const var1 = field_6009!.method_2316();
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = new PlayerStat({
                field_2796: field_6005!.method_2938(var2),
                field_2797: false
            });
            var1[var2] = var3;
        }
        if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_3248) {
            field_6010 = (
                ClientVarDomain as ((arg0: {
                    field_1611: {
                        // 822 obf: bootstrap._ir
                        field_1488: { service: () => void; method_1858: (arg0: unknown, arg1: number) => { method_2789: () => number } };

                        // 822 obf: bootstrap._qa
                        method_2415: () =>
                            | { method_33: () => void }
                            | { service: () => number }
                            | { method_1698: (arg0: { method_2789: () => unknown }) => number };
                        // 822 obf: bootstrap._clc
                        field_3246: { method_33: () => void };
                        // 822 obf: bootstrap._cpy
                        field_3361: { method_3017: (arg0: number) => void; service: () => void; method_1533: () => void };
                        // 822 obf: bootstrap._bj
                        js5ResourceProvider: typeof Js5ResourceProvider;

                        // 822 obf: bootstrap._crg
                        method_3018: (arg0: string) => void;
                        // 822 obf: bootstrap._bi
                        field_236: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_196: () => void };

                        // 822 obf: bootstrap._ckb
                        getMainState: () => number;
                        // 822 obf: bootstrap._cog
                        field_2876: { method_2928: () => void; method_196: () => void; method_2355: (arg0: boolean) => void };

                        // 822 obf: bootstrap._cke
                        method_1809: () => unknown;
                        // 822 obf: bootstrap._coc
                        field_1653: {
                            method_3019: () => unknown;
                            method_196: (arg0: number) => void;
                            method_2354: () => unknown;
                            method_3020: () => unknown;
                            method_3021: () => unknown;
                        };

                        // 822 obf: bootstrap._ckc
                        method_3022: (arg0: number) => void;
                        // 822 obf: bootstrap._cng
                        field_3362: { isOpen: () => unknown; method_33: () => void; method_196: () => void };
                        // 822 obf: bootstrap._clv
                        field_2356: { method_196: () => void; method_2173: () => { method_2088: (arg0: unknown) => void } };
                        // 822 obf: bootstrap._cmy
                        field_3103: { method_196: (arg0: number) => void; method_3023: (arg0: number) => void };
                        // 822 obf: bootstrap._coy
                        interfaceManager: { method_196: () => void };
                        // 822 obf: bootstrap._cik
                        field_2578: { method_196: () => void };
                        // 822 obf: bootstrap._cln
                        field_3363: { method_196: () => void };
                        // 822 obf: bootstrap._og
                        field_1654: { method_196: () => void };
                        // 822 obf: bootstrap._cov
                        field_3364: { method_196: () => void };
                        // 822 obf: bootstrap._cmp
                        field_1819: { method_196: () => void };
                        // 822 obf: bootstrap._ckm
                        field_3365: { method_196: () => void };

                        // 822 obf: bootstrap._ckr
                        method_2034: () => unknown;
                        // 822 obf: bootstrap._cla
                        sceneManager: {
                            method_3024: (arg0: class_10 | null) => void;
                            method_1810: () => { method_3025: () => void; method_3026: (arg0: unknown, arg1: unknown) => void };
                        };
                        // 822 obf: bootstrap._cmv
                        field_3261: { method_196: () => void };
                        // 822 obf: bootstrap._cko
                        method_2314: () => class_94;
                    };
                    field_1488: { service: () => void; method_1858: (arg0: unknown, arg1: number) => { method_2789: () => number } };
                }) => ClientVarDomain) &
                    typeof ClientVarDomain
            )({
                field_1611: field_5998,
                field_1488: field_5998.field_1488
            });
        }
        if (arg1 === ClientState.field_3252 || arg1 === ClientState.field_3253) {
            field_6010!.method_2986();
        }
        (
            field_5998.method_2415() as (
                { method_33: () => void } | { service: () => number } | { method_1698: (arg0: { method_2789: () => unknown }) => number }
            ) & {
                method_33: () => void;
            }
        ).method_33();
        {
            field_5998.field_3246.method_33();
        }
        {
            BrowserCallbacks.method_3008();
        }
        let var4: number | undefined;
        const var5 = (
            globalThis as typeof globalThis & {
                // 822 obf: bootstrap._kgq
                field_37: boolean;
            }
        ).field_37;
        if (!var5 || arg1 === ClientState.field_3250) {
            var4 = 0;
        } else if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_3248 || arg1 === ClientState.field_3249) {
            var4 = 50;
        }

        (field_5998.field_3361.method_3017 as ((arg0: typeof var4) => void) & typeof field_5998.field_3361.method_3017)(var4);
        if (field_6010 !== null) {
            field_6010.method_2987();
        }
    }

    // 822 obf: bootstrap.yl._rt
    static method_196(): void {
        let var1: unknown;

        field_5998.js5ResourceProvider.service();
        field_5998.field_3361.service();
        if (field_5998.js5ResourceProvider.method_1458() > 3) {
            if (window.location.protocol !== 'https:') {
                window.parent.location.href = 'https:' + window.parent.location.href.substring(window.parent.location.protocol.length);
            } else {
                field_5998.method_3018('js5connect');
            }
            GameShell.method_998();
            return;
        }
        {
            const var2 = field_5998.field_236.getCanvasWidth();
            const var3 = field_5998.field_236.getCanvasHeight();
            field_5998.field_236.method_196();
            const var4 = field_5998.field_236.getCanvasWidth();
            const var5 = field_5998.field_236.getCanvasHeight();
            if (field_5998.getMainState() === ClientState.field_3250 && (var4 !== var2 || var5 !== var3)) {
                field_5998.field_2876.method_2928();
            }
        }
        field_5998.field_1488.service();
        {
            if (field_5998.method_1809() !== undefined) {
                const var6 = (field_5998.method_1809() as { method_1608: () => unknown }).method_1608();
                if (var6 !== undefined) {
                    (var6 as typeof var6 & { method_1783: (arg0: CoordFine) => void }).method_1783(field_6001);
                }
            }
            var1 = true ? (var1 = field_5998.field_1653.method_3019()) : {};
            (
                SoundSystem.service as ((arg0: typeof var1, arg1: typeof field_6001) => ReturnType<typeof SoundSystem.service>) &
                    typeof SoundSystem.service
            )(var1, field_6001);
        }
        if (field_5998.getMainState() === ClientState.STARTUP) {
            method_4811();
        } else if (field_5998.getMainState() === ClientState.field_3247) {
            field_5998.method_3022(ClientState.LOGINSCREEN);
        } else {
            {
                if (!field_5998.field_3362.isOpen()) {
                    field_5998.field_3362.method_33();
                }
            }
            field_5998.field_2356.method_196();
            method_4812();
            if (field_5998.getMainState() === ClientState.field_3250) {
                field_6010!.service();
            }
            field_5998.field_3103.method_196(field_6002);
            {
                {
                    field_5998.field_1653.method_196(field_6002);
                }
                field_5998.interfaceManager.method_196();
                field_5998.field_3362.method_196();
            }
            field_5998.field_2578.method_196();
            field_5998.field_3363.method_196();
            field_5998.field_1654.method_196();
            {
                field_5998.field_2876.method_196();
                field_5998.field_3364.method_196();
                method_4813();
                method_4814();
                method_4815();
            }
            {
                Mouse.method_991();
            }
            field_5998.field_1819.method_196();
            if (field_5998.field_3365 !== undefined) {
                field_5998.field_3365.method_196();
            }
            {
                if (field_5998.getMainState() === ClientState.LOGINSCREEN) {
                    if (field_6002 % 1500 === 0) {
                        BrowserCallbacks.method_3008();
                    }
                }
            }
            {
                if (field_6007 !== undefined) {
                    if (field_5998.getMainState() === ClientState.LOGINSCREEN || field_5998.getMainState() === ClientState.field_3248 || field_5998.getMainState() === ClientState.field_3249) {
                        const var7 = field_6007!.method_3006();
                        SoundSystem.method_1487(var7, true);
                    }
                }
            }
        }

        if (field_5998.getMainState() !== ClientState.field_3250) {
            GameShell.method_1006(true);
        }
        {
            if (ShaderManager.isShaderDeferred() || ShaderManager.isPreloadingShaders()) {
                GameShell.method_1006(false);
            }
        }
        if (field_5998.getMainState() === ClientState.field_3250) {
            DeferredActionQueue.service();
        }
        field_6002++;
    }

    // 822 obf: bootstrap.yl._cay
    static readonly method_3034: (arg0: unknown) => void = method_4817;
}

// 822 obf: bootstrap.yl.m
const field_6014 = quat4.create();
// 822 obf: bootstrap.yl.r
const field_6015 = quat4.create();
// 822 obf: bootstrap.yl.c
field_5996 = new Float64Array(3);

// 822 obf: bootstrap.yl.h
const method_4818 = (arg0: unknown): void => {
    const var1 = field_5998.method_2034();
    (var1 as { field_1023: { setValue: (arg0: unknown) => void } }).field_1023.setValue(arg0);
    Js5Archive.method_447(arg0);
    field_5998.js5ResourceProvider.method_473();
    (var1 as { method_1034: () => void }).method_1034();
    field_5998.field_2876.method_2355(false);
    field_5998.field_3361.method_1533();
};
{
    method_4813 = (): void => {
        const var1 = field_5998.method_2034();
        if (field_5998.field_1653.method_3020()) {
            const var2 = field_5998.field_1653.method_3021();
            (var2 as { method_699: (arg0: Float32Array<ArrayBuffer>) => void }).method_699(field_6014);
            quat4.method_548(field_6014);
            let var3 = 300;
            if (Keyboard.method_802()) {
                var3 = 1e4;
            }
            if (Keyboard.isKeyHeld(33)) {
                field_5996[0] = 0;
                field_5996[1] = 0;
                field_5996[2] = var3;
                quat4.method_243(field_6014, field_5996);
                (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5996);
            } else if (Keyboard.isKeyHeld(49)) {
                field_5996[0] = 0;
                field_5996[1] = 0;
                field_5996[2] = -var3;
                quat4.method_243(field_6014, field_5996);
                (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5996);
            } else if (Keyboard.isKeyHeld(48)) {
                field_5996[0] = -var3;
                field_5996[1] = 0;
                field_5996[2] = 0;
                quat4.method_243(field_6014, field_5996);
                (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5996);
            } else if (Keyboard.isKeyHeld(50)) {
                field_5996[0] = var3;
                field_5996[1] = 0;
                field_5996[2] = 0;
                quat4.method_243(field_6014, field_5996);
                (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5996);
            } else if (Keyboard.isKeyHeld(32)) {
                field_5996[0] = 0;
                field_5996[1] = var3;
                field_5996[2] = 0;
                (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5996);
            } else if (Keyboard.isKeyHeld(64)) {
                field_5996[0] = 0;
                field_5996[1] = -var3;
                field_5996[2] = 0;
                (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5996);
            }
        }
    };

    method_4814 = (): void => {
        if (field_5998.field_1653.method_3020()) {
            if (Mouse.method_987(Mouse.field_1002)) {
                const var1 = field_5998.field_1653.method_3021();
                (var1 as { method_699: (arg0: Float32Array<ArrayBuffer>) => void }).method_699(field_6014);
                const var2 = Mouse.method_992();
                field_5996[0] = 1;
                field_5996[1] = 0;
                field_5996[2] = 0;
                quat4.method_546(field_5996, -var2.y / 100, field_6015);
                quat4.method_227(field_6015, field_6014, field_6014);
                field_5996[0] = 0;
                field_5996[1] = 1;
                field_5996[2] = 0;
                quat4.method_243(field_6014, field_5996);
                quat4.method_546(field_5996, -var2.x / 100, field_6015);
                quat4.method_227(field_6015, field_6014, field_6014);
                quat4.normalize(field_6014);
                (var1 as { setOrientation: (arg0: Float32Array<ArrayBuffer>) => void }).setOrientation(field_6014);
            }
        }
    };
    field_5997 = -1;
    method_4815 = (): void => {
        const var1 = class_60.method_793();
        if (field_5998.field_1653.method_3020()) {
            const var2 = field_5998.field_1653.method_3021() as {
                // 822 obf: bootstrap._uih
                method_699: (arg0: Float32Array) => void;

                // 822 obf: bootstrap.translate
                translate: (arg0: Float64Array) => void;

                // 822 obf: bootstrap.setOrientation
                setOrientation: (arg0: Float32Array) => void;

                // 822 obf: bootstrap._kom
                method_697: (arg0: Float64Array) => void;

                // 822 obf: bootstrap._fdf
                method_2171: (arg0: Float32Array) => void;

                // 822 obf: bootstrap.rotate
                rotate: (arg0: Float32Array) => void;
            };
            var2.method_699(field_6014);
            quat4.method_548(field_6014);
            let var3 = 50;
            if (class_60.method_795(class_60.field_860)) {
                var3 = 10;
            }
            if (class_60.method_795(class_60.field_861)) {
                var3 = 200;
            }
            const var4 = class_60.method_794(class_60.field_850);
            const var5 = class_60.method_794(class_60.field_851);
            if (var4 > var1 || var4 < -var1 || var5 > var1 || var5 < -var1) {
                field_5996[0] = 0;
                field_5996[1] = 0;
                field_5996[2] = -var5 * var3;
                quat4.method_243(field_6014, field_5996);
                var2.translate(field_5996);
                field_5996[0] = var4 * var3;
                field_5996[1] = 0;
                field_5996[2] = 0;
                quat4.method_243(field_6014, field_5996);
                var2.translate(field_5996);
            }
            if (class_60.method_795(class_60.field_858)) {
                field_5996[0] = 0;
                field_5996[1] = var3;
                field_5996[2] = 0;
                var2.translate(field_5996);
            }
            if (class_60.method_795(class_60.field_859)) {
                field_5996[0] = 0;
                field_5996[1] = -var3;
                field_5996[2] = 0;
                var2.translate(field_5996);
            }
            const var6 = class_60.method_794(class_60.field_852);
            const var7 = class_60.method_794(class_60.field_853);
            if (var6 > var1 || var6 < -var1 || var7 > var1 || var7 < -var1) {
                var2.method_699(field_6014);
                field_5996[0] = 1;
                field_5996[1] = 0;
                field_5996[2] = 0;
                quat4.method_546(field_5996, -var7 / 100, field_6015);
                quat4.method_227(field_6015, field_6014, field_6014);
                field_5996[0] = 0;
                field_5996[1] = 1;
                field_5996[2] = 0;
                quat4.method_243(field_6014, field_5996);
                quat4.method_546(field_5996, -var6 / 100, field_6015);
                quat4.method_227(field_6015, field_6014, field_6014);
                var2.setOrientation(field_6014);
            }
        } else {
            const var8 = field_5998.field_1653.method_3019() as {
                // 822 obf: bootstrap._uih
                method_699: (arg0: Float32Array) => void;

                // 822 obf: bootstrap.translate
                translate: (arg0: Float64Array) => void;

                // 822 obf: bootstrap.setOrientation
                setOrientation: (arg0: Float32Array) => void;

                // 822 obf: bootstrap._kom
                method_697: (arg0: Float64Array) => void;

                // 822 obf: bootstrap._fdf
                method_2171: (arg0: Float32Array) => void;

                // 822 obf: bootstrap.rotate
                rotate: (arg0: Float32Array) => void;
            };
            const var9 = class_60.method_794(class_60.field_850);
            const var10 = class_60.method_794(class_60.field_851);
            if (var9 > var1 || var9 < -var1 || var10 > var1 || var10 < -var1) {
                if (field_5997 < field_6002 - 10) {
                    const var11 = (field_5998.method_1809() as { method_1608: () => unknown }).method_1608();
                    if (var11 !== undefined) {
                        (var11 as typeof var11 & { method_1781: (arg0: CoordGrid, arg1: boolean) => void }).method_1781(field_6000, false);
                        const var12 = (var11 as typeof var11 & { method_1785: () => unknown }).method_1785();
                        const var13 = 2;
                        var8.method_697(field_5996);
                        let var14: number | undefined;
                        let var15: number | undefined;
                        if (var10 < -var1) {
                            var14 = Math.round(field_6000.x - field_5996[0] * var13);
                            var15 = Math.round(field_6000.field_1519 - field_5996[2] * var13);
                        } else if (var10 > var1) {
                            var14 = Math.round(field_6000.x + field_5996[0] * var13);
                            var15 = Math.round(field_6000.field_1519 + field_5996[2] * var13);
                        }

                        const var16 = (
                            MiniMenuActionsThreeDView.method_3002 as ((
                                arg0: typeof var14,
                                arg1: typeof var15,
                                arg2: number
                            ) => ReturnType<typeof MiniMenuActionsThreeDView.method_3002>) &
                                typeof MiniMenuActionsThreeDView.method_3002
                        )(var14, var15, 0);
                        field_5998.field_2356.method_2173().method_2088(var16);
                        field_5997 = field_6002;
                    }
                }
            }
            const var17 = class_60.method_794(class_60.field_852);
            const var18 = class_60.method_794(class_60.field_853);
            if (var17 > var1 || var17 < -var1 || var18 > var1 || var18 < -var1) {
                field_5996[0] = 1;
                field_5996[1] = 0;
                field_5996[2] = 0;
                var8.method_2171(field_6014);
                quat4.method_243(field_6014, field_5996);
                quat4.method_546(field_5996, -var18 / 50, field_6014);
                var8.rotate(field_6014);
                field_5996[0] = 0;
                field_5996[1] = 1;
                field_5996[2] = 0;
                quat4.method_546(field_5996, var17 / 50, field_6014);
                quat4.normalize(field_6014);
                var8.rotate(field_6014);
            }
        }
    };
}
