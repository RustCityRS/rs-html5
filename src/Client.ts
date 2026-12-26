import type { class_84 } from './jagex7/unidentified/class_84';
import type { class_90 } from './jagex7/unidentified/class_90';
import { SharpUpscaler } from './host/SharpUpscaler';
import { SoundManager } from './jagex7/audio/SoundManager';
import { Packet } from './jagex7/bytepacking/Packet';
import { ClientParameters } from './jagex7/client/ClientParameters';
import { ClientState } from './jagex7/client/ClientState';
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
import { Js5Archive } from './jagex7/game/runetek5/config/Js5Archive';
import { PlayerVarDomain } from './jagex7/game/runetek5/config/vartype/PlayerVarDomain';
import { ClientError } from './jagex7/game/runetek5/crash/ClientError';
import { InventoryManager } from './jagex7/game/runetek5/inventories/InventoryManager';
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
import { class_120 } from './jagex7/unidentified/class_120';
import { class_85 } from './jagex7/unidentified/class_85';

// 855 obf: bootstrap.dj.k
let field_7062: {
    // 855 obf: bootstrap.clientParameters
    clientParameters: {
        field_4108: { value: unknown };
        field_4109: { value: unknown };
        field_4110: { value: unknown };
        method_4026: (arg0: unknown) => unknown;
        method_3978: (arg0: unknown) => unknown;
        field_4125: { value: unknown };
        field_3326: { value: unknown };
        field_4124: { value: unknown };
        field_4117: { value: unknown };
        field_2739: { value: unknown };
        field_4123: { value: unknown };
        field_4112: { value: unknown };
        field_4113: { value: unknown };
        field_4114: { value: unknown };
        field_4115: { value: unknown };
        field_4126: { value: unknown };
        field_4127: { value: unknown };
        field_4128: { value: unknown };
        field_4129: { value: unknown };
        field_4130: { value: unknown };
        field_4131: { value: unknown };
        field_4132: { value: unknown };
        field_4133: { value: unknown };
        field_3331: { value: unknown };
        field_1633: { value: unknown };
    };
    // 855 obf: bootstrap._cle
    field_2463: typeof WorldSwitcher_;
    // 855 obf: bootstrap._om
    field_1584: typeof ScriptRunner;
    // 855 obf: bootstrap._clj
    field_3464: typeof ClientScriptHelpers;
    // 855 obf: bootstrap._clm
    field_3537: typeof AccountCreationManager;
    // 855 obf: bootstrap._cie
    field_3329: typeof LoginManager;
    // 855 obf: bootstrap._clr
    field_3934: { method_1: () => unknown };
    // 855 obf: bootstrap._clt
    field_1579: { method_1: (arg0: unknown) => unknown; method_1155: () => unknown; method_1256: () => unknown };
    // 855 obf: bootstrap._clw
    field_3325: typeof ChatHistory;
    // 855 obf: bootstrap._bwg
    field_3931: typeof QuickChatManager;
    // 855 obf: bootstrap._cmb
    field_3647: typeof ClanManager;
    // 855 obf: bootstrap._cmd
    field_3648: typeof PlayerGroupManager;
    // 855 obf: bootstrap._cmh
    field_3669: typeof FriendChatManager;
    // 855 obf: bootstrap._cmj
    field_2749: typeof RelationshipManager;
    // 855 obf: bootstrap._cmm
    field_3649: typeof StockmarketManager;
    // 855 obf: bootstrap._cmp
    field_1581: typeof DelayedStateChange;
    // 855 obf: bootstrap._cmt
    field_2489: unknown;
    // 855 obf: bootstrap._cmw
    field_1583: typeof PlayerList;
    // 855 obf: bootstrap._cmy
    field_1582: typeof MiniMenu;
    // 855 obf: bootstrap._ol
    field_2318: typeof NPCList;
    // 855 obf: bootstrap._cnb
    field_2487: typeof ProjectileList;
    // 855 obf: bootstrap._cne
    field_2490: typeof SpotAnimationList;
    // 855 obf: bootstrap._cnh
    field_2491: typeof HintTrailList;
    // 855 obf: bootstrap._cnl
    field_2488: typeof HintArrowList;
    // 855 obf: bootstrap._cno
    field_1580: typeof MinimapOverlay;
    // 855 obf: bootstrap._cnr
    field_2774: typeof MainLogicManager;
    // 855 obf: bootstrap._cnv
    field_3616: typeof ClientWatch;
    // 855 obf: bootstrap._cny
    field_1578: typeof RS2ClientConsole;
    // 855 obf: bootstrap._coa
    field_3352: typeof ClientDebugOverlay;
    // 855 obf: bootstrap._coc
    field_3936: { method_1: (arg0: unknown) => unknown; method_4004: () => unknown };
    // 855 obf: bootstrap._cof
    field_1635: typeof MapOverlayManager;
    // 855 obf: bootstrap._coj
    interfaceManager: { method_1: (arg0: unknown) => unknown };
    // 855 obf: bootstrap._coq
    field_4219: { method_1: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 855 obf: bootstrap._cow
    field_3646: typeof class_85;
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
    // 855 obf: bootstrap._cpb
    field_3328: typeof ClientError;
    // 855 obf: bootstrap._cqq
    field_2485: unknown;
    // 855 obf: bootstrap._cqr
    field_2486: unknown;
};
// 855 obf: bootstrap.dj.d
let method_5423: () => void;
// 855 obf: bootstrap.dj.s
let method_5424: () => unknown;
// 855 obf: bootstrap.dj.y
let method_5425: () => boolean;
// 855 obf: bootstrap.dj.t
let method_5426: (arg0: string, arg1?: string) => void;

// 855 obf: bootstrap.dj.v
let field_7063: string | undefined = undefined;
// 855 obf: bootstrap.dj.z
let field_7064 = 0x55edab80;

// 855 obf: bootstrap.dj.r
let field_7065: number;

// 855 obf: bootstrap.dj.m
let field_7066: number;

// 855 obf: bootstrap.dj.e
let field_7067: UID;

// 855 obf: bootstrap.dj.u
let field_7068: number = class_120.field_3982;

// 855 obf: bootstrap.dj.b
let field_7069: number = ClientState.STARTUP;
// 855 mapped synthetic binding
let firstLoginFrame = true;
// 855 mapped synthetic binding
let upscaler: SharpUpscaler | undefined;

// 855 obf: bootstrap.dj.g
let field_7070:
    | {
          // 855 obf: bootstrap._ipy
          method_1150: () => { method_2413: (arg0: CoordGrid | undefined, arg1: boolean) => void };
      }
    | undefined = undefined;

// 855 obf: bootstrap.dj.i
let field_7071: PlayerEntity[] = [];

// 855 obf: bootstrap.dj.j
let field_7072: PlayerVarDomain | null = null;
// 855 obf: bootstrap.dj.n
// 855 obf: bootstrap.dj
export class Client {
    private constructor() {}

    // 855 obf: bootstrap.dj._cjn
    static method_3974(): number {
        return field_7064;
    }

    // 855 obf: bootstrap.dj._cjo
    static method_290(): number {
        return field_7065;
    }

    // 855 obf: bootstrap.dj._cjp
    static method_291(): number {
        return field_7066;
    }

    // 855 obf: bootstrap.dj._cjr
    static method_3582(): UID {
        return field_7067;
    }

    // 855 obf: bootstrap.dj._cjt
    static method_4021(arg0: number): void {
        field_7068 = arg0;
    }

    // 855 obf: bootstrap.dj._cjv
    static method_3758(): number {
        return field_7068;
    }

    // 855 obf: bootstrap.dj._cjx
    static getMainState(): number {
        return field_7069;
    }

    // 855 obf: bootstrap.dj._cjz
    static method_3122(arg0?: number): undefined {
        if (arg0 === undefined) {
            throw new Error('833 ');
        }
        if (arg0 === field_7069) {
            return;
        }
        for (const var1 in field_7062) {
            const var2 = (field_7062 as typeof field_7062 & Record<string, unknown>)[var1];
            if ((var2 as { changeMainState: unknown }).changeMainState !== undefined) {
                (var2 as { changeMainState: (arg0: number, arg1: number) => void }).changeMainState(field_7069, arg0);
            }
        }
        if (arg0 === ClientState.LOGINSCREEN) {
            field_7070 = undefined;
            field_7071 = [];
        }
        field_7069 = arg0;
    }

    // 855 obf: bootstrap.dj._cka
    static method_1149(): { method_1150: () => { method_2413: unknown } } | undefined {
        return field_7070;
    }

    // 855 obf: bootstrap.dj._ckc
    static method_3136(arg0: {
        // 855 obf: bootstrap._ipy
        method_1150: () => { method_2413: (arg0: CoordGrid | undefined, arg1: boolean) => void };
    }): void {
        field_7070 = arg0;
    }

    // 855 obf: bootstrap.dj._cke
    static method_2899(arg0: number, arg1: boolean): PlayerEntity {
        let var1: PlayerEntity = field_7071[arg0];
        if (arg1 && var1 === undefined) {
            {
                const var2 = new GraphNode();
                var1 = new (
                    PlayerEntity as (new (arg0: {
                        node: GraphNode;
                        parent: null;
                        world: null;
                        level: number;
                        field_3189: typeof Client;
                        slotID: number;
                    }) => PlayerEntity) &
                        typeof PlayerEntity
                )({
                    node: var2,
                    parent: null,
                    world: null,
                    level: 0,
                    field_3189: Client,
                    slotID: arg0
                });
                field_7071[arg0] = var1;
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.dj._ckh
    static method_3583(arg0: number): void {
        delete field_7071[arg0];
    }

    // 855 obf: bootstrap.dj._qg
    static method_1976(): PlayerVarDomain | null {
        return field_7072;
    }

    // 855 obf: bootstrap.dj._cki
    static field_3617: unknown;

    // 855 obf: bootstrap.dj._ckj
    static method_2481: () => unknown;

    // 855 obf: bootstrap.dj._ckl
    static method_3880: (arg0: unknown) => void;

    // 855 obf: bootstrap.dj._ckn
    static method_1315: () => {
        field_1904: { getValue: () => unknown };
        field_1913: { getValue: () => unknown };
        field_1919: { getValue: () => unknown };
        field_1906: { getValue: () => unknown };
        field_1867: { getValue: () => unknown };
        method_1646: () => unknown;
    } | null;

    // 855 obf: bootstrap.dj._cko
    static method_3135: () => unknown;

    // 855 obf: bootstrap.dj._ckq
    static method_3300: () => HTMLElement | null;

    // 855 obf: bootstrap.dj._bj
    static js5ResourceProvider: typeof Js5ResourceProvider;

    // 855 obf: bootstrap.dj._il
    static field_1634: typeof ConfigProvider;

    // 855 obf: bootstrap.dj._ckr
    static field_2016: typeof AssetBuilder;

    // 855 obf: bootstrap.dj._cks
    static field_3949: AssetBuilder2 | undefined;

    // 855 obf: bootstrap.dj._cku
    static field_1601: typeof FontProvider;

    // 855 obf: bootstrap.dj._ckv
    static sceneManager: typeof SceneManager;

    // 855 obf: bootstrap.dj._ckx
    static field_3454: typeof EntityOverlay;

    // 855 obf: bootstrap.dj._ckz
    static field_3125: {
        method_1: (arg0: {
            method_1: (
                arg0: unknown,
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: unknown,
                arg5: unknown,
                arg6: unknown,
                arg7: unknown,
                arg8: unknown
            ) => unknown;
        }) => void;
    };

    // 855 obf: bootstrap.dj._cla
    static field_4218: {
        clientParameters: unknown;
        field_2463: unknown;
        field_1584: unknown;
        field_3464: unknown;
        field_3537: unknown;
        field_3329: unknown;
        field_3934: unknown;
        field_1579: unknown;
        field_3325: unknown;
        field_3931: unknown;
        field_3647: unknown;
        field_3648: unknown;
        field_3669: unknown;
        field_2749: unknown;
        field_3649: unknown;
        field_1581: unknown;
        field_2489: unknown;
        field_1583: unknown;
        field_1582: unknown;
        field_2318: unknown;
        field_2487: unknown;
        field_2490: unknown;
        field_2491: unknown;
        field_2488: unknown;
        field_1580: unknown;
        field_2774: unknown;
        field_3616: unknown;
        field_1578: unknown;
        field_3352: unknown;
        field_3936: unknown;
        field_1635: unknown;
        interfaceManager: unknown;
        field_4219: unknown;
        field_3646: unknown;
        field_1322: unknown;
        field_3328: unknown;
        field_2485: unknown;
        field_2486: unknown;
    };

    // 855 obf: bootstrap.dj.clientParameters
    static clientParameters: { field_3331: { value: unknown } };

    // 855 obf: bootstrap.dj._cle
    static field_2463: typeof WorldSwitcher_;

    // 855 obf: bootstrap.dj._om
    static field_1584: typeof ScriptRunner;

    // 855 obf: bootstrap.dj._clj
    static field_3464: typeof ClientScriptHelpers;

    // 855 obf: bootstrap.dj._clm
    static field_3537: typeof AccountCreationManager;

    // 855 obf: bootstrap.dj._cie
    static field_3329: typeof LoginManager;

    // 855 obf: bootstrap.dj._clr
    static field_3934: { method_1: () => void };

    // 855 obf: bootstrap.dj._clt
    static field_1579: {
        method_1155: () => { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void };
        method_1256: () => { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void };
    };

    // 855 obf: bootstrap.dj._clw
    static field_3325: typeof ChatHistory;

    // 855 obf: bootstrap.dj._bwg
    static field_3931: typeof QuickChatManager;

    // 855 obf: bootstrap.dj._cmb
    static field_3647: typeof ClanManager;

    // 855 obf: bootstrap.dj._cmd
    static field_3648: typeof PlayerGroupManager;

    // 855 obf: bootstrap.dj._cmh
    static field_3669: typeof FriendChatManager;

    // 855 obf: bootstrap.dj._cmj
    static field_2749: typeof RelationshipManager;

    // 855 obf: bootstrap.dj._cmm
    static field_3649: typeof StockmarketManager;

    // 855 obf: bootstrap.dj._cmp
    static field_1581: typeof DelayedStateChange;

    // 855 obf: bootstrap.dj._cmt
    static field_2489: typeof TransmissionManager;

    // 855 obf: bootstrap.dj._cmw
    static field_1583: typeof PlayerList;

    // 855 obf: bootstrap.dj._cmy
    static field_1582: typeof MiniMenu;

    // 855 obf: bootstrap.dj._ol
    static field_2318: typeof NPCList;

    // 855 obf: bootstrap.dj._cnb
    static field_2487: typeof ProjectileList;

    // 855 obf: bootstrap.dj._cne
    static field_2490: typeof SpotAnimationList;

    // 855 obf: bootstrap.dj._cnh
    static field_2491: typeof HintTrailList;

    // 855 obf: bootstrap.dj._cnl
    static field_2488: typeof HintArrowList;

    // 855 obf: bootstrap.dj._cno
    static field_1580: typeof MinimapOverlay;

    // 855 obf: bootstrap.dj._cnr
    static field_2774: typeof MainLogicManager;

    // 855 obf: bootstrap.dj._cnv
    static field_3616: typeof ClientWatch;

    // 855 obf: bootstrap.dj._cny
    static field_1578: typeof RS2ClientConsole;

    // 855 obf: bootstrap.dj._coa
    static field_3352: typeof ClientDebugOverlay;

    // 855 obf: bootstrap.dj._coc
    static field_3936: typeof ClientDebugTopBar;

    // 855 obf: bootstrap.dj._cof
    static field_1635: typeof MapOverlayManager;

    // 855 obf: bootstrap.dj._coj
    static interfaceManager: typeof InterfaceManager;

    // 855 obf: bootstrap.dj._coq
    static field_4219: { method_1: (arg0: unknown) => void; mainDraw: () => void };

    // 855 obf: bootstrap.dj._cow
    static field_3646: typeof class_85;

    // 855 obf: bootstrap.dj._bwq
    static field_1322: typeof GameStateManager;

    // 855 obf: bootstrap.dj._cpb
    static field_3328: typeof ClientError;

    // 855 obf: bootstrap.dj._cpf
    static method_3854: (arg0: unknown, arg1: unknown) => void;

    // 855 obf: bootstrap.dj._bi
    static field_129: { getCanvasWidth: () => number; getCanvasHeight: () => number; field_1107: unknown };

    // 855 obf: bootstrap.dj._cpn
    static method_4022: (arg0: class_90) => void;

    // 855 obf: bootstrap.dj._bg
    static method_1: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => boolean;

    // 855 obf: bootstrap.dj._cpr
    static field_3615: Js5Preloader;

    // 855 obf: bootstrap.dj._cqy
    static method_4023: () => void;

    // 855 obf: bootstrap.dj._cqq
    static field_2485: unknown;

    // 855 obf: bootstrap.dj._cqr
    static field_2486: unknown;

    // 855 obf: bootstrap.dj._cqs
    static method_4024: (arg0?: unknown) => undefined;

    // 855 obf: bootstrap.dj._cqu
    static method_4025: (arg0?: unknown) => undefined;

    // 855 obf: bootstrap.dj._cqw
    static method_3556: (arg0: string, arg1?: string) => void;

    // 855 obf: bootstrap.dj._rw
    static method_124: () => void;

    // 855 obf: bootstrap.dj._iu
    static mainDraw: () => void;

    // 855 obf: bootstrap.dj._cra
    static method_4004: () => void;
}
// 855 obf: bootstrap.dj._cki
Client.field_3617 = undefined;

// 855 obf: bootstrap.dj._ckj
Client.method_2481 = () => {
    return Client.field_3617;
};

// 855 obf: bootstrap.dj._ckl
Client.method_3880 = (arg0: unknown): void => {
    Client.field_3617 = arg0;
};
// 855 obf: bootstrap.dj.q
let field_7074: ClientOptions | null = null;

// 855 obf: bootstrap.dj._ckn
Client.method_1315 = () => field_7074;
// 855 obf: bootstrap.dj.c
let field_7075: HostPlatformStats | null = null;

// 855 obf: bootstrap.dj._cko
Client.method_3135 = () => field_7075;
// 855 obf: bootstrap.dj.h
let field_7076: HTMLElement | null = null;

// 855 obf: bootstrap.dj._ckq
Client.method_3300 = () => field_7076;
// 855 obf: bootstrap.dj._bj
Client.js5ResourceProvider = Js5ResourceProvider;
// 855 obf: bootstrap.dj._il
Client.field_1634 = ConfigProvider;
{
    Client.field_2016 = AssetBuilder;
    Client.field_3949 = undefined;
    Client.field_1601 = FontProvider;
    Client.sceneManager = SceneManager;
    Client.field_3454 = EntityOverlay;
}
// 855 obf: bootstrap.dj._ckz
Client.field_3125 = InventoryManager;
// 855 obf: bootstrap.dj.k
field_7062 = {} as {
    // 855 obf: bootstrap.clientParameters
    clientParameters: {
        field_4108: { value: unknown };
        field_4109: { value: unknown };
        field_4110: { value: unknown };
        method_4026: (arg0: unknown) => unknown;
        method_3978: (arg0: unknown) => unknown;
        field_4125: { value: unknown };
        field_3326: { value: unknown };
        field_4124: { value: unknown };
        field_4117: { value: unknown };
        field_2739: { value: unknown };
        field_4123: { value: unknown };
        field_4112: { value: unknown };
        field_4113: { value: unknown };
        field_4114: { value: unknown };
        field_4115: { value: unknown };
        field_4126: { value: unknown };
        field_4127: { value: unknown };
        field_4128: { value: unknown };
        field_4129: { value: unknown };
        field_4130: { value: unknown };
        field_4131: { value: unknown };
        field_4132: { value: unknown };
        field_4133: { value: unknown };
        field_3331: { value: unknown };
        field_1633: { value: unknown };
    };
    // 855 obf: bootstrap._cle
    field_2463: typeof WorldSwitcher_;
    // 855 obf: bootstrap._om
    field_1584: typeof ScriptRunner;
    // 855 obf: bootstrap._clj
    field_3464: typeof ClientScriptHelpers;
    // 855 obf: bootstrap._clm
    field_3537: typeof AccountCreationManager;
    // 855 obf: bootstrap._cie
    field_3329: typeof LoginManager;
    // 855 obf: bootstrap._clr
    field_3934: { method_1: () => unknown };
    // 855 obf: bootstrap._clt
    field_1579: { method_1: (arg0: unknown) => unknown; method_1155: () => unknown; method_1256: () => unknown };
    // 855 obf: bootstrap._clw
    field_3325: typeof ChatHistory;
    // 855 obf: bootstrap._bwg
    field_3931: typeof QuickChatManager;
    // 855 obf: bootstrap._cmb
    field_3647: typeof ClanManager;
    // 855 obf: bootstrap._cmd
    field_3648: typeof PlayerGroupManager;
    // 855 obf: bootstrap._cmh
    field_3669: typeof FriendChatManager;
    // 855 obf: bootstrap._cmj
    field_2749: typeof RelationshipManager;
    // 855 obf: bootstrap._cmm
    field_3649: typeof StockmarketManager;
    // 855 obf: bootstrap._cmp
    field_1581: typeof DelayedStateChange;
    // 855 obf: bootstrap._cmt
    field_2489: unknown;
    // 855 obf: bootstrap._cmw
    field_1583: typeof PlayerList;
    // 855 obf: bootstrap._cmy
    field_1582: typeof MiniMenu;
    // 855 obf: bootstrap._ol
    field_2318: typeof NPCList;
    // 855 obf: bootstrap._cnb
    field_2487: typeof ProjectileList;
    // 855 obf: bootstrap._cne
    field_2490: typeof SpotAnimationList;
    // 855 obf: bootstrap._cnh
    field_2491: typeof HintTrailList;
    // 855 obf: bootstrap._cnl
    field_2488: typeof HintArrowList;
    // 855 obf: bootstrap._cno
    field_1580: typeof MinimapOverlay;
    // 855 obf: bootstrap._cnr
    field_2774: typeof MainLogicManager;
    // 855 obf: bootstrap._cnv
    field_3616: typeof ClientWatch;
    // 855 obf: bootstrap._cny
    field_1578: typeof RS2ClientConsole;
    // 855 obf: bootstrap._coa
    field_3352: typeof ClientDebugOverlay;
    // 855 obf: bootstrap._coc
    field_3936: { method_1: (arg0: unknown) => unknown; method_4004: () => unknown };
    // 855 obf: bootstrap._cof
    field_1635: typeof MapOverlayManager;
    // 855 obf: bootstrap._coj
    interfaceManager: { method_1: (arg0: unknown) => unknown };
    // 855 obf: bootstrap._coq
    field_4219: { method_1: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 855 obf: bootstrap._cow
    field_3646: typeof class_85;
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
    // 855 obf: bootstrap._cpb
    field_3328: typeof ClientError;
    // 855 obf: bootstrap._cqq
    field_2485: unknown;
    // 855 obf: bootstrap._cqr
    field_2486: unknown;
};
// 855 obf: bootstrap.dj._cla
Client.field_4218 = field_7062;
// 855 obf: bootstrap.dj.clientParameters
(Client.clientParameters as { field_3331: { value: unknown } } | typeof ClientParameters) = (field_7062.clientParameters as
    typeof field_7062.clientParameters | typeof ClientParameters) = ClientParameters;
// 855 obf: bootstrap.dj._cle
Client.field_2463 = field_7062.field_2463 = WorldSwitcher_;
// 855 obf: bootstrap.dj._om
Client.field_1584 = field_7062.field_1584 = ScriptRunner;
// 855 obf: bootstrap.dj._clj
Client.field_3464 = field_7062.field_3464 = ClientScriptHelpers;
// 855 obf: bootstrap.dj._clm
Client.field_3537 = field_7062.field_3537 = AccountCreationManager;
// 855 obf: bootstrap.dj._cie
Client.field_3329 = field_7062.field_3329 = LoginManager;
// 855 obf: bootstrap.dj._clr
Client.field_3934 = field_7062.field_3934 = AccountAppealLogin;
// 855 obf: bootstrap.dj._clt
(Client.field_1579 as
    | {
          method_1155: () => { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void };
          method_1256: () => { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void };
      }
    | typeof ConnectionManager) = (field_7062.field_1579 as
    { method_1: (arg0: unknown) => unknown; method_1155: () => unknown; method_1256: () => unknown } | typeof ConnectionManager) =
    ConnectionManager;
// 855 obf: bootstrap.dj._clw
Client.field_3325 = field_7062.field_3325 = ChatHistory;
// 855 obf: bootstrap.dj._bwg
Client.field_3931 = field_7062.field_3931 = QuickChatManager;
// 855 obf: bootstrap.dj._cmb
Client.field_3647 = field_7062.field_3647 = ClanManager;
// 855 obf: bootstrap.dj._cmd
Client.field_3648 = field_7062.field_3648 = PlayerGroupManager;
// 855 obf: bootstrap.dj._cmh
Client.field_3669 = field_7062.field_3669 = FriendChatManager;
// 855 obf: bootstrap.dj._cmj
Client.field_2749 = field_7062.field_2749 = RelationshipManager;
// 855 obf: bootstrap.dj._cmm
Client.field_3649 = field_7062.field_3649 = StockmarketManager;
// 855 obf: bootstrap.dj._cmp
Client.field_1581 = field_7062.field_1581 = DelayedStateChange;
// 855 obf: bootstrap.dj._cmt
Client.field_2489 = field_7062.field_2489 = TransmissionManager;
// 855 obf: bootstrap.dj._cmw
Client.field_1583 = field_7062.field_1583 = PlayerList;
{
    Client.field_1582 = field_7062.field_1582 = MiniMenu;
    Client.field_2318 = field_7062.field_2318 = NPCList;
    Client.field_2487 = field_7062.field_2487 = ProjectileList;
    Client.field_2490 = field_7062.field_2490 = SpotAnimationList;
    Client.field_2491 = field_7062.field_2491 = HintTrailList;
    Client.field_2488 = field_7062.field_2488 = HintArrowList;
    Client.field_1580 = field_7062.field_1580 = MinimapOverlay;
    Client.field_2774 = field_7062.field_2774 = MainLogicManager;
    Client.field_3616 = field_7062.field_3616 = ClientWatch;
    Client.field_1578 = field_7062.field_1578 = RS2ClientConsole;
    Client.field_3352 = field_7062.field_3352 = ClientDebugOverlay;
    Client.field_3936 = field_7062.field_3936 = ClientDebugTopBar;
    Client.field_1635 = field_7062.field_1635 = MapOverlayManager;
    Client.interfaceManager = (field_7062.interfaceManager as { method_1: (arg0: unknown) => unknown } | typeof InterfaceManager) =
        InterfaceManager;
    Client.field_4219 = field_7062.field_4219 = GameActivityOverlay as {
        method_1: (arg0: unknown) => void;
        mainDraw: () => void;
    };
}
// 855 obf: bootstrap.dj._cow
Client.field_3646 = field_7062.field_3646 = class_85;
// 855 obf: bootstrap.dj._bwq
Client.field_1322 = field_7062.field_1322 = GameStateManager;
// 855 obf: bootstrap.dj._cpb
Client.field_3328 = field_7062.field_3328 = ClientError;

// 855 obf: bootstrap.dj._cpf
Client.method_3854 = (arg0: unknown, arg1: unknown): void => {
    try {
        let var1 = '- ';
        var1 += '- ';
        let var2: CoordGrid | undefined = undefined;
        if (field_7070 !== undefined) {
            const var3 = field_7070.method_1150();
            if (var3 !== undefined) {
                var2 = new CoordGrid();
                var3.method_2413(var2, false);
            }
        }
        if (var2 !== undefined) {
            var1 += var2.level + ',' + var2.x + ',' + var2.field_1636 + ' ';
        } else {
            var1 += '0,0,0 ';
        }
        {
            var1 +=
                '1 ' +
                field_7074!.field_1904.getValue() +
                ' 1 ' +
                Client.field_129.getCanvasWidth() +
                ',' +
                Client.field_129.getCanvasHeight() +
                ' ';
            var1 += 'true ';
            var1 += field_7074!.field_1913.getValue() + ' ';
            var1 += (field_7074!.field_1919.getValue() === 1) + ' ';
            var1 += 'true ';
            var1 += field_7074!.field_1906.getValue() + ' ';
            var1 += 'true ';
            var1 += 0 + ' ';
        }
        var1 += field_7069 + ' ';
        var1 += -1;
        var1 += ' ';
        if (Client.clientParameters.field_3331.value !== undefined) {
            var1 += Client.clientParameters.field_3331.value;
        } else {
            var1 += ',';
        }
        ClientError.reportError(arg0 as { field_581: unknown; stack: { indexOf: (arg0: unknown) => number } }, arg1 + '|' + var1);
    } catch ($ex) {
        method_5423();
        GameShell.method_292();
    }
};

// 855 obf: bootstrap.dj.d
method_5423 = (): void => {
    const var1 = method_5424();
    const var2 = new WorldLobbyData({
        worldId: (ClientParameters.field_4108 as { id: number; name: string } & { value: number }).value,
        field_3992: var1,
        field_3993: (ClientParameters.field_4109 as { id: number; name: string } & { value: unknown }).value,
        field_3994: (ClientParameters.field_4110 as { id: number; name: string } & { value: unknown }).value
    });
    (
        WorldSwitcher_.method_1 as ((arg0: typeof Client, arg1: typeof var2, arg2: undefined, arg3: undefined) => void) &
            typeof WorldSwitcher_.method_1
    )(Client, var2, undefined, undefined);
    method_5426('html5', 'ct=' + field_7068);
};

// 855 obf: bootstrap.dj._cpn
Client.method_4022 = (arg0): void => {
    if ((window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal !== undefined) {
        (ClientParameters as typeof ClientParameters & { method_4026: (arg0: object | undefined) => void }).method_4026(
            (window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal
        );
    } else if ((window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated !== undefined) {
        (ClientParameters.method_3978 as ((arg0: Record<string, string> | undefined) => void) & typeof ClientParameters.method_3978)(
            (window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated
        );
    } else {
        throw new Error('834 ');
    }

    arg0.method_257(DiskCacheSizeOption.maxDiskCacheSize * 1024 * 1024);
    arg0.method_259('');
    arg0.method_261((ClientParameters.field_4125 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_263(ClientParameters.field_3326.value);
    arg0.method_267(
        (ClientParameters.field_4124 as { id: number; name: string } & { value: { indexOf: (arg0: string) => number } }).value.indexOf(
            'https://'
        ) !== -1
    );
    arg0.method_271((ClientParameters.field_4117 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_265(ClientParameters.field_2739.value);
    let var1 = 'client';
    const var2 = (ClientParameters.field_4123 as { id: number; name: string } & { value: unknown }).value;
    if (var2 === undefined) {
        throw new Error('835 ');
    }
    if (var2 !== '') {
        var1 += '-' + var2;
    }
    arg0.method_269(var1);
};

// 855 obf: bootstrap.dj.s
method_5424 = (): unknown => {
    let var1 = (ClientParameters.field_4124 as { id: number; name: string } & { value: unknown }).value;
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

// 855 obf: bootstrap.dj._bg
Client.method_1 = (arg0: number, arg1: number, arg2: unknown, arg3: unknown): boolean => {
    field_7065 = arg0;
    field_7066 = arg1;
    if (ClientParameters.field_3326.value === ModeWhere.field_1115) {
        field_7064 = (field_7065 << 8) + field_7066;
    }
    const var1 = method_5424();
    const var2 = new WorldLobbyData({
        worldId: (ClientParameters.field_4108 as { id: number; name: string } & { value: number }).value,
        field_3992: var1,
        field_3993: (ClientParameters.field_4109 as { id: number; name: string } & { value: unknown }).value,
        field_3994: (ClientParameters.field_4110 as { id: number; name: string } & { value: unknown }).value
    });
    const var3 = new WorldLobbyData({
        worldId: (ClientParameters.field_4112 as { id: number; name: string } & { value: number }).value,
        field_3992: (ClientParameters.field_4113 as { id: number; name: string } & { value: unknown }).value,
        field_3993: (ClientParameters.field_4114 as { id: number; name: string } & { value: unknown }).value,
        field_3994: (ClientParameters.field_4115 as { id: number; name: string } & { value: unknown }).value
    });
    const var4 = new WorldLobbyData({
        worldId: (ClientParameters.field_4126 as { id: number; name: string } & { value: number }).value,
        field_3992: (ClientParameters.field_4127 as { id: number; name: string } & { value: unknown }).value,
        field_3993: (ClientParameters.field_4128 as { id: number; name: string } & { value: unknown }).value,
        field_3994: (ClientParameters.field_4129 as { id: number; name: string } & { value: unknown }).value
    });
    const var5 = new WorldLobbyData({
        worldId: (ClientParameters.field_4130 as { id: number; name: string } & { value: number }).value,
        field_3992: (ClientParameters.field_4131 as { id: number; name: string } & { value: unknown }).value,
        field_3993: (ClientParameters.field_4132 as { id: number; name: string } & { value: unknown }).value,
        field_3994: (ClientParameters.field_4133 as { id: number; name: string } & { value: unknown }).value
    });
    (
        WorldSwitcher_.method_1 as ((arg0: typeof Client, arg1: typeof var2, arg2: typeof var3, arg3: typeof var4) => void) &
            typeof WorldSwitcher_.method_1
    )(Client, var2, var3, var4);
    (ClientError.method_1 as ((arg0: typeof Client, arg1: number, arg2: number, arg3: unknown) => void) & typeof ClientError.method_1)(
        Client,
        field_7065,
        field_7066,
        GameShell.method_307().method_268()
    );
    if (!method_5425()) {
        return false;
    }
    {
        field_7074 = ClientOptions();
    }
    field_7075 = new HostPlatformStats({});
    Js5Archive.method_128(field_7074.field_1867.getValue());
    const var6 =
        8 +
        (Packet.method_630 as ((arg0: unknown) => number) & typeof Packet.method_630)(
            (ClientParameters.field_3331 as { id: number; name: string } & { value: { length: number } }).value
        );
    if (isNaN(var6)) {
        throw new Error('836 ' + (ClientParameters.field_3331 as { id: number; name: string } & { value: string }).value);
    }
    const var7 = Packet(var6 + 2);
    var7.method_179(LoginProt.field_2776.field_1435);
    var7.method_179(var6);
    var7.method_188(field_7065);
    var7.method_188(field_7066);
    var7.method_643((ClientParameters.field_3331 as { id: number; name: string } & { value: string }).value);
    var7.method_179((ClientParameters.field_1633.value as { id: number }).id);
    let var8 = (ClientParameters.field_2739.value as { domain$0: unknown }).domain$0;
    const var9 = (ClientParameters.field_4123 as { id: number; name: string } & { value: unknown }).value;
    if (var9 !== '') {
        var8 += '-' + var9;
    }
    const var10 = true ? var5.method_2289() : {};
    Js5ResourceProvider.method_1(
        var8,
        var4.method_3875(),
        var10,
        ClientParameters.field_2739.value,
        var7.getData(),
        Js5ResourceGroups.field_601.length,
        Js5Archive,
        ClientParameters.field_1633.value
    );
    Client.field_3615 = (
        Js5Preloader as ((arg0: typeof Js5ResourceProvider, arg1: typeof Js5Archive) => Js5Preloader) & typeof Js5Preloader
    )(Js5ResourceProvider, Js5Archive);
    field_7072 = (PlayerVarDomain as ((arg0: unknown) => PlayerVarDomain) & typeof PlayerVarDomain)({
        field_1634: ConfigProvider
    });
    (QuickChatManager.method_1 as ((arg0: typeof ConfigProvider) => void) & typeof QuickChatManager.method_1)(ConfigProvider);
    const var11 = (
        globalThis as typeof globalThis & {
            // 855 obf: bootstrap._kkx
            field_36: boolean;
            // 855 obf: bootstrap._kky
            field_37: boolean;
        }
    ).field_37;
    (
        ConfigProvider.method_1 as ((
            arg0: typeof Js5ResourceProvider,
            arg1: unknown,
            arg2: unknown,
            arg3: boolean,
            arg4: typeof field_7072,
            arg5: undefined,
            arg6: boolean,
            arg7: typeof QuickChatManager,
            arg8: boolean
        ) => void) &
            typeof ConfigProvider.method_1
    )(
        Js5ResourceProvider,
        ClientParameters.field_1633.value,
        ClientParameters.field_2739.value,
        false,
        field_7072,
        undefined,
        var11,
        QuickChatManager,
        var11
    );
    {
        (AssetBuilder.method_1 as ((arg0: typeof Js5ResourceProvider, arg1: typeof ConfigProvider) => void) & typeof AssetBuilder.method_1)(
            Js5ResourceProvider,
            ConfigProvider
        );
        Client.field_3949 = new AssetBuilder2(Js5ResourceProvider, ConfigProvider, 2, 0, 20, 100);
    }
    {
        field_7076 = document.getElementById(arg3 as string);
        const displayOptions = new URLSearchParams(location.search);
        const ssaa = displayOptions.get('ssaa');
        {
            Client.field_129 = RT7Core;
            (RT7Core.method_1 as ((arg0: unknown) => void) & typeof RT7Core.method_1)({
                canvasContainerElementID: arg2,
                canvasElementID: arg3,
                field_1097: false,
                antialias: false,
                supersampling: ssaa === '2' ? true : ssaa === '1' || ssaa === '0' ? false : undefined,
                js5ResourceProvider: Js5ResourceProvider,
                field_872: Js5Archive.field_421,
                field_873: Js5Archive.field_422,
                field_1093: Js5Archive.field_394,
                field_874: Js5Archive.JS5_SPRITES,
                field_1094: Js5Archive.field_390,
                field_3671: Js5Archive.field_389,
                field_388: Js5Archive.field_409,
                field_859: Js5Archive.field_412,
                field_991: Js5Archive.field_410,
                field_992: 0,
                field_993: 1,
                field_750: true,
                field_751: ShaderPreloadList,
                field_752: field_7074.method_1646(),
                field_1096: Client.method_4023
            });
            if (displayOptions.get('webgpu') !== '0') {
                upscaler = new SharpUpscaler(field_7076 as HTMLCanvasElement);
            }
        }
        const var12 = (
            globalThis as typeof globalThis & {
                // 855 obf: bootstrap._kkx
                field_36: boolean;
                // 855 obf: bootstrap._kky
                field_37: boolean;
            }
        ).field_36;
        FontProvider.method_1(Js5ResourceProvider, !var12);
        FontRenderer.method_1(Client.field_129.field_1107 as class_84);
        SceneManager.method_1(Js5ResourceProvider, RT7Core, ConfigProvider, AssetBuilder, Client.field_3949, field_7064, field_7074);
        JavascriptFunction.method_443(JavascriptFunction.field_775, [
            Client.field_129.getCanvasWidth(),
            Client.field_129.getCanvasHeight(),
            LockedClientOption.method_1621(),
            LockedClientOption.getMaxScreenSizeValue()
        ]);
    }
    InventoryManager.method_1(ConfigProvider);
    (AccountCreationManager.method_1 as ((arg0: typeof Client) => void) & typeof AccountCreationManager.method_1)(Client);
    (LoginManager.method_1 as ((arg0: typeof Client) => void) & typeof LoginManager.method_1)(Client);
    ClientScriptHelpers.method_1(Client);
    ConnectionManager.method_1(Client);
    AccountAppealLogin.method_1();
    ChatHistory.method_1(Client);
    ClanManager.method_1(Client);
    (FriendChatManager.method_1 as ((arg0: typeof Client) => void) & typeof FriendChatManager.method_1)(Client);
    (RelationshipManager.method_1 as ((arg0: typeof Client) => void) & typeof RelationshipManager.method_1)(Client);
    StockmarketManager.method_1(Client);
    (DelayedStateChange.method_1 as ((arg0: typeof Client) => void) & typeof DelayedStateChange.method_1)(Client);
    (PlayerList.method_1 as ((arg0: typeof Client) => void) & typeof PlayerList.method_1)(Client);
    {
        (ClientWatch.method_1 as ((arg0: typeof Client) => void) & typeof ClientWatch.method_1)(Client);
        (MiniMenu.method_1 as ((arg0: typeof Client) => void) & typeof MiniMenu.method_1)(Client);
        (NPCList.method_1 as ((arg0: typeof Client) => void) & typeof NPCList.method_1)(Client);
        (HintTrailList.method_1 as ((arg0: typeof Client) => void) & typeof HintTrailList.method_1)(Client);
        (HintArrowList.method_1 as ((arg0: typeof Client) => void) & typeof HintArrowList.method_1)(Client);
        (ProjectileList.method_1 as ((arg0: typeof Client) => void) & typeof ProjectileList.method_1)(Client);
        (SpotAnimationList.method_1 as ((arg0: typeof Client) => void) & typeof SpotAnimationList.method_1)(Client);
        (MinimapOverlay.method_1 as ((arg0: typeof Client) => void) & typeof MinimapOverlay.method_1)(Client);
        (MainLogicManager.method_1 as ((arg0: typeof Client) => void) & typeof MainLogicManager.method_1)(Client);
        (EntityOverlay.method_1 as ((arg0: typeof Client) => void) & typeof EntityOverlay.method_1)(Client);
        (MapOverlayManager.method_1 as ((arg0: typeof Client) => void) & typeof MapOverlayManager.method_1)(Client);
        (RS2ClientConsole.method_1 as ((arg0: typeof Client) => void) & typeof RS2ClientConsole.method_1)(Client);
        (ClientDebugOverlay.method_1 as ((arg0: typeof Client) => void) & typeof ClientDebugOverlay.method_1)(Client);
        ClientDebugTopBar.method_1(Client);
        (InterfaceManager.method_1 as ((arg0: typeof Client) => void) & typeof InterfaceManager.method_1)(Client);
        (ClientDraw2D.method_1 as ((arg0: typeof Client) => void) & typeof ClientDraw2D.method_1)(Client);
        (PlayerGroupManager.method_1 as ((arg0: typeof Client) => void) & typeof PlayerGroupManager.method_1)(Client);
        Client.field_2485 = field_7062.field_2485 = ObjStackList(Client);
        Client.field_2486 = field_7062.field_2486 = (
            LocationRequestPendingList as ((arg0: typeof Client) => ReturnType<typeof LocationRequestPendingList>) &
                typeof LocationRequestPendingList
        )(Client);
        (GameActivityOverlay.method_1 as ((arg0: typeof Client) => void) & typeof GameActivityOverlay.method_1)(Client);
    }
    class_85.method_1(Js5ResourceProvider, Js5Archive.field_395, 'huffman');
    (GameStateManager.method_1 as ((arg0: typeof Client) => void) & typeof GameStateManager.method_1)(Client);
    (field_7075.method_1 as ((arg0: typeof Client) => void) & typeof field_7075.method_1)(Client);
    (ScriptRunner.method_1 as ((arg0: typeof Client) => void) & typeof ScriptRunner.method_1)(Client);
    {
        SoundSystem.method_1(100, 3145728, field_7074, Client.method_4024, Client.method_4025);
        Js5Archive.method_126((): void => {
            SoundSystem.method_1677((Js5Archive.field_419.method_129() ?? 0) > 0);
        });
    }
    field_7067 = new UID(LocalStoragePath.method_250('player'));
    field_7067.method_2913();
    return true;
};

// 855 obf: bootstrap.dj._cqs
Object.defineProperty(Client, 'method_4024', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_1579 === undefined) {
            return;
        }
        const var1 = Client.field_1579.method_1155();
        if (var1 !== undefined) {
            const var2 = var1.method_1157(ClientProt.field_1495);
            (var2.packet as { method_188: (arg0: {} | null) => void }).method_188(arg0);
            var1.method_1156(var2);
        }
    }
});

// 855 obf: bootstrap.dj._cqu
Object.defineProperty(Client, 'method_4025', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_1579 === undefined) {
            return;
        }
        const var1 = Client.field_1579.method_1256();
        if (var1 !== undefined) {
            const var2 = var1.method_1157(ClientProt.field_1494);
            (var2.packet as { method_188: (arg0: {} | null) => void }).method_188(arg0);
            var1.method_1156(var2);
        }
    }
});
// 855 obf: bootstrap.dj.o
const field_7077 = 2048;
// 855 obf: bootstrap.dj.a
const field_7078 = 221;
// 855 obf: bootstrap.dj.x
const field_7079 = 251;

// 855 obf: bootstrap.dj.y
method_5425 = (): boolean => {
    let var1 = false;
    let var2 = '';
    {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebGLSupported: () => unknown }).isWebGLSupported()) {
            method_5426('webgl');
            return false;
        }
        const var3 = (GameShell.method_306() as { webGL: unknown }).webGL;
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
        method_5426('hardware', var2);
        return false;
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.field_4163.id + ',';
    }
    {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isRequestAnimationFrameSupported: () => unknown }).isRequestAnimationFrameSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_4162.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_4165.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_4164.id + ',';
        }
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_4166.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobSupported: () => unknown }).isBlobSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobBuilderSupported: () => unknown }).isBlobBuilderSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_4168.id + ',';
        }
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isLocalStorageSupported: () => unknown }).isLocalStorageSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.field_4169.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isSessionStorageSupported: () => unknown }).isSessionStorageSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.field_4170.id + ',';
    }
    if (var1) {
        var2 += '&ct=' + field_7068;
        method_5426('html5', var2);
    }
    return !var1;
};

// 855 obf: bootstrap.dj._cqw
Client.method_3556 = (arg0: string, arg1?: string): void => {
    const var1 = WorldSwitcher_.method_2288();
    field_7063 = (var1 as typeof var1 & { method_2289: () => string }).method_2289() + '/error_game_' + arg0 + '.ws';
    if (arg1 !== undefined) {
        field_7063 += '?' + arg1;
    }
};
// 855 obf: bootstrap.dj.t
method_5426 = Client.method_3556;

// 855 obf: bootstrap.dj._cqy
Client.method_4023 = (): void => {
    upscaler?.destroy();
    upscaler = undefined;
    Client.method_3556('webgl_context');
    GameShell.method_292();
};

// 855 obf: bootstrap.dj._rw
Client.method_124 = (): void => {
    {
        RT7Core.method_1082();
    }
    GameStateManager.method_124();
};

// 855 obf: bootstrap.dj._iu
Client.mainDraw = (): void => {
    {
        RT7Core.method_1082();
        GameActivityOverlay.mainDraw();
        upscaler?.present();
        if (firstLoginFrame && Client.getMainState() === ClientState.LOGINSCREEN && !GraphicsAutoSetup.isAutoSetupRunning() && !ShaderManager.isPreloadingShaders() && !ShaderManager.isShaderDeferred()) {
            firstLoginFrame = false;
            Client.method_3300()?.dispatchEvent(new CustomEvent('clientready', { bubbles: true }));
        }
    }
};

// 855 obf: bootstrap.dj._cra
Client.method_4004 = (): void => {
    {
        upscaler?.destroy();
        upscaler = undefined;
        SoundManager.closeAudio();
        ClientDebugTopBar.method_4004();
        RT7Core.resetPool();
    }
    Js5ResourceProvider.resetPool();
    let var1 = field_7063;
    if (var1 === undefined) {
        if (GameShell.method_293()) {
            const var2 = GameShell.method_307();
            if (var2 !== undefined) {
                var1 = (var2 as typeof var2 & { method_270: () => string | undefined }).method_270();
            }
            if (var1 === undefined) {
                var1 = WebPage.method_2289();
            }
        }
    }
    if (var1 !== undefined) {
        window.onbeforeunload = null;
        window.location = var1 as string & Location;
    }
};
