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
import type { class_106 } from '../unidentified/class_106';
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
import { class_137 } from '../unidentified/class_137';
import { class_44 } from '../unidentified/class_44';
import { class_60 } from '../unidentified/class_60';
import { class_5 } from '../unidentified/class_5';
import { class_52 } from '../unidentified/class_52';
import { class_72 } from '../unidentified/class_72';
import { class_45 } from '../unidentified/class_45';
import { ClientState } from './ClientState';
import { DeferredActionQueue } from './logic/DeferredActionQueue';
import { ClientVarDomain } from './logic/var/ClientVarDomain';
import { BrowserCallbacks } from './web/BrowserCallbacks';

// 831 obf: bootstrap.jq.y
let method_5107: () => void;
// 831 obf: bootstrap.jq.x
let method_5108: () => void;
// 831 obf: bootstrap.jq.c
let field_6732: Float64Array<ArrayBuffer>;
// 831 obf: bootstrap.jq.F
let method_5109: () => void;
// 831 obf: bootstrap.jq.r
let method_5110: () => void;
// 831 obf: bootstrap.jq.z
let method_5111: () => void;

// 831 obf: bootstrap.jq.q
let field_6733: {
    // 831 obf: bootstrap._il
    field_1946: { service: () => void; method_1875: (arg0: unknown, arg1: number) => { method_2234: () => number } };

    // 831 obf: bootstrap._qm
    method_1997: () =>
        { method_154: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2234: () => unknown }) => number };
    // 831 obf: bootstrap._cly
    field_3502: { method_154: () => void };
    // 831 obf: bootstrap._cqt
    field_3692: Js5Preloader;
    // 831 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;

    // 831 obf: bootstrap._csc
    method_3882: (arg0: string) => void;
    // 831 obf: bootstrap._bh
    field_936: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_434: () => void };

    // 831 obf: bootstrap._cky
    getMainState: () => number;
    // 831 obf: bootstrap._cpb
    field_3196: typeof ClientWatch;

    // 831 obf: bootstrap._clb
    method_1810: () => unknown;
    // 831 obf: bootstrap._coy
    field_2255: typeof MainLogicManager;

    // 831 obf: bootstrap._ckz
    method_3179: (arg0: number) => void;
    // 831 obf: bootstrap._cnx
    field_3685: typeof MiniMenu;
    // 831 obf: bootstrap._cms
    field_3318: { method_434: () => void };
    // 831 obf: bootstrap._cnt
    field_2485: typeof TransmissionManager;
    // 831 obf: bootstrap._cpq
    interfaceManager: typeof InterfaceManager;
    // 831 obf: bootstrap._cjn
    field_3591: typeof LoginManager;
    // 831 obf: bootstrap._cml
    field_4053: typeof AccountCreationManager;
    // 831 obf: bootstrap._on
    field_2256: typeof ScriptRunner;
    // 831 obf: bootstrap._cpo
    field_4054: typeof MapOverlayManager;
    // 831 obf: bootstrap._cni
    field_2324: typeof RelationshipManager;
    // 831 obf: bootstrap._clf
    field_4208: { method_434: () => void };

    // 831 obf: bootstrap._clk
    method_2743: () => unknown;
    // 831 obf: bootstrap._clu
    sceneManager: {
        method_3504: (arg0: class_60 | null) => void;
        method_1811: () => { method_3486: () => void; method_3500: (arg0: unknown, arg1: unknown) => void };
    };
    // 831 obf: bootstrap._cnq
    field_287: typeof DelayedStateChange;
    // 831 obf: bootstrap._clh
    method_2711: () => class_106;
};
// 831 obf: bootstrap.jq.a
const field_6734 = 0;
// 831 obf: bootstrap.jq.u
const field_6735 = CoordFine();
// 831 obf: bootstrap.jq.i
let field_6736 = 0;

// 831 obf: bootstrap.jq.G
let field_6737: class_5 | null = null;

// 831 obf: bootstrap.jq.D
let field_6738: class_52 | null = null;

// 831 obf: bootstrap.jq.o
let field_6739: class_45 | null = null;

// 831 obf: bootstrap.jq.b
let field_6740: class_44 | null = null;

// 831 obf: bootstrap.jq.B
let field_6741: class_72 | null = null;

// 831 obf: bootstrap.jq.h
let field_6742: class_60 | null = null;

// 831 obf: bootstrap.jq.d
let field_6743: class_137 | null = null;

// 831 obf: bootstrap.jq.m
let field_6744: ClientVarDomain | null = null;

// 831 obf: bootstrap.jq.e
let field_6745: unknown = undefined;

// 831 obf: bootstrap.jq.k
const field_6747 = {
    // 831 obf: bootstrap.jq._kb
    ready(): boolean {
        return false;
    }
};

// 831 obf: bootstrap.jq.y
method_5107 = () => {
    if (!field_6733.js5ResourceProvider.method_667(Js5Archive.field_1081)) {
        return;
    }
    let var1 = true;
    if (field_6739 === null) {
        const var2 = field_6733.js5ResourceProvider.getFile(
            Js5Archive.field_1081,
            DefaultsGroup.field_2639,
            0,
            Js5FetchPriority.field_1050
        );
        if (var2 === null) {
            var1 = false;
        } else {
            field_6739 = new class_45({
                data: var2
            });
        }
    }
    {
        if (field_6737 === null) {
            const var3 = field_6733.js5ResourceProvider.getFile(
                Js5Archive.field_1081,
                DefaultsGroup.field_4204,
                0,
                Js5FetchPriority.field_1050
            );
            if (var3 === null) {
                var1 = false;
            } else {
                field_6737 = new class_5({
                    data: var3
                });
            }
        }
        if (field_6738 === null) {
            const var4 = field_6733.js5ResourceProvider.getFile(
                Js5Archive.field_1081,
                DefaultsGroup.field_294,
                0,
                Js5FetchPriority.field_1050
            );
            if (var4 === null) {
                var1 = false;
            } else {
                field_6738 = new class_52({
                    data: var4
                });
            }
        }
        if (field_6740 === null) {
            const var5 = field_6733.js5ResourceProvider.getFile(
                Js5Archive.field_1081,
                DefaultsGroup.field_4207,
                0,
                Js5FetchPriority.field_1050
            );
            if (var5 === null) {
                var1 = false;
            } else {
                field_6740 = new class_44({
                    data: var5
                });
            }
        }
        if (field_6741 === null) {
            const var6 = field_6733.js5ResourceProvider.getFile(
                Js5Archive.field_1081,
                DefaultsGroup.field_4205,
                0,
                Js5FetchPriority.field_1050
            );
            if (var6 === null) {
                var1 = false;
            } else {
                field_6741 = new class_72({
                    data: var6
                });
            }
        }
        if (field_6742 === null) {
            const var7 = field_6733.js5ResourceProvider.getFile(
                Js5Archive.field_1081,
                DefaultsGroup.field_297,
                0,
                Js5FetchPriority.field_1050
            );
            if (var7 === null) {
                var1 = false;
            } else {
                field_6742 = new class_60({
                    data: var7
                });
            }
        }
    }
    if (var1) {
        field_6743 = new class_137({
            field_2118: field_6733,
            field_3174: field_6739!.method_3293()
        });
        {
            {
                method_5113((field_6733.method_2743() as { field_1885: { getValue: () => unknown } }).field_1885.getValue());
                field_6733.sceneManager.method_3504(field_6742);
            }
            const var8 = document.getElementById('loadingImage');
            if (var8 !== null) {
                var8.style.display = 'none';
                const var9 = document.getElementById(GameShell.method_125());
                var9!.style.display = 'block';
            }
        }
        field_6733.method_3179(ClientState.field_554);
    }
};

// 831 obf: bootstrap.jq.x
method_5108 = (): void => {
    let var1 = (
        field_6733.method_1997() as (
            { method_154: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2234: () => unknown }) => number }
        ) & {
            service: () => number;
        }
    ).service();
    while (var1 !== -1) {
        method_5112(var1);
        field_6733.field_2485.method_3819(var1);
        var1 = (
            field_6733.method_1997() as (
                { method_154: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2234: () => unknown }) => number }
            ) & {
                service: () => number;
            }
        ).service();
    }
    field_6733.field_287.method_434();
};

// 831 obf: bootstrap.jq.E
const method_5112 = (arg0: number) => {
    {
        const var1 = field_6733.field_1946.method_1875(VarDomainType.field_295, arg0);
        const var2 = var1.method_2234();
        if (var2 === 0) {
            return;
        }
        const var3 = (
            field_6733.method_1997() as (
                { method_154: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2234: () => unknown }) => number }
            ) & {
                getVarValue: (arg0: { method_2234: () => number }) => number;
            }
        ).getVarValue(var1);
        if (var2 === 5) {
            (field_6733.method_2743() as { method_1427: (arg0: boolean) => void }).method_1427(var3 !== 0);
        }
        if (var2 === 6) {
            field_6737!.method_3857(var3 === 0);
        }
    }
};

// 831 obf: bootstrap.jq.t
const method_5113 = (arg0: unknown): void => {
    {
        const var1 = field_6733.method_2743();
        let var2: number;
        const selector = arg0;
        if (selector === DrawDistanceOption.field_1624) {
            var2 = LODLevel.field_660;
        } else if (selector === DrawDistanceOption.LOW) {
            var2 = LODLevel.HIGH;
        } else if (selector === DrawDistanceOption.field_891) {
            var2 = LODLevel.field_891;
        } else if (selector === DrawDistanceOption.HIGH) {
            var2 = LODLevel.LOW;
        } else if (selector === DrawDistanceOption.field_660) {
            var2 = LODLevel.field_1624;
        } else {
            throw new Error('40 ' + arg0);
        }
        (
            var1 as {
                field_1885: {
                    setValue: (
                        arg0: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_434: () => void },
                        arg1: unknown,
                        arg2: unknown
                    ) => void;
                };
            }
        ).field_1885.setValue(field_6733.field_936, field_6733.field_2255.method_2744(), arg0);
        if (LODConstants.method_2849() === -1 || LODConstants.method_2849() <= var2) {
            LODConstants.method_2848(var2);
        }
        const var3 = field_6733.field_2255.method_2740();
        if (var3.ready()) {
            var3.method_3032(field_6732);
            const var4 = field_6733.sceneManager.method_1811();
            if (var4 !== null) {
                var4.method_3486();
                var3.method_3027();
                var4.method_3500(var3.getNear(), var3.getDistanceForLOD());
            }
        }
        (var1 as { method_1428: () => void }).method_1428();
        field_6733.field_3196.method_2746(false);
    }
};

// 831 obf: bootstrap.jq.s
// 831 obf: bootstrap.jq
export class GameStateManager {
    private constructor() {}

    // 831 obf: bootstrap.jq._car
    static method_1607(): number {
        return field_6736;
    }

    // 831 obf: bootstrap.jq._cas
    static getGraphicsDefaults(): class_5 | null {
        return field_6737;
    }

    // 831 obf: bootstrap.jq._cau
    static method_3517(): class_52 | null {
        return field_6738;
    }

    // 831 obf: bootstrap.jq._caw
    static method_3292(): class_45 | null {
        return field_6739;
    }

    // 831 obf: bootstrap.jq._cay
    static method_1871(): class_44 | null {
        return field_6740;
    }

    // 831 obf: bootstrap.jq._cba
    static method_3883(): class_72 | null {
        return field_6741;
    }

    // 831 obf: bootstrap.jq._cbc
    static method_3884(): class_60 | null {
        return field_6742;
    }

    // 831 obf: bootstrap.jq._cbe
    static method_3569(): class_137 | null {
        return field_6743;
    }

    // 831 obf: bootstrap.jq._cbg
    static method_3608(): ClientVarDomain | null {
        return field_6744;
    }

    // 831 obf: bootstrap.jq._cbi
    static method_3601(): unknown {
        return field_6745;
    }

    // 831 obf: bootstrap.jq._cbj
    static method_3610(): void {
        field_6745 = undefined;
    }

    // 831 obf: bootstrap.jq._cbl
    static method_3611(): void {
        if (field_6745 === undefined) {
            field_6745 = VarContainerSparse();
        }
    }

    // 831 obf: bootstrap.jq._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._il
        field_1946: { service: () => void; method_1875: (arg0: unknown, arg1: number) => { method_2234: () => number } };

        // 831 obf: bootstrap._qm
        method_1997: () =>
            { method_154: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2234: () => unknown }) => number };
        // 831 obf: bootstrap._cly
        field_3502: { method_154: () => void };
        // 831 obf: bootstrap._cqt
        field_3692: Js5Preloader;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 831 obf: bootstrap._csc
        method_3882: (arg0: string) => void;
        // 831 obf: bootstrap._bh
        field_936: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_434: () => void };

        // 831 obf: bootstrap._cky
        getMainState: () => number;
        // 831 obf: bootstrap._cpb
        field_3196: typeof ClientWatch;

        // 831 obf: bootstrap._clb
        method_1810: () => unknown;
        // 831 obf: bootstrap._coy
        field_2255: typeof MainLogicManager;

        // 831 obf: bootstrap._ckz
        method_3179: (arg0: number) => void;
        // 831 obf: bootstrap._cnx
        field_3685: typeof MiniMenu;
        // 831 obf: bootstrap._cms
        field_3318: { method_434: () => void };
        // 831 obf: bootstrap._cnt
        field_2485: typeof TransmissionManager;
        // 831 obf: bootstrap._cpq
        interfaceManager: typeof InterfaceManager;
        // 831 obf: bootstrap._cjn
        field_3591: typeof LoginManager;
        // 831 obf: bootstrap._cml
        field_4053: typeof AccountCreationManager;
        // 831 obf: bootstrap._on
        field_2256: typeof ScriptRunner;
        // 831 obf: bootstrap._cpo
        field_4054: typeof MapOverlayManager;
        // 831 obf: bootstrap._cni
        field_2324: typeof RelationshipManager;
        // 831 obf: bootstrap._clf
        field_4208: { method_434: () => void };

        // 831 obf: bootstrap._clk
        method_2743: () => unknown;
        // 831 obf: bootstrap._clu
        sceneManager: {
            method_3504: (arg0: class_60 | null) => void;
            method_1811: () => { method_3486: () => void; method_3500: (arg0: unknown, arg1: unknown) => void };
        };
        // 831 obf: bootstrap._cnq
        field_287: typeof DelayedStateChange;
        // 831 obf: bootstrap._clh
        method_2711: () => class_106;
    }): void {
        field_6733 = arg0;
    }

    // 831 obf: bootstrap.jq._cbr
    static method_1898(arg0: unknown, arg1: number): void {
        const var1 = field_6743!.method_2713();
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = new PlayerStat({
                field_3682: field_6739!.method_3294(var2),
                field_3683: false
            });
            var1[var2] = var3;
        }
        if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_555) {
            field_6744 = (
                ClientVarDomain as ((arg0: {
                    field_2118: {
                        // 831 obf: bootstrap._il
                        field_1946: { service: () => void; method_1875: (arg0: unknown, arg1: number) => { method_2234: () => number } };

                        // 831 obf: bootstrap._qm
                        method_1997: () =>
                            | { method_154: () => void }
                            | { service: () => number }
                            | { getVarValue: (arg0: { method_2234: () => unknown }) => number };
                        // 831 obf: bootstrap._cly
                        field_3502: { method_154: () => void };
                        // 831 obf: bootstrap._cqt
                        field_3692: { method_3566: (arg0: number) => void; service: () => void; method_1511: () => void };
                        // 831 obf: bootstrap._bi
                        js5ResourceProvider: typeof Js5ResourceProvider;

                        // 831 obf: bootstrap._csc
                        method_3882: (arg0: string) => void;
                        // 831 obf: bootstrap._bh
                        field_936: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_434: () => void };

                        // 831 obf: bootstrap._cky
                        getMainState: () => number;
                        // 831 obf: bootstrap._cpb
                        field_3196: { method_2747: () => void; method_434: () => void; method_2746: (arg0: boolean) => void };

                        // 831 obf: bootstrap._clb
                        method_1810: () => unknown;
                        // 831 obf: bootstrap._coy
                        field_2255: typeof MainLogicManager;

                        // 831 obf: bootstrap._ckz
                        method_3179: (arg0: number) => void;
                        // 831 obf: bootstrap._cnx
                        field_3685: { isOpen: () => unknown; method_154: () => void; method_434: () => void };
                        // 831 obf: bootstrap._cms
                        field_3318: { method_434: () => void };
                        // 831 obf: bootstrap._cnt
                        field_2485: { method_434: (arg0: number) => void; method_3819: (arg0: number) => void };
                        // 831 obf: bootstrap._cpq
                        interfaceManager: { method_434: () => void };
                        // 831 obf: bootstrap._cjn
                        field_3591: { method_434: () => void };
                        // 831 obf: bootstrap._cml
                        field_4053: { method_434: () => void };
                        // 831 obf: bootstrap._on
                        field_2256: { method_434: () => void };
                        // 831 obf: bootstrap._cpo
                        field_4054: { method_434: () => void };
                        // 831 obf: bootstrap._cni
                        field_2324: { method_434: () => void };
                        // 831 obf: bootstrap._clf
                        field_4208: { method_434: () => void };

                        // 831 obf: bootstrap._clk
                        method_2743: () => unknown;
                        // 831 obf: bootstrap._clu
                        sceneManager: {
                            method_3504: (arg0: class_60 | null) => void;
                            method_1811: () => { method_3486: () => void; method_3500: (arg0: unknown, arg1: unknown) => void };
                        };
                        // 831 obf: bootstrap._cnq
                        field_287: { method_434: () => void };
                        // 831 obf: bootstrap._clh
                        method_2711: () => class_106;
                    };
                    field_1946: { service: () => void; method_1875: (arg0: unknown, arg1: number) => { method_2234: () => number } };
                }) => ClientVarDomain) &
                    typeof ClientVarDomain
            )({
                field_2118: field_6733,
                field_1946: field_6733.field_1946
            });
        }
        if (arg1 === ClientState.field_559 || arg1 === ClientState.field_560) {
            field_6744!.method_3879();
        }
        (
            field_6733.method_1997() as (
                { method_154: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2234: () => unknown }) => number }
            ) & {
                method_154: () => void;
            }
        ).method_154();
        {
            field_6733.field_3502.method_154();
        }
        {
            BrowserCallbacks.method_3864();
        }
        let var4: number | undefined;
        const var5 = (
            globalThis as typeof globalThis & {
                // 831 obf: bootstrap._kmv
                field_94: boolean;
            }
        ).field_94;
        if (!var5 || arg1 === ClientState.field_557) {
            var4 = 0;
        } else if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_555 || arg1 === ClientState.field_556) {
            var4 = 50;
        }

        (field_6733.field_3692.method_3566 as ((arg0: typeof var4) => void) & typeof field_6733.field_3692.method_3566)(var4);
        if (field_6744 !== null) {
            field_6744.method_3880();
        }
    }

    // 831 obf: bootstrap.jq._sg
    static method_434(): void {
        let var1: unknown;

        field_6733.js5ResourceProvider.service();
        field_6733.field_3692.service();
        if (field_6733.js5ResourceProvider.method_1438() > 3) {
            if (window.location.protocol !== 'https:') {
                window.parent.location.href = 'https:' + window.parent.location.href.substring(window.parent.location.protocol.length);
            } else {
                field_6733.method_3882('js5connect');
            }
            GameShell.method_123();
            return;
        }
        {
            const var2 = field_6733.field_936.getCanvasWidth();
            const var3 = field_6733.field_936.getCanvasHeight();
            field_6733.field_936.method_434();
            const var4 = field_6733.field_936.getCanvasWidth();
            const var5 = field_6733.field_936.getCanvasHeight();
            if (field_6733.getMainState() === ClientState.field_557 && (var4 !== var2 || var5 !== var3)) {
                field_6733.field_3196.method_2747();
            }
        }
        field_6733.field_1946.service();
        {
            if (field_6733.method_1810() !== undefined) {
                const var6 = (field_6733.method_1810() as { method_1690: () => unknown }).method_1690();
                if (var6 !== undefined) {
                    (var6 as typeof var6 & { method_1784: (arg0: CoordFine) => void }).method_1784(field_6735);
                }
            }
            var1 = true ? (var1 = field_6733.field_2255.method_2740()) : {};
            (
                SoundSystem.service as ((arg0: typeof var1, arg1: typeof field_6735) => ReturnType<typeof SoundSystem.service>) &
                    typeof SoundSystem.service
            )(var1, field_6735);
        }
        if (field_6733.getMainState() === ClientState.STARTUP) {
            method_5107();
        } else if (field_6733.getMainState() === ClientState.field_554) {
            field_6733.method_3179(ClientState.LOGINSCREEN);
        } else {
            {
                if (!field_6733.field_3685.isOpen()) {
                    field_6733.field_3685.method_154();
                }
            }
            field_6733.field_3318.method_434();
            method_5108();
            if (field_6733.getMainState() === ClientState.field_557) {
                field_6744!.service();
            }
            field_6733.field_2485.method_434(field_6736);
            {
                {
                    field_6733.field_2255.method_434(field_6736);
                }
                field_6733.interfaceManager.method_434();
                field_6733.field_3685.method_434();
            }
            field_6733.field_3591.method_434();
            field_6733.field_4053.method_434();
            field_6733.field_2256.method_434();
            {
                field_6733.field_3196.method_434();
                field_6733.field_4054.method_434();
                method_5109();
                method_5110();
                method_5111();
            }
            {
                Mouse.method_111();
            }
            field_6733.field_2324.method_434();
            if (field_6733.field_4208 !== undefined) {
                field_6733.field_4208.method_434();
            }
            {
                if (field_6733.getMainState() === ClientState.LOGINSCREEN) {
                    if (field_6736 % 15e3 === 0) {
                        BrowserCallbacks.method_3864();
                    }
                }
            }
            {
                if (field_6741 !== undefined) {
                    if (field_6733.getMainState() === ClientState.LOGINSCREEN || field_6733.getMainState() === ClientState.field_555 || field_6733.getMainState() === ClientState.field_556) {
                        const var7 = field_6741!.method_3875();
                        SoundSystem.method_1467(var7, true);
                    }
                }
            }
        }

        if (field_6733.getMainState() !== ClientState.field_557) {
            GameShell.method_131(true);
        }
        {
            if (ShaderManager.isShaderDeferred() || ShaderManager.isPreloadingShaders()) {
                GameShell.method_131(false);
            }
        }
        if (field_6733.getMainState() === ClientState.field_557) {
            DeferredActionQueue.service();
        }
        field_6736++;
    }

    // 831 obf: bootstrap.jq._cbx
    static readonly method_2752: (arg0: unknown) => void = method_5113;
}

// 831 obf: bootstrap.jq.g
const field_6748 = quat4.create();
// 831 obf: bootstrap.jq.n
const field_6749 = quat4.create();
// 831 obf: bootstrap.jq.c
field_6732 = new Float64Array(3);

// 831 obf: bootstrap.jq.C
const method_5114 = (arg0: unknown): void => {
    const var1 = field_6733.method_2743();
    (var1 as { field_1869: { setValue: (arg0: unknown) => void } }).field_1869.setValue(arg0);
    Js5Archive.method_467(arg0);
    field_6733.js5ResourceProvider.method_475();
    (var1 as { method_1428: () => void }).method_1428();
    field_6733.field_3196.method_2746(false);
    field_6733.field_3692.method_1511();
};
{
    method_5109 = (): void => {
        const var1 = field_6733.method_2743();
        if (field_6733.field_2255.method_3070()) {
            const var2 = field_6733.field_2255.method_3072();
            var2.method_1412(field_6748);
            quat4.method_607(field_6748);
            let var3 = 300;
            if (Keyboard.method_62()) {
                var3 = 1e4;
            }
            if (Keyboard.isKeyHeld(33)) {
                field_6732[0] = 0;
                field_6732[1] = 0;
                field_6732[2] = var3;
                quat4.method_368(field_6748, field_6732);
                var2.translate(field_6732);
            } else if (Keyboard.isKeyHeld(49)) {
                field_6732[0] = 0;
                field_6732[1] = 0;
                field_6732[2] = -var3;
                quat4.method_368(field_6748, field_6732);
                var2.translate(field_6732);
            } else if (Keyboard.isKeyHeld(48)) {
                field_6732[0] = -var3;
                field_6732[1] = 0;
                field_6732[2] = 0;
                quat4.method_368(field_6748, field_6732);
                var2.translate(field_6732);
            } else if (Keyboard.isKeyHeld(50)) {
                field_6732[0] = var3;
                field_6732[1] = 0;
                field_6732[2] = 0;
                quat4.method_368(field_6748, field_6732);
                var2.translate(field_6732);
            } else if (Keyboard.isKeyHeld(32)) {
                field_6732[0] = 0;
                field_6732[1] = var3;
                field_6732[2] = 0;
                var2.translate(field_6732);
            } else if (Keyboard.isKeyHeld(64)) {
                field_6732[0] = 0;
                field_6732[1] = -var3;
                field_6732[2] = 0;
                var2.translate(field_6732);
            }
        }
    };

    method_5110 = (): void => {
        if (field_6733.field_2255.method_3070()) {
            if (Mouse.method_107(Mouse.field_548)) {
                const var1 = field_6733.field_2255.method_3072();
                var1.method_1412(field_6748);
                const var2 = Mouse.method_112();
                field_6732[0] = 1;
                field_6732[1] = 0;
                field_6732[2] = 0;
                quat4.method_605(field_6732, -var2.y / 100, field_6749);
                quat4.method_185(field_6749, field_6748, field_6748);
                field_6732[0] = 0;
                field_6732[1] = 1;
                field_6732[2] = 0;
                quat4.method_368(field_6748, field_6732);
                quat4.method_605(field_6732, -var2.x / 100, field_6749);
                quat4.method_185(field_6749, field_6748, field_6748);
                quat4.normalize(field_6748);
                var1.setOrientation(field_6748);
            }
        }
    };

    method_5111 = (): void => {
        const var1 = GamepadInput.method_95();
        if (field_6733.field_2255.method_3070()) {
            const var2 = field_6733.field_2255.method_3072();
            var2.method_1412(field_6748);
            quat4.method_607(field_6748);
            let var3 = 50;
            if (GamepadInput.method_98(GamepadInput.field_510)) {
                var3 = 10;
            }
            if (GamepadInput.method_98(GamepadInput.field_511)) {
                var3 = 200;
            }
            const var4 = GamepadInput.method_97(GamepadInput.field_502);
            const var5 = GamepadInput.method_97(GamepadInput.field_503);
            if ((var4 as number) > var1 || (var4 as number) < -var1 || (var5 as number) > var1 || (var5 as number) < -var1) {
                field_6732[0] = 0;
                field_6732[1] = 0;
                field_6732[2] = (var5 as number) * var3;
                quat4.method_368(field_6748, field_6732);
                var2.translate(field_6732);
                field_6732[0] = (var4 as number) * var3;
                field_6732[1] = 0;
                field_6732[2] = 0;
                quat4.method_368(field_6748, field_6732);
                var2.translate(field_6732);
            }
            if (GamepadInput.method_96(GamepadInput.field_518)) {
                field_6732[0] = 0;
                field_6732[1] = var3;
                field_6732[2] = 0;
                var2.translate(field_6732);
            }
            if (GamepadInput.method_96(GamepadInput.field_519)) {
                field_6732[0] = 0;
                field_6732[1] = -var3;
                field_6732[2] = 0;
                var2.translate(field_6732);
            }
            const var6 = GamepadInput.method_97(GamepadInput.field_504);
            const var7 = GamepadInput.method_97(GamepadInput.field_505);
            if ((var6 as number) > var1 || (var6 as number) < -var1 || (var7 as number) > var1 || (var7 as number) < -var1) {
                var2.method_1412(field_6748);
                field_6732[0] = 1;
                field_6732[1] = 0;
                field_6732[2] = 0;
                quat4.method_605(field_6732, -var7 / 100, field_6749);
                quat4.method_185(field_6749, field_6748, field_6748);
                field_6732[0] = 0;
                field_6732[1] = 1;
                field_6732[2] = 0;
                quat4.method_368(field_6748, field_6732);
                quat4.method_605(field_6732, -var6 / 100, field_6749);
                quat4.method_185(field_6749, field_6748, field_6748);
                var2.setOrientation(field_6748);
            }
        }
    };
}
