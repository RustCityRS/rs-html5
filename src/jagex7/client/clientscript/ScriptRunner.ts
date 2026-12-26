import type { ConfigProvider } from '../config/ConfigProvider';
import type { FontProvider } from '../draw/FontProvider';
import type { RelationshipManager } from '../logic/social/RelationshipManager';
import type { StockmarketManager } from '../logic/stockmarket/StockmarketManager';
import type { LoginManager } from '../login/LoginManager';
import type { WorldSwitcher } from '../login/WorldSwitcher';
import type { ClanManager } from '../network/packethandlers/ClanManager';
import type { FriendChatManager } from '../network/packethandlers/FriendChatManager';
import type { GameStateManager } from '../GameStateManager';
import type { PlayerGroupManager } from '../network/packethandlers/PlayerGroupManager';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { EntityType } from '../../game/runetek5/scene/EntityType';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { class_25 } from '../../unidentified/class_25';
import { class_116 } from '../../unidentified/class_116';
import { class_11 } from '../../unidentified/class_11';
import { class_113 } from '../../unidentified/class_113';
import { class_60 } from '../../unidentified/class_60';
import { ClientScriptState } from './ClientScriptState';
import { AccountCreation } from './ops/AccountCreation';
import { Audio } from './ops/Audio';
import { BugReporting } from './ops/BugReporting';
import { Camera } from './ops/Camera';
import { Chat_ } from './ops/Chat';
import { Clans } from './ops/Clans';
import { ClientStateOps } from './ops/ClientStateOps';
import { ConfigMapElement } from './ops/ConfigMapElement';
import { ConfigMisc } from './ops/ConfigMisc';
import { ConfigObjects } from './ops/ConfigObjects';
import { ConfigQuests } from './ops/ConfigQuests';
import { Core } from './ops/Core';
import { DateAndTime } from './ops/DateAndTime';
import { Debug } from './ops/Debug';
import { DetailOptions } from './ops/DetailOptions';
import { Entities } from './ops/Entities';
import { FileSystem } from './ops/FileSystem';
import { FriendChat } from './ops/FriendChat';
import { Friends } from './ops/Friends';
import { Ignores } from './ops/Ignores';
import { InterfaceComponents } from './ops/InterfaceComponents';
import { InterfaceCore } from './ops/InterfaceCore';
import { InterfaceHooks } from './ops/InterfaceHooks';
import { InterfaceMisc } from './ops/InterfaceMisc';
import { Inventories } from './ops/Inventories';
import { Login } from './ops/Login';
import { Maths } from './ops/Maths';
import { MiniMenuOps } from './ops/MiniMenuOps';
import { MiscOps } from './ops/MiscOps';
import { PlayerGroups } from './ops/PlayerGroups';
import { Scene } from './ops/Scene';
import { Strings } from './ops/Strings';
import { Telemetry } from './ops/Telemetry';
import { Video } from './ops/Video';
import { WebPageOps } from './ops/WebPageOps';
import { WorldMapOps } from './ops/WorldMapOps';
import { WorldSwitcher_ } from './ops/WorldSwitcher';

// 854 obf: bootstrap.ble.s
let method_5177: (arg0: unknown) => void;
// 854 obf: bootstrap.ble.r
let method_5178: (arg0: { method_2680: () => { getOnLoad: () => unknown }; method_2016: () => number }[]) => void;
// 854 obf: bootstrap.ble.o
let method_5179: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
// 854 obf: bootstrap.ble.b
let method_5180: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
// 854 obf: bootstrap.ble.q
let method_5181: (arg0: HookRequest, arg1: number) => void;
// 854 obf: bootstrap.ble.e
let method_5182: (arg0: {
    // 854 obf: bootstrap._xe
    method_2723: () => number;

    // 854 obf: bootstrap._xg
    method_2724: () => number;

    // 854 obf: bootstrap._xi
    method_2725: () => number;
}) => ClientScriptState;
// 854 obf: bootstrap.ble.K
let method_5183: (
    arg0: {
        // 854 obf: bootstrap._wv
        method_2720: () => unknown;

        // 854 obf: bootstrap._ww
        method_2721: () => unknown;

        // 854 obf: bootstrap._xb
        method_2722: () => unknown;

        // 854 obf: bootstrap._wr
        method_2719: () => unknown;

        // 854 obf: bootstrap._wt
        method_2501: () => unknown;
    },
    arg1: number,
    arg2: ClientScriptState
) => void;
// 854 obf: bootstrap.ble.C
let method_5184: (arg0: ClientScriptState, arg1: number) => void;

// Candidate method: _sp = runTriggerPathingEntity

// 854 obf: bootstrap.ble.E
const field_6501 = false;
// 854 obf: bootstrap.ble.J
let field_6502: {
    // 854 obf: bootstrap._cpi
    interfaceManager: {
        method_3192: () => { method_2733: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2739: unknown } };
        method_2734: unknown;
    };
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
    // 854 obf: bootstrap._iv
    field_1662: unknown;
    // 854 obf: bootstrap._cmw
    field_2902: unknown;
    // 854 obf: bootstrap._clx
    field_3697: unknown;
    // 854 obf: bootstrap._cnh
    field_2899: unknown;
    // 854 obf: bootstrap._cnd
    field_3341: unknown;
    // 854 obf: bootstrap._cnj
    field_3844: unknown;
    // 854 obf: bootstrap._clm
    field_2343: unknown;
    // 854 obf: bootstrap._civ
    field_3393: unknown;
    // 854 obf: bootstrap._cma
    field_3823: {
        service: () => void;
        method_2731: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        getByID: (arg0: unknown) => unknown;
    };

    // 854 obf: bootstrap._qm
    method_2019: () => unknown;
    // 854 obf: bootstrap._cna
    field_2903: typeof PlayerGroupManager;
    // 854 obf: bootstrap._cpd
    field_3395: {
        method_2169: () => unknown;
        method_2170: (arg0: unknown, arg1: unknown) => void;
        method_2172: (arg0: unknown, arg1: number) => void;
        method_2173: (arg0: unknown) => void;
        method_2171: (arg0: unknown) => void;
    };

    // 854 obf: bootstrap._cpy
    method_3713: (arg0: { field_1098: unknown }, arg1: string) => void;
};
// 854 obf: bootstrap.ble.c
let field_6503: ReturnType<typeof field_6502.interfaceManager.method_3192>;
// 854 obf: bootstrap.ble.D
const field_6504 = 2e5;
// 854 obf: bootstrap.ble.u
const field_6505 = field_6504 * 10;
// 854 obf: bootstrap.ble.a
let field_6506 = 0;

// 854 obf: bootstrap.ble.I
let field_6507: {
    // 854 obf: bootstrap._qxg
    opcode: unknown;

    // 854 obf: bootstrap._bcb
    execute: (arg0: ClientScriptState) => unknown;
};
// 854 obf: bootstrap.ble.H
const field_6508 = new Array<ClientScriptState>(100);
// 854 obf: bootstrap.ble.n
let field_6509 = 0;
// 854 obf: bootstrap.ble.Q
let field_6510 = new Array<{ field_3846: ClientScriptState; hook: HookRequest; field_3847: number }>(100);
// 854 obf: bootstrap.ble.O
let field_6511 = new Array<{ field_3846: ClientScriptState; field_3847: number; hook: HookRequest }>(100);
// 854 obf: bootstrap.ble.M
let field_6512 = 0;

// 854 obf: bootstrap.ble.A
let field_6514 = new Array<unknown>(100);
// 854 obf: bootstrap.ble.N
let field_6515 = new Array<unknown>(100);
// 854 obf: bootstrap.ble.x
let field_6516 = 0;
// 854 obf: bootstrap.ble.j
let field_6517 = new Array<{ hook: HookRequest; field_3847: number }>(100);
// 854 obf: bootstrap.ble.S
let field_6518 = new Array<{ hook: HookRequest; field_3847: number }>(100);
// 854 obf: bootstrap.ble.R
let field_6519 = 0;
// 854 obf: bootstrap.ble.k
let field_6520 = new Array<{ field_3848: unknown; field_3849: unknown; field_3850: unknown }>(100);
// 854 obf: bootstrap.ble.z
const field_6521 = new Array<{ field_3848: unknown; field_3849: unknown; field_3850: unknown }>(100);
// 854 obf: bootstrap.ble.y
let field_6522 = 0;
// 854 obf: bootstrap.ble.L
let field_6523 = new Array<{ field_3848: unknown; field_3849: unknown; field_3850: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 854 obf: bootstrap.ble.g
const field_6524 = new Array<{ field_3848: unknown; field_3849: unknown; field_3850: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 854 obf: bootstrap.ble.h
let field_6525 = 0;

// 854 obf: bootstrap.ble.v
const method_5185 = (arg0: unknown, arg1: number): boolean => {
    for (let var1 = 0; var1 < field_6512; var1++) {
        const var2 = field_6510[var1].field_3846;
        if ((var2.field_3303! as { method_2719: () => unknown }).method_2719() === arg0 && (var2 as typeof var2 & { field_3851: unknown }).field_3851 === arg1) {
            return true;
        }
        if (var2.field_3748 !== undefined) {
            if ((var2.field_3748 as { method_2754: () => { scriptID: unknown } }).method_2754().scriptID === arg0 && (var2.field_3748 as { method_2016: () => unknown }).method_2016() === arg1) {
                return true;
            }
        }
    }
    for (let var3 = 0; var3 < field_6519; var3++) {
        if ((field_6517[var3].hook.method_2754() as { scriptID: unknown }).scriptID === arg0 && field_6517[var3].hook.method_2016() === arg1) {
            return true;
        }
    }
    return false;
};

// 854 obf: bootstrap.ble.s
method_5177 = (arg0: unknown): void => {
    const var1 = field_6503.method_2733(arg0, false, field_6502.interfaceManager.method_2734);
    if (var1 !== null) {
        method_5178((var1.method_2739 as () => { method_2680: () => { getOnLoad: () => unknown }; method_2016: () => number }[])());
    } else {
        field_6514[field_6516++] = arg0;
    }
};

// 854 obf: bootstrap.ble.r
method_5178 = (arg0: { method_2680: () => { getOnLoad: () => unknown }; method_2016: () => number }[]): void => {
    for (let var1 = 0; var1 < arg0.length; var1++) {
        const var2 = arg0[var1];
        const var3 = var2.method_2680();
        if (var3 !== undefined) {
            const var4 = var3.getOnLoad();
            if (var4 !== null) {
                const var5 = HookRequest(var4, var2.method_2016(), var2);
                method_5181(var5, field_6505);
            }
        }
    }
};

// 854 obf: bootstrap.ble.o
method_5179 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => {
    const var1 = field_6502.field_3823.method_2731(arg0, arg1, arg2);
    if (var1 === undefined) {
        return;
    }
    if (var1 === null) {
        field_6523[field_6525++] = {
            field_3848: arg0,
            field_3849: arg1,
            field_3850: arg2,
            mouseX: arg3,
            mouseY: arg4
        };
        return;
    }
    const var2 = method_5182(
        var1 as {
            // 854 obf: bootstrap._xe
            method_2723: () => number;

            // 854 obf: bootstrap._xg
            method_2724: () => number;

            // 854 obf: bootstrap._xi
            method_2725: () => number;
        }
    );
    if (arg0 === ClientTriggerType.field_3108 || arg0 === ClientTriggerType.field_3110 || arg0 === ClientTriggerType.field_3109) {
        var2.field_3304[0] = arg1;
        var2.field_3304[1] = arg3;
        var2.field_3304[2] = arg4;
    } else if (arg0 === ClientTriggerType.field_3103 || arg0 === ClientTriggerType.field_3104 || arg0 === ClientTriggerType.field_3105 || arg0 === ClientTriggerType.field_3106 || arg0 === ClientTriggerType.field_3107) {
        var2.field_3304[0] = arg1;
    }

    method_5183(
        var1 as {
            // 854 obf: bootstrap._wv
            method_2720: () => unknown;

            // 854 obf: bootstrap._ww
            method_2721: () => unknown;

            // 854 obf: bootstrap._xb
            method_2722: () => unknown;

            // 854 obf: bootstrap._wr
            method_2719: () => unknown;

            // 854 obf: bootstrap._wt
            method_2501: () => unknown;
        },
        field_6504,
        var2
    );
};

// 854 obf: bootstrap.ble.G
// 854 obf: bootstrap.ble
export class ScriptRunner {
    private constructor() {}

    // 854 obf: bootstrap.ble._sb
    static method_3446(): number {
        return field_6506;
    }

    // 854 obf: bootstrap.ble._sc
    static method_3527(): number {
        return field_6512;
    }

    // 854 obf: bootstrap.ble._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cpi
        interfaceManager: {
            method_3192: () => { method_2733: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2739: unknown } };
            method_2734: unknown;
        };
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
        // 854 obf: bootstrap._cmw
        field_2902: typeof ClanManager;
        // 854 obf: bootstrap._clx
        field_3697: typeof WorldSwitcher;
        // 854 obf: bootstrap._cnh
        field_2899: typeof RelationshipManager;
        // 854 obf: bootstrap._cnd
        field_3341: typeof FriendChatManager;
        // 854 obf: bootstrap._cnj
        field_3844: typeof StockmarketManager;
        // 854 obf: bootstrap._clm
        field_2343: typeof FontProvider;
        // 854 obf: bootstrap._civ
        field_3393: typeof LoginManager;
        // 854 obf: bootstrap._cma
        field_3823: {
            service: () => void;
            method_2731: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            getByID: (arg0: unknown) => unknown;
        };

        // 854 obf: bootstrap._qm
        method_2019: () => unknown;
        // 854 obf: bootstrap._cna
        field_2903: typeof PlayerGroupManager;
        // 854 obf: bootstrap._cpd
        field_3395: {
            method_2169: () => unknown;
            method_2170: (arg0: unknown, arg1: unknown) => void;
            method_2172: (arg0: unknown, arg1: number) => void;
            method_2173: (arg0: unknown) => void;
            method_2171: (arg0: unknown) => void;
        };

        // 854 obf: bootstrap._cpy
        method_3713: (arg0: { field_1098: unknown }, arg1: string) => void;
    }): void {
        field_6502 = arg0;
        {
            field_6503 = field_6502.interfaceManager.method_3192();
            (AccountCreation.method_1 as ((arg0: typeof field_6502) => void) & typeof AccountCreation.method_1)(field_6502);
            (Audio.method_1 as ((arg0: typeof field_6502, arg1: typeof GameStateManager) => void) & typeof Audio.method_1)(
                field_6502,
                field_6502.field_2329
            );
            (BugReporting.method_1 as ((arg0: typeof field_6502) => void) & typeof BugReporting.method_1)(field_6502);
            (Camera.method_1 as ((arg0: typeof field_6502, arg1: typeof GameStateManager) => void) & typeof Camera.method_1)(
                field_6502,
                field_6502.field_2329
            );
            (DetailOptions.method_1 as ((arg0: typeof field_6502) => void) & typeof DetailOptions.method_1)(field_6502);
            (Entities.method_1 as ((arg0: typeof field_6502) => void) & typeof Entities.method_1)(field_6502);
            (
                InterfaceComponents.method_1 as ((arg0: typeof field_6502, arg1: typeof field_6503) => void) &
                    typeof InterfaceComponents.method_1
            )(field_6502, field_6503);
            (
                InterfaceCore.method_1 as ((
                    arg0: unknown,
                    arg1: typeof field_6503,
                    arg2: {
                        method_3192: () => { method_2733: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2739: unknown } };
                        method_2734: unknown;
                    }
                ) => void) &
                    typeof InterfaceCore.method_1
            )(field_6502.field_1662, field_6503, field_6502.interfaceManager);
            InterfaceHooks.method_1(field_6502.field_1662, field_6503, field_6502.interfaceManager);
            (
                InterfaceMisc.method_1 as ((
                    arg0: typeof field_6502,
                    arg1: typeof field_6503,
                    arg2: {
                        method_3192: () => { method_2733: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2739: unknown } };
                        method_2734: unknown;
                    },
                    arg3: unknown
                ) => void) &
                    typeof InterfaceMisc.method_1
            )(field_6502, field_6503, field_6502.interfaceManager, field_6502.field_2902);
            (MiniMenuOps.method_1 as ((arg0: typeof field_6502) => void) & typeof MiniMenuOps.method_1)(field_6502);
            (Scene.method_1 as ((arg0: typeof field_6502) => void) & typeof Scene.method_1)(field_6502);
            (Video.method_1 as ((arg0: typeof field_6502) => void) & typeof Video.method_1)(field_6502);
            (WorldMapOps.method_1 as ((arg0: typeof field_6502) => void) & typeof WorldMapOps.method_1)(field_6502);
        }
        const var1 = Maths;
        (Chat_.method_1 as ((arg0: typeof field_6502) => void) & typeof Chat_.method_1)(field_6502);
        (Clans.method_1 as ((arg0: typeof field_6502, arg1: unknown) => void) & typeof Clans.method_1)(field_6502, field_6502.field_2902);
        (
            ClientStateOps.method_1 as ((arg0: typeof field_6502, arg1: typeof GameStateManager, arg2: unknown) => void) &
                typeof ClientStateOps.method_1
        )(field_6502, field_6502.field_2329, field_6502.field_3697);
        (Core.method_1 as ((arg0: typeof field_6502) => void) & typeof Core.method_1)(field_6502);
        (class_11.method_1 as ((arg0: unknown) => void) & typeof class_11.method_1)(
            field_6502.field_1662 as {
                method_1522: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_3583: () => unknown; method_3584: (arg0: unknown) => unknown }
                    | {
                          method_3585: () => unknown;
                          method_3583: () => unknown;
                          method_3584: (arg0: unknown) => unknown;
                          method_3586: (arg0: unknown) => unknown;
                      }
                    | { method_3583: () => unknown; method_3587: (arg0: unknown) => unknown }
                    | { method_3588: () => unknown }
                    | { method_3583: () => unknown; method_3589: (arg0: unknown) => unknown }
                    | { method_3585: () => unknown; method_3583: () => unknown; method_3589: (arg0: unknown) => unknown };
            }
        );
        (ConfigMapElement.method_1 as ((arg0: typeof field_6502) => void) & typeof ConfigMapElement.method_1)(field_6502);
        (ConfigMisc.method_1 as ((arg0: unknown) => void) & typeof ConfigMisc.method_1)(
            field_6502.field_1662 as {
                method_1522: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_3179: () => unknown; method_3177: () => unknown; method_2237: () => unknown }
                    | { method_2068: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_3254: () => unknown }
                    | { method_2239: () => unknown; method_2240: () => unknown; method_2238: () => unknown };
            }
        );
        (
            ConfigObjects.method_1 as ((arg0: typeof field_6502, arg1: unknown, arg2: typeof GameStateManager) => void) &
                typeof ConfigObjects.method_1
        )(
            field_6502,
            field_6502.field_1662 as {
                method_1522: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | {
                          getName: () => unknown;
                          method_3610: () => unknown;
                          method_3072: () => unknown;
                          method_3061: () => unknown;
                          method_3062: () => unknown;
                          getID: () => unknown;
                          method_3063: () => unknown;
                          method_3064: () => unknown;
                          method_3611: () => unknown;
                          method_3612: () => unknown;
                          method_3613: () => unknown;
                          method_3614: () => unknown;
                          isMembers: () => unknown;
                          method_3615: () => unknown;
                          method_3616: () => unknown;
                          method_3617: () => unknown;
                          method_2236: () => unknown;
                      }
                    | { method_3618: () => unknown }
                    | { method_3619: () => unknown }
                    | { method_2068: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_3179: () => unknown; method_3177: () => unknown; method_2237: () => unknown }
                    | { method_3620: (arg0: unknown) => unknown };
                method_3621: () => unknown;
            },
            field_6502.field_2329
        );
        (ConfigQuests.method_1 as ((arg0: typeof field_6502, arg1: unknown) => void) & typeof ConfigQuests.method_1)(
            field_6502,
            field_6502.field_1662
        );
        (DateAndTime.method_1 as ((arg0: typeof field_6502) => void) & typeof DateAndTime.method_1)(field_6502);
        (Debug.method_1 as ((arg0: typeof field_6502) => void) & typeof Debug.method_1)(field_6502);
        (FileSystem.method_1 as ((arg0: typeof field_6502) => void) & typeof FileSystem.method_1)(field_6502);
        (Friends.method_1 as ((arg0: typeof field_6502, arg1: unknown) => void) & typeof Friends.method_1)(
            field_6502,
            field_6502.field_2899
        );
        (FriendChat.method_1 as ((arg0: typeof field_6502, arg1: unknown) => void) & typeof FriendChat.method_1)(
            field_6502,
            field_6502.field_3341
        );
        (Ignores.method_1 as ((arg0: typeof field_6502, arg1: unknown) => void) & typeof Ignores.method_1)(
            field_6502,
            field_6502.field_2899
        );
        (Inventories.method_1 as ((arg0: typeof field_6502) => void) & typeof Inventories.method_1)(field_6502);
        class_60.method_1(field_6502);
        (Login.method_1 as ((arg0: typeof field_6502) => void) & typeof Login.method_1)(field_6502);
        (MiscOps.method_1 as ((arg0: typeof field_6502) => void) & typeof MiscOps.method_1)(field_6502);
        (PlayerGroups.method_1 as ((arg0: typeof field_6502) => void) & typeof PlayerGroups.method_1)(field_6502);
        (class_116.method_1 as ((arg0: typeof field_6502) => void) & typeof class_116.method_1)(field_6502);
        (class_25.method_1 as ((arg0: typeof field_6502) => void) & typeof class_25.method_1)(field_6502);
        (class_113.method_1 as ((arg0: typeof field_6502, arg1: unknown) => void) & typeof class_113.method_1)(
            field_6502,
            field_6502.field_3844
        );
        (Strings.method_1 as ((arg0: typeof field_6502, arg1: unknown) => void) & typeof Strings.method_1)(
            field_6502,
            field_6502.field_2343
        );
        Telemetry.method_1(field_6502);
        (WebPageOps.method_1 as ((arg0: typeof field_6502) => void) & typeof WebPageOps.method_1)(field_6502);
        (WorldSwitcher_.method_1 as ((arg0: typeof field_6502, arg1: unknown, arg2: unknown) => void) & typeof WorldSwitcher_.method_1)(
            field_6502,
            field_6502.field_3697,
            field_6502.field_3393
        );
    }

    // 854 obf: bootstrap.ble._rz
    static method_291(): void {
        field_6502.field_3823.service();
        let var1 = field_6510;
        field_6510 = field_6511;
        field_6511 = var1;
        let var2 = field_6512;
        field_6512 = 0;
        for (let var3 = 0; var3 < var2; var3++) {
            method_5184(field_6511[var3].field_3846, field_6511[var3].field_3847);
        }
        var1 = field_6514 as { field_3846: ClientScriptState; hook: HookRequest; field_3847: number }[];
        field_6514 = field_6515;
        field_6515 = var1;
        var2 = field_6516;
        field_6516 = 0;
        for (let var4 = 0; var4 < var2; var4++) {
            method_5177(field_6515[var4]);
        }
        var1 = field_6517 as { field_3846: ClientScriptState; hook: HookRequest; field_3847: number }[];
        field_6517 = field_6518;
        field_6518 = var1;
        var2 = field_6519;
        field_6519 = 0;
        for (let var5 = 0; var5 < var2; var5++) {
            method_5181(field_6518[var5].hook, field_6518[var5].field_3847);
        }
        (var1 as
            | { field_3846: ClientScriptState; hook: HookRequest; field_3847: number }[]
            | { field_3848: unknown; field_3849: unknown; field_3850: unknown }[]) = field_6520;
        field_6520 = field_6521;
        var2 = field_6522;
        field_6522 = 0;
        for (let var6 = 0; var6 < var2; var6++) {
            method_5180(field_6521[var6].field_3848, field_6521[var6].field_3849, field_6521[var6].field_3850);
        }
        (var1 as
            | { field_3846: ClientScriptState; hook: HookRequest; field_3847: number }[]
            | { field_3848: unknown; field_3849: unknown; field_3850: unknown; mouseX: unknown; mouseY: unknown }[]) = field_6523;
        field_6523 = field_6524;
        var2 = field_6525;
        field_6525 = 0;
        for (let var7 = 0; var7 < var2; var7++) {
            method_5179(
                field_6523[var7].field_3848,
                field_6523[var7].field_3849,
                field_6523[var7].field_3850,
                field_6523[var7].mouseX,
                field_6523[var7].mouseY
            );
        }
    }

    // 854 obf: bootstrap.ble._sd
    static readonly method_3715: (arg0: unknown, arg1: number) => boolean = method_5185;

    // 854 obf: bootstrap.ble._sg
    static method_3458(arg0: {
        // 854 obf: bootstrap._kgk
        method_2754: () => { scriptID: unknown };

        // 854 obf: bootstrap._gfq
        method_2016: () => number;

        // 854 obf: bootstrap._kgq
        method_2758: () => number;

        // 854 obf: bootstrap._kgr
        method_2759: () => number;

        // 854 obf: bootstrap._kgo
        method_2757: () => unknown;

        // 854 obf: bootstrap._kgs
        method_2760: () => number;

        // 854 obf: bootstrap._kgt
        method_2761: () => unknown;

        // 854 obf: bootstrap._kgu
        method_2762: () => unknown;

        // 854 obf: bootstrap._kgv
        method_2763: () => unknown;

        // 854 obf: bootstrap._kgx
        method_2764: () => number;

        // 854 obf: bootstrap._kgz
        method_2765: () => number;

        // 854 obf: bootstrap._khb
        method_2766: () => unknown;

        // 854 obf: bootstrap._khc
        method_2767: () => unknown;
    }): void {
        if (method_5185(arg0.method_2754().scriptID, arg0.method_2016())) {
            return;
        }
        (method_5181 as ((arg0_2: typeof arg0, arg1: number) => void) & typeof method_5181)(arg0, field_6504);
    }

    // 854 obf: bootstrap.ble._sh
    static readonly method_3528: (arg0: unknown) => void = method_5177;

    // 854 obf: bootstrap.ble._sj
    static readonly method_3716: (arg0: { method_2680: () => { getOnLoad: () => unknown }; method_2016: () => number }[]) => void =
        method_5178;

    // 854 obf: bootstrap.ble._sn
    static readonly method_2464: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void = method_5179;

    // 854 obf: bootstrap.ble.m
    // 854 obf: bootstrap.ble._sp
    static method_3184(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._fui
            method_300: () => number;

            // 854 obf: bootstrap._wne
            method_3714: () => unknown;
        },
        arg4: unknown
    ): undefined {
        const var1 = field_6502.field_3823.method_2731(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6512 > 0) {
            return;
        }
        const var2 = method_5182(
            var1 as {
                // 854 obf: bootstrap._xe
                method_2723: () => number;

                // 854 obf: bootstrap._xg
                method_2724: () => number;

                // 854 obf: bootstrap._xi
                method_2725: () => number;
            }
        ) as ClientScriptState & {
            field_3851: unknown;
        };
        var2.field_3851 = arg4;
        (var2.field_2930 as
            | {
                  // 854 obf: bootstrap._fui
                  method_300: () => number;

                  // 854 obf: bootstrap._wne
                  method_3714: () => unknown;
              }
            | undefined) = arg3;
        if (arg0 === ClientTriggerType.field_3116) {
            var2.field_3304[0] = arg4;
        }
        method_5183(
            var1 as {
                // 854 obf: bootstrap._wv
                method_2720: () => unknown;

                // 854 obf: bootstrap._ww
                method_2721: () => unknown;

                // 854 obf: bootstrap._xb
                method_2722: () => unknown;

                // 854 obf: bootstrap._wr
                method_2719: () => unknown;

                // 854 obf: bootstrap._wt
                method_2501: () => unknown;
            },
            field_6504,
            var2
        );
    }

    // 854 obf: bootstrap.ble.i
    // 854 obf: bootstrap.ble._sx
    static method_3185(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._bfe
            getID: () => unknown;
        }
    ): undefined {
        const var1 = field_6502.field_3823.method_2731(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6512 > 0) {
            return;
        }
        const var2 = method_5182(
            var1 as {
                // 854 obf: bootstrap._xe
                method_2723: () => number;

                // 854 obf: bootstrap._xg
                method_2724: () => number;

                // 854 obf: bootstrap._xi
                method_2725: () => number;
            }
        ) as ClientScriptState & {
            field_3851: unknown;
        };
        var2.field_3851 = arg3.getID();
        (var2.field_3307 as {
            // 854 obf: bootstrap._bfe
            getID: () => unknown;
        } | null) = arg3;
        method_5183(
            var1 as {
                // 854 obf: bootstrap._wv
                method_2720: () => unknown;

                // 854 obf: bootstrap._ww
                method_2721: () => unknown;

                // 854 obf: bootstrap._xb
                method_2722: () => unknown;

                // 854 obf: bootstrap._wr
                method_2719: () => unknown;

                // 854 obf: bootstrap._wt
                method_2501: () => unknown;
            },
            field_6504,
            var2
        );
    }

    // 854 obf: bootstrap.ble.d
    // 854 obf: bootstrap.ble._ta
    static method_3187(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._iar
            method_3624: (arg0: number) => { field_3845: unknown };
        }
    ): undefined {
        const var1 = field_6502.field_3823.method_2731(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6512 > 0) {
            return;
        }
        const var2 = method_5182(
            var1 as {
                // 854 obf: bootstrap._xe
                method_2723: () => number;

                // 854 obf: bootstrap._xg
                method_2724: () => number;

                // 854 obf: bootstrap._xi
                method_2725: () => number;
            }
        ) as ClientScriptState & {
            field_3851: unknown;
        };
        var2.field_3851 = arg3.method_3624(0).field_3845;
        (var2.field_3308 as {
            // 854 obf: bootstrap._iar
            method_3624: (arg0: number) => { field_3845: unknown };
        } | null) = arg3;
        method_5183(
            var1 as {
                // 854 obf: bootstrap._wv
                method_2720: () => unknown;

                // 854 obf: bootstrap._ww
                method_2721: () => unknown;

                // 854 obf: bootstrap._xb
                method_2722: () => unknown;

                // 854 obf: bootstrap._wr
                method_2719: () => unknown;

                // 854 obf: bootstrap._wt
                method_2501: () => unknown;
            },
            field_6504,
            var2
        );
    }

    // 854 obf: bootstrap.ble._tf
    static method_3459(arg0: unknown, arg1: unknown, arg2: unknown): undefined {
        const var1 = field_6502.field_3823.method_2731(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null) {
            field_6520[field_6522++] = {
                field_3848: arg0,
                field_3849: arg1,
                field_3850: arg2
            };
            return;
        }
        const var2 = method_5182(
            var1 as {
                // 854 obf: bootstrap._xe
                method_2723: () => number;

                // 854 obf: bootstrap._xg
                method_2724: () => number;

                // 854 obf: bootstrap._xi
                method_2725: () => number;
            }
        ) as ClientScriptState & {
            field_3851: number;
        };
        var2.field_3851 = -1;
        method_5183(
            var1 as {
                // 854 obf: bootstrap._wv
                method_2720: () => unknown;

                // 854 obf: bootstrap._ww
                method_2721: () => unknown;

                // 854 obf: bootstrap._xb
                method_2722: () => unknown;

                // 854 obf: bootstrap._wr
                method_2719: () => unknown;

                // 854 obf: bootstrap._wt
                method_2501: () => unknown;
            },
            field_6504,
            var2
        );
    }
}

// 854 obf: bootstrap.ble.b
method_5180 = ScriptRunner.method_3459;

// 854 obf: bootstrap.ble.q
method_5181 = (arg0: HookRequest, arg1: number) => {
    const var1 = arg0.method_2754();
    const var2 = field_6502.field_3823.getByID((var1 as { scriptID: unknown }).scriptID);
    if (var2 === undefined) {
        return;
    }
    if (var2 === null || field_6512 > 0) {
        field_6517[field_6519++] = {
            hook: arg0,
            field_3847: arg1
        };
        return;
    }
    const var3 = method_5182(
        var2 as {
            // 854 obf: bootstrap._xe
            method_2723: () => number;

            // 854 obf: bootstrap._xg
            method_2724: () => number;

            // 854 obf: bootstrap._xi
            method_2725: () => number;
        }
    ) as ClientScriptState & {
        field_3851: number;
    };
    var3.field_3851 = arg0.method_2016();
    let var4 = 0;
    let var5 = 0;
    let var6 = 0;
    for (let var7 = 0; var7 < (var1 as { field_3240: { length: number } }).field_3240.length; var7++) {
        if ((var1 as { field_3240: { isInteger: unknown }[] }).field_3240[var7].isInteger) {
            let var8 = (var1 as { field_3240: { value: number }[] }).field_3240[var7].value;
            if (var8 === -0x7fffffff) {
                var8 = arg0.method_2758();
            }
            if (var8 === -0x7ffffffe) {
                var8 = arg0.method_2759();
            }
            if (var8 === -0x7ffffffd) {
                const var9 = arg0.method_2757() as {
                    // 854 obf: bootstrap._hjo
                    method_2624: () => number;

                    // 854 obf: bootstrap._hjp
                    getStaticID: () => number;
                };
                if (var9 === null) {
                    var8 = -1;
                } else {
                    var8 = var9.method_2624();
                }
            }
            if (var8 === -0x7ffffffc) {
                var8 = arg0.method_2760();
            }
            if (var8 === -0x7ffffffb) {
                const var10 = arg0.method_2757() as {
                    // 854 obf: bootstrap._hjo
                    method_2624: () => number;

                    // 854 obf: bootstrap._hjp
                    getStaticID: () => number;
                };
                if (var10 === null) {
                    var8 = -1;
                } else {
                    var8 = var10.getStaticID();
                }
            }
            if (var8 === -0x7ffffffa) {
                const var11 = arg0.method_2761() as {
                    // 854 obf: bootstrap._hjo
                    method_2624: () => number;

                    // 854 obf: bootstrap._hjp
                    getStaticID: () => number;
                };
                if (var11 === null) {
                    var8 = -1;
                } else {
                    var8 = var11.method_2624();
                }
            }
            if (var8 === -0x7ffffff9) {
                const var12 = arg0.method_2761() as {
                    // 854 obf: bootstrap._hjo
                    method_2624: () => number;

                    // 854 obf: bootstrap._hjp
                    getStaticID: () => number;
                };
                if (var12 === null) {
                    var8 = -1;
                } else {
                    var8 = var12.getStaticID();
                }
            }
            if (var8 === -0x7ffffff8) {
                var8 = arg0.method_2762() as number;
            }
            if (var8 === -0x7ffffff7) {
                var8 = arg0.method_2763() as number;
            }
            if (var8 === -0x7ffffff6) {
                var8 = arg0.method_2764();
            }
            if (var8 === -0x7ffffff5) {
                var8 = arg0.method_2765();
            }
            var3.field_3304[var4++] = var8;
        } else if ((var1 as { field_3240: { isObject: unknown }[] }).field_3240[var7].isObject) {
            let var13 = (var1 as { field_3240: { value: number }[] }).field_3240[var7].value;
            if ((var13 as number | string) === 'event_opbase') {
                var13 = arg0.method_2766() as number;
            }
            var3.field_3305[var5++] = var13;
        } else if ((var1 as { field_3240: { isLong: unknown }[] }).field_3240[var7].isLong) {
            const var14 = (var1 as { field_3240: { value: number }[] }).field_3240[var7].value;
            var3.field_3306[var6++] = var14;
        }
    }
    (var3.field_3748 as HookRequest | undefined) = arg0;
    var3.field_3330 = arg0.method_2767() as number;
    method_5183(
        var2 as {
            // 854 obf: bootstrap._wv
            method_2720: () => unknown;

            // 854 obf: bootstrap._ww
            method_2721: () => unknown;

            // 854 obf: bootstrap._xb
            method_2722: () => unknown;

            // 854 obf: bootstrap._wr
            method_2719: () => unknown;

            // 854 obf: bootstrap._wt
            method_2501: () => unknown;
        },
        arg1,
        var3
    );
};

// 854 obf: bootstrap.ble.e
method_5182 = (arg0) => {
    let var1: ClientScriptState & { method_82: () => void };

    if (field_6509 > 0) {
        const var2 = field_6508[--field_6509];
        delete field_6508[field_6509];
        var2.field_3304.length = arg0.method_2723();
        var2.field_3305.length = arg0.method_2724();
        var2.field_3306.length = arg0.method_2725();
        return var2;
    } else {
        var1 = ClientScriptState(field_6502.interfaceManager, arg0) as ClientScriptState & {
            method_82: () => void;
        };
        var1.method_82 = (): void => {
            field_6508[field_6509++] = var1;
            var1.field_3304.length = 0;
            var1.field_3305.length = 0;
            var1.field_3306.length = 0;
        };
        return var1;
    }
};

// 854 obf: bootstrap.ble.K
method_5183 = (arg0, arg1: number, arg2: ClientScriptState): void => {
    arg2.field_2644 = 0;
    arg2.field_2646 = 0;
    arg2.commandPointer = -1;
    (arg2.field_3303 as {
        // 854 obf: bootstrap._wv
        method_2720: () => unknown;

        // 854 obf: bootstrap._ww
        method_2721: () => unknown;

        // 854 obf: bootstrap._xb
        method_2722: () => unknown;

        // 854 obf: bootstrap._wr
        method_2719: () => unknown;

        // 854 obf: bootstrap._wt
        method_2501: () => unknown;
    } | null) = arg0;
    arg2.field_3294 = arg0.method_2720();
    arg2.intOperands = arg0.method_2721();
    arg2.objectOperands = arg0.method_2722();
    arg2.gosubFrameCursor = 0;
    arg2.primaryVarDomains.length = 0;
    arg2.primaryVarDomains[VarDomainType.field_1043.serialID] = field_6502.method_2019();
    arg2.primaryVarDomains[VarDomainType.field_2006.serialID] = field_6502.field_2329.method_2993();
    arg2.primaryVarDomains[VarDomainType.field_2007.serialID] = field_6502.field_2329.method_2994();
    arg2.primaryVarDomains[VarDomainType.field_1995.serialID] = field_6502.field_2903.method_2854();
    if (arg2.activeClanSettings !== undefined) {
        arg2.primaryVarDomains[VarDomainType.field_2008.serialID] = arg2.activeClanSettings;
    }
    if (arg2.field_2930 !== undefined) {
        if ((arg2.field_2930 as { method_300: () => number }).method_300() === EntityType.field_1042) {
            arg2.primaryVarDomains[VarDomainType.field_1042.serialID] = (arg2.field_2930 as { method_3714: () => unknown }).method_3714();
        } else if ((arg2.field_2930 as { method_300: () => number }).method_300() === EntityType.field_1043) {
            arg2.secondaryVarDomains[VarDomainType.field_1043.serialID] = (arg2.field_2930 as { method_3714: () => unknown }).method_3714();
        }
    }
    {
        if (field_6502.field_3395.method_2169()) {
            field_6502.field_3395.method_2170(
                (arg2.field_3303! as { method_2719: () => unknown }).method_2719(),
                (arg2.field_3303! as { method_2501: () => unknown }).method_2501()
            );
        }
    }
    method_5184(arg2, arg1);
};

// 854 obf: bootstrap.ble.C
method_5184 = (arg0: ClientScriptState, arg1: number): void => {
    let var1 = true;
    try {
        if (!method_5189(arg0, arg1)) {
            var1 = false;
        }
    } catch ($ex) {
        {
            let var2 = '' + (arg0.field_3303! as { method_2719: () => string }).method_2719() + ' ';
            for (let var3 = arg0.gosubFrameCursor - 1; var3 >= 0; var3--) {
                var2 += ' ' + (arg0.gosubFrames[var3] as { field_3303: { method_2719: () => string } }).field_3303.method_2719();
            }
            var2 += ' ' + field_6507.opcode;
            const var4 = ($ex as { field_1098: unknown }).field_1098 === undefined ? $ex : ($ex as { field_1098: string }).field_1098;
            if (var4 !== undefined) {
                var2 += ': ' + var4 + '\n';
            }
            field_6502.method_3713($ex as { field_1098: unknown }, var2);
        }
    } finally {
        if (var1) {
            (arg0 as typeof arg0 & { method_82: () => void }).method_82();
        }
    }
};

// 854 obf: bootstrap.ble.F
const method_5189 = (arg0: ClientScriptState, arg1: number): boolean => {
    let var1: number | undefined = undefined;

    let var2 = false;
    {
        var2 = field_6502.field_3395.method_2169() as boolean;
    }
    if (var2) {
        var1 = Date.now();
    }
    field_6506 = 0;
    while (true) {
        field_6506++;
        if (field_6506 > arg1) {
            throw new Error('1006 ');
        }
        field_6507 = (
            arg0.field_3294 as Array<{
                // 854 obf: bootstrap._qxg
                opcode: unknown;

                // 854 obf: bootstrap._bcb
                execute: (arg0: ClientScriptState) => unknown;
            }>
        )[++arg0.commandPointer];
        if ((arg0.intOperands as number[])[arg0.commandPointer] === 1) {
            arg0.dotCommand = true;
        } else {
            arg0.dotCommand = false;
        }
        if (field_6507 === ClientScriptOpCode._return && arg0.gosubFrameCursor === 0) {
            if (var2) {
                field_6502.field_3395.method_2172((arg0.field_3303! as { method_2719: () => unknown }).method_2719(), Date.now() - var1!);
            }
            return true;
        }
        if (field_6507.execute === undefined) {
            return true;
        } else {
            if (var2) {
                field_6502.field_3395.method_2173(field_6507.opcode);
            }
            if (field_6507.execute(arg0)) {
                arg0.commandPointer--;
                (field_6510[field_6512++] as
                    | { field_3846: ClientScriptState; hook: HookRequest; field_3847: number }
                    | { field_3846: ClientScriptState; field_3847: number }) = {
                    field_3846: arg0,
                    field_3847: arg1
                };
                if (var2) {
                    field_6502.field_3395.method_2171((arg0.field_3303! as { method_2719: () => unknown }).method_2719());
                }
                return false;
            }
        }
    }
    return true;
};
