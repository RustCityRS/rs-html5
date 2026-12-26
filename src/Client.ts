import type { ServerConnection } from './jagex7/game/runetek5/network/ServerConnection';
import type { GUIBase } from './jagex7/graphics/runetek7/gui/GUIBase';
import type { SystemInitParams } from './jagex7/framework/sysinitparams/SystemInitParams';
import { SharpUpscaler } from './host/SharpUpscaler';
import { SoundManager } from './jagex7/audio/SoundManager';
import { Packet } from './jagex7/bytepacking/Packet';
import { ClientParameters } from './jagex7/client/ClientParameters';
import { ClientState } from './jagex7/client/ClientState';
import { ClientType } from './jagex7/client/ClientType';
import { GameStateManager } from './jagex7/client/GameStateManager';
import { ChatHistory } from './jagex7/client/chat/ChatHistory';
import { QuickChatManager } from './jagex7/client/chat/QuickChatManager';
import { ClientScriptHelpers } from './jagex7/client/clientscript/ClientScriptHelpers';
import { ScriptRunner } from './jagex7/client/clientscript/ScriptRunner';
import { ConfigProvider } from './jagex7/client/config/ConfigProvider';
import { ClientDebugTopBar } from './jagex7/client/debug/ClientDebugTopBar';
import { RS2ClientConsole } from './jagex7/client/debug/RS2ClientConsole';
import { ClientDraw2D } from './jagex7/client/draw/ClientDraw2D';
import { EntityOverlay } from './jagex7/client/draw/EntityOverlay';
import { FontProvider } from './jagex7/client/draw/FontProvider';
import { GameActivityOverlay } from './jagex7/client/draw/GameActivityOverlay';
import { MapOverlayManager } from './jagex7/client/draw/MapOverlayManager';
import { MinimapOverlay } from './jagex7/client/draw/MinimapOverlay';
import { InterfaceManager } from './jagex7/client/interface/InterfaceManager';
import { ClientDebugOverlay } from './jagex7/client/interface/components/ClientDebugOverlay';
import { DelayedStateChange } from './jagex7/client/logic/DelayedStateChange';
import { MainLogicManager } from './jagex7/client/logic/MainLogicManager';
import { ClientWatch } from './jagex7/client/logic/anticheat/ClientWatch';
import { UID } from './jagex7/client/logic/player/UID';
import { RelationshipManager } from './jagex7/client/logic/social/RelationshipManager';
import { StockmarketManager } from './jagex7/client/logic/stockmarket/StockmarketManager';
import { AccountAppealLogin } from './jagex7/client/login/AccountAppealLogin';
import { AccountCreationManager } from './jagex7/client/login/AccountCreationManager';
import { LoginManager } from './jagex7/client/login/LoginManager';
import { WorldLobbyData } from './jagex7/client/login/WorldLobbyData';
import { WorldSwitcher_ } from './jagex7/client/login/WorldSwitcher';
import { MiniMenu } from './jagex7/client/minimenu/MiniMenu';
import { ConnectionManager } from './jagex7/client/network/ConnectionManager';
import { TransmissionManager } from './jagex7/client/network/TransmissionManager';
import { ClanManager } from './jagex7/client/network/packethandlers/ClanManager';
import { FriendChatManager } from './jagex7/client/network/packethandlers/FriendChatManager';
import { PlayerGroupManager } from './jagex7/client/network/packethandlers/PlayerGroupManager';
import { WebPage } from './jagex7/client/network/packethandlers/WebPage';
import { HintArrowList } from './jagex7/client/scene/HintArrowList';
import { HintTrailList } from './jagex7/client/scene/HintTrailList';
import { LocationRequestPendingList } from './jagex7/client/scene/LocationRequestPendingList';
import { NPCList } from './jagex7/client/scene/NPCList';
import { ObjStackList } from './jagex7/client/scene/ObjStackList';
import { PlayerList } from './jagex7/client/scene/PlayerList';
import { ProjectileList } from './jagex7/client/scene/ProjectileList';
import { SpotAnimationList } from './jagex7/client/scene/SpotAnimationList';
import { PlayerEntity } from './jagex7/client/scene/entities/PlayerEntity';
import { JavascriptFunction } from './jagex7/client/web/JavascriptFunction';
import { ModeWhere } from './jagex7/constants/ModeWhere';
import { GameShell } from './jagex7/framework/baseapp/GameShell';
import { AssetBuilder } from './jagex7/game/runetek5/assetbuilder/AssetBuilder';
import { AssetBuilder2 } from './jagex7/game/runetek5/assetbuilder/AssetBuilder2';
import { SoundSystem } from './jagex7/game/runetek5/audio/SoundSystem';
import { ClientOptions } from './jagex7/game/runetek5/clientoptions/ClientOptions';
import { GraphicsAutoSetup } from './jagex7/game/runetek5/clientoptions/GraphicsAutoSetup';
import { DiskCacheSizeOption } from './jagex7/game/runetek5/clientoptions/options/DiskCacheSizeOption';
import { LockedClientOption } from './jagex7/game/runetek5/clientoptions/options/LockedClientOption';
import { WordPack } from './jagex7/game/runetek5/compression/huffman/WordPack';
import { Js5Archive } from './jagex7/game/runetek5/config/Js5Archive';
import { PlayerVarDomain } from './jagex7/game/runetek5/config/vartype/PlayerVarDomain';
import { ClientError } from './jagex7/game/runetek5/crash/ClientError';
import { InventoryManager } from './jagex7/game/runetek5/inventories/InventoryManager';
import { PublicKeys } from './jagex7/game/runetek5/network/PublicKeys';
import { ClientProt } from './jagex7/game/runetek5/network/protocol/ClientProt';
import { LoginProt } from './jagex7/game/runetek5/network/protocol/LoginProt';
import { SceneManager } from './jagex7/game/runetek5/scene/SceneManager';
import { HostPlatformStats } from './jagex7/game/shared/framework/logging/HostPlatformStats';
import { CoordGrid } from './jagex7/game/shared/movement/CoordGrid';
import { RT7Core } from './jagex7/graphics/runetek7/RT7Core';
import { FontRenderer } from './jagex7/graphics/runetek7/fonts/FontRenderer';
import { ShaderManager } from './jagex7/graphics/runetek7/materials/shaders/ShaderManager';
import { ShaderPreloadList } from './jagex7/graphics/runetek7/materials/shaders/ShaderPreloadList';
import { GraphNode } from './jagex7/graphics/runetek7/scenegraph/GraphNode';
import { LocalStoragePath } from './jagex7/hal/paths/LocalStoragePath';
import { WebGLCapability } from './jagex7/hal/render/WebGLCapability';
import { WebGLSupportQuery } from './jagex7/hal/render/WebGLSupportQuery';
import { Js5Preloader } from './jagex7/js5/Js5Preloader';
import { Js5ResourceGroups } from './jagex7/js5/Js5ResourceGroups';
import { Js5ResourceProvider } from './jagex7/js5/Js5ResourceProvider';

// 858 obf: bootstrap.btg.o
let field_5339: {
    // 858 obf: bootstrap.clientParameters
    clientParameters: {
        field_2360: { value: unknown };
        field_2361: { value: unknown };
        field_2362: { value: unknown };
        method_2838: (arg0: unknown) => unknown;
        method_2796: (arg0: unknown) => unknown;
        field_2379: { value: unknown };
        MODEWHERE: { value: unknown };
        field_2378: { value: unknown };
        field_2369: { value: unknown };
        MODE_GAME: { value: unknown };
        field_2377: { value: unknown };
        field_2364: { value: unknown };
        field_2365: { value: unknown };
        field_2366: { value: unknown };
        field_2367: { value: unknown };
        field_2380: { value: unknown };
        field_2381: { value: unknown };
        field_2382: { value: unknown };
        field_2383: { value: unknown };
        field_2384: { value: unknown };
        field_2385: { value: unknown };
        field_2386: { value: unknown };
        field_2387: { value: unknown };
        JS5REMOTE_SESSION: { value: unknown };
        LANG: { value: unknown };
    };
    // 858 obf: bootstrap._cmp
    worldSwitcher: typeof WorldSwitcher_;
    // 858 obf: bootstrap._of
    scriptRunner: typeof ScriptRunner;
    // 858 obf: bootstrap._cmt
    clientScriptHelpers: typeof ClientScriptHelpers;
    // 858 obf: bootstrap._cmw
    accountCreationManager: typeof AccountCreationManager;
    // 858 obf: bootstrap._cju
    loginManager$0: typeof LoginManager;
    // 858 obf: bootstrap._cna
    accountAppealLogin: typeof AccountAppealLogin;
    // 858 obf: bootstrap._cnd
    connectionManager: typeof ConnectionManager;
    // 858 obf: bootstrap._cnf
    chatHistory: typeof ChatHistory;
    // 858 obf: bootstrap._bxj
    field_2141: typeof QuickChatManager;
    // 858 obf: bootstrap._cnj
    clanManager: typeof ClanManager;
    // 858 obf: bootstrap._cnl
    playerGroupManager: typeof PlayerGroupManager;
    // 858 obf: bootstrap._cno
    friendChatManager: typeof FriendChatManager;
    // 858 obf: bootstrap._cnr
    relationshipManager: typeof RelationshipManager;
    // 858 obf: bootstrap._cnv
    stockmarketManager: typeof StockmarketManager;
    // 858 obf: bootstrap._cny
    delayedStateChange: typeof DelayedStateChange;
    // 858 obf: bootstrap._cob
    transmissionManager: unknown;
    // 858 obf: bootstrap._cod
    playerList: typeof PlayerList;
    // 858 obf: bootstrap._cof
    miniMenu: typeof MiniMenu;
    // 858 obf: bootstrap._od
    npcList: typeof NPCList;
    // 858 obf: bootstrap._cok
    projectileList: typeof ProjectileList;
    // 858 obf: bootstrap._coo
    spotAnimationList: typeof SpotAnimationList;
    // 858 obf: bootstrap._cor
    hintTrailList: typeof HintTrailList;
    // 858 obf: bootstrap._cou
    hintArrowList: typeof HintArrowList;
    // 858 obf: bootstrap._cox
    field_1995: typeof MinimapOverlay;
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;
    // 858 obf: bootstrap._cpd
    clientWatch: typeof ClientWatch;
    // 858 obf: bootstrap._cpg
    console: typeof RS2ClientConsole;
    // 858 obf: bootstrap._cpk
    debugOverlay: typeof ClientDebugOverlay;
    // 858 obf: bootstrap._cpn
    debugTopBar: typeof ClientDebugTopBar;
    // 858 obf: bootstrap._cpr
    mapOverlayManager: typeof MapOverlayManager;
    // 858 obf: bootstrap._cpt
    interfaceManager: typeof InterfaceManager;
    // 858 obf: bootstrap._cpv
    gameActivityOverlay: { method_7: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 858 obf: bootstrap._cpz
    wordPack: typeof WordPack;
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
    // 858 obf: bootstrap._cqd
    clientError: typeof ClientError;
    // 858 obf: bootstrap._crn
    objStackManager: unknown;
    // 858 obf: bootstrap._crp
    changeLocationRequestManager: unknown;
};
// 858 obf: bootstrap.btg.g
let method_4222: () => void;
// 858 obf: bootstrap.btg.t
let method_4223: () => unknown;
// 858 obf: bootstrap.btg.y
let method_4224: () => boolean;
// 858 obf: bootstrap.btg.e
let method_4225: (arg0: string, arg1?: string) => void;

// Candidate method: _bf = init

// 858 obf: bootstrap.btg.v
let field_5340: string | undefined = undefined;
// 858 obf: bootstrap.btg.z
let field_5341 = 0x562663b0;

// 858 obf: bootstrap.btg.s
let field_5342: number;

// 858 obf: bootstrap.btg.b
let field_5343: number;

// 858 obf: bootstrap.btg.h
let field_5344: UID;

// 858 obf: bootstrap.btg.u
let field_5345: number = ClientType.HTML5;

// 858 obf: bootstrap.btg.c
let field_5346: number = ClientState.STARTUP;
// 858 mapped synthetic binding
let firstLoginFrame = true;
// 858 mapped synthetic binding
let upscaler: SharpUpscaler | undefined;

// 858 obf: bootstrap.btg.i
let field_5347:
    | {
          // 858 obf: bootstrap._ips
          getPlayer: () => { method_1900: (arg0: CoordGrid | undefined, arg1: boolean) => void };
      }
    | undefined = undefined;

// 858 obf: bootstrap.btg.k
let field_5348: PlayerEntity[] = [];

// 858 obf: bootstrap.btg.m
let field_5349: PlayerVarDomain | null = null;
// 858 obf: bootstrap.btg.n
// 858 obf: bootstrap.btg
export class Client {
    private constructor() {}

    // 858 obf: bootstrap.btg._cla
    static getBuildTimeEpoch(): number {
        return field_5341;
    }

    // 858 obf: bootstrap.btg._clc
    static getBuildMajor(): number {
        return field_5342;
    }

    // 858 obf: bootstrap.btg._cld
    static getBuildMinor(): number {
        return field_5343;
    }

    // 858 obf: bootstrap.btg._cle
    static getUID$1(): UID {
        return field_5344;
    }

    // 858 obf: bootstrap.btg._clf
    static setClientType(arg0: number): void {
        field_5345 = arg0;
    }

    // 858 obf: bootstrap.btg._clh
    static getClientType(): number {
        return field_5345;
    }

    // 858 obf: bootstrap.btg._cli
    static getMainState(): number {
        return field_5346;
    }

    // 858 obf: bootstrap.btg._clj
    static setMainState(arg0?: number): undefined {
        if (arg0 === undefined) {
            throw new Error('906 ');
        }
        if (arg0 === field_5346) {
            return;
        }
        for (const var1 in field_5339) {
            const var2 = (field_5339 as typeof field_5339 & Record<string, unknown>)[var1];
            if ((var2 as { changeMainState: unknown }).changeMainState !== undefined) {
                (var2 as { changeMainState: (arg0: number, arg1: number) => void }).changeMainState(field_5346, arg0);
            }
        }
        if (arg0 === ClientState.LOGINSCREEN) {
            field_5347 = undefined;
            field_5348 = [];
        }
        field_5346 = arg0;
    }

    // 858 obf: bootstrap.btg._cll
    static getUserDetails(): { getPlayer: () => { method_1900: unknown } } | undefined {
        return field_5347;
    }

    // 858 obf: bootstrap.btg._clm
    static setUserDetails(arg0: {
        // 858 obf: bootstrap._ips
        getPlayer: () => { method_1900: (arg0: CoordGrid | undefined, arg1: boolean) => void };
    }): void {
        field_5347 = arg0;
    }

    // 858 obf: bootstrap.btg._clo
    static method_2421(arg0: number, arg1: boolean): PlayerEntity {
        let var1: PlayerEntity = field_5348[arg0];
        if (arg1 && var1 === undefined) {
            {
                const var2 = new GraphNode();
                var1 = new (
                    PlayerEntity as (new (arg0: {
                        node: GraphNode;
                        parent: null;
                        world: null;
                        level: number;
                        field_1686: typeof Client;
                        slotID: number;
                    }) => PlayerEntity) &
                        typeof PlayerEntity
                )({
                    node: var2,
                    parent: null,
                    world: null,
                    level: 0,
                    field_1686: Client,
                    slotID: arg0
                });
                field_5348[arg0] = var1;
            }
        }
        return var1;
    }

    // 858 obf: bootstrap.btg._cls
    static method_2667(arg0: number): void {
        delete field_5348[arg0];
    }

    // 858 obf: bootstrap.btg._qe
    static getVarValueProvider(): PlayerVarDomain | null {
        return field_5349;
    }

    // 858 obf: bootstrap.btg._clt
    static field_2434: unknown;

    // 858 obf: bootstrap.btg._clu
    static method_2186: () => unknown;

    // 858 obf: bootstrap.btg._clw
    static method_2831: (arg0: unknown) => void;

    // 858 obf: bootstrap.btg._clx
    static getOptions: () => {
        antialiasing: { getValue: () => unknown };
        hardShadows$1: { getValue: () => unknown };
        waterDetail: { getValue: () => unknown };
        bloom: { getValue: () => unknown };
        field_817: { getValue: () => unknown };
        method_1036: () => unknown;
    } | null;

    // 858 obf: bootstrap.btg._clz
    static getHostPlatformStats: () => unknown;

    // 858 obf: bootstrap.btg._cma
    static method_2437: () => HTMLElement | null;

    // 858 obf: bootstrap.btg._bi
    static js5ResourceProvider: typeof Js5ResourceProvider;

    // 858 obf: bootstrap.btg._ib
    static configProvider: typeof ConfigProvider;

    // 858 obf: bootstrap.btg._cmc
    static field_1194: typeof AssetBuilder;

    // 858 obf: bootstrap.btg._cme
    static field_1777: AssetBuilder2 | undefined;

    // 858 obf: bootstrap.btg._cmh
    static field_1582: typeof FontProvider;

    // 858 obf: bootstrap.btg._cmi
    static sceneManager: typeof SceneManager;

    // 858 obf: bootstrap.btg._cmj
    static field_2011: typeof EntityOverlay;

    // 858 obf: bootstrap.btg._cml
    static inventoryManager: typeof InventoryManager;

    // 858 obf: bootstrap.btg._cmm
    static services: {
        clientParameters: unknown;
        worldSwitcher: unknown;
        scriptRunner: unknown;
        clientScriptHelpers: unknown;
        accountCreationManager: unknown;
        loginManager$0: unknown;
        accountAppealLogin: unknown;
        connectionManager: unknown;
        chatHistory: unknown;
        field_2141: unknown;
        clanManager: unknown;
        playerGroupManager: unknown;
        friendChatManager: unknown;
        relationshipManager: unknown;
        stockmarketManager: unknown;
        delayedStateChange: unknown;
        transmissionManager: unknown;
        playerList: unknown;
        miniMenu: unknown;
        npcList: unknown;
        projectileList: unknown;
        spotAnimationList: unknown;
        hintTrailList: unknown;
        hintArrowList: unknown;
        field_1995: unknown;
        mainLogicManager: unknown;
        clientWatch: unknown;
        console: unknown;
        debugOverlay: unknown;
        debugTopBar: unknown;
        mapOverlayManager: unknown;
        interfaceManager: unknown;
        gameActivityOverlay: unknown;
        wordPack: unknown;
        field_1434: unknown;
        clientError: unknown;
        objStackManager: unknown;
        changeLocationRequestManager: unknown;
    };

    // 858 obf: bootstrap.btg.clientParameters
    static clientParameters: { JS5REMOTE_SESSION: { value: unknown } };

    // 858 obf: bootstrap.btg._cmp
    static worldSwitcher: {
        method_7: (
            arg0: typeof Client,
            arg1: unknown,
            arg2: WorldLobbyData | undefined,
            arg3: { getWSURL: () => unknown } | undefined
        ) => void;
        method_1635: () => { getHTTPURL: () => unknown };
    };

    // 858 obf: bootstrap.btg._of
    static scriptRunner: typeof ScriptRunner;

    // 858 obf: bootstrap.btg._cmt
    static clientScriptHelpers: typeof ClientScriptHelpers;

    // 858 obf: bootstrap.btg._cmw
    static accountCreationManager: typeof AccountCreationManager;

    // 858 obf: bootstrap.btg._cju
    static loginManager$0: typeof LoginManager;

    // 858 obf: bootstrap.btg._cna
    static accountAppealLogin: { method_7: () => void };

    // 858 obf: bootstrap.btg._cnd
    static connectionManager: {
        getWorldConnection: () => ServerConnection;
        getConnection: () => ServerConnection;
    };

    // 858 obf: bootstrap.btg._cnf
    static chatHistory: typeof ChatHistory;

    // 858 obf: bootstrap.btg._bxj
    static field_2141: typeof QuickChatManager;

    // 858 obf: bootstrap.btg._cnj
    static clanManager: typeof ClanManager;

    // 858 obf: bootstrap.btg._cnl
    static playerGroupManager: typeof PlayerGroupManager;

    // 858 obf: bootstrap.btg._cno
    static friendChatManager: typeof FriendChatManager;

    // 858 obf: bootstrap.btg._cnr
    static relationshipManager: typeof RelationshipManager;

    // 858 obf: bootstrap.btg._cnv
    static stockmarketManager: typeof StockmarketManager;

    // 858 obf: bootstrap.btg._cny
    static delayedStateChange: typeof DelayedStateChange;

    // 858 obf: bootstrap.btg._cob
    static transmissionManager: typeof TransmissionManager;

    // 858 obf: bootstrap.btg._cod
    static playerList: typeof PlayerList;

    // 858 obf: bootstrap.btg._cof
    static miniMenu: typeof MiniMenu;

    // 858 obf: bootstrap.btg._od
    static npcList: typeof NPCList;

    // 858 obf: bootstrap.btg._cok
    static projectileList: typeof ProjectileList;

    // 858 obf: bootstrap.btg._coo
    static spotAnimationList: typeof SpotAnimationList;

    // 858 obf: bootstrap.btg._cor
    static hintTrailList: typeof HintTrailList;

    // 858 obf: bootstrap.btg._cou
    static hintArrowList: typeof HintArrowList;

    // 858 obf: bootstrap.btg._cox
    static field_1995: typeof MinimapOverlay;

    // 858 obf: bootstrap.btg._cpb
    static mainLogicManager: typeof MainLogicManager;

    // 858 obf: bootstrap.btg._cpd
    static clientWatch: typeof ClientWatch;

    // 858 obf: bootstrap.btg._cpg
    static console: typeof RS2ClientConsole;

    // 858 obf: bootstrap.btg._cpk
    static debugOverlay: typeof ClientDebugOverlay;

    // 858 obf: bootstrap.btg._cpn
    static debugTopBar: typeof ClientDebugTopBar;

    // 858 obf: bootstrap.btg._cpr
    static mapOverlayManager: typeof MapOverlayManager;

    // 858 obf: bootstrap.btg._cpt
    static interfaceManager: typeof InterfaceManager;

    // 858 obf: bootstrap.btg._cpv
    static gameActivityOverlay: { method_7: (arg0: unknown) => void; mainDraw: () => void };

    // 858 obf: bootstrap.btg._cpz
    static wordPack: typeof WordPack;

    // 858 obf: bootstrap.btg._bxu
    static field_1434: typeof GameStateManager;

    // 858 obf: bootstrap.btg._cqd
    static clientError: typeof ClientError;

    // 858 obf: bootstrap.btg._cqf
    static method_2609: (arg0: unknown, arg1: unknown) => void;

    // 858 obf: bootstrap.btg._bg
    static field_33: { getCanvasWidth: () => number; getCanvasHeight: () => number; field_930: unknown };

    // 858 obf: bootstrap.btg._cqm
    static method_2836: (arg0: SystemInitParams) => void;

    // 858 obf: bootstrap.btg._bf
    static method_7: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => boolean;

    // 858 obf: bootstrap.btg._cqp
    static field_2144: Js5Preloader;

    // 858 obf: bootstrap.btg._cru
    static method_2837: () => void;

    // 858 obf: bootstrap.btg._crn
    static objStackManager: unknown;

    // 858 obf: bootstrap.btg._crp
    static changeLocationRequestManager: unknown;

    // 858 obf: bootstrap.btg._crq
    static onSongPreloaded: (arg0?: number) => undefined;

    // 858 obf: bootstrap.btg._crr
    static onSongEnd: (arg0?: number) => undefined;

    // 858 obf: bootstrap.btg._crt
    static method_2814: (arg0: string, arg1?: string) => void;

    // 858 obf: bootstrap.btg._rv
    static mainLogic: () => void;

    // 858 obf: bootstrap.btg._il
    static mainDraw: () => void;

    // 858 obf: bootstrap.btg._crw
    static method_2797: () => void;
}
// 858 obf: bootstrap.btg._clt
Client.field_2434 = undefined;

// 858 obf: bootstrap.btg._clu
Client.method_2186 = () => {
    return Client.field_2434;
};

// 858 obf: bootstrap.btg._clw
Client.method_2831 = (arg0: unknown): void => {
    Client.field_2434 = arg0;
};
// 858 obf: bootstrap.btg.r
let field_5351: ClientOptions | null = null;

// 858 obf: bootstrap.btg._clx
Client.getOptions = () => field_5351;
// 858 obf: bootstrap.btg.d
let field_5352: HostPlatformStats | null = null;

// 858 obf: bootstrap.btg._clz
Client.getHostPlatformStats = () => field_5352;
// 858 obf: bootstrap.btg.j
let field_5353: HTMLElement | null = null;

// 858 obf: bootstrap.btg._cma
Client.method_2437 = () => field_5353;
// 858 obf: bootstrap.btg._bi
Client.js5ResourceProvider = Js5ResourceProvider;
// 858 obf: bootstrap.btg._ib
Client.configProvider = ConfigProvider;
{
    Client.field_1194 = AssetBuilder;
    Client.field_1777 = undefined;
    Client.field_1582 = FontProvider;
    Client.sceneManager = SceneManager;
    Client.field_2011 = EntityOverlay;
}
// 858 obf: bootstrap.btg._cml
Client.inventoryManager = InventoryManager;
// 858 obf: bootstrap.btg.o
field_5339 = {} as {
    // 858 obf: bootstrap.clientParameters
    clientParameters: {
        field_2360: { value: unknown };
        field_2361: { value: unknown };
        field_2362: { value: unknown };
        method_2838: (arg0: unknown) => unknown;
        method_2796: (arg0: unknown) => unknown;
        field_2379: { value: unknown };
        MODEWHERE: { value: unknown };
        field_2378: { value: unknown };
        field_2369: { value: unknown };
        MODE_GAME: { value: unknown };
        field_2377: { value: unknown };
        field_2364: { value: unknown };
        field_2365: { value: unknown };
        field_2366: { value: unknown };
        field_2367: { value: unknown };
        field_2380: { value: unknown };
        field_2381: { value: unknown };
        field_2382: { value: unknown };
        field_2383: { value: unknown };
        field_2384: { value: unknown };
        field_2385: { value: unknown };
        field_2386: { value: unknown };
        field_2387: { value: unknown };
        JS5REMOTE_SESSION: { value: unknown };
        LANG: { value: unknown };
    };
    // 858 obf: bootstrap._cmp
    worldSwitcher: typeof WorldSwitcher_;
    // 858 obf: bootstrap._of
    scriptRunner: typeof ScriptRunner;
    // 858 obf: bootstrap._cmt
    clientScriptHelpers: typeof ClientScriptHelpers;
    // 858 obf: bootstrap._cmw
    accountCreationManager: typeof AccountCreationManager;
    // 858 obf: bootstrap._cju
    loginManager$0: typeof LoginManager;
    // 858 obf: bootstrap._cna
    accountAppealLogin: typeof AccountAppealLogin;
    // 858 obf: bootstrap._cnd
    connectionManager: typeof ConnectionManager;
    // 858 obf: bootstrap._cnf
    chatHistory: typeof ChatHistory;
    // 858 obf: bootstrap._bxj
    field_2141: typeof QuickChatManager;
    // 858 obf: bootstrap._cnj
    clanManager: typeof ClanManager;
    // 858 obf: bootstrap._cnl
    playerGroupManager: typeof PlayerGroupManager;
    // 858 obf: bootstrap._cno
    friendChatManager: typeof FriendChatManager;
    // 858 obf: bootstrap._cnr
    relationshipManager: typeof RelationshipManager;
    // 858 obf: bootstrap._cnv
    stockmarketManager: typeof StockmarketManager;
    // 858 obf: bootstrap._cny
    delayedStateChange: typeof DelayedStateChange;
    // 858 obf: bootstrap._cob
    transmissionManager: unknown;
    // 858 obf: bootstrap._cod
    playerList: typeof PlayerList;
    // 858 obf: bootstrap._cof
    miniMenu: typeof MiniMenu;
    // 858 obf: bootstrap._od
    npcList: typeof NPCList;
    // 858 obf: bootstrap._cok
    projectileList: typeof ProjectileList;
    // 858 obf: bootstrap._coo
    spotAnimationList: typeof SpotAnimationList;
    // 858 obf: bootstrap._cor
    hintTrailList: typeof HintTrailList;
    // 858 obf: bootstrap._cou
    hintArrowList: typeof HintArrowList;
    // 858 obf: bootstrap._cox
    field_1995: typeof MinimapOverlay;
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;
    // 858 obf: bootstrap._cpd
    clientWatch: typeof ClientWatch;
    // 858 obf: bootstrap._cpg
    console: typeof RS2ClientConsole;
    // 858 obf: bootstrap._cpk
    debugOverlay: typeof ClientDebugOverlay;
    // 858 obf: bootstrap._cpn
    debugTopBar: typeof ClientDebugTopBar;
    // 858 obf: bootstrap._cpr
    mapOverlayManager: typeof MapOverlayManager;
    // 858 obf: bootstrap._cpt
    interfaceManager: typeof InterfaceManager;
    // 858 obf: bootstrap._cpv
    gameActivityOverlay: { method_7: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 858 obf: bootstrap._cpz
    wordPack: typeof WordPack;
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
    // 858 obf: bootstrap._cqd
    clientError: typeof ClientError;
    // 858 obf: bootstrap._crn
    objStackManager: unknown;
    // 858 obf: bootstrap._crp
    changeLocationRequestManager: unknown;
};
// 858 obf: bootstrap.btg._cmm
Client.services = field_5339;
// 858 obf: bootstrap.btg.clientParameters
(Client.clientParameters as { JS5REMOTE_SESSION: { value: unknown } } | typeof ClientParameters) = (field_5339.clientParameters as
    typeof field_5339.clientParameters | typeof ClientParameters) = ClientParameters;
// 858 obf: bootstrap.btg._cmp
(Client.worldSwitcher as
    | {
          method_7: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: { getWSURL: () => unknown } | undefined) => void;
          method_1635: () => { getHTTPURL: () => unknown };
      }
    | typeof WorldSwitcher_) = field_5339.worldSwitcher = WorldSwitcher_;
// 858 obf: bootstrap.btg._of
Client.scriptRunner = field_5339.scriptRunner = ScriptRunner;
// 858 obf: bootstrap.btg._cmt
Client.clientScriptHelpers = field_5339.clientScriptHelpers = ClientScriptHelpers;
// 858 obf: bootstrap.btg._cmw
Client.accountCreationManager = field_5339.accountCreationManager = AccountCreationManager;
// 858 obf: bootstrap.btg._cju
Client.loginManager$0 = field_5339.loginManager$0 = LoginManager;
// 858 obf: bootstrap.btg._cna
Client.accountAppealLogin = field_5339.accountAppealLogin = AccountAppealLogin;
// 858 obf: bootstrap.btg._cnd
(Client.connectionManager as
    | {
          getWorldConnection: () => ServerConnection;
          getConnection: () => ServerConnection;
      }
    | typeof ConnectionManager) = field_5339.connectionManager = ConnectionManager;
// 858 obf: bootstrap.btg._cnf
Client.chatHistory = field_5339.chatHistory = ChatHistory;
// 858 obf: bootstrap.btg._bxj
Client.field_2141 = field_5339.field_2141 = QuickChatManager;
// 858 obf: bootstrap.btg._cnj
Client.clanManager = field_5339.clanManager = ClanManager;
// 858 obf: bootstrap.btg._cnl
Client.playerGroupManager = field_5339.playerGroupManager = PlayerGroupManager;
// 858 obf: bootstrap.btg._cno
Client.friendChatManager = field_5339.friendChatManager = FriendChatManager;
// 858 obf: bootstrap.btg._cnr
Client.relationshipManager = field_5339.relationshipManager = RelationshipManager;
// 858 obf: bootstrap.btg._cnv
Client.stockmarketManager = field_5339.stockmarketManager = StockmarketManager;
// 858 obf: bootstrap.btg._cny
Client.delayedStateChange = field_5339.delayedStateChange = DelayedStateChange;
// 858 obf: bootstrap.btg._cob
Client.transmissionManager = field_5339.transmissionManager = TransmissionManager;
// 858 obf: bootstrap.btg._cod
Client.playerList = field_5339.playerList = PlayerList;
{
    Client.miniMenu = field_5339.miniMenu = MiniMenu;
    Client.npcList = field_5339.npcList = NPCList;
    Client.projectileList = field_5339.projectileList = ProjectileList;
    Client.spotAnimationList = field_5339.spotAnimationList = SpotAnimationList;
    Client.hintTrailList = field_5339.hintTrailList = HintTrailList;
    Client.hintArrowList = field_5339.hintArrowList = HintArrowList;
    Client.field_1995 = field_5339.field_1995 = MinimapOverlay;
    Client.mainLogicManager = field_5339.mainLogicManager = MainLogicManager;
    Client.clientWatch = field_5339.clientWatch = ClientWatch;
    Client.console = field_5339.console = RS2ClientConsole;
    Client.debugOverlay = field_5339.debugOverlay = ClientDebugOverlay;
    Client.debugTopBar = field_5339.debugTopBar = ClientDebugTopBar;
    Client.mapOverlayManager = field_5339.mapOverlayManager = MapOverlayManager;
    Client.interfaceManager = field_5339.interfaceManager = InterfaceManager;
    Client.gameActivityOverlay = field_5339.gameActivityOverlay = GameActivityOverlay as {
        method_7: (arg0: unknown) => void;
        mainDraw: () => void;
    };
}
// 858 obf: bootstrap.btg._cpz
Client.wordPack = field_5339.wordPack = WordPack;
// 858 obf: bootstrap.btg._bxu
Client.field_1434 = field_5339.field_1434 = GameStateManager;
// 858 obf: bootstrap.btg._cqd
Client.clientError = field_5339.clientError = ClientError;

// 858 obf: bootstrap.btg._cqf
Client.method_2609 = (arg0: unknown, arg1: unknown): void => {
    try {
        let var1 = '- ';
        var1 += '- ';
        let var2: CoordGrid | undefined = undefined;
        if (field_5347 !== undefined) {
            const var3 = field_5347.getPlayer();
            if (var3 !== undefined) {
                var2 = new CoordGrid();
                var3.method_1900(var2, false);
            }
        }
        if (var2 !== undefined) {
            var1 += var2.level + ',' + var2.x + ',' + var2.z + ' ';
        } else {
            var1 += '0,0,0 ';
        }
        {
            var1 +=
                '1 ' +
                field_5351!.antialiasing.getValue() +
                ' 1 ' +
                Client.field_33.getCanvasWidth() +
                ',' +
                Client.field_33.getCanvasHeight() +
                ' ';
            var1 += 'true ';
            var1 += field_5351!.hardShadows$1.getValue() + ' ';
            var1 += (field_5351!.waterDetail.getValue() === 1) + ' ';
            var1 += 'true ';
            var1 += field_5351!.bloom.getValue() + ' ';
            var1 += 'true ';
            var1 += 0 + ' ';
        }
        var1 += field_5346 + ' ';
        var1 += -1;
        var1 += ' ';
        if (Client.clientParameters.JS5REMOTE_SESSION.value !== undefined) {
            var1 += Client.clientParameters.JS5REMOTE_SESSION.value;
        } else {
            var1 += ',';
        }
        ClientError.reportError(arg0 as { field_860: unknown; stack: { indexOf: (arg0: unknown) => number } }, arg1 + '|' + var1);
    } catch ($ex) {
        method_4222();
        GameShell.method_863();
    }
};

// 858 obf: bootstrap.btg.g
method_4222 = (): void => {
    const var1 = method_4223();
    const var2 = WorldLobbyData({
        worldId: (ClientParameters.field_2360 as { id: number; name: string } & { value: number }).value,
        field_2273: var1,
        port: (ClientParameters.field_2361 as { id: number; name: string } & { value: unknown }).value,
        securePort: (ClientParameters.field_2362 as { id: number; name: string } & { value: unknown }).value
    });
    (
        WorldSwitcher_.method_7 as ((arg0: typeof Client, arg1: typeof var2, arg2: undefined, arg3: undefined) => void) &
            typeof WorldSwitcher_.method_7
    )(Client, var2, undefined, undefined);
    method_4225('html5', 'ct=' + field_5345);
};

// 858 obf: bootstrap.btg._cqm
Client.method_2836 = (arg0: SystemInitParams): void => {
    if ((window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal !== undefined) {
        (ClientParameters as typeof ClientParameters & { method_2838: (arg0: object | undefined) => void }).method_2838(
            (window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal
        );
    } else if ((window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated !== undefined) {
        (ClientParameters.method_2796 as ((arg0: Record<string, string> | undefined) => void) & typeof ClientParameters.method_2796)(
            (window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated
        );
    } else {
        throw new Error('907 ');
    }

    arg0.setMaxDiskCacheSizeMB(DiskCacheSizeOption.maxDiskCacheSize * 1024 * 1024);
    arg0.setWorkerPrefix('');
    arg0.setGameLogSpecs((ClientParameters.field_2379 as { id: number; name: string } & { value: unknown }).value);
    arg0.setModeWhere(ClientParameters.MODEWHERE.value);
    arg0.setSecure(
        (ClientParameters.field_2378 as { id: number; name: string } & { value: { indexOf: (arg0: string) => number } }).value.indexOf(
            'https://'
        ) !== -1
    );
    arg0.setQuitURL((ClientParameters.field_2369 as { id: number; name: string } & { value: unknown }).value);
    arg0.setModeGame(ClientParameters.MODE_GAME.value);
    let var1 = 'client';
    const var2 = (ClientParameters.field_2377 as { id: number; name: string } & { value: unknown }).value;
    if (var2 === undefined) {
        throw new Error('908 ');
    }
    if (var2 !== '') {
        var1 += '-' + var2;
    }
    arg0.method_842(var1);
};

// 858 obf: bootstrap.btg.t
method_4223 = (): unknown => {
    let var1 = (ClientParameters.field_2378 as { id: number; name: string } & { value: unknown }).value;
    var1 = (var1 as { substring: (arg0: unknown) => unknown }).substring((var1 as { indexOf: (arg0: string) => number }).indexOf('//') + 2);
    const var2 = (var1 as { indexOf: (arg0: string) => unknown }).indexOf('/');
    if (var2 !== -1) {
        var1 = (var1 as { substring: (arg0: number, arg1: unknown) => unknown }).substring(0, var2);
    }
    const var3 = (var1 as { indexOf: (arg0: string) => unknown }).indexOf(':');
    if (var3 !== -1) {
        var1 = (var1 as { substring: (arg0: number, arg1: unknown) => unknown }).substring(0, var3);
    }
    return var1;
};

// 858 obf: bootstrap.btg._bf
Client.method_7 = (arg0: number, arg1: number, arg2: unknown, arg3: unknown): boolean => {
    field_5342 = arg0;
    field_5343 = arg1;
    if (ClientParameters.MODEWHERE.value === ModeWhere.LOCAL) {
        field_5341 = (field_5342 << 8) + field_5343;
    }
    const var1 = method_4223();
    const var2 = WorldLobbyData({
        worldId: (ClientParameters.field_2360 as { id: number; name: string } & { value: number }).value,
        field_2273: var1,
        port: (ClientParameters.field_2361 as { id: number; name: string } & { value: unknown }).value,
        securePort: (ClientParameters.field_2362 as { id: number; name: string } & { value: unknown }).value
    });
    const var3 = WorldLobbyData({
        worldId: (ClientParameters.field_2364 as { id: number; name: string } & { value: number }).value,
        field_2273: (ClientParameters.field_2365 as { id: number; name: string } & { value: unknown }).value,
        port: (ClientParameters.field_2366 as { id: number; name: string } & { value: unknown }).value,
        securePort: (ClientParameters.field_2367 as { id: number; name: string } & { value: unknown }).value
    });
    const var4 = WorldLobbyData({
        worldId: (ClientParameters.field_2380 as { id: number; name: string } & { value: number }).value,
        field_2273: (ClientParameters.field_2381 as { id: number; name: string } & { value: unknown }).value,
        port: (ClientParameters.field_2382 as { id: number; name: string } & { value: unknown }).value,
        securePort: (ClientParameters.field_2383 as { id: number; name: string } & { value: unknown }).value
    });
    const var5 = WorldLobbyData({
        worldId: (ClientParameters.field_2384 as { id: number; name: string } & { value: number }).value,
        field_2273: (ClientParameters.field_2385 as { id: number; name: string } & { value: unknown }).value,
        port: (ClientParameters.field_2386 as { id: number; name: string } & { value: unknown }).value,
        securePort: (ClientParameters.field_2387 as { id: number; name: string } & { value: unknown }).value
    });
    (
        WorldSwitcher_.method_7 as ((arg0: typeof Client, arg1: typeof var2, arg2: typeof var3, arg3: typeof var4) => void) &
            typeof WorldSwitcher_.method_7
    )(Client, var2, var3, var4);
    ClientError.method_7(Client, field_5342, field_5343, GameShell.method_874().method_841() as string);
    if (!method_4224()) {
        return false;
    }
    {
        field_5351 = ClientOptions();
    }
    field_5352 = new HostPlatformStats({});
    Js5Archive.method_378(field_5351.field_817.getValue());
    const var6 =
        8 + Packet.sizejstr((ClientParameters.JS5REMOTE_SESSION as { id: number; name: string } & { value: { length: number } }).value);
    if (isNaN(var6)) {
        throw new Error('909 ' + (ClientParameters.JS5REMOTE_SESSION as { id: number; name: string } & { value: string }).value);
    }
    const var7 = new Packet(var6 + 2);
    var7.p1(LoginProt.INIT_JS5REMOTE_CONNECTION.protID);
    var7.p1(var6);
    var7.p4(field_5342);
    var7.p4(field_5343);
    var7.pjstr((ClientParameters.JS5REMOTE_SESSION as { id: number; name: string } & { value: string }).value);
    var7.p1((ClientParameters.LANG.value as { id: number }).id);
    let var8 = (ClientParameters.MODE_GAME.value as { domain$0: unknown }).domain$0;
    const var9 = (ClientParameters.field_2377 as { id: number; name: string } & { value: unknown }).value;
    if (var9 !== '') {
        var8 += '-' + var9;
    }
    const var10 = true ? var5.getHTTPURL() : {};
    const JS5_MASTER_INDEX_KEY = { exponent: PublicKeys.LOGIN_RSAE, modulus: PublicKeys.LOGIN_RSAM };

    Js5ResourceProvider.method_7(
        var8,
        var4.getWSURL(),
        var10,
        ClientParameters.MODE_GAME.value,
        var7.getData(),
        Js5ResourceGroups.field_2461.length,
        Js5Archive,
        ClientParameters.LANG.value,
        JS5_MASTER_INDEX_KEY
    );
    Client.field_2144 = new Js5Preloader(Js5ResourceProvider, Js5Archive);
    field_5349 = (PlayerVarDomain as ((arg0: unknown) => PlayerVarDomain) & typeof PlayerVarDomain)({
        configProvider: ConfigProvider
    });
    (QuickChatManager.method_7 as ((arg0: typeof ConfigProvider) => void) & typeof QuickChatManager.method_7)(ConfigProvider);
    const var11 = (
        globalThis as typeof globalThis & {
            // 858 obf: bootstrap._kks
            field_28: boolean;
            // 858 obf: bootstrap._kkt
            field_29: boolean;
        }
    ).field_29;
    (
        ConfigProvider.method_7 as ((
            arg0: typeof Js5ResourceProvider,
            arg1: unknown,
            arg2: unknown,
            arg3: boolean,
            arg4: typeof field_5349,
            arg5: undefined,
            arg6: boolean,
            arg7: typeof QuickChatManager,
            arg8: boolean
        ) => void) &
            typeof ConfigProvider.method_7
    )(
        Js5ResourceProvider,
        ClientParameters.LANG.value,
        ClientParameters.MODE_GAME.value,
        false,
        field_5349,
        undefined,
        var11,
        QuickChatManager,
        var11
    );
    {
        (AssetBuilder.method_7 as ((arg0: typeof Js5ResourceProvider, arg1: typeof ConfigProvider) => void) & typeof AssetBuilder.method_7)(
            Js5ResourceProvider,
            ConfigProvider
        );
        Client.field_1777 = new AssetBuilder2(Js5ResourceProvider, ConfigProvider, 2, 0, 20, 100);
    }
    {
        field_5353 = document.getElementById(arg3 as string);
        const displayOptions = new URLSearchParams(location.search);
        const ssaa = displayOptions.get('ssaa');
        {
            Client.field_33 = RT7Core;
            (RT7Core.method_7 as ((arg0: unknown) => void) & typeof RT7Core.method_7)({
                canvasContainerElementID: arg2,
                canvasElementID: arg3,
                field_1021: false,
                antialias: false,
                supersampling: ssaa === '2' ? true : ssaa === '1' || ssaa === '0' ? false : undefined,
                js5ResourceProvider: Js5ResourceProvider,
                texturesDiffusePngJs5: Js5Archive.JS5_TEXTURES_DIFFUSE_PNG,
                texturesHdrPngJs5: Js5Archive.JS5_TEXTURES_HDR_PNG,
                modelsJs5: Js5Archive.JS5_MODELS,
                spritesJs5: Js5Archive.JS5_SPRITES,
                basesJs5: Js5Archive.JS5_BASES,
                animsJs5: Js5Archive.JS5_ANIMS,
                materialsJs5: Js5Archive.JS5_MATERIALS,
                configBillboardJs5: Js5Archive.JS5_CONFIG_BILLBOARD,
                configParticleJs5: Js5Archive.JS5_CONFIG_PARTICLE,
                field_544: 0,
                field_545: 1,
                field_341: true,
                field_342: ShaderPreloadList,
                field_343: field_5351.method_1036(),
                field_1020: Client.method_2837
            });
            if (displayOptions.get('webgpu') !== '0') {
                upscaler = new SharpUpscaler(field_5353 as HTMLCanvasElement);
            }
        }
        const var12 = (
            globalThis as typeof globalThis & {
                // 858 obf: bootstrap._kks
                field_28: boolean;
                // 858 obf: bootstrap._kkt
                field_29: boolean;
            }
        ).field_28;
        FontProvider.method_7(Js5ResourceProvider, !var12);
        FontRenderer.method_7(Client.field_33.field_930 as GUIBase);
        (
            SceneManager.method_7 as ((
                arg0: typeof Js5ResourceProvider,
                arg1: typeof RT7Core,
                arg2: typeof ConfigProvider,
                arg3: typeof AssetBuilder,
                arg4: AssetBuilder2,
                arg5: number,
                arg6: typeof field_5351
            ) => void) &
                typeof SceneManager.method_7
        )(Js5ResourceProvider, RT7Core, ConfigProvider, AssetBuilder, Client.field_1777, field_5341, field_5351);
        JavascriptFunction.method_2575(JavascriptFunction.field_2133, [
            Client.field_33.getCanvasWidth(),
            Client.field_33.getCanvasHeight(),
            LockedClientOption.method_963(),
            LockedClientOption.getMaxScreenSizeValue()
        ]);
    }
    InventoryManager.method_7(ConfigProvider);
    (AccountCreationManager.method_7 as ((arg0: typeof Client) => void) & typeof AccountCreationManager.method_7)(Client);
    (LoginManager.method_7 as ((arg0: typeof Client) => void) & typeof LoginManager.method_7)(Client);
    ClientScriptHelpers.method_7(Client);
    ConnectionManager.method_7(Client);
    AccountAppealLogin.method_7();
    ChatHistory.method_7(Client);
    ClanManager.method_7(Client);
    (FriendChatManager.method_7 as ((arg0: typeof Client) => void) & typeof FriendChatManager.method_7)(Client);
    (RelationshipManager.method_7 as ((arg0: typeof Client) => void) & typeof RelationshipManager.method_7)(Client);
    StockmarketManager.method_7(Client);
    (DelayedStateChange.method_7 as ((arg0: typeof Client) => void) & typeof DelayedStateChange.method_7)(Client);
    (PlayerList.method_7 as ((arg0: typeof Client) => void) & typeof PlayerList.method_7)(Client);
    {
        (ClientWatch.method_7 as ((arg0: typeof Client) => void) & typeof ClientWatch.method_7)(Client);
        (MiniMenu.method_7 as ((arg0: typeof Client) => void) & typeof MiniMenu.method_7)(Client);
        (NPCList.method_7 as ((arg0: typeof Client) => void) & typeof NPCList.method_7)(Client);
        (HintTrailList.method_7 as ((arg0: typeof Client) => void) & typeof HintTrailList.method_7)(Client);
        (HintArrowList.method_7 as ((arg0: typeof Client) => void) & typeof HintArrowList.method_7)(Client);
        (ProjectileList.method_7 as ((arg0: typeof Client) => void) & typeof ProjectileList.method_7)(Client);
        (SpotAnimationList.method_7 as ((arg0: typeof Client) => void) & typeof SpotAnimationList.method_7)(Client);
        (MinimapOverlay.method_7 as ((arg0: typeof Client) => void) & typeof MinimapOverlay.method_7)(Client);
        (MainLogicManager.method_7 as ((arg0: typeof Client) => void) & typeof MainLogicManager.method_7)(Client);
        (EntityOverlay.method_7 as ((arg0: typeof Client) => void) & typeof EntityOverlay.method_7)(Client);
        (MapOverlayManager.method_7 as ((arg0: typeof Client) => void) & typeof MapOverlayManager.method_7)(Client);
        (RS2ClientConsole.method_7 as ((arg0: typeof Client) => void) & typeof RS2ClientConsole.method_7)(Client);
        (ClientDebugOverlay.method_7 as ((arg0: typeof Client) => void) & typeof ClientDebugOverlay.method_7)(Client);
        ClientDebugTopBar.method_7(Client);
        (InterfaceManager.method_7 as ((arg0: typeof Client) => void) & typeof InterfaceManager.method_7)(Client);
        (ClientDraw2D.method_7 as ((arg0: typeof Client) => void) & typeof ClientDraw2D.method_7)(Client);
        (PlayerGroupManager.method_7 as ((arg0: typeof Client) => void) & typeof PlayerGroupManager.method_7)(Client);
        Client.objStackManager = field_5339.objStackManager = ObjStackList(Client);
        Client.changeLocationRequestManager = field_5339.changeLocationRequestManager = (
            LocationRequestPendingList as ((arg0: typeof Client) => ReturnType<typeof LocationRequestPendingList>) &
                typeof LocationRequestPendingList
        )(Client);
        (GameActivityOverlay.method_7 as ((arg0: typeof Client) => void) & typeof GameActivityOverlay.method_7)(Client);
    }
    WordPack.method_7(Js5ResourceProvider, Js5Archive.JS5_BINARY, 'huffman');
    (GameStateManager.method_7 as ((arg0: typeof Client) => void) & typeof GameStateManager.method_7)(Client);
    (field_5352.method_7 as ((arg0: typeof Client) => void) & typeof field_5352.method_7)(Client);
    (ScriptRunner.method_7 as ((arg0: typeof Client) => void) & typeof ScriptRunner.method_7)(Client);
    {
        (
            SoundSystem.method_7 as ((
                arg0: number,
                arg1: number,
                arg2: typeof field_5351,
                arg3: (arg0?: number) => undefined,
                arg4: (arg0?: number) => undefined
            ) => void) &
                typeof SoundSystem.method_7
        )(100, 3145728, field_5351, Client.onSongPreloaded, Client.onSongEnd);
        Js5Archive.method_383((): void => {
            SoundSystem.method_1076((Js5Archive.JS5_AUDIOSTREAMS.method_377() ?? 0) > 0);
        });
    }
    field_5344 = new UID(LocalStoragePath.resolve('player'));
    field_5344.initUID();
    return true;
};

// 858 obf: bootstrap.btg._crq
Object.defineProperty(Client, 'onSongPreloaded', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: number) => {
        if (arg0 === undefined || Client.connectionManager === undefined) {
            return;
        }
        const var1 = Client.connectionManager.getWorldConnection();
        if (var1 !== undefined) {
            const var2 = var1.createGameMessage(ClientProt.SOUND_SONGPRELOADED);
            var2.packet.p4(arg0);
            var1.sendClientMessage(var2);
        }
    }
});

// 858 obf: bootstrap.btg._crr
Object.defineProperty(Client, 'onSongEnd', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: number) => {
        if (arg0 === undefined || Client.connectionManager === undefined) {
            return;
        }
        const var1 = Client.connectionManager.getConnection();
        if (var1 !== undefined) {
            const var2 = var1.createGameMessage(ClientProt.SOUND_SONGEND);
            var2.packet.p4(arg0);
            var1.sendClientMessage(var2);
        }
    }
});
// 858 obf: bootstrap.btg.q
const field_5354 = 2048;
// 858 obf: bootstrap.btg.a
const field_5355 = 221;
// 858 obf: bootstrap.btg.x
const field_5356 = 251;

// 858 obf: bootstrap.btg.y
method_4224 = (): boolean => {
    let var1 = false;
    let var2 = '';
    {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebGLSupported: () => unknown }).isWebGLSupported()) {
            method_4225('webgl');
            return false;
        }
        const var3 = (GameShell.method_873() as { webGL: unknown }).webGL;
        if ((var3 as { data: { params: { maxTextureSize: number } } }).data.params.maxTextureSize < WebGLSupportQuery.MIN_TEXTURE_SIZE) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.MAX_TEXTURE_SIZE.id + ',';
        }
        if ((var3 as { data: { params: { maxFragmentUniformVectors: number } } }).data.params.maxFragmentUniformVectors < WebGLSupportQuery.MIN_FRAGMENT_UNIFORM_VECTORS) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.MAX_FRAGMENT_UNIFORM_VECTORS.id + ',';
        }
        if ((var3 as { data: { params: { maxVertexUniformVectors: number } } }).data.params.maxVertexUniformVectors < WebGLSupportQuery.MIN_VERTEX_UNIFORM_VECTORS) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.MAX_VERTEX_UNIFORM_VECTORS.id + ',';
        }
    }
    if (var1) {
        method_4225('hardware', var2);
        return false;
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.WEB_SOCKET.id + ',';
    }
    {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isRequestAnimationFrameSupported: () => unknown }).isRequestAnimationFrameSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.ANIMATION_FRAME.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.WORKER_WEB_SOCKET.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.WEB_WORKER.id + ',';
        }
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.FILE_SYSTEM.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobSupported: () => unknown }).isBlobSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobBuilderSupported: () => unknown }).isBlobBuilderSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.BLOB.id + ',';
        }
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isLocalStorageSupported: () => unknown }).isLocalStorageSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.LOCAL_STORAGE.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isSessionStorageSupported: () => unknown }).isSessionStorageSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.SESSION_STORAGE.id + ',';
    }
    if (var1) {
        var2 += '&ct=' + field_5345;
        method_4225('html5', var2);
    }
    return !var1;
};

// 858 obf: bootstrap.btg._crt
Client.method_2814 = (arg0: string, arg1?: string): void => {
    const var1 = WorldSwitcher_.method_1635();
    field_5340 = (var1 as typeof var1 & { getHTTPURL: () => string }).getHTTPURL() + '/error_game_' + arg0 + '.ws';
    if (arg1 !== undefined) {
        field_5340 += '?' + arg1;
    }
};
// 858 obf: bootstrap.btg.e
method_4225 = Client.method_2814;

// 858 obf: bootstrap.btg._cru
Client.method_2837 = (): void => {
    upscaler?.destroy();
    upscaler = undefined;
    Client.method_2814('webgl_context');
    GameShell.method_863();
};

// 858 obf: bootstrap.btg._rv
Client.mainLogic = (): void => {
    {
        RT7Core.method_1002();
    }
    GameStateManager.mainLogic();
};

// 858 obf: bootstrap.btg._il
Client.mainDraw = (): void => {
    {
        RT7Core.method_1002();
        GameActivityOverlay.mainDraw();
        upscaler?.present();
        if (firstLoginFrame && Client.getMainState() === ClientState.LOGINSCREEN && !GraphicsAutoSetup.isAutoSetupRunning() && !ShaderManager.isPreloadingShaders() && !ShaderManager.isShaderDeferred()) {
            firstLoginFrame = false;
            Client.method_2437()?.dispatchEvent(new CustomEvent('clientready', { bubbles: true }));
        }
    }
};

// 858 obf: bootstrap.btg._crw
Client.method_2797 = (): void => {
    {
        upscaler?.destroy();
        upscaler = undefined;
        SoundManager.closeAudio();
        ClientDebugTopBar.method_2797();
        RT7Core.resetPool();
    }
    Js5ResourceProvider.resetPool();
    let var1 = field_5340;
    if (var1 === undefined) {
        if (GameShell.method_864()) {
            const var2 = GameShell.method_874();
            if (var2 !== undefined) {
                var1 = (var2 as typeof var2 & { getQuitURL: () => string | undefined }).getQuitURL();
            }
            if (var1 === undefined) {
                var1 = WebPage.getHTTPURL();
            }
        }
    }
    if (var1 !== undefined) {
        window.onbeforeunload = null;
        window.location = var1 as string & Location;
    }
};
