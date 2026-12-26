import type { class_161 } from '../../unidentified/class_161';
import type { class_61 } from '../../unidentified/class_61';
import type { class_69 } from '../../unidentified/class_69';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { FontProvider } from '../draw/FontProvider';
import type { RelationshipManager } from '../logic/social/RelationshipManager';
import type { LoginManager } from '../login/LoginManager';
import type { WorldSwitcher } from '../login/WorldSwitcher';
import type { GameStateManager } from '../GameStateManager';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { EntityType } from '../../game/runetek5/scene/EntityType';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { class_127 } from '../../unidentified/class_127';
import { class_95 } from '../../unidentified/class_95';
import { class_45 } from '../../unidentified/class_45';
import { class_93 } from '../../unidentified/class_93';
import { class_168 } from '../../unidentified/class_168';
import { class_150 } from '../../unidentified/class_150';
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
import { Inventories_ } from './ops/Inventories';
import { Login } from './ops/Login';
import { MiniMenuOps } from './ops/MiniMenuOps';
import { MiscOps } from './ops/MiscOps';
import { Scene } from './ops/Scene';
import { Stats } from './ops/Stats';
import { Strings } from './ops/Strings';
import { Video } from './ops/Video';
import { WebPageOps } from './ops/WebPageOps';
import { WorldMapOps } from './ops/WorldMapOps';
import { WorldSwitcher_ } from './ops/WorldSwitcher';

// 780 obf: bootstrap.bol.x
let method_5028: (arg0: unknown) => void;
// 780 obf: bootstrap.bol.v
let method_5029: (arg0: { method_1745: () => { method_1566: () => unknown }; method_1489: () => number }[]) => void;
// 780 obf: bootstrap.bol.p
let method_5030: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
// 780 obf: bootstrap.bol.e
let method_5031: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
// 780 obf: bootstrap.bol.m
let method_5032: (arg0: HookRequest, arg1: number) => void;
// 780 obf: bootstrap.bol.d
let method_5033: (arg0: {
    // 780 obf: bootstrap._ww
    method_3135: () => number;

    // 780 obf: bootstrap._xb
    method_3136: () => number;

    // 780 obf: bootstrap._xf
    method_3137: () => number;
}) => class_168;
// 780 obf: bootstrap.bol.I
let method_5034: (
    arg0: {
        // 780 obf: bootstrap._ws
        method_3132: () => unknown;

        // 780 obf: bootstrap._wt
        method_3133: () => unknown;

        // 780 obf: bootstrap._wv
        method_3134: () => unknown;

        // 780 obf: bootstrap._wn
        method_3131: () => unknown;

        // 780 obf: bootstrap._wr
        method_2834: () => unknown;
    },
    arg1: number,
    arg2: class_168
) => void;
// 780 obf: bootstrap.bol.A
let method_5035: (arg0: class_168, arg1: number) => void;

// Candidate method: _si = runTriggerPathingEntity

// 780 obf: bootstrap.bol.D
const field_6451 = false;
// 780 obf: bootstrap.bol.a
let field_6452: {
    // 780 obf: bootstrap._cku
    field_3094: {
        method_2701: () => { method_2668: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2661: unknown } };
        method_2752: unknown;
    };
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;
    // 780 obf: bootstrap._clv
    field_3669: unknown;
    // 780 obf: bootstrap._ckw
    field_3667: unknown;
    // 780 obf: bootstrap._ib
    field_1427: unknown;
    // 780 obf: bootstrap._cmc
    field_3137: unknown;
    // 780 obf: bootstrap._cly
    field_3668: unknown;
    // 780 obf: bootstrap._cmh
    field_3138: unknown;
    // 780 obf: bootstrap._cki
    field_3046: unknown;
    // 780 obf: bootstrap._cia
    field_3755: unknown;
    // 780 obf: bootstrap._cla
    field_3135: {
        method_452: () => void;
        method_3571: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        getByID: (arg0: unknown) => unknown;
    };

    // 780 obf: bootstrap._pz
    method_1919: () => unknown;
    // 780 obf: bootstrap._cnp
    field_3830: {
        method_3784: () => unknown;
        method_3785: (arg0: unknown, arg1: unknown) => void;
        method_3786: (arg0: unknown, arg1: number) => void;
        method_3787: (arg0: unknown) => void;
        method_3788: (arg0: unknown) => void;
    };

    // 780 obf: bootstrap._cof
    method_3789: (arg0: { message: unknown }, arg1: string) => void;
};
// 780 obf: bootstrap.bol.c
let field_6453: ReturnType<typeof field_6452.field_3094.method_2701>;
// 780 obf: bootstrap.bol.C
const field_6454 = 2e5;
// 780 obf: bootstrap.bol.q
const field_6455 = field_6454 * 10;
// 780 obf: bootstrap.bol.b
let field_6456 = 0;

// 780 obf: bootstrap.bol.H
let field_6457: {
    // 780 obf: bootstrap._pwm
    opcode: unknown;

    // 780 obf: bootstrap._bce
    execute: (arg0: class_168) => unknown;
};
// 780 obf: bootstrap.bol.G
const field_6458 = new Array<class_168>(100);
// 780 obf: bootstrap.bol.k
let field_6459 = 0;
// 780 obf: bootstrap.bol.O
let field_6460 = new Array<{ field_3957: class_168; hook: HookRequest; field_3958: number }>(100);
// 780 obf: bootstrap.bol.N
let field_6461 = new Array<{ field_3957: class_168; field_3958: number; hook: HookRequest }>(100);
// 780 obf: bootstrap.bol.L
let field_6462 = 0;

// 780 obf: bootstrap.bol.u
let field_6464 = new Array<unknown>(100);
// 780 obf: bootstrap.bol.M
let field_6465 = new Array<unknown>(100);
// 780 obf: bootstrap.bol.r
let field_6466 = 0;
// 780 obf: bootstrap.bol.h
let field_6467 = new Array<{ hook: HookRequest; field_3958: number }>(100);
// 780 obf: bootstrap.bol.Q
let field_6468 = new Array<{ hook: HookRequest; field_3958: number }>(100);
// 780 obf: bootstrap.bol.P
let field_6469 = 0;
// 780 obf: bootstrap.bol.i
let field_6470 = new Array<{ field_3959: unknown; field_3960: unknown; field_3961: unknown }>(100);
// 780 obf: bootstrap.bol.t
const field_6471 = new Array<{ field_3959: unknown; field_3960: unknown; field_3961: unknown }>(100);
// 780 obf: bootstrap.bol.s
let field_6472 = 0;
// 780 obf: bootstrap.bol.K
let field_6473 = new Array<{ field_3959: unknown; field_3960: unknown; field_3961: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 780 obf: bootstrap.bol.f
const field_6474 = new Array<{ field_3959: unknown; field_3960: unknown; field_3961: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 780 obf: bootstrap.bol.g
let field_6475 = 0;

// 780 obf: bootstrap.bol.z
const method_5036 = (arg0: unknown, arg1: number): boolean => {
    for (let var1 = 0; var1 < field_6462; var1++) {
        const var2 = field_6460[var1].field_3957;
        if ((var2.field_3832! as { method_3131: () => unknown }).method_3131() === arg0 && (var2 as typeof var2 & { field_3962: unknown }).field_3962 === arg1) {
            return true;
        }
        if (var2.field_3954 !== undefined) {
            if ((var2.field_3954 as { method_2486: () => { scriptID: unknown } }).method_2486().scriptID === arg0 && (var2.field_3954 as { method_1489: () => unknown }).method_1489() === arg1) {
                return true;
            }
        }
    }
    for (let var3 = 0; var3 < field_6469; var3++) {
        if ((field_6467[var3].hook.method_2486() as { scriptID: unknown }).scriptID === arg0 && field_6467[var3].hook.method_1489() === arg1) {
            return true;
        }
    }
    return false;
};

// 780 obf: bootstrap.bol.x
method_5028 = (arg0: unknown): void => {
    const var1 = field_6453.method_2668(arg0, false, field_6452.field_3094.method_2752);
    if (var1 !== null) {
        method_5029((var1.method_2661 as () => { method_1745: () => { method_1566: () => unknown }; method_1489: () => number }[])());
    } else {
        field_6464[field_6466++] = arg0;
    }
};

// 780 obf: bootstrap.bol.v
method_5029 = (arg0: { method_1745: () => { method_1566: () => unknown }; method_1489: () => number }[]): void => {
    for (let var1 = 0; var1 < arg0.length; var1++) {
        const var2 = arg0[var1];
        const var3 = var2.method_1745();
        if (var3 !== undefined) {
            const var4 = var3.method_1566();
            if (var4 !== null) {
                const var5 = new HookRequest(var4, var2.method_1489(), var2);
                method_5032(var5, field_6455);
            }
        }
    }
};

// 780 obf: bootstrap.bol.p
method_5030 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => {
    const var1 = field_6452.field_3135.method_3571(arg0, arg1, arg2);
    if (var1 === undefined) {
        return;
    }
    if (var1 === null) {
        field_6473[field_6475++] = {
            field_3959: arg0,
            field_3960: arg1,
            field_3961: arg2,
            mouseX: arg3,
            mouseY: arg4
        };
        return;
    }
    const var2 = method_5033(
        var1 as {
            // 780 obf: bootstrap._ww
            method_3135: () => number;

            // 780 obf: bootstrap._xb
            method_3136: () => number;

            // 780 obf: bootstrap._xf
            method_3137: () => number;
        }
    );
    if (arg0 === ClientTriggerType.field_3107 || arg0 === ClientTriggerType.field_3109 || arg0 === ClientTriggerType.field_3108) {
        var2.field_3833[0] = arg3;
        var2.field_3833[1] = arg4;
    }
    method_5034(
        var1 as {
            // 780 obf: bootstrap._ws
            method_3132: () => unknown;

            // 780 obf: bootstrap._wt
            method_3133: () => unknown;

            // 780 obf: bootstrap._wv
            method_3134: () => unknown;

            // 780 obf: bootstrap._wn
            method_3131: () => unknown;

            // 780 obf: bootstrap._wr
            method_2834: () => unknown;
        },
        field_6454,
        var2
    );
};

// 780 obf: bootstrap.bol.F
// 780 obf: bootstrap.bol
export class ScriptRunner {
    private constructor() {}

    // 780 obf: bootstrap.bol._rq
    static method_3628(): number {
        return field_6456;
    }

    // 780 obf: bootstrap.bol._ru
    static method_3460(): number {
        return field_6462;
    }

    // 780 obf: bootstrap.bol._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cku
        field_3094: {
            method_2701: () => { method_2668: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2661: unknown } };
            method_2752: unknown;
        };
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._clv
        field_3669: typeof class_61;
        // 780 obf: bootstrap._ckw
        field_3667: typeof WorldSwitcher;
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
        // 780 obf: bootstrap._cmc
        field_3137: typeof RelationshipManager;
        // 780 obf: bootstrap._cly
        field_3668: typeof class_69;
        // 780 obf: bootstrap._cmh
        field_3138: typeof class_161;
        // 780 obf: bootstrap._cki
        field_3046: typeof FontProvider;
        // 780 obf: bootstrap._cia
        field_3755: typeof LoginManager;
        // 780 obf: bootstrap._cla
        field_3135: {
            method_452: () => void;
            method_3571: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            getByID: (arg0: unknown) => unknown;
        };

        // 780 obf: bootstrap._pz
        method_1919: () => unknown;
        // 780 obf: bootstrap._cnp
        field_3830: {
            method_3784: () => unknown;
            method_3785: (arg0: unknown, arg1: unknown) => void;
            method_3786: (arg0: unknown, arg1: number) => void;
            method_3787: (arg0: unknown) => void;
            method_3788: (arg0: unknown) => void;
        };

        // 780 obf: bootstrap._cof
        method_3789: (arg0: { message: unknown }, arg1: string) => void;
    }): void {
        field_6452 = arg0;
        field_6453 = field_6452.field_3094.method_2701();
        (AccountCreation.method_7 as ((arg0: typeof field_6452) => void) & typeof AccountCreation.method_7)(field_6452);
        (Audio.method_7 as ((arg0: typeof field_6452, arg1: typeof GameStateManager) => void) & typeof Audio.method_7)(
            field_6452,
            field_6452.field_1459
        );
        class_150.method_7(field_6452);
        (BugReporting.method_7 as ((arg0: typeof field_6452) => void) & typeof BugReporting.method_7)(field_6452);
        (Camera_.method_7 as ((arg0: typeof field_6452, arg1: typeof GameStateManager) => void) & typeof Camera_.method_7)(
            field_6452,
            field_6452.field_1459
        );
        (Chat.method_7 as ((arg0: typeof field_6452) => void) & typeof Chat.method_7)(field_6452);
        (Clans.method_7 as ((arg0: typeof field_6452, arg1: unknown) => void) & typeof Clans.method_7)(field_6452, field_6452.field_3669);
        (
            ClientStateOps.method_7 as ((arg0: typeof field_6452, arg1: typeof GameStateManager, arg2: unknown) => void) &
                typeof ClientStateOps.method_7
        )(field_6452, field_6452.field_1459, field_6452.field_3667);
        (Core.method_7 as ((arg0: typeof field_6452) => void) & typeof Core.method_7)(field_6452);
        (class_93.method_7 as ((arg0: unknown) => void) & typeof class_93.method_7)(
            field_6452.field_1427 as {
                method_1446: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_2088: () => unknown; method_2091: (arg0: unknown) => unknown }
                    | {
                          method_2087: () => unknown;
                          method_2088: () => unknown;
                          method_2091: (arg0: unknown) => unknown;
                          method_2090: (arg0: unknown) => unknown;
                      }
                    | { method_2088: () => unknown; method_2092: (arg0: unknown) => unknown }
                    | { method_2089: () => unknown }
                    | { method_2088: () => unknown; method_2093: (arg0: unknown) => unknown }
                    | { method_2087: () => unknown; method_2088: () => unknown; method_2093: (arg0: unknown) => unknown };
            }
        );
        (ConfigMapElement.method_7 as ((arg0: typeof field_6452) => void) & typeof ConfigMapElement.method_7)(field_6452);
        (ConfigMisc.method_7 as ((arg0: unknown) => void) & typeof ConfigMisc.method_7)(
            field_6452.field_1427 as {
                method_1446: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_1989: () => unknown; method_1987: () => unknown; method_1986: () => unknown }
                    | { method_1805: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_2197: () => unknown; method_2198: () => unknown; method_2196: () => unknown };
            }
        );
        (
            ConfigObjects.method_7 as ((arg0: typeof field_6452, arg1: unknown, arg2: typeof GameStateManager) => void) &
                typeof ConfigObjects.method_7
        )(
            field_6452,
            field_6452.field_1427 as {
                method_1446: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | {
                          getName: () => unknown;
                          method_2008: () => unknown;
                          method_2006: () => unknown;
                          method_2028: () => unknown;
                          method_2027: () => unknown;
                          getID: () => unknown;
                          method_2022: () => unknown;
                          method_2023: () => unknown;
                          method_2024: () => unknown;
                          isMembers: () => unknown;
                          method_2007: () => unknown;
                          method_2013: () => unknown;
                          method_2014: () => unknown;
                          method_2015: () => unknown;
                      }
                    | { method_2000: () => unknown }
                    | { method_2002: () => unknown }
                    | { method_1805: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_1989: () => unknown; method_1987: () => unknown; method_1986: () => unknown }
                    | { method_2004: (arg0: unknown) => unknown };
                method_2258: () => unknown;
            },
            field_6452.field_1459
        );
        (ConfigQuests.method_7 as ((arg0: typeof field_6452, arg1: unknown) => void) & typeof ConfigQuests.method_7)(
            field_6452,
            field_6452.field_1427
        );
        (DateAndTime.method_7 as ((arg0: typeof field_6452) => void) & typeof DateAndTime.method_7)(field_6452);
        (Debug.method_7 as ((arg0: typeof field_6452) => void) & typeof Debug.method_7)(field_6452);
        (DetailOptions.method_7 as ((arg0: typeof field_6452) => void) & typeof DetailOptions.method_7)(field_6452);
        (Entities.method_7 as ((arg0: typeof field_6452) => void) & typeof Entities.method_7)(field_6452);
        (class_127.method_7 as ((arg0: typeof field_6452) => void) & typeof class_127.method_7)(field_6452);
        (Friends.method_7 as ((arg0: typeof field_6452, arg1: unknown) => void) & typeof Friends.method_7)(
            field_6452,
            field_6452.field_3137
        );
        (FriendChat.method_7 as ((arg0: typeof field_6452, arg1: unknown) => void) & typeof FriendChat.method_7)(
            field_6452,
            field_6452.field_3668
        );
        (Ignores.method_7 as ((arg0: typeof field_6452, arg1: unknown) => void) & typeof Ignores.method_7)(
            field_6452,
            field_6452.field_3137
        );
        (
            InterfaceComponents.method_7 as ((arg0: typeof field_6452, arg1: typeof field_6453) => void) &
                typeof InterfaceComponents.method_7
        )(field_6452, field_6453);
        (
            InterfaceCore.method_7 as ((
                arg0: unknown,
                arg1: typeof field_6453,
                arg2: {
                    method_2701: () => { method_2668: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2661: unknown } };
                    method_2752: unknown;
                }
            ) => void) &
                typeof InterfaceCore.method_7
        )(field_6452.field_1427, field_6453, field_6452.field_3094);
        InterfaceHooks.method_7(field_6452.field_1427, field_6453, field_6452.field_3094);
        (
            InterfaceMisc.method_7 as ((
                arg0: typeof field_6452,
                arg1: typeof field_6453,
                arg2: {
                    method_2701: () => { method_2668: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2661: unknown } };
                    method_2752: unknown;
                }
            ) => void) &
                typeof InterfaceMisc.method_7
        )(field_6452, field_6453, field_6452.field_3094);
        (Inventories_.method_7 as ((arg0: typeof field_6452) => void) & typeof Inventories_.method_7)(field_6452);
        (Login.method_7 as ((arg0: typeof field_6452) => void) & typeof Login.method_7)(field_6452);
        (MiniMenuOps.method_7 as ((arg0: typeof field_6452) => void) & typeof MiniMenuOps.method_7)(field_6452);
        (MiscOps.method_7 as ((arg0: typeof field_6452) => void) & typeof MiscOps.method_7)(field_6452);
        (class_95.method_7 as ((arg0: typeof field_6452) => void) & typeof class_95.method_7)(field_6452);
        (Scene.method_7 as ((arg0: typeof field_6452) => void) & typeof Scene.method_7)(field_6452);
        (Stats.method_7 as ((arg0: typeof field_6452) => void) & typeof Stats.method_7)(field_6452);
        (class_45.method_7 as ((arg0: typeof field_6452, arg1: unknown) => void) & typeof class_45.method_7)(
            field_6452,
            field_6452.field_3138
        );
        (Strings.method_7 as ((arg0: typeof field_6452, arg1: unknown) => void) & typeof Strings.method_7)(
            field_6452,
            field_6452.field_3046
        );
        (Video.method_7 as ((arg0: typeof field_6452) => void) & typeof Video.method_7)(field_6452);
        (WebPageOps.method_7 as ((arg0: typeof field_6452) => void) & typeof WebPageOps.method_7)(field_6452);
        (WorldMapOps.method_7 as ((arg0: typeof field_6452) => void) & typeof WorldMapOps.method_7)(field_6452);
        (WorldSwitcher_.method_7 as ((arg0: typeof field_6452, arg1: unknown, arg2: unknown) => void) & typeof WorldSwitcher_.method_7)(
            field_6452,
            field_6452.field_3667,
            field_6452.field_3755
        );
    }

    // 780 obf: bootstrap.bol._rn
    static method_567(): void {
        field_6452.field_3135.method_452();
        let var1 = field_6460;
        field_6460 = field_6461;
        field_6461 = var1;
        let var2 = field_6462;
        field_6462 = 0;
        for (let var3 = 0; var3 < var2; var3++) {
            method_5035(field_6461[var3].field_3957, field_6461[var3].field_3958);
        }
        var1 = field_6464 as { field_3957: class_168; hook: HookRequest; field_3958: number }[];
        field_6464 = field_6465;
        field_6465 = var1;
        var2 = field_6466;
        field_6466 = 0;
        for (let var4 = 0; var4 < var2; var4++) {
            method_5028(field_6465[var4]);
        }
        var1 = field_6467 as { field_3957: class_168; hook: HookRequest; field_3958: number }[];
        field_6467 = field_6468;
        field_6468 = var1;
        var2 = field_6469;
        field_6469 = 0;
        for (let var5 = 0; var5 < var2; var5++) {
            method_5032(field_6468[var5].hook, field_6468[var5].field_3958);
        }
        (var1 as
            | { field_3957: class_168; hook: HookRequest; field_3958: number }[]
            | { field_3959: unknown; field_3960: unknown; field_3961: unknown }[]) = field_6470;
        field_6470 = field_6471;
        var2 = field_6472;
        field_6472 = 0;
        for (let var6 = 0; var6 < var2; var6++) {
            method_5031(field_6471[var6].field_3959, field_6471[var6].field_3960, field_6471[var6].field_3961);
        }
        (var1 as
            | { field_3957: class_168; hook: HookRequest; field_3958: number }[]
            | { field_3959: unknown; field_3960: unknown; field_3961: unknown; mouseX: unknown; mouseY: unknown }[]) = field_6473;
        field_6473 = field_6474;
        var2 = field_6475;
        field_6475 = 0;
        for (let var7 = 0; var7 < var2; var7++) {
            method_5030(
                field_6473[var7].field_3959,
                field_6473[var7].field_3960,
                field_6473[var7].field_3961,
                field_6473[var7].mouseX,
                field_6473[var7].mouseY
            );
        }
    }

    // 780 obf: bootstrap.bol._rv
    static readonly method_3790: (arg0: unknown, arg1: number) => boolean = method_5036;

    // 780 obf: bootstrap.bol._rw
    static method_2779(arg0: {
        // 780 obf: bootstrap._jvj
        method_2486: () => { scriptID: unknown };

        // 780 obf: bootstrap._gap
        method_1489: () => number;

        // 780 obf: bootstrap._jvq
        method_2490: () => number;

        // 780 obf: bootstrap._jvr
        method_2491: () => number;

        // 780 obf: bootstrap._jvp
        method_2489: () => unknown;

        // 780 obf: bootstrap._jvs
        method_2492: () => number;

        // 780 obf: bootstrap._jvt
        method_2493: () => unknown;

        // 780 obf: bootstrap._jvu
        method_2494: () => unknown;

        // 780 obf: bootstrap._jvv
        method_2495: () => unknown;

        // 780 obf: bootstrap._jvx
        method_2496: () => unknown;

        // 780 obf: bootstrap._jvy
        method_2497: () => unknown;
    }): void {
        if (method_5036(arg0.method_2486().scriptID, arg0.method_1489())) {
            return;
        }
        (method_5032 as ((arg0_2: typeof arg0, arg1: number) => void) & typeof method_5032)(arg0, field_6454);
    }

    // 780 obf: bootstrap.bol._rx
    static readonly method_2778: (arg0: unknown) => void = method_5028;

    // 780 obf: bootstrap.bol._ry
    static readonly method_3791: (arg0: { method_1745: () => { method_1566: () => unknown }; method_1489: () => number }[]) => void =
        method_5029;

    // 780 obf: bootstrap.bol._sg
    static readonly method_2797: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void = method_5030;

    // 780 obf: bootstrap.bol.o
    // 780 obf: bootstrap.bol._si
    static method_2682(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._fql
            method_604: () => number;

            // 780 obf: bootstrap._uwm
            method_2996: () => unknown;
        },
        arg4: unknown
    ): undefined {
        const var1 = field_6452.field_3135.method_3571(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6462 > 0) {
            return;
        }
        const var2 = method_5033(
            var1 as {
                // 780 obf: bootstrap._ww
                method_3135: () => number;

                // 780 obf: bootstrap._xb
                method_3136: () => number;

                // 780 obf: bootstrap._xf
                method_3137: () => number;
            }
        ) as class_168 & {
            field_3962: unknown;
        };
        var2.field_3962 = arg4;
        (var2.field_3540 as
            | {
                  // 780 obf: bootstrap._fql
                  method_604: () => unknown;

                  // 780 obf: bootstrap._uwm
                  method_2996: () => unknown;
              }
            | undefined) = arg3;
        if (arg0 === ClientTriggerType.field_3114) {
            var2.field_3833[0] = arg4;
        }
        method_5034(
            var1 as {
                // 780 obf: bootstrap._ws
                method_3132: () => unknown;

                // 780 obf: bootstrap._wt
                method_3133: () => unknown;

                // 780 obf: bootstrap._wv
                method_3134: () => unknown;

                // 780 obf: bootstrap._wn
                method_3131: () => unknown;

                // 780 obf: bootstrap._wr
                method_2834: () => unknown;
            },
            field_6454,
            var2
        );
    }

    // 780 obf: bootstrap.bol.n
    // 780 obf: bootstrap.bol._sm
    static method_3449(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._bfj
            getID: () => unknown;
        }
    ): undefined {
        const var1 = field_6452.field_3135.method_3571(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6462 > 0) {
            return;
        }
        const var2 = method_5033(
            var1 as {
                // 780 obf: bootstrap._ww
                method_3135: () => number;

                // 780 obf: bootstrap._xb
                method_3136: () => number;

                // 780 obf: bootstrap._xf
                method_3137: () => number;
            }
        ) as class_168 & {
            field_3962: unknown;
        };
        var2.field_3962 = arg3.getID();
        (var2.field_3944 as {
            // 780 obf: bootstrap._bfj
            getID: () => unknown;
        } | null) = arg3;
        method_5034(
            var1 as {
                // 780 obf: bootstrap._ws
                method_3132: () => unknown;

                // 780 obf: bootstrap._wt
                method_3133: () => unknown;

                // 780 obf: bootstrap._wv
                method_3134: () => unknown;

                // 780 obf: bootstrap._wn
                method_3131: () => unknown;

                // 780 obf: bootstrap._wr
                method_2834: () => unknown;
            },
            field_6454,
            var2
        );
    }

    // 780 obf: bootstrap.bol.j
    // 780 obf: bootstrap.bol._so
    static method_3434(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._hqs
            method_2073: (arg0: number) => { field_3741: unknown };
        }
    ): undefined {
        const var1 = field_6452.field_3135.method_3571(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6462 > 0) {
            return;
        }
        const var2 = method_5033(
            var1 as {
                // 780 obf: bootstrap._ww
                method_3135: () => number;

                // 780 obf: bootstrap._xb
                method_3136: () => number;

                // 780 obf: bootstrap._xf
                method_3137: () => number;
            }
        ) as class_168 & {
            field_3962: unknown;
        };
        var2.field_3962 = arg3.method_2073(0).field_3741;
        (var2.field_3945 as {
            // 780 obf: bootstrap._hqs
            method_2073: (arg0: number) => { field_3741: unknown };
        } | null) = arg3;
        method_5034(
            var1 as {
                // 780 obf: bootstrap._ws
                method_3132: () => unknown;

                // 780 obf: bootstrap._wt
                method_3133: () => unknown;

                // 780 obf: bootstrap._wv
                method_3134: () => unknown;

                // 780 obf: bootstrap._wn
                method_3131: () => unknown;

                // 780 obf: bootstrap._wr
                method_2834: () => unknown;
            },
            field_6454,
            var2
        );
    }

    // 780 obf: bootstrap.bol._sy
    static method_3442(arg0: unknown, arg1: unknown, arg2: unknown): undefined {
        const var1 = field_6452.field_3135.method_3571(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null) {
            field_6470[field_6472++] = {
                field_3959: arg0,
                field_3960: arg1,
                field_3961: arg2
            };
            return;
        }
        const var2 = method_5033(
            var1 as {
                // 780 obf: bootstrap._ww
                method_3135: () => number;

                // 780 obf: bootstrap._xb
                method_3136: () => number;

                // 780 obf: bootstrap._xf
                method_3137: () => number;
            }
        ) as class_168 & {
            field_3962: number;
        };
        var2.field_3962 = -1;
        method_5034(
            var1 as {
                // 780 obf: bootstrap._ws
                method_3132: () => unknown;

                // 780 obf: bootstrap._wt
                method_3133: () => unknown;

                // 780 obf: bootstrap._wv
                method_3134: () => unknown;

                // 780 obf: bootstrap._wn
                method_3131: () => unknown;

                // 780 obf: bootstrap._wr
                method_2834: () => unknown;
            },
            field_6454,
            var2
        );
    }
}

// 780 obf: bootstrap.bol.e
method_5031 = ScriptRunner.method_3442;

// 780 obf: bootstrap.bol.m
method_5032 = (arg0: HookRequest, arg1: number) => {
    const var1 = arg0.method_2486();
    const var2 = field_6452.field_3135.getByID((var1 as { scriptID: unknown }).scriptID);
    if (var2 === undefined) {
        return;
    }
    if (var2 === null || field_6462 > 0) {
        field_6467[field_6469++] = {
            hook: arg0,
            field_3958: arg1
        };
        return;
    }
    const var3 = method_5033(
        var2 as {
            // 780 obf: bootstrap._ww
            method_3135: () => number;

            // 780 obf: bootstrap._xb
            method_3136: () => number;

            // 780 obf: bootstrap._xf
            method_3137: () => number;
        }
    ) as class_168 & {
        field_3962: number;
    };
    var3.field_3962 = arg0.method_1489();
    let var4 = 0;
    let var5 = 0;
    let var6 = 0;
    for (let var7 = 0; var7 < (var1 as { field_2126: { length: number } }).field_2126.length; var7++) {
        if ((var1 as { field_2126: { isInteger: unknown }[] }).field_2126[var7].isInteger) {
            let var8 = (var1 as { field_2126: { value: number }[] }).field_2126[var7].value;
            if (var8 === -0x7fffffff) {
                var8 = arg0.method_2490();
            }
            if (var8 === -0x7ffffffe) {
                var8 = arg0.method_2491();
            }
            if (var8 === -0x7ffffffd) {
                const var9 = arg0.method_2489() as {
                    // 780 obf: bootstrap._hdh
                    method_1687: () => number;

                    // 780 obf: bootstrap._hdj
                    getStaticID: () => number;
                };
                if (var9 === null) {
                    var8 = -1;
                } else {
                    var8 = var9.method_1687();
                }
            }
            if (var8 === -0x7ffffffc) {
                var8 = arg0.method_2492();
            }
            if (var8 === -0x7ffffffb) {
                const var10 = arg0.method_2489() as {
                    // 780 obf: bootstrap._hdh
                    method_1687: () => number;

                    // 780 obf: bootstrap._hdj
                    getStaticID: () => number;
                };
                if (var10 === null) {
                    var8 = -1;
                } else {
                    var8 = var10.getStaticID();
                }
            }
            if (var8 === -0x7ffffffa) {
                const var11 = arg0.method_2493() as {
                    // 780 obf: bootstrap._hdh
                    method_1687: () => number;

                    // 780 obf: bootstrap._hdj
                    getStaticID: () => number;
                };
                if (var11 === null) {
                    var8 = -1;
                } else {
                    var8 = var11.method_1687();
                }
            }
            if (var8 === -0x7ffffff9) {
                const var12 = arg0.method_2493() as {
                    // 780 obf: bootstrap._hdh
                    method_1687: () => number;

                    // 780 obf: bootstrap._hdj
                    getStaticID: () => number;
                };
                if (var12 === null) {
                    var8 = -1;
                } else {
                    var8 = var12.getStaticID();
                }
            }
            if (var8 === -0x7ffffff8) {
                var8 = arg0.method_2494() as number;
            }
            if (var8 === -0x7ffffff7) {
                var8 = arg0.method_2495() as number;
            }
            var3.field_3833[var4++] = var8;
        } else if ((var1 as { field_2126: { isObject: unknown }[] }).field_2126[var7].isObject) {
            let var13 = (var1 as { field_2126: { value: number }[] }).field_2126[var7].value;
            if ((var13 as number | string) === 'event_opbase') {
                var13 = arg0.method_2496() as number;
            }
            var3.field_3834[var5++] = var13;
        } else if ((var1 as { field_2126: { field_3946: unknown }[] }).field_2126[var7].field_3946) {
            const var14 = (var1 as { field_2126: { value: number }[] }).field_2126[var7].value;
            var3.field_3835[var6++] = var14;
        }
    }
    (var3.field_3954 as HookRequest | undefined) = arg0;
    var3.field_2992 = arg0.method_2497() as number;
    method_5034(
        var2 as {
            // 780 obf: bootstrap._ws
            method_3132: () => unknown;

            // 780 obf: bootstrap._wt
            method_3133: () => unknown;

            // 780 obf: bootstrap._wv
            method_3134: () => unknown;

            // 780 obf: bootstrap._wn
            method_3131: () => unknown;

            // 780 obf: bootstrap._wr
            method_2834: () => unknown;
        },
        arg1,
        var3
    );
};

// 780 obf: bootstrap.bol.d
method_5033 = (arg0) => {
    let var1: class_168 & { method_1038: () => void };

    if (field_6459 > 0) {
        const var2 = field_6458[--field_6459];
        delete field_6458[field_6459];
        var2.field_3833.length = arg0.method_3135();
        var2.field_3834.length = arg0.method_3136();
        var2.field_3835.length = arg0.method_3137();
        return var2;
    } else {
        var1 = class_168(field_6452.field_3094, arg0) as class_168 & {
            method_1038: () => void;
        };
        var1.method_1038 = (): void => {
            field_6458[field_6459++] = var1;
            var1.field_3833.length = 0;
            var1.field_3834.length = 0;
            var1.field_3835.length = 0;
        };
        return var1;
    }
};

// 780 obf: bootstrap.bol.I
method_5034 = (arg0, arg1: number, arg2: class_168): void => {
    arg2.field_1999 = 0;
    arg2.field_2001 = 0;
    arg2.commandPointer = -1;
    (arg2.field_3832 as {
        // 780 obf: bootstrap._ws
        method_3132: () => unknown;

        // 780 obf: bootstrap._wt
        method_3133: () => unknown;

        // 780 obf: bootstrap._wv
        method_3134: () => unknown;

        // 780 obf: bootstrap._wn
        method_3131: () => unknown;

        // 780 obf: bootstrap._wr
        method_2834: () => unknown;
    } | null) = arg0;
    arg2.field_3467 = arg0.method_3132();
    arg2.intOperands = arg0.method_3133();
    arg2.objectOperands = arg0.method_3134();
    arg2.field_3874 = 0;
    arg2.field_3872.length = 0;
    arg2.field_3872[VarDomainType.field_1440.serialID] = field_6452.method_1919();
    arg2.field_3872[VarDomainType.field_2565.serialID] = field_6452.field_1459.method_3232();
    arg2.field_3872[VarDomainType.field_2566.serialID] = field_6452.field_1459.method_3404();
    if (arg2.field_3951 !== undefined) {
        arg2.field_3872[VarDomainType.field_2567.serialID] = arg2.field_3951;
    }
    if (arg2.field_3540 !== undefined) {
        if ((arg2.field_3540 as { method_604: () => unknown }).method_604() === (EntityType as typeof EntityType & { bzg: unknown }).bzg) {
            arg2.field_3872[(VarDomainType as typeof VarDomainType & { bzg: { serialID: number } }).bzg.serialID] = (
                arg2.field_3540 as { method_2996: () => unknown }
            ).method_2996();
        } else if ((arg2.field_3540 as { method_604: () => number }).method_604() === EntityType.field_1440) {
            arg2.field_3873[VarDomainType.field_1440.serialID] = (arg2.field_3540 as { method_2996: () => unknown }).method_2996();
        }
    }
    if (field_6452.field_3830.method_3784()) {
        field_6452.field_3830.method_3785(
            (arg2.field_3832! as { method_3131: () => unknown }).method_3131(),
            (arg2.field_3832! as { method_2834: () => unknown }).method_2834()
        );
    }
    method_5035(arg2, arg1);
};

// 780 obf: bootstrap.bol.A
method_5035 = (arg0: class_168, arg1: number): void => {
    let var1 = true;
    try {
        if (!method_5040(arg0, arg1)) {
            var1 = false;
        }
    } catch ($ex) {
        {
            let var2 = '' + (arg0.field_3832! as { method_3131: () => string }).method_3131() + ' ';
            for (let var3 = arg0.field_3874 - 1; var3 >= 0; var3--) {
                var2 += ' ' + (arg0.field_3875[var3] as { field_3832: { method_3131: () => string } }).field_3832.method_3131();
            }
            var2 += ' ' + field_6457.opcode;
            const var4 = ($ex as { message: unknown }).message === undefined ? $ex : ($ex as { message: string }).message;
            if (var4 !== undefined) {
                var2 += ': ' + var4 + '\n';
            }
            field_6452.method_3789($ex as { message: unknown }, var2);
        }
    } finally {
        if (var1) {
            (arg0 as typeof arg0 & { method_1038: () => void }).method_1038();
        }
    }
};

// 780 obf: bootstrap.bol.E
const method_5040 = (arg0: class_168, arg1: number): boolean => {
    let var1: number | undefined = undefined;

    const var2 = field_6452.field_3830.method_3784();
    if (var2) {
        var1 = Date.now();
    }
    field_6456 = 0;
    while (true) {
        field_6456++;
        if (field_6456 > arg1) {
            throw new Error('640 ');
        }
        field_6457 = (
            arg0.field_3467 as Array<{
                // 780 obf: bootstrap._pwm
                opcode: unknown;

                // 780 obf: bootstrap._bce
                execute: (arg0: class_168) => unknown;
            }>
        )[++arg0.commandPointer];
        if ((arg0.intOperands as number[])[arg0.commandPointer] === 1) {
            arg0.field_3836 = true;
        } else {
            arg0.field_3836 = false;
        }
        if (field_6457 === ClientScriptOpCode._return && arg0.field_3874 === 0) {
            if (var2) {
                field_6452.field_3830.method_3786((arg0.field_3832! as { method_3131: () => unknown }).method_3131(), Date.now() - var1!);
            }
            return true;
        }
        if (field_6457.execute === undefined) {
            return true;
        } else {
            if (var2) {
                field_6452.field_3830.method_3787(field_6457.opcode);
            }
            if (field_6457.execute(arg0)) {
                arg0.commandPointer--;
                (field_6460[field_6462++] as
                    { field_3957: class_168; hook: HookRequest; field_3958: number } | { field_3957: class_168; field_3958: number }) = {
                    field_3957: arg0,
                    field_3958: arg1
                };
                if (var2) {
                    field_6452.field_3830.method_3788((arg0.field_3832! as { method_3131: () => unknown }).method_3131());
                }
                return false;
            }
        }
    }
    return true;
};
