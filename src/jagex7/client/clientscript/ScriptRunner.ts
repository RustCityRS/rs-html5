import type { ConfigProvider } from '../config/ConfigProvider';
import type { FontProvider } from '../draw/FontProvider';
import type { RelationshipManager } from '../logic/social/RelationshipManager';
import type { StockmarketManager } from '../logic/stockmarket/StockmarketManager';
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
import { class_4 } from '../../unidentified/class_4';
import { class_22 } from '../../unidentified/class_22';
import { class_77 } from '../../unidentified/class_77';
import { class_68 } from '../../unidentified/class_68';
import { class_38 } from '../../unidentified/class_38';
import { ClientScriptState } from './ClientScriptState';
import { AccountCreation } from './ops/AccountCreation';
import { Audio_ } from './ops/Audio';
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
import { FileSystem } from './ops/FileSystem';
import { FriendChat } from './ops/FriendChat';
import { Friends_ } from './ops/Friends';
import { Ignores_ } from './ops/Ignores';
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
import { Telemetry_ } from './ops/Telemetry';
import { Video } from './ops/Video';
import { WebPageOps } from './ops/WebPageOps';
import { WorldMapOps } from './ops/WorldMapOps';
import { WorldSwitcher } from './ops/WorldSwitcher';

// 855 obf: bootstrap.bgr.s
let method_5215: (arg0: unknown) => void;
// 855 obf: bootstrap.bgr.r
let method_5216: (arg0: { method_1257: () => { getOnLoad: () => unknown }; method_1245: () => number }[]) => void;
// 855 obf: bootstrap.bgr.o
let method_5217: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
// 855 obf: bootstrap.bgr.a
let method_5218: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
// 855 obf: bootstrap.bgr.q
let method_5219: (arg0: HookRequest, arg1: number) => void;
// 855 obf: bootstrap.bgr.e
let method_5220: (arg0: {
    // 855 obf: bootstrap._wv
    method_2764: () => number;

    // 855 obf: bootstrap._xb
    method_2765: () => number;

    // 855 obf: bootstrap._xe
    method_2766: () => number;
}) => ClientScriptState;
// 855 obf: bootstrap.bgr.J
let method_5221: (
    arg0: {
        // 855 obf: bootstrap._wr
        method_2761: () => unknown;

        // 855 obf: bootstrap._wt
        method_2762: () => unknown;

        // 855 obf: bootstrap._wu
        method_2763: () => unknown;

        // 855 obf: bootstrap._wo
        method_2759: () => unknown;

        // 855 obf: bootstrap._wq
        method_2760: () => unknown;
    },
    arg1: number,
    arg2: ClientScriptState
) => void;
// 855 obf: bootstrap.bgr.C
let method_5222: (arg0: ClientScriptState, arg1: number) => void;

// Candidate method: _sp = runTriggerPathingEntity

// 855 obf: bootstrap.bgr.E
const field_6574 = false;
// 855 obf: bootstrap.bgr.K
let field_6575: {
    // 855 obf: bootstrap._coj
    interfaceManager: {
        method_1246: () => { method_1305: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2777: unknown } };
        method_2776: unknown;
    };
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
    // 855 obf: bootstrap._il
    field_1634: unknown;
    // 855 obf: bootstrap._cmb
    field_3647: unknown;
    // 855 obf: bootstrap._cle
    field_2463: unknown;
    // 855 obf: bootstrap._cmj
    field_2749: unknown;
    // 855 obf: bootstrap._cmh
    field_3669: unknown;
    // 855 obf: bootstrap._cmm
    field_3649: unknown;
    // 855 obf: bootstrap._cku
    field_1601: unknown;
    // 855 obf: bootstrap._cie
    field_3329: unknown;
    // 855 obf: bootstrap._clj
    field_3464: {
        service: () => void;
        method_2772: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        getByID: (arg0: unknown) => unknown;
    };

    // 855 obf: bootstrap._qg
    method_1976: () => unknown;
    // 855 obf: bootstrap._cmd
    field_3648: typeof PlayerGroupManager;
    // 855 obf: bootstrap._coc
    field_3936: {
        method_3849: () => unknown;
        method_3850: (arg0: unknown, arg1: unknown) => void;
        method_3851: (arg0: unknown, arg1: number) => void;
        method_3852: (arg0: unknown) => void;
        method_3853: (arg0: unknown) => void;
    };

    // 855 obf: bootstrap._cpf
    method_3854: (arg0: { field_581: unknown }, arg1: string) => void;
};
// 855 obf: bootstrap.bgr.d
let field_6576: ReturnType<typeof field_6575.interfaceManager.method_1246>;
// 855 obf: bootstrap.bgr.D
const field_6577 = 2e5;
// 855 obf: bootstrap.bgr.t
const field_6578 = field_6577 * 10;
// 855 obf: bootstrap.bgr.b
let field_6579 = 0;

// 855 obf: bootstrap.bgr.I
let field_6580: {
    // 855 obf: bootstrap._qxe
    opcode: unknown;

    // 855 obf: bootstrap._bbz
    execute: (arg0: ClientScriptState) => unknown;
};
// 855 obf: bootstrap.bgr.H
const field_6581 = new Array<ClientScriptState>(100);
// 855 obf: bootstrap.bgr.n
let field_6582 = 0;
// 855 obf: bootstrap.bgr.Q
let field_6583 = new Array<{ field_3937: ClientScriptState; hook: HookRequest; field_3938: number }>(100);
// 855 obf: bootstrap.bgr.O
let field_6584 = new Array<{ field_3937: ClientScriptState; field_3938: number; hook: HookRequest }>(100);
// 855 obf: bootstrap.bgr.M
let field_6585 = 0;

// 855 obf: bootstrap.bgr.A
let field_6587 = new Array<unknown>(100);
// 855 obf: bootstrap.bgr.N
let field_6588 = new Array<unknown>(100);
// 855 obf: bootstrap.bgr.x
let field_6589 = 0;
// 855 obf: bootstrap.bgr.j
let field_6590 = new Array<{ hook: HookRequest; field_3938: number }>(100);
// 855 obf: bootstrap.bgr.S
let field_6591 = new Array<{ hook: HookRequest; field_3938: number }>(100);
// 855 obf: bootstrap.bgr.R
let field_6592 = 0;
// 855 obf: bootstrap.bgr.k
let field_6593 = new Array<{ field_3939: unknown; field_3940: unknown; field_3941: unknown }>(100);
// 855 obf: bootstrap.bgr.z
const field_6594 = new Array<{ field_3939: unknown; field_3940: unknown; field_3941: unknown }>(100);
// 855 obf: bootstrap.bgr.y
let field_6595 = 0;
// 855 obf: bootstrap.bgr.L
let field_6596 = new Array<{ field_3939: unknown; field_3940: unknown; field_3941: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 855 obf: bootstrap.bgr.g
const field_6597 = new Array<{ field_3939: unknown; field_3940: unknown; field_3941: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 855 obf: bootstrap.bgr.h
let field_6598 = 0;

// 855 obf: bootstrap.bgr.v
const method_5223 = (arg0: unknown, arg1: number): boolean => {
    for (let var1 = 0; var1 < field_6585; var1++) {
        const var2 = field_6583[var1].field_3937;
        if ((var2.field_3001! as { method_2759: () => unknown }).method_2759() === arg0 && (var2 as typeof var2 & { field_3942: unknown }).field_3942 === arg1) {
            return true;
        }
        if (var2.field_3009 !== undefined) {
            if ((var2.field_3009 as { method_1231: () => { scriptID: unknown } }).method_1231().scriptID === arg0 && (var2.field_3009 as { method_1245: () => unknown }).method_1245() === arg1) {
                return true;
            }
        }
    }
    for (let var3 = 0; var3 < field_6592; var3++) {
        if ((field_6590[var3].hook.method_1231() as { scriptID: unknown }).scriptID === arg0 && field_6590[var3].hook.method_1245() === arg1) {
            return true;
        }
    }
    return false;
};

// 855 obf: bootstrap.bgr.s
method_5215 = (arg0: unknown): void => {
    const var1 = field_6576.method_1305(arg0, false, field_6575.interfaceManager.method_2776);
    if (var1 !== null) {
        method_5216((var1.method_2777 as () => { method_1257: () => { getOnLoad: () => unknown }; method_1245: () => number }[])());
    } else {
        field_6587[field_6589++] = arg0;
    }
};

// 855 obf: bootstrap.bgr.r
method_5216 = (arg0: { method_1257: () => { getOnLoad: () => unknown }; method_1245: () => number }[]): void => {
    for (let var1 = 0; var1 < arg0.length; var1++) {
        const var2 = arg0[var1];
        const var3 = var2.method_1257();
        if (var3 !== undefined) {
            const var4 = var3.getOnLoad();
            if (var4 !== null) {
                const var5 = HookRequest(var4, var2.method_1245(), var2);
                method_5219(var5, field_6578);
            }
        }
    }
};

// 855 obf: bootstrap.bgr.o
method_5217 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => {
    const var1 = field_6575.field_3464.method_2772(arg0, arg1, arg2);
    if (var1 === undefined) {
        return;
    }
    if (var1 === null) {
        field_6596[field_6598++] = {
            field_3939: arg0,
            field_3940: arg1,
            field_3941: arg2,
            mouseX: arg3,
            mouseY: arg4
        };
        return;
    }
    const var2 = method_5220(
        var1 as {
            // 855 obf: bootstrap._wv
            method_2764: () => number;

            // 855 obf: bootstrap._xb
            method_2765: () => number;

            // 855 obf: bootstrap._xe
            method_2766: () => number;
        }
    );
    if (arg0 === ClientTriggerType.field_1563 || arg0 === ClientTriggerType.field_1565 || arg0 === ClientTriggerType.field_1564) {
        var2.field_3002[0] = arg1;
        var2.field_3002[1] = arg3;
        var2.field_3002[2] = arg4;
    } else if (arg0 === ClientTriggerType.field_1558 || arg0 === ClientTriggerType.field_1559 || arg0 === ClientTriggerType.field_1560 || arg0 === ClientTriggerType.field_1561 || arg0 === ClientTriggerType.field_1562) {
        var2.field_3002[0] = arg1;
    }

    method_5221(
        var1 as {
            // 855 obf: bootstrap._wr
            method_2761: () => unknown;

            // 855 obf: bootstrap._wt
            method_2762: () => unknown;

            // 855 obf: bootstrap._wu
            method_2763: () => unknown;

            // 855 obf: bootstrap._wo
            method_2759: () => unknown;

            // 855 obf: bootstrap._wq
            method_2760: () => unknown;
        },
        field_6577,
        var2
    );
};

// 855 obf: bootstrap.bgr.G
// 855 obf: bootstrap.bgr
export class ScriptRunner {
    private constructor() {}

    // 855 obf: bootstrap.bgr._ry
    static method_3746(): number {
        return field_6579;
    }

    // 855 obf: bootstrap.bgr._rz
    static method_3303(): number {
        return field_6585;
    }

    // 855 obf: bootstrap.bgr._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._coj
        interfaceManager: {
            method_1246: () => { method_1305: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2777: unknown } };
            method_2776: unknown;
        };
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
        // 855 obf: bootstrap._cmb
        field_3647: typeof ClanManager;
        // 855 obf: bootstrap._cle
        field_2463: typeof WorldSwitcher_;
        // 855 obf: bootstrap._cmj
        field_2749: typeof RelationshipManager;
        // 855 obf: bootstrap._cmh
        field_3669: typeof FriendChatManager;
        // 855 obf: bootstrap._cmm
        field_3649: typeof StockmarketManager;
        // 855 obf: bootstrap._cku
        field_1601: typeof FontProvider;
        // 855 obf: bootstrap._cie
        field_3329: typeof LoginManager;
        // 855 obf: bootstrap._clj
        field_3464: {
            service: () => void;
            method_2772: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            getByID: (arg0: unknown) => unknown;
        };

        // 855 obf: bootstrap._qg
        method_1976: () => unknown;
        // 855 obf: bootstrap._cmd
        field_3648: typeof PlayerGroupManager;
        // 855 obf: bootstrap._coc
        field_3936: {
            method_3849: () => unknown;
            method_3850: (arg0: unknown, arg1: unknown) => void;
            method_3851: (arg0: unknown, arg1: number) => void;
            method_3852: (arg0: unknown) => void;
            method_3853: (arg0: unknown) => void;
        };

        // 855 obf: bootstrap._cpf
        method_3854: (arg0: { field_581: unknown }, arg1: string) => void;
    }): void {
        field_6575 = arg0;
        {
            field_6576 = field_6575.interfaceManager.method_1246();
            (AccountCreation.method_1 as ((arg0: typeof field_6575) => void) & typeof AccountCreation.method_1)(field_6575);
            (Audio_.method_1 as ((arg0: typeof field_6575, arg1: typeof GameStateManager) => void) & typeof Audio_.method_1)(
                field_6575,
                field_6575.field_1322
            );
            (BugReporting.method_1 as ((arg0: typeof field_6575) => void) & typeof BugReporting.method_1)(field_6575);
            (Camera__.method_1 as ((arg0: typeof field_6575, arg1: typeof GameStateManager) => void) & typeof Camera__.method_1)(
                field_6575,
                field_6575.field_1322
            );
            (DetailOptions.method_1 as ((arg0: typeof field_6575) => void) & typeof DetailOptions.method_1)(field_6575);
            (Entities.method_1 as ((arg0: typeof field_6575) => void) & typeof Entities.method_1)(field_6575);
            (
                InterfaceComponents.method_1 as ((arg0: typeof field_6575, arg1: typeof field_6576) => void) &
                    typeof InterfaceComponents.method_1
            )(field_6575, field_6576);
            (
                InterfaceCore.method_1 as ((
                    arg0: unknown,
                    arg1: typeof field_6576,
                    arg2: {
                        method_1246: () => { method_1305: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2777: unknown } };
                        method_2776: unknown;
                    }
                ) => void) &
                    typeof InterfaceCore.method_1
            )(field_6575.field_1634, field_6576, field_6575.interfaceManager);
            InterfaceHooks.method_1(field_6575.field_1634, field_6576, field_6575.interfaceManager);
            (
                InterfaceMisc.method_1 as ((
                    arg0: typeof field_6575,
                    arg1: typeof field_6576,
                    arg2: {
                        method_1246: () => { method_1305: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_2777: unknown } };
                        method_2776: unknown;
                    },
                    arg3: unknown
                ) => void) &
                    typeof InterfaceMisc.method_1
            )(field_6575, field_6576, field_6575.interfaceManager, field_6575.field_3647);
            (MiniMenuOps.method_1 as ((arg0: typeof field_6575) => void) & typeof MiniMenuOps.method_1)(field_6575);
            (Scene.method_1 as ((arg0: typeof field_6575) => void) & typeof Scene.method_1)(field_6575);
            (Video.method_1 as ((arg0: typeof field_6575) => void) & typeof Video.method_1)(field_6575);
            (WorldMapOps.method_1 as ((arg0: typeof field_6575) => void) & typeof WorldMapOps.method_1)(field_6575);
        }
        const var1 = Maths;
        (Chat_.method_1 as ((arg0: typeof field_6575) => void) & typeof Chat_.method_1)(field_6575);
        (Clans.method_1 as ((arg0: typeof field_6575, arg1: unknown) => void) & typeof Clans.method_1)(field_6575, field_6575.field_3647);
        (
            ClientStateOps.method_1 as ((arg0: typeof field_6575, arg1: typeof GameStateManager, arg2: unknown) => void) &
                typeof ClientStateOps.method_1
        )(field_6575, field_6575.field_1322, field_6575.field_2463);
        (Core.method_1 as ((arg0: typeof field_6575) => void) & typeof Core.method_1)(field_6575);
        (class_22.method_1 as ((arg0: unknown) => void) & typeof class_22.method_1)(
            field_6575.field_1634 as {
                method_1317: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_3781: () => unknown; method_3782: (arg0: unknown) => unknown }
                    | {
                          method_3783: () => unknown;
                          method_3781: () => unknown;
                          method_3782: (arg0: unknown) => unknown;
                          method_3784: (arg0: unknown) => unknown;
                      }
                    | { method_3781: () => unknown; method_3785: (arg0: unknown) => unknown }
                    | { method_3786: () => unknown }
                    | { method_3781: () => unknown; method_3787: (arg0: unknown) => unknown }
                    | { method_3783: () => unknown; method_3781: () => unknown; method_3787: (arg0: unknown) => unknown };
            }
        );
        (ConfigMapElement.method_1 as ((arg0: typeof field_6575) => void) & typeof ConfigMapElement.method_1)(field_6575);
        (ConfigMisc.method_1 as ((arg0: unknown) => void) & typeof ConfigMisc.method_1)(
            field_6575.field_1634 as {
                method_1317: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | { method_3485: () => unknown; method_3486: () => unknown; method_1386: () => unknown }
                    | { method_2003: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_3487: () => unknown }
                    | { method_3488: () => unknown; method_3489: () => unknown; method_3490: () => unknown };
            }
        );
        (
            ConfigObjects.method_1 as ((arg0: typeof field_6575, arg1: unknown, arg2: typeof GameStateManager) => void) &
                typeof ConfigObjects.method_1
        )(
            field_6575,
            field_6575.field_1634 as {
                method_1317: (
                    arg0: number,
                    arg1: unknown
                ) =>
                    | {
                          getName: () => unknown;
                          method_3430: () => unknown;
                          method_2285: () => unknown;
                          method_2271: () => unknown;
                          method_2272: () => unknown;
                          getID: () => unknown;
                          method_2273: () => unknown;
                          method_2274: () => unknown;
                          method_3440: () => unknown;
                          method_3437: () => unknown;
                          method_3438: () => unknown;
                          method_3439: () => unknown;
                          isMembers: () => unknown;
                          method_3429: () => unknown;
                          method_1387: () => unknown;
                          method_1388: () => unknown;
                          method_1379: () => unknown;
                      }
                    | { method_1389: () => unknown }
                    | { method_3425: () => unknown }
                    | { method_2003: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_3485: () => unknown; method_3486: () => unknown; method_1386: () => unknown }
                    | { method_3427: (arg0: unknown) => unknown };
                method_3745: () => unknown;
            },
            field_6575.field_1322
        );
        (ConfigQuests.method_1 as ((arg0: typeof field_6575, arg1: unknown) => void) & typeof ConfigQuests.method_1)(
            field_6575,
            field_6575.field_1634
        );
        (DateAndTime.method_1 as ((arg0: typeof field_6575) => void) & typeof DateAndTime.method_1)(field_6575);
        (Debug.method_1 as ((arg0: typeof field_6575) => void) & typeof Debug.method_1)(field_6575);
        (FileSystem.method_1 as ((arg0: typeof field_6575) => void) & typeof FileSystem.method_1)(field_6575);
        (Friends_.method_1 as ((arg0: typeof field_6575, arg1: unknown) => void) & typeof Friends_.method_1)(
            field_6575,
            field_6575.field_2749
        );
        (FriendChat.method_1 as ((arg0: typeof field_6575, arg1: unknown) => void) & typeof FriendChat.method_1)(
            field_6575,
            field_6575.field_3669
        );
        (Ignores_.method_1 as ((arg0: typeof field_6575, arg1: unknown) => void) & typeof Ignores_.method_1)(
            field_6575,
            field_6575.field_2749
        );
        (Inventories_.method_1 as ((arg0: typeof field_6575) => void) & typeof Inventories_.method_1)(field_6575);
        class_38.method_1(field_6575);
        (Login.method_1 as ((arg0: typeof field_6575) => void) & typeof Login.method_1)(field_6575);
        (MiscOps.method_1 as ((arg0: typeof field_6575) => void) & typeof MiscOps.method_1)(field_6575);
        (PlayerGroups.method_1 as ((arg0: typeof field_6575) => void) & typeof PlayerGroups.method_1)(field_6575);
        (class_77.method_1 as ((arg0: typeof field_6575) => void) & typeof class_77.method_1)(field_6575);
        (class_68.method_1 as ((arg0: typeof field_6575) => void) & typeof class_68.method_1)(field_6575);
        (class_4.method_1 as ((arg0: typeof field_6575, arg1: unknown) => void) & typeof class_4.method_1)(
            field_6575,
            field_6575.field_3649
        );
        (Strings.method_1 as ((arg0: typeof field_6575, arg1: unknown) => void) & typeof Strings.method_1)(
            field_6575,
            field_6575.field_1601
        );
        Telemetry_.method_1(field_6575);
        (WebPageOps.method_1 as ((arg0: typeof field_6575) => void) & typeof WebPageOps.method_1)(field_6575);
        (WorldSwitcher.method_1 as ((arg0: typeof field_6575, arg1: unknown, arg2: unknown) => void) & typeof WorldSwitcher.method_1)(
            field_6575,
            field_6575.field_2463,
            field_6575.field_3329
        );
    }

    // 855 obf: bootstrap.bgr._rw
    static method_124(): void {
        field_6575.field_3464.service();
        let var1 = field_6583;
        field_6583 = field_6584;
        field_6584 = var1;
        let var2 = field_6585;
        field_6585 = 0;
        for (let var3 = 0; var3 < var2; var3++) {
            method_5222(field_6584[var3].field_3937, field_6584[var3].field_3938);
        }
        var1 = field_6587 as { field_3937: ClientScriptState; hook: HookRequest; field_3938: number }[];
        field_6587 = field_6588;
        field_6588 = var1;
        var2 = field_6589;
        field_6589 = 0;
        for (let var4 = 0; var4 < var2; var4++) {
            method_5215(field_6588[var4]);
        }
        var1 = field_6590 as { field_3937: ClientScriptState; hook: HookRequest; field_3938: number }[];
        field_6590 = field_6591;
        field_6591 = var1;
        var2 = field_6592;
        field_6592 = 0;
        for (let var5 = 0; var5 < var2; var5++) {
            method_5219(field_6591[var5].hook, field_6591[var5].field_3938);
        }
        (var1 as
            | { field_3937: ClientScriptState; hook: HookRequest; field_3938: number }[]
            | { field_3939: unknown; field_3940: unknown; field_3941: unknown }[]) = field_6593;
        field_6593 = field_6594;
        var2 = field_6595;
        field_6595 = 0;
        for (let var6 = 0; var6 < var2; var6++) {
            method_5218(field_6594[var6].field_3939, field_6594[var6].field_3940, field_6594[var6].field_3941);
        }
        (var1 as
            | { field_3937: ClientScriptState; hook: HookRequest; field_3938: number }[]
            | { field_3939: unknown; field_3940: unknown; field_3941: unknown; mouseX: unknown; mouseY: unknown }[]) = field_6596;
        field_6596 = field_6597;
        var2 = field_6598;
        field_6598 = 0;
        for (let var7 = 0; var7 < var2; var7++) {
            method_5217(
                field_6596[var7].field_3939,
                field_6596[var7].field_3940,
                field_6596[var7].field_3941,
                field_6596[var7].mouseX,
                field_6596[var7].mouseY
            );
        }
    }

    // 855 obf: bootstrap.bgr._sb
    static readonly method_3855: (arg0: unknown, arg1: number) => boolean = method_5223;

    // 855 obf: bootstrap.bgr._sd
    static method_1255(arg0: {
        // 855 obf: bootstrap._kgv
        method_1231: () => { scriptID: unknown };

        // 855 obf: bootstrap._gfi
        method_1245: () => number;

        // 855 obf: bootstrap._khb
        method_1235: () => number;

        // 855 obf: bootstrap._khc
        method_1236: () => number;

        // 855 obf: bootstrap._kgz
        method_1234: () => unknown;

        // 855 obf: bootstrap._khe
        method_1237: () => number;

        // 855 obf: bootstrap._khf
        method_1238: () => unknown;

        // 855 obf: bootstrap._khh
        method_1239: () => unknown;

        // 855 obf: bootstrap._khj
        method_1240: () => unknown;

        // 855 obf: bootstrap._khl
        method_1241: () => number;

        // 855 obf: bootstrap._khm
        method_1242: () => number;

        // 855 obf: bootstrap._kho
        method_1243: () => unknown;

        // 855 obf: bootstrap._khp
        method_1244: () => unknown;
    }): void {
        if (method_5223(arg0.method_1231().scriptID, arg0.method_1245())) {
            return;
        }
        (method_5219 as ((arg0_2: typeof arg0, arg1: number) => void) & typeof method_5219)(arg0, field_6577);
    }

    // 855 obf: bootstrap.bgr._sf
    static readonly method_3047: (arg0: unknown) => void = method_5215;

    // 855 obf: bootstrap.bgr._sh
    static readonly method_3856: (arg0: { method_1257: () => { getOnLoad: () => unknown }; method_1245: () => number }[]) => void =
        method_5216;

    // 855 obf: bootstrap.bgr._sn
    static readonly method_1167: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void = method_5217;

    // 855 obf: bootstrap.bgr.m
    // 855 obf: bootstrap.bgr._sp
    static method_3260(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._fuk
            method_89: () => number;

            // 855 obf: bootstrap._wmt
            method_2991: () => unknown;
        },
        arg4: unknown
    ): undefined {
        const var1 = field_6575.field_3464.method_2772(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6585 > 0) {
            return;
        }
        const var2 = method_5220(
            var1 as {
                // 855 obf: bootstrap._wv
                method_2764: () => number;

                // 855 obf: bootstrap._xb
                method_2765: () => number;

                // 855 obf: bootstrap._xe
                method_2766: () => number;
            }
        );
        (var2 as typeof var2 & { field_3942: unknown }).field_3942 = arg4;
        (var2.field_3005 as
            | {
                  // 855 obf: bootstrap._fuk
                  method_89: () => number;

                  // 855 obf: bootstrap._wmt
                  method_2991: () => unknown;
              }
            | undefined) = arg3;
        if (arg0 === ClientTriggerType.field_1571) {
            var2.field_3002[0] = arg4;
        }
        method_5221(
            var1 as {
                // 855 obf: bootstrap._wr
                method_2761: () => unknown;

                // 855 obf: bootstrap._wt
                method_2762: () => unknown;

                // 855 obf: bootstrap._wu
                method_2763: () => unknown;

                // 855 obf: bootstrap._wo
                method_2759: () => unknown;

                // 855 obf: bootstrap._wq
                method_2760: () => unknown;
            },
            field_6577,
            var2
        );
    }

    // 855 obf: bootstrap.bgr.i
    // 855 obf: bootstrap.bgr._sy
    static method_2909(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._bfd
            getID: () => unknown;
        }
    ): undefined {
        const var1 = field_6575.field_3464.method_2772(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6585 > 0) {
            return;
        }
        const var2 = method_5220(
            var1 as {
                // 855 obf: bootstrap._wv
                method_2764: () => number;

                // 855 obf: bootstrap._xb
                method_2765: () => number;

                // 855 obf: bootstrap._xe
                method_2766: () => number;
            }
        );
        (var2 as typeof var2 & { field_3942: unknown }).field_3942 = arg3.getID();
        (var2.field_3006 as {
            // 855 obf: bootstrap._bfd
            getID: () => unknown;
        } | null) = arg3;
        method_5221(
            var1 as {
                // 855 obf: bootstrap._wr
                method_2761: () => unknown;

                // 855 obf: bootstrap._wt
                method_2762: () => unknown;

                // 855 obf: bootstrap._wu
                method_2763: () => unknown;

                // 855 obf: bootstrap._wo
                method_2759: () => unknown;

                // 855 obf: bootstrap._wq
                method_2760: () => unknown;
            },
            field_6577,
            var2
        );
    }

    // 855 obf: bootstrap.bgr.c
    // 855 obf: bootstrap.bgr._tc
    static method_3590(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._iau
            method_1355: (arg0: number) => { field_1637: unknown };
        }
    ): undefined {
        const var1 = field_6575.field_3464.method_2772(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_6585 > 0) {
            return;
        }
        const var2 = method_5220(
            var1 as {
                // 855 obf: bootstrap._wv
                method_2764: () => number;

                // 855 obf: bootstrap._xb
                method_2765: () => number;

                // 855 obf: bootstrap._xe
                method_2766: () => number;
            }
        );
        (var2 as typeof var2 & { field_3942: unknown }).field_3942 = arg3.method_1355(0).field_1637;
        (var2.field_3008 as {
            // 855 obf: bootstrap._iau
            method_1355: (arg0: number) => { field_1637: unknown };
        } | null) = arg3;
        method_5221(
            var1 as {
                // 855 obf: bootstrap._wr
                method_2761: () => unknown;

                // 855 obf: bootstrap._wt
                method_2762: () => unknown;

                // 855 obf: bootstrap._wu
                method_2763: () => unknown;

                // 855 obf: bootstrap._wo
                method_2759: () => unknown;

                // 855 obf: bootstrap._wq
                method_2760: () => unknown;
            },
            field_6577,
            var2
        );
    }

    // 855 obf: bootstrap.bgr._ti
    static method_3629(arg0: unknown, arg1: unknown, arg2: unknown): undefined {
        const var1 = field_6575.field_3464.method_2772(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null) {
            field_6593[field_6595++] = {
                field_3939: arg0,
                field_3940: arg1,
                field_3941: arg2
            };
            return;
        }
        const var2 = method_5220(
            var1 as {
                // 855 obf: bootstrap._wv
                method_2764: () => number;

                // 855 obf: bootstrap._xb
                method_2765: () => number;

                // 855 obf: bootstrap._xe
                method_2766: () => number;
            }
        );
        (var2 as typeof var2 & { field_3942: number }).field_3942 = -1;
        method_5221(
            var1 as {
                // 855 obf: bootstrap._wr
                method_2761: () => unknown;

                // 855 obf: bootstrap._wt
                method_2762: () => unknown;

                // 855 obf: bootstrap._wu
                method_2763: () => unknown;

                // 855 obf: bootstrap._wo
                method_2759: () => unknown;

                // 855 obf: bootstrap._wq
                method_2760: () => unknown;
            },
            field_6577,
            var2
        );
    }
}

// 855 obf: bootstrap.bgr.a
method_5218 = ScriptRunner.method_3629;

// 855 obf: bootstrap.bgr.q
method_5219 = (arg0: HookRequest, arg1: number) => {
    const var1 = arg0.method_1231();
    const var2 = field_6575.field_3464.getByID((var1 as { scriptID: unknown }).scriptID);
    if (var2 === undefined) {
        return;
    }
    if (var2 === null || field_6585 > 0) {
        field_6590[field_6592++] = {
            hook: arg0,
            field_3938: arg1
        };
        return;
    }
    const var3 = method_5220(
        var2 as {
            // 855 obf: bootstrap._wv
            method_2764: () => number;

            // 855 obf: bootstrap._xb
            method_2765: () => number;

            // 855 obf: bootstrap._xe
            method_2766: () => number;
        }
    );
    (var3 as typeof var3 & { field_3942: number }).field_3942 = arg0.method_1245();
    let var4 = 0;
    let var5 = 0;
    let var6 = 0;
    for (let var7 = 0; var7 < (var1 as { field_2371: { length: number } }).field_2371.length; var7++) {
        if ((var1 as { field_2371: { isInteger: unknown }[] }).field_2371[var7].isInteger) {
            let var8 = (var1 as { field_2371: { value: number }[] }).field_2371[var7].value;
            if (var8 === -0x7fffffff) {
                var8 = arg0.method_1235();
            }
            if (var8 === -0x7ffffffe) {
                var8 = arg0.method_1236();
            }
            if (var8 === -0x7ffffffd) {
                const var9 = arg0.method_1234() as {
                    // 855 obf: bootstrap._hkc
                    method_1293: () => number;

                    // 855 obf: bootstrap._hke
                    getStaticID: () => number;
                };
                if (var9 === null) {
                    var8 = -1;
                } else {
                    var8 = var9.method_1293();
                }
            }
            if (var8 === -0x7ffffffc) {
                var8 = arg0.method_1237();
            }
            if (var8 === -0x7ffffffb) {
                const var10 = arg0.method_1234() as {
                    // 855 obf: bootstrap._hkc
                    method_1293: () => number;

                    // 855 obf: bootstrap._hke
                    getStaticID: () => number;
                };
                if (var10 === null) {
                    var8 = -1;
                } else {
                    var8 = var10.getStaticID();
                }
            }
            if (var8 === -0x7ffffffa) {
                const var11 = arg0.method_1238() as {
                    // 855 obf: bootstrap._hkc
                    method_1293: () => number;

                    // 855 obf: bootstrap._hke
                    getStaticID: () => number;
                };
                if (var11 === null) {
                    var8 = -1;
                } else {
                    var8 = var11.method_1293();
                }
            }
            if (var8 === -0x7ffffff9) {
                const var12 = arg0.method_1238() as {
                    // 855 obf: bootstrap._hkc
                    method_1293: () => number;

                    // 855 obf: bootstrap._hke
                    getStaticID: () => number;
                };
                if (var12 === null) {
                    var8 = -1;
                } else {
                    var8 = var12.getStaticID();
                }
            }
            if (var8 === -0x7ffffff8) {
                var8 = arg0.method_1239() as number;
            }
            if (var8 === -0x7ffffff7) {
                var8 = arg0.method_1240() as number;
            }
            if (var8 === -0x7ffffff6) {
                var8 = arg0.method_1241();
            }
            if (var8 === -0x7ffffff5) {
                var8 = arg0.method_1242();
            }
            var3.field_3002[var4++] = var8;
        } else if ((var1 as { field_2371: { isObject: unknown }[] }).field_2371[var7].isObject) {
            let var13 = (var1 as { field_2371: { value: number }[] }).field_2371[var7].value;
            if ((var13 as number | string) === 'event_opbase') {
                var13 = arg0.method_1243() as number;
            }
            var3.field_3003[var5++] = var13;
        } else if ((var1 as { field_2371: { isLong: unknown }[] }).field_2371[var7].isLong) {
            const var14 = (var1 as { field_2371: { value: number }[] }).field_2371[var7].value;
            var3.field_3004[var6++] = var14;
        }
    }
    (var3.field_3009 as HookRequest | undefined) = arg0;
    var3.field_1616 = arg0.method_1244() as number;
    method_5221(
        var2 as {
            // 855 obf: bootstrap._wr
            method_2761: () => unknown;

            // 855 obf: bootstrap._wt
            method_2762: () => unknown;

            // 855 obf: bootstrap._wu
            method_2763: () => unknown;

            // 855 obf: bootstrap._wo
            method_2759: () => unknown;

            // 855 obf: bootstrap._wq
            method_2760: () => unknown;
        },
        arg1,
        var3
    );
};

// 855 obf: bootstrap.bgr.e
method_5220 = (arg0) => {
    let var1: ClientScriptState & { method_942: () => void };

    if (field_6582 > 0) {
        const var2 = field_6581[--field_6582];
        delete field_6581[field_6582];
        var2.field_3002.length = arg0.method_2764();
        var2.field_3003.length = arg0.method_2765();
        var2.field_3004.length = arg0.method_2766();
        return var2;
    } else {
        var1 = ClientScriptState(field_6575.interfaceManager, arg0) as ClientScriptState & {
            method_942: () => void;
        };
        var1.method_942 = (): void => {
            field_6581[field_6582++] = var1;
            var1.field_3002.length = 0;
            var1.field_3003.length = 0;
            var1.field_3004.length = 0;
        };
        return var1;
    }
};

// 855 obf: bootstrap.bgr.J
method_5221 = (arg0, arg1: number, arg2: ClientScriptState): void => {
    arg2.field_2759 = 0;
    arg2.field_2761 = 0;
    arg2.commandPointer = -1;
    (arg2.field_3001 as {
        // 855 obf: bootstrap._wr
        method_2761: () => unknown;

        // 855 obf: bootstrap._wt
        method_2762: () => unknown;

        // 855 obf: bootstrap._wu
        method_2763: () => unknown;

        // 855 obf: bootstrap._wo
        method_2759: () => unknown;

        // 855 obf: bootstrap._wq
        method_2760: () => unknown;
    } | null) = arg0;
    arg2.field_2979 = arg0.method_2761();
    arg2.intOperands = arg0.method_2762();
    arg2.objectOperands = arg0.method_2763();
    arg2.gosubFrameCursor = 0;
    arg2.primaryVarDomains.length = 0;
    arg2.primaryVarDomains[VarDomainType.field_1111.serialID] = field_6575.method_1976();
    arg2.primaryVarDomains[VarDomainType.field_2256.serialID] = field_6575.field_1322.method_3563();
    arg2.primaryVarDomains[VarDomainType.field_2257.serialID] = field_6575.field_1322.method_3564();
    arg2.primaryVarDomains[VarDomainType.field_2240.serialID] = field_6575.field_3648.method_3848();
    if (arg2.activeClanSettings !== undefined) {
        arg2.primaryVarDomains[VarDomainType.field_2258.serialID] = arg2.activeClanSettings;
    }
    if (arg2.field_3005 !== undefined) {
        if ((arg2.field_3005 as { method_89: () => number }).method_89() === EntityType.field_1109) {
            arg2.primaryVarDomains[VarDomainType.field_1109.serialID] = (arg2.field_3005 as { method_2991: () => unknown }).method_2991();
        } else if ((arg2.field_3005 as { method_89: () => number }).method_89() === EntityType.field_1111) {
            arg2.secondaryVarDomains[VarDomainType.field_1111.serialID] = (arg2.field_3005 as { method_2991: () => unknown }).method_2991();
        }
    }
    {
        if (field_6575.field_3936.method_3849()) {
            field_6575.field_3936.method_3850(
                (arg2.field_3001! as { method_2759: () => unknown }).method_2759(),
                (arg2.field_3001! as { method_2760: () => unknown }).method_2760()
            );
        }
    }
    method_5222(arg2, arg1);
};

// 855 obf: bootstrap.bgr.C
method_5222 = (arg0: ClientScriptState, arg1: number): void => {
    let var1 = true;
    try {
        if (!method_5227(arg0, arg1)) {
            var1 = false;
        }
    } catch ($ex) {
        {
            let var2 = '' + (arg0.field_3001! as { method_2759: () => string }).method_2759() + ' ';
            for (let var3 = arg0.gosubFrameCursor - 1; var3 >= 0; var3--) {
                var2 += ' ' + (arg0.gosubFrames[var3] as { field_3001: { method_2759: () => string } }).field_3001.method_2759();
            }
            var2 += ' ' + field_6580.opcode;
            const var4 = ($ex as { field_581: unknown }).field_581 === undefined ? $ex : ($ex as { field_581: string }).field_581;
            if (var4 !== undefined) {
                var2 += ': ' + var4 + '\n';
            }
            field_6575.method_3854($ex as { field_581: unknown }, var2);
        }
    } finally {
        if (var1) {
            (arg0 as typeof arg0 & { method_942: () => void }).method_942();
        }
    }
};

// 855 obf: bootstrap.bgr.F
const method_5227 = (arg0: ClientScriptState, arg1: number): boolean => {
    let var1: number | undefined = undefined;

    let var2 = false;
    {
        var2 = field_6575.field_3936.method_3849() as boolean;
    }
    if (var2) {
        var1 = Date.now();
    }
    field_6579 = 0;
    while (true) {
        field_6579++;
        if (field_6579 > arg1) {
            throw new Error('797 ');
        }
        field_6580 = (
            arg0.field_2979 as Array<{
                // 855 obf: bootstrap._qxe
                opcode: unknown;

                // 855 obf: bootstrap._bbz
                execute: (arg0: ClientScriptState) => unknown;
            }>
        )[++arg0.commandPointer];
        if ((arg0.intOperands as number[])[arg0.commandPointer] === 1) {
            arg0.dotCommand = true;
        } else {
            arg0.dotCommand = false;
        }
        if (field_6580 === ClientScriptOpCode._return && arg0.gosubFrameCursor === 0) {
            if (var2) {
                field_6575.field_3936.method_3851((arg0.field_3001! as { method_2759: () => unknown }).method_2759(), Date.now() - var1!);
            }
            return true;
        }
        if (field_6580.execute === undefined) {
            return true;
        } else {
            if (var2) {
                field_6575.field_3936.method_3852(field_6580.opcode);
            }
            if (field_6580.execute(arg0)) {
                arg0.commandPointer--;
                (field_6583[field_6585++] as
                    | { field_3937: ClientScriptState; hook: HookRequest; field_3938: number }
                    | { field_3937: ClientScriptState; field_3938: number }) = {
                    field_3937: arg0,
                    field_3938: arg1
                };
                if (var2) {
                    field_6575.field_3936.method_3853((arg0.field_3001! as { method_2759: () => unknown }).method_2759());
                }
                return false;
            }
        }
    }
    return true;
};
