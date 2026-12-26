import type { ConfigProvider } from '../config/ConfigProvider';
import type { FontProvider } from '../draw/FontProvider';
import type { RelationshipManager } from '../logic/social/RelationshipManager';
import type { StockmarketManager } from '../logic/stockmarket/StockmarketManager';
import type { LoginManager } from '../login/LoginManager';
import type { ClanManager } from '../network/packethandlers/ClanManager';
import type { FriendChatManager } from '../network/packethandlers/FriendChatManager';
import type { GameStateManager } from '../GameStateManager';
import type { PlayerGroupManager } from '../network/packethandlers/PlayerGroupManager';
import type { HookProperties } from '../../game/runetek5/config/iftype/componentproperties/HookProperties';
import type { InterfaceDefinition } from '../../game/runetek5/config/iftype/InterfaceDefinition';
import type { LoadedClientScript as ScriptRunnerOptions4 } from '../../game/runetek5/script/ClientScript';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { EntityType } from '../../game/runetek5/scene/EntityType';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { ClientScriptState } from './ClientScriptState';
import { AccountCreation } from './ops/AccountCreation';
import { Audio } from './ops/Audio';
import { BugReporting } from './ops/BugReporting';
import { Camera_ } from './ops/Camera';
import { Chat } from './ops/Chat';
import { Clans } from './ops/Clans';
import { ClientStateOps } from './ops/ClientStateOps';
import { ConfigEnums } from './ops/ConfigEnums';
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
import { Ignores_ } from './ops/Ignores';
import { InterfaceComponents } from './ops/InterfaceComponents';
import { InterfaceCore } from './ops/InterfaceCore';
import { InterfaceHooks } from './ops/InterfaceHooks';
import { InterfaceMisc } from './ops/InterfaceMisc';
import { Inventories } from './ops/Inventories';
import { Javascript } from './ops/Javascript';
import { Login } from './ops/Login';
import { Maths } from './ops/Maths';
import { MiniMenuOps } from './ops/MiniMenuOps';
import { MiscOps } from './ops/MiscOps';
import { PlayerGroups } from './ops/PlayerGroups';
import { Resume } from './ops/Resume';
import { Scene } from './ops/Scene';
import { Stats } from './ops/Stats';
import { Stockmarket } from './ops/Stockmarket';
import { Strings } from './ops/Strings';
import { Telemetry } from './ops/Telemetry';
import { Video } from './ops/Video';
import { WebPageOps } from './ops/WebPageOps';
import { WorldMapOps } from './ops/WorldMapOps';
import { WorldSwitcher } from './ops/WorldSwitcher';

// 858 obf: bootstrap.cad.r
let method_3973: (arg0: unknown) => void;
// 858 obf: bootstrap.cad.q
let method_3974: (arg0: { getHooks: () => { getOnLoad: () => unknown }; method_1499: () => unknown }[]) => void;
// 858 obf: bootstrap.cad.m
let method_3975: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
// 858 obf: bootstrap.cad.a
let method_3976: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
// 858 obf: bootstrap.cad.o
let method_3977: (arg0: HookRequest, arg1: number) => void;
// 858 obf: bootstrap.cad.e
let method_3978: (arg0: {
    // 858 obf: bootstrap._xh
    getIntLocalCount: () => number;

    // 858 obf: bootstrap._xi
    getStringLocalCount: () => number;

    // 858 obf: bootstrap._xj
    getLongLocalCount: () => number;
}) => ClientScriptState;
// 858 obf: bootstrap.cad.J
let method_3979: (arg0: ScriptRunnerOptions4, arg1: number, arg2: ClientScriptState) => void;
// 858 obf: bootstrap.cad.C
let method_3980: (arg0: ClientScriptState, arg1: number) => void;

// 858 obf: bootstrap.cad.E
const field_4631 = false;
// 858 obf: bootstrap.cad.Q
let field_4632: {
    // 858 obf: bootstrap._cpt
    interfaceManager: {
        method_1925: () => { getInterface: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_1685: unknown } };
        method_1682: unknown;
    };
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
    // 858 obf: bootstrap._ib
    configProvider: unknown;
    // 858 obf: bootstrap._cnj
    clanManager: unknown;
    // 858 obf: bootstrap._cmp
    worldSwitcher: unknown;
    // 858 obf: bootstrap._cnr
    relationshipManager: unknown;
    // 858 obf: bootstrap._cno
    friendChatManager: unknown;
    // 858 obf: bootstrap._cnv
    stockmarketManager: unknown;
    // 858 obf: bootstrap._cmh
    field_1582: unknown;
    // 858 obf: bootstrap._cju
    loginManager$0: unknown;
    // 858 obf: bootstrap._cmt
    clientScriptHelpers: {
        service: () => void;
        getByTrigger: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        getByID: (arg0: unknown) => unknown;
    };

    // 858 obf: bootstrap._qe
    getVarValueProvider: () => unknown;
    // 858 obf: bootstrap._cnl
    playerGroupManager: typeof PlayerGroupManager;
    // 858 obf: bootstrap._cpn
    debugTopBar: {
        method_2604: () => unknown;
        method_2605: (arg0: unknown, arg1: unknown) => void;
        method_2606: (arg0: unknown, arg1: number) => void;
        method_2607: (arg0: unknown) => void;
        method_2608: (arg0: unknown) => void;
    };

    // 858 obf: bootstrap._cqf
    method_2609: (arg0: { field_860: unknown }, arg1: string) => void;
};
// 858 obf: bootstrap.cad.u
let field_4633: ReturnType<typeof field_4632.interfaceManager.method_1925>;
// 858 obf: bootstrap.cad.D
const field_4634 = 2e5;
// 858 obf: bootstrap.cad.v
const field_4635 = field_4634 * 10;
// 858 obf: bootstrap.cad.b
let field_4636 = 0;

// 858 obf: bootstrap.cad.I
let field_4637: ClientScriptOpCode;
// 858 obf: bootstrap.cad.H
const field_4638 = new Array<ClientScriptState>(100);
// 858 obf: bootstrap.cad.n
let field_4639 = 0;
// 858 obf: bootstrap.cad.O
let field_4640 = new Array<{ field_2145: ClientScriptState; hook: HookRequest; field_2146: number }>(100);
// 858 obf: bootstrap.cad.N
let field_4641 = new Array<{ field_2145: ClientScriptState; field_2146: number; hook: HookRequest }>(100);
// 858 obf: bootstrap.cad.L
let field_4642 = 0;

// 858 obf: bootstrap.cad.A
let field_4644 = new Array<unknown>(100);
// 858 obf: bootstrap.cad.M
let field_4645 = new Array<unknown>(100);
// 858 obf: bootstrap.cad.x
let field_4646 = 0;
// 858 obf: bootstrap.cad.i
let field_4647 = new Array<{ hook: HookRequest; field_2146: number }>(100);
// 858 obf: bootstrap.cad.S
let field_4648 = new Array<{ hook: HookRequest; field_2146: number }>(100);
// 858 obf: bootstrap.cad.R
let field_4649 = 0;
// 858 obf: bootstrap.cad.k
let field_4650 = new Array<{ field_2147: unknown; field_2148: unknown; field_2149: unknown }>(100);
// 858 obf: bootstrap.cad.z
const field_4651 = new Array<{ field_2147: unknown; field_2148: unknown; field_2149: unknown }>(100);
// 858 obf: bootstrap.cad.y
let field_4652 = 0;
// 858 obf: bootstrap.cad.K
let field_4653 = new Array<{ field_2147: unknown; field_2148: unknown; field_2149: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 858 obf: bootstrap.cad.g
const field_4654 = new Array<{ field_2147: unknown; field_2148: unknown; field_2149: unknown; mouseX: unknown; mouseY: unknown }>(100);
// 858 obf: bootstrap.cad.h
let field_4655 = 0;

// 858 obf: bootstrap.cad.t
const method_3981 = (arg0: unknown, arg1: unknown): boolean => {
    for (let var1 = 0; var1 < field_4642; var1++) {
        const var2 = field_4640[var1].field_2145;
        if (var2.script!.getScriptID() === arg0 && (var2 as typeof var2 & { field_2150: unknown }).field_2150 === arg1) {
            return true;
        }
        if (var2.field_1935 !== undefined) {
            if ((var2.field_1935 as { method_2196: () => { scriptID: unknown } }).method_2196().scriptID === arg0 && (var2.field_1935 as { method_1499: () => unknown }).method_1499() === arg1) {
                return true;
            }
        }
    }
    for (let var3 = 0; var3 < field_4649; var3++) {
        if ((field_4647[var3].hook.method_2196() as { scriptID: unknown }).scriptID === arg0 && field_4647[var3].hook.method_1499() === arg1) {
            return true;
        }
    }
    return false;
};

// 858 obf: bootstrap.cad.r
method_3973 = (arg0: unknown): void => {
    const var1 = field_4633.getInterface(arg0, false, field_4632.interfaceManager.method_1682);
    if (var1 !== null) {
        method_3974((var1.method_1685 as () => { getHooks: () => { getOnLoad: () => unknown }; method_1499: () => unknown }[])());
    } else {
        field_4644[field_4646++] = arg0;
    }
};

// 858 obf: bootstrap.cad.q
method_3974 = (arg0: { getHooks: () => { getOnLoad: () => unknown }; method_1499: () => unknown }[]): void => {
    for (let var1 = 0; var1 < arg0.length; var1++) {
        const var2 = arg0[var1];
        const var3 = var2.getHooks();
        if (var3 !== undefined) {
            const var4 = var3.getOnLoad();
            if (var4 !== null) {
                const var5 = HookRequest(var4, var2.method_1499() as number, var2);
                method_3977(var5, field_4635);
            }
        }
    }
};

// 858 obf: bootstrap.cad.m
method_3975 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => {
    const var1 = field_4632.clientScriptHelpers.getByTrigger(arg0, arg1, arg2);
    if (var1 === undefined) {
        return;
    }
    if (var1 === null) {
        field_4653[field_4655++] = {
            field_2147: arg0,
            field_2148: arg1,
            field_2149: arg2,
            mouseX: arg3,
            mouseY: arg4
        };
        return;
    }
    const var2 = method_3978(
        var1 as {
            // 858 obf: bootstrap._xh
            getIntLocalCount: () => number;

            // 858 obf: bootstrap._xi
            getStringLocalCount: () => number;

            // 858 obf: bootstrap._xj
            getLongLocalCount: () => number;
        }
    );
    if (arg0 === ClientTriggerType.WORLDMAPELEMENTMOUSEOVER || arg0 === ClientTriggerType.WORLDMAPELEMENTMOUSEREPEAT || arg0 === ClientTriggerType.WORLDMAPELEMENTMOUSELEAVE) {
        var2.intLocals[0] = arg1 as number;
        var2.intLocals[1] = arg3 as number;
        var2.intLocals[2] = arg4 as number;
    } else if (arg0 === ClientTriggerType.OPWORLDMAPELEMENT1 || arg0 === ClientTriggerType.OPWORLDMAPELEMENT2 || arg0 === ClientTriggerType.OPWORLDMAPELEMENT3 || arg0 === ClientTriggerType.OPWORLDMAPELEMENT4 || arg0 === ClientTriggerType.OPWORLDMAPELEMENT5) {
        var2.intLocals[0] = arg1 as number;
    }

    method_3979(var1 as ScriptRunnerOptions4, field_4634, var2);
};

// 858 obf: bootstrap.cad.G
// 858 obf: bootstrap.cad
export class ScriptRunner {
    private constructor() {}

    // 858 obf: bootstrap.cad._sd
    static method_2578(): number {
        return field_4636;
    }

    // 858 obf: bootstrap.cad._sg
    static method_2439(): number {
        return field_4642;
    }

    // 858 obf: bootstrap.cad._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cpt
        interfaceManager: {
            method_1925: () => { getInterface: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_1685: unknown } };
            method_1682: unknown;
        };
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
        // 858 obf: bootstrap._cnj
        clanManager: typeof ClanManager;
        // 858 obf: bootstrap._cmp
        worldSwitcher: unknown;
        // 858 obf: bootstrap._cnr
        relationshipManager: typeof RelationshipManager;
        // 858 obf: bootstrap._cno
        friendChatManager: typeof FriendChatManager;
        // 858 obf: bootstrap._cnv
        stockmarketManager: typeof StockmarketManager;
        // 858 obf: bootstrap._cmh
        field_1582: typeof FontProvider;
        // 858 obf: bootstrap._cju
        loginManager$0: typeof LoginManager;
        // 858 obf: bootstrap._cmt
        clientScriptHelpers: {
            service: () => void;
            getByTrigger: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            getByID: (arg0: unknown) => unknown;
        };

        // 858 obf: bootstrap._qe
        getVarValueProvider: () => unknown;
        // 858 obf: bootstrap._cnl
        playerGroupManager: typeof PlayerGroupManager;
        // 858 obf: bootstrap._cpn
        debugTopBar: {
            method_2604: () => unknown;
            method_2605: (arg0: unknown, arg1: unknown) => void;
            method_2606: (arg0: unknown, arg1: number) => void;
            method_2607: (arg0: unknown) => void;
            method_2608: (arg0: unknown) => void;
        };

        // 858 obf: bootstrap._cqf
        method_2609: (arg0: { field_860: unknown }, arg1: string) => void;
    }): void {
        field_4632 = arg0;
        {
            field_4633 = field_4632.interfaceManager.method_1925();
            (AccountCreation.method_7 as ((arg0: typeof field_4632) => void) & typeof AccountCreation.method_7)(field_4632);
            (Audio.method_7 as ((arg0: typeof field_4632, arg1: typeof GameStateManager) => void) & typeof Audio.method_7)(
                field_4632,
                field_4632.field_1434
            );
            (BugReporting.method_7 as ((arg0: typeof field_4632) => void) & typeof BugReporting.method_7)(field_4632);
            (Camera_.method_7 as ((arg0: typeof field_4632, arg1: typeof GameStateManager) => void) & typeof Camera_.method_7)(
                field_4632,
                field_4632.field_1434
            );
            (DetailOptions.method_7 as ((arg0: typeof field_4632) => void) & typeof DetailOptions.method_7)(field_4632);
            (Entities.method_7 as ((arg0: typeof field_4632) => void) & typeof Entities.method_7)(field_4632);
            (
                InterfaceComponents.method_7 as ((arg0: typeof field_4632, arg1: typeof field_4633) => void) &
                    typeof InterfaceComponents.method_7
            )(field_4632, field_4633);
            (
                InterfaceCore.method_7 as ((
                    arg0: unknown,
                    arg1: typeof field_4633,
                    arg2: {
                        method_1925: () => { getInterface: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_1685: unknown } };
                        method_1682: unknown;
                    }
                ) => void) &
                    typeof InterfaceCore.method_7
            )(field_4632.configProvider, field_4633, field_4632.interfaceManager);
            InterfaceHooks.method_7(field_4632.configProvider, field_4633, field_4632.interfaceManager);
            (
                InterfaceMisc.method_7 as ((
                    arg0: typeof field_4632,
                    arg1: typeof field_4633,
                    arg2: {
                        method_1925: () => { getInterface: (arg0: unknown, arg1: boolean, arg2: unknown) => { method_1685: unknown } };
                        method_1682: unknown;
                    },
                    arg3: unknown
                ) => void) &
                    typeof InterfaceMisc.method_7
            )(field_4632, field_4633, field_4632.interfaceManager, field_4632.clanManager);
            (MiniMenuOps.method_7 as ((arg0: typeof field_4632) => void) & typeof MiniMenuOps.method_7)(field_4632);
            (Scene.method_7 as ((arg0: typeof field_4632) => void) & typeof Scene.method_7)(field_4632);
            (Video.method_7 as ((arg0: typeof field_4632) => void) & typeof Video.method_7)(field_4632);
            (WorldMapOps.method_7 as ((arg0: typeof field_4632) => void) & typeof WorldMapOps.method_7)(field_4632);
        }
        const var1 = Maths;
        (Chat.method_7 as ((arg0: typeof field_4632) => void) & typeof Chat.method_7)(field_4632);
        (Clans.method_7 as ((arg0: typeof field_4632, arg1: unknown) => void) & typeof Clans.method_7)(field_4632, field_4632.clanManager);
        (
            ClientStateOps.method_7 as ((arg0: typeof field_4632, arg1: typeof GameStateManager, arg2: unknown) => void) &
                typeof ClientStateOps.method_7
        )(field_4632, field_4632.field_1434, field_4632.worldSwitcher);
        (Core.method_7 as ((arg0: typeof field_4632) => void) & typeof Core.method_7)(field_4632);
        (ConfigEnums.method_7 as ((arg0: unknown) => void) & typeof ConfigEnums.method_7)(
            field_4632.configProvider as {
                getConfigType: (
                    arg0: number,
                    arg1: number
                ) =>
                    | { getOutputType: () => unknown; method_2525: (arg0: unknown) => unknown }
                    | {
                          getInputType: () => unknown;
                          getOutputType: () => unknown;
                          method_2525: (arg0: unknown) => unknown;
                          method_2526: (arg0: unknown) => unknown;
                      }
                    | { getOutputType: () => unknown; method_2527: (arg0: unknown) => unknown }
                    | { getOutputCount: () => unknown }
                    | { getOutputType: () => unknown; method_2528: (arg0: unknown) => unknown }
                    | { getInputType: () => unknown; getOutputType: () => unknown; method_2528: (arg0: unknown) => unknown };
            }
        );
        (ConfigMapElement.method_7 as ((arg0: typeof field_4632) => void) & typeof ConfigMapElement.method_7)(field_4632);
        (ConfigMisc.method_7 as ((arg0: unknown) => void) & typeof ConfigMisc.method_7)(
            field_4632.configProvider as {
                getConfigType: (
                    arg0: number,
                    arg1: number
                ) =>
                    | { isString: () => unknown; getDefaultStr: () => unknown; method_1436: () => unknown }
                    | { getConfigParam: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { method_622: () => unknown }
                    | { getRandomReadyAnims: () => unknown; getRandomReadyAnimWeights: () => unknown; getReadyAnim: () => unknown };
            }
        );
        (
            ConfigObjects.method_7 as ((arg0: typeof field_4632, arg1: unknown, arg2: typeof GameStateManager) => void) &
                typeof ConfigObjects.method_7
        )(
            field_4632,
            field_4632.configProvider as {
                getConfigType: (
                    arg0: number,
                    arg1: number
                ) =>
                    | {
                          getName: () => unknown;
                          getCost: () => unknown;
                          getStackable: () => unknown;
                          getCertTemplate: () => unknown;
                          getCertLink: () => unknown;
                          getID: () => unknown;
                          getShardTemplate: () => unknown;
                          getShardLink: () => unknown;
                          getShardCount: () => unknown;
                          getWearPos: () => unknown;
                          getWearPos2: () => unknown;
                          getWearPos3: () => unknown;
                          isMembers: () => unknown;
                          getMultistack: () => unknown;
                          hasMinimenuColourOverride: () => unknown;
                          getMinimenuColour: () => unknown;
                          getCategory: () => unknown;
                      }
                    | { getGroundOps: () => unknown }
                    | { getInventoryOps: () => unknown }
                    | { getConfigParam: (arg0: unknown, arg1: unknown) => unknown; getParam: (arg0: unknown, arg1: unknown) => unknown }
                    | { isString: () => unknown; getDefaultStr: () => unknown; method_1436: () => unknown }
                    | { getInventoryCursor: (arg0: unknown) => unknown };
                getObjTypeList: () => unknown;
            },
            field_4632.field_1434
        );
        (ConfigQuests.method_7 as ((arg0: typeof field_4632, arg1: unknown) => void) & typeof ConfigQuests.method_7)(
            field_4632,
            field_4632.configProvider
        );
        (DateAndTime.method_7 as ((arg0: typeof field_4632) => void) & typeof DateAndTime.method_7)(field_4632);
        (Debug.method_7 as ((arg0: typeof field_4632) => void) & typeof Debug.method_7)(field_4632);
        (FileSystem.method_7 as ((arg0: typeof field_4632) => void) & typeof FileSystem.method_7)(field_4632);
        (Friends.method_7 as ((arg0: typeof field_4632, arg1: unknown) => void) & typeof Friends.method_7)(
            field_4632,
            field_4632.relationshipManager
        );
        (FriendChat.method_7 as ((arg0: typeof field_4632, arg1: unknown) => void) & typeof FriendChat.method_7)(
            field_4632,
            field_4632.friendChatManager
        );
        (Ignores_.method_7 as ((arg0: typeof field_4632, arg1: unknown) => void) & typeof Ignores_.method_7)(
            field_4632,
            field_4632.relationshipManager
        );
        (Inventories.method_7 as ((arg0: typeof field_4632) => void) & typeof Inventories.method_7)(field_4632);
        Javascript.method_7(field_4632);
        (Login.method_7 as ((arg0: typeof field_4632) => void) & typeof Login.method_7)(field_4632);
        (MiscOps.method_7 as ((arg0: typeof field_4632) => void) & typeof MiscOps.method_7)(field_4632);
        (PlayerGroups.method_7 as ((arg0: typeof field_4632) => void) & typeof PlayerGroups.method_7)(field_4632);
        (Resume.method_7 as ((arg0: typeof field_4632) => void) & typeof Resume.method_7)(field_4632);
        (Stats.method_7 as ((arg0: typeof field_4632) => void) & typeof Stats.method_7)(field_4632);
        (Stockmarket.method_7 as ((arg0: typeof field_4632, arg1: unknown) => void) & typeof Stockmarket.method_7)(
            field_4632,
            field_4632.stockmarketManager
        );
        (Strings.method_7 as ((arg0: typeof field_4632, arg1: unknown) => void) & typeof Strings.method_7)(
            field_4632,
            field_4632.field_1582
        );
        Telemetry.method_7(field_4632);
        (WebPageOps.method_7 as ((arg0: typeof field_4632) => void) & typeof WebPageOps.method_7)(field_4632);
        (WorldSwitcher.method_7 as ((arg0: typeof field_4632, arg1: unknown, arg2: unknown) => void) & typeof WorldSwitcher.method_7)(
            field_4632,
            field_4632.worldSwitcher,
            field_4632.loginManager$0
        );
    }

    // 858 obf: bootstrap.cad._rv
    static mainLogic(): void {
        field_4632.clientScriptHelpers.service();
        let var1 = field_4640;
        field_4640 = field_4641;
        field_4641 = var1;
        let var2 = field_4642;
        field_4642 = 0;
        for (let var3 = 0; var3 < var2; var3++) {
            method_3980(field_4641[var3].field_2145, field_4641[var3].field_2146);
        }
        var1 = field_4644 as { field_2145: ClientScriptState; hook: HookRequest; field_2146: number }[];
        field_4644 = field_4645;
        field_4645 = var1;
        var2 = field_4646;
        field_4646 = 0;
        for (let var4 = 0; var4 < var2; var4++) {
            method_3973(field_4645[var4]);
        }
        var1 = field_4647 as { field_2145: ClientScriptState; hook: HookRequest; field_2146: number }[];
        field_4647 = field_4648;
        field_4648 = var1;
        var2 = field_4649;
        field_4649 = 0;
        for (let var5 = 0; var5 < var2; var5++) {
            method_3977(field_4648[var5].hook, field_4648[var5].field_2146);
        }
        (var1 as
            | { field_2145: ClientScriptState; hook: HookRequest; field_2146: number }[]
            | { field_2147: unknown; field_2148: unknown; field_2149: unknown }[]) = field_4650;
        field_4650 = field_4651;
        var2 = field_4652;
        field_4652 = 0;
        for (let var6 = 0; var6 < var2; var6++) {
            method_3976(field_4651[var6].field_2147, field_4651[var6].field_2148, field_4651[var6].field_2149);
        }
        (var1 as
            | { field_2145: ClientScriptState; hook: HookRequest; field_2146: number }[]
            | { field_2147: unknown; field_2148: unknown; field_2149: unknown; mouseX: unknown; mouseY: unknown }[]) = field_4653;
        field_4653 = field_4654;
        var2 = field_4655;
        field_4655 = 0;
        for (let var7 = 0; var7 < var2; var7++) {
            method_3975(
                field_4653[var7].field_2147,
                field_4653[var7].field_2148,
                field_4653[var7].field_2149,
                field_4653[var7].mouseX,
                field_4653[var7].mouseY
            );
        }
    }

    // 858 obf: bootstrap.cad._si
    static readonly method_2610: (arg0: unknown, arg1: unknown) => boolean = method_3981;

    // 858 obf: bootstrap.cad._sj
    static method_2440(arg0: {
        // 858 obf: bootstrap._kha
        method_2196: () => { scriptID: unknown };

        // 858 obf: bootstrap._gek
        method_1499: () => number;

        // 858 obf: bootstrap._khf
        method_2200: () => number;

        // 858 obf: bootstrap._khg
        method_2201: () => number;

        // 858 obf: bootstrap._khe
        method_2199: () => unknown;

        // 858 obf: bootstrap._khh
        method_2202: () => number;

        // 858 obf: bootstrap._khj
        method_2203: () => unknown;

        // 858 obf: bootstrap._khl
        method_2204: () => unknown;

        // 858 obf: bootstrap._khm
        method_2205: () => unknown;

        // 858 obf: bootstrap._khn
        method_2206: () => number;

        // 858 obf: bootstrap._khp
        method_2207: () => number;

        // 858 obf: bootstrap._khq
        method_2208: () => unknown;

        // 858 obf: bootstrap._khr
        method_2209: () => unknown;
    }): void {
        if (method_3981(arg0.method_2196().scriptID, arg0.method_1499())) {
            return;
        }
        (method_3977 as ((arg0_2: typeof arg0, arg1: number) => void) & typeof method_3977)(arg0, field_4634);
    }

    // 858 obf: bootstrap.cad._sk
    static readonly method_1928: (arg0: unknown) => void = method_3973;

    // 858 obf: bootstrap.cad._sl
    static readonly method_2611: (arg0: { getHooks: () => HookProperties; method_1499: () => number }[]) => void = method_3974;

    // 858 obf: bootstrap.cad._sr
    static readonly method_2514: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void = method_3975;

    // 858 obf: bootstrap.cad.j
    // 858 obf: bootstrap.cad._su
    static runTriggerPathingEntity(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._ftx
            getEntityType: () => number;

            // 858 obf: bootstrap._wmh
            method_1865: () => unknown;
        },
        arg4: number
    ): undefined {
        const var1 = field_4632.clientScriptHelpers.getByTrigger(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_4642 > 0) {
            return;
        }
        const var2 = method_3978(
            var1 as {
                // 858 obf: bootstrap._xh
                getIntLocalCount: () => number;

                // 858 obf: bootstrap._xi
                getStringLocalCount: () => number;

                // 858 obf: bootstrap._xj
                getLongLocalCount: () => number;
            }
        ) as ClientScriptState & {
            field_2150: number;
        };
        var2.field_2150 = arg4;
        (var2.field_1931 as
            | {
                  // 858 obf: bootstrap._ftx
                  getEntityType: () => number;

                  // 858 obf: bootstrap._wmh
                  method_1865: () => unknown;
              }
            | undefined) = arg3;
        if (arg0 === ClientTriggerType.PROCESS_PLAYER) {
            var2.intLocals[0] = arg4;
        }
        method_3979(var1 as ScriptRunnerOptions4, field_4634, var2);
    }

    // 858 obf: bootstrap.cad.d
    // 858 obf: bootstrap.cad._tc
    static method_2612(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._bfv
            getID: () => unknown;
        }
    ): undefined {
        const var1 = field_4632.clientScriptHelpers.getByTrigger(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_4642 > 0) {
            return;
        }
        const var2 = method_3978(
            var1 as {
                // 858 obf: bootstrap._xh
                getIntLocalCount: () => number;

                // 858 obf: bootstrap._xi
                getStringLocalCount: () => number;

                // 858 obf: bootstrap._xj
                getLongLocalCount: () => number;
            }
        ) as ClientScriptState & {
            field_2150: unknown;
        };
        var2.field_2150 = arg3.getID();
        (var2.field_1932 as {
            // 858 obf: bootstrap._bfv
            getID: () => unknown;
        } | null) = arg3;
        method_3979(var1 as ScriptRunnerOptions4, field_4634, var2);
    }

    // 858 obf: bootstrap.cad.c
    // 858 obf: bootstrap.cad._tf
    static method_2613(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._iar
            method_2573: (arg0: number) => { objTypeID: unknown };
        }
    ): undefined {
        const var1 = field_4632.clientScriptHelpers.getByTrigger(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null || field_4642 > 0) {
            return;
        }
        const var2 = method_3978(
            var1 as {
                // 858 obf: bootstrap._xh
                getIntLocalCount: () => number;

                // 858 obf: bootstrap._xi
                getStringLocalCount: () => number;

                // 858 obf: bootstrap._xj
                getLongLocalCount: () => number;
            }
        ) as ClientScriptState & {
            field_2150: unknown;
        };
        var2.field_2150 = arg3.method_2573(0).objTypeID;
        (var2.field_1934 as {
            // 858 obf: bootstrap._iar
            method_2573: (arg0: number) => { objTypeID: unknown };
        } | null) = arg3;
        method_3979(var1 as ScriptRunnerOptions4, field_4634, var2);
    }

    // 858 obf: bootstrap.cad._tj
    static method_2614(arg0: unknown, arg1: unknown, arg2: unknown): undefined {
        const var1 = field_4632.clientScriptHelpers.getByTrigger(arg0, arg1, arg2);
        if (var1 === undefined) {
            return;
        }
        if (var1 === null) {
            field_4650[field_4652++] = {
                field_2147: arg0,
                field_2148: arg1,
                field_2149: arg2
            };
            return;
        }
        const var2 = method_3978(
            var1 as {
                // 858 obf: bootstrap._xh
                getIntLocalCount: () => number;

                // 858 obf: bootstrap._xi
                getStringLocalCount: () => number;

                // 858 obf: bootstrap._xj
                getLongLocalCount: () => number;
            }
        ) as ClientScriptState & {
            field_2150: number;
        };
        var2.field_2150 = -1;
        method_3979(var1 as ScriptRunnerOptions4, field_4634, var2);
    }
}

// 858 obf: bootstrap.cad.a
method_3976 = ScriptRunner.method_2614;

// 858 obf: bootstrap.cad.o
method_3977 = (arg0: HookRequest, arg1: number) => {
    const var1 = arg0.method_2196();
    const var2 = field_4632.clientScriptHelpers.getByID((var1 as { scriptID: unknown }).scriptID);
    if (var2 === undefined) {
        return;
    }
    if (var2 === null || field_4642 > 0) {
        field_4647[field_4649++] = {
            hook: arg0,
            field_2146: arg1
        };
        return;
    }
    const var3 = method_3978(
        var2 as {
            // 858 obf: bootstrap._xh
            getIntLocalCount: () => number;

            // 858 obf: bootstrap._xi
            getStringLocalCount: () => number;

            // 858 obf: bootstrap._xj
            getLongLocalCount: () => number;
        }
    ) as ClientScriptState & {
        field_2150: number;
    };
    var3.field_2150 = arg0.method_1499();
    let var4 = 0;
    let var5 = 0;
    let var6 = 0;
    for (let var7 = 0; var7 < (var1 as { field_1527: { length: number } }).field_1527.length; var7++) {
        if ((var1 as { field_1527: { isInteger: unknown }[] }).field_1527[var7].isInteger) {
            let var8 = (var1 as { field_1527: { value: number }[] }).field_1527[var7].value;
            if (var8 === -0x7fffffff) {
                var8 = arg0.method_2200();
            }
            if (var8 === -0x7ffffffe) {
                var8 = arg0.method_2201();
            }
            if (var8 === -0x7ffffffd) {
                const var9 = arg0.method_2199() as {
                    // 858 obf: bootstrap._hjd
                    getParentLayer$0: () => unknown;

                    // 858 obf: bootstrap._hje
                    getStaticID: () => unknown;
                };
                if (var9 === null) {
                    var8 = -1;
                } else {
                    var8 = var9.getParentLayer$0() as number;
                }
            }
            if (var8 === -0x7ffffffc) {
                var8 = arg0.method_2202();
            }
            if (var8 === -0x7ffffffb) {
                const var10 = arg0.method_2199() as {
                    // 858 obf: bootstrap._hjd
                    getParentLayer$0: () => unknown;

                    // 858 obf: bootstrap._hje
                    getStaticID: () => unknown;
                };
                if (var10 === null) {
                    var8 = -1;
                } else {
                    var8 = var10.getStaticID() as number;
                }
            }
            if (var8 === -0x7ffffffa) {
                const var11 = arg0.method_2203() as {
                    // 858 obf: bootstrap._hjd
                    getParentLayer$0: () => unknown;

                    // 858 obf: bootstrap._hje
                    getStaticID: () => unknown;
                };
                if (var11 === null) {
                    var8 = -1;
                } else {
                    var8 = var11.getParentLayer$0() as number;
                }
            }
            if (var8 === -0x7ffffff9) {
                const var12 = arg0.method_2203() as {
                    // 858 obf: bootstrap._hjd
                    getParentLayer$0: () => unknown;

                    // 858 obf: bootstrap._hje
                    getStaticID: () => unknown;
                };
                if (var12 === null) {
                    var8 = -1;
                } else {
                    var8 = var12.getStaticID() as number;
                }
            }
            if (var8 === -0x7ffffff8) {
                var8 = arg0.method_2204() as number;
            }
            if (var8 === -0x7ffffff7) {
                var8 = arg0.method_2205() as number;
            }
            if (var8 === -0x7ffffff6) {
                var8 = arg0.method_2206();
            }
            if (var8 === -0x7ffffff5) {
                var8 = arg0.method_2207();
            }
            var3.intLocals[var4++] = var8;
        } else if ((var1 as { field_1527: { isObject: unknown }[] }).field_1527[var7].isObject) {
            let var13 = (var1 as { field_1527: { value: number }[] }).field_1527[var7].value;
            if ((var13 as number | string) === 'event_opbase') {
                var13 = arg0.method_2208() as number;
            }
            var3.stringLocals[var5++] = var13;
        } else if ((var1 as { field_1527: { isLong: unknown }[] }).field_1527[var7].isLong) {
            const var14 = (var1 as { field_1527: { value: number }[] }).field_1527[var7].value;
            var3.longLocals[var6++] = var14;
        }
    }
    (var3.field_1935 as HookRequest | undefined) = arg0;
    var3.field_1914 = arg0.method_2209() as number;
    method_3979(var2 as ScriptRunnerOptions4, arg1, var3);
};

// 858 obf: bootstrap.cad.e
method_3978 = (arg0) => {
    let var1: ClientScriptState & { recycle: () => void };

    if (field_4639 > 0) {
        const var2 = field_4638[--field_4639];
        delete field_4638[field_4639];
        var2.intLocals.length = arg0.getIntLocalCount();
        var2.stringLocals.length = arg0.getStringLocalCount();
        var2.longLocals.length = arg0.getLongLocalCount();
        return var2;
    } else {
        var1 = ClientScriptState(field_4632.interfaceManager, arg0) as ClientScriptState & {
            recycle: () => void;
        };
        var1.recycle = (): void => {
            field_4638[field_4639++] = var1;
            var1.intLocals.length = 0;
            var1.stringLocals.length = 0;
            var1.longLocals.length = 0;
        };
        return var1;
    }
};

// 858 obf: bootstrap.cad.J
method_3979 = (arg0: ScriptRunnerOptions4, arg1: number, arg2: ClientScriptState): void => {
    arg2.intStackPointer = 0;
    arg2.objectStackPointer = 0;
    arg2.commandPointer = -1;
    arg2.script = arg0;
    arg2.instructions = arg0.getInstructions();
    arg2.intOperands = arg0.getIntOperands();
    arg2.objectOperands = arg0.getObjectOperands();
    arg2.gosubFrameCursor = 0;
    arg2.primaryVarDomains.length = 0;
    arg2.primaryVarDomains[VarDomainType.PLAYER.serialID] = field_4632.getVarValueProvider();
    arg2.primaryVarDomains[VarDomainType.CLIENT.serialID] = field_4632.field_1434.method_2603();
    arg2.primaryVarDomains[VarDomainType.CLAN.serialID] = field_4632.field_1434.method_2574();
    arg2.primaryVarDomains[VarDomainType.PLAYER_GROUP.serialID] = field_4632.playerGroupManager.method_2100();
    if (arg2.activeClanSettings !== undefined) {
        arg2.primaryVarDomains[VarDomainType.CLAN_SETTING.serialID] = arg2.activeClanSettings;
    }
    if (arg2.field_1931 !== undefined) {
        if ((arg2.field_1931 as { getEntityType: () => number }).getEntityType() === EntityType.NPC) {
            arg2.primaryVarDomains[VarDomainType.NPC.serialID] = (arg2.field_1931 as { method_1865: () => unknown }).method_1865();
        } else if ((arg2.field_1931 as { getEntityType: () => number }).getEntityType() === EntityType.PLAYER) {
            arg2.secondaryVarDomains[VarDomainType.PLAYER.serialID] = (arg2.field_1931 as { method_1865: () => unknown }).method_1865();
        }
    }
    {
        if (field_4632.debugTopBar.method_2604()) {
            field_4632.debugTopBar.method_2605(arg2.script.getScriptID(), arg2.script.method_1437());
        }
    }
    method_3980(arg2, arg1);
};

// 858 obf: bootstrap.cad.C
method_3980 = (arg0: ClientScriptState, arg1: number): void => {
    let var1 = true;
    try {
        if (!method_3985(arg0, arg1)) {
            var1 = false;
        }
    } catch ($ex) {
        {
            let var2 = '' + arg0.script!.getScriptID() + ' ';
            for (let var3 = arg0.gosubFrameCursor - 1; var3 >= 0; var3--) {
                var2 += ' ' + (arg0.gosubFrames[var3] as { script: { getScriptID: () => string } }).script.getScriptID();
            }
            var2 += ' ' + field_4637.opcode;
            const var4 = ($ex as { field_860: unknown }).field_860 === undefined ? $ex : ($ex as { field_860: unknown }).field_860;
            if (var4 !== undefined) {
                var2 += ': ' + var4 + '\n';
            }
            field_4632.method_2609($ex as { field_860: unknown }, var2);
        }
    } finally {
        if (var1) {
            (arg0 as typeof arg0 & { recycle: () => void }).recycle();
        }
    }
};

// 858 obf: bootstrap.cad.F
const method_3985 = (arg0: ClientScriptState, arg1: number): boolean => {
    let var1: number | undefined = undefined;

    let var2 = false;
    {
        var2 = field_4632.debugTopBar.method_2604() as boolean;
    }
    if (var2) {
        var1 = Date.now();
    }
    field_4636 = 0;
    while (true) {
        field_4636++;
        if (field_4636 > arg1) {
            throw new Error('870 ');
        }
        field_4637 = arg0.instructions![++arg0.commandPointer];
        if (arg0.intOperands![arg0.commandPointer] === 1) {
            arg0.dotCommand = true;
        } else {
            arg0.dotCommand = false;
        }
        if (field_4637 === ClientScriptOpCode._return && arg0.gosubFrameCursor === 0) {
            if (var2) {
                field_4632.debugTopBar.method_2606(arg0.script!.getScriptID(), Date.now() - var1!);
            }
            return true;
        }
        if (field_4637.execute === undefined) {
            return true;
        } else {
            if (var2) {
                field_4632.debugTopBar.method_2607(field_4637.opcode);
            }
            if ((field_4637.execute as ((arg0_2: typeof arg0) => boolean | void) & typeof field_4637.execute)(arg0)) {
                arg0.commandPointer--;
                (field_4640[field_4642++] as
                    | { field_2145: ClientScriptState; hook: HookRequest; field_2146: number }
                    | { field_2145: ClientScriptState; field_2146: number }) = {
                    field_2145: arg0,
                    field_2146: arg1
                };
                if (var2) {
                    field_4632.debugTopBar.method_2608(arg0.script!.getScriptID());
                }
                return false;
            }
        }
    }
    return true;
};
