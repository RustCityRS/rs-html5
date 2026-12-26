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
import type { class_34 } from '../unidentified/class_34';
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
import { class_125 } from '../unidentified/class_125';
import { class_13 } from '../unidentified/class_13';
import { class_22 } from '../unidentified/class_22';
import { class_50 } from '../unidentified/class_50';
import { class_102 } from '../unidentified/class_102';
import { class_108 } from '../unidentified/class_108';
import { class_83 } from '../unidentified/class_83';
import { ClientState } from './ClientState';
import { DeferredActionQueue } from './logic/DeferredActionQueue';
import { ClientVarDomain } from './logic/var/ClientVarDomain';
import { BrowserCallbacks } from './web/BrowserCallbacks';

// 854 obf: bootstrap.bnz.A
let method_4842: () => void;
// 854 obf: bootstrap.bnz.y
let method_4843: () => void;
// 854 obf: bootstrap.bnz.c
let field_6140: Float64Array<ArrayBuffer>;
// 854 obf: bootstrap.bnz.F
let method_4844: () => void;
// 854 obf: bootstrap.bnz.s
let method_4845: () => void;
// 854 obf: bootstrap.bnz.B
let method_4846: () => void;

// 854 obf: bootstrap.bnz.o
let field_6141: {
    // 854 obf: bootstrap._iv
    field_1662: { service: () => void; method_2061: (arg0: unknown, arg1: number) => { method_2626: () => number } };

    // 854 obf: bootstrap._qm
    method_2019: () =>
        { method_64: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2626: () => unknown }) => number };
    // 854 obf: bootstrap._cls
    field_3416: { method_64: () => void };
    // 854 obf: bootstrap._cqi
    field_3211: Js5Preloader;
    // 854 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;

    // 854 obf: bootstrap._cro
    method_2982: (arg0: string) => void;
    // 854 obf: bootstrap._bi
    field_261: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_291: () => void };

    // 854 obf: bootstrap._ckn
    getMainState: () => number;
    // 854 obf: bootstrap._cou
    field_2904: typeof ClientWatch;

    // 854 obf: bootstrap._ckq
    method_2311: () => unknown;
    // 854 obf: bootstrap._coq
    field_2582: typeof MainLogicManager;

    // 854 obf: bootstrap._ckp
    method_2985: (arg0: number) => void;
    // 854 obf: bootstrap._cnw
    field_2344: typeof MiniMenu;
    // 854 obf: bootstrap._cmn
    field_3052: { method_291: () => void };
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;
    // 854 obf: bootstrap._cpi
    interfaceManager: typeof InterfaceManager;
    // 854 obf: bootstrap._civ
    field_3393: typeof LoginManager;
    // 854 obf: bootstrap._cmd
    field_3417: typeof AccountCreationManager;
    // 854 obf: bootstrap._om
    field_3123: typeof ScriptRunner;
    // 854 obf: bootstrap._cpf
    field_3210: typeof MapOverlayManager;
    // 854 obf: bootstrap._cnh
    field_2899: typeof RelationshipManager;
    // 854 obf: bootstrap._ckx
    field_3418: { method_291: () => void };

    // 854 obf: bootstrap._cld
    method_1704: () => unknown;
    // 854 obf: bootstrap._clo
    sceneManager: {
        method_2987: (arg0: class_102 | null) => void;
        method_2308: () => { method_2205: () => void; method_2221: (arg0: unknown, arg1: unknown) => void };
    };
    // 854 obf: bootstrap._cnm
    field_3216: typeof DelayedStateChange;
    // 854 obf: bootstrap._ckz
    method_2336: () => class_34;
};
// 854 obf: bootstrap.bnz.a
const field_6142 = 0;
// 854 obf: bootstrap.bnz.u
const field_6143 = CoordFine();
// 854 obf: bootstrap.bnz.G
let field_6144 = 0;

// 854 obf: bootstrap.bnz.e
let field_6145: class_22 | null = null;

// 854 obf: bootstrap.bnz.D
let field_6146: class_83 | null = null;

// 854 obf: bootstrap.bnz.r
let field_6147: class_125 | null = null;

// 854 obf: bootstrap.bnz.b
let field_6148: class_13 | null = null;

// 854 obf: bootstrap.bnz.C
let field_6149: class_50 | null = null;

// 854 obf: bootstrap.bnz.x
let field_6150: class_102 | null = null;

// 854 obf: bootstrap.bnz.d
let field_6151: class_108 | null = null;

// 854 obf: bootstrap.bnz.n
let field_6152: ClientVarDomain | null = null;

// 854 obf: bootstrap.bnz.g
let field_6153: unknown = undefined;

// 854 obf: bootstrap.bnz.m
const field_6155 = {
    // 854 obf: bootstrap.bnz._kd
    ready(): boolean {
        return false;
    }
};

// 854 obf: bootstrap.bnz.A
method_4842 = () => {
    if (!field_6141.js5ResourceProvider.method_401(Js5Archive.field_672)) {
        return;
    }
    let var1 = true;
    if (field_6147 === null) {
        const var2 = field_6141.js5ResourceProvider.getFile(Js5Archive.field_672, DefaultsGroup.field_2151, 0, Js5FetchPriority.field_463);
        if (var2 === null) {
            var1 = false;
        } else {
            field_6147 = new class_125({
                data: var2
            });
        }
    }
    {
        if (field_6145 === null) {
            const var3 = field_6141.js5ResourceProvider.getFile(
                Js5Archive.field_672,
                DefaultsGroup.field_3402,
                0,
                Js5FetchPriority.field_463
            );
            if (var3 === null) {
                var1 = false;
            } else {
                field_6145 = new class_22({
                    data: var3
                });
            }
        }
        if (field_6146 === null) {
            const var4 = field_6141.js5ResourceProvider.getFile(
                Js5Archive.field_672,
                DefaultsGroup.field_2728,
                0,
                Js5FetchPriority.field_463
            );
            if (var4 === null) {
                var1 = false;
            } else {
                field_6146 = new class_83({
                    data: var4
                });
            }
        }
        if (field_6148 === null) {
            const var5 = field_6141.js5ResourceProvider.getFile(
                Js5Archive.field_672,
                DefaultsGroup.field_3405,
                0,
                Js5FetchPriority.field_463
            );
            if (var5 === null) {
                var1 = false;
            } else {
                field_6148 = new class_13({
                    data: var5
                });
            }
        }
        if (field_6149 === null) {
            const var6 = field_6141.js5ResourceProvider.getFile(
                Js5Archive.field_672,
                DefaultsGroup.field_3403,
                0,
                Js5FetchPriority.field_463
            );
            if (var6 === null) {
                var1 = false;
            } else {
                field_6149 = new class_50({
                    data: var6
                });
            }
        }
        if (field_6150 === null) {
            const var7 = field_6141.js5ResourceProvider.getFile(
                Js5Archive.field_672,
                DefaultsGroup.field_2729,
                0,
                Js5FetchPriority.field_463
            );
            if (var7 === null) {
                var1 = false;
            } else {
                field_6150 = new class_102({
                    data: var7
                });
            }
        }
    }
    if (var1) {
        field_6151 = new class_108({
            field_2833: field_6141,
            field_3415: field_6147!.method_2810()
        });
        {
            {
                method_4848((field_6141.method_1704() as { field_1415: { getValue: () => unknown } }).field_1415.getValue());
                field_6141.sceneManager.method_2987(field_6150);
            }
            const var8 = document.getElementById('loadingImage');
            if (var8 !== null) {
                var8.style.display = 'none';
                const var9 = document.getElementById(GameShell.method_1206());
                var9!.style.display = 'block';
            }
        }
        field_6141.method_2985(ClientState.field_3409);
    }
};

// 854 obf: bootstrap.bnz.y
method_4843 = (): void => {
    let var1 = (
        field_6141.method_2019() as (
            { method_64: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2626: () => unknown }) => number }
        ) & {
            service: () => number;
        }
    ).service();
    while (var1 !== -1) {
        method_4847(var1);
        field_6141.field_3351.method_2986(var1);
        var1 = (
            field_6141.method_2019() as (
                { method_64: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2626: () => unknown }) => number }
            ) & {
                service: () => number;
            }
        ).service();
    }
    field_6141.field_3216.method_291();
};

// 854 obf: bootstrap.bnz.E
const method_4847 = (arg0: number) => {
    {
        const var1 = field_6141.field_1662.method_2061(VarDomainType.field_1043, arg0);
        const var2 = var1.method_2626();
        if (var2 === 0) {
            return;
        }
        const var3 = (
            field_6141.method_2019() as (
                { method_64: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2626: () => unknown }) => number }
            ) & {
                getVarValue: (arg0: { method_2626: () => number }) => number;
            }
        ).getVarValue(var1);
        if (var2 === 5) {
            (field_6141.method_1704() as { method_1358: (arg0: boolean) => void }).method_1358(var3 !== 0);
        }
        if (var2 === 6) {
            field_6145!.method_2946(var3 === 0);
        }
    }
};

// 854 obf: bootstrap.bnz.h
const method_4848 = (arg0: unknown): void => {
    {
        const var1 = field_6141.method_1704();
        let var2: number;
        const selector = arg0;
        if (selector === DrawDistanceOption.field_975) {
            var2 = LODLevel.field_729;
        } else if (selector === DrawDistanceOption.LOW) {
            var2 = LODLevel.HIGH;
        } else if (selector === DrawDistanceOption.field_458) {
            var2 = LODLevel.field_458;
        } else if (selector === DrawDistanceOption.HIGH) {
            var2 = LODLevel.LOW;
        } else if (selector === DrawDistanceOption.field_729) {
            var2 = LODLevel.field_975;
        } else {
            throw new Error('1035 ' + arg0);
        }
        (
            var1 as {
                field_1415: {
                    setValue: (
                        arg0: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_291: () => void },
                        arg1: unknown,
                        arg2: unknown
                    ) => void;
                };
            }
        ).field_1415.setValue(field_6141.field_261, field_6141.field_2582.method_2194(), arg0);
        if (LODConstants.method_1948() === -1 || LODConstants.method_1948() <= var2) {
            LODConstants.method_1947(var2);
        }
        const var3 = field_6141.field_2582.method_2357();
        if (var3.ready()) {
            var3.method_2405(field_6140);
            const var4 = field_6141.sceneManager.method_2308();
            if (var4 !== null) {
                var4.method_2205();
                var3.method_2997();
                var4.method_2221(var3.getNear(), var3.getDistanceForLOD());
            }
        }
        (var1 as { method_1359: () => void }).method_1359();
        field_6141.field_2904.method_2346(false);
    }
};

// 854 obf: bootstrap.bnz.t
// 854 obf: bootstrap.bnz
export class GameStateManager {
    private constructor() {}

    // 854 obf: bootstrap.bnz._bzx
    static method_2107(): number {
        return field_6144;
    }

    // 854 obf: bootstrap.bnz._bzz
    static getGraphicsDefaults(): class_22 | null {
        return field_6145;
    }

    // 854 obf: bootstrap.bnz._caa
    static method_2988(): class_83 | null {
        return field_6146;
    }

    // 854 obf: bootstrap.bnz._cab
    static method_2809(): class_125 | null {
        return field_6147;
    }

    // 854 obf: bootstrap.bnz._cac
    static method_2989(): class_13 | null {
        return field_6148;
    }

    // 854 obf: bootstrap.bnz._cae
    static method_2990(): class_50 | null {
        return field_6149;
    }

    // 854 obf: bootstrap.bnz._cag
    static method_2991(): class_102 | null {
        return field_6150;
    }

    // 854 obf: bootstrap.bnz._cai
    static method_2992(): class_108 | null {
        return field_6151;
    }

    // 854 obf: bootstrap.bnz._cak
    static method_2993(): ClientVarDomain | null {
        return field_6152;
    }

    // 854 obf: bootstrap.bnz._cam
    static method_2994(): unknown {
        return field_6153;
    }

    // 854 obf: bootstrap.bnz._can
    static method_2995(): void {
        field_6153 = undefined;
    }

    // 854 obf: bootstrap.bnz._cap
    static method_2996(): void {
        if (field_6153 === undefined) {
            field_6153 = VarContainerSparse();
        }
    }

    // 854 obf: bootstrap.bnz._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._iv
        field_1662: { service: () => void; method_2061: (arg0: unknown, arg1: number) => { method_2626: () => number } };

        // 854 obf: bootstrap._qm
        method_2019: () =>
            { method_64: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2626: () => unknown }) => number };
        // 854 obf: bootstrap._cls
        field_3416: { method_64: () => void };
        // 854 obf: bootstrap._cqi
        field_3211: Js5Preloader;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 854 obf: bootstrap._cro
        method_2982: (arg0: string) => void;
        // 854 obf: bootstrap._bi
        field_261: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_291: () => void };

        // 854 obf: bootstrap._ckn
        getMainState: () => number;
        // 854 obf: bootstrap._cou
        field_2904: typeof ClientWatch;

        // 854 obf: bootstrap._ckq
        method_2311: () => unknown;
        // 854 obf: bootstrap._coq
        field_2582: typeof MainLogicManager;

        // 854 obf: bootstrap._ckp
        method_2985: (arg0: number) => void;
        // 854 obf: bootstrap._cnw
        field_2344: typeof MiniMenu;
        // 854 obf: bootstrap._cmn
        field_3052: { method_291: () => void };
        // 854 obf: bootstrap._cno
        field_3351: typeof TransmissionManager;
        // 854 obf: bootstrap._cpi
        interfaceManager: typeof InterfaceManager;
        // 854 obf: bootstrap._civ
        field_3393: typeof LoginManager;
        // 854 obf: bootstrap._cmd
        field_3417: typeof AccountCreationManager;
        // 854 obf: bootstrap._om
        field_3123: typeof ScriptRunner;
        // 854 obf: bootstrap._cpf
        field_3210: typeof MapOverlayManager;
        // 854 obf: bootstrap._cnh
        field_2899: typeof RelationshipManager;
        // 854 obf: bootstrap._ckx
        field_3418: { method_291: () => void };

        // 854 obf: bootstrap._cld
        method_1704: () => unknown;
        // 854 obf: bootstrap._clo
        sceneManager: {
            method_2987: (arg0: class_102 | null) => void;
            method_2308: () => { method_2205: () => void; method_2221: (arg0: unknown, arg1: unknown) => void };
        };
        // 854 obf: bootstrap._cnm
        field_3216: typeof DelayedStateChange;
        // 854 obf: bootstrap._ckz
        method_2336: () => class_34;
    }): void {
        field_6141 = arg0;
    }

    // 854 obf: bootstrap.bnz._cau
    static changeMainState(arg0: unknown, arg1: number): void {
        const var1 = field_6151!.method_2954();
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = new PlayerStat({
                field_3344: field_6147!.method_2811(var2),
                field_3345: false
            });
            var1[var2] = var3;
        }
        if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_3397) {
            field_6152 = (
                ClientVarDomain as ((arg0: {
                    field_2833: {
                        // 854 obf: bootstrap._iv
                        field_1662: { service: () => void; method_2061: (arg0: unknown, arg1: number) => { method_2626: () => number } };

                        // 854 obf: bootstrap._qm
                        method_2019: () =>
                            | { method_64: () => void }
                            | { service: () => number }
                            | { getVarValue: (arg0: { method_2626: () => unknown }) => number };
                        // 854 obf: bootstrap._cls
                        field_3416: { method_64: () => void };
                        // 854 obf: bootstrap._cqi
                        field_3211: { method_2981: (arg0: number) => void; service: () => void; method_1620: () => void };
                        // 854 obf: bootstrap._bj
                        js5ResourceProvider: typeof Js5ResourceProvider;

                        // 854 obf: bootstrap._cro
                        method_2982: (arg0: string) => void;
                        // 854 obf: bootstrap._bi
                        field_261: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_291: () => void };

                        // 854 obf: bootstrap._ckn
                        getMainState: () => number;
                        // 854 obf: bootstrap._cou
                        field_2904: { method_2347: () => void; method_291: () => void; method_2346: (arg0: boolean) => void };

                        // 854 obf: bootstrap._ckq
                        method_2311: () => unknown;
                        // 854 obf: bootstrap._coq
                        field_2582: typeof MainLogicManager;

                        // 854 obf: bootstrap._ckp
                        method_2985: (arg0: number) => void;
                        // 854 obf: bootstrap._cnw
                        field_2344: { isOpen: () => unknown; method_64: () => void; method_291: () => void };
                        // 854 obf: bootstrap._cmn
                        field_3052: { method_291: () => void };
                        // 854 obf: bootstrap._cno
                        field_3351: { method_291: (arg0: number) => void; method_2986: (arg0: number) => void };
                        // 854 obf: bootstrap._cpi
                        interfaceManager: { method_291: () => void };
                        // 854 obf: bootstrap._civ
                        field_3393: { method_291: () => void };
                        // 854 obf: bootstrap._cmd
                        field_3417: { method_291: () => void };
                        // 854 obf: bootstrap._om
                        field_3123: { method_291: () => void };
                        // 854 obf: bootstrap._cpf
                        field_3210: { method_291: () => void };
                        // 854 obf: bootstrap._cnh
                        field_2899: { method_291: () => void };
                        // 854 obf: bootstrap._ckx
                        field_3418: { method_291: () => void };

                        // 854 obf: bootstrap._cld
                        method_1704: () => unknown;
                        // 854 obf: bootstrap._clo
                        sceneManager: {
                            method_2987: (arg0: class_102 | null) => void;
                            method_2308: () => { method_2205: () => void; method_2221: (arg0: unknown, arg1: unknown) => void };
                        };
                        // 854 obf: bootstrap._cnm
                        field_3216: { method_291: () => void };
                        // 854 obf: bootstrap._ckz
                        method_2336: () => class_34;
                    };
                    field_1662: { service: () => void; method_2061: (arg0: unknown, arg1: number) => { method_2626: () => number } };
                }) => ClientVarDomain) &
                    typeof ClientVarDomain
            )({
                field_2833: field_6141,
                field_1662: field_6141.field_1662
            });
        }
        if (arg1 === ClientState.field_3413 || arg1 === ClientState.field_3414) {
            field_6152!.method_2969();
        }
        (
            field_6141.method_2019() as (
                { method_64: () => void } | { service: () => number } | { getVarValue: (arg0: { method_2626: () => unknown }) => number }
            ) & {
                method_64: () => void;
            }
        ).method_64();
        {
            field_6141.field_3416.method_64();
        }
        {
            BrowserCallbacks.method_2924();
        }
        let var4: number | undefined;
        const var5 = (
            globalThis as typeof globalThis & {
                // 854 obf: bootstrap._kkf
                field_37: boolean;
            }
        ).field_37;
        if (!var5 || arg1 === ClientState.field_3411) {
            var4 = 0;
        } else if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_3397 || arg1 === ClientState.field_3410) {
            var4 = 50;
        }

        (field_6141.field_3211.method_2981 as ((arg0: typeof var4) => void) & typeof field_6141.field_3211.method_2981)(var4);
        if (field_6152 !== null) {
            field_6152.method_2970();
        }
    }

    // 854 obf: bootstrap.bnz._rz
    static method_291(): void {
        let var1: unknown;

        field_6141.js5ResourceProvider.service();
        field_6141.field_3211.service();
        if (field_6141.js5ResourceProvider.method_1226() > 3) {
            if (window.location.protocol !== 'https:') {
                window.parent.location.href = 'https:' + window.parent.location.href.substring(window.parent.location.protocol.length);
            } else {
                field_6141.method_2982('js5connect');
            }
            GameShell.method_1204();
            return;
        }
        {
            const var2 = field_6141.field_261.getCanvasWidth();
            const var3 = field_6141.field_261.getCanvasHeight();
            field_6141.field_261.method_291();
            const var4 = field_6141.field_261.getCanvasWidth();
            const var5 = field_6141.field_261.getCanvasHeight();
            if (field_6141.getMainState() === ClientState.field_3411 && (var4 !== var2 || var5 !== var3)) {
                field_6141.field_2904.method_2347();
            }
        }
        field_6141.field_1662.service();
        {
            if (field_6141.method_2311() !== undefined) {
                const var6 = (field_6141.method_2311() as { method_2315: () => unknown }).method_2315();
                if (var6 !== undefined) {
                    (var6 as typeof var6 & { method_2402: (arg0: CoordFine) => void }).method_2402(field_6143);
                }
            }
            var1 = true ? (var1 = field_6141.field_2582.method_2357()) : {};
            (
                SoundSystem.service as ((arg0: typeof var1, arg1: typeof field_6143) => ReturnType<typeof SoundSystem.service>) &
                    typeof SoundSystem.service
            )(var1, field_6143);
        }
        if (field_6141.getMainState() === ClientState.STARTUP) {
            method_4842();
        } else if (field_6141.getMainState() === ClientState.field_3409) {
            field_6141.method_2985(ClientState.LOGINSCREEN);
        } else {
            {
                if (!field_6141.field_2344.isOpen()) {
                    field_6141.field_2344.method_64();
                }
            }
            field_6141.field_3052.method_291();
            method_4843();
            if (field_6141.getMainState() === ClientState.field_3411) {
                field_6152!.service();
            }
            field_6141.field_3351.method_291(field_6144);
            {
                {
                    field_6141.field_2582.method_291(field_6144);
                }
                field_6141.interfaceManager.method_291();
                field_6141.field_2344.method_291();
            }
            field_6141.field_3393.method_291();
            field_6141.field_3417.method_291();
            field_6141.field_3123.method_291();
            {
                field_6141.field_2904.method_291();
                field_6141.field_3210.method_291();
                method_4844();
                method_4845();
                method_4846();
            }
            {
                Mouse.method_1109();
            }
            field_6141.field_2899.method_291();
            if (field_6141.field_3418 !== undefined) {
                field_6141.field_3418.method_291();
            }
            {
                if (field_6141.getMainState() === ClientState.LOGINSCREEN) {
                    if (field_6144 % 15e3 === 0) {
                        BrowserCallbacks.method_2924();
                    }
                }
            }
            {
                if (field_6149 !== undefined) {
                    if (field_6141.getMainState() === ClientState.LOGINSCREEN || field_6141.getMainState() === ClientState.field_3397 || field_6141.getMainState() === ClientState.field_3410) {
                        const var7 = field_6149!.method_2952();
                        SoundSystem.method_1427(var7, true);
                    }
                }
            }
        }

        if (field_6141.getMainState() !== ClientState.field_3411) {
            GameShell.method_1212(true);
        }
        {
            if (ShaderManager.isShaderDeferred() || ShaderManager.isPreloadingShaders()) {
                GameShell.method_1212(false);
            }
        }
        if (field_6141.getMainState() === ClientState.field_3411) {
            DeferredActionQueue.service();
        }
        field_6144++;
    }

    // 854 obf: bootstrap.bnz._caz
    static readonly method_2352: (arg0: unknown) => void = method_4848;
}

// 854 obf: bootstrap.bnz.i
const field_6156 = quat4.create();
// 854 obf: bootstrap.bnz.q
const field_6157 = quat4.create();
// 854 obf: bootstrap.bnz.c
field_6140 = new Float64Array(3);

// 854 obf: bootstrap.bnz.k
const method_4849 = (arg0: unknown): void => {
    const var1 = field_6141.method_1704();
    (var1 as { field_974: { setValue: (arg0: unknown) => void } }).field_974.setValue(arg0);
    Js5Archive.method_539(arg0);
    field_6141.js5ResourceProvider.method_547();
    (var1 as { method_1359: () => void }).method_1359();
    field_6141.field_2904.method_2346(false);
    field_6141.field_3211.method_1620();
};
{
    method_4844 = (): void => {
        const var1 = field_6141.method_1704();
        if (field_6141.field_2582.method_2983()) {
            const var2 = field_6141.field_2582.method_2984();
            var2.method_1240(field_6156);
            quat4.method_707(field_6156);
            let var3 = 300;
            if (Keyboard.method_1163()) {
                var3 = 1e4;
            }
            if (Keyboard.isKeyHeld(33)) {
                field_6140[0] = 0;
                field_6140[1] = 0;
                field_6140[2] = var3;
                quat4.method_40(field_6156, field_6140);
                var2.translate(field_6140);
            } else if (Keyboard.isKeyHeld(49)) {
                field_6140[0] = 0;
                field_6140[1] = 0;
                field_6140[2] = -var3;
                quat4.method_40(field_6156, field_6140);
                var2.translate(field_6140);
            } else if (Keyboard.isKeyHeld(48)) {
                field_6140[0] = -var3;
                field_6140[1] = 0;
                field_6140[2] = 0;
                quat4.method_40(field_6156, field_6140);
                var2.translate(field_6140);
            } else if (Keyboard.isKeyHeld(50)) {
                field_6140[0] = var3;
                field_6140[1] = 0;
                field_6140[2] = 0;
                quat4.method_40(field_6156, field_6140);
                var2.translate(field_6140);
            } else if (Keyboard.isKeyHeld(32)) {
                field_6140[0] = 0;
                field_6140[1] = var3;
                field_6140[2] = 0;
                var2.translate(field_6140);
            } else if (Keyboard.isKeyHeld(64)) {
                field_6140[0] = 0;
                field_6140[1] = -var3;
                field_6140[2] = 0;
                var2.translate(field_6140);
            }
        }
    };

    method_4845 = (): void => {
        if (field_6141.field_2582.method_2983()) {
            if (Mouse.method_1105(Mouse.field_1131)) {
                const var1 = field_6141.field_2582.method_2984();
                var1.method_1240(field_6156);
                const var2 = Mouse.method_1110();
                field_6140[0] = 1;
                field_6140[1] = 0;
                field_6140[2] = 0;
                quat4.method_705(field_6140, -var2.y / 100, field_6157);
                quat4.method_24(field_6157, field_6156, field_6156);
                field_6140[0] = 0;
                field_6140[1] = 1;
                field_6140[2] = 0;
                quat4.method_40(field_6156, field_6140);
                quat4.method_705(field_6140, -var2.x / 100, field_6157);
                quat4.method_24(field_6157, field_6156, field_6156);
                quat4.normalize(field_6156);
                var1.setOrientation(field_6156);
            }
        }
    };

    method_4846 = (): void => {
        const var1 = GamepadInput.method_1176();
        if (field_6141.field_2582.method_2983()) {
            const var2 = field_6141.field_2582.method_2984();
            var2.method_1240(field_6156);
            quat4.method_707(field_6156);
            let var3 = 50;
            if (GamepadInput.method_1179(GamepadInput.field_1291)) {
                var3 = 10;
            }
            if (GamepadInput.method_1179(GamepadInput.field_1292)) {
                var3 = 200;
            }
            const var4 = GamepadInput.method_1178(GamepadInput.field_1283);
            const var5 = GamepadInput.method_1178(GamepadInput.field_1284);
            if ((var4 as number) > var1 || (var4 as number) < -var1 || (var5 as number) > var1 || (var5 as number) < -var1) {
                field_6140[0] = 0;
                field_6140[1] = 0;
                field_6140[2] = (var5 as number) * var3;
                quat4.method_40(field_6156, field_6140);
                var2.translate(field_6140);
                field_6140[0] = (var4 as number) * var3;
                field_6140[1] = 0;
                field_6140[2] = 0;
                quat4.method_40(field_6156, field_6140);
                var2.translate(field_6140);
            }
            if (GamepadInput.method_1177(GamepadInput.field_1299)) {
                field_6140[0] = 0;
                field_6140[1] = var3;
                field_6140[2] = 0;
                var2.translate(field_6140);
            }
            if (GamepadInput.method_1177(GamepadInput.field_1300)) {
                field_6140[0] = 0;
                field_6140[1] = -var3;
                field_6140[2] = 0;
                var2.translate(field_6140);
            }
            const var6 = GamepadInput.method_1178(GamepadInput.field_1285);
            const var7 = GamepadInput.method_1178(GamepadInput.field_1286);
            if ((var6 as number) > var1 || (var6 as number) < -var1 || (var7 as number) > var1 || (var7 as number) < -var1) {
                var2.method_1240(field_6156);
                field_6140[0] = 1;
                field_6140[1] = 0;
                field_6140[2] = 0;
                quat4.method_705(field_6140, -var7 / 100, field_6157);
                quat4.method_24(field_6157, field_6156, field_6156);
                field_6140[0] = 0;
                field_6140[1] = 1;
                field_6140[2] = 0;
                quat4.method_40(field_6156, field_6140);
                quat4.method_705(field_6140, -var6 / 100, field_6157);
                quat4.method_24(field_6157, field_6156, field_6156);
                var2.setOrientation(field_6156);
            }
        }
    };
}
