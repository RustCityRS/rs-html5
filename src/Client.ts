import type { class_3 } from './jagex7/unidentified/class_3';
import type { class_115 } from './jagex7/unidentified/class_115';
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
import { AccountAppealLogin } from './jagex7/client/login/AccountAppealLogin';
import { AccountCreationManager } from './jagex7/client/login/AccountCreationManager';
import { LoginManager } from './jagex7/client/login/LoginManager';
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
import { LocalStoragePath } from './jagex7/hal/paths/LocalStoragePath';
import { WebGLCapability } from './jagex7/hal/render/WebGLCapability';
import { WebGLSupportQuery } from './jagex7/hal/render/WebGLSupportQuery';
import { Js5Preloader } from './jagex7/js5/Js5Preloader';
import { Js5ResourceGroups } from './jagex7/js5/Js5ResourceGroups';
import { Js5ResourceProvider } from './jagex7/js5/Js5ResourceProvider';
import { class_15 } from './jagex7/unidentified/class_15';
import { class_21 } from './jagex7/unidentified/class_21';
import { class_100 } from './jagex7/unidentified/class_100';
import { class_96 } from './jagex7/unidentified/class_96';
import { class_133 } from './jagex7/unidentified/class_133';

// 831 obf: bootstrap.ln.c
let field_7192: {
    // 831 obf: bootstrap.clientParameters
    clientParameters: {
        field_3948: { value: unknown };
        method_4027: (arg0: unknown) => unknown;
        method_3574: (arg0: unknown) => unknown;
        field_3967: { value: unknown };
        field_2326: { value: unknown };
        field_3966: { value: unknown };
        field_3954: { value: unknown };
        field_2698: { value: unknown };
        field_3965: { value: unknown };
        field_3951: { value: unknown };
        field_3952: { value: unknown };
        field_3968: { value: unknown };
        field_3969: { value: unknown };
        field_3970: { value: unknown };
        field_3593: { value: unknown };
        field_2699: { value: unknown };
    };
    // 831 obf: bootstrap._cmd
    field_2697: typeof WorldSwitcher_;
    // 831 obf: bootstrap._on
    field_2256: typeof ScriptRunner;
    // 831 obf: bootstrap._cmi
    field_4236: typeof ClientScriptHelpers;
    // 831 obf: bootstrap._cml
    field_4053: typeof AccountCreationManager;
    // 831 obf: bootstrap._cjn
    field_3591: typeof LoginManager;
    // 831 obf: bootstrap._cmq
    field_4345: { method_21: () => unknown };
    // 831 obf: bootstrap._cms
    field_3318: { method_21: (arg0: unknown) => unknown; method_3069: () => unknown; method_2754: () => unknown };
    // 831 obf: bootstrap._cmv
    field_2325: typeof ChatHistory;
    // 831 obf: bootstrap._bxf
    field_2964: typeof QuickChatManager;
    // 831 obf: bootstrap._cmz
    field_4143: typeof ClanManager;
    // 831 obf: bootstrap._cnc
    field_2816: typeof PlayerGroupManager;
    // 831 obf: bootstrap._cnf
    field_2815: typeof FriendChatManager;
    // 831 obf: bootstrap._cni
    field_2324: typeof RelationshipManager;
    // 831 obf: bootstrap._cnm
    field_4211: typeof class_15;
    // 831 obf: bootstrap._cnq
    field_287: typeof DelayedStateChange;
    // 831 obf: bootstrap._cnt
    field_2485: unknown;
    // 831 obf: bootstrap._cnv
    field_2178: typeof PlayerList;
    // 831 obf: bootstrap._cnx
    field_3685: typeof MiniMenu;
    // 831 obf: bootstrap._om
    field_2177: typeof NPCList;
    // 831 obf: bootstrap._coc
    field_2412: typeof ProjectileList;
    // 831 obf: bootstrap._coe
    field_2328: typeof SpotAnimationList;
    // 831 obf: bootstrap._coi
    field_3535: typeof HintTrailList;
    // 831 obf: bootstrap._cop
    field_3534: typeof HintArrowList;
    // 831 obf: bootstrap._cou
    field_4078: typeof MinimapOverlay;
    // 831 obf: bootstrap._coy
    field_2255: typeof MainLogicManager;
    // 831 obf: bootstrap._cpb
    field_3196: typeof ClientWatch;
    // 831 obf: bootstrap._cpe
    field_4056: typeof RS2ClientConsole;
    // 831 obf: bootstrap._cph
    field_4062: typeof ClientDebugOverlay;
    // 831 obf: bootstrap._cpl
    field_4063: { method_21: (arg0: unknown) => unknown; method_3866: () => unknown };
    // 831 obf: bootstrap._cpo
    field_4054: typeof MapOverlayManager;
    // 831 obf: bootstrap._cpq
    interfaceManager: { method_21: (arg0: unknown) => unknown };
    // 831 obf: bootstrap._cpt
    field_4354: { method_21: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 831 obf: bootstrap._cpz
    field_4238: typeof class_133;
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
    // 831 obf: bootstrap._cqf
    field_3588: typeof ClientError;
    // 831 obf: bootstrap._crv
    field_2377: unknown;
    // 831 obf: bootstrap._crw
    field_2411: unknown;
};
// 831 obf: bootstrap.ln.h
let method_5426: () => void;
// 831 obf: bootstrap.ln.r
let method_5427: () => unknown;
// 831 obf: bootstrap.ln.v
let method_5428: () => boolean;
// 831 obf: bootstrap.ln.y
let method_5429: (arg0: string, arg1?: string) => void;

// 831 obf: bootstrap.ln.t
let field_7193: string | undefined = undefined;
// 831 obf: bootstrap.ln.x
let field_7194 = 0x548015e2;

// 831 obf: bootstrap.ln.q
let field_7195: number;

// 831 obf: bootstrap.ln.z
let field_7196: number;

// 831 obf: bootstrap.ln.i
let field_7197: UID;

// 831 obf: bootstrap.ln.s
let field_7198: number = class_96.field_4290;

// 831 obf: bootstrap.ln.d
let field_7199: number = ClientState.STARTUP;
// 831 mapped synthetic binding
let firstLoginFrame = true;
// 831 mapped synthetic binding
let upscaler: SharpUpscaler | undefined;

// 831 obf: bootstrap.ln.j
let field_7200:
    | {
          // 831 obf: bootstrap._iru
          method_1690: () => { method_1782: (arg0: CoordGrid | undefined, arg1: boolean) => void };
      }
    | undefined = undefined;

// 831 obf: bootstrap.ln.b
let field_7201: unknown = undefined;

// 831 obf: bootstrap.ln.g
let field_7202: PlayerVarDomain | null = null;
// 831 obf: bootstrap.ln.m
// 831 obf: bootstrap.ln
export class Client {
    private constructor() {}

    // 831 obf: bootstrap.ln._ckq
    static method_3697(): number {
        return field_7194;
    }

    // 831 obf: bootstrap.ln._ckr
    static method_121(): number {
        return field_7195;
    }

    // 831 obf: bootstrap.ln._cks
    static method_122(): number {
        return field_7196;
    }

    // 831 obf: bootstrap.ln._ckt
    static method_3571(): UID {
        return field_7197;
    }

    // 831 obf: bootstrap.ln._ckv
    static method_4022(arg0: number): void {
        field_7198 = arg0;
    }

    // 831 obf: bootstrap.ln._ckw
    static method_3978(): number {
        return field_7198;
    }

    // 831 obf: bootstrap.ln._cky
    static getMainState(): number {
        return field_7199;
    }

    // 831 obf: bootstrap.ln._ckz
    static method_3179(arg0?: number): undefined {
        if (arg0 === undefined) {
            throw new Error('47 ');
        }
        if (arg0 === field_7199) {
            return;
        }
        for (const var1 in field_7192) {
            const var2 = (field_7192 as typeof field_7192 & Record<string, unknown>)[var1];
            if ((var2 as { method_1898: unknown }).method_1898 !== undefined) {
                (var2 as { method_1898: (arg0: number, arg1: number) => void }).method_1898(field_7199, arg0);
            }
        }
        if (arg0 === ClientState.LOGINSCREEN) {
            field_7200 = undefined;
        }
        field_7199 = arg0;
    }

    // 831 obf: bootstrap.ln._clb
    static method_1810(): { method_1690: () => { method_1782: unknown } } | undefined {
        return field_7200;
    }

    // 831 obf: bootstrap.ln._clc
    static method_3185(arg0: {
        // 831 obf: bootstrap._iru
        method_1690: () => { method_1782: (arg0: CoordGrid | undefined, arg1: boolean) => void };
    }): void {
        field_7200 = arg0;
    }

    // 831 obf: bootstrap.ln._cld
    static method_1895(): unknown {
        return field_7201;
    }

    // 831 obf: bootstrap.ln._cle
    static method_1896(arg0: unknown): void {
        field_7201 = arg0;
    }

    // 831 obf: bootstrap.ln._qm
    static method_1997(): PlayerVarDomain | null {
        return field_7202;
    }

    // 831 obf: bootstrap.ln._clf
    static field_4208: unknown;

    // 831 obf: bootstrap.ln._clh
    static method_2711: () => unknown;

    // 831 obf: bootstrap.ln._clj
    static method_3979: (arg0: unknown) => void;

    // 831 obf: bootstrap.ln._clk
    static method_2743: () => {
        field_1880: { getValue: () => unknown };
        field_1889: { getValue: () => unknown };
        field_1895: { getValue: () => unknown };
        field_1882: { getValue: () => unknown };
        field_1869: { getValue: () => unknown };
        method_1430: () => unknown;
    } | null;

    // 831 obf: bootstrap.ln._cll
    static method_3184: () => unknown;

    // 831 obf: bootstrap.ln._cln
    static method_3929: () => HTMLElement | null;

    // 831 obf: bootstrap.ln._bi
    static js5ResourceProvider: typeof Js5ResourceProvider;

    // 831 obf: bootstrap.ln._il
    static field_1946: typeof ConfigProvider;

    // 831 obf: bootstrap.ln._clp
    static field_1973: typeof AssetBuilder;

    // 831 obf: bootstrap.ln._clq
    static field_3837: AssetBuilder2 | undefined;

    // 831 obf: bootstrap.ln._cls
    static field_2884: typeof FontProvider;

    // 831 obf: bootstrap.ln._clu
    static sceneManager: typeof SceneManager;

    // 831 obf: bootstrap.ln._clw
    static field_4055: typeof EntityOverlay;

    // 831 obf: bootstrap.ln._cly
    static field_3502: {
        method_21: (arg0: {
            method_21: (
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

    // 831 obf: bootstrap.ln._clz
    static field_4353: {
        clientParameters: unknown;
        field_2697: unknown;
        field_2256: unknown;
        field_4236: unknown;
        field_4053: unknown;
        field_3591: unknown;
        field_4345: unknown;
        field_3318: unknown;
        field_2325: unknown;
        field_2964: unknown;
        field_4143: unknown;
        field_2816: unknown;
        field_2815: unknown;
        field_2324: unknown;
        field_4211: unknown;
        field_287: unknown;
        field_2485: unknown;
        field_2178: unknown;
        field_3685: unknown;
        field_2177: unknown;
        field_2412: unknown;
        field_2328: unknown;
        field_3535: unknown;
        field_3534: unknown;
        field_4078: unknown;
        field_2255: unknown;
        field_3196: unknown;
        field_4056: unknown;
        field_4062: unknown;
        field_4063: unknown;
        field_4054: unknown;
        interfaceManager: unknown;
        field_4354: unknown;
        field_4238: unknown;
        field_2119: unknown;
        field_3588: unknown;
        field_2377: unknown;
        field_2411: unknown;
    };

    // 831 obf: bootstrap.ln.clientParameters
    static clientParameters: { field_3593: { value: unknown } };

    // 831 obf: bootstrap.ln._cmd
    static field_2697: typeof WorldSwitcher_;

    // 831 obf: bootstrap.ln._on
    static field_2256: typeof ScriptRunner;

    // 831 obf: bootstrap.ln._cmi
    static field_4236: typeof ClientScriptHelpers;

    // 831 obf: bootstrap.ln._cml
    static field_4053: typeof AccountCreationManager;

    // 831 obf: bootstrap.ln._cjn
    static field_3591: typeof LoginManager;

    // 831 obf: bootstrap.ln._cmq
    static field_4345: { method_21: () => void };

    // 831 obf: bootstrap.ln._cms
    static field_3318: {
        method_3069: () => { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void };
        method_2754: () => { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void };
    };

    // 831 obf: bootstrap.ln._cmv
    static field_2325: typeof ChatHistory;

    // 831 obf: bootstrap.ln._bxf
    static field_2964: typeof QuickChatManager;

    // 831 obf: bootstrap.ln._cmz
    static field_4143: typeof ClanManager;

    // 831 obf: bootstrap.ln._cnc
    static field_2816: typeof PlayerGroupManager;

    // 831 obf: bootstrap.ln._cnf
    static field_2815: typeof FriendChatManager;

    // 831 obf: bootstrap.ln._cni
    static field_2324: typeof RelationshipManager;

    // 831 obf: bootstrap.ln._cnm
    static field_4211: typeof class_15;

    // 831 obf: bootstrap.ln._cnq
    static field_287: typeof DelayedStateChange;

    // 831 obf: bootstrap.ln._cnt
    static field_2485: typeof TransmissionManager;

    // 831 obf: bootstrap.ln._cnv
    static field_2178: typeof PlayerList;

    // 831 obf: bootstrap.ln._cnx
    static field_3685: typeof MiniMenu;

    // 831 obf: bootstrap.ln._om
    static field_2177: typeof NPCList;

    // 831 obf: bootstrap.ln._coc
    static field_2412: typeof ProjectileList;

    // 831 obf: bootstrap.ln._coe
    static field_2328: typeof SpotAnimationList;

    // 831 obf: bootstrap.ln._coi
    static field_3535: typeof HintTrailList;

    // 831 obf: bootstrap.ln._cop
    static field_3534: typeof HintArrowList;

    // 831 obf: bootstrap.ln._cou
    static field_4078: typeof MinimapOverlay;

    // 831 obf: bootstrap.ln._coy
    static field_2255: typeof MainLogicManager;

    // 831 obf: bootstrap.ln._cpb
    static field_3196: typeof ClientWatch;

    // 831 obf: bootstrap.ln._cpe
    static field_4056: typeof RS2ClientConsole;

    // 831 obf: bootstrap.ln._cph
    static field_4062: typeof ClientDebugOverlay;

    // 831 obf: bootstrap.ln._cpl
    static field_4063: typeof ClientDebugTopBar;

    // 831 obf: bootstrap.ln._cpo
    static field_4054: typeof MapOverlayManager;

    // 831 obf: bootstrap.ln._cpq
    static interfaceManager: typeof InterfaceManager;

    // 831 obf: bootstrap.ln._cpt
    static field_4354: { method_21: (arg0: unknown) => void; mainDraw: () => void };

    // 831 obf: bootstrap.ln._cpz
    static field_4238: typeof class_133;

    // 831 obf: bootstrap.ln._bxs
    static field_2119: typeof GameStateManager;

    // 831 obf: bootstrap.ln._cqf
    static field_3588: typeof ClientError;

    // 831 obf: bootstrap.ln._cqj
    static method_4019: (arg0: unknown, arg1: unknown) => void;

    // 831 obf: bootstrap.ln._bh
    static field_936: { getCanvasWidth: () => number; getCanvasHeight: () => number; field_1543: unknown };

    // 831 obf: bootstrap.ln._cqq
    static method_4023: (arg0: class_115) => void;

    // 831 obf: bootstrap.ln._bg
    static method_21: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => boolean;

    // 831 obf: bootstrap.ln._cqt
    static field_3692: Js5Preloader;

    // 831 obf: bootstrap.ln._csd
    static method_4024: () => void;

    // 831 obf: bootstrap.ln._crv
    static field_2377: unknown;

    // 831 obf: bootstrap.ln._crw
    static field_2411: unknown;

    // 831 obf: bootstrap.ln._cry
    static method_4025: (arg0?: unknown) => undefined;

    // 831 obf: bootstrap.ln._csa
    static method_4026: (arg0?: unknown) => undefined;

    // 831 obf: bootstrap.ln._csc
    static method_3882: (arg0: string, arg1?: string) => void;

    // 831 obf: bootstrap.ln._sg
    static method_434: () => void;

    // 831 obf: bootstrap.ln._iv
    static mainDraw: () => void;

    // 831 obf: bootstrap.ln._cse
    static method_3866: () => void;
}
// 831 obf: bootstrap.ln._clf
Client.field_4208 = undefined;

// 831 obf: bootstrap.ln._clh
Client.method_2711 = () => {
    return Client.field_4208;
};

// 831 obf: bootstrap.ln._clj
Client.method_3979 = (arg0: unknown): void => {
    Client.field_4208 = arg0;
};
// 831 obf: bootstrap.ln.o
let field_7204: ClientOptions | null = null;

// 831 obf: bootstrap.ln._clk
Client.method_2743 = () => field_7204;
// 831 obf: bootstrap.ln.e
let field_7205: HostPlatformStats | null = null;

// 831 obf: bootstrap.ln._cll
Client.method_3184 = () => field_7205;
// 831 obf: bootstrap.ln.k
let field_7206: HTMLElement | null = null;

// 831 obf: bootstrap.ln._cln
Client.method_3929 = () => field_7206;
// 831 obf: bootstrap.ln._bi
Client.js5ResourceProvider = Js5ResourceProvider;
// 831 obf: bootstrap.ln._il
Client.field_1946 = ConfigProvider;
{
    Client.field_1973 = AssetBuilder;
    Client.field_3837 = undefined;
    Client.field_2884 = FontProvider;
    Client.sceneManager = SceneManager;
    Client.field_4055 = EntityOverlay;
}
// 831 obf: bootstrap.ln._cly
Client.field_3502 = InventoryManager;
// 831 obf: bootstrap.ln.c
field_7192 = {} as {
    // 831 obf: bootstrap.clientParameters
    clientParameters: {
        field_3948: { value: unknown };
        method_4027: (arg0: unknown) => unknown;
        method_3574: (arg0: unknown) => unknown;
        field_3967: { value: unknown };
        field_2326: { value: unknown };
        field_3966: { value: unknown };
        field_3954: { value: unknown };
        field_2698: { value: unknown };
        field_3965: { value: unknown };
        field_3951: { value: unknown };
        field_3952: { value: unknown };
        field_3968: { value: unknown };
        field_3969: { value: unknown };
        field_3970: { value: unknown };
        field_3593: { value: unknown };
        field_2699: { value: unknown };
    };
    // 831 obf: bootstrap._cmd
    field_2697: typeof WorldSwitcher_;
    // 831 obf: bootstrap._on
    field_2256: typeof ScriptRunner;
    // 831 obf: bootstrap._cmi
    field_4236: typeof ClientScriptHelpers;
    // 831 obf: bootstrap._cml
    field_4053: typeof AccountCreationManager;
    // 831 obf: bootstrap._cjn
    field_3591: typeof LoginManager;
    // 831 obf: bootstrap._cmq
    field_4345: { method_21: () => unknown };
    // 831 obf: bootstrap._cms
    field_3318: { method_21: (arg0: unknown) => unknown; method_3069: () => unknown; method_2754: () => unknown };
    // 831 obf: bootstrap._cmv
    field_2325: typeof ChatHistory;
    // 831 obf: bootstrap._bxf
    field_2964: typeof QuickChatManager;
    // 831 obf: bootstrap._cmz
    field_4143: typeof ClanManager;
    // 831 obf: bootstrap._cnc
    field_2816: typeof PlayerGroupManager;
    // 831 obf: bootstrap._cnf
    field_2815: typeof FriendChatManager;
    // 831 obf: bootstrap._cni
    field_2324: typeof RelationshipManager;
    // 831 obf: bootstrap._cnm
    field_4211: typeof class_15;
    // 831 obf: bootstrap._cnq
    field_287: typeof DelayedStateChange;
    // 831 obf: bootstrap._cnt
    field_2485: unknown;
    // 831 obf: bootstrap._cnv
    field_2178: typeof PlayerList;
    // 831 obf: bootstrap._cnx
    field_3685: typeof MiniMenu;
    // 831 obf: bootstrap._om
    field_2177: typeof NPCList;
    // 831 obf: bootstrap._coc
    field_2412: typeof ProjectileList;
    // 831 obf: bootstrap._coe
    field_2328: typeof SpotAnimationList;
    // 831 obf: bootstrap._coi
    field_3535: typeof HintTrailList;
    // 831 obf: bootstrap._cop
    field_3534: typeof HintArrowList;
    // 831 obf: bootstrap._cou
    field_4078: typeof MinimapOverlay;
    // 831 obf: bootstrap._coy
    field_2255: typeof MainLogicManager;
    // 831 obf: bootstrap._cpb
    field_3196: typeof ClientWatch;
    // 831 obf: bootstrap._cpe
    field_4056: typeof RS2ClientConsole;
    // 831 obf: bootstrap._cph
    field_4062: typeof ClientDebugOverlay;
    // 831 obf: bootstrap._cpl
    field_4063: { method_21: (arg0: unknown) => unknown; method_3866: () => unknown };
    // 831 obf: bootstrap._cpo
    field_4054: typeof MapOverlayManager;
    // 831 obf: bootstrap._cpq
    interfaceManager: { method_21: (arg0: unknown) => unknown };
    // 831 obf: bootstrap._cpt
    field_4354: { method_21: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 831 obf: bootstrap._cpz
    field_4238: typeof class_133;
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
    // 831 obf: bootstrap._cqf
    field_3588: typeof ClientError;
    // 831 obf: bootstrap._crv
    field_2377: unknown;
    // 831 obf: bootstrap._crw
    field_2411: unknown;
};
// 831 obf: bootstrap.ln._clz
Client.field_4353 = field_7192;
// 831 obf: bootstrap.ln.clientParameters
(Client.clientParameters as { field_3593: { value: unknown } } | typeof ClientParameters) = (field_7192.clientParameters as
    typeof field_7192.clientParameters | typeof ClientParameters) = ClientParameters;
// 831 obf: bootstrap.ln._cmd
Client.field_2697 = field_7192.field_2697 = WorldSwitcher_;
// 831 obf: bootstrap.ln._on
Client.field_2256 = field_7192.field_2256 = ScriptRunner;
// 831 obf: bootstrap.ln._cmi
Client.field_4236 = field_7192.field_4236 = ClientScriptHelpers;
// 831 obf: bootstrap.ln._cml
Client.field_4053 = field_7192.field_4053 = AccountCreationManager;
// 831 obf: bootstrap.ln._cjn
Client.field_3591 = field_7192.field_3591 = LoginManager;
// 831 obf: bootstrap.ln._cmq
Client.field_4345 = field_7192.field_4345 = AccountAppealLogin;
// 831 obf: bootstrap.ln._cms
(Client.field_3318 as
    | {
          method_3069: () => { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void };
          method_2754: () => { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void };
      }
    | typeof ConnectionManager) = (field_7192.field_3318 as
    { method_21: (arg0: unknown) => unknown; method_3069: () => unknown; method_2754: () => unknown } | typeof ConnectionManager) =
    ConnectionManager;
// 831 obf: bootstrap.ln._cmv
Client.field_2325 = field_7192.field_2325 = ChatHistory;
// 831 obf: bootstrap.ln._bxf
Client.field_2964 = field_7192.field_2964 = QuickChatManager;
// 831 obf: bootstrap.ln._cmz
Client.field_4143 = field_7192.field_4143 = ClanManager;
// 831 obf: bootstrap.ln._cnc
Client.field_2816 = field_7192.field_2816 = PlayerGroupManager;
// 831 obf: bootstrap.ln._cnf
Client.field_2815 = field_7192.field_2815 = FriendChatManager;
// 831 obf: bootstrap.ln._cni
Client.field_2324 = field_7192.field_2324 = RelationshipManager;
// 831 obf: bootstrap.ln._cnm
Client.field_4211 = field_7192.field_4211 = class_15;
// 831 obf: bootstrap.ln._cnq
Client.field_287 = field_7192.field_287 = DelayedStateChange;
// 831 obf: bootstrap.ln._cnt
Client.field_2485 = field_7192.field_2485 = TransmissionManager;
// 831 obf: bootstrap.ln._cnv
Client.field_2178 = field_7192.field_2178 = PlayerList;
{
    Client.field_3685 = field_7192.field_3685 = MiniMenu;
    Client.field_2177 = field_7192.field_2177 = NPCList;
    Client.field_2412 = field_7192.field_2412 = ProjectileList;
    Client.field_2328 = field_7192.field_2328 = SpotAnimationList;
    Client.field_3535 = field_7192.field_3535 = HintTrailList;
    Client.field_3534 = field_7192.field_3534 = HintArrowList;
    Client.field_4078 = field_7192.field_4078 = MinimapOverlay;
    Client.field_2255 = field_7192.field_2255 = MainLogicManager;
    Client.field_3196 = field_7192.field_3196 = ClientWatch;
    Client.field_4056 = field_7192.field_4056 = RS2ClientConsole;
    Client.field_4062 = field_7192.field_4062 = ClientDebugOverlay;
    Client.field_4063 = field_7192.field_4063 = ClientDebugTopBar;
    Client.field_4054 = field_7192.field_4054 = MapOverlayManager;
    Client.interfaceManager = (field_7192.interfaceManager as { method_21: (arg0: unknown) => unknown } | typeof InterfaceManager) =
        InterfaceManager;
    Client.field_4354 = field_7192.field_4354 = GameActivityOverlay as {
        method_21: (arg0: unknown) => void;
        mainDraw: () => void;
    };
}
// 831 obf: bootstrap.ln._cpz
Client.field_4238 = field_7192.field_4238 = class_133;
// 831 obf: bootstrap.ln._bxs
Client.field_2119 = field_7192.field_2119 = GameStateManager;
// 831 obf: bootstrap.ln._cqf
Client.field_3588 = field_7192.field_3588 = ClientError;

// 831 obf: bootstrap.ln._cqj
Client.method_4019 = (arg0: unknown, arg1: unknown): void => {
    try {
        let var1 = '- ';
        var1 += '- ';
        let var2: CoordGrid | undefined = undefined;
        if (field_7200 !== undefined) {
            const var3 = field_7200.method_1690();
            if (var3 !== undefined) {
                var2 = new CoordGrid();
                var3.method_1782(var2, false);
            }
        }
        if (var2 !== undefined) {
            var1 += var2.level + ',' + var2.x + ',' + var2.field_1989 + ' ';
        } else {
            var1 += '0,0,0 ';
        }
        {
            var1 +=
                '1 ' +
                field_7204!.field_1880.getValue() +
                ' 1 ' +
                Client.field_936.getCanvasWidth() +
                ',' +
                Client.field_936.getCanvasHeight() +
                ' ';
            var1 += 'true ';
            var1 += field_7204!.field_1889.getValue() + ' ';
            var1 += (field_7204!.field_1895.getValue() === 1) + ' ';
            var1 += 'true ';
            var1 += field_7204!.field_1882.getValue() + ' ';
            var1 += 'true ';
            var1 += 0 + ' ';
        }
        var1 += field_7199 + ' ';
        var1 += -1;
        var1 += ' ';
        if (Client.clientParameters.field_3593.value !== undefined) {
            var1 += Client.clientParameters.field_3593.value;
        } else {
            var1 += ',';
        }
        ClientError.reportError(arg0 as { field_387: unknown; stack: { indexOf: (arg0: unknown) => number } }, arg1 + '|' + var1);
    } catch ($ex) {
        method_5426();
        GameShell.method_123();
    }
};

// 831 obf: bootstrap.ln.h
method_5426 = (): void => {
    const var1 = method_5427();
    const var2 = new class_21({
        worldId: (ClientParameters.field_3948 as { id: number; name: string } & { value: number }).value,
        field_4061: var1,
        method_3673: false
    });
    (
        WorldSwitcher_.method_21 as ((arg0: typeof Client, arg1: typeof var2, arg2: undefined, arg3: undefined) => void) &
            typeof WorldSwitcher_.method_21
    )(Client, var2, undefined, undefined);
    method_5429('html5', 'ct=' + field_7198);
};

// 831 obf: bootstrap.ln._cqq
Client.method_4023 = (arg0): void => {
    if ((window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal !== undefined) {
        (ClientParameters as typeof ClientParameters & { method_4027: (arg0: object | undefined) => void }).method_4027(
            (window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal
        );
    } else if ((window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated !== undefined) {
        (ClientParameters.method_3574 as ((arg0: Record<string, string> | undefined) => void) & typeof ClientParameters.method_3574)(
            (window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated
        );
    } else {
        throw new Error('48 ');
    }

    arg0.method_71(DiskCacheSizeOption.maxDiskCacheSize * 1024 * 1024);
    arg0.method_73('');
    arg0.method_75((ClientParameters.field_3967 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_77(ClientParameters.field_2326.value);
    arg0.method_81(
        (ClientParameters.field_3966 as { id: number; name: string } & { value: { indexOf: (arg0: string) => number } }).value.indexOf(
            'https://'
        ) !== -1
    );
    arg0.method_85((ClientParameters.field_3954 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_79(ClientParameters.field_2698.value);
    let var1 = 'client';
    const var2 = (ClientParameters.field_3965 as { id: number; name: string } & { value: unknown }).value;
    if (var2 === undefined) {
        throw new Error('49 ');
    }
    if (var2 !== '') {
        var1 += '-' + var2;
    }
    arg0.method_83(var1);
};

// 831 obf: bootstrap.ln.r
method_5427 = (): unknown => {
    let var1 = (ClientParameters.field_3966 as { id: number; name: string } & { value: unknown }).value;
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

// 831 obf: bootstrap.ln._bg
Client.method_21 = (arg0: number, arg1: number, arg2: unknown, arg3: unknown): boolean => {
    field_7195 = arg0;
    field_7196 = arg1;
    if (ClientParameters.field_2326.value === ModeWhere.field_361) {
        field_7194 = (field_7195 << 8) + field_7196;
    }
    const var1 = method_5427();
    const var2 = new class_21({
        worldId: (ClientParameters.field_3948 as { id: number; name: string } & { value: number }).value,
        field_4061: var1,
        method_3673: false
    });
    const var3 = new class_21({
        worldId: (ClientParameters.field_3951 as { id: number; name: string } & { value: number }).value,
        field_4061: (ClientParameters.field_3952 as { id: number; name: string } & { value: unknown }).value,
        method_3673: true
    });
    const var4 = new class_21({
        worldId: (ClientParameters.field_3968 as { id: number; name: string } & { value: number }).value,
        field_4061: (ClientParameters.field_3969 as { id: number; name: string } & { value: unknown }).value,
        method_3673: (ClientParameters.field_3970 as { id: number; name: string } & { value: boolean }).value
    });
    (
        WorldSwitcher_.method_21 as ((arg0: typeof Client, arg1: typeof var2, arg2: typeof var3, arg3: typeof var4) => void) &
            typeof WorldSwitcher_.method_21
    )(Client, var2, var3, var4);
    (ClientError.method_21 as ((arg0: typeof Client, arg1: number, arg2: number, arg3: unknown) => void) & typeof ClientError.method_21)(
        Client,
        field_7195,
        field_7196,
        GameShell.method_138().method_82()
    );
    if (!method_5428()) {
        return false;
    }
    {
        field_7204 = ClientOptions();
    }
    field_7205 = new HostPlatformStats({});
    Js5Archive.method_467(field_7204.field_1869.getValue());
    const var5 =
        8 +
        (Packet.method_205 as ((arg0: unknown) => number) & typeof Packet.method_205)(
            (ClientParameters.field_3593 as { id: number; name: string } & { value: { length: number } }).value
        );
    if (isNaN(var5)) {
        throw new Error('50 ' + (ClientParameters.field_3593 as { id: number; name: string } & { value: string }).value);
    }
    const var6 = new Packet(var5 + 2);
    var6.method_210(LoginProt.field_3338.field_105);
    var6.method_210(var5);
    var6.method_214(field_7195);
    var6.method_214(field_7196);
    var6.method_221((ClientParameters.field_3593 as { id: number; name: string } & { value: string }).value);
    let var7 = (ClientParameters.field_2698.value as { domain$0: unknown }).domain$0;
    const var8 = (ClientParameters.field_3965 as { id: number; name: string } & { value: unknown }).value;
    if (var8 !== '') {
        var7 += '-' + var8;
    }
    const var9 = true ? var4.method_2568() : {};
    Js5ResourceProvider.method_21(
        var7,
        var2.method_3676(),
        var9,
        ClientParameters.field_2698.value,
        var6.getData(),
        Js5ResourceGroups.field_4306.length,
        Js5Archive,
        ClientParameters.field_2699.value
    );
    Client.field_3692 = (
        Js5Preloader as ((arg0: typeof Js5ResourceProvider, arg1: typeof Js5Archive) => Js5Preloader) & typeof Js5Preloader
    )(Js5ResourceProvider, Js5Archive);
    field_7202 = (PlayerVarDomain as ((arg0: unknown) => PlayerVarDomain) & typeof PlayerVarDomain)({
        field_1946: ConfigProvider
    });
    (QuickChatManager.method_21 as ((arg0: typeof ConfigProvider) => void) & typeof QuickChatManager.method_21)(ConfigProvider);
    const var10 = (
        globalThis as typeof globalThis & {
            // 831 obf: bootstrap._kmu
            field_93: boolean;
            // 831 obf: bootstrap._kmv
            field_94: boolean;
        }
    ).field_94;
    (
        ConfigProvider.method_21 as ((
            arg0: typeof Js5ResourceProvider,
            arg1: unknown,
            arg2: unknown,
            arg3: boolean,
            arg4: typeof field_7202,
            arg5: undefined,
            arg6: boolean,
            arg7: typeof QuickChatManager,
            arg8: boolean
        ) => void) &
            typeof ConfigProvider.method_21
    )(
        Js5ResourceProvider,
        ClientParameters.field_2699.value,
        ClientParameters.field_2698.value,
        false,
        field_7202,
        undefined,
        var10,
        QuickChatManager,
        var10
    );
    {
        (
            AssetBuilder.method_21 as ((arg0: typeof Js5ResourceProvider, arg1: typeof ConfigProvider) => void) &
                typeof AssetBuilder.method_21
        )(Js5ResourceProvider, ConfigProvider);
        Client.field_3837 = new AssetBuilder2(Js5ResourceProvider, ConfigProvider, 2, 0, 20, 100);
    }
    {
        field_7206 = document.getElementById(arg3 as string);
        const displayOptions = new URLSearchParams(location.search);
        const ssaa = displayOptions.get('ssaa');
        {
            Client.field_936 = RT7Core;
            (RT7Core.method_21 as ((arg0: unknown) => void) & typeof RT7Core.method_21)({
                canvasContainerElementID: arg2,
                canvasElementID: arg3,
                field_1533: false,
                antialias: false,
                supersampling: ssaa === '2' ? true : ssaa === '1' || ssaa === '0' ? false : undefined,
                js5ResourceProvider: Js5ResourceProvider,
                field_1333: Js5Archive.field_1064,
                field_1334: Js5Archive.field_1089,
                field_1529: Js5Archive.field_1063,
                field_1335: Js5Archive.JS5_SPRITES,
                field_1530: Js5Archive.field_1059,
                field_3130: Js5Archive.field_1058,
                field_1250: Js5Archive.field_1079,
                field_1167: Js5Archive.field_1082,
                field_1487: Js5Archive.field_1080,
                field_1488: 0,
                field_1489: 1,
                field_1024: true,
                field_1025: ShaderPreloadList,
                field_1026: field_7204.method_1430(),
                field_1532: Client.method_4024
            });
            if (displayOptions.get('webgpu') !== '0') {
                upscaler = new SharpUpscaler(field_7206 as HTMLCanvasElement);
            }
        }
        const var11 = (
            globalThis as typeof globalThis & {
                // 831 obf: bootstrap._kmu
                field_93: boolean;
                // 831 obf: bootstrap._kmv
                field_94: boolean;
            }
        ).field_93;
        FontProvider.method_21(Js5ResourceProvider, !var11);
        FontRenderer.method_21(Client.field_936.field_1543 as class_3);
        SceneManager.method_21(Js5ResourceProvider, RT7Core, ConfigProvider, AssetBuilder, Client.field_3837, field_7194, field_7204);
        JavascriptFunction.method_88(JavascriptFunction.field_493, [
            Client.field_936.getCanvasWidth(),
            Client.field_936.getCanvasHeight(),
            LockedClientOption.method_1383(),
            LockedClientOption.getMaxScreenSizeValue()
        ]);
    }
    InventoryManager.method_21(ConfigProvider);
    (AccountCreationManager.method_21 as ((arg0: typeof Client) => void) & typeof AccountCreationManager.method_21)(Client);
    (LoginManager.method_21 as ((arg0: typeof Client) => void) & typeof LoginManager.method_21)(Client);
    ClientScriptHelpers.method_21(Client);
    ConnectionManager.method_21(Client);
    AccountAppealLogin.method_21();
    ChatHistory.method_21(Client);
    ClanManager.method_21(Client);
    (FriendChatManager.method_21 as ((arg0: typeof Client) => void) & typeof FriendChatManager.method_21)(Client);
    (RelationshipManager.method_21 as ((arg0: typeof Client) => void) & typeof RelationshipManager.method_21)(Client);
    class_15.method_21(Client);
    (DelayedStateChange.method_21 as ((arg0: typeof Client) => void) & typeof DelayedStateChange.method_21)(Client);
    (PlayerList.method_21 as ((arg0: typeof Client) => void) & typeof PlayerList.method_21)(Client);
    {
        (ClientWatch.method_21 as ((arg0: typeof Client) => void) & typeof ClientWatch.method_21)(Client);
        (MiniMenu.method_21 as ((arg0: typeof Client) => void) & typeof MiniMenu.method_21)(Client);
        (NPCList.method_21 as ((arg0: typeof Client) => void) & typeof NPCList.method_21)(Client);
        (HintTrailList.method_21 as ((arg0: typeof Client) => void) & typeof HintTrailList.method_21)(Client);
        (HintArrowList.method_21 as ((arg0: typeof Client) => void) & typeof HintArrowList.method_21)(Client);
        (ProjectileList.method_21 as ((arg0: typeof Client) => void) & typeof ProjectileList.method_21)(Client);
        (SpotAnimationList.method_21 as ((arg0: typeof Client) => void) & typeof SpotAnimationList.method_21)(Client);
        (MinimapOverlay.method_21 as ((arg0: typeof Client) => void) & typeof MinimapOverlay.method_21)(Client);
        (MainLogicManager.method_21 as ((arg0: typeof Client) => void) & typeof MainLogicManager.method_21)(Client);
        (EntityOverlay.method_21 as ((arg0: typeof Client) => void) & typeof EntityOverlay.method_21)(Client);
        (MapOverlayManager.method_21 as ((arg0: typeof Client) => void) & typeof MapOverlayManager.method_21)(Client);
        (RS2ClientConsole.method_21 as ((arg0: typeof Client) => void) & typeof RS2ClientConsole.method_21)(Client);
        (ClientDebugOverlay.method_21 as ((arg0: typeof Client) => void) & typeof ClientDebugOverlay.method_21)(Client);
        ClientDebugTopBar.method_21(Client);
        (InterfaceManager.method_21 as ((arg0: typeof Client) => void) & typeof InterfaceManager.method_21)(Client);
        (ClientDraw2D.method_21 as ((arg0: typeof Client) => void) & typeof ClientDraw2D.method_21)(Client);
        (PlayerGroupManager.method_21 as ((arg0: typeof Client) => void) & typeof PlayerGroupManager.method_21)(Client);
        Client.field_2377 = field_7192.field_2377 = ObjStackList(Client);
        Client.field_2411 = field_7192.field_2411 = (
            LocationRequestPendingList as ((arg0: typeof Client) => ReturnType<typeof LocationRequestPendingList>) &
                typeof LocationRequestPendingList
        )(Client);
        (GameActivityOverlay.method_21 as ((arg0: typeof Client) => void) & typeof GameActivityOverlay.method_21)(Client);
    }
    class_133.method_21(Js5ResourceProvider, Js5Archive.field_1065, 'huffman');
    (GameStateManager.method_21 as ((arg0: typeof Client) => void) & typeof GameStateManager.method_21)(Client);
    (field_7205.method_21 as ((arg0: typeof Client) => void) & typeof field_7205.method_21)(Client);
    (ScriptRunner.method_21 as ((arg0: typeof Client) => void) & typeof ScriptRunner.method_21)(Client);
    {
        if (!class_100.field_4064) {
            SoundSystem.method_21(100, 3145728, field_7204, Client.method_4025, Client.method_4026);
        }
        Js5Archive.method_474((): void => {
            SoundSystem.method_1471((Js5Archive.field_1090.method_466() ?? 0) > 0);
        });
    }
    field_7197 = new UID(LocalStoragePath.method_61('player'));
    field_7197.method_3177();
    return true;
};

// 831 obf: bootstrap.ln._cry
Object.defineProperty(Client, 'method_4025', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_3318 === undefined) {
            return;
        }
        const var1 = Client.field_3318.method_3069();
        if (var1 !== undefined) {
            const var2 = var1.method_2384(ClientProt.field_3260);
            (var2.packet as { method_214: (arg0: {} | null) => void }).method_214(arg0);
            var1.method_2385(var2);
        }
    }
});

// 831 obf: bootstrap.ln._csa
Object.defineProperty(Client, 'method_4026', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_3318 === undefined) {
            return;
        }
        const var1 = Client.field_3318.method_2754();
        if (var1 !== undefined) {
            const var2 = var1.method_2384(ClientProt.field_3259);
            (var2.packet as { method_214: (arg0: {} | null) => void }).method_214(arg0);
            var1.method_2385(var2);
        }
    }
});
// 831 obf: bootstrap.ln.n
const field_7207 = 2048;
// 831 obf: bootstrap.ln.a
const field_7208 = 221;
// 831 obf: bootstrap.ln.u
const field_7209 = 251;

// 831 obf: bootstrap.ln.v
method_5428 = (): boolean => {
    let var1 = false;
    let var2 = '';
    {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebGLSupported: () => unknown }).isWebGLSupported()) {
            method_5429('webgl');
            return false;
        }
        const var3 = (GameShell.method_137() as { webGL: unknown }).webGL;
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
        method_5429('hardware', var2);
        return false;
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.field_2966.id + ',';
    }
    {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isRequestAnimationFrameSupported: () => unknown }).isRequestAnimationFrameSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_2965.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_2968.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_2967.id + ',';
        }
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_2969.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobSupported: () => unknown }).isBlobSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobBuilderSupported: () => unknown }).isBlobBuilderSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_2971.id + ',';
        }
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isLocalStorageSupported: () => unknown }).isLocalStorageSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.field_2972.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isSessionStorageSupported: () => unknown }).isSessionStorageSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.field_2973.id + ',';
    }
    if (var1) {
        var2 += '&ct=' + field_7198;
        method_5429('html5', var2);
    }
    return !var1;
};

// 831 obf: bootstrap.ln._csc
Client.method_3882 = (arg0: string, arg1?: string): void => {
    const var1 = WorldSwitcher_.method_2567();
    field_7193 = (var1 as typeof var1 & { method_2568: () => string }).method_2568() + '/error_game_' + arg0 + '.ws';
    if (arg1 !== undefined) {
        field_7193 += '?' + arg1;
    }
};
// 831 obf: bootstrap.ln.y
method_5429 = Client.method_3882;

// 831 obf: bootstrap.ln._csd
Client.method_4024 = (): void => {
    upscaler?.destroy();
    upscaler = undefined;
    Client.method_3882('webgl_context');
    GameShell.method_123();
};

// 831 obf: bootstrap.ln._sg
Client.method_434 = (): void => {
    {
        RT7Core.method_1111();
    }
    GameStateManager.method_434();
};

// 831 obf: bootstrap.ln._iv
Client.mainDraw = (): void => {
    {
        RT7Core.method_1111();
        GameActivityOverlay.mainDraw();
        upscaler?.present();
        if (firstLoginFrame && Client.getMainState() === ClientState.LOGINSCREEN && !GraphicsAutoSetup.isAutoSetupRunning() && !ShaderManager.isPreloadingShaders() && !ShaderManager.isShaderDeferred()) {
            firstLoginFrame = false;
            Client.method_3929()?.dispatchEvent(new CustomEvent('clientready', { bubbles: true }));
        }
    }
};

// 831 obf: bootstrap.ln._cse
Client.method_3866 = (): void => {
    {
        upscaler?.destroy();
        upscaler = undefined;
        SoundManager.closeAudio();
        ClientDebugTopBar.method_3866();
        RT7Core.resetPool();
    }
    Js5ResourceProvider.resetPool();
    let var1 = field_7193;
    if (var1 === undefined) {
        if (GameShell.method_124()) {
            const var2 = GameShell.method_138();
            if (var2 !== undefined) {
                var1 = (var2 as typeof var2 & { method_84: () => string | undefined }).method_84();
            }
            if (var1 === undefined) {
                var1 = WebPage.method_2568();
            }
        }
    }
    if (var1 !== undefined) {
        window.onbeforeunload = null;
        window.location = var1 as string & Location;
    }
};
