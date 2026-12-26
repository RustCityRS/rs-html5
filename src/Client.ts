import type { class_68 } from './jagex7/unidentified/class_68';
import type { class_1 } from './jagex7/unidentified/class_1';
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
import { WorldSwitcher } from './jagex7/client/login/WorldSwitcher';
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
import { class_20 } from './jagex7/unidentified/class_20';
import { class_8 } from './jagex7/unidentified/class_8';

// 854 obf: bootstrap.wh.e
let field_7072: {
    // 854 obf: bootstrap.clientParameters
    clientParameters: {
        field_2588: { value: unknown };
        field_2589: { value: unknown };
        field_2590: { value: unknown };
        method_4022: (arg0: unknown) => unknown;
        method_2154: (arg0: unknown) => unknown;
        field_2624: { value: unknown };
        field_2584: { value: unknown };
        field_2623: { value: unknown };
        field_2600: { value: unknown };
        field_2586: { value: unknown };
        field_2622: { value: unknown };
        field_2593: { value: unknown };
        field_2594: { value: unknown };
        field_2595: { value: unknown };
        field_2596: { value: unknown };
        field_2625: { value: unknown };
        field_2626: { value: unknown };
        field_2627: { value: unknown };
        field_2628: { value: unknown };
        field_2629: { value: unknown };
        field_2630: { value: unknown };
        field_2631: { value: unknown };
        field_2632: { value: unknown };
        field_2618: { value: unknown };
        field_2597: { value: unknown };
    };
    // 854 obf: bootstrap._clx
    field_3697: typeof WorldSwitcher;
    // 854 obf: bootstrap._om
    field_3123: typeof ScriptRunner;
    // 854 obf: bootstrap._cma
    field_3823: typeof ClientScriptHelpers;
    // 854 obf: bootstrap._cmd
    field_3417: typeof AccountCreationManager;
    // 854 obf: bootstrap._civ
    field_3393: typeof LoginManager;
    // 854 obf: bootstrap._cml
    field_3824: { method_1: () => unknown };
    // 854 obf: bootstrap._cmn
    field_3052: { method_1: (arg0: unknown) => unknown; getWorldConnection: () => unknown; getConnection: () => unknown };
    // 854 obf: bootstrap._cmr
    field_2900: typeof ChatHistory;
    // 854 obf: bootstrap._bwo
    field_3840: typeof QuickChatManager;
    // 854 obf: bootstrap._cmw
    field_2902: typeof ClanManager;
    // 854 obf: bootstrap._cna
    field_2903: typeof PlayerGroupManager;
    // 854 obf: bootstrap._cnd
    field_3341: typeof FriendChatManager;
    // 854 obf: bootstrap._cnh
    field_2899: typeof RelationshipManager;
    // 854 obf: bootstrap._cnj
    field_3844: typeof StockmarketManager;
    // 854 obf: bootstrap._cnm
    field_3216: typeof DelayedStateChange;
    // 854 obf: bootstrap._cno
    field_3351: unknown;
    // 854 obf: bootstrap._cns
    field_2342: typeof PlayerList;
    // 854 obf: bootstrap._cnw
    field_2344: typeof MiniMenu;
    // 854 obf: bootstrap._oi
    field_2341: typeof NPCList;
    // 854 obf: bootstrap._coa
    field_2813: typeof ProjectileList;
    // 854 obf: bootstrap._cod
    field_2826: typeof SpotAnimationList;
    // 854 obf: bootstrap._cof
    field_3430: typeof HintTrailList;
    // 854 obf: bootstrap._coi
    field_3215: typeof HintArrowList;
    // 854 obf: bootstrap._com
    field_3561: typeof MinimapOverlay;
    // 854 obf: bootstrap._coq
    field_2582: typeof MainLogicManager;
    // 854 obf: bootstrap._cou
    field_2904: typeof ClientWatch;
    // 854 obf: bootstrap._cow
    field_2901: typeof RS2ClientConsole;
    // 854 obf: bootstrap._coz
    field_3394: typeof ClientDebugOverlay;
    // 854 obf: bootstrap._cpd
    field_3395: { method_1: (arg0: unknown) => unknown; method_2167: () => unknown };
    // 854 obf: bootstrap._cpf
    field_3210: typeof MapOverlayManager;
    // 854 obf: bootstrap._cpi
    interfaceManager: { method_1: (arg0: unknown) => unknown };
    // 854 obf: bootstrap._cpk
    field_4224: { method_1: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 854 obf: bootstrap._cpp
    field_2898: typeof class_8;
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
    // 854 obf: bootstrap._cpu
    field_4078: typeof ClientError;
    // 854 obf: bootstrap._cri
    field_2811: unknown;
    // 854 obf: bootstrap._crk
    field_2812: unknown;
};
// 854 obf: bootstrap.wh.h
let method_5415: () => void;
// 854 obf: bootstrap.wh.t
let method_5416: () => unknown;
// 854 obf: bootstrap.wh.y
let method_5417: () => boolean;
// 854 obf: bootstrap.wh.j
let method_5418: (arg0: string, arg1?: string) => void;

// 854 obf: bootstrap.wh.v
let field_7073: string | undefined = undefined;
// 854 obf: bootstrap.wh.z
let field_7074 = 0x55e71d38;

// 854 obf: bootstrap.wh.s
let field_7075: number;

// 854 obf: bootstrap.wh.d
let field_7076: number;

// 854 obf: bootstrap.wh.i
let field_7077: UID;

// 854 obf: bootstrap.wh.u
let field_7078: number = class_20.field_4086;

// 854 obf: bootstrap.wh.b
let field_7079: number = ClientState.STARTUP;
// 854 mapped synthetic binding
let firstLoginFrame = true;
// 854 mapped synthetic binding
let upscaler: SharpUpscaler | undefined;

// 854 obf: bootstrap.wh.k
let field_7080:
    | {
          // 854 obf: bootstrap._ipv
          method_2315: () => { method_2112: (arg0: CoordGrid | undefined, arg1: boolean) => void };
      }
    | undefined = undefined;

// 854 obf: bootstrap.wh.n
let field_7081: PlayerEntity[] = [];

// 854 obf: bootstrap.wh.g
let field_7082: PlayerVarDomain | null = null;
// 854 obf: bootstrap.wh.o
// 854 obf: bootstrap.wh
export class Client {
    private constructor() {}

    // 854 obf: bootstrap.wh._ckf
    static method_2913(): number {
        return field_7074;
    }

    // 854 obf: bootstrap.wh._ckh
    static method_1202(): number {
        return field_7075;
    }

    // 854 obf: bootstrap.wh._cki
    static method_1203(): number {
        return field_7076;
    }

    // 854 obf: bootstrap.wh._ckk
    static method_3934(): UID {
        return field_7077;
    }

    // 854 obf: bootstrap.wh._ckl
    static method_4017(arg0: number): void {
        field_7078 = arg0;
    }

    // 854 obf: bootstrap.wh._ckm
    static method_3506(): number {
        return field_7078;
    }

    // 854 obf: bootstrap.wh._ckn
    static getMainState(): number {
        return field_7079;
    }

    // 854 obf: bootstrap.wh._ckp
    static method_2985(arg0?: number): undefined {
        if (arg0 === undefined) {
            throw new Error('1042 ');
        }
        if (arg0 === field_7079) {
            return;
        }
        for (const var1 in field_7072) {
            const var2 = (field_7072 as typeof field_7072 & Record<string, unknown>)[var1];
            if ((var2 as { changeMainState: unknown }).changeMainState !== undefined) {
                (var2 as { changeMainState: (arg0: number, arg1: number) => void }).changeMainState(field_7079, arg0);
            }
        }
        if (arg0 === ClientState.LOGINSCREEN) {
            field_7080 = undefined;
            field_7081 = [];
        }
        field_7079 = arg0;
    }

    // 854 obf: bootstrap.wh._ckq
    static method_2311(): { method_2315: () => { method_2112: unknown } } | undefined {
        return field_7080;
    }

    // 854 obf: bootstrap.wh._ckr
    static method_3937(arg0: {
        // 854 obf: bootstrap._ipv
        method_2315: () => { method_2112: (arg0: CoordGrid | undefined, arg1: boolean) => void };
    }): void {
        field_7080 = arg0;
    }

    // 854 obf: bootstrap.wh._ckt
    static method_3509(arg0: number, arg1: boolean): PlayerEntity {
        let var1: PlayerEntity = field_7081[arg0];
        if (arg1 && var1 === undefined) {
            {
                const var2 = new GraphNode();
                var1 = new (
                    PlayerEntity as (new (arg0: {
                        node: GraphNode;
                        parent: null;
                        world: null;
                        level: number;
                        field_2833: typeof Client;
                        slotID: number;
                    }) => PlayerEntity) &
                        typeof PlayerEntity
                )({
                    node: var2,
                    parent: null,
                    world: null,
                    level: 0,
                    field_2833: Client,
                    slotID: arg0
                });
                field_7081[arg0] = var1;
            }
        }
        return var1;
    }

    // 854 obf: bootstrap.wh._ckw
    static method_3970(arg0: number): void {
        delete field_7081[arg0];
    }

    // 854 obf: bootstrap.wh._qm
    static method_2019(): PlayerVarDomain | null {
        return field_7082;
    }

    // 854 obf: bootstrap.wh._ckx
    static field_3418: unknown;

    // 854 obf: bootstrap.wh._ckz
    static method_2336: () => unknown;

    // 854 obf: bootstrap.wh._clb
    static method_3938: (arg0: unknown) => void;

    // 854 obf: bootstrap.wh._cld
    static method_1704: () => {
        field_1410: { getValue: () => unknown };
        field_1419: { getValue: () => unknown };
        field_1425: { getValue: () => unknown };
        field_1412: { getValue: () => unknown };
        field_974: { getValue: () => unknown };
        method_1361: () => unknown;
    } | null;

    // 854 obf: bootstrap.wh._clf
    static method_3936: () => unknown;

    // 854 obf: bootstrap.wh._clg
    static method_3526: () => HTMLElement | null;

    // 854 obf: bootstrap.wh._bj
    static js5ResourceProvider: typeof Js5ResourceProvider;

    // 854 obf: bootstrap.wh._iv
    static field_1662: typeof ConfigProvider;

    // 854 obf: bootstrap.wh._cli
    static field_1679: typeof AssetBuilder;

    // 854 obf: bootstrap.wh._clk
    static field_2679: AssetBuilder2 | undefined;

    // 854 obf: bootstrap.wh._clm
    static field_2343: typeof FontProvider;

    // 854 obf: bootstrap.wh._clo
    static sceneManager: typeof SceneManager;

    // 854 obf: bootstrap.wh._clq
    static field_3822: typeof EntityOverlay;

    // 854 obf: bootstrap.wh._cls
    static field_3416: {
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

    // 854 obf: bootstrap.wh._clu
    static field_4223: {
        clientParameters: unknown;
        field_3697: unknown;
        field_3123: unknown;
        field_3823: unknown;
        field_3417: unknown;
        field_3393: unknown;
        field_3824: unknown;
        field_3052: unknown;
        field_2900: unknown;
        field_3840: unknown;
        field_2902: unknown;
        field_2903: unknown;
        field_3341: unknown;
        field_2899: unknown;
        field_3844: unknown;
        field_3216: unknown;
        field_3351: unknown;
        field_2342: unknown;
        field_2344: unknown;
        field_2341: unknown;
        field_2813: unknown;
        field_2826: unknown;
        field_3430: unknown;
        field_3215: unknown;
        field_3561: unknown;
        field_2582: unknown;
        field_2904: unknown;
        field_2901: unknown;
        field_3394: unknown;
        field_3395: unknown;
        field_3210: unknown;
        interfaceManager: unknown;
        field_4224: unknown;
        field_2898: unknown;
        field_2329: unknown;
        field_4078: unknown;
        field_2811: unknown;
        field_2812: unknown;
    };

    // 854 obf: bootstrap.wh.clientParameters
    static clientParameters: { field_2618: { value: unknown } };

    // 854 obf: bootstrap.wh._clx
    static field_3697: typeof WorldSwitcher;

    // 854 obf: bootstrap.wh._om
    static field_3123: typeof ScriptRunner;

    // 854 obf: bootstrap.wh._cma
    static field_3823: typeof ClientScriptHelpers;

    // 854 obf: bootstrap.wh._cmd
    static field_3417: typeof AccountCreationManager;

    // 854 obf: bootstrap.wh._civ
    static field_3393: typeof LoginManager;

    // 854 obf: bootstrap.wh._cml
    static field_3824: { method_1: () => void };

    // 854 obf: bootstrap.wh._cmn
    static field_3052: {
        getWorldConnection: () => { method_2435: (arg0: unknown) => { packet: unknown }; method_2436: (arg0: { packet: unknown }) => void };
        getConnection: () => { method_2435: (arg0: unknown) => { packet: unknown }; method_2436: (arg0: { packet: unknown }) => void };
    };

    // 854 obf: bootstrap.wh._cmr
    static field_2900: typeof ChatHistory;

    // 854 obf: bootstrap.wh._bwo
    static field_3840: typeof QuickChatManager;

    // 854 obf: bootstrap.wh._cmw
    static field_2902: typeof ClanManager;

    // 854 obf: bootstrap.wh._cna
    static field_2903: typeof PlayerGroupManager;

    // 854 obf: bootstrap.wh._cnd
    static field_3341: typeof FriendChatManager;

    // 854 obf: bootstrap.wh._cnh
    static field_2899: typeof RelationshipManager;

    // 854 obf: bootstrap.wh._cnj
    static field_3844: typeof StockmarketManager;

    // 854 obf: bootstrap.wh._cnm
    static field_3216: typeof DelayedStateChange;

    // 854 obf: bootstrap.wh._cno
    static field_3351: typeof TransmissionManager;

    // 854 obf: bootstrap.wh._cns
    static field_2342: typeof PlayerList;

    // 854 obf: bootstrap.wh._cnw
    static field_2344: typeof MiniMenu;

    // 854 obf: bootstrap.wh._oi
    static field_2341: typeof NPCList;

    // 854 obf: bootstrap.wh._coa
    static field_2813: typeof ProjectileList;

    // 854 obf: bootstrap.wh._cod
    static field_2826: typeof SpotAnimationList;

    // 854 obf: bootstrap.wh._cof
    static field_3430: typeof HintTrailList;

    // 854 obf: bootstrap.wh._coi
    static field_3215: typeof HintArrowList;

    // 854 obf: bootstrap.wh._com
    static field_3561: typeof MinimapOverlay;

    // 854 obf: bootstrap.wh._coq
    static field_2582: typeof MainLogicManager;

    // 854 obf: bootstrap.wh._cou
    static field_2904: typeof ClientWatch;

    // 854 obf: bootstrap.wh._cow
    static field_2901: typeof RS2ClientConsole;

    // 854 obf: bootstrap.wh._coz
    static field_3394: typeof ClientDebugOverlay;

    // 854 obf: bootstrap.wh._cpd
    static field_3395: typeof ClientDebugTopBar;

    // 854 obf: bootstrap.wh._cpf
    static field_3210: typeof MapOverlayManager;

    // 854 obf: bootstrap.wh._cpi
    static interfaceManager: typeof InterfaceManager;

    // 854 obf: bootstrap.wh._cpk
    static field_4224: { method_1: (arg0: unknown) => void; mainDraw: () => void };

    // 854 obf: bootstrap.wh._cpp
    static field_2898: typeof class_8;

    // 854 obf: bootstrap.wh._bwz
    static field_2329: typeof GameStateManager;

    // 854 obf: bootstrap.wh._cpu
    static field_4078: typeof ClientError;

    // 854 obf: bootstrap.wh._cpy
    static method_3713: (arg0: unknown, arg1: unknown) => void;

    // 854 obf: bootstrap.wh._bi
    static field_261: { getCanvasWidth: () => number; getCanvasHeight: () => number; field_1369: unknown };

    // 854 obf: bootstrap.wh._cqg
    static method_4018: (arg0: class_1) => void;

    // 854 obf: bootstrap.wh._bg
    static method_1: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => boolean;

    // 854 obf: bootstrap.wh._cqi
    static field_3211: Js5Preloader;

    // 854 obf: bootstrap.wh._crq
    static method_4019: () => void;

    // 854 obf: bootstrap.wh._cri
    static field_2811: unknown;

    // 854 obf: bootstrap.wh._crk
    static field_2812: unknown;

    // 854 obf: bootstrap.wh._crl
    static method_4020: (arg0?: unknown) => undefined;

    // 854 obf: bootstrap.wh._crm
    static method_4021: (arg0?: unknown) => undefined;

    // 854 obf: bootstrap.wh._cro
    static method_2982: (arg0: string, arg1?: string) => void;

    // 854 obf: bootstrap.wh._rz
    static method_291: () => void;

    // 854 obf: bootstrap.wh._jg
    static mainDraw: () => void;

    // 854 obf: bootstrap.wh._crs
    static method_2167: () => void;
}
// 854 obf: bootstrap.wh._ckx
Client.field_3418 = undefined;

// 854 obf: bootstrap.wh._ckz
Client.method_2336 = () => {
    return Client.field_3418;
};

// 854 obf: bootstrap.wh._clb
Client.method_3938 = (arg0: unknown): void => {
    Client.field_3418 = arg0;
};
// 854 obf: bootstrap.wh.r
let field_7084: ClientOptions | null = null;

// 854 obf: bootstrap.wh._cld
Client.method_1704 = () => field_7084;
// 854 obf: bootstrap.wh.c
let field_7085: HostPlatformStats | null = null;

// 854 obf: bootstrap.wh._clf
Client.method_3936 = () => field_7085;
// 854 obf: bootstrap.wh.m
let field_7086: HTMLElement | null = null;

// 854 obf: bootstrap.wh._clg
Client.method_3526 = () => field_7086;
// 854 obf: bootstrap.wh._bj
Client.js5ResourceProvider = Js5ResourceProvider;
// 854 obf: bootstrap.wh._iv
Client.field_1662 = ConfigProvider;
{
    Client.field_1679 = AssetBuilder;
    Client.field_2679 = undefined;
    Client.field_2343 = FontProvider;
    Client.sceneManager = SceneManager;
    Client.field_3822 = EntityOverlay;
}
// 854 obf: bootstrap.wh._cls
Client.field_3416 = InventoryManager;
// 854 obf: bootstrap.wh.e
field_7072 = {} as {
    // 854 obf: bootstrap.clientParameters
    clientParameters: {
        field_2588: { value: unknown };
        field_2589: { value: unknown };
        field_2590: { value: unknown };
        method_4022: (arg0: unknown) => unknown;
        method_2154: (arg0: unknown) => unknown;
        field_2624: { value: unknown };
        field_2584: { value: unknown };
        field_2623: { value: unknown };
        field_2600: { value: unknown };
        field_2586: { value: unknown };
        field_2622: { value: unknown };
        field_2593: { value: unknown };
        field_2594: { value: unknown };
        field_2595: { value: unknown };
        field_2596: { value: unknown };
        field_2625: { value: unknown };
        field_2626: { value: unknown };
        field_2627: { value: unknown };
        field_2628: { value: unknown };
        field_2629: { value: unknown };
        field_2630: { value: unknown };
        field_2631: { value: unknown };
        field_2632: { value: unknown };
        field_2618: { value: unknown };
        field_2597: { value: unknown };
    };
    // 854 obf: bootstrap._clx
    field_3697: typeof WorldSwitcher;
    // 854 obf: bootstrap._om
    field_3123: typeof ScriptRunner;
    // 854 obf: bootstrap._cma
    field_3823: typeof ClientScriptHelpers;
    // 854 obf: bootstrap._cmd
    field_3417: typeof AccountCreationManager;
    // 854 obf: bootstrap._civ
    field_3393: typeof LoginManager;
    // 854 obf: bootstrap._cml
    field_3824: { method_1: () => unknown };
    // 854 obf: bootstrap._cmn
    field_3052: { method_1: (arg0: unknown) => unknown; getWorldConnection: () => unknown; getConnection: () => unknown };
    // 854 obf: bootstrap._cmr
    field_2900: typeof ChatHistory;
    // 854 obf: bootstrap._bwo
    field_3840: typeof QuickChatManager;
    // 854 obf: bootstrap._cmw
    field_2902: typeof ClanManager;
    // 854 obf: bootstrap._cna
    field_2903: typeof PlayerGroupManager;
    // 854 obf: bootstrap._cnd
    field_3341: typeof FriendChatManager;
    // 854 obf: bootstrap._cnh
    field_2899: typeof RelationshipManager;
    // 854 obf: bootstrap._cnj
    field_3844: typeof StockmarketManager;
    // 854 obf: bootstrap._cnm
    field_3216: typeof DelayedStateChange;
    // 854 obf: bootstrap._cno
    field_3351: unknown;
    // 854 obf: bootstrap._cns
    field_2342: typeof PlayerList;
    // 854 obf: bootstrap._cnw
    field_2344: typeof MiniMenu;
    // 854 obf: bootstrap._oi
    field_2341: typeof NPCList;
    // 854 obf: bootstrap._coa
    field_2813: typeof ProjectileList;
    // 854 obf: bootstrap._cod
    field_2826: typeof SpotAnimationList;
    // 854 obf: bootstrap._cof
    field_3430: typeof HintTrailList;
    // 854 obf: bootstrap._coi
    field_3215: typeof HintArrowList;
    // 854 obf: bootstrap._com
    field_3561: typeof MinimapOverlay;
    // 854 obf: bootstrap._coq
    field_2582: typeof MainLogicManager;
    // 854 obf: bootstrap._cou
    field_2904: typeof ClientWatch;
    // 854 obf: bootstrap._cow
    field_2901: typeof RS2ClientConsole;
    // 854 obf: bootstrap._coz
    field_3394: typeof ClientDebugOverlay;
    // 854 obf: bootstrap._cpd
    field_3395: { method_1: (arg0: unknown) => unknown; method_2167: () => unknown };
    // 854 obf: bootstrap._cpf
    field_3210: typeof MapOverlayManager;
    // 854 obf: bootstrap._cpi
    interfaceManager: { method_1: (arg0: unknown) => unknown };
    // 854 obf: bootstrap._cpk
    field_4224: { method_1: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 854 obf: bootstrap._cpp
    field_2898: typeof class_8;
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
    // 854 obf: bootstrap._cpu
    field_4078: typeof ClientError;
    // 854 obf: bootstrap._cri
    field_2811: unknown;
    // 854 obf: bootstrap._crk
    field_2812: unknown;
};
// 854 obf: bootstrap.wh._clu
Client.field_4223 = field_7072;
// 854 obf: bootstrap.wh.clientParameters
(Client.clientParameters as { field_2618: { value: unknown } } | typeof ClientParameters) = (field_7072.clientParameters as
    typeof field_7072.clientParameters | typeof ClientParameters) = ClientParameters;
// 854 obf: bootstrap.wh._clx
Client.field_3697 = field_7072.field_3697 = WorldSwitcher;
// 854 obf: bootstrap.wh._om
Client.field_3123 = field_7072.field_3123 = ScriptRunner;
// 854 obf: bootstrap.wh._cma
Client.field_3823 = field_7072.field_3823 = ClientScriptHelpers;
// 854 obf: bootstrap.wh._cmd
Client.field_3417 = field_7072.field_3417 = AccountCreationManager;
// 854 obf: bootstrap.wh._civ
Client.field_3393 = field_7072.field_3393 = LoginManager;
// 854 obf: bootstrap.wh._cml
Client.field_3824 = field_7072.field_3824 = AccountAppealLogin;
// 854 obf: bootstrap.wh._cmn
(Client.field_3052 as
    | {
          getWorldConnection: () => {
              method_2435: (arg0: unknown) => { packet: unknown };
              method_2436: (arg0: { packet: unknown }) => void;
          };
          getConnection: () => { method_2435: (arg0: unknown) => { packet: unknown }; method_2436: (arg0: { packet: unknown }) => void };
      }
    | typeof ConnectionManager) = (field_7072.field_3052 as
    { method_1: (arg0: unknown) => unknown; getWorldConnection: () => unknown; getConnection: () => unknown } | typeof ConnectionManager) =
    ConnectionManager;
// 854 obf: bootstrap.wh._cmr
Client.field_2900 = field_7072.field_2900 = ChatHistory;
// 854 obf: bootstrap.wh._bwo
Client.field_3840 = field_7072.field_3840 = QuickChatManager;
// 854 obf: bootstrap.wh._cmw
Client.field_2902 = field_7072.field_2902 = ClanManager;
// 854 obf: bootstrap.wh._cna
Client.field_2903 = field_7072.field_2903 = PlayerGroupManager;
// 854 obf: bootstrap.wh._cnd
Client.field_3341 = field_7072.field_3341 = FriendChatManager;
// 854 obf: bootstrap.wh._cnh
Client.field_2899 = field_7072.field_2899 = RelationshipManager;
// 854 obf: bootstrap.wh._cnj
Client.field_3844 = field_7072.field_3844 = StockmarketManager;
// 854 obf: bootstrap.wh._cnm
Client.field_3216 = field_7072.field_3216 = DelayedStateChange;
// 854 obf: bootstrap.wh._cno
Client.field_3351 = field_7072.field_3351 = TransmissionManager;
// 854 obf: bootstrap.wh._cns
Client.field_2342 = field_7072.field_2342 = PlayerList;
{
    Client.field_2344 = field_7072.field_2344 = MiniMenu;
    Client.field_2341 = field_7072.field_2341 = NPCList;
    Client.field_2813 = field_7072.field_2813 = ProjectileList;
    Client.field_2826 = field_7072.field_2826 = SpotAnimationList;
    Client.field_3430 = field_7072.field_3430 = HintTrailList;
    Client.field_3215 = field_7072.field_3215 = HintArrowList;
    Client.field_3561 = field_7072.field_3561 = MinimapOverlay;
    Client.field_2582 = field_7072.field_2582 = MainLogicManager;
    Client.field_2904 = field_7072.field_2904 = ClientWatch;
    Client.field_2901 = field_7072.field_2901 = RS2ClientConsole;
    Client.field_3394 = field_7072.field_3394 = ClientDebugOverlay;
    Client.field_3395 = field_7072.field_3395 = ClientDebugTopBar;
    Client.field_3210 = field_7072.field_3210 = MapOverlayManager;
    Client.interfaceManager = (field_7072.interfaceManager as { method_1: (arg0: unknown) => unknown } | typeof InterfaceManager) =
        InterfaceManager;
    Client.field_4224 = field_7072.field_4224 = GameActivityOverlay as {
        method_1: (arg0: unknown) => void;
        mainDraw: () => void;
    };
}
// 854 obf: bootstrap.wh._cpp
Client.field_2898 = field_7072.field_2898 = class_8;
// 854 obf: bootstrap.wh._bwz
Client.field_2329 = field_7072.field_2329 = GameStateManager;
// 854 obf: bootstrap.wh._cpu
Client.field_4078 = field_7072.field_4078 = ClientError;

// 854 obf: bootstrap.wh._cpy
Client.method_3713 = (arg0: unknown, arg1: unknown): void => {
    try {
        let var1 = '- ';
        var1 += '- ';
        let var2: CoordGrid | undefined = undefined;
        if (field_7080 !== undefined) {
            const var3 = field_7080.method_2315();
            if (var3 !== undefined) {
                var2 = new CoordGrid();
                var3.method_2112(var2, false);
            }
        }
        if (var2 !== undefined) {
            var1 += var2.level + ',' + var2.x + ',' + var2.field_948 + ' ';
        } else {
            var1 += '0,0,0 ';
        }
        {
            var1 +=
                '1 ' +
                field_7084!.field_1410.getValue() +
                ' 1 ' +
                Client.field_261.getCanvasWidth() +
                ',' +
                Client.field_261.getCanvasHeight() +
                ' ';
            var1 += 'true ';
            var1 += field_7084!.field_1419.getValue() + ' ';
            var1 += (field_7084!.field_1425.getValue() === 1) + ' ';
            var1 += 'true ';
            var1 += field_7084!.field_1412.getValue() + ' ';
            var1 += 'true ';
            var1 += 0 + ' ';
        }
        var1 += field_7079 + ' ';
        var1 += -1;
        var1 += ' ';
        if (Client.clientParameters.field_2618.value !== undefined) {
            var1 += Client.clientParameters.field_2618.value;
        } else {
            var1 += ',';
        }
        ClientError.reportError(arg0 as { field_1098: unknown; stack: { indexOf: (arg0: unknown) => number } }, arg1 + '|' + var1);
    } catch ($ex) {
        method_5415();
        GameShell.method_1204();
    }
};

// 854 obf: bootstrap.wh.h
method_5415 = (): void => {
    const var1 = method_5416();
    const var2 = new WorldLobbyData({
        worldId: (ClientParameters.field_2588 as { id: number; name: string } & { value: number }).value,
        field_2721: var1,
        field_2722: (ClientParameters.field_2589 as { id: number; name: string } & { value: unknown }).value,
        field_2723: (ClientParameters.field_2590 as { id: number; name: string } & { value: unknown }).value
    });
    (
        WorldSwitcher.method_1 as ((arg0: typeof Client, arg1: typeof var2, arg2: undefined, arg3: undefined) => void) &
            typeof WorldSwitcher.method_1
    )(Client, var2, undefined, undefined);
    method_5418('html5', 'ct=' + field_7078);
};

// 854 obf: bootstrap.wh._cqg
Client.method_4018 = (arg0): void => {
    if ((window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal !== undefined) {
        (ClientParameters as typeof ClientParameters & { method_4022: (arg0: object | undefined) => void }).method_4022(
            (window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal
        );
    } else if ((window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated !== undefined) {
        (ClientParameters.method_2154 as ((arg0: Record<string, string> | undefined) => void) & typeof ClientParameters.method_2154)(
            (window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated
        );
    } else {
        throw new Error('1043 ');
    }

    arg0.method_1185(DiskCacheSizeOption.maxDiskCacheSize * 1024 * 1024);
    arg0.method_1187('');
    arg0.method_1189((ClientParameters.field_2624 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_1191(ClientParameters.field_2584.value);
    arg0.method_1195(
        (ClientParameters.field_2623 as { id: number; name: string } & { value: { indexOf: (arg0: string) => number } }).value.indexOf(
            'https://'
        ) !== -1
    );
    arg0.method_1199((ClientParameters.field_2600 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_1193(ClientParameters.field_2586.value);
    let var1 = 'client';
    const var2 = (ClientParameters.field_2622 as { id: number; name: string } & { value: unknown }).value;
    if (var2 === undefined) {
        throw new Error('1044 ');
    }
    if (var2 !== '') {
        var1 += '-' + var2;
    }
    arg0.method_1197(var1);
};

// 854 obf: bootstrap.wh.t
method_5416 = (): unknown => {
    let var1 = (ClientParameters.field_2623 as { id: number; name: string } & { value: unknown }).value;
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

// 854 obf: bootstrap.wh._bg
Client.method_1 = (arg0: number, arg1: number, arg2: unknown, arg3: unknown): boolean => {
    field_7075 = arg0;
    field_7076 = arg1;
    if (ClientParameters.field_2584.value === ModeWhere.field_1056) {
        field_7074 = (field_7075 << 8) + field_7076;
    }
    const var1 = method_5416();
    const var2 = new WorldLobbyData({
        worldId: (ClientParameters.field_2588 as { id: number; name: string } & { value: number }).value,
        field_2721: var1,
        field_2722: (ClientParameters.field_2589 as { id: number; name: string } & { value: unknown }).value,
        field_2723: (ClientParameters.field_2590 as { id: number; name: string } & { value: unknown }).value
    });
    const var3 = new WorldLobbyData({
        worldId: (ClientParameters.field_2593 as { id: number; name: string } & { value: number }).value,
        field_2721: (ClientParameters.field_2594 as { id: number; name: string } & { value: unknown }).value,
        field_2722: (ClientParameters.field_2595 as { id: number; name: string } & { value: unknown }).value,
        field_2723: (ClientParameters.field_2596 as { id: number; name: string } & { value: unknown }).value
    });
    const var4 = new WorldLobbyData({
        worldId: (ClientParameters.field_2625 as { id: number; name: string } & { value: number }).value,
        field_2721: (ClientParameters.field_2626 as { id: number; name: string } & { value: unknown }).value,
        field_2722: (ClientParameters.field_2627 as { id: number; name: string } & { value: unknown }).value,
        field_2723: (ClientParameters.field_2628 as { id: number; name: string } & { value: unknown }).value
    });
    const var5 = new WorldLobbyData({
        worldId: (ClientParameters.field_2629 as { id: number; name: string } & { value: number }).value,
        field_2721: (ClientParameters.field_2630 as { id: number; name: string } & { value: unknown }).value,
        field_2722: (ClientParameters.field_2631 as { id: number; name: string } & { value: unknown }).value,
        field_2723: (ClientParameters.field_2632 as { id: number; name: string } & { value: unknown }).value
    });
    (
        WorldSwitcher.method_1 as ((arg0: typeof Client, arg1: typeof var2, arg2: typeof var3, arg3: typeof var4) => void) &
            typeof WorldSwitcher.method_1
    )(Client, var2, var3, var4);
    (ClientError.method_1 as ((arg0: typeof Client, arg1: number, arg2: number, arg3: unknown) => void) & typeof ClientError.method_1)(
        Client,
        field_7075,
        field_7076,
        GameShell.method_1219().method_1196()
    );
    if (!method_5417()) {
        return false;
    }
    {
        field_7084 = ClientOptions();
    }
    field_7085 = new HostPlatformStats({});
    Js5Archive.method_539(field_7084.field_974.getValue());
    const var6 =
        8 +
        (Packet.method_144 as ((arg0: unknown) => number) & typeof Packet.method_144)(
            (ClientParameters.field_2618 as { id: number; name: string } & { value: { length: number } }).value
        );
    if (isNaN(var6)) {
        throw new Error('1045 ' + (ClientParameters.field_2618 as { id: number; name: string } & { value: string }).value);
    }
    const var7 = Packet(var6 + 2);
    var7.method_149(LoginProt.field_4097.field_2390);
    var7.method_149(var6);
    var7.method_153(field_7075);
    var7.method_153(field_7076);
    var7.method_159((ClientParameters.field_2618 as { id: number; name: string } & { value: string }).value);
    var7.method_149((ClientParameters.field_2597.value as { id: number }).id);
    let var8 = (ClientParameters.field_2586.value as { domain$0: unknown }).domain$0;
    const var9 = (ClientParameters.field_2622 as { id: number; name: string } & { value: unknown }).value;
    if (var9 !== '') {
        var8 += '-' + var9;
    }
    const var10 = true ? var5.method_2297() : {};
    Js5ResourceProvider.method_1(
        var8,
        var4.method_2298(),
        var10,
        ClientParameters.field_2586.value,
        var7.getData(),
        Js5ResourceGroups.field_4142.length,
        Js5Archive,
        ClientParameters.field_2597.value
    );
    Client.field_3211 = (
        Js5Preloader as ((arg0: typeof Js5ResourceProvider, arg1: typeof Js5Archive) => Js5Preloader) & typeof Js5Preloader
    )(Js5ResourceProvider, Js5Archive);
    field_7082 = (PlayerVarDomain as ((arg0: unknown) => PlayerVarDomain) & typeof PlayerVarDomain)({
        field_1662: ConfigProvider
    });
    (QuickChatManager.method_1 as ((arg0: typeof ConfigProvider) => void) & typeof QuickChatManager.method_1)(ConfigProvider);
    const var11 = (
        globalThis as typeof globalThis & {
            // 854 obf: bootstrap._kkd
            field_36: boolean;
            // 854 obf: bootstrap._kkf
            field_37: boolean;
        }
    ).field_37;
    (
        ConfigProvider.method_1 as ((
            arg0: typeof Js5ResourceProvider,
            arg1: unknown,
            arg2: unknown,
            arg3: boolean,
            arg4: typeof field_7082,
            arg5: undefined,
            arg6: boolean,
            arg7: typeof QuickChatManager,
            arg8: boolean
        ) => void) &
            typeof ConfigProvider.method_1
    )(
        Js5ResourceProvider,
        ClientParameters.field_2597.value,
        ClientParameters.field_2586.value,
        false,
        field_7082,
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
        Client.field_2679 = new AssetBuilder2(Js5ResourceProvider, ConfigProvider, 2, 0, 20, 100);
    }
    {
        field_7086 = document.getElementById(arg3 as string);
        const displayOptions = new URLSearchParams(location.search);
        const ssaa = displayOptions.get('ssaa');
        {
            Client.field_261 = RT7Core;
            (RT7Core.method_1 as ((arg0: unknown) => void) & typeof RT7Core.method_1)({
                canvasContainerElementID: arg2,
                canvasElementID: arg3,
                field_1359: false,
                antialias: false,
                supersampling: ssaa === '2' ? true : ssaa === '1' || ssaa === '0' ? false : undefined,
                js5ResourceProvider: Js5ResourceProvider,
                field_706: Js5Archive.field_682,
                field_707: Js5Archive.field_683,
                field_1355: Js5Archive.field_655,
                field_708: Js5Archive.JS5_SPRITES,
                field_1356: Js5Archive.field_651,
                field_2843: Js5Archive.field_650,
                field_521: Js5Archive.field_670,
                field_898: Js5Archive.field_673,
                field_874: Js5Archive.field_671,
                field_875: 0,
                field_876: 1,
                field_416: true,
                field_417: ShaderPreloadList,
                field_418: field_7084.method_1361(),
                field_1358: Client.method_4019
            });
            if (displayOptions.get('webgpu') !== '0') {
                upscaler = new SharpUpscaler(field_7086 as HTMLCanvasElement);
            }
        }
        const var12 = (
            globalThis as typeof globalThis & {
                // 854 obf: bootstrap._kkd
                field_36: boolean;
                // 854 obf: bootstrap._kkf
                field_37: boolean;
            }
        ).field_36;
        FontProvider.method_1(Js5ResourceProvider, !var12);
        FontRenderer.method_1(Client.field_261.field_1369 as class_68);
        SceneManager.method_1(Js5ResourceProvider, RT7Core, ConfigProvider, AssetBuilder, Client.field_2679, field_7074, field_7084);
        JavascriptFunction.method_2879(JavascriptFunction.field_3370, [
            Client.field_261.getCanvasWidth(),
            Client.field_261.getCanvasHeight(),
            LockedClientOption.method_1344(),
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
        Client.field_2811 = field_7072.field_2811 = ObjStackList(Client);
        Client.field_2812 = field_7072.field_2812 = (
            LocationRequestPendingList as ((arg0: typeof Client) => ReturnType<typeof LocationRequestPendingList>) &
                typeof LocationRequestPendingList
        )(Client);
        (GameActivityOverlay.method_1 as ((arg0: typeof Client) => void) & typeof GameActivityOverlay.method_1)(Client);
    }
    class_8.method_1(Js5ResourceProvider, Js5Archive.field_656, 'huffman');
    (GameStateManager.method_1 as ((arg0: typeof Client) => void) & typeof GameStateManager.method_1)(Client);
    (field_7085.method_1 as ((arg0: typeof Client) => void) & typeof field_7085.method_1)(Client);
    (ScriptRunner.method_1 as ((arg0: typeof Client) => void) & typeof ScriptRunner.method_1)(Client);
    {
        SoundSystem.method_1(100, 3145728, field_7084, Client.method_4020, Client.method_4021);
        Js5Archive.method_546((): void => {
            SoundSystem.method_1431((Js5Archive.field_680.method_538() ?? 0) > 0);
        });
    }
    field_7077 = new UID(LocalStoragePath.method_258('player'));
    field_7077.method_4008();
    return true;
};

// 854 obf: bootstrap.wh._crl
Object.defineProperty(Client, 'method_4020', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_3052 === undefined) {
            return;
        }
        const var1 = Client.field_3052.getWorldConnection();
        if (var1 !== undefined) {
            const var2 = var1.method_2435(ClientProt.field_2994);
            (var2.packet as { method_153: (arg0: {} | null) => void }).method_153(arg0);
            var1.method_2436(var2);
        }
    }
});

// 854 obf: bootstrap.wh._crm
Object.defineProperty(Client, 'method_4021', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_3052 === undefined) {
            return;
        }
        const var1 = Client.field_3052.getConnection();
        if (var1 !== undefined) {
            const var2 = var1.method_2435(ClientProt.field_2993);
            (var2.packet as { method_153: (arg0: {} | null) => void }).method_153(arg0);
            var1.method_2436(var2);
        }
    }
});
// 854 obf: bootstrap.wh.q
const field_7087 = 2048;
// 854 obf: bootstrap.wh.a
const field_7088 = 221;
// 854 obf: bootstrap.wh.x
const field_7089 = 251;

// 854 obf: bootstrap.wh.y
method_5417 = (): boolean => {
    let var1 = false;
    let var2 = '';
    {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebGLSupported: () => unknown }).isWebGLSupported()) {
            method_5418('webgl');
            return false;
        }
        const var3 = (GameShell.method_1218() as { webGL: unknown }).webGL;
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
        method_5418('hardware', var2);
        return false;
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.field_4206.id + ',';
    }
    {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isRequestAnimationFrameSupported: () => unknown }).isRequestAnimationFrameSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_4205.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_4208.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_4207.id + ',';
        }
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_4209.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobSupported: () => unknown }).isBlobSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobBuilderSupported: () => unknown }).isBlobBuilderSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_4211.id + ',';
        }
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isLocalStorageSupported: () => unknown }).isLocalStorageSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.field_4212.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isSessionStorageSupported: () => unknown }).isSessionStorageSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.field_4213.id + ',';
    }
    if (var1) {
        var2 += '&ct=' + field_7078;
        method_5418('html5', var2);
    }
    return !var1;
};

// 854 obf: bootstrap.wh._cro
Client.method_2982 = (arg0: string, arg1?: string): void => {
    const var1 = WorldSwitcher.method_2885();
    field_7073 = (var1 as typeof var1 & { method_2297: () => string }).method_2297() + '/error_game_' + arg0 + '.ws';
    if (arg1 !== undefined) {
        field_7073 += '?' + arg1;
    }
};
// 854 obf: bootstrap.wh.j
method_5418 = Client.method_2982;

// 854 obf: bootstrap.wh._crq
Client.method_4019 = (): void => {
    upscaler?.destroy();
    upscaler = undefined;
    Client.method_2982('webgl_context');
    GameShell.method_1204();
};

// 854 obf: bootstrap.wh._rz
Client.method_291 = (): void => {
    {
        RT7Core.method_1290();
    }
    GameStateManager.method_291();
};

// 854 obf: bootstrap.wh._jg
Client.mainDraw = (): void => {
    {
        RT7Core.method_1290();
        GameActivityOverlay.mainDraw();
        upscaler?.present();
        if (firstLoginFrame && Client.getMainState() === ClientState.LOGINSCREEN && !GraphicsAutoSetup.isAutoSetupRunning() && !ShaderManager.isPreloadingShaders() && !ShaderManager.isShaderDeferred()) {
            firstLoginFrame = false;
            Client.method_3526()?.dispatchEvent(new CustomEvent('clientready', { bubbles: true }));
        }
    }
};

// 854 obf: bootstrap.wh._crs
Client.method_2167 = (): void => {
    {
        upscaler?.destroy();
        upscaler = undefined;
        SoundManager.closeAudio();
        ClientDebugTopBar.method_2167();
        RT7Core.resetPool();
    }
    Js5ResourceProvider.resetPool();
    let var1 = field_7073;
    if (var1 === undefined) {
        if (GameShell.method_1205()) {
            const var2 = GameShell.method_1219();
            if (var2 !== undefined) {
                var1 = (var2 as typeof var2 & { method_1198: () => string | undefined }).method_1198();
            }
            if (var1 === undefined) {
                var1 = WebPage.method_2297();
            }
        }
    }
    if (var1 !== undefined) {
        window.onbeforeunload = null;
        window.location = var1 as string & Location;
    }
};
