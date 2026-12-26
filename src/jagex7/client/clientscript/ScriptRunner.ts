import type { class_11 } from '../../unidentified/class_11';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { FontProvider } from '../draw/FontProvider';
import type { RelationshipManager } from '../logic/social/RelationshipManager';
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
import { class_130 } from '../../unidentified/class_130';
import { class_87 } from '../../unidentified/class_87';
import { class_150 } from '../../unidentified/class_150';
import { class_49 } from '../../unidentified/class_49';
import { class_92 } from '../../unidentified/class_92';
import { class_43 } from '../../unidentified/class_43';
import { ClientScriptState } from './ClientScriptState';
import { AccountCreation } from './ops/AccountCreation';
import { Audio } from './ops/Audio';
import { BugReporting } from './ops/BugReporting';
import { Camera__ } from './ops/Camera';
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
import { FriendChat } from './ops/FriendChat';
import { Friends } from './ops/Friends';
import { Ignores } from './ops/Ignores';
import { InterfaceComponents } from './ops/InterfaceComponents';
import { InterfaceCore } from './ops/InterfaceCore';
import { InterfaceHooks } from './ops/InterfaceHooks';
import { InterfaceMisc } from './ops/InterfaceMisc';
import { Inventories_ } from './ops/Inventories';
import { Login } from './ops/Login';
import { Maths } from './ops/Maths';
import { MiniMenuOps } from './ops/MiniMenuOps';
import { MiscOps } from './ops/MiscOps';
import { PlayerGroups } from './ops/PlayerGroups';
import { Scene } from './ops/Scene';
import { Strings } from './ops/Strings';
import { Video } from './ops/Video';
import { WebPageOps } from './ops/WebPageOps';
import { WorldMapOps } from './ops/WorldMapOps';
import { WorldSwitcher_ } from './ops/WorldSwitcher';

// 822 obf: bootstrap.bay.t
let method_5273: (arg0: unknown) => void;
// 822 obf: bootstrap.bay.s
let method_5274: (arg0: { method_2844: () => { method_2680: () => unknown }; method_2412: () => number }[]) => void;
// 822 obf: bootstrap.bay.q
let method_5275: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
// 822 obf: bootstrap.bay.b
let method_5276: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
// 822 obf: bootstrap.bay.n
let method_5277: (arg0: HookRequest, arg1: number) => void;
// 822 obf: bootstrap.bay.d
let method_5278: (arg0: {
    // 822 obf: bootstrap._wu
    method_3655: () => number;

    // 822 obf: bootstrap._ww
    method_3656: () => number;

    // 822 obf: bootstrap._xe
    method_3657: () => number;
}) => ClientScriptState;
// 822 obf: bootstrap.bay.J
let method_5279: (
    arg0: {
        // 822 obf: bootstrap._wo
        method_3652: () => unknown;

        // 822 obf: bootstrap._wq
        method_3653: () => unknown;

        // 822 obf: bootstrap._ws
        method_3654: () => unknown;

        // 822 obf: bootstrap._wl
        method_3651: () => unknown;

        // 822 obf: bootstrap._wn
        method_2297: () => unknown;
    },
    arg1: number,
    arg2: ClientScriptState
) => void;
// 822 obf: bootstrap.bay.C
let method_5280: (arg0: ClientScriptState, arg1: number) => void;

// Candidate method: _sk = runTriggerPathingEntity

// 822 obf: bootstrap.bay.E
const field_6727 = false;
// 822 obf: bootstrap.bay.K
let field_6728: {
    // 822 obf: bootstrap._coy
    interfaceManager: {
        method_1806: () => { method_1814: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_3145: unknown } };
        method_1807: unknown;
    };
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
    // 822 obf: bootstrap._ir
    field_1488: unknown;
    // 822 obf: bootstrap._cme
    field_3505: unknown;
    // 822 obf: bootstrap._clf
    field_3415: unknown;
    // 822 obf: bootstrap._cmp
    field_1819: unknown;
    // 822 obf: bootstrap._cml
    field_3504: unknown;
    // 822 obf: bootstrap._cmr
    field_3407: unknown;
    // 822 obf: bootstrap._ckz
    field_2579: unknown;
    // 822 obf: bootstrap._cik
    field_2578: unknown;
    // 822 obf: bootstrap._clk
    field_3486: {
        service: () => void;
        method_3662: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        getByID: (arg0: unknown) => unknown;
    };

    // 822 obf: bootstrap._qa
    method_2415: () => unknown;
    // 822 obf: bootstrap._cmh
    field_3507: typeof PlayerGroupManager;
    // 822 obf: bootstrap._cor
    field_2580: {
        method_2275: () => unknown;
        method_2276: (arg0: unknown, arg1: unknown) => void;
        method_2278: (arg0: unknown, arg1: number) => void;
        method_2279: (arg0: unknown) => void;
        method_2277: (arg0: unknown) => void;
    };

    // 822 obf: bootstrap._cpp
    method_3950: (arg0: { field_970: unknown }, arg1: string) => void;
};
// 822 obf: bootstrap.bay.c
let field_6729: ReturnType<typeof field_6728.interfaceManager.method_1806>;
// 822 obf: bootstrap.bay.D
const field_6730 = 2e5;
// 822 obf: bootstrap.bay.r
const field_6731 = field_6730 * 10;
// 822 obf: bootstrap.bay.a
let field_6732 = 0;

// 822 obf: bootstrap.bay.I
let field_6733: {
    // 822 obf: bootstrap._qol
    opcode: unknown;

    // 822 obf: bootstrap._bcg
    execute: (arg0: ClientScriptState) => unknown;
};
// 822 obf: bootstrap.bay.H
const field_6734 = new Array<ClientScriptState>(100);
// 822 obf: bootstrap.bay.m
let field_6735 = 0;
// 822 obf: bootstrap.bay.Q
let field_6736 = new Array<{ field_4093: ClientScriptState; hook: HookRequest; field_4094: number }>(100);
// 822 obf: bootstrap.bay.O
let field_6737 = new Array<{ field_4093: ClientScriptState; field_4094: number; hook: HookRequest }>(100);
// 822 obf: bootstrap.bay.M
let field_6738 = 0;

// 822 obf: bootstrap.bay.y
let field_6740 = new Array<unknown>(100);
// 822 obf: bootstrap.bay.N
let field_6741 = new Array<unknown>(100);
// 822 obf: bootstrap.bay.u
let field_6742 = 0;
// 822 obf: bootstrap.bay.i
let field_6743 = new Array<{ hook: HookRequest; field_4094: number }>(100);
// 822 obf: bootstrap.bay.S
let field_6744 = new Array<{ hook: HookRequest; field_4094: number }>(100);
// 822 obf: bootstrap.bay.R
let field_6745 = 0;
// 822 obf: bootstrap.bay.j
let field_6746 = new Array<{ field_4095: unknown; field_4096: unknown; field_4097: unknown }>(100);
// 822 obf: bootstrap.bay.x
const field_6747 = new Array<{ field_4095: unknown; field_4096: unknown; field_4097: unknown }>(100);
// 822 obf: bootstrap.bay.v
let field_6748 = 0;
// 822 obf: bootstrap.bay.L
let field_6749 = new Array<{ field_4095: unknown; field_4096: unknown; field_4097: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 822 obf: bootstrap.bay.e
const field_6750 = new Array<{ field_4095: unknown; field_4096: unknown; field_4097: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 822 obf: bootstrap.bay.g
let field_6751 = 0;

// 822 obf: bootstrap.bay.A
const method_5281 = (arg0: unknown, arg1: number): boolean => {
    for (let var1 = 0; var1 < field_6738; var1++) {
        const var2 = field_6736[var1].field_4093;
        if ((var2.field_3734! as { method_3651: () => unknown }).method_3651() === arg0 && (var2 as typeof var2 & { field_4098: unknown }).field_4098 === arg1) {
            return true;
        }
        if (var2.field_3855 !== undefined) {
            if ((var2.field_3855 as { method_3068: () => { scriptID: unknown } }).method_3068().scriptID === arg0 && (var2.field_3855 as { method_2412: () => unknown }).method_2412() === arg1) {
                return true;
            }
        }
    }
    for (let var3 = 0; var3 < field_6745; var3++) {
        if ((field_6743[var3].hook.method_3068() as { scriptID: unknown }).scriptID === arg0 && field_6743[var3].hook.method_2412() === arg1) {
            return true;
        }
    }
    return false;
};

// 822 obf: bootstrap.bay.t
method_5273 = (arg0: unknown): void => {
    const var1 = field_6729.method_1814(arg0, false, field_6728.interfaceManager.method_1807);
    if (var1 !== null) {
        method_5274((var1.method_3145 as () => { method_2844: () => { method_2680: () => unknown }; method_2412: () => number }[])());
    } else {
        field_6740[field_6742++] = arg0;
    }
};

// 822 obf: bootstrap.bay.s
method_5274 = (arg0: { method_2844: () => { method_2680: () => unknown }; method_2412: () => number }[]): void => {
    for (let var1 = 0; var1 < arg0.length; var1++) {
        const var2 = arg0[var1];
        const var3 = var2.method_2844();
        if (var3 !== undefined) {
            const var4 = var3.method_2680();
            if (var4 !== null) {
                const var5 = new HookRequest(var4, var2.method_2412(), var2);
                method_5277(var5, field_6731);
            }
        }
    }
};

// 822 obf: bootstrap.bay.q
method_5275 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => {
    const var1 = field_6728.field_3486.method_3662(arg0, arg1, arg2);
    if (var1 === undefined) {
        return;
    }
    if (var1 === null) {
        field_6749[field_6751++] = {
            field_4095: arg0,
            field_4096: arg1,
            field_4097: arg2,
            mouseX: arg3,
            mouseY: arg4
        };
        return;
    }
    const var2 = method_5278(
        var1 as {
            // 822 obf: bootstrap._wu
            method_3655: () => number;

            // 822 obf: bootstrap._ww
            method_3656: () => number;

            // 822 obf: bootstrap._xe
            method_3657: () => number;
        }
    );
    if (arg0 === ClientTriggerType.field_3335 || arg0 === ClientTriggerType.field_3337 || arg0 === ClientTriggerType.field_3336) {
        var2.field_3735[0] = arg1;
        var2.field_3735[1] = arg3;
        var2.field_3735[2] = arg4;
    } else if (arg0 === ClientTriggerType.field_3330 || arg0 === ClientTriggerType.field_3331 || arg0 === ClientTriggerType.field_3332 || arg0 === ClientTriggerType.field_3333 || arg0 === ClientTriggerType.field_3334) {
        var2.field_3735[0] = arg1;
    }

    method_5279(
        var1 as {
            // 822 obf: bootstrap._wo
            method_3652: () => unknown;

            // 822 obf: bootstrap._wq
            method_3653: () => unknown;

            // 822 obf: bootstrap._ws
            method_3654: () => unknown;

            // 822 obf: bootstrap._wl
            method_3651: () => unknown;

            // 822 obf: bootstrap._wn
            method_2297: () => unknown;
        },
        field_6730,
        var2
    );
};

// 822 obf: bootstrap.bay.G
// 822 obf: bootstrap.bay
export class ScriptRunner {
    private constructor() {}

    // 822 obf: bootstrap.bay._rv
    static method_3896(): number {
        return field_6732;
    }

    // 822 obf: bootstrap.bay._rx
    static method_3312(): number {
        return field_6738;
    }

    // 822 obf: bootstrap.bay._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._coy
        interfaceManager: {
            method_1806: () => { method_1814: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_3145: unknown } };
            method_1807: unknown;
        };
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
        // 822 obf: bootstrap._cme
        field_3505: typeof ClanManager;
        // 822 obf: bootstrap._clf
        field_3415: typeof WorldSwitcher;
        // 822 obf: bootstrap._cmp
        field_1819: typeof RelationshipManager;
        // 822 obf: bootstrap._cml
        field_3504: typeof FriendChatManager;
        // 822 obf: bootstrap._cmr
        field_3407: typeof class_11;
        // 822 obf: bootstrap._ckz
        field_2579: typeof FontProvider;
        // 822 obf: bootstrap._cik
        field_2578: typeof LoginManager;
        // 822 obf: bootstrap._clk
        field_3486: {
            service: () => void;
            method_3662: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            getByID: (arg0: unknown) => unknown;
        };

        // 822 obf: bootstrap._qa
        method_2415: () => unknown;
        // 822 obf: bootstrap._cmh
        field_3507: typeof PlayerGroupManager;
        // 822 obf: bootstrap._cor
        field_2580: {
            method_2275: () => unknown;
            method_2276: (arg0: unknown, arg1: unknown) => void;
            method_2278: (arg0: unknown, arg1: number) => void;
            method_2279: (arg0: unknown) => void;
            method_2277: (arg0: unknown) => void;
        };

        // 822 obf: bootstrap._cpp
        method_3950: (arg0: { field_970: unknown }, arg1: string) => void;
    }): void {
        field_6728 = arg0;
        {
            field_6729 = field_6728.interfaceManager.method_1806();
            (AccountCreation.method_1 as ((arg0: typeof field_6728) => void) & typeof AccountCreation.method_1)(field_6728);
            (Audio.method_1 as ((arg0: typeof field_6728, arg1: typeof GameStateManager) => void) & typeof Audio.method_1)(
                field_6728,
                field_6728.field_1612
            );
            (BugReporting.method_1 as ((arg0: typeof field_6728) => void) & typeof BugReporting.method_1)(field_6728);
            (Camera__.method_1 as ((arg0: typeof field_6728, arg1: typeof GameStateManager) => void) & typeof Camera__.method_1)(
                field_6728,
                field_6728.field_1612
            );
            (DetailOptions.method_1 as ((arg0: typeof field_6728) => void) & typeof DetailOptions.method_1)(field_6728);
            (Entities.method_1 as ((arg0: typeof field_6728) => void) & typeof Entities.method_1)(field_6728);
            (
                InterfaceComponents.method_1 as ((arg0: typeof field_6728, arg1: typeof field_6729) => void) &
                    typeof InterfaceComponents.method_1
            )(field_6728, field_6729);
            (
                InterfaceCore.method_1 as ((
                    arg0: unknown,
                    arg1: typeof field_6729,
                    arg2: {
                        method_1806: () => { method_1814: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_3145: unknown } };
                        method_1807: unknown;
                    }
                ) => void) &
                    typeof InterfaceCore.method_1
            )(field_6728.field_1488, field_6729, field_6728.interfaceManager);
            InterfaceHooks.method_1(field_6728.field_1488, field_6729, field_6728.interfaceManager);
            (
                InterfaceMisc.method_1 as ((
                    arg0: typeof field_6728,
                    arg1: typeof field_6729,
                    arg2: {
                        method_1806: () => { method_1814: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_3145: unknown } };
                        method_1807: unknown;
                    },
                    arg3: unknown
                ) => void) &
                    typeof InterfaceMisc.method_1
            )(field_6728, field_6729, field_6728.interfaceManager, field_6728.field_3505);
            (MiniMenuOps.method_1 as ((arg0: typeof field_6728) => void) & typeof MiniMenuOps.method_1)(field_6728);
            (Scene.method_1 as ((arg0: typeof field_6728) => void) & typeof Scene.method_1)(field_6728);
            (Video.method_1 as ((arg0: typeof field_6728) => void) & typeof Video.method_1)(field_6728);
            (WorldMapOps.method_1 as ((arg0: typeof field_6728) => void) & typeof WorldMapOps.method_1)(field_6728);
        }
        const var1 = Maths;
        (Chat_.method_1 as ((arg0: typeof field_6728) => void) & typeof Chat_.method_1)(field_6728);
        (Clans.method_1 as ((arg0: typeof field_6728, arg1: unknown) => void) & typeof Clans.method_1)(field_6728, field_6728.field_3505);
        (
            ClientStateOps.method_1 as ((arg0: typeof field_6728, arg1: typeof GameStateManager, arg2: unknown) => void) &
                typeof ClientStateOps.method_1
        )(field_6728, field_6728.field_1612, field_6728.field_3415);
        (Core.method_1 as ((arg0: typeof field_6728) => void) & typeof Core.method_1)(field_6728);
        (class_130.method_1 as ((arg0: unknown) => void) & typeof class_130.method_1)(
            field_6728.field_1488 as {
                method_1505: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_2507: () => unknown; method_2510: (arg0: unknown) => unknown }
                    | {
                          method_2505: () => unknown;
                          method_2507: () => unknown;
                          method_2510: (arg0: unknown) => unknown;
                          method_2509: (arg0: unknown) => unknown;
                      }
                    | { method_2507: () => unknown; method_2511: (arg0: unknown) => unknown }
                    | { method_2508: () => unknown }
                    | { method_2507: () => unknown; method_2512: (arg0: unknown) => unknown }
                    | { method_2505: () => unknown; method_2507: () => unknown; method_2512: (arg0: unknown) => unknown };
            }
        );
        (ConfigMapElement.method_1 as ((arg0: typeof field_6728) => void) & typeof ConfigMapElement.method_1)(field_6728);
        (ConfigMisc.method_1 as ((arg0: unknown) => void) & typeof ConfigMisc.method_1)(
            field_6728.field_1488 as {
                method_1505: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_2461: () => unknown; method_2462: () => unknown; method_2463: () => unknown }
                    | { method_2453: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_3718: () => unknown }
                    | { method_3946: () => unknown; method_3947: () => unknown; method_3948: () => unknown };
            }
        );
        (
            ConfigObjects.method_1 as ((arg0: typeof field_6728, arg1: unknown, arg2: typeof GameStateManager) => void) &
                typeof ConfigObjects.method_1
        )(
            field_6728,
            field_6728.field_1488 as {
                method_1505: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | {
                          getName: () => unknown;
                          method_3854: () => unknown;
                          method_3198: () => unknown;
                          method_3187: () => unknown;
                          method_3188: () => unknown;
                          getID: () => unknown;
                          method_3189: () => unknown;
                          method_3190: () => unknown;
                          method_3882: () => unknown;
                          method_3883: () => unknown;
                          method_3884: () => unknown;
                          method_3885: () => unknown;
                          isMembers: () => unknown;
                          method_3886: () => unknown;
                          method_3705: () => unknown;
                          method_3706: () => unknown;
                          method_2460: () => unknown;
                      }
                    | { method_3707: () => unknown }
                    | { method_3887: () => unknown }
                    | { method_2453: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_2461: () => unknown; method_2462: () => unknown; method_2463: () => unknown }
                    | { method_3888: (arg0: unknown) => unknown };
                method_3889: () => unknown;
            },
            field_6728.field_1612
        );
        (ConfigQuests.method_1 as ((arg0: typeof field_6728, arg1: unknown) => void) & typeof ConfigQuests.method_1)(
            field_6728,
            field_6728.field_1488
        );
        (DateAndTime.method_1 as ((arg0: typeof field_6728) => void) & typeof DateAndTime.method_1)(field_6728);
        (Debug.method_1 as ((arg0: typeof field_6728) => void) & typeof Debug.method_1)(field_6728);
        (class_87.method_1 as ((arg0: typeof field_6728) => void) & typeof class_87.method_1)(field_6728);
        (Friends.method_1 as ((arg0: typeof field_6728, arg1: unknown) => void) & typeof Friends.method_1)(
            field_6728,
            field_6728.field_1819
        );
        (FriendChat.method_1 as ((arg0: typeof field_6728, arg1: unknown) => void) & typeof FriendChat.method_1)(
            field_6728,
            field_6728.field_3504
        );
        (Ignores.method_1 as ((arg0: typeof field_6728, arg1: unknown) => void) & typeof Ignores.method_1)(
            field_6728,
            field_6728.field_1819
        );
        (Inventories_.method_1 as ((arg0: typeof field_6728) => void) & typeof Inventories_.method_1)(field_6728);
        class_49.method_1(field_6728);
        (Login.method_1 as ((arg0: typeof field_6728) => void) & typeof Login.method_1)(field_6728);
        (MiscOps.method_1 as ((arg0: typeof field_6728) => void) & typeof MiscOps.method_1)(field_6728);
        (PlayerGroups.method_1 as ((arg0: typeof field_6728) => void) & typeof PlayerGroups.method_1)(field_6728);
        (class_150.method_1 as ((arg0: typeof field_6728) => void) & typeof class_150.method_1)(field_6728);
        (class_43.method_1 as ((arg0: typeof field_6728) => void) & typeof class_43.method_1)(field_6728);
        (class_92.method_1 as ((arg0: typeof field_6728, arg1: unknown) => void) & typeof class_92.method_1)(
            field_6728,
            field_6728.field_3407
        );
        (Strings.method_1 as ((arg0: typeof field_6728, arg1: unknown) => void) & typeof Strings.method_1)(
            field_6728,
            field_6728.field_2579
        );
        (WebPageOps.method_1 as ((arg0: typeof field_6728) => void) & typeof WebPageOps.method_1)(field_6728);
        (WorldSwitcher_.method_1 as ((arg0: typeof field_6728, arg1: unknown, arg2: unknown) => void) & typeof WorldSwitcher_.method_1)(
            field_6728,
            field_6728.field_3415,
            field_6728.field_2578
        );
    }

    // 822 obf: bootstrap.bay._rt
    static method_196(): void {
        field_6728.field_3486.service();
        let var1 = field_6736;
        field_6736 = field_6737;
        field_6737 = var1;
        let var2 = field_6738;
        field_6738 = 0;
        for (let var3 = 0; var3 < var2; var3++) {
            method_5280(field_6737[var3].field_4093, field_6737[var3].field_4094);
        }
        var1 = field_6740 as { field_4093: ClientScriptState; hook: HookRequest; field_4094: number }[];
        field_6740 = field_6741;
        field_6741 = var1;
        var2 = field_6742;
        field_6742 = 0;
        for (let var4 = 0; var4 < var2; var4++) {
            method_5273(field_6741[var4]);
        }
        var1 = field_6743 as { field_4093: ClientScriptState; hook: HookRequest; field_4094: number }[];
        field_6743 = field_6744;
        field_6744 = var1;
        var2 = field_6745;
        field_6745 = 0;
        for (let var5 = 0; var5 < var2; var5++) {
            method_5277(field_6744[var5].hook, field_6744[var5].field_4094);
        }
        (var1 as
            | { field_4093: ClientScriptState; hook: HookRequest; field_4094: number }[]
            | { field_4095: unknown; field_4096: unknown; field_4097: unknown }[]) = field_6746;
        field_6746 = field_6747;
        var2 = field_6748;
        field_6748 = 0;
        for (let var6 = 0; var6 < var2; var6++) {
            method_5276(field_6747[var6].field_4095, field_6747[var6].field_4096, field_6747[var6].field_4097);
        }
        (var1 as
            | { field_4093: ClientScriptState; hook: HookRequest; field_4094: number }[]
            | { field_4095: unknown; field_4096: unknown; field_4097: unknown; mouseX: unknown; mouseY: unknown }[]) = field_6749;
        field_6749 = field_6750;
        var2 = field_6751;
        field_6751 = 0;
        for (let var7 = 0; var7 < var2; var7++) {
            method_5275(
                field_6749[var7].field_4095,
                field_6749[var7].field_4096,
                field_6749[var7].field_4097,
                field_6749[var7].mouseX,
                field_6749[var7].mouseY
            );
        }
    }

    // 822 obf: bootstrap.bay._ry
    static readonly method_3951: (arg0: unknown, arg1: number) => boolean = method_5281;

    // 822 obf: bootstrap.bay._rz
    static method_3313(arg0: {
        // 822 obf: bootstrap._kcz
        method_3068: () => { scriptID: unknown };

        // 822 obf: bootstrap._ggo
        method_2412: () => number;

        // 822 obf: bootstrap._kdd
        method_3072: () => number;

        // 822 obf: bootstrap._kdf
        method_3073: () => number;

        // 822 obf: bootstrap._kdc
        method_3071: () => unknown;

        // 822 obf: bootstrap._kdh
        method_3074: () => number;

        // 822 obf: bootstrap._kdi
        method_3075: () => unknown;

        // 822 obf: bootstrap._kdk
        method_3076: () => unknown;

        // 822 obf: bootstrap._kdm
        method_3077: () => unknown;

        // 822 obf: bootstrap._kdo
        method_3078: () => unknown;

        // 822 obf: bootstrap._kdq
        method_3079: () => unknown;
    }): void {
        if (method_5281(arg0.method_3068().scriptID, arg0.method_2412())) {
            return;
        }
        (method_5277 as ((arg0_2: typeof arg0, arg1: number) => void) & typeof method_5277)(arg0, field_6730);
    }

    // 822 obf: bootstrap.bay._sb
    static readonly method_1813: (arg0: unknown) => void = method_5273;

    // 822 obf: bootstrap.bay._sc
    static readonly method_3952: (arg0: { method_2844: () => { method_2680: () => unknown }; method_2412: () => number }[]) => void =
        method_5274;

    // 822 obf: bootstrap.bay._sj
    static readonly method_2999: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void = method_5275;

    // 822 obf: bootstrap.bay.o
    // 822 obf: bootstrap.bay._sk
    static method_3040(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._fwc
            method_129: () => number;

            // 822 obf: bootstrap._vzh
            method_1746: () => unknown;
        },
        arg4: unknown
    ): undefined {
        const var1 = field_6728.field_3486.method_3662(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6738 > 0) {
            return;
        }
        const var2 = method_5278(
            var1 as {
                // 822 obf: bootstrap._wu
                method_3655: () => number;

                // 822 obf: bootstrap._ww
                method_3656: () => number;

                // 822 obf: bootstrap._xe
                method_3657: () => number;
            }
        ) as ClientScriptState & {
            field_4098: unknown;
        };
        var2.field_4098 = arg4;
        (var2.field_3723 as
            | {
                  // 822 obf: bootstrap._fwc
                  method_129: () => number;

                  // 822 obf: bootstrap._vzh
                  method_1746: () => unknown;
              }
            | undefined) = arg3;
        if (arg0 === ClientTriggerType.field_3343) {
            var2.field_3735[0] = arg4;
        }
        method_5279(
            var1 as {
                // 822 obf: bootstrap._wo
                method_3652: () => unknown;

                // 822 obf: bootstrap._wq
                method_3653: () => unknown;

                // 822 obf: bootstrap._ws
                method_3654: () => unknown;

                // 822 obf: bootstrap._wl
                method_3651: () => unknown;

                // 822 obf: bootstrap._wn
                method_2297: () => unknown;
            },
            field_6730,
            var2
        );
    }

    // 822 obf: bootstrap.bay.k
    // 822 obf: bootstrap.bay._so
    static method_3095(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._bfm
            getID: () => unknown;
        }
    ): undefined {
        const var1 = field_6728.field_3486.method_3662(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6738 > 0) {
            return;
        }
        const var2 = method_5278(
            var1 as {
                // 822 obf: bootstrap._wu
                method_3655: () => number;

                // 822 obf: bootstrap._ww
                method_3656: () => number;

                // 822 obf: bootstrap._xe
                method_3657: () => number;
            }
        ) as ClientScriptState & {
            field_4098: unknown;
        };
        var2.field_4098 = arg3.getID();
        (var2.field_3852 as {
            // 822 obf: bootstrap._bfm
            getID: () => unknown;
        } | null) = arg3;
        method_5279(
            var1 as {
                // 822 obf: bootstrap._wo
                method_3652: () => unknown;

                // 822 obf: bootstrap._wq
                method_3653: () => unknown;

                // 822 obf: bootstrap._ws
                method_3654: () => unknown;

                // 822 obf: bootstrap._wl
                method_3651: () => unknown;

                // 822 obf: bootstrap._wn
                method_2297: () => unknown;
            },
            field_6730,
            var2
        );
    }

    // 822 obf: bootstrap.bay.h
    // 822 obf: bootstrap.bay._sy
    static method_3386(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._hxc
            method_3697: (arg0: number) => { field_3757: unknown };
        }
    ): undefined {
        const var1 = field_6728.field_3486.method_3662(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6738 > 0) {
            return;
        }
        const var2 = method_5278(
            var1 as {
                // 822 obf: bootstrap._wu
                method_3655: () => number;

                // 822 obf: bootstrap._ww
                method_3656: () => number;

                // 822 obf: bootstrap._xe
                method_3657: () => number;
            }
        ) as ClientScriptState & {
            field_4098: unknown;
        };
        var2.field_4098 = arg3.method_3697(0).field_3757;
        (var2.field_3854 as {
            // 822 obf: bootstrap._hxc
            method_3697: (arg0: number) => { field_3757: unknown };
        } | null) = arg3;
        method_5279(
            var1 as {
                // 822 obf: bootstrap._wo
                method_3652: () => unknown;

                // 822 obf: bootstrap._wq
                method_3653: () => unknown;

                // 822 obf: bootstrap._ws
                method_3654: () => unknown;

                // 822 obf: bootstrap._wl
                method_3651: () => unknown;

                // 822 obf: bootstrap._wn
                method_2297: () => unknown;
            },
            field_6730,
            var2
        );
    }

    // 822 obf: bootstrap.bay._td
    static method_3379(arg0: unknown, arg1: unknown, arg2: unknown): undefined {
        const var1 = field_6728.field_3486.method_3662(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null) {
            field_6746[field_6748++] = {
                field_4095: arg0,
                field_4096: arg1,
                field_4097: arg2
            };
            return;
        }
        const var2 = method_5278(
            var1 as {
                // 822 obf: bootstrap._wu
                method_3655: () => number;

                // 822 obf: bootstrap._ww
                method_3656: () => number;

                // 822 obf: bootstrap._xe
                method_3657: () => number;
            }
        ) as ClientScriptState & {
            field_4098: number;
        };
        var2.field_4098 = -1;
        method_5279(
            var1 as {
                // 822 obf: bootstrap._wo
                method_3652: () => unknown;

                // 822 obf: bootstrap._wq
                method_3653: () => unknown;

                // 822 obf: bootstrap._ws
                method_3654: () => unknown;

                // 822 obf: bootstrap._wl
                method_3651: () => unknown;

                // 822 obf: bootstrap._wn
                method_2297: () => unknown;
            },
            field_6730,
            var2
        );
    }
}

// 822 obf: bootstrap.bay.b
method_5276 = ScriptRunner.method_3379;

// 822 obf: bootstrap.bay.n
method_5277 = (arg0: HookRequest, arg1: number) => {
    const var1 = arg0.method_3068();
    const var2 = field_6728.field_3486.getByID((var1 as { scriptID: unknown }).scriptID);
    if (var2 === undefined) {
        return;
    }
    if (var2 === null || field_6738 > 0) {
        field_6743[field_6745++] = {
            hook: arg0,
            field_4094: arg1
        };
        return;
    }
    const var3 = method_5278(
        var2 as {
            // 822 obf: bootstrap._wu
            method_3655: () => number;

            // 822 obf: bootstrap._ww
            method_3656: () => number;

            // 822 obf: bootstrap._xe
            method_3657: () => number;
        }
    ) as ClientScriptState & {
        field_4098: number;
    };
    var3.field_4098 = arg0.method_2412();
    let var4 = 0;
    let var5 = 0;
    let var6 = 0;
    for (let var7 = 0; var7 < (var1 as { field_3181: { length: number } }).field_3181.length; var7++) {
        if ((var1 as { field_3181: { isInteger: unknown }[] }).field_3181[var7].isInteger) {
            let var8 = (var1 as { field_3181: { value: number }[] }).field_3181[var7].value;
            if (var8 === -0x7fffffff) {
                var8 = arg0.method_3072();
            }
            if (var8 === -0x7ffffffe) {
                var8 = arg0.method_3073();
            }
            if (var8 === -0x7ffffffd) {
                const var9 = arg0.method_3071() as {
                    // 822 obf: bootstrap._hjj
                    method_1738: () => number;

                    // 822 obf: bootstrap._hjl
                    getStaticID: () => number;
                };
                if (var9 === null) {
                    var8 = -1;
                } else {
                    var8 = var9.method_1738();
                }
            }
            if (var8 === -0x7ffffffc) {
                var8 = arg0.method_3074();
            }
            if (var8 === -0x7ffffffb) {
                const var10 = arg0.method_3071() as {
                    // 822 obf: bootstrap._hjj
                    method_1738: () => number;

                    // 822 obf: bootstrap._hjl
                    getStaticID: () => number;
                };
                if (var10 === null) {
                    var8 = -1;
                } else {
                    var8 = var10.getStaticID();
                }
            }
            if (var8 === -0x7ffffffa) {
                const var11 = arg0.method_3075() as {
                    // 822 obf: bootstrap._hjj
                    method_1738: () => number;

                    // 822 obf: bootstrap._hjl
                    getStaticID: () => number;
                };
                if (var11 === null) {
                    var8 = -1;
                } else {
                    var8 = var11.method_1738();
                }
            }
            if (var8 === -0x7ffffff9) {
                const var12 = arg0.method_3075() as {
                    // 822 obf: bootstrap._hjj
                    method_1738: () => number;

                    // 822 obf: bootstrap._hjl
                    getStaticID: () => number;
                };
                if (var12 === null) {
                    var8 = -1;
                } else {
                    var8 = var12.getStaticID();
                }
            }
            if (var8 === -0x7ffffff8) {
                var8 = arg0.method_3076() as number;
            }
            if (var8 === -0x7ffffff7) {
                var8 = arg0.method_3077() as number;
            }
            var3.field_3735[var4++] = var8;
        } else if ((var1 as { field_3181: { isObject: unknown }[] }).field_3181[var7].isObject) {
            let var13 = (var1 as { field_3181: { value: number }[] }).field_3181[var7].value;
            if ((var13 as number | string) === 'event_opbase') {
                var13 = arg0.method_3078() as number;
            }
            var3.field_3736[var5++] = var13;
        } else if ((var1 as { field_3181: { field_4092: unknown }[] }).field_3181[var7].field_4092) {
            const var14 = (var1 as { field_3181: { value: number }[] }).field_3181[var7].value;
            var3.field_3737[var6++] = var14;
        }
    }
    (var3.field_3855 as HookRequest | undefined) = arg0;
    var3.field_3405 = arg0.method_3079() as number;
    method_5279(
        var2 as {
            // 822 obf: bootstrap._wo
            method_3652: () => unknown;

            // 822 obf: bootstrap._wq
            method_3653: () => unknown;

            // 822 obf: bootstrap._ws
            method_3654: () => unknown;

            // 822 obf: bootstrap._wl
            method_3651: () => unknown;

            // 822 obf: bootstrap._wn
            method_2297: () => unknown;
        },
        arg1,
        var3
    );
};

// 822 obf: bootstrap.bay.d
method_5278 = (arg0) => {
    let var1: ClientScriptState & { method_639: () => void };

    if (field_6735 > 0) {
        const var2 = field_6734[--field_6735];
        delete field_6734[field_6735];
        var2.field_3735.length = arg0.method_3655();
        var2.field_3736.length = arg0.method_3656();
        var2.field_3737.length = arg0.method_3657();
        return var2;
    } else {
        var1 = ClientScriptState(field_6728.interfaceManager, arg0) as ClientScriptState & {
            method_639: () => void;
        };
        var1.method_639 = (): void => {
            field_6734[field_6735++] = var1;
            var1.field_3735.length = 0;
            var1.field_3736.length = 0;
            var1.field_3737.length = 0;
        };
        return var1;
    }
};

// 822 obf: bootstrap.bay.J
method_5279 = (arg0, arg1: number, arg2: ClientScriptState): void => {
    arg2.field_2680 = 0;
    arg2.field_2682 = 0;
    arg2.commandPointer = -1;
    (arg2.field_3734 as {
        // 822 obf: bootstrap._wo
        method_3652: () => unknown;

        // 822 obf: bootstrap._wq
        method_3653: () => unknown;

        // 822 obf: bootstrap._ws
        method_3654: () => unknown;

        // 822 obf: bootstrap._wl
        method_3651: () => unknown;

        // 822 obf: bootstrap._wn
        method_2297: () => unknown;
    } | null) = arg0;
    arg2.field_3724 = arg0.method_3652();
    arg2.intOperands = arg0.method_3653();
    arg2.objectOperands = arg0.method_3654();
    arg2.gosubFrameCursor = 0;
    arg2.primaryVarDomains.length = 0;
    arg2.primaryVarDomains[VarDomainType.field_1548.serialID] = field_6728.method_2415();
    arg2.primaryVarDomains[VarDomainType.field_1553.serialID] = field_6728.field_1612.method_3031();
    arg2.primaryVarDomains[VarDomainType.field_1554.serialID] = field_6728.field_1612.method_2212();
    arg2.primaryVarDomains[VarDomainType.field_1556.serialID] = field_6728.field_3507.method_3949();
    if (arg2.activeClanSettings !== undefined) {
        arg2.primaryVarDomains[VarDomainType.field_1555.serialID] = arg2.activeClanSettings;
    }
    if (arg2.field_3723 !== undefined) {
        if ((arg2.field_3723 as { method_129: () => number }).method_129() === EntityType.field_1540) {
            arg2.primaryVarDomains[VarDomainType.field_1540.serialID] = (arg2.field_3723 as { method_1746: () => unknown }).method_1746();
        } else if ((arg2.field_3723 as { method_129: () => number }).method_129() === EntityType.field_1548) {
            arg2.secondaryVarDomains[VarDomainType.field_1548.serialID] = (arg2.field_3723 as { method_1746: () => unknown }).method_1746();
        }
    }
    {
        if (field_6728.field_2580.method_2275()) {
            field_6728.field_2580.method_2276(
                (arg2.field_3734! as { method_3651: () => unknown }).method_3651(),
                (arg2.field_3734! as { method_2297: () => unknown }).method_2297()
            );
        }
    }
    method_5280(arg2, arg1);
};

// 822 obf: bootstrap.bay.C
method_5280 = (arg0: ClientScriptState, arg1: number): void => {
    let var1 = true;
    try {
        if (!method_5285(arg0, arg1)) {
            var1 = false;
        }
    } catch ($ex) {
        {
            let var2 = '' + (arg0.field_3734! as { method_3651: () => string }).method_3651() + ' ';
            for (let var3 = arg0.gosubFrameCursor - 1; var3 >= 0; var3--) {
                var2 += ' ' + (arg0.gosubFrames[var3] as { field_3734: { method_3651: () => string } }).field_3734.method_3651();
            }
            var2 += ' ' + field_6733.opcode;
            const var4 = ($ex as { field_970: unknown }).field_970 === undefined ? $ex : ($ex as { field_970: string }).field_970;
            if (var4 !== undefined) {
                var2 += ': ' + var4 + '\n';
            }
            field_6728.method_3950($ex as { field_970: unknown }, var2);
        }
    } finally {
        if (var1) {
            (arg0 as typeof arg0 & { method_639: () => void }).method_639();
        }
    }
};

// 822 obf: bootstrap.bay.F
const method_5285 = (arg0: ClientScriptState, arg1: number): boolean => {
    let var1: number | undefined = undefined;

    let var2 = false;
    {
        var2 = field_6728.field_2580.method_2275() as boolean;
    }
    if (var2) {
        var1 = Date.now();
    }
    field_6732 = 0;
    while (true) {
        field_6732++;
        if (field_6732 > arg1) {
            throw new Error('749 ');
        }
        field_6733 = (
            arg0.field_3724 as Array<{
                // 822 obf: bootstrap._qol
                opcode: unknown;

                // 822 obf: bootstrap._bcg
                execute: (arg0: ClientScriptState) => unknown;
            }>
        )[++arg0.commandPointer];
        if ((arg0.intOperands as number[])[arg0.commandPointer] === 1) {
            arg0.dotCommand = true;
        } else {
            arg0.dotCommand = false;
        }
        if (field_6733 === ClientScriptOpCode._return && arg0.gosubFrameCursor === 0) {
            if (var2) {
                field_6728.field_2580.method_2278((arg0.field_3734! as { method_3651: () => unknown }).method_3651(), Date.now() - var1!);
            }
            return true;
        }
        if (field_6733.execute === undefined) {
            return true;
        } else {
            if (var2) {
                field_6728.field_2580.method_2279(field_6733.opcode);
            }
            if (field_6733.execute(arg0)) {
                arg0.commandPointer--;
                (field_6736[field_6738++] as
                    | { field_4093: ClientScriptState; hook: HookRequest; field_4094: number }
                    | { field_4093: ClientScriptState; field_4094: number }) = {
                    field_4093: arg0,
                    field_4094: arg1
                };
                if (var2) {
                    field_6728.field_2580.method_2277((arg0.field_3734! as { method_3651: () => unknown }).method_3651());
                }
                return false;
            }
        }
    }
    return true;
};
