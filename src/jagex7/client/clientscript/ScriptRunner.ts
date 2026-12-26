import type { class_15 } from '../../unidentified/class_15';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { FontProvider } from '../draw/FontProvider';
import type { RelationshipManager } from '../logic/social/RelationshipManager';
import type { LoginManager } from '../login/LoginManager';
import type { WorldSwitcher_ } from '../login/WorldSwitcher';
import type { ClanManager } from '../network/packethandlers/ClanManager';
import type { FriendChatManager } from '../network/packethandlers/FriendChatManager';
import type { GameStateManager } from '../GameStateManager';
import type { PlayerGroupManager } from '../network/packethandlers/PlayerGroupManager';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { EntityType } from '../../game/runetek5/scene/EntityType';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { class_116 } from '../../unidentified/class_116';
import { class_25 } from '../../unidentified/class_25';
import { class_36 } from '../../unidentified/class_36';
import { class_90 } from '../../unidentified/class_90';
import { class_50 } from '../../unidentified/class_50';
import { ClientScriptState } from './ClientScriptState';
import { AccountCreation } from './ops/AccountCreation';
import { Audio_ } from './ops/Audio';
import { BugReporting } from './ops/BugReporting';
import { Camera__ } from './ops/Camera';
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
import { Friends_ } from './ops/Friends';
import { Ignores_ } from './ops/Ignores';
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
import { Stats } from './ops/Stats';
import { Strings } from './ops/Strings';
import { Video } from './ops/Video';
import { WebPageOps } from './ops/WebPageOps';
import { WorldMapOps } from './ops/WorldMapOps';
import { WorldSwitcher } from './ops/WorldSwitcher';

// 831 obf: bootstrap.ul.o
let method_5413: (arg0: unknown) => void;
// 831 obf: bootstrap.ul.m
let method_5414: (arg0: { method_2290: () => { getOnLoad: () => unknown }; method_2233: () => number }[]) => void;
// 831 obf: bootstrap.ul.e
let method_5415: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
// 831 obf: bootstrap.ul.K
let method_5416: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
// 831 obf: bootstrap.ul.s
let method_5417: (arg0: HookRequest, arg1: number) => void;
// 831 obf: bootstrap.ul.g
let method_5418: (arg0: {
    // 831 obf: bootstrap._xq
    method_2165: () => number;

    // 831 obf: bootstrap._xr
    method_2166: () => number;

    // 831 obf: bootstrap._xs
    method_2167: () => number;
}) => ClientScriptState;
// 831 obf: bootstrap.ul.I
let method_5419: (
    arg0: {
        // 831 obf: bootstrap._xk
        method_2162: () => unknown;

        // 831 obf: bootstrap._xm
        method_2163: () => unknown;

        // 831 obf: bootstrap._xo
        method_2164: () => unknown;

        // 831 obf: bootstrap._xh
        method_2160: () => unknown;

        // 831 obf: bootstrap._xj
        method_2161: () => unknown;
    },
    arg1: number,
    arg2: ClientScriptState
) => void;
// 831 obf: bootstrap.ul.B
let method_5420: (arg0: ClientScriptState, arg1: number) => void;

// Candidate method: _te = runTriggerPathingEntity

// 831 obf: bootstrap.ul.D
const field_7167 = false;
// 831 obf: bootstrap.ul.J
let field_7168: {
    // 831 obf: bootstrap._cpq
    interfaceManager: {
        method_1807: () => { method_1815: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2316: unknown } };
        method_1808: unknown;
    };
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
    // 831 obf: bootstrap._il
    field_1946: unknown;
    // 831 obf: bootstrap._cmz
    field_4143: unknown;
    // 831 obf: bootstrap._cmd
    field_2697: unknown;
    // 831 obf: bootstrap._cni
    field_2324: unknown;
    // 831 obf: bootstrap._cnf
    field_2815: unknown;
    // 831 obf: bootstrap._cnm
    field_4211: unknown;
    // 831 obf: bootstrap._cls
    field_2884: unknown;
    // 831 obf: bootstrap._cjn
    field_3591: unknown;
    // 831 obf: bootstrap._cmi
    field_4236: {
        service: () => void;
        method_2176: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        getByID: (arg0: unknown) => unknown;
    };

    // 831 obf: bootstrap._qm
    method_1997: () => unknown;
    // 831 obf: bootstrap._cnc
    field_2816: typeof PlayerGroupManager;
    // 831 obf: bootstrap._cpl
    field_4063: {
        method_3868: () => unknown;
        method_3869: (arg0: unknown, arg1: unknown) => void;
        method_3871: (arg0: unknown, arg1: number) => void;
        method_3872: (arg0: unknown) => void;
        method_3870: (arg0: unknown) => void;
    };

    // 831 obf: bootstrap._cqj
    method_4019: (arg0: { field_387: unknown }, arg1: string) => void;
};
// 831 obf: bootstrap.ul.k
let field_7169: ReturnType<typeof field_7168.interfaceManager.method_1807>;
// 831 obf: bootstrap.ul.C
const field_7170 = 2e5;
// 831 obf: bootstrap.ul.v
const field_7171 = field_7170 * 10;
// 831 obf: bootstrap.ul.c
let field_7172 = 0;

// 831 obf: bootstrap.ul.H
let field_7173: {
    // 831 obf: bootstrap._qwb
    opcode: unknown;

    // 831 obf: bootstrap._bcq
    execute: (arg0: ClientScriptState) => unknown;
};
// 831 obf: bootstrap.ul.G
const field_7174 = new Array<ClientScriptState>(100);
// 831 obf: bootstrap.ul.q
let field_7175 = 0;
// 831 obf: bootstrap.ul.Q
let field_7176 = new Array<{ field_4347: ClientScriptState; hook: HookRequest; field_4348: number }>(100);
// 831 obf: bootstrap.ul.O
let field_7177 = new Array<{ field_4347: ClientScriptState; field_4348: number; hook: HookRequest }>(100);
// 831 obf: bootstrap.ul.M
let field_7178 = 0;

// 831 obf: bootstrap.ul.A
let field_7180 = new Array<unknown>(100);
// 831 obf: bootstrap.ul.N
let field_7181 = new Array<unknown>(100);
// 831 obf: bootstrap.ul.x
let field_7182 = 0;
// 831 obf: bootstrap.ul.j
let field_7183 = new Array<{ hook: HookRequest; field_4348: number }>(100);
// 831 obf: bootstrap.ul.S
let field_7184 = new Array<{ hook: HookRequest; field_4348: number }>(100);
// 831 obf: bootstrap.ul.R
let field_7185 = 0;
// 831 obf: bootstrap.ul.n
let field_7186 = new Array<{ field_4349: unknown; field_4350: unknown; field_4351: unknown }>(100);
// 831 obf: bootstrap.ul.z
const field_7187 = new Array<{ field_4349: unknown; field_4350: unknown; field_4351: unknown }>(100);
// 831 obf: bootstrap.ul.y
let field_7188 = 0;
// 831 obf: bootstrap.ul.L
let field_7189 = new Array<{ field_4349: unknown; field_4350: unknown; field_4351: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 831 obf: bootstrap.ul.h
const field_7190 = new Array<{ field_4349: unknown; field_4350: unknown; field_4351: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 831 obf: bootstrap.ul.i
let field_7191 = 0;

// 831 obf: bootstrap.ul.t
const method_5421 = (arg0: unknown, arg1: number): boolean => {
    for (let var1 = 0; var1 < field_7178; var1++) {
        const var2 = field_7176[var1].field_4347;
        if ((var2.field_2723! as { method_2160: () => unknown }).method_2160() === arg0 && (var2 as typeof var2 & { field_4352: unknown }).field_4352 === arg1) {
            return true;
        }
        if (var2.field_4222 !== undefined) {
            if ((var2.field_4222 as { method_2338: () => { scriptID: unknown } }).method_2338().scriptID === arg0 && (var2.field_4222 as { method_2233: () => unknown }).method_2233() === arg1) {
                return true;
            }
        }
    }
    for (let var3 = 0; var3 < field_7185; var3++) {
        if ((field_7183[var3].hook.method_2338() as { scriptID: unknown }).scriptID === arg0 && field_7183[var3].hook.method_2233() === arg1) {
            return true;
        }
    }
    return false;
};

// 831 obf: bootstrap.ul.o
method_5413 = (arg0: unknown): void => {
    const var1 = field_7169.method_1815(arg0, false, field_7168.interfaceManager.method_1808);
    if (var1 !== null) {
        method_5414((var1.method_2316 as () => { method_2290: () => { getOnLoad: () => unknown }; method_2233: () => number }[])());
    } else {
        field_7180[field_7182++] = arg0;
    }
};

// 831 obf: bootstrap.ul.m
method_5414 = (arg0: { method_2290: () => { getOnLoad: () => unknown }; method_2233: () => number }[]): void => {
    for (let var1 = 0; var1 < arg0.length; var1++) {
        const var2 = arg0[var1];
        const var3 = var2.method_2290();
        if (var3 !== undefined) {
            const var4 = var3.getOnLoad();
            if (var4 !== null) {
                const var5 = HookRequest(var4, var2.method_2233(), var2);
                method_5417(var5, field_7171);
            }
        }
    }
};

// 831 obf: bootstrap.ul.e
method_5415 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => {
    const var1 = field_7168.field_4236.method_2176(arg0, arg1, arg2);
    if (var1 === undefined) {
        return;
    }
    if (var1 === null) {
        field_7189[field_7191++] = {
            field_4349: arg0,
            field_4350: arg1,
            field_4351: arg2,
            mouseX: arg3,
            mouseY: arg4
        };
        return;
    }
    const var2 = method_5418(
        var1 as {
            // 831 obf: bootstrap._xq
            method_2165: () => number;

            // 831 obf: bootstrap._xr
            method_2166: () => number;

            // 831 obf: bootstrap._xs
            method_2167: () => number;
        }
    );
    if (arg0 === ClientTriggerType.field_2362 || arg0 === ClientTriggerType.field_2364 || arg0 === ClientTriggerType.field_2363) {
        var2.field_2724[0] = arg1;
        var2.field_2724[1] = arg3;
        var2.field_2724[2] = arg4;
    } else if (arg0 === ClientTriggerType.field_2357 || arg0 === ClientTriggerType.field_2358 || arg0 === ClientTriggerType.field_2359 || arg0 === ClientTriggerType.field_2360 || arg0 === ClientTriggerType.field_2361) {
        var2.field_2724[0] = arg1;
    }

    method_5419(
        var1 as {
            // 831 obf: bootstrap._xk
            method_2162: () => unknown;

            // 831 obf: bootstrap._xm
            method_2163: () => unknown;

            // 831 obf: bootstrap._xo
            method_2164: () => unknown;

            // 831 obf: bootstrap._xh
            method_2160: () => unknown;

            // 831 obf: bootstrap._xj
            method_2161: () => unknown;
        },
        field_7170,
        var2
    );
};

// 831 obf: bootstrap.ul.F
// 831 obf: bootstrap.ul
export class ScriptRunner {
    private constructor() {}

    // 831 obf: bootstrap.ul._si
    static method_3617(): number {
        return field_7172;
    }

    // 831 obf: bootstrap.ul._sj
    static method_3930(): number {
        return field_7178;
    }

    // 831 obf: bootstrap.ul._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cpq
        interfaceManager: {
            method_1807: () => { method_1815: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2316: unknown } };
            method_1808: unknown;
        };
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
        // 831 obf: bootstrap._cmz
        field_4143: typeof ClanManager;
        // 831 obf: bootstrap._cmd
        field_2697: typeof WorldSwitcher_;
        // 831 obf: bootstrap._cni
        field_2324: typeof RelationshipManager;
        // 831 obf: bootstrap._cnf
        field_2815: typeof FriendChatManager;
        // 831 obf: bootstrap._cnm
        field_4211: typeof class_15;
        // 831 obf: bootstrap._cls
        field_2884: typeof FontProvider;
        // 831 obf: bootstrap._cjn
        field_3591: typeof LoginManager;
        // 831 obf: bootstrap._cmi
        field_4236: {
            service: () => void;
            method_2176: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            getByID: (arg0: unknown) => unknown;
        };

        // 831 obf: bootstrap._qm
        method_1997: () => unknown;
        // 831 obf: bootstrap._cnc
        field_2816: typeof PlayerGroupManager;
        // 831 obf: bootstrap._cpl
        field_4063: {
            method_3868: () => unknown;
            method_3869: (arg0: unknown, arg1: unknown) => void;
            method_3871: (arg0: unknown, arg1: number) => void;
            method_3872: (arg0: unknown) => void;
            method_3870: (arg0: unknown) => void;
        };

        // 831 obf: bootstrap._cqj
        method_4019: (arg0: { field_387: unknown }, arg1: string) => void;
    }): void {
        field_7168 = arg0;
        {
            field_7169 = field_7168.interfaceManager.method_1807();
            (AccountCreation.method_21 as ((arg0: typeof field_7168) => void) & typeof AccountCreation.method_21)(field_7168);
            (Audio_.method_21 as ((arg0: typeof field_7168, arg1: typeof GameStateManager) => void) & typeof Audio_.method_21)(
                field_7168,
                field_7168.field_2119
            );
            (BugReporting.method_21 as ((arg0: typeof field_7168) => void) & typeof BugReporting.method_21)(field_7168);
            (Camera__.method_21 as ((arg0: typeof field_7168, arg1: typeof GameStateManager) => void) & typeof Camera__.method_21)(
                field_7168,
                field_7168.field_2119
            );
            (DetailOptions.method_21 as ((arg0: typeof field_7168) => void) & typeof DetailOptions.method_21)(field_7168);
            (Entities.method_21 as ((arg0: typeof field_7168) => void) & typeof Entities.method_21)(field_7168);
            (
                InterfaceComponents.method_21 as ((arg0: typeof field_7168, arg1: typeof field_7169) => void) &
                    typeof InterfaceComponents.method_21
            )(field_7168, field_7169);
            (
                InterfaceCore.method_21 as ((
                    arg0: unknown,
                    arg1: typeof field_7169,
                    arg2: {
                        method_1807: () => { method_1815: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2316: unknown } };
                        method_1808: unknown;
                    }
                ) => void) &
                    typeof InterfaceCore.method_21
            )(field_7168.field_1946, field_7169, field_7168.interfaceManager);
            InterfaceHooks.method_21(field_7168.field_1946, field_7169, field_7168.interfaceManager);
            (
                InterfaceMisc.method_21 as ((
                    arg0: typeof field_7168,
                    arg1: typeof field_7169,
                    arg2: {
                        method_1807: () => { method_1815: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2316: unknown } };
                        method_1808: unknown;
                    },
                    arg3: unknown
                ) => void) &
                    typeof InterfaceMisc.method_21
            )(field_7168, field_7169, field_7168.interfaceManager, field_7168.field_4143);
            (MiniMenuOps.method_21 as ((arg0: typeof field_7168) => void) & typeof MiniMenuOps.method_21)(field_7168);
            (Scene.method_21 as ((arg0: typeof field_7168) => void) & typeof Scene.method_21)(field_7168);
            (Video.method_21 as ((arg0: typeof field_7168) => void) & typeof Video.method_21)(field_7168);
            (WorldMapOps.method_21 as ((arg0: typeof field_7168) => void) & typeof WorldMapOps.method_21)(field_7168);
        }
        const var1 = Maths;
        (Chat.method_21 as ((arg0: typeof field_7168) => void) & typeof Chat.method_21)(field_7168);
        (Clans.method_21 as ((arg0: typeof field_7168, arg1: unknown) => void) & typeof Clans.method_21)(field_7168, field_7168.field_4143);
        (
            ClientStateOps.method_21 as ((arg0: typeof field_7168, arg1: typeof GameStateManager, arg2: unknown) => void) &
                typeof ClientStateOps.method_21
        )(field_7168, field_7168.field_2119, field_7168.field_2697);
        (Core.method_21 as ((arg0: typeof field_7168) => void) & typeof Core.method_21)(field_7168);
        (class_116.method_21 as ((arg0: unknown) => void) & typeof class_116.method_21)(
            field_7168.field_1946 as {
                method_1483: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_3618: () => unknown; method_3619: (arg0: unknown) => unknown }
                    | {
                          method_3620: () => unknown;
                          method_3618: () => unknown;
                          method_3619: (arg0: unknown) => unknown;
                          method_3621: (arg0: unknown) => unknown;
                      }
                    | { method_3618: () => unknown; method_3622: (arg0: unknown) => unknown }
                    | { method_3623: () => unknown }
                    | { method_3618: () => unknown; method_3624: (arg0: unknown) => unknown }
                    | { method_3620: () => unknown; method_3618: () => unknown; method_3624: (arg0: unknown) => unknown };
            }
        );
        (ConfigMapElement.method_21 as ((arg0: typeof field_7168) => void) & typeof ConfigMapElement.method_21)(field_7168);
        (ConfigMisc.method_21 as ((arg0: unknown) => void) & typeof ConfigMisc.method_21)(
            field_7168.field_1946 as {
                method_1483: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_2705: () => unknown; method_2706: () => unknown; method_2707: () => unknown }
                    | { method_2159: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_2666: () => unknown }
                    | { method_2708: () => unknown; method_2709: () => unknown; method_2710: () => unknown };
            }
        );
        (
            ConfigObjects.method_21 as ((arg0: typeof field_7168, arg1: unknown, arg2: typeof GameStateManager) => void) &
                typeof ConfigObjects.method_21
        )(
            field_7168,
            field_7168.field_1946 as {
                method_1483: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | {
                          getName: () => unknown;
                          method_2486: () => unknown;
                          method_2487: () => unknown;
                          method_2553: () => unknown;
                          method_2554: () => unknown;
                          getID: () => unknown;
                          method_2555: () => unknown;
                          method_2556: () => unknown;
                          method_3274: () => unknown;
                          method_3271: () => unknown;
                          method_3272: () => unknown;
                          method_3273: () => unknown;
                          isMembers: () => unknown;
                          method_3264: () => unknown;
                          method_3268: () => unknown;
                          method_3269: () => unknown;
                          method_2405: () => unknown;
                      }
                    | { method_3258: () => unknown }
                    | { method_3260: () => unknown }
                    | { method_2159: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_2705: () => unknown; method_2706: () => unknown; method_2707: () => unknown }
                    | { method_3262: (arg0: unknown) => unknown };
                method_3520: () => unknown;
            },
            field_7168.field_2119
        );
        (ConfigQuests.method_21 as ((arg0: typeof field_7168, arg1: unknown) => void) & typeof ConfigQuests.method_21)(
            field_7168,
            field_7168.field_1946
        );
        (DateAndTime.method_21 as ((arg0: typeof field_7168) => void) & typeof DateAndTime.method_21)(field_7168);
        (Debug.method_21 as ((arg0: typeof field_7168) => void) & typeof Debug.method_21)(field_7168);
        (class_25.method_21 as ((arg0: typeof field_7168) => void) & typeof class_25.method_21)(field_7168);
        (Friends_.method_21 as ((arg0: typeof field_7168, arg1: unknown) => void) & typeof Friends_.method_21)(
            field_7168,
            field_7168.field_2324
        );
        (FriendChat.method_21 as ((arg0: typeof field_7168, arg1: unknown) => void) & typeof FriendChat.method_21)(
            field_7168,
            field_7168.field_2815
        );
        (Ignores_.method_21 as ((arg0: typeof field_7168, arg1: unknown) => void) & typeof Ignores_.method_21)(
            field_7168,
            field_7168.field_2324
        );
        (Inventories.method_21 as ((arg0: typeof field_7168) => void) & typeof Inventories.method_21)(field_7168);
        class_50.method_21(field_7168);
        (Login.method_21 as ((arg0: typeof field_7168) => void) & typeof Login.method_21)(field_7168);
        (MiscOps.method_21 as ((arg0: typeof field_7168) => void) & typeof MiscOps.method_21)(field_7168);
        (PlayerGroups.method_21 as ((arg0: typeof field_7168) => void) & typeof PlayerGroups.method_21)(field_7168);
        (class_36.method_21 as ((arg0: typeof field_7168) => void) & typeof class_36.method_21)(field_7168);
        (Stats.method_21 as ((arg0: typeof field_7168) => void) & typeof Stats.method_21)(field_7168);
        (class_90.method_21 as ((arg0: typeof field_7168, arg1: unknown) => void) & typeof class_90.method_21)(
            field_7168,
            field_7168.field_4211
        );
        (Strings.method_21 as ((arg0: typeof field_7168, arg1: unknown) => void) & typeof Strings.method_21)(
            field_7168,
            field_7168.field_2884
        );
        (WebPageOps.method_21 as ((arg0: typeof field_7168) => void) & typeof WebPageOps.method_21)(field_7168);
        (WorldSwitcher.method_21 as ((arg0: typeof field_7168, arg1: unknown, arg2: unknown) => void) & typeof WorldSwitcher.method_21)(
            field_7168,
            field_7168.field_2697,
            field_7168.field_3591
        );
    }

    // 831 obf: bootstrap.ul._sg
    static method_434(): void {
        field_7168.field_4236.service();
        let var1 = field_7176;
        field_7176 = field_7177;
        field_7177 = var1;
        let var2 = field_7178;
        field_7178 = 0;
        for (let var3 = 0; var3 < var2; var3++) {
            method_5420(field_7177[var3].field_4347, field_7177[var3].field_4348);
        }
        var1 = field_7180 as { field_4347: ClientScriptState; hook: HookRequest; field_4348: number }[];
        field_7180 = field_7181;
        field_7181 = var1;
        var2 = field_7182;
        field_7182 = 0;
        for (let var4 = 0; var4 < var2; var4++) {
            method_5413(field_7181[var4]);
        }
        var1 = field_7183 as { field_4347: ClientScriptState; hook: HookRequest; field_4348: number }[];
        field_7183 = field_7184;
        field_7184 = var1;
        var2 = field_7185;
        field_7185 = 0;
        for (let var5 = 0; var5 < var2; var5++) {
            method_5417(field_7184[var5].hook, field_7184[var5].field_4348);
        }
        (var1 as
            | { field_4347: ClientScriptState; hook: HookRequest; field_4348: number }[]
            | { field_4349: unknown; field_4350: unknown; field_4351: unknown }[]) = field_7186;
        field_7186 = field_7187;
        var2 = field_7188;
        field_7188 = 0;
        for (let var6 = 0; var6 < var2; var6++) {
            method_5416(field_7187[var6].field_4349, field_7187[var6].field_4350, field_7187[var6].field_4351);
        }
        (var1 as
            | { field_4347: ClientScriptState; hook: HookRequest; field_4348: number }[]
            | { field_4349: unknown; field_4350: unknown; field_4351: unknown; mouseX: unknown; mouseY: unknown }[]) = field_7189;
        field_7189 = field_7190;
        var2 = field_7191;
        field_7191 = 0;
        for (let var7 = 0; var7 < var2; var7++) {
            method_5415(
                field_7189[var7].field_4349,
                field_7189[var7].field_4350,
                field_7189[var7].field_4351,
                field_7189[var7].mouseX,
                field_7189[var7].mouseY
            );
        }
    }

    // 831 obf: bootstrap.ul._sl
    static readonly method_4020: (arg0: unknown, arg1: number) => boolean = method_5421;

    // 831 obf: bootstrap.ul._sn
    static method_2947(arg0: {
        // 831 obf: bootstrap._kiz
        method_2338: () => { scriptID: unknown };

        // 831 obf: bootstrap._ghq
        method_2233: () => number;

        // 831 obf: bootstrap._kje
        method_2342: () => number;

        // 831 obf: bootstrap._kjg
        method_2343: () => number;

        // 831 obf: bootstrap._kjd
        method_2341: () => unknown;

        // 831 obf: bootstrap._kjh
        method_2344: () => number;

        // 831 obf: bootstrap._kjj
        method_2345: () => unknown;

        // 831 obf: bootstrap._kjk
        method_2346: () => unknown;

        // 831 obf: bootstrap._kjl
        method_2347: () => unknown;

        // 831 obf: bootstrap._kjn
        method_2348: () => number;

        // 831 obf: bootstrap._kjo
        method_2349: () => number;

        // 831 obf: bootstrap._kjp
        method_2350: () => unknown;

        // 831 obf: bootstrap._kjr
        method_2351: () => unknown;
    }): void {
        if (method_5421(arg0.method_2338().scriptID, arg0.method_2233())) {
            return;
        }
        (method_5417 as ((arg0_2: typeof arg0, arg1: number) => void) & typeof method_5417)(arg0, field_7170);
    }

    // 831 obf: bootstrap.ul._sp
    static readonly method_1814: (arg0: unknown) => void = method_5413;

    // 831 obf: bootstrap.ul._su
    static readonly method_4021: (arg0: { method_2290: () => { getOnLoad: () => unknown }; method_2233: () => number }[]) => void =
        method_5414;

    // 831 obf: bootstrap.ul._tc
    static readonly method_2424: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void = method_5415;

    // 831 obf: bootstrap.ul.d
    // 831 obf: bootstrap.ul._te
    static method_3350(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._fxa
            method_181: () => number;

            // 831 obf: bootstrap._wjm
            method_1747: () => unknown;
        },
        arg4: unknown
    ): undefined {
        const var1 = field_7168.field_4236.method_2176(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_7178 > 0) {
            return;
        }
        const var2 = method_5418(
            var1 as {
                // 831 obf: bootstrap._xq
                method_2165: () => number;

                // 831 obf: bootstrap._xr
                method_2166: () => number;

                // 831 obf: bootstrap._xs
                method_2167: () => number;
            }
        ) as ClientScriptState & {
            field_4352: unknown;
        };
        var2.field_4352 = arg4;
        (var2.field_3417 as
            | {
                  // 831 obf: bootstrap._fxa
                  method_181: () => number;

                  // 831 obf: bootstrap._wjm
                  method_1747: () => unknown;
              }
            | undefined) = arg3;
        if (arg0 === ClientTriggerType.field_2370) {
            var2.field_2724[0] = arg4;
        }
        method_5419(
            var1 as {
                // 831 obf: bootstrap._xk
                method_2162: () => unknown;

                // 831 obf: bootstrap._xm
                method_2163: () => unknown;

                // 831 obf: bootstrap._xo
                method_2164: () => unknown;

                // 831 obf: bootstrap._xh
                method_2160: () => unknown;

                // 831 obf: bootstrap._xj
                method_2161: () => unknown;
            },
            field_7170,
            var2
        );
    }

    // 831 obf: bootstrap.ul.b
    // 831 obf: bootstrap.ul._ti
    static method_3885(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._bgb
            getID: () => unknown;
        }
    ): undefined {
        const var1 = field_7168.field_4236.method_2176(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_7178 > 0) {
            return;
        }
        const var2 = method_5418(
            var1 as {
                // 831 obf: bootstrap._xq
                method_2165: () => number;

                // 831 obf: bootstrap._xr
                method_2166: () => number;

                // 831 obf: bootstrap._xs
                method_2167: () => number;
            }
        ) as ClientScriptState & {
            field_4352: unknown;
        };
        var2.field_4352 = arg3.getID();
        (var2.field_3418 as {
            // 831 obf: bootstrap._bgb
            getID: () => unknown;
        } | null) = arg3;
        method_5419(
            var1 as {
                // 831 obf: bootstrap._xk
                method_2162: () => unknown;

                // 831 obf: bootstrap._xm
                method_2163: () => unknown;

                // 831 obf: bootstrap._xo
                method_2164: () => unknown;

                // 831 obf: bootstrap._xh
                method_2160: () => unknown;

                // 831 obf: bootstrap._xj
                method_2161: () => unknown;
            },
            field_7170,
            var2
        );
    }

    // 831 obf: bootstrap.ul.a
    // 831 obf: bootstrap.ul._tk
    static method_1914(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._ico
            method_2476: (arg0: number) => { field_2940: unknown };
        }
    ): undefined {
        const var1 = field_7168.field_4236.method_2176(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_7178 > 0) {
            return;
        }
        const var2 = method_5418(
            var1 as {
                // 831 obf: bootstrap._xq
                method_2165: () => number;

                // 831 obf: bootstrap._xr
                method_2166: () => number;

                // 831 obf: bootstrap._xs
                method_2167: () => number;
            }
        ) as ClientScriptState & {
            field_4352: unknown;
        };
        var2.field_4352 = arg3.method_2476(0).field_2940;
        (var2.field_3419 as {
            // 831 obf: bootstrap._ico
            method_2476: (arg0: number) => { field_2940: unknown };
        } | null) = arg3;
        method_5419(
            var1 as {
                // 831 obf: bootstrap._xk
                method_2162: () => unknown;

                // 831 obf: bootstrap._xm
                method_2163: () => unknown;

                // 831 obf: bootstrap._xo
                method_2164: () => unknown;

                // 831 obf: bootstrap._xh
                method_2160: () => unknown;

                // 831 obf: bootstrap._xj
                method_2161: () => unknown;
            },
            field_7170,
            var2
        );
    }

    // 831 obf: bootstrap.ul._tu
    static method_3926(arg0: unknown, arg1: unknown, arg2: unknown): undefined {
        const var1 = field_7168.field_4236.method_2176(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null) {
            field_7186[field_7188++] = {
                field_4349: arg0,
                field_4350: arg1,
                field_4351: arg2
            };
            return;
        }
        const var2 = method_5418(
            var1 as {
                // 831 obf: bootstrap._xq
                method_2165: () => number;

                // 831 obf: bootstrap._xr
                method_2166: () => number;

                // 831 obf: bootstrap._xs
                method_2167: () => number;
            }
        ) as ClientScriptState & {
            field_4352: number;
        };
        var2.field_4352 = -1;
        method_5419(
            var1 as {
                // 831 obf: bootstrap._xk
                method_2162: () => unknown;

                // 831 obf: bootstrap._xm
                method_2163: () => unknown;

                // 831 obf: bootstrap._xo
                method_2164: () => unknown;

                // 831 obf: bootstrap._xh
                method_2160: () => unknown;

                // 831 obf: bootstrap._xj
                method_2161: () => unknown;
            },
            field_7170,
            var2
        );
    }
}

// 831 obf: bootstrap.ul.K
method_5416 = ScriptRunner.method_3926;

// 831 obf: bootstrap.ul.s
method_5417 = (arg0: HookRequest, arg1: number) => {
    const var1 = arg0.method_2338();
    const var2 = field_7168.field_4236.getByID((var1 as { scriptID: unknown }).scriptID);
    if (var2 === undefined) {
        return;
    }
    if (var2 === null || field_7178 > 0) {
        field_7183[field_7185++] = {
            hook: arg0,
            field_4348: arg1
        };
        return;
    }
    const var3 = method_5418(
        var2 as {
            // 831 obf: bootstrap._xq
            method_2165: () => number;

            // 831 obf: bootstrap._xr
            method_2166: () => number;

            // 831 obf: bootstrap._xs
            method_2167: () => number;
        }
    ) as ClientScriptState & {
        field_4352: number;
    };
    var3.field_4352 = arg0.method_2233();
    let var4 = 0;
    let var5 = 0;
    let var6 = 0;
    for (let var7 = 0; var7 < (var1 as { field_2766: { length: number } }).field_2766.length; var7++) {
        if ((var1 as { field_2766: { isInteger: unknown }[] }).field_2766[var7].isInteger) {
            let var8 = (var1 as { field_2766: { value: number }[] }).field_2766[var7].value;
            if (var8 === -0x7fffffff) {
                var8 = arg0.method_2342();
            }
            if (var8 === -0x7ffffffe) {
                var8 = arg0.method_2343();
            }
            if (var8 === -0x7ffffffd) {
                const var9 = arg0.method_2341() as {
                    // 831 obf: bootstrap._hlm
                    method_1735: () => number;

                    // 831 obf: bootstrap._hlo
                    getStaticID: () => number;
                };
                if (var9 === null) {
                    var8 = -1;
                } else {
                    var8 = var9.method_1735();
                }
            }
            if (var8 === -0x7ffffffc) {
                var8 = arg0.method_2344();
            }
            if (var8 === -0x7ffffffb) {
                const var10 = arg0.method_2341() as {
                    // 831 obf: bootstrap._hlm
                    method_1735: () => number;

                    // 831 obf: bootstrap._hlo
                    getStaticID: () => number;
                };
                if (var10 === null) {
                    var8 = -1;
                } else {
                    var8 = var10.getStaticID();
                }
            }
            if (var8 === -0x7ffffffa) {
                const var11 = arg0.method_2345() as {
                    // 831 obf: bootstrap._hlm
                    method_1735: () => number;

                    // 831 obf: bootstrap._hlo
                    getStaticID: () => number;
                };
                if (var11 === null) {
                    var8 = -1;
                } else {
                    var8 = var11.method_1735();
                }
            }
            if (var8 === -0x7ffffff9) {
                const var12 = arg0.method_2345() as {
                    // 831 obf: bootstrap._hlm
                    method_1735: () => number;

                    // 831 obf: bootstrap._hlo
                    getStaticID: () => number;
                };
                if (var12 === null) {
                    var8 = -1;
                } else {
                    var8 = var12.getStaticID();
                }
            }
            if (var8 === -0x7ffffff8) {
                var8 = arg0.method_2346() as number;
            }
            if (var8 === -0x7ffffff7) {
                var8 = arg0.method_2347() as number;
            }
            if (var8 === -0x7ffffff6) {
                var8 = arg0.method_2348();
            }
            if (var8 === -0x7ffffff5) {
                var8 = arg0.method_2349();
            }
            var3.field_2724[var4++] = var8;
        } else if ((var1 as { field_2766: { isObject: unknown }[] }).field_2766[var7].isObject) {
            let var13 = (var1 as { field_2766: { value: number }[] }).field_2766[var7].value;
            if ((var13 as number | string) === 'event_opbase') {
                var13 = arg0.method_2350() as number;
            }
            var3.field_2725[var5++] = var13;
        } else if ((var1 as { field_2766: { isLong: unknown }[] }).field_2766[var7].isLong) {
            const var14 = (var1 as { field_2766: { value: number }[] }).field_2766[var7].value;
            var3.field_2726[var6++] = var14;
        }
    }
    (var3.field_4222 as HookRequest | undefined) = arg0;
    var3.field_2814 = arg0.method_2351() as number;
    method_5419(
        var2 as {
            // 831 obf: bootstrap._xk
            method_2162: () => unknown;

            // 831 obf: bootstrap._xm
            method_2163: () => unknown;

            // 831 obf: bootstrap._xo
            method_2164: () => unknown;

            // 831 obf: bootstrap._xh
            method_2160: () => unknown;

            // 831 obf: bootstrap._xj
            method_2161: () => unknown;
        },
        arg1,
        var3
    );
};

// 831 obf: bootstrap.ul.g
method_5418 = (arg0) => {
    let var1: ClientScriptState & { method_1007: () => void };

    if (field_7175 > 0) {
        const var2 = field_7174[--field_7175];
        delete field_7174[field_7175];
        var2.field_2724.length = arg0.method_2165();
        var2.field_2725.length = arg0.method_2166();
        var2.field_2726.length = arg0.method_2167();
        return var2;
    } else {
        var1 = ClientScriptState(field_7168.interfaceManager, arg0) as ClientScriptState & {
            method_1007: () => void;
        };
        var1.method_1007 = (): void => {
            field_7174[field_7175++] = var1;
            var1.field_2724.length = 0;
            var1.field_2725.length = 0;
            var1.field_2726.length = 0;
        };
        return var1;
    }
};

// 831 obf: bootstrap.ul.I
method_5419 = (arg0, arg1: number, arg2: ClientScriptState): void => {
    arg2.field_640 = 0;
    arg2.field_642 = 0;
    arg2.commandPointer = -1;
    (arg2.field_2723 as {
        // 831 obf: bootstrap._xk
        method_2162: () => unknown;

        // 831 obf: bootstrap._xm
        method_2163: () => unknown;

        // 831 obf: bootstrap._xo
        method_2164: () => unknown;

        // 831 obf: bootstrap._xh
        method_2160: () => unknown;

        // 831 obf: bootstrap._xj
        method_2161: () => unknown;
    } | null) = arg0;
    arg2.field_2728 = arg0.method_2162();
    arg2.intOperands = arg0.method_2163();
    arg2.objectOperands = arg0.method_2164();
    arg2.gosubFrameCursor = 0;
    arg2.primaryVarDomains.length = 0;
    arg2.primaryVarDomains[VarDomainType.field_295.serialID] = field_7168.method_1997();
    arg2.primaryVarDomains[VarDomainType.field_2127.serialID] = field_7168.field_2119.method_3608();
    arg2.primaryVarDomains[VarDomainType.field_2128.serialID] = field_7168.field_2119.method_3601();
    arg2.primaryVarDomains[VarDomainType.field_2071.serialID] = field_7168.field_2816.method_3789();
    if (arg2.activeClanSettings !== undefined) {
        arg2.primaryVarDomains[VarDomainType.field_2129.serialID] = arg2.activeClanSettings;
    }
    if (arg2.field_3417 !== undefined) {
        if ((arg2.field_3417 as { method_181: () => number }).method_181() === EntityType.field_292) {
            arg2.primaryVarDomains[VarDomainType.field_292.serialID] = (arg2.field_3417 as { method_1747: () => unknown }).method_1747();
        } else if ((arg2.field_3417 as { method_181: () => number }).method_181() === EntityType.field_295) {
            arg2.secondaryVarDomains[VarDomainType.field_295.serialID] = (arg2.field_3417 as { method_1747: () => unknown }).method_1747();
        }
    }
    {
        if (field_7168.field_4063.method_3868()) {
            field_7168.field_4063.method_3869(
                (arg2.field_2723! as { method_2160: () => unknown }).method_2160(),
                (arg2.field_2723! as { method_2161: () => unknown }).method_2161()
            );
        }
    }
    method_5420(arg2, arg1);
};

// 831 obf: bootstrap.ul.B
method_5420 = (arg0: ClientScriptState, arg1: number): void => {
    let var1 = true;
    try {
        if (!method_5425(arg0, arg1)) {
            var1 = false;
        }
    } catch ($ex) {
        {
            let var2 = '' + (arg0.field_2723! as { method_2160: () => string }).method_2160() + ' ';
            for (let var3 = arg0.gosubFrameCursor - 1; var3 >= 0; var3--) {
                var2 += ' ' + (arg0.gosubFrames[var3] as { field_2723: { method_2160: () => string } }).field_2723.method_2160();
            }
            var2 += ' ' + field_7173.opcode;
            const var4 = ($ex as { field_387: unknown }).field_387 === undefined ? $ex : ($ex as { field_387: string }).field_387;
            if (var4 !== undefined) {
                var2 += ': ' + var4 + '\n';
            }
            field_7168.method_4019($ex as { field_387: unknown }, var2);
        }
    } finally {
        if (var1) {
            (arg0 as typeof arg0 & { method_1007: () => void }).method_1007();
        }
    }
};

// 831 obf: bootstrap.ul.E
const method_5425 = (arg0: ClientScriptState, arg1: number): boolean => {
    let var1: number | undefined = undefined;

    let var2 = false;
    {
        var2 = field_7168.field_4063.method_3868() as boolean;
    }
    if (var2) {
        var1 = Date.now();
    }
    field_7172 = 0;
    while (true) {
        field_7172++;
        if (field_7172 > arg1) {
            throw new Error('11 ');
        }
        field_7173 = (
            arg0.field_2728 as Array<{
                // 831 obf: bootstrap._qwb
                opcode: unknown;

                // 831 obf: bootstrap._bcq
                execute: (arg0: ClientScriptState) => unknown;
            }>
        )[++arg0.commandPointer];
        if ((arg0.intOperands as number[])[arg0.commandPointer] === 1) {
            arg0.dotCommand = true;
        } else {
            arg0.dotCommand = false;
        }
        if (field_7173 === ClientScriptOpCode._return && arg0.gosubFrameCursor === 0) {
            if (var2) {
                field_7168.field_4063.method_3871((arg0.field_2723! as { method_2160: () => unknown }).method_2160(), Date.now() - var1!);
            }
            return true;
        }
        if (field_7173.execute === undefined) {
            return true;
        } else {
            if (var2) {
                field_7168.field_4063.method_3872(field_7173.opcode);
            }
            if (field_7173.execute(arg0)) {
                arg0.commandPointer--;
                (field_7176[field_7178++] as
                    | { field_4347: ClientScriptState; hook: HookRequest; field_4348: number }
                    | { field_4347: ClientScriptState; field_4348: number }) = {
                    field_4347: arg0,
                    field_4348: arg1
                };
                if (var2) {
                    field_7168.field_4063.method_3870((arg0.field_2723! as { method_2160: () => unknown }).method_2160());
                }
                return false;
            }
        }
    }
    return true;
};
