import type { class_101 } from '../../unidentified/class_101';
import type { class_9 } from '../../unidentified/class_9';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { FontProvider } from '../draw/FontProvider';
import type { RelationshipManager } from '../logic/social/RelationshipManager';
import type { LoginManager } from '../login/LoginManager';
import type { WorldSwitcher } from '../login/WorldSwitcher';
import type { ClanManager } from '../network/packethandlers/ClanManager';
import type { GameStateManager } from '../GameStateManager';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { EntityType } from '../../game/runetek5/scene/EntityType';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { class_106 } from '../../unidentified/class_106';
import { class_29 } from '../../unidentified/class_29';
import { class_18 } from '../../unidentified/class_18';
import { class_22 } from '../../unidentified/class_22';
import { class_60 } from '../../unidentified/class_60';
import { class_13 } from '../../unidentified/class_13';
import { class_79 } from '../../unidentified/class_79';
import { AccountCreation } from './ops/AccountCreation';
import { Audio } from './ops/Audio';
import { BugReporting } from './ops/BugReporting';
import { Camera } from './ops/Camera';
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
import { WorldSwitcher_ } from './ops/WorldSwitcher';

// 783 obf: bootstrap.caf.v
let method_5157: (arg0: unknown) => void;
// 783 obf: bootstrap.caf.q
let method_5158: (arg0: { method_258: () => { method_74: () => unknown }; method_198: () => number }[]) => void;
// 783 obf: bootstrap.caf.n
let method_5159: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
// 783 obf: bootstrap.caf.b
let method_5160: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
// 783 obf: bootstrap.caf.k
let method_5161: (arg0: HookRequest, arg1: number) => void;
// 783 obf: bootstrap.caf.c
let method_5162: (arg0: {
    // 783 obf: bootstrap._wq
    method_2512: () => number;

    // 783 obf: bootstrap._wr
    method_2513: () => number;

    // 783 obf: bootstrap._wt
    method_2514: () => number;
}) => class_13;
// 783 obf: bootstrap.caf.I
let method_5163: (
    arg0: {
        // 783 obf: bootstrap._wl
        method_2509: () => unknown;

        // 783 obf: bootstrap._wn
        method_2510: () => unknown;

        // 783 obf: bootstrap._wo
        method_2511: () => unknown;

        // 783 obf: bootstrap._wj
        method_2507: () => unknown;

        // 783 obf: bootstrap._wk
        method_2508: () => unknown;
    },
    arg1: number,
    arg2: class_13
) => void;
// 783 obf: bootstrap.caf.A
let method_5164: (arg0: class_13, arg1: number) => void;

// Candidate method: _sl = runTriggerPathingEntity

// 783 obf: bootstrap.caf.C
const field_6696 = false;
// 783 obf: bootstrap.caf.O
let field_6697: {
    // 783 obf: bootstrap._ckj
    field_1694: {
        method_2435: () => { method_2439: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2528: unknown } };
        method_2436: unknown;
    };
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;
    // 783 obf: bootstrap._clh
    field_3226: unknown;
    // 783 obf: bootstrap._ckm
    field_3224: unknown;
    // 783 obf: bootstrap._ie
    field_2052: unknown;
    // 783 obf: bootstrap._cln
    field_2998: unknown;
    // 783 obf: bootstrap._clj
    field_3225: unknown;
    // 783 obf: bootstrap._clr
    field_3743: unknown;
    // 783 obf: bootstrap._cjx
    field_2677: unknown;
    // 783 obf: bootstrap._chp
    field_2675: unknown;
    // 783 obf: bootstrap._ckq
    field_3742: {
        method_46: () => void;
        method_2521: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        getByID: (arg0: unknown) => unknown;
    };

    // 783 obf: bootstrap._pz
    method_1837: () => unknown;
    // 783 obf: bootstrap._cnb
    field_2679: {
        method_3800: () => unknown;
        method_3801: (arg0: unknown, arg1: unknown) => void;
        method_3803: (arg0: unknown, arg1: number) => void;
        method_3804: (arg0: unknown) => void;
        method_3802: (arg0: unknown) => void;
    };

    // 783 obf: bootstrap._cnu
    method_3880: (arg0: { message: unknown }, arg1: string) => void;
};
// 783 obf: bootstrap.caf.F
let field_6698: ReturnType<typeof field_6697.field_1694.method_2435>;
// 783 obf: bootstrap.caf.B
const field_6699 = 2e5;
// 783 obf: bootstrap.caf.o
const field_6700 = field_6699 * 10;
// 783 obf: bootstrap.caf.a
let field_6701 = 0;

// 783 obf: bootstrap.caf.H
let field_6702: {
    // 783 obf: bootstrap._pwg
    opcode: unknown;

    // 783 obf: bootstrap._bbq
    execute: (arg0: class_13) => unknown;
};
// 783 obf: bootstrap.caf.G
const field_6703 = new Array<class_13>(100);
// 783 obf: bootstrap.caf.j
let field_6704 = 0;
// 783 obf: bootstrap.caf.P
let field_6705 = new Array<{ field_4098: class_13; hook: HookRequest; field_4099: number }>(100);
// 783 obf: bootstrap.caf.M
let field_6706 = new Array<{ field_4098: class_13; field_4099: number; hook: HookRequest }>(100);
// 783 obf: bootstrap.caf.K
let field_6707 = 0;

// 783 obf: bootstrap.caf.u
let field_6709 = new Array<unknown>(100);
// 783 obf: bootstrap.caf.L
let field_6710 = new Array<unknown>(100);
// 783 obf: bootstrap.caf.r
let field_6711 = 0;
// 783 obf: bootstrap.caf.f
let field_6712 = new Array<{ hook: HookRequest; field_4099: number }>(100);
// 783 obf: bootstrap.caf.R
let field_6713 = new Array<{ hook: HookRequest; field_4099: number }>(100);
// 783 obf: bootstrap.caf.Q
let field_6714 = 0;
// 783 obf: bootstrap.caf.h
let field_6715 = new Array<{ field_4100: unknown; field_4101: unknown; field_4102: unknown }>(100);
// 783 obf: bootstrap.caf.t
const field_6716 = new Array<{ field_4100: unknown; field_4101: unknown; field_4102: unknown }>(100);
// 783 obf: bootstrap.caf.s
let field_6717 = 0;
// 783 obf: bootstrap.caf.J
let field_6718 = new Array<{ field_4100: unknown; field_4101: unknown; field_4102: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 783 obf: bootstrap.caf.d
const field_6719 = new Array<{ field_4100: unknown; field_4101: unknown; field_4102: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 783 obf: bootstrap.caf.e
let field_6720 = 0;

// 783 obf: bootstrap.caf.y
const method_5165 = (arg0: unknown, arg1: number): boolean => {
    for (let var1 = 0; var1 < field_6707; var1++) {
        const var2 = field_6705[var1].field_4098;
        if ((var2.field_3039! as { method_2507: () => unknown }).method_2507() === arg0 && (var2 as typeof var2 & { field_4103: unknown }).field_4103 === arg1) {
            return true;
        }
        if (var2.field_4072 !== undefined) {
            if ((var2.field_4072 as { method_2735: () => { scriptID: unknown } }).method_2735().scriptID === arg0 && (var2.field_4072 as { method_198: () => unknown }).method_198() === arg1) {
                return true;
            }
        }
    }
    for (let var3 = 0; var3 < field_6714; var3++) {
        if ((field_6712[var3].hook.method_2735() as { scriptID: unknown }).scriptID === arg0 && field_6712[var3].hook.method_198() === arg1) {
            return true;
        }
    }
    return false;
};

// 783 obf: bootstrap.caf.v
method_5157 = (arg0: unknown): void => {
    const var1 = field_6698.method_2439(arg0, false, field_6697.field_1694.method_2436);
    if (var1 !== null) {
        method_5158((var1.method_2528 as () => { method_258: () => { method_74: () => unknown }; method_198: () => number }[])());
    } else {
        field_6709[field_6711++] = arg0;
    }
};

// 783 obf: bootstrap.caf.q
method_5158 = (arg0: { method_258: () => { method_74: () => unknown }; method_198: () => number }[]): void => {
    for (let var1 = 0; var1 < arg0.length; var1++) {
        const var2 = arg0[var1];
        const var3 = var2.method_258();
        if (var3 !== undefined) {
            const var4 = var3.method_74();
            if (var4 !== null) {
                const var5 = new HookRequest(var4, var2.method_198(), var2);
                method_5161(var5, field_6700);
            }
        }
    }
};

// 783 obf: bootstrap.caf.n
method_5159 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => {
    const var1 = field_6697.field_3742.method_2521(arg0, arg1, arg2);
    if (var1 === undefined) {
        return;
    }
    if (var1 === null) {
        field_6718[field_6720++] = {
            field_4100: arg0,
            field_4101: arg1,
            field_4102: arg2,
            mouseX: arg3,
            mouseY: arg4
        };
        return;
    }
    const var2 = method_5162(
        var1 as {
            // 783 obf: bootstrap._wq
            method_2512: () => number;

            // 783 obf: bootstrap._wr
            method_2513: () => number;

            // 783 obf: bootstrap._wt
            method_2514: () => number;
        }
    );
    if (arg0 === ClientTriggerType.field_3025 || arg0 === ClientTriggerType.field_3027 || arg0 === ClientTriggerType.field_3026) {
        var2.field_3040[0] = arg3;
        var2.field_3040[1] = arg4;
    }
    method_5163(
        var1 as {
            // 783 obf: bootstrap._wl
            method_2509: () => unknown;

            // 783 obf: bootstrap._wn
            method_2510: () => unknown;

            // 783 obf: bootstrap._wo
            method_2511: () => unknown;

            // 783 obf: bootstrap._wj
            method_2507: () => unknown;

            // 783 obf: bootstrap._wk
            method_2508: () => unknown;
        },
        field_6699,
        var2
    );
};

// 783 obf: bootstrap.caf.E
// 783 obf: bootstrap.caf
export class ScriptRunner {
    private constructor() {}

    // 783 obf: bootstrap.caf._rt
    static method_3805(): number {
        return field_6701;
    }

    // 783 obf: bootstrap.caf._ru
    static method_3868(): number {
        return field_6707;
    }

    // 783 obf: bootstrap.caf._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ckj
        field_1694: {
            method_2435: () => { method_2439: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2528: unknown } };
            method_2436: unknown;
        };
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._clh
        field_3226: typeof ClanManager;
        // 783 obf: bootstrap._ckm
        field_3224: typeof WorldSwitcher;
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
        // 783 obf: bootstrap._cln
        field_2998: typeof RelationshipManager;
        // 783 obf: bootstrap._clj
        field_3225: typeof class_9;
        // 783 obf: bootstrap._clr
        field_3743: typeof class_101;
        // 783 obf: bootstrap._cjx
        field_2677: typeof FontProvider;
        // 783 obf: bootstrap._chp
        field_2675: typeof LoginManager;
        // 783 obf: bootstrap._ckq
        field_3742: {
            method_46: () => void;
            method_2521: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            getByID: (arg0: unknown) => unknown;
        };

        // 783 obf: bootstrap._pz
        method_1837: () => unknown;
        // 783 obf: bootstrap._cnb
        field_2679: {
            method_3800: () => unknown;
            method_3801: (arg0: unknown, arg1: unknown) => void;
            method_3803: (arg0: unknown, arg1: number) => void;
            method_3804: (arg0: unknown) => void;
            method_3802: (arg0: unknown) => void;
        };

        // 783 obf: bootstrap._cnu
        method_3880: (arg0: { message: unknown }, arg1: string) => void;
    }): void {
        field_6697 = arg0;
        field_6698 = field_6697.field_1694.method_2435();
        (AccountCreation.method_1 as ((arg0: typeof field_6697) => void) & typeof AccountCreation.method_1)(field_6697);
        (Audio.method_1 as ((arg0: typeof field_6697, arg1: typeof GameStateManager) => void) & typeof Audio.method_1)(
            field_6697,
            field_6697.field_1693
        );
        class_29.method_1(field_6697);
        (BugReporting.method_1 as ((arg0: typeof field_6697) => void) & typeof BugReporting.method_1)(field_6697);
        (Camera.method_1 as ((arg0: typeof field_6697, arg1: typeof GameStateManager) => void) & typeof Camera.method_1)(
            field_6697,
            field_6697.field_1693
        );
        (Chat.method_1 as ((arg0: typeof field_6697) => void) & typeof Chat.method_1)(field_6697);
        (Clans.method_1 as ((arg0: typeof field_6697, arg1: unknown) => void) & typeof Clans.method_1)(field_6697, field_6697.field_3226);
        (
            ClientStateOps.method_1 as ((arg0: typeof field_6697, arg1: typeof GameStateManager, arg2: unknown) => void) &
                typeof ClientStateOps.method_1
        )(field_6697, field_6697.field_1693, field_6697.field_3224);
        (Core.method_1 as ((arg0: typeof field_6697) => void) & typeof Core.method_1)(field_6697);
        (class_22.method_1 as ((arg0: unknown) => void) & typeof class_22.method_1)(
            field_6697.field_2052 as {
                method_2019: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_2554: () => unknown; method_2557: (arg0: unknown) => unknown }
                    | {
                          method_2553: () => unknown;
                          method_2554: () => unknown;
                          method_2557: (arg0: unknown) => unknown;
                          method_2556: (arg0: unknown) => unknown;
                      }
                    | { method_2554: () => unknown; method_2558: (arg0: unknown) => unknown }
                    | { method_2555: () => unknown }
                    | { method_2554: () => unknown; method_2559: (arg0: unknown) => unknown }
                    | { method_2553: () => unknown; method_2554: () => unknown; method_2559: (arg0: unknown) => unknown };
            }
        );
        (ConfigMapElement.method_1 as ((arg0: typeof field_6697) => void) & typeof ConfigMapElement.method_1)(field_6697);
        (ConfigMisc.method_1 as ((arg0: unknown) => void) & typeof ConfigMisc.method_1)(
            field_6697.field_2052 as {
                method_2019: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_2268: () => unknown; method_2266: () => unknown; method_2265: () => unknown }
                    | { method_1764: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_3742: () => unknown; method_3743: () => unknown; method_3741: () => unknown };
            }
        );
        (
            ConfigObjects.method_1 as ((arg0: typeof field_6697, arg1: unknown, arg2: typeof GameStateManager) => void) &
                typeof ConfigObjects.method_1
        )(
            field_6697,
            field_6697.field_2052 as {
                method_2019: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | {
                          getName: () => unknown;
                          method_2563: () => unknown;
                          method_2564: () => unknown;
                          method_2565: () => unknown;
                          method_2566: () => unknown;
                          getID: () => unknown;
                          method_2567: () => unknown;
                          method_2568: () => unknown;
                          method_2569: () => unknown;
                          isMembers: () => unknown;
                          method_2570: () => unknown;
                          method_2571: () => unknown;
                          method_2572: () => unknown;
                          method_2573: () => unknown;
                      }
                    | { method_2574: () => unknown }
                    | { method_2575: () => unknown }
                    | { method_1764: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_2268: () => unknown; method_2266: () => unknown; method_2265: () => unknown }
                    | { method_2576: (arg0: unknown) => unknown };
                method_2577: () => unknown;
            },
            field_6697.field_1693
        );
        (ConfigQuests.method_1 as ((arg0: typeof field_6697, arg1: unknown) => void) & typeof ConfigQuests.method_1)(
            field_6697,
            field_6697.field_2052
        );
        (DateAndTime.method_1 as ((arg0: typeof field_6697) => void) & typeof DateAndTime.method_1)(field_6697);
        (Debug.method_1 as ((arg0: typeof field_6697) => void) & typeof Debug.method_1)(field_6697);
        (DetailOptions.method_1 as ((arg0: typeof field_6697) => void) & typeof DetailOptions.method_1)(field_6697);
        (Entities.method_1 as ((arg0: typeof field_6697) => void) & typeof Entities.method_1)(field_6697);
        (class_18.method_1 as ((arg0: typeof field_6697) => void) & typeof class_18.method_1)(field_6697);
        (Friends.method_1 as ((arg0: typeof field_6697, arg1: unknown) => void) & typeof Friends.method_1)(
            field_6697,
            field_6697.field_2998
        );
        (FriendChat.method_1 as ((arg0: typeof field_6697, arg1: unknown) => void) & typeof FriendChat.method_1)(
            field_6697,
            field_6697.field_3225
        );
        (Ignores.method_1 as ((arg0: typeof field_6697, arg1: unknown) => void) & typeof Ignores.method_1)(
            field_6697,
            field_6697.field_2998
        );
        (
            InterfaceComponents.method_1 as ((arg0: typeof field_6697, arg1: typeof field_6698) => void) &
                typeof InterfaceComponents.method_1
        )(field_6697, field_6698);
        (
            InterfaceCore.method_1 as ((
                arg0: unknown,
                arg1: typeof field_6698,
                arg2: {
                    method_2435: () => { method_2439: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2528: unknown } };
                    method_2436: unknown;
                }
            ) => void) &
                typeof InterfaceCore.method_1
        )(field_6697.field_2052, field_6698, field_6697.field_1694);
        InterfaceHooks.method_1(field_6697.field_2052, field_6698, field_6697.field_1694);
        (
            InterfaceMisc.method_1 as ((
                arg0: typeof field_6697,
                arg1: typeof field_6698,
                arg2: {
                    method_2435: () => { method_2439: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2528: unknown } };
                    method_2436: unknown;
                }
            ) => void) &
                typeof InterfaceMisc.method_1
        )(field_6697, field_6698, field_6697.field_1694);
        (Inventories.method_1 as ((arg0: typeof field_6697) => void) & typeof Inventories.method_1)(field_6697);
        (Login.method_1 as ((arg0: typeof field_6697) => void) & typeof Login.method_1)(field_6697);
        (MiniMenuOps.method_1 as ((arg0: typeof field_6697) => void) & typeof MiniMenuOps.method_1)(field_6697);
        (MiscOps.method_1 as ((arg0: typeof field_6697) => void) & typeof MiscOps.method_1)(field_6697);
        (class_106.method_1 as ((arg0: typeof field_6697) => void) & typeof class_106.method_1)(field_6697);
        (Scene.method_1 as ((arg0: typeof field_6697) => void) & typeof Scene.method_1)(field_6697);
        (class_79.method_1 as ((arg0: typeof field_6697) => void) & typeof class_79.method_1)(field_6697);
        (class_60.method_1 as ((arg0: typeof field_6697, arg1: unknown) => void) & typeof class_60.method_1)(
            field_6697,
            field_6697.field_3743
        );
        (Strings.method_1 as ((arg0: typeof field_6697, arg1: unknown) => void) & typeof Strings.method_1)(
            field_6697,
            field_6697.field_2677
        );
        (Video.method_1 as ((arg0: typeof field_6697) => void) & typeof Video.method_1)(field_6697);
        (WebPageOps.method_1 as ((arg0: typeof field_6697) => void) & typeof WebPageOps.method_1)(field_6697);
        (WorldMapOps.method_1 as ((arg0: typeof field_6697) => void) & typeof WorldMapOps.method_1)(field_6697);
        (WorldSwitcher_.method_1 as ((arg0: typeof field_6697, arg1: unknown, arg2: unknown) => void) & typeof WorldSwitcher_.method_1)(
            field_6697,
            field_6697.field_3224,
            field_6697.field_2675
        );
    }

    // 783 obf: bootstrap.caf._rq
    static method_698(): void {
        field_6697.field_3742.method_46();
        let var1 = field_6705;
        field_6705 = field_6706;
        field_6706 = var1;
        let var2 = field_6707;
        field_6707 = 0;
        for (let var3 = 0; var3 < var2; var3++) {
            method_5164(field_6706[var3].field_4098, field_6706[var3].field_4099);
        }
        var1 = field_6709 as { field_4098: class_13; hook: HookRequest; field_4099: number }[];
        field_6709 = field_6710;
        field_6710 = var1;
        var2 = field_6711;
        field_6711 = 0;
        for (let var4 = 0; var4 < var2; var4++) {
            method_5157(field_6710[var4]);
        }
        var1 = field_6712 as { field_4098: class_13; hook: HookRequest; field_4099: number }[];
        field_6712 = field_6713;
        field_6713 = var1;
        var2 = field_6714;
        field_6714 = 0;
        for (let var5 = 0; var5 < var2; var5++) {
            method_5161(field_6713[var5].hook, field_6713[var5].field_4099);
        }
        (var1 as
            | { field_4098: class_13; hook: HookRequest; field_4099: number }[]
            | { field_4100: unknown; field_4101: unknown; field_4102: unknown }[]) = field_6715;
        field_6715 = field_6716;
        var2 = field_6717;
        field_6717 = 0;
        for (let var6 = 0; var6 < var2; var6++) {
            method_5160(field_6716[var6].field_4100, field_6716[var6].field_4101, field_6716[var6].field_4102);
        }
        (var1 as
            | { field_4098: class_13; hook: HookRequest; field_4099: number }[]
            | { field_4100: unknown; field_4101: unknown; field_4102: unknown; mouseX: unknown; mouseY: unknown }[]) = field_6718;
        field_6718 = field_6719;
        var2 = field_6720;
        field_6720 = 0;
        for (let var7 = 0; var7 < var2; var7++) {
            method_5159(
                field_6718[var7].field_4100,
                field_6718[var7].field_4101,
                field_6718[var7].field_4102,
                field_6718[var7].mouseX,
                field_6718[var7].mouseY
            );
        }
    }

    // 783 obf: bootstrap.caf._rw
    static readonly method_3881: (arg0: unknown, arg1: number) => boolean = method_5165;

    // 783 obf: bootstrap.caf._rx
    static method_2750(arg0: {
        // 783 obf: bootstrap._jvx
        method_2735: () => { scriptID: unknown };

        // 783 obf: bootstrap._gaj
        method_198: () => number;

        // 783 obf: bootstrap._jwc
        method_2739: () => number;

        // 783 obf: bootstrap._jwd
        method_2740: () => number;

        // 783 obf: bootstrap._jwb
        method_2738: () => unknown;

        // 783 obf: bootstrap._jwf
        method_2741: () => number;

        // 783 obf: bootstrap._jwg
        method_2742: () => unknown;

        // 783 obf: bootstrap._jwh
        method_2743: () => unknown;

        // 783 obf: bootstrap._jwi
        method_2744: () => unknown;

        // 783 obf: bootstrap._jwk
        method_2745: () => unknown;

        // 783 obf: bootstrap._jwl
        method_2746: () => unknown;
    }): void {
        if (method_5165(arg0.method_2735().scriptID, arg0.method_198())) {
            return;
        }
        (method_5161 as ((arg0_2: typeof arg0, arg1: number) => void) & typeof method_5161)(arg0, field_6699);
    }

    // 783 obf: bootstrap.caf._rz
    static readonly method_2438: (arg0: unknown) => void = method_5157;

    // 783 obf: bootstrap.caf._sc
    static readonly method_3882: (arg0: { method_258: () => { method_74: () => unknown }; method_198: () => number }[]) => void =
        method_5158;

    // 783 obf: bootstrap.caf._sj
    static readonly method_2603: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void = method_5159;

    // 783 obf: bootstrap.caf.m
    // 783 obf: bootstrap.caf._sl
    static method_3072(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._fqh
            method_53: () => number;

            // 783 obf: bootstrap._uxr
            method_2382: () => unknown;
        },
        arg4: unknown
    ): undefined {
        const var1 = field_6697.field_3742.method_2521(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6707 > 0) {
            return;
        }
        const var2 = method_5162(
            var1 as {
                // 783 obf: bootstrap._wq
                method_2512: () => number;

                // 783 obf: bootstrap._wr
                method_2513: () => number;

                // 783 obf: bootstrap._wt
                method_2514: () => number;
            }
        ) as class_13 & {
            field_4103: unknown;
        };
        var2.field_4103 = arg4;
        (var2.field_1695 as
            | {
                  // 783 obf: bootstrap._fqh
                  method_53: () => unknown;

                  // 783 obf: bootstrap._uxr
                  method_2382: () => unknown;
              }
            | undefined) = arg3;
        if (arg0 === ClientTriggerType.field_3032) {
            var2.field_3040[0] = arg4;
        }
        method_5163(
            var1 as {
                // 783 obf: bootstrap._wl
                method_2509: () => unknown;

                // 783 obf: bootstrap._wn
                method_2510: () => unknown;

                // 783 obf: bootstrap._wo
                method_2511: () => unknown;

                // 783 obf: bootstrap._wj
                method_2507: () => unknown;

                // 783 obf: bootstrap._wk
                method_2508: () => unknown;
            },
            field_6699,
            var2
        );
    }

    // 783 obf: bootstrap.caf.i
    // 783 obf: bootstrap.caf._sp
    static method_3451(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._bev
            getID: () => unknown;
        }
    ): undefined {
        const var1 = field_6697.field_3742.method_2521(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6707 > 0) {
            return;
        }
        const var2 = method_5162(
            var1 as {
                // 783 obf: bootstrap._wq
                method_2512: () => number;

                // 783 obf: bootstrap._wr
                method_2513: () => number;

                // 783 obf: bootstrap._wt
                method_2514: () => number;
            }
        ) as class_13 & {
            field_4103: unknown;
        };
        var2.field_4103 = arg3.getID();
        (var2.field_4069 as {
            // 783 obf: bootstrap._bev
            getID: () => unknown;
        } | null) = arg3;
        method_5163(
            var1 as {
                // 783 obf: bootstrap._wl
                method_2509: () => unknown;

                // 783 obf: bootstrap._wn
                method_2510: () => unknown;

                // 783 obf: bootstrap._wo
                method_2511: () => unknown;

                // 783 obf: bootstrap._wj
                method_2507: () => unknown;

                // 783 obf: bootstrap._wk
                method_2508: () => unknown;
            },
            field_6699,
            var2
        );
    }

    // 783 obf: bootstrap.caf.g
    // 783 obf: bootstrap.caf._su
    static method_3263(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._hqb
            method_2580: (arg0: number) => { field_3925: unknown };
        }
    ): undefined {
        const var1 = field_6697.field_3742.method_2521(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6707 > 0) {
            return;
        }
        const var2 = method_5162(
            var1 as {
                // 783 obf: bootstrap._wq
                method_2512: () => number;

                // 783 obf: bootstrap._wr
                method_2513: () => number;

                // 783 obf: bootstrap._wt
                method_2514: () => number;
            }
        ) as class_13 & {
            field_4103: unknown;
        };
        var2.field_4103 = arg3.method_2580(0).field_3925;
        (var2.field_4071 as {
            // 783 obf: bootstrap._hqb
            method_2580: (arg0: number) => { field_3925: unknown };
        } | null) = arg3;
        method_5163(
            var1 as {
                // 783 obf: bootstrap._wl
                method_2509: () => unknown;

                // 783 obf: bootstrap._wn
                method_2510: () => unknown;

                // 783 obf: bootstrap._wo
                method_2511: () => unknown;

                // 783 obf: bootstrap._wj
                method_2507: () => unknown;

                // 783 obf: bootstrap._wk
                method_2508: () => unknown;
            },
            field_6699,
            var2
        );
    }

    // 783 obf: bootstrap.caf._sz
    static method_3856(arg0: unknown, arg1: unknown, arg2: unknown): undefined {
        const var1 = field_6697.field_3742.method_2521(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null) {
            field_6715[field_6717++] = {
                field_4100: arg0,
                field_4101: arg1,
                field_4102: arg2
            };
            return;
        }
        const var2 = method_5162(
            var1 as {
                // 783 obf: bootstrap._wq
                method_2512: () => number;

                // 783 obf: bootstrap._wr
                method_2513: () => number;

                // 783 obf: bootstrap._wt
                method_2514: () => number;
            }
        ) as class_13 & {
            field_4103: number;
        };
        var2.field_4103 = -1;
        method_5163(
            var1 as {
                // 783 obf: bootstrap._wl
                method_2509: () => unknown;

                // 783 obf: bootstrap._wn
                method_2510: () => unknown;

                // 783 obf: bootstrap._wo
                method_2511: () => unknown;

                // 783 obf: bootstrap._wj
                method_2507: () => unknown;

                // 783 obf: bootstrap._wk
                method_2508: () => unknown;
            },
            field_6699,
            var2
        );
    }
}

// 783 obf: bootstrap.caf.b
method_5160 = ScriptRunner.method_3856;

// 783 obf: bootstrap.caf.k
method_5161 = (arg0: HookRequest, arg1: number) => {
    const var1 = arg0.method_2735();
    const var2 = field_6697.field_3742.getByID((var1 as { scriptID: unknown }).scriptID);
    if (var2 === undefined) {
        return;
    }
    if (var2 === null || field_6707 > 0) {
        field_6712[field_6714++] = {
            hook: arg0,
            field_4099: arg1
        };
        return;
    }
    const var3 = method_5162(
        var2 as {
            // 783 obf: bootstrap._wq
            method_2512: () => number;

            // 783 obf: bootstrap._wr
            method_2513: () => number;

            // 783 obf: bootstrap._wt
            method_2514: () => number;
        }
    ) as class_13 & {
        field_4103: number;
    };
    var3.field_4103 = arg0.method_198();
    let var4 = 0;
    let var5 = 0;
    let var6 = 0;
    for (let var7 = 0; var7 < (var1 as { field_168: { length: number } }).field_168.length; var7++) {
        if ((var1 as { field_168: { isInteger: unknown }[] }).field_168[var7].isInteger) {
            let var8 = (var1 as { field_168: { value: number }[] }).field_168[var7].value;
            if (var8 === -0x7fffffff) {
                var8 = arg0.method_2739();
            }
            if (var8 === -0x7ffffffe) {
                var8 = arg0.method_2740();
            }
            if (var8 === -0x7ffffffd) {
                const var9 = arg0.method_2738() as {
                    // 783 obf: bootstrap._hdc
                    method_196: () => number;

                    // 783 obf: bootstrap._hdd
                    getStaticID: () => number;
                };
                if (var9 === null) {
                    var8 = -1;
                } else {
                    var8 = var9.method_196();
                }
            }
            if (var8 === -0x7ffffffc) {
                var8 = arg0.method_2741();
            }
            if (var8 === -0x7ffffffb) {
                const var10 = arg0.method_2738() as {
                    // 783 obf: bootstrap._hdc
                    method_196: () => number;

                    // 783 obf: bootstrap._hdd
                    getStaticID: () => number;
                };
                if (var10 === null) {
                    var8 = -1;
                } else {
                    var8 = var10.getStaticID();
                }
            }
            if (var8 === -0x7ffffffa) {
                const var11 = arg0.method_2742() as {
                    // 783 obf: bootstrap._hdc
                    method_196: () => number;

                    // 783 obf: bootstrap._hdd
                    getStaticID: () => number;
                };
                if (var11 === null) {
                    var8 = -1;
                } else {
                    var8 = var11.method_196();
                }
            }
            if (var8 === -0x7ffffff9) {
                const var12 = arg0.method_2742() as {
                    // 783 obf: bootstrap._hdc
                    method_196: () => number;

                    // 783 obf: bootstrap._hdd
                    getStaticID: () => number;
                };
                if (var12 === null) {
                    var8 = -1;
                } else {
                    var8 = var12.getStaticID();
                }
            }
            if (var8 === -0x7ffffff8) {
                var8 = arg0.method_2743() as number;
            }
            if (var8 === -0x7ffffff7) {
                var8 = arg0.method_2744() as number;
            }
            var3.field_3040[var4++] = var8;
        } else if ((var1 as { field_168: { isObject: unknown }[] }).field_168[var7].isObject) {
            let var13 = (var1 as { field_168: { value: number }[] }).field_168[var7].value;
            if ((var13 as number | string) === 'event_opbase') {
                var13 = arg0.method_2745() as number;
            }
            var3.field_3041[var5++] = var13;
        } else if ((var1 as { field_168: { field_3909: unknown }[] }).field_168[var7].field_3909) {
            const var14 = (var1 as { field_168: { value: number }[] }).field_168[var7].value;
            var3.field_3042[var6++] = var14;
        }
    }
    (var3.field_4072 as HookRequest | undefined) = arg0;
    var3.field_3132 = arg0.method_2746() as number;
    method_5163(
        var2 as {
            // 783 obf: bootstrap._wl
            method_2509: () => unknown;

            // 783 obf: bootstrap._wn
            method_2510: () => unknown;

            // 783 obf: bootstrap._wo
            method_2511: () => unknown;

            // 783 obf: bootstrap._wj
            method_2507: () => unknown;

            // 783 obf: bootstrap._wk
            method_2508: () => unknown;
        },
        arg1,
        var3
    );
};

// 783 obf: bootstrap.caf.c
method_5162 = (arg0) => {
    let var1: class_13 & { method_1261: () => void };

    if (field_6704 > 0) {
        const var2 = field_6703[--field_6704];
        delete field_6703[field_6704];
        var2.field_3040.length = arg0.method_2512();
        var2.field_3041.length = arg0.method_2513();
        var2.field_3042.length = arg0.method_2514();
        return var2;
    } else {
        var1 = class_13(field_6697.field_1694, arg0) as class_13 & {
            method_1261: () => void;
        };
        var1.method_1261 = (): void => {
            field_6703[field_6704++] = var1;
            var1.field_3040.length = 0;
            var1.field_3041.length = 0;
            var1.field_3042.length = 0;
        };
        return var1;
    }
};

// 783 obf: bootstrap.caf.I
method_5163 = (arg0, arg1: number, arg2: class_13): void => {
    arg2.field_823 = 0;
    arg2.field_825 = 0;
    arg2.commandPointer = -1;
    (arg2.field_3039 as {
        // 783 obf: bootstrap._wl
        method_2509: () => unknown;

        // 783 obf: bootstrap._wn
        method_2510: () => unknown;

        // 783 obf: bootstrap._wo
        method_2511: () => unknown;

        // 783 obf: bootstrap._wj
        method_2507: () => unknown;

        // 783 obf: bootstrap._wk
        method_2508: () => unknown;
    } | null) = arg0;
    arg2.field_3010 = arg0.method_2509();
    arg2.intOperands = arg0.method_2510();
    arg2.objectOperands = arg0.method_2511();
    arg2.field_3974 = 0;
    arg2.field_3972.length = 0;
    arg2.field_3972[VarDomainType.field_1812.serialID] = field_6697.method_1837();
    arg2.field_3972[VarDomainType.field_1817.serialID] = field_6697.field_1693.method_1913();
    arg2.field_3972[VarDomainType.field_1818.serialID] = field_6697.field_1693.method_1917();
    if (arg2.field_4067 !== undefined) {
        arg2.field_3972[VarDomainType.field_1819.serialID] = arg2.field_4067;
    }
    if (arg2.field_1695 !== undefined) {
        if ((arg2.field_1695 as { method_53: () => unknown }).method_53() === (EntityType as typeof EntityType & { bcq: unknown }).bcq) {
            arg2.field_3972[(VarDomainType as typeof VarDomainType & { bcq: { serialID: number } }).bcq.serialID] = (
                arg2.field_1695 as { method_2382: () => unknown }
            ).method_2382();
        } else if ((arg2.field_1695 as { method_53: () => number }).method_53() === EntityType.field_1812) {
            arg2.field_3973[VarDomainType.field_1812.serialID] = (arg2.field_1695 as { method_2382: () => unknown }).method_2382();
        }
    }
    if (field_6697.field_2679.method_3800()) {
        field_6697.field_2679.method_3801(
            (arg2.field_3039! as { method_2507: () => unknown }).method_2507(),
            (arg2.field_3039! as { method_2508: () => unknown }).method_2508()
        );
    }
    method_5164(arg2, arg1);
};

// 783 obf: bootstrap.caf.A
method_5164 = (arg0: class_13, arg1: number): void => {
    let var1 = true;
    try {
        if (!method_5169(arg0, arg1)) {
            var1 = false;
        }
    } catch ($ex) {
        {
            let var2 = '' + (arg0.field_3039! as { method_2507: () => string }).method_2507() + ' ';
            for (let var3 = arg0.field_3974 - 1; var3 >= 0; var3--) {
                var2 += ' ' + (arg0.field_3975[var3] as { field_3039: { method_2507: () => string } }).field_3039.method_2507();
            }
            var2 += ' ' + field_6702.opcode;
            const var4 = ($ex as { message: unknown }).message === undefined ? $ex : ($ex as { message: string }).message;
            if (var4 !== undefined) {
                var2 += ': ' + var4 + '\n';
            }
            field_6697.method_3880($ex as { message: unknown }, var2);
        }
    } finally {
        if (var1) {
            (arg0 as typeof arg0 & { method_1261: () => void }).method_1261();
        }
    }
};

// 783 obf: bootstrap.caf.D
const method_5169 = (arg0: class_13, arg1: number): boolean => {
    let var1: number | undefined = undefined;

    const var2 = field_6697.field_2679.method_3800();
    if (var2) {
        var1 = Date.now();
    }
    field_6701 = 0;
    while (true) {
        field_6701++;
        if (field_6701 > arg1) {
            throw new Error('916 ');
        }
        field_6702 = (
            arg0.field_3010 as Array<{
                // 783 obf: bootstrap._pwg
                opcode: unknown;

                // 783 obf: bootstrap._bbq
                execute: (arg0: class_13) => unknown;
            }>
        )[++arg0.commandPointer];
        if ((arg0.intOperands as number[])[arg0.commandPointer] === 1) {
            arg0.field_3043 = true;
        } else {
            arg0.field_3043 = false;
        }
        if (field_6702 === ClientScriptOpCode._return && arg0.field_3974 === 0) {
            if (var2) {
                field_6697.field_2679.method_3803((arg0.field_3039! as { method_2507: () => unknown }).method_2507(), Date.now() - var1!);
            }
            return true;
        }
        if (field_6702.execute === undefined) {
            return true;
        } else {
            if (var2) {
                field_6697.field_2679.method_3804(field_6702.opcode);
            }
            if (field_6702.execute(arg0)) {
                arg0.commandPointer--;
                (field_6705[field_6707++] as
                    { field_4098: class_13; hook: HookRequest; field_4099: number } | { field_4098: class_13; field_4099: number }) = {
                    field_4098: arg0,
                    field_4099: arg1
                };
                if (var2) {
                    field_6697.field_2679.method_3802((arg0.field_3039! as { method_2507: () => unknown }).method_2507());
                }
                return false;
            }
        }
    }
    return true;
};
