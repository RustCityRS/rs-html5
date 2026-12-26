import type { class_13 } from '../../unidentified/class_13';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { FontProvider } from '../draw/FontProvider';
import type { RelationshipManager } from '../logic/social/RelationshipManager';
import type { LoginManager } from '../login/LoginManager';
import type { WorldSwitcher_ } from '../login/WorldSwitcher';
import type { ClanManager } from '../network/packethandlers/ClanManager';
import type { FriendChatManager } from '../network/packethandlers/FriendChatManager';
import type { GameStateManager } from '../GameStateManager';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { EntityType } from '../../game/runetek5/scene/EntityType';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { class_58 } from '../../unidentified/class_58';
import { class_19 } from '../../unidentified/class_19';
import { class_166 } from '../../unidentified/class_166';
import { class_31 } from '../../unidentified/class_31';
import { class_143 } from '../../unidentified/class_143';
import { class_68 } from '../../unidentified/class_68';
import { class_125 } from '../../unidentified/class_125';
import { ClientScriptState } from './ClientScriptState';
import { AccountCreation } from './ops/AccountCreation';
import { Audio } from './ops/Audio';
import { BugReporting } from './ops/BugReporting';
import { Camera_ } from './ops/Camera';
import { Chat } from './ops/Chat';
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
import { Inventories } from './ops/Inventories';
import { Login } from './ops/Login';
import { MiniMenuOps } from './ops/MiniMenuOps';
import { MiscOps } from './ops/MiscOps';
import { Scene } from './ops/Scene';
import { Strings } from './ops/Strings';
import { Video } from './ops/Video';
import { WebPageOps } from './ops/WebPageOps';
import { WorldMapOps } from './ops/WorldMapOps';
import { WorldSwitcher } from './ops/WorldSwitcher';

// 789 obf: bootstrap.bhq.x
let method_5158: (arg0: unknown) => void;
// 789 obf: bootstrap.bhq.v
let method_5159: (arg0: { method_2614: () => { method_2453: () => unknown }; method_2285: () => unknown }[]) => void;
// 789 obf: bootstrap.bhq.o
let method_5160: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
// 789 obf: bootstrap.bhq.g
let method_5161: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
// 789 obf: bootstrap.bhq.k
let method_5162: (arg0: HookRequest, arg1: number) => void;
// 789 obf: bootstrap.bhq.c
let method_5163: (arg0: {
    // 789 obf: bootstrap._wn
    method_3617: () => number;

    // 789 obf: bootstrap._wo
    method_3618: () => number;

    // 789 obf: bootstrap._wq
    method_3619: () => number;
}) => ClientScriptState;
// 789 obf: bootstrap.bhq.I
let method_5164: (
    arg0: {
        // 789 obf: bootstrap._wh
        method_3614: () => unknown;

        // 789 obf: bootstrap._wj
        method_3615: () => unknown;

        // 789 obf: bootstrap._wl
        method_3616: () => unknown;

        // 789 obf: bootstrap._we
        method_3613: () => unknown;

        // 789 obf: bootstrap._wg
        method_1853: () => unknown;
    },
    arg1: number,
    arg2: ClientScriptState
) => void;
// 789 obf: bootstrap.bhq.A
let method_5165: (arg0: ClientScriptState, arg1: number) => void;

// Candidate method: _si = runTriggerPathingEntity

// 789 obf: bootstrap.bhq.D
const field_6538 = false;
// 789 obf: bootstrap.bhq.O
let field_6539: {
    // 789 obf: bootstrap._coj
    interfaceManager: {
        method_1781: () => { method_1789: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_3111: unknown } };
        method_1782: unknown;
    };
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
    // 789 obf: bootstrap._ih
    field_1523: unknown;
    // 789 obf: bootstrap._clx
    field_2514: unknown;
    // 789 obf: bootstrap._ckz
    field_2510: unknown;
    // 789 obf: bootstrap._cmd
    field_1815: unknown;
    // 789 obf: bootstrap._clz
    field_2513: unknown;
    // 789 obf: bootstrap._cmi
    field_3813: unknown;
    // 789 obf: bootstrap._ckp
    field_1964: unknown;
    // 789 obf: bootstrap._cig
    field_3255: unknown;
    // 789 obf: bootstrap._clf
    field_3812: {
        method_138: () => void;
        method_3624: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        getByID: (arg0: unknown) => unknown;
    };

    // 789 obf: bootstrap._pw
    method_1868: () => unknown;
    // 789 obf: bootstrap._coc
    field_4151: {
        method_3148: () => unknown;
        method_3149: (arg0: unknown, arg1: unknown) => void;
        method_3151: (arg0: unknown, arg1: number) => void;
        method_3152: (arg0: unknown) => void;
        method_3150: (arg0: unknown) => void;
    };

    // 789 obf: bootstrap._coz
    method_3875: (arg0: { field_788: unknown }, arg1: string) => void;
};
// 789 obf: bootstrap.bhq.b
let field_6540: ReturnType<typeof field_6539.interfaceManager.method_1781>;
// 789 obf: bootstrap.bhq.C
const field_6541 = 2e5;
// 789 obf: bootstrap.bhq.q
const field_6542 = field_6541 * 10;
// 789 obf: bootstrap.bhq.a
let field_6543 = 0;

// 789 obf: bootstrap.bhq.H
let field_6544: {
    // 789 obf: bootstrap._qew
    opcode: unknown;

    // 789 obf: bootstrap._bbn
    execute: (arg0: ClientScriptState) => unknown;
};
// 789 obf: bootstrap.bhq.G
const field_6545 = new Array<ClientScriptState>(100);
// 789 obf: bootstrap.bhq.j
let field_6546 = 0;
// 789 obf: bootstrap.bhq.P
let field_6547 = new Array<{ field_4152: ClientScriptState; hook: HookRequest; field_4153: number }>(100);
// 789 obf: bootstrap.bhq.N
let field_6548 = new Array<{ field_4152: ClientScriptState; field_4153: number; hook: HookRequest }>(100);
// 789 obf: bootstrap.bhq.L
let field_6549 = 0;

// 789 obf: bootstrap.bhq.u
let field_6551 = new Array<unknown>(100);
// 789 obf: bootstrap.bhq.M
let field_6552 = new Array<unknown>(100);
// 789 obf: bootstrap.bhq.r
let field_6553 = 0;
// 789 obf: bootstrap.bhq.f
let field_6554 = new Array<{ hook: HookRequest; field_4153: number }>(100);
// 789 obf: bootstrap.bhq.R
let field_6555 = new Array<{ hook: HookRequest; field_4153: number }>(100);
// 789 obf: bootstrap.bhq.Q
let field_6556 = 0;
// 789 obf: bootstrap.bhq.h
let field_6557 = new Array<{ field_4154: unknown; field_4155: unknown; field_4156: unknown }>(100);
// 789 obf: bootstrap.bhq.t
const field_6558 = new Array<{ field_4154: unknown; field_4155: unknown; field_4156: unknown }>(100);
// 789 obf: bootstrap.bhq.s
let field_6559 = 0;
// 789 obf: bootstrap.bhq.K
let field_6560 = new Array<{ field_4154: unknown; field_4155: unknown; field_4156: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 789 obf: bootstrap.bhq.d
const field_6561 = new Array<{ field_4154: unknown; field_4155: unknown; field_4156: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 789 obf: bootstrap.bhq.e
let field_6562 = 0;

// 789 obf: bootstrap.bhq.z
const method_5166 = (arg0: unknown, arg1: number): boolean => {
    for (let var1 = 0; var1 < field_6549; var1++) {
        const var2 = field_6547[var1].field_4152;
        if ((var2.field_3865! as { method_3613: () => unknown }).method_3613() === arg0 && (var2 as typeof var2 & { field_4157: unknown }).field_4157 === arg1) {
            return true;
        }
        if (var2.field_4122 !== undefined) {
            if ((var2.field_4122 as { method_3176: () => { scriptID: unknown } }).method_3176().scriptID === arg0 && (var2.field_4122 as { method_2285: () => unknown }).method_2285() === arg1) {
                return true;
            }
        }
    }
    for (let var3 = 0; var3 < field_6556; var3++) {
        if ((field_6554[var3].hook.method_3176() as { scriptID: unknown }).scriptID === arg0 && field_6554[var3].hook.method_2285() === arg1) {
            return true;
        }
    }
    return false;
};

// 789 obf: bootstrap.bhq.x
method_5158 = (arg0: unknown): void => {
    const var1 = field_6540.method_1789(arg0, false, field_6539.interfaceManager.method_1782);
    if (var1 !== null) {
        method_5159((var1.method_3111 as () => { method_2614: () => { method_2453: () => unknown }; method_2285: () => unknown }[])());
    } else {
        field_6551[field_6553++] = arg0;
    }
};

// 789 obf: bootstrap.bhq.v
method_5159 = (arg0: { method_2614: () => { method_2453: () => unknown }; method_2285: () => unknown }[]): void => {
    for (let var1 = 0; var1 < arg0.length; var1++) {
        const var2 = arg0[var1];
        const var3 = var2.method_2614();
        if (var3 !== undefined) {
            const var4 = var3.method_2453();
            if (var4 !== null) {
                const var5 = new HookRequest(var4, var2.method_2285() as number, var2);
                method_5162(var5, field_6542);
            }
        }
    }
};

// 789 obf: bootstrap.bhq.o
method_5160 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => {
    const var1 = field_6539.field_3812.method_3624(arg0, arg1, arg2);
    if (var1 === undefined) {
        return;
    }
    if (var1 === null) {
        field_6560[field_6562++] = {
            field_4154: arg0,
            field_4155: arg1,
            field_4156: arg2,
            mouseX: arg3,
            mouseY: arg4
        };
        return;
    }
    const var2 = method_5163(
        var1 as {
            // 789 obf: bootstrap._wn
            method_3617: () => number;

            // 789 obf: bootstrap._wo
            method_3618: () => number;

            // 789 obf: bootstrap._wq
            method_3619: () => number;
        }
    );
    if (arg0 === ClientTriggerType.field_1884 || arg0 === ClientTriggerType.field_1886 || arg0 === ClientTriggerType.field_1885) {
        var2.field_3866[0] = arg3;
        var2.field_3866[1] = arg4;
    }
    method_5164(
        var1 as {
            // 789 obf: bootstrap._wh
            method_3614: () => unknown;

            // 789 obf: bootstrap._wj
            method_3615: () => unknown;

            // 789 obf: bootstrap._wl
            method_3616: () => unknown;

            // 789 obf: bootstrap._we
            method_3613: () => unknown;

            // 789 obf: bootstrap._wg
            method_1853: () => unknown;
        },
        field_6541,
        var2
    );
};

// 789 obf: bootstrap.bhq.F
// 789 obf: bootstrap.bhq
export class ScriptRunner {
    private constructor() {}

    // 789 obf: bootstrap.bhq._ro
    static method_3806(): number {
        return field_6543;
    }

    // 789 obf: bootstrap.bhq._rq
    static method_3876(): number {
        return field_6549;
    }

    // 789 obf: bootstrap.bhq._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._coj
        interfaceManager: {
            method_1781: () => { method_1789: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_3111: unknown } };
            method_1782: unknown;
        };
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
        // 789 obf: bootstrap._clx
        field_2514: typeof ClanManager;
        // 789 obf: bootstrap._ckz
        field_2510: typeof WorldSwitcher_;
        // 789 obf: bootstrap._cmd
        field_1815: typeof RelationshipManager;
        // 789 obf: bootstrap._clz
        field_2513: typeof FriendChatManager;
        // 789 obf: bootstrap._cmi
        field_3813: typeof class_13;
        // 789 obf: bootstrap._ckp
        field_1964: typeof FontProvider;
        // 789 obf: bootstrap._cig
        field_3255: typeof LoginManager;
        // 789 obf: bootstrap._clf
        field_3812: {
            method_138: () => void;
            method_3624: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            getByID: (arg0: unknown) => unknown;
        };

        // 789 obf: bootstrap._pw
        method_1868: () => unknown;
        // 789 obf: bootstrap._coc
        field_4151: {
            method_3148: () => unknown;
            method_3149: (arg0: unknown, arg1: unknown) => void;
            method_3151: (arg0: unknown, arg1: number) => void;
            method_3152: (arg0: unknown) => void;
            method_3150: (arg0: unknown) => void;
        };

        // 789 obf: bootstrap._coz
        method_3875: (arg0: { field_788: unknown }, arg1: string) => void;
    }): void {
        field_6539 = arg0;
        {
            field_6540 = field_6539.interfaceManager.method_1781();
            (AccountCreation.method_27 as ((arg0: typeof field_6539) => void) & typeof AccountCreation.method_27)(field_6539);
            (Audio.method_27 as ((arg0: typeof field_6539, arg1: typeof GameStateManager) => void) & typeof Audio.method_27)(
                field_6539,
                field_6539.field_1482
            );
            class_68.method_27(field_6539);
            (BugReporting.method_27 as ((arg0: typeof field_6539) => void) & typeof BugReporting.method_27)(field_6539);
            (Camera_.method_27 as ((arg0: typeof field_6539, arg1: typeof GameStateManager) => void) & typeof Camera_.method_27)(
                field_6539,
                field_6539.field_1482
            );
            (DetailOptions.method_27 as ((arg0: typeof field_6539) => void) & typeof DetailOptions.method_27)(field_6539);
            (Entities.method_27 as ((arg0: typeof field_6539) => void) & typeof Entities.method_27)(field_6539);
            (
                InterfaceComponents.method_27 as ((arg0: typeof field_6539, arg1: typeof field_6540) => void) &
                    typeof InterfaceComponents.method_27
            )(field_6539, field_6540);
            (
                InterfaceCore.method_27 as ((
                    arg0: unknown,
                    arg1: typeof field_6540,
                    arg2: {
                        method_1781: () => { method_1789: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_3111: unknown } };
                        method_1782: unknown;
                    }
                ) => void) &
                    typeof InterfaceCore.method_27
            )(field_6539.field_1523, field_6540, field_6539.interfaceManager);
            InterfaceHooks.method_27(field_6539.field_1523, field_6540, field_6539.interfaceManager);
            (
                InterfaceMisc.method_27 as ((
                    arg0: typeof field_6539,
                    arg1: typeof field_6540,
                    arg2: {
                        method_1781: () => { method_1789: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_3111: unknown } };
                        method_1782: unknown;
                    }
                ) => void) &
                    typeof InterfaceMisc.method_27
            )(field_6539, field_6540, field_6539.interfaceManager);
            (MiniMenuOps.method_27 as ((arg0: typeof field_6539) => void) & typeof MiniMenuOps.method_27)(field_6539);
            (Scene.method_27 as ((arg0: typeof field_6539) => void) & typeof Scene.method_27)(field_6539);
            (Video.method_27 as ((arg0: typeof field_6539) => void) & typeof Video.method_27)(field_6539);
            (WorldMapOps.method_27 as ((arg0: typeof field_6539) => void) & typeof WorldMapOps.method_27)(field_6539);
        }
        (Chat.method_27 as ((arg0: typeof field_6539) => void) & typeof Chat.method_27)(field_6539);
        (Clans.method_27 as ((arg0: typeof field_6539, arg1: unknown) => void) & typeof Clans.method_27)(field_6539, field_6539.field_2514);
        (
            ClientStateOps.method_27 as ((arg0: typeof field_6539, arg1: typeof GameStateManager, arg2: unknown) => void) &
                typeof ClientStateOps.method_27
        )(field_6539, field_6539.field_1482, field_6539.field_2510);
        (Core.method_27 as ((arg0: typeof field_6539) => void) & typeof Core.method_27)(field_6539);
        (class_31.method_27 as ((arg0: unknown) => void) & typeof class_31.method_27)(
            field_6539.field_1523 as {
                method_1493: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_3215: () => unknown; method_3218: (arg0: unknown) => unknown }
                    | {
                          method_3214: () => unknown;
                          method_3215: () => unknown;
                          method_3218: (arg0: unknown) => unknown;
                          method_3217: (arg0: unknown) => unknown;
                      }
                    | { method_3215: () => unknown; method_3219: (arg0: unknown) => unknown }
                    | { method_3216: () => unknown }
                    | { method_3215: () => unknown; method_3220: (arg0: unknown) => unknown }
                    | { method_3214: () => unknown; method_3215: () => unknown; method_3220: (arg0: unknown) => unknown };
            }
        );
        (ConfigMapElement.method_27 as ((arg0: typeof field_6539) => void) & typeof ConfigMapElement.method_27)(field_6539);
        (ConfigMisc.method_27 as ((arg0: unknown) => void) & typeof ConfigMisc.method_27)(
            field_6539.field_1523 as {
                method_1493: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_2391: () => unknown; method_2392: () => unknown; method_2393: () => unknown }
                    | { method_2390: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_3722: () => unknown }
                    | { method_3668: () => unknown; method_3669: () => unknown; method_3667: () => unknown };
            }
        );
        (
            ConfigObjects.method_27 as ((arg0: typeof field_6539, arg1: unknown, arg2: typeof GameStateManager) => void) &
                typeof ConfigObjects.method_27
        )(
            field_6539,
            field_6539.field_1523 as {
                method_1493: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | {
                          getName: () => unknown;
                          method_2375: () => unknown;
                          method_2376: () => unknown;
                          method_2377: () => unknown;
                          method_2378: () => unknown;
                          getID: () => unknown;
                          method_2379: () => unknown;
                          method_2380: () => unknown;
                          method_2381: () => unknown;
                          method_2382: () => unknown;
                          method_2383: () => unknown;
                          method_2384: () => unknown;
                          isMembers: () => unknown;
                          method_2385: () => unknown;
                          method_2386: () => unknown;
                          method_2387: () => unknown;
                          method_1882: () => unknown;
                      }
                    | { method_2388: () => unknown }
                    | { method_2389: () => unknown }
                    | { method_2390: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_2391: () => unknown; method_2392: () => unknown; method_2393: () => unknown }
                    | { method_2394: (arg0: unknown) => unknown };
                method_2395: () => unknown;
            },
            field_6539.field_1482
        );
        (ConfigQuests.method_27 as ((arg0: typeof field_6539, arg1: unknown) => void) & typeof ConfigQuests.method_27)(
            field_6539,
            field_6539.field_1523
        );
        (DateAndTime.method_27 as ((arg0: typeof field_6539) => void) & typeof DateAndTime.method_27)(field_6539);
        (Debug.method_27 as ((arg0: typeof field_6539) => void) & typeof Debug.method_27)(field_6539);
        (class_19.method_27 as ((arg0: typeof field_6539) => void) & typeof class_19.method_27)(field_6539);
        (Friends.method_27 as ((arg0: typeof field_6539, arg1: unknown) => void) & typeof Friends.method_27)(
            field_6539,
            field_6539.field_1815
        );
        (FriendChat.method_27 as ((arg0: typeof field_6539, arg1: unknown) => void) & typeof FriendChat.method_27)(
            field_6539,
            field_6539.field_2513
        );
        (Ignores.method_27 as ((arg0: typeof field_6539, arg1: unknown) => void) & typeof Ignores.method_27)(
            field_6539,
            field_6539.field_1815
        );
        (Inventories.method_27 as ((arg0: typeof field_6539) => void) & typeof Inventories.method_27)(field_6539);
        class_143.method_27(field_6539);
        (Login.method_27 as ((arg0: typeof field_6539) => void) & typeof Login.method_27)(field_6539);
        (MiscOps.method_27 as ((arg0: typeof field_6539) => void) & typeof MiscOps.method_27)(field_6539);
        (class_125.method_27 as ((arg0: typeof field_6539) => void) & typeof class_125.method_27)(field_6539);
        (class_58.method_27 as ((arg0: typeof field_6539) => void) & typeof class_58.method_27)(field_6539);
        (class_166.method_27 as ((arg0: typeof field_6539, arg1: unknown) => void) & typeof class_166.method_27)(
            field_6539,
            field_6539.field_3813
        );
        (Strings.method_27 as ((arg0: typeof field_6539, arg1: unknown) => void) & typeof Strings.method_27)(
            field_6539,
            field_6539.field_1964
        );
        (WebPageOps.method_27 as ((arg0: typeof field_6539) => void) & typeof WebPageOps.method_27)(field_6539);
        (WorldSwitcher.method_27 as ((arg0: typeof field_6539, arg1: unknown, arg2: unknown) => void) & typeof WorldSwitcher.method_27)(
            field_6539,
            field_6539.field_2510,
            field_6539.field_3255
        );
    }

    // 789 obf: bootstrap.bhq._rm
    static method_142(): void {
        field_6539.field_3812.method_138();
        let var1 = field_6547;
        field_6547 = field_6548;
        field_6548 = var1;
        let var2 = field_6549;
        field_6549 = 0;
        for (let var3 = 0; var3 < var2; var3++) {
            method_5165(field_6548[var3].field_4152, field_6548[var3].field_4153);
        }
        var1 = field_6551 as { field_4152: ClientScriptState; hook: HookRequest; field_4153: number }[];
        field_6551 = field_6552;
        field_6552 = var1;
        var2 = field_6553;
        field_6553 = 0;
        for (let var4 = 0; var4 < var2; var4++) {
            method_5158(field_6552[var4]);
        }
        var1 = field_6554 as { field_4152: ClientScriptState; hook: HookRequest; field_4153: number }[];
        field_6554 = field_6555;
        field_6555 = var1;
        var2 = field_6556;
        field_6556 = 0;
        for (let var5 = 0; var5 < var2; var5++) {
            method_5162(field_6555[var5].hook, field_6555[var5].field_4153);
        }
        (var1 as
            | { field_4152: ClientScriptState; hook: HookRequest; field_4153: number }[]
            | { field_4154: unknown; field_4155: unknown; field_4156: unknown }[]) = field_6557;
        field_6557 = field_6558;
        var2 = field_6559;
        field_6559 = 0;
        for (let var6 = 0; var6 < var2; var6++) {
            method_5161(field_6558[var6].field_4154, field_6558[var6].field_4155, field_6558[var6].field_4156);
        }
        (var1 as
            | { field_4152: ClientScriptState; hook: HookRequest; field_4153: number }[]
            | { field_4154: unknown; field_4155: unknown; field_4156: unknown; mouseX: unknown; mouseY: unknown }[]) = field_6560;
        field_6560 = field_6561;
        var2 = field_6562;
        field_6562 = 0;
        for (let var7 = 0; var7 < var2; var7++) {
            method_5160(
                field_6560[var7].field_4154,
                field_6560[var7].field_4155,
                field_6560[var7].field_4156,
                field_6560[var7].mouseX,
                field_6560[var7].mouseY
            );
        }
    }

    // 789 obf: bootstrap.bhq._rt
    static readonly method_3877: (arg0: unknown, arg1: number) => boolean = method_5166;

    // 789 obf: bootstrap.bhq._rv
    static method_3194(arg0: {
        // 789 obf: bootstrap._jyi
        method_3176: () => { scriptID: unknown };

        // 789 obf: bootstrap._gdz
        method_2285: () => number;

        // 789 obf: bootstrap._jyp
        method_3180: () => number;

        // 789 obf: bootstrap._jyq
        method_3181: () => number;

        // 789 obf: bootstrap._jyn
        method_3179: () => unknown;

        // 789 obf: bootstrap._jys
        method_3182: () => number;

        // 789 obf: bootstrap._jyt
        method_3183: () => unknown;

        // 789 obf: bootstrap._jyu
        method_3184: () => unknown;

        // 789 obf: bootstrap._jyv
        method_3185: () => unknown;

        // 789 obf: bootstrap._jyx
        method_3186: () => unknown;

        // 789 obf: bootstrap._jyz
        method_3187: () => unknown;
    }): void {
        if (method_5166(arg0.method_3176().scriptID, arg0.method_2285())) {
            return;
        }
        (method_5162 as ((arg0_2: typeof arg0, arg1: number) => void) & typeof method_5162)(arg0, field_6541);
    }

    // 789 obf: bootstrap.bhq._rx
    static readonly method_1788: (arg0: unknown) => void = method_5158;

    // 789 obf: bootstrap.bhq._ry
    static readonly method_3878: (arg0: { method_2614: () => { method_2453: () => unknown }; method_2285: () => number }[]) => void =
        method_5159;

    // 789 obf: bootstrap.bhq._sg
    static readonly method_1898: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void = method_5160;

    // 789 obf: bootstrap.bhq.n
    // 789 obf: bootstrap.bhq._si
    static method_3204(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._fsu
            method_165: () => number;

            // 789 obf: bootstrap._vkd
            method_1721: () => unknown;
        },
        arg4: unknown
    ): undefined {
        const var1 = field_6539.field_3812.method_3624(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6549 > 0) {
            return;
        }
        const var2 = method_5163(
            var1 as {
                // 789 obf: bootstrap._wn
                method_3617: () => number;

                // 789 obf: bootstrap._wo
                method_3618: () => number;

                // 789 obf: bootstrap._wq
                method_3619: () => number;
            }
        ) as ClientScriptState & {
            field_4157: unknown;
        };
        var2.field_4157 = arg4;
        (var2.field_3814 as
            | {
                  // 789 obf: bootstrap._fsu
                  method_165: () => unknown;

                  // 789 obf: bootstrap._vkd
                  method_1721: () => unknown;
              }
            | undefined) = arg3;
        if (arg0 === ClientTriggerType.field_1892) {
            var2.field_3866[0] = arg4;
        }
        method_5164(
            var1 as {
                // 789 obf: bootstrap._wh
                method_3614: () => unknown;

                // 789 obf: bootstrap._wj
                method_3615: () => unknown;

                // 789 obf: bootstrap._wl
                method_3616: () => unknown;

                // 789 obf: bootstrap._we
                method_3613: () => unknown;

                // 789 obf: bootstrap._wg
                method_1853: () => unknown;
            },
            field_6541,
            var2
        );
    }

    // 789 obf: bootstrap.bhq.m
    // 789 obf: bootstrap.bhq._sl
    static method_2075(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._ber
            getID: () => unknown;
        }
    ): undefined {
        const var1 = field_6539.field_3812.method_3624(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6549 > 0) {
            return;
        }
        const var2 = method_5163(
            var1 as {
                // 789 obf: bootstrap._wn
                method_3617: () => number;

                // 789 obf: bootstrap._wo
                method_3618: () => number;

                // 789 obf: bootstrap._wq
                method_3619: () => number;
            }
        ) as ClientScriptState & {
            field_4157: unknown;
        };
        var2.field_4157 = arg3.getID();
        (var2.field_4119 as {
            // 789 obf: bootstrap._ber
            getID: () => unknown;
        } | null) = arg3;
        method_5164(
            var1 as {
                // 789 obf: bootstrap._wh
                method_3614: () => unknown;

                // 789 obf: bootstrap._wj
                method_3615: () => unknown;

                // 789 obf: bootstrap._wl
                method_3616: () => unknown;

                // 789 obf: bootstrap._we
                method_3613: () => unknown;

                // 789 obf: bootstrap._wg
                method_1853: () => unknown;
            },
            field_6541,
            var2
        );
    }

    // 789 obf: bootstrap.bhq.i
    // 789 obf: bootstrap.bhq._so
    static method_3203(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._hsp
            method_2398: (arg0: number) => { field_3712: unknown };
        }
    ): undefined {
        const var1 = field_6539.field_3812.method_3624(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6549 > 0) {
            return;
        }
        const var2 = method_5163(
            var1 as {
                // 789 obf: bootstrap._wn
                method_3617: () => number;

                // 789 obf: bootstrap._wo
                method_3618: () => number;

                // 789 obf: bootstrap._wq
                method_3619: () => number;
            }
        ) as ClientScriptState & {
            field_4157: unknown;
        };
        var2.field_4157 = arg3.method_2398(0).field_3712;
        (var2.field_4121 as {
            // 789 obf: bootstrap._hsp
            method_2398: (arg0: number) => { field_3712: unknown };
        } | null) = arg3;
        method_5164(
            var1 as {
                // 789 obf: bootstrap._wh
                method_3614: () => unknown;

                // 789 obf: bootstrap._wj
                method_3615: () => unknown;

                // 789 obf: bootstrap._wl
                method_3616: () => unknown;

                // 789 obf: bootstrap._we
                method_3613: () => unknown;

                // 789 obf: bootstrap._wg
                method_1853: () => unknown;
            },
            field_6541,
            var2
        );
    }

    // 789 obf: bootstrap.bhq._su
    static method_3879(arg0: unknown, arg1: unknown, arg2: unknown): undefined {
        const var1 = field_6539.field_3812.method_3624(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null) {
            field_6557[field_6559++] = {
                field_4154: arg0,
                field_4155: arg1,
                field_4156: arg2
            };
            return;
        }
        const var2 = method_5163(
            var1 as {
                // 789 obf: bootstrap._wn
                method_3617: () => number;

                // 789 obf: bootstrap._wo
                method_3618: () => number;

                // 789 obf: bootstrap._wq
                method_3619: () => number;
            }
        ) as ClientScriptState & {
            field_4157: number;
        };
        var2.field_4157 = -1;
        method_5164(
            var1 as {
                // 789 obf: bootstrap._wh
                method_3614: () => unknown;

                // 789 obf: bootstrap._wj
                method_3615: () => unknown;

                // 789 obf: bootstrap._wl
                method_3616: () => unknown;

                // 789 obf: bootstrap._we
                method_3613: () => unknown;

                // 789 obf: bootstrap._wg
                method_1853: () => unknown;
            },
            field_6541,
            var2
        );
    }
}

// 789 obf: bootstrap.bhq.g
method_5161 = ScriptRunner.method_3879;

// 789 obf: bootstrap.bhq.k
method_5162 = (arg0: HookRequest, arg1: number) => {
    const var1 = arg0.method_3176();
    const var2 = field_6539.field_3812.getByID((var1 as { scriptID: unknown }).scriptID);
    if (var2 === undefined) {
        return;
    }
    if (var2 === null || field_6549 > 0) {
        field_6554[field_6556++] = {
            hook: arg0,
            field_4153: arg1
        };
        return;
    }
    const var3 = method_5163(
        var2 as {
            // 789 obf: bootstrap._wn
            method_3617: () => number;

            // 789 obf: bootstrap._wo
            method_3618: () => number;

            // 789 obf: bootstrap._wq
            method_3619: () => number;
        }
    ) as ClientScriptState & {
        field_4157: number;
    };
    var3.field_4157 = arg0.method_2285();
    let var4 = 0;
    let var5 = 0;
    let var6 = 0;
    for (let var7 = 0; var7 < (var1 as { field_3014: { length: number } }).field_3014.length; var7++) {
        if ((var1 as { field_3014: { isInteger: unknown }[] }).field_3014[var7].isInteger) {
            let var8 = (var1 as { field_3014: { value: number }[] }).field_3014[var7].value;
            if (var8 === -0x7fffffff) {
                var8 = arg0.method_3180();
            }
            if (var8 === -0x7ffffffe) {
                var8 = arg0.method_3181();
            }
            if (var8 === -0x7ffffffd) {
                const var9 = arg0.method_3179() as {
                    // 789 obf: bootstrap._hfk
                    method_1713: () => number;

                    // 789 obf: bootstrap._hfl
                    getStaticID: () => number;
                };
                if (var9 === null) {
                    var8 = -1;
                } else {
                    var8 = var9.method_1713();
                }
            }
            if (var8 === -0x7ffffffc) {
                var8 = arg0.method_3182();
            }
            if (var8 === -0x7ffffffb) {
                const var10 = arg0.method_3179() as {
                    // 789 obf: bootstrap._hfk
                    method_1713: () => number;

                    // 789 obf: bootstrap._hfl
                    getStaticID: () => number;
                };
                if (var10 === null) {
                    var8 = -1;
                } else {
                    var8 = var10.getStaticID();
                }
            }
            if (var8 === -0x7ffffffa) {
                const var11 = arg0.method_3183() as {
                    // 789 obf: bootstrap._hfk
                    method_1713: () => number;

                    // 789 obf: bootstrap._hfl
                    getStaticID: () => number;
                };
                if (var11 === null) {
                    var8 = -1;
                } else {
                    var8 = var11.method_1713();
                }
            }
            if (var8 === -0x7ffffff9) {
                const var12 = arg0.method_3183() as {
                    // 789 obf: bootstrap._hfk
                    method_1713: () => number;

                    // 789 obf: bootstrap._hfl
                    getStaticID: () => number;
                };
                if (var12 === null) {
                    var8 = -1;
                } else {
                    var8 = var12.getStaticID();
                }
            }
            if (var8 === -0x7ffffff8) {
                var8 = arg0.method_3184() as number;
            }
            if (var8 === -0x7ffffff7) {
                var8 = arg0.method_3185() as number;
            }
            var3.field_3866[var4++] = var8;
        } else if ((var1 as { field_3014: { isObject: unknown }[] }).field_3014[var7].isObject) {
            let var13 = (var1 as { field_3014: { value: number }[] }).field_3014[var7].value;
            if ((var13 as number | string) === 'event_opbase') {
                var13 = arg0.method_3186() as number;
            }
            var3.field_3867[var5++] = var13;
        } else if ((var1 as { field_3014: { field_3963: unknown }[] }).field_3014[var7].field_3963) {
            const var14 = (var1 as { field_3014: { value: number }[] }).field_3014[var7].value;
            var3.field_3868[var6++] = var14;
        }
    }
    (var3.field_4122 as HookRequest | undefined) = arg0;
    var3.field_3539 = arg0.method_3187() as number;
    method_5164(
        var2 as {
            // 789 obf: bootstrap._wh
            method_3614: () => unknown;

            // 789 obf: bootstrap._wj
            method_3615: () => unknown;

            // 789 obf: bootstrap._wl
            method_3616: () => unknown;

            // 789 obf: bootstrap._we
            method_3613: () => unknown;

            // 789 obf: bootstrap._wg
            method_1853: () => unknown;
        },
        arg1,
        var3
    );
};

// 789 obf: bootstrap.bhq.c
method_5163 = (arg0) => {
    let var1: ClientScriptState & { method_541: () => void };

    if (field_6546 > 0) {
        const var2 = field_6545[--field_6546];
        delete field_6545[field_6546];
        var2.field_3866.length = arg0.method_3617();
        var2.field_3867.length = arg0.method_3618();
        var2.field_3868.length = arg0.method_3619();
        return var2;
    } else {
        var1 = ClientScriptState(field_6539.interfaceManager, arg0) as ClientScriptState & {
            method_541: () => void;
        };
        var1.method_541 = (): void => {
            field_6545[field_6546++] = var1;
            var1.field_3866.length = 0;
            var1.field_3867.length = 0;
            var1.field_3868.length = 0;
        };
        return var1;
    }
};

// 789 obf: bootstrap.bhq.I
method_5164 = (arg0, arg1: number, arg2: ClientScriptState): void => {
    arg2.field_2154 = 0;
    arg2.field_2156 = 0;
    arg2.commandPointer = -1;
    (arg2.field_3865 as {
        // 789 obf: bootstrap._wh
        method_3614: () => unknown;

        // 789 obf: bootstrap._wj
        method_3615: () => unknown;

        // 789 obf: bootstrap._wl
        method_3616: () => unknown;

        // 789 obf: bootstrap._we
        method_3613: () => unknown;

        // 789 obf: bootstrap._wg
        method_1853: () => unknown;
    } | null) = arg0;
    arg2.field_3869 = arg0.method_3614();
    arg2.intOperands = arg0.method_3615();
    arg2.objectOperands = arg0.method_3616();
    arg2.gosubFrameCursor = 0;
    arg2.primaryVarDomains.length = 0;
    arg2.primaryVarDomains[VarDomainType.field_1665.serialID] = field_6539.method_1868();
    arg2.primaryVarDomains[VarDomainType.field_1756.serialID] = field_6539.field_1482.method_2084();
    arg2.primaryVarDomains[VarDomainType.field_1757.serialID] = field_6539.field_1482.method_2823();
    if (arg2.activeClanSettings !== undefined) {
        arg2.primaryVarDomains[VarDomainType.field_1758.serialID] = arg2.activeClanSettings;
    }
    if (arg2.field_3814 !== undefined) {
        if ((arg2.field_3814 as { method_165: () => unknown }).method_165() === (EntityType as typeof EntityType & { bqi: unknown }).bqi) {
            arg2.primaryVarDomains[(VarDomainType as typeof VarDomainType & { bqi: { serialID: number } }).bqi.serialID] = (
                arg2.field_3814 as { method_1721: () => unknown }
            ).method_1721();
        } else if ((arg2.field_3814 as { method_165: () => number }).method_165() === EntityType.field_1665) {
            arg2.secondaryVarDomains[VarDomainType.field_1665.serialID] = (arg2.field_3814 as { method_1721: () => unknown }).method_1721();
        }
    }
    if (
        (
            globalThis as typeof globalThis & {
                // 789 obf: bootstrap._kcm
                field_97: boolean;
            }
        ).field_97 &&
        field_6539.field_4151.method_3148()
    ) {
        field_6539.field_4151.method_3149(
            (arg2.field_3865! as { method_3613: () => unknown }).method_3613(),
            (arg2.field_3865! as { method_1853: () => unknown }).method_1853()
        );
    }
    method_5165(arg2, arg1);
};

// 789 obf: bootstrap.bhq.A
method_5165 = (arg0: ClientScriptState, arg1: number): void => {
    let var1 = true;
    try {
        if (!method_5170(arg0, arg1)) {
            var1 = false;
        }
    } catch ($ex) {
        {
            let var2 = '' + (arg0.field_3865! as { method_3613: () => string }).method_3613() + ' ';
            for (let var3 = arg0.gosubFrameCursor - 1; var3 >= 0; var3--) {
                var2 += ' ' + (arg0.gosubFrames[var3] as { field_3865: { method_3613: () => string } }).field_3865.method_3613();
            }
            var2 += ' ' + field_6544.opcode;
            const var4 = ($ex as { field_788: unknown }).field_788 === undefined ? $ex : ($ex as { field_788: string }).field_788;
            if (var4 !== undefined) {
                var2 += ': ' + var4 + '\n';
            }
            field_6539.method_3875($ex as { field_788: unknown }, var2);
        }
    } finally {
        if (var1) {
            (arg0 as typeof arg0 & { method_541: () => void }).method_541();
        }
    }
};

// 789 obf: bootstrap.bhq.E
const method_5170 = (arg0: ClientScriptState, arg1: number): boolean => {
    let var1: number | undefined = undefined;

    let var2 = false;
    {
        var2 = field_6539.field_4151.method_3148() as boolean;
    }
    if (var2) {
        var1 = Date.now();
    }
    field_6543 = 0;
    while (true) {
        field_6543++;
        if (field_6543 > arg1) {
            throw new Error('454 ');
        }
        field_6544 = (
            arg0.field_3869 as Array<{
                // 789 obf: bootstrap._qew
                opcode: unknown;

                // 789 obf: bootstrap._bbn
                execute: (arg0: ClientScriptState) => unknown;
            }>
        )[++arg0.commandPointer];
        if ((arg0.intOperands as number[])[arg0.commandPointer] === 1) {
            arg0.dotCommand = true;
        } else {
            arg0.dotCommand = false;
        }
        if (field_6544 === ClientScriptOpCode._return && arg0.gosubFrameCursor === 0) {
            if (var2) {
                field_6539.field_4151.method_3151((arg0.field_3865! as { method_3613: () => unknown }).method_3613(), Date.now() - var1!);
            }
            return true;
        }
        if (field_6544.execute === undefined) {
            return true;
        } else {
            if (var2) {
                field_6539.field_4151.method_3152(field_6544.opcode);
            }
            if (field_6544.execute(arg0)) {
                arg0.commandPointer--;
                (field_6547[field_6549++] as
                    | { field_4152: ClientScriptState; hook: HookRequest; field_4153: number }
                    | { field_4152: ClientScriptState; field_4153: number }) = {
                    field_4152: arg0,
                    field_4153: arg1
                };
                if (var2) {
                    field_6539.field_4151.method_3150((arg0.field_3865! as { method_3613: () => unknown }).method_3613());
                }
                return false;
            }
        }
    }
    return true;
};
