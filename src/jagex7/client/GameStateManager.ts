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
import type { TransmissionManager } from './network/TransmissionManager';
import type { Js5Preloader } from '../js5/Js5Preloader';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { class_71 } from '../unidentified/class_71';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { GameShell } from '../framework/baseapp/GameShell';
import { SoundSystem } from '../game/runetek5/audio/SoundSystem';
import { DrawDistanceOption } from '../game/runetek5/clientoptions/options/DrawDistanceOption';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { DefaultsGroup } from '../game/runetek5/config/defaults/DefaultsGroup';
import { VarContainerSparse } from '../game/runetek5/config/vartype/VarContainerSparse';
import { VarDomainType } from '../game/runetek5/config/vartype/constants/VarDomainType';
import { LODConstants } from '../game/runetek5/lod/LODConstants';
import { LODLevel } from '../game/runetek5/lod/LODLevel';
import { PlayerStat } from '../game/runetek5/player/PlayerStat';
import { GamepadInput } from '../game/shared/framework/input/GamepadInput';
import { Keyboard } from '../game/shared/framework/input/Keyboard';
import { Mouse } from '../game/shared/framework/input/Mouse';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { quat4 } from '../glMatrix/quat4';
import { ShaderManager } from '../graphics/runetek7/materials/shaders/ShaderManager';
import { class_80 } from '../unidentified/class_80';
import { class_32 } from '../unidentified/class_32';
import { class_79 } from '../unidentified/class_79';
import { class_123 } from '../unidentified/class_123';
import { class_118 } from '../unidentified/class_118';
import { class_110 } from '../unidentified/class_110';
import { class_30 } from '../unidentified/class_30';
import { ClientState } from './ClientState';
import { DeferredActionQueue } from './logic/DeferredActionQueue';
import { ClientVarDomain } from './logic/var/ClientVarDomain';
import { BrowserCallbacks } from './web/BrowserCallbacks';

// 855 obf: bootstrap.bxn.A
let method_4918: () => void;
// 855 obf: bootstrap.bxn.y
let method_4919: () => void;
// 855 obf: bootstrap.bxn.c
let field_6232: Float64Array<ArrayBuffer>;
// 855 obf: bootstrap.bxn.G
let method_4920: () => void;
// 855 obf: bootstrap.bxn.s
let method_4921: () => void;
// 855 obf: bootstrap.bxn.C
let method_4922: () => void;

// 855 obf: bootstrap.bxn.r
let field_6233: {
    // 855 obf: bootstrap._il
    field_1634: { service: () => void; method_1999: (arg0: unknown, arg1: number) => { method_2110: () => number } };

    // 855 obf: bootstrap._qg
    method_1976: () =>
        { method_380: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2110: () => unknown }) => number };
    // 855 obf: bootstrap._ckz
    field_3125: { method_380: () => void };
    // 855 obf: bootstrap._cpr
    field_3615: Js5Preloader;
    // 855 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;

    // 855 obf: bootstrap._cqw
    method_3556: (arg0: string) => void;
    // 855 obf: bootstrap._bi
    field_129: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_124: () => void };

    // 855 obf: bootstrap._cjx
    getMainState: () => number;
    // 855 obf: bootstrap._cnv
    field_3616: typeof ClientWatch;

    // 855 obf: bootstrap._cka
    method_1149: () => unknown;
    // 855 obf: bootstrap._cnr
    field_2774: typeof MainLogicManager;

    // 855 obf: bootstrap._cjz
    method_3122: (arg0: number) => void;
    // 855 obf: bootstrap._cmy
    field_1582: typeof MiniMenu;
    // 855 obf: bootstrap._clt
    field_1579: { method_124: () => void };
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;
    // 855 obf: bootstrap._coj
    interfaceManager: typeof InterfaceManager;
    // 855 obf: bootstrap._cie
    field_3329: typeof LoginManager;
    // 855 obf: bootstrap._clm
    field_3537: typeof AccountCreationManager;
    // 855 obf: bootstrap._om
    field_1584: typeof ScriptRunner;
    // 855 obf: bootstrap._cof
    field_1635: typeof MapOverlayManager;
    // 855 obf: bootstrap._cmj
    field_2749: typeof RelationshipManager;
    // 855 obf: bootstrap._cki
    field_3617: { method_124: () => void };

    // 855 obf: bootstrap._ckn
    method_1315: () => unknown;
    // 855 obf: bootstrap._ckv
    sceneManager: {
        method_3557: (arg0: class_118 | null) => void;
        method_1323: () => { method_3558: () => void; method_3559: (arg0: unknown, arg1: unknown) => void };
    };
    // 855 obf: bootstrap._cmp
    field_1581: typeof DelayedStateChange;
    // 855 obf: bootstrap._ckj
    method_2481: () => class_71;
};
// 855 obf: bootstrap.bxn.a
const field_6234 = 0;
// 855 obf: bootstrap.bxn.u
const field_6235 = CoordFine();
// 855 obf: bootstrap.bxn.e
let field_6236 = 0;

// 855 obf: bootstrap.bxn.j
let field_6237: class_79 | null = null;

// 855 obf: bootstrap.bxn.E
let field_6238: class_32 | null = null;

// 855 obf: bootstrap.bxn.o
let field_6239: class_110 | null = null;

// 855 obf: bootstrap.bxn.b
let field_6240: class_123 | null = null;

// 855 obf: bootstrap.bxn.D
let field_6241: class_80 | null = null;

// 855 obf: bootstrap.bxn.z
let field_6242: class_118 | null = null;

// 855 obf: bootstrap.bxn.d
let field_6243: class_30 | null = null;

// 855 obf: bootstrap.bxn.m
let field_6244: ClientVarDomain | null = null;

// 855 obf: bootstrap.bxn.g
let field_6245: unknown = undefined;

// 855 obf: bootstrap.bxn.k
const field_6247 = {
    // 855 obf: bootstrap.bxn._jw
    ready(): boolean {
        return false;
    }
};

// 855 obf: bootstrap.bxn.A
method_4918 = () => {
    if (!field_6233.js5ResourceProvider.method_153(Js5Archive.field_411)) {
        return;
    }
    let var1 = true;
    if (field_6239 === null) {
        const var2 = field_6233.js5ResourceProvider.getFile(Js5Archive.field_411, DefaultsGroup.field_1271, 0, Js5FetchPriority.field_324);
        if (var2 === null) {
            var1 = false;
        } else {
            field_6239 = new class_110({
                data: var2
            });
        }
    }
    {
        if (field_6237 === null) {
            const var3 = field_6233.js5ResourceProvider.getFile(
                Js5Archive.field_411,
                DefaultsGroup.field_3610,
                0,
                Js5FetchPriority.field_324
            );
            if (var3 === null) {
                var1 = false;
            } else {
                field_6237 = new class_79({
                    data: var3
                });
            }
        }
        if (field_6238 === null) {
            const var4 = field_6233.js5ResourceProvider.getFile(
                Js5Archive.field_411,
                DefaultsGroup.field_1339,
                0,
                Js5FetchPriority.field_324
            );
            if (var4 === null) {
                var1 = false;
            } else {
                field_6238 = new class_32({
                    data: var4
                });
            }
        }
        if (field_6240 === null) {
            const var5 = field_6233.js5ResourceProvider.getFile(
                Js5Archive.field_411,
                DefaultsGroup.field_3613,
                0,
                Js5FetchPriority.field_324
            );
            if (var5 === null) {
                var1 = false;
            } else {
                field_6240 = new class_123({
                    data: var5
                });
            }
        }
        if (field_6241 === null) {
            const var6 = field_6233.js5ResourceProvider.getFile(
                Js5Archive.field_411,
                DefaultsGroup.field_3611,
                0,
                Js5FetchPriority.field_324
            );
            if (var6 === null) {
                var1 = false;
            } else {
                field_6241 = new class_80({
                    data: var6
                });
            }
        }
        if (field_6242 === null) {
            const var7 = field_6233.js5ResourceProvider.getFile(
                Js5Archive.field_411,
                DefaultsGroup.field_1340,
                0,
                Js5FetchPriority.field_324
            );
            if (var7 === null) {
                var1 = false;
            } else {
                field_6242 = new class_118({
                    data: var7
                });
            }
        }
    }
    if (var1) {
        field_6243 = new class_30({
            field_3189: field_6233,
            field_3614: field_6239!.method_3544()
        });
        {
            {
                method_4924((field_6233.method_1315() as { field_1909: { getValue: () => unknown } }).field_1909.getValue());
                field_6233.sceneManager.method_3557(field_6242);
            }
            const var8 = document.getElementById('loadingImage');
            if (var8 !== null) {
                var8.style.display = 'none';
                const var9 = document.getElementById(GameShell.method_294());
                var9!.style.display = 'block';
            }
        }
        field_6233.method_3122(ClientState.field_784);
    }
};

// 855 obf: bootstrap.bxn.y
method_4919 = (): void => {
    let var1 = (
        field_6233.method_1976() as (
            { method_380: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2110: () => unknown }) => number }
        ) & {
            service: () => number;
        }
    ).service();
    while (var1 !== -1) {
        method_4923(var1);
        field_6233.field_2489.method_3270(var1);
        var1 = (
            field_6233.method_1976() as (
                { method_380: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2110: () => unknown }) => number }
            ) & {
                service: () => number;
            }
        ).service();
    }
    field_6233.field_1581.method_124();
};

// 855 obf: bootstrap.bxn.F
const method_4923 = (arg0: number) => {
    {
        const var1 = field_6233.field_1634.method_1999(VarDomainType.field_1111, arg0);
        const var2 = var1.method_2110();
        if (var2 === 0) {
            return;
        }
        const var3 = (
            field_6233.method_1976() as (
                { method_380: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2110: () => unknown }) => number }
            ) & {
                getVarValue: (arg0: { method_2110: () => number }) => number;
            }
        ).getVarValue(var1);
        if (var2 === 5) {
            (field_6233.method_1315() as { method_1643: (arg0: boolean) => void }).method_1643(var3 !== 0);
        }
        if (var2 === 6) {
            field_6237!.method_3530(var3 === 0);
        }
    }
};

// 855 obf: bootstrap.bxn.q
const method_4924 = (arg0: unknown): void => {
    {
        const var1 = field_6233.method_1315();
        let var2: number;
        const selector = arg0;
        if (selector === DrawDistanceOption.field_1883) {
            var2 = LODLevel.field_821;
        } else if (selector === DrawDistanceOption.LOW) {
            var2 = LODLevel.HIGH;
        } else if (selector === DrawDistanceOption.field_84) {
            var2 = LODLevel.field_84;
        } else if (selector === DrawDistanceOption.HIGH) {
            var2 = LODLevel.LOW;
        } else if (selector === DrawDistanceOption.field_821) {
            var2 = LODLevel.field_1883;
        } else {
            throw new Error('826 ' + arg0);
        }
        (
            var1 as {
                field_1909: {
                    setValue: (
                        arg0: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_124: () => void },
                        arg1: unknown,
                        arg2: unknown
                    ) => void;
                };
            }
        ).field_1909.setValue(field_6233.field_129, field_6233.field_2774.method_2387(), arg0);
        if (LODConstants.method_2297() === -1 || LODConstants.method_2297() <= var2) {
            LODConstants.method_2296(var2);
        }
        const var3 = field_6233.field_2774.method_2394();
        if (var3.ready()) {
            var3.method_2336(field_6232);
            const var4 = field_6233.sceneManager.method_1323();
            if (var4 !== null) {
                var4.method_3558();
                var3.method_2330();
                var4.method_3559(var3.getNear(), var3.getDistanceForLOD());
            }
        }
        (var1 as { method_1644: () => void }).method_1644();
        field_6233.field_3616.method_3493(false);
    }
};

// 855 obf: bootstrap.bxn.t
// 855 obf: bootstrap.bxn
export class GameStateManager {
    private constructor() {}

    // 855 obf: bootstrap.bxn._bzj
    static method_2287(): number {
        return field_6236;
    }

    // 855 obf: bootstrap.bxn._bzl
    static getGraphicsDefaults(): class_79 | null {
        return field_6237;
    }

    // 855 obf: bootstrap.bxn._bzn
    static method_1307(): class_32 | null {
        return field_6238;
    }

    // 855 obf: bootstrap.bxn._bzo
    static method_3560(): class_110 | null {
        return field_6239;
    }

    // 855 obf: bootstrap.bxn._bzq
    static method_3084(): class_123 | null {
        return field_6240;
    }

    // 855 obf: bootstrap.bxn._bzr
    static method_3561(): class_80 | null {
        return field_6241;
    }

    // 855 obf: bootstrap.bxn._bzt
    static method_3562(): class_118 | null {
        return field_6242;
    }

    // 855 obf: bootstrap.bxn._bzv
    static method_2485(): class_30 | null {
        return field_6243;
    }

    // 855 obf: bootstrap.bxn._bzx
    static method_3563(): ClientVarDomain | null {
        return field_6244;
    }

    // 855 obf: bootstrap.bxn._bzy
    static method_3564(): unknown {
        return field_6245;
    }

    // 855 obf: bootstrap.bxn._bzz
    static method_3565(): void {
        field_6245 = undefined;
    }

    // 855 obf: bootstrap.bxn._cab
    static method_3566(): void {
        if (field_6245 === undefined) {
            field_6245 = VarContainerSparse();
        }
    }

    // 855 obf: bootstrap.bxn._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._il
        field_1634: { service: () => void; method_1999: (arg0: unknown, arg1: number) => { method_2110: () => number } };

        // 855 obf: bootstrap._qg
        method_1976: () =>
            { method_380: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2110: () => unknown }) => number };
        // 855 obf: bootstrap._ckz
        field_3125: { method_380: () => void };
        // 855 obf: bootstrap._cpr
        field_3615: Js5Preloader;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 855 obf: bootstrap._cqw
        method_3556: (arg0: string) => void;
        // 855 obf: bootstrap._bi
        field_129: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_124: () => void };

        // 855 obf: bootstrap._cjx
        getMainState: () => number;
        // 855 obf: bootstrap._cnv
        field_3616: typeof ClientWatch;

        // 855 obf: bootstrap._cka
        method_1149: () => unknown;
        // 855 obf: bootstrap._cnr
        field_2774: typeof MainLogicManager;

        // 855 obf: bootstrap._cjz
        method_3122: (arg0: number) => void;
        // 855 obf: bootstrap._cmy
        field_1582: typeof MiniMenu;
        // 855 obf: bootstrap._clt
        field_1579: { method_124: () => void };
        // 855 obf: bootstrap._cmt
        field_2489: typeof TransmissionManager;
        // 855 obf: bootstrap._coj
        interfaceManager: typeof InterfaceManager;
        // 855 obf: bootstrap._cie
        field_3329: typeof LoginManager;
        // 855 obf: bootstrap._clm
        field_3537: typeof AccountCreationManager;
        // 855 obf: bootstrap._om
        field_1584: typeof ScriptRunner;
        // 855 obf: bootstrap._cof
        field_1635: typeof MapOverlayManager;
        // 855 obf: bootstrap._cmj
        field_2749: typeof RelationshipManager;
        // 855 obf: bootstrap._cki
        field_3617: { method_124: () => void };

        // 855 obf: bootstrap._ckn
        method_1315: () => unknown;
        // 855 obf: bootstrap._ckv
        sceneManager: {
            method_3557: (arg0: class_118 | null) => void;
            method_1323: () => { method_3558: () => void; method_3559: (arg0: unknown, arg1: unknown) => void };
        };
        // 855 obf: bootstrap._cmp
        field_1581: typeof DelayedStateChange;
        // 855 obf: bootstrap._ckj
        method_2481: () => class_71;
    }): void {
        field_6233 = arg0;
    }

    // 855 obf: bootstrap.bxn._cag
    static changeMainState(arg0: unknown, arg1: number): void {
        const var1 = field_6243!.method_3547();
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = new PlayerStat({
                field_3606: field_6239!.method_3543(var2),
                field_3607: false
            });
            var1[var2] = var3;
        }
        if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_785) {
            field_6244 = (
                ClientVarDomain as ((arg0: {
                    field_3189: {
                        // 855 obf: bootstrap._il
                        field_1634: { service: () => void; method_1999: (arg0: unknown, arg1: number) => { method_2110: () => number } };

                        // 855 obf: bootstrap._qg
                        method_1976: () =>
                            | { method_380: () => void }
                            | { service: () => number }
                            | { getVarValue: (arg0: { method_2110: () => unknown }) => number };
                        // 855 obf: bootstrap._ckz
                        field_3125: { method_380: () => void };
                        // 855 obf: bootstrap._cpr
                        field_3615: { method_3555: (arg0: number) => void; service: () => void; method_1716: () => void };
                        // 855 obf: bootstrap._bj
                        js5ResourceProvider: typeof Js5ResourceProvider;

                        // 855 obf: bootstrap._cqw
                        method_3556: (arg0: string) => void;
                        // 855 obf: bootstrap._bi
                        field_129: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_124: () => void };

                        // 855 obf: bootstrap._cjx
                        getMainState: () => number;
                        // 855 obf: bootstrap._cnv
                        field_3616: { method_3491: () => void; method_124: () => void; method_3493: (arg0: boolean) => void };

                        // 855 obf: bootstrap._cka
                        method_1149: () => unknown;
                        // 855 obf: bootstrap._cnr
                        field_2774: typeof MainLogicManager;

                        // 855 obf: bootstrap._cjz
                        method_3122: (arg0: number) => void;
                        // 855 obf: bootstrap._cmy
                        field_1582: { isOpen: () => unknown; method_380: () => void; method_124: () => void };
                        // 855 obf: bootstrap._clt
                        field_1579: { method_124: () => void };
                        // 855 obf: bootstrap._cmt
                        field_2489: { method_124: (arg0: number) => void; method_3270: (arg0: number) => void };
                        // 855 obf: bootstrap._coj
                        interfaceManager: { method_124: () => void };
                        // 855 obf: bootstrap._cie
                        field_3329: { method_124: () => void };
                        // 855 obf: bootstrap._clm
                        field_3537: { method_124: () => void };
                        // 855 obf: bootstrap._om
                        field_1584: { method_124: () => void };
                        // 855 obf: bootstrap._cof
                        field_1635: { method_124: () => void };
                        // 855 obf: bootstrap._cmj
                        field_2749: { method_124: () => void };
                        // 855 obf: bootstrap._cki
                        field_3617: { method_124: () => void };

                        // 855 obf: bootstrap._ckn
                        method_1315: () => unknown;
                        // 855 obf: bootstrap._ckv
                        sceneManager: {
                            method_3557: (arg0: class_118 | null) => void;
                            method_1323: () => { method_3558: () => void; method_3559: (arg0: unknown, arg1: unknown) => void };
                        };
                        // 855 obf: bootstrap._cmp
                        field_1581: { method_124: () => void };
                        // 855 obf: bootstrap._ckj
                        method_2481: () => class_71;
                    };
                    field_1634: { service: () => void; method_1999: (arg0: unknown, arg1: number) => { method_2110: () => number } };
                }) => ClientVarDomain) &
                    typeof ClientVarDomain
            )({
                field_3189: field_6233,
                field_1634: field_6233.field_1634
            });
        }
        if (arg1 === ClientState.field_789 || arg1 === ClientState.field_790) {
            field_6244!.method_3538();
        }
        (
            field_6233.method_1976() as (
                { method_380: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2110: () => unknown }) => number }
            ) & {
                method_380: () => void;
            }
        ).method_380();
        {
            field_6233.field_3125.method_380();
        }
        {
            BrowserCallbacks.method_444();
        }
        let var4: number | undefined;
        const var5 = (
            globalThis as typeof globalThis & {
                // 855 obf: bootstrap._kky
                field_37: boolean;
            }
        ).field_37;
        if (!var5 || arg1 === ClientState.field_787) {
            var4 = 0;
        } else if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_785 || arg1 === ClientState.field_786) {
            var4 = 50;
        }

        (field_6233.field_3615.method_3555 as ((arg0: typeof var4) => void) & typeof field_6233.field_3615.method_3555)(var4);
        if (field_6244 !== null) {
            field_6244.method_3539();
        }
    }

    // 855 obf: bootstrap.bxn._rw
    static method_124(): void {
        let var1: unknown;

        field_6233.js5ResourceProvider.service();
        field_6233.field_3615.service();
        if (field_6233.js5ResourceProvider.method_1608() > 3) {
            if (window.location.protocol !== 'https:') {
                window.parent.location.href = 'https:' + window.parent.location.href.substring(window.parent.location.protocol.length);
            } else {
                field_6233.method_3556('js5connect');
            }
            GameShell.method_292();
            return;
        }
        {
            const var2 = field_6233.field_129.getCanvasWidth();
            const var3 = field_6233.field_129.getCanvasHeight();
            field_6233.field_129.method_124();
            const var4 = field_6233.field_129.getCanvasWidth();
            const var5 = field_6233.field_129.getCanvasHeight();
            if (field_6233.getMainState() === ClientState.field_787 && (var4 !== var2 || var5 !== var3)) {
                field_6233.field_3616.method_3491();
            }
        }
        field_6233.field_1634.service();
        {
            if (field_6233.method_1149() !== undefined) {
                const var6 = (field_6233.method_1149() as { method_1150: () => unknown }).method_1150();
                if (var6 !== undefined) {
                    (var6 as typeof var6 & { method_2215: (arg0: CoordFine) => void }).method_2215(field_6235);
                }
            }
            var1 = true ? (var1 = field_6233.field_2774.method_2394()) : {};
            (
                SoundSystem.service as ((arg0: typeof var1, arg1: typeof field_6235) => ReturnType<typeof SoundSystem.service>) &
                    typeof SoundSystem.service
            )(var1, field_6235);
        }
        if (field_6233.getMainState() === ClientState.STARTUP) {
            method_4918();
        } else if (field_6233.getMainState() === ClientState.field_784) {
            field_6233.method_3122(ClientState.LOGINSCREEN);
        } else {
            {
                if (!field_6233.field_1582.isOpen()) {
                    field_6233.field_1582.method_380();
                }
            }
            field_6233.field_1579.method_124();
            method_4919();
            if (field_6233.getMainState() === ClientState.field_787) {
                field_6244!.service();
            }
            field_6233.field_2489.method_124(field_6236);
            {
                {
                    field_6233.field_2774.method_124(field_6236);
                }
                field_6233.interfaceManager.method_124();
                field_6233.field_1582.method_124();
            }
            field_6233.field_3329.method_124();
            field_6233.field_3537.method_124();
            field_6233.field_1584.method_124();
            {
                field_6233.field_3616.method_124();
                field_6233.field_1635.method_124();
                method_4920();
                method_4921();
                method_4922();
            }
            {
                Mouse.method_224();
            }
            field_6233.field_2749.method_124();
            if (field_6233.field_3617 !== undefined) {
                field_6233.field_3617.method_124();
            }
            {
                if (field_6233.getMainState() === ClientState.LOGINSCREEN) {
                    if (field_6236 % 15e3 === 0) {
                        BrowserCallbacks.method_444();
                    }
                }
            }
            {
                if (field_6241 !== undefined) {
                    if (field_6233.getMainState() === ClientState.LOGINSCREEN || field_6233.getMainState() === ClientState.field_785 || field_6233.getMainState() === ClientState.field_786) {
                        const var7 = field_6241!.method_3422();
                        SoundSystem.method_1673(var7, true);
                    }
                }
            }
        }

        if (field_6233.getMainState() !== ClientState.field_787) {
            GameShell.method_300(true);
        }
        {
            if (ShaderManager.isShaderDeferred() || ShaderManager.isPreloadingShaders()) {
                GameShell.method_300(false);
            }
        }
        if (field_6233.getMainState() === ClientState.field_787) {
            DeferredActionQueue.service();
        }
        field_6236++;
    }

    // 855 obf: bootstrap.bxn._cam
    static readonly method_3567: (arg0: unknown) => void = method_4924;
}

// 855 obf: bootstrap.bxn.h
const field_6248 = quat4.create();
// 855 obf: bootstrap.bxn.n
const field_6249 = quat4.create();
// 855 obf: bootstrap.bxn.c
field_6232 = new Float64Array(3);

// 855 obf: bootstrap.bxn.i
const method_4925 = (arg0: unknown): void => {
    const var1 = field_6233.method_1315();
    (var1 as { field_1867: { setValue: (arg0: unknown) => void } }).field_1867.setValue(arg0);
    Js5Archive.method_128(arg0);
    field_6233.js5ResourceProvider.method_127();
    (var1 as { method_1644: () => void }).method_1644();
    field_6233.field_3616.method_3493(false);
    field_6233.field_3615.method_1716();
};
{
    method_4920 = (): void => {
        const var1 = field_6233.method_1315();
        if (field_6233.field_2774.method_2388()) {
            const var2 = field_6233.field_2774.method_2390();
            var2.method_1631(field_6248);
            quat4.method_783(field_6248);
            let var3 = 300;
            if (Keyboard.method_282()) {
                var3 = 1e4;
            }
            if (Keyboard.isKeyHeld(33)) {
                field_6232[0] = 0;
                field_6232[1] = 0;
                field_6232[2] = var3;
                quat4.method_322(field_6248, field_6232);
                var2.translate(field_6232);
            } else if (Keyboard.isKeyHeld(49)) {
                field_6232[0] = 0;
                field_6232[1] = 0;
                field_6232[2] = -var3;
                quat4.method_322(field_6248, field_6232);
                var2.translate(field_6232);
            } else if (Keyboard.isKeyHeld(48)) {
                field_6232[0] = -var3;
                field_6232[1] = 0;
                field_6232[2] = 0;
                quat4.method_322(field_6248, field_6232);
                var2.translate(field_6232);
            } else if (Keyboard.isKeyHeld(50)) {
                field_6232[0] = var3;
                field_6232[1] = 0;
                field_6232[2] = 0;
                quat4.method_322(field_6248, field_6232);
                var2.translate(field_6232);
            } else if (Keyboard.isKeyHeld(32)) {
                field_6232[0] = 0;
                field_6232[1] = var3;
                field_6232[2] = 0;
                var2.translate(field_6232);
            } else if (Keyboard.isKeyHeld(64)) {
                field_6232[0] = 0;
                field_6232[1] = -var3;
                field_6232[2] = 0;
                var2.translate(field_6232);
            }
        }
    };

    method_4921 = (): void => {
        if (field_6233.field_2774.method_2388()) {
            if (Mouse.method_220(Mouse.field_427)) {
                const var1 = field_6233.field_2774.method_2390();
                var1.method_1631(field_6248);
                const var2 = Mouse.method_225();
                field_6232[0] = 1;
                field_6232[1] = 0;
                field_6232[2] = 0;
                quat4.method_781(field_6232, -var2.y / 100, field_6249);
                quat4.method_326(field_6249, field_6248, field_6248);
                field_6232[0] = 0;
                field_6232[1] = 1;
                field_6232[2] = 0;
                quat4.method_322(field_6248, field_6232);
                quat4.method_781(field_6232, -var2.x / 100, field_6249);
                quat4.method_326(field_6249, field_6248, field_6248);
                quat4.normalize(field_6248);
                var1.setOrientation(field_6248);
            }
        }
    };

    method_4922 = (): void => {
        const var1 = GamepadInput.method_274();
        if (field_6233.field_2774.method_2388()) {
            const var2 = field_6233.field_2774.method_2390();
            var2.method_1631(field_6248);
            quat4.method_783(field_6248);
            let var3 = 50;
            if (GamepadInput.method_277(GamepadInput.field_460)) {
                var3 = 10;
            }
            if (GamepadInput.method_277(GamepadInput.field_461)) {
                var3 = 200;
            }
            const var4 = GamepadInput.method_276(GamepadInput.field_452);
            const var5 = GamepadInput.method_276(GamepadInput.field_453);
            if ((var4 as number) > var1 || (var4 as number) < -var1 || (var5 as number) > var1 || (var5 as number) < -var1) {
                field_6232[0] = 0;
                field_6232[1] = 0;
                field_6232[2] = (var5 as number) * var3;
                quat4.method_322(field_6248, field_6232);
                var2.translate(field_6232);
                field_6232[0] = (var4 as number) * var3;
                field_6232[1] = 0;
                field_6232[2] = 0;
                quat4.method_322(field_6248, field_6232);
                var2.translate(field_6232);
            }
            if (GamepadInput.method_275(GamepadInput.field_468)) {
                field_6232[0] = 0;
                field_6232[1] = var3;
                field_6232[2] = 0;
                var2.translate(field_6232);
            }
            if (GamepadInput.method_275(GamepadInput.field_469)) {
                field_6232[0] = 0;
                field_6232[1] = -var3;
                field_6232[2] = 0;
                var2.translate(field_6232);
            }
            const var6 = GamepadInput.method_276(GamepadInput.field_454);
            const var7 = GamepadInput.method_276(GamepadInput.field_455);
            if ((var6 as number) > var1 || (var6 as number) < -var1 || (var7 as number) > var1 || (var7 as number) < -var1) {
                var2.method_1631(field_6248);
                field_6232[0] = 1;
                field_6232[1] = 0;
                field_6232[2] = 0;
                quat4.method_781(field_6232, -var7 / 100, field_6249);
                quat4.method_326(field_6249, field_6248, field_6248);
                field_6232[0] = 0;
                field_6232[1] = 1;
                field_6232[2] = 0;
                quat4.method_322(field_6248, field_6232);
                quat4.method_781(field_6232, -var6 / 100, field_6249);
                quat4.method_326(field_6249, field_6248, field_6248);
                var2.setOrientation(field_6248);
            }
        }
    };
}
