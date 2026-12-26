import type { class_130 } from './jagex7/unidentified/class_130';
import type { class_26 } from './jagex7/unidentified/class_26';
import { SharpUpscaler } from './host/SharpUpscaler';
import { SoundManager } from './jagex7/audio/SoundManager';
import { Packet } from './jagex7/bytepacking/Packet';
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
import { WorldSwitcher } from './jagex7/client/login/WorldSwitcher';
import { MiniMenu } from './jagex7/client/minimenu/MiniMenu';
import { ConnectionManager } from './jagex7/client/network/ConnectionManager';
import { ClanManager } from './jagex7/client/network/packethandlers/ClanManager';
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
import { InventoryManager } from './jagex7/game/runetek5/inventories/InventoryManager';
import { ClientProt } from './jagex7/game/runetek5/network/protocol/ClientProt';
import { LoginProt } from './jagex7/game/runetek5/network/protocol/LoginProt';
import { SceneManager } from './jagex7/game/runetek5/scene/SceneManager';
import { HostPlatformStats } from './jagex7/game/shared/framework/logging/HostPlatformStats';
import { CoordGrid } from './jagex7/game/shared/movement/CoordGrid';
import { DummyRT7Core } from './jagex7/graphics/runetek7/DummyRT7Core';
import { RT7Core } from './jagex7/graphics/runetek7/RT7Core';
import { FontRenderer } from './jagex7/graphics/runetek7/fonts/FontRenderer';
import { ShaderManager } from './jagex7/graphics/runetek7/materials/shaders/ShaderManager';
import { ShaderPreloadList } from './jagex7/graphics/runetek7/materials/shaders/ShaderPreloadList';
import { LocalStoragePath } from './jagex7/hal/paths/LocalStoragePath';
import { WebGLSupportQuery } from './jagex7/hal/render/WebGLSupportQuery';
import { Js5Preloader } from './jagex7/js5/Js5Preloader';
import { Js5ResourceProvider } from './jagex7/js5/Js5ResourceProvider';
import { class_8 } from './jagex7/unidentified/class_8';
import { class_23 } from './jagex7/unidentified/class_23';
import { class_157 } from './jagex7/unidentified/class_157';
import { class_103 } from './jagex7/unidentified/class_103';
import { class_101 } from './jagex7/unidentified/class_101';
import { class_89 } from './jagex7/unidentified/class_89';
import { class_140 } from './jagex7/unidentified/class_140';
import { class_9 } from './jagex7/unidentified/class_9';
import { class_81 } from './jagex7/unidentified/class_81';

// 783 obf: bootstrap.buc.j
let field_6753: boolean;
// 783 obf: bootstrap.buc.d
let field_6754: {
    // 783 obf: bootstrap.clientParameters
    clientParameters: {
        method_3890: (arg0: unknown) => unknown;
        method_3066: (arg0: unknown) => unknown;
        field_3377: { value: unknown };
        field_2268: { value: unknown };
        field_3376: { value: unknown };
        field_3366: { value: unknown };
        field_2270: { value: unknown };
        field_3375: { value: unknown };
        field_3380: { value: unknown };
        field_3360: { value: unknown };
        field_3363: { value: unknown };
        field_3364: { value: unknown };
        field_3378: { value: unknown };
        field_3379: { value: unknown };
        field_3222: { value: unknown };
        field_2271: { value: unknown };
    };
    // 783 obf: bootstrap._ckf
    field_2703: typeof MiniMenu;
    // 783 obf: bootstrap._ckj
    field_1694: { method_1: (arg0: unknown) => unknown };
    // 783 obf: bootstrap._ckm
    field_3224: typeof WorldSwitcher;
    // 783 obf: bootstrap._of
    field_2840: typeof ScriptRunner;
    // 783 obf: bootstrap._ckq
    field_3742: typeof ClientScriptHelpers;
    // 783 obf: bootstrap._cks
    field_3074: typeof AccountCreationManager;
    // 783 obf: bootstrap._chp
    field_2675: typeof LoginManager;
    // 783 obf: bootstrap._cky
    field_4086: { method_1: () => unknown };
    // 783 obf: bootstrap._clb
    field_2649: { method_1: (arg0: unknown) => unknown; method_2258: () => unknown; method_2620: () => unknown };
    // 783 obf: bootstrap._cld
    field_2676: typeof ChatHistory;
    // 783 obf: bootstrap._bwe
    field_3693: typeof QuickChatManager;
    // 783 obf: bootstrap._clh
    field_3226: typeof ClanManager;
    // 783 obf: bootstrap._clj
    field_3225: typeof class_9;
    // 783 obf: bootstrap._cln
    field_2998: typeof RelationshipManager;
    // 783 obf: bootstrap._clr
    field_3743: typeof class_101;
    // 783 obf: bootstrap._clv
    field_3073: typeof ClientWatch;
    // 783 obf: bootstrap._clx
    field_2702: typeof PlayerList;
    // 783 obf: bootstrap._od
    field_2701: typeof NPCList;
    // 783 obf: bootstrap._cmc
    field_3234: typeof ProjectileList;
    // 783 obf: bootstrap._cmh
    field_3000: typeof SpotAnimationList;
    // 783 obf: bootstrap._cmk
    field_3510: typeof HintTrailList;
    // 783 obf: bootstrap._cmn
    field_3509: typeof HintArrowList;
    // 783 obf: bootstrap._cmp
    field_2236: typeof DelayedStateChange;
    // 783 obf: bootstrap._cmr
    field_3051: typeof MinimapOverlay;
    // 783 obf: bootstrap._cmu
    field_1691: typeof MainLogicManager;
    // 783 obf: bootstrap._cmw
    field_3050: typeof RS2ClientConsole;
    // 783 obf: bootstrap._cmz
    field_2678: typeof ClientDebugOverlay;
    // 783 obf: bootstrap._cnb
    field_2679: { method_1: (arg0: unknown) => unknown; method_3798: () => unknown };
    // 783 obf: bootstrap._cnf
    field_3692: typeof class_103;
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;
    // 783 obf: bootstrap._cnk
    field_4109: { method_1: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 783 obf: bootstrap._cnn
    field_3133: typeof class_81;
    // 783 obf: bootstrap._cnr
    field_3075: typeof MapOverlayManager;
    // 783 obf: bootstrap._cpo
    field_3554: unknown;
    // 783 obf: bootstrap._cpq
    field_3233: unknown;
};
// 783 obf: bootstrap.buc.u
let method_5194: (arg0: boolean) => boolean;
// 783 obf: bootstrap.buc.h
let method_5195: (arg0: string, arg1?: string) => void;

// 783 obf: bootstrap.buc.s
let field_6755: string | undefined = undefined;
// 783 obf: bootstrap.buc.v
let field_6756 = 0x52694d2b;

// 783 obf: bootstrap.buc.q
let field_6757: number;

// 783 obf: bootstrap.buc.r
let field_6758: number;

// 783 obf: bootstrap.buc.e
let field_6759: UID;

// 783 obf: bootstrap.buc.b
let field_6760: number = ClientState.STARTUP;
// 783 mapped synthetic binding
let firstLoginFrame = true;
// 783 mapped synthetic binding
let upscaler: SharpUpscaler | undefined;

// 783 obf: bootstrap.buc.f
let field_6761:
    | {
          // 783 obf: bootstrap._ieu
          method_1748: () => { method_2250: (arg0: CoordGrid | undefined, arg1: boolean) => void };
      }
    | undefined = undefined;

// 783 obf: bootstrap.buc.o
let field_6762: PlayerVarDomain | null = null;
// 783 obf: bootstrap.buc.k
// 783 obf: bootstrap.buc
export class Client {
    private constructor() {}

    // 783 obf: bootstrap.buc._ciu
    static method_2251(): number {
        return field_6756;
    }

    // 783 obf: bootstrap.buc._ciw
    static method_365(): number {
        return field_6757;
    }

    // 783 obf: bootstrap.buc._cix
    static method_366(): number {
        return field_6758;
    }

    // 783 obf: bootstrap.buc._ciz
    static method_2849(): UID {
        return field_6759;
    }

    // 783 obf: bootstrap.buc._cjb
    static getMainState(): number {
        return field_6760;
    }

    // 783 obf: bootstrap.buc._cjc
    static method_2668(arg0?: number): undefined {
        if (arg0 === undefined) {
            throw new Error('951 ');
        }
        if (arg0 === field_6760) {
            return;
        }
        for (const var1 in field_6754) {
            const var2 = (field_6754 as typeof field_6754 & Record<string, unknown>)[var1];
            if ((var2 as { method_2501: unknown }).method_2501 !== undefined) {
                (var2 as { method_2501: (arg0: number, arg1: number, arg2: boolean) => void }).method_2501(field_6760, arg0, field_6753);
            }
        }
        field_6760 = arg0;
    }

    // 783 obf: bootstrap.buc._cjd
    static method_1744(): { method_1748: () => { method_2250: unknown } } | undefined {
        return field_6761;
    }

    // 783 obf: bootstrap.buc._cje
    static method_2853(arg0: {
        // 783 obf: bootstrap._ieu
        method_1748: () => { method_2250: (arg0: CoordGrid | undefined, arg1: boolean) => void };
    }): void {
        field_6761 = arg0;
    }

    // 783 obf: bootstrap.buc._pz
    static method_1837(): PlayerVarDomain | null {
        return field_6762;
    }

    // 783 obf: bootstrap.buc._cjg
    static field_3076: unknown;

    // 783 obf: bootstrap.buc._cji
    static method_2649: () => unknown;

    // 783 obf: bootstrap.buc._cjk
    static method_2854: (arg0: unknown) => void;

    // 783 obf: bootstrap.buc._cjm
    static method_2116: () => {
        field_1605: { getValue: () => unknown };
        field_1614: { getValue: () => unknown };
        field_1620: { getValue: () => unknown };
        field_1607: { getValue: () => unknown };
        field_1629: { getValue: () => unknown };
        method_1590: () => unknown;
    } | null;

    // 783 obf: bootstrap.buc._cjn
    static method_2851: () => unknown;

    // 783 obf: bootstrap.buc._cjo
    static method_3565: () => HTMLElement | null;

    // 783 obf: bootstrap.buc._cjq
    static method_3023: () => boolean;

    // 783 obf: bootstrap.buc._cjs
    static method_2660: () => boolean;

    // 783 obf: bootstrap.buc._bi
    static js5ResourceProvider: typeof Js5ResourceProvider;

    // 783 obf: bootstrap.buc._ie
    static field_2052: typeof ConfigProvider;

    // 783 obf: bootstrap.buc._cju
    static field_2517: typeof AssetBuilder;

    // 783 obf: bootstrap.buc._cjv
    static field_3663: AssetBuilder2 | undefined;

    // 783 obf: bootstrap.buc._cjx
    static field_2677: typeof FontProvider;

    // 783 obf: bootstrap.buc._cjz
    static sceneManager: typeof SceneManager;

    // 783 obf: bootstrap.buc._cka
    static field_3703: typeof EntityOverlay;

    // 783 obf: bootstrap.buc._ckb
    static field_3046: {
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

    // 783 obf: bootstrap.buc.clientParameters
    static clientParameters: { field_3222: { value: unknown } };

    // 783 obf: bootstrap.buc._ckf
    static field_2703: typeof MiniMenu;

    // 783 obf: bootstrap.buc._ckj
    static field_1694: typeof InterfaceManager;

    // 783 obf: bootstrap.buc._ckm
    static field_3224: typeof WorldSwitcher;

    // 783 obf: bootstrap.buc._of
    static field_2840: typeof ScriptRunner;

    // 783 obf: bootstrap.buc._ckq
    static field_3742: typeof ClientScriptHelpers;

    // 783 obf: bootstrap.buc._cks
    static field_3074: typeof AccountCreationManager;

    // 783 obf: bootstrap.buc._chp
    static field_2675: typeof LoginManager;

    // 783 obf: bootstrap.buc._cky
    static field_4086: { method_1: () => void };

    // 783 obf: bootstrap.buc._clb
    static field_2649: {
        method_2258: () => { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void };
        method_2620: () => { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void };
    };

    // 783 obf: bootstrap.buc._cld
    static field_2676: typeof ChatHistory;

    // 783 obf: bootstrap.buc._bwe
    static field_3693: typeof QuickChatManager;

    // 783 obf: bootstrap.buc._clh
    static field_3226: typeof ClanManager;

    // 783 obf: bootstrap.buc._clj
    static field_3225: typeof class_9;

    // 783 obf: bootstrap.buc._cln
    static field_2998: typeof RelationshipManager;

    // 783 obf: bootstrap.buc._clr
    static field_3743: typeof class_101;

    // 783 obf: bootstrap.buc._clv
    static field_3073: typeof ClientWatch;

    // 783 obf: bootstrap.buc._clx
    static field_2702: typeof PlayerList;

    // 783 obf: bootstrap.buc._od
    static field_2701: typeof NPCList;

    // 783 obf: bootstrap.buc._cmc
    static field_3234: typeof ProjectileList;

    // 783 obf: bootstrap.buc._cmh
    static field_3000: typeof SpotAnimationList;

    // 783 obf: bootstrap.buc._cmk
    static field_3510: typeof HintTrailList;

    // 783 obf: bootstrap.buc._cmn
    static field_3509: typeof HintArrowList;

    // 783 obf: bootstrap.buc._cmp
    static field_2236: typeof DelayedStateChange;

    // 783 obf: bootstrap.buc._cmr
    static field_3051: typeof MinimapOverlay;

    // 783 obf: bootstrap.buc._cmu
    static field_1691: typeof MainLogicManager;

    // 783 obf: bootstrap.buc._cmw
    static field_3050: typeof RS2ClientConsole;

    // 783 obf: bootstrap.buc._cmz
    static field_2678: typeof ClientDebugOverlay;

    // 783 obf: bootstrap.buc._cnb
    static field_2679: typeof ClientDebugTopBar;

    // 783 obf: bootstrap.buc._cnf
    static field_3692: typeof class_103;

    // 783 obf: bootstrap.buc._bwm
    static field_1693: typeof GameStateManager;

    // 783 obf: bootstrap.buc._cnk
    static field_4109: { method_1: (arg0: unknown) => void; mainDraw: () => void };

    // 783 obf: bootstrap.buc._cnn
    static field_3133: typeof class_81;

    // 783 obf: bootstrap.buc._cnr
    static field_3075: typeof MapOverlayManager;

    // 783 obf: bootstrap.buc._cnu
    static method_3880: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap.buc._bh
    static field_159: { getCanvasWidth: () => number; getCanvasHeight: () => number; field_215: unknown };

    // 783 obf: bootstrap.buc._cnv
    static method_3886: (arg0: class_26) => void;

    // 783 obf: bootstrap.buc._bg
    static method_1: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => boolean;

    // 783 obf: bootstrap.buc._cod
    static field_3072: Js5Preloader;

    // 783 obf: bootstrap.buc._cpx
    static method_3887: () => void;

    // 783 obf: bootstrap.buc._cps
    static method_3888: (arg0?: unknown) => undefined;

    // 783 obf: bootstrap.buc._cpt
    static method_3889: (arg0?: unknown) => undefined;

    // 783 obf: bootstrap.buc._cpo
    static field_3554: unknown;

    // 783 obf: bootstrap.buc._cpq
    static field_3233: unknown;

    // 783 obf: bootstrap.buc._cpv
    static method_2662: (arg0: string, arg1?: string) => void;

    // 783 obf: bootstrap.buc._rq
    static method_698: () => void;

    // 783 obf: bootstrap.buc._io
    static mainDraw: () => void;

    // 783 obf: bootstrap.buc._cpz
    static method_3798: () => void;
}
// 783 obf: bootstrap.buc._cjg
Client.field_3076 = undefined;

// 783 obf: bootstrap.buc._cji
Client.method_2649 = () => {
    return Client.field_3076;
};

// 783 obf: bootstrap.buc._cjk
Client.method_2854 = (arg0: unknown): void => {
    Client.field_3076 = arg0;
};
// 783 obf: bootstrap.buc.m
let field_6764: ClientOptions | null = null;

// 783 obf: bootstrap.buc._cjm
Client.method_2116 = () => field_6764;
// 783 obf: bootstrap.buc.c
let field_6765: HostPlatformStats | null = null;

// 783 obf: bootstrap.buc._cjn
Client.method_2851 = () => field_6765;
// 783 obf: bootstrap.buc.g
let field_6766: HTMLElement | null = null;

// 783 obf: bootstrap.buc._cjo
Client.method_3565 = () => field_6766;
// 783 obf: bootstrap.buc.j
field_6753 = true;

// 783 obf: bootstrap.buc._cjq
Client.method_3023 = (): boolean => field_6753;
// 783 obf: bootstrap.buc.i
let field_6767 = true;

// 783 obf: bootstrap.buc._cjs
Client.method_2660 = (): boolean => field_6767;
// 783 obf: bootstrap.buc._bi
Client.js5ResourceProvider = Js5ResourceProvider;
// 783 obf: bootstrap.buc._ie
Client.field_2052 = ConfigProvider;
// 783 obf: bootstrap.buc._cju
Client.field_2517 = AssetBuilder;
// 783 obf: bootstrap.buc._cjv
Client.field_3663 = undefined;
// 783 obf: bootstrap.buc._cjx
Client.field_2677 = FontProvider;
// 783 obf: bootstrap.buc._cjz
Client.sceneManager = SceneManager;
// 783 obf: bootstrap.buc._cka
Client.field_3703 = EntityOverlay;
// 783 obf: bootstrap.buc._ckb
Client.field_3046 = InventoryManager;
// 783 obf: bootstrap.buc.d
field_6754 = {} as {
    // 783 obf: bootstrap.clientParameters
    clientParameters: {
        method_3890: (arg0: unknown) => unknown;
        method_3066: (arg0: unknown) => unknown;
        field_3377: { value: unknown };
        field_2268: { value: unknown };
        field_3376: { value: unknown };
        field_3366: { value: unknown };
        field_2270: { value: unknown };
        field_3375: { value: unknown };
        field_3380: { value: unknown };
        field_3360: { value: unknown };
        field_3363: { value: unknown };
        field_3364: { value: unknown };
        field_3378: { value: unknown };
        field_3379: { value: unknown };
        field_3222: { value: unknown };
        field_2271: { value: unknown };
    };
    // 783 obf: bootstrap._ckf
    field_2703: typeof MiniMenu;
    // 783 obf: bootstrap._ckj
    field_1694: { method_1: (arg0: unknown) => unknown };
    // 783 obf: bootstrap._ckm
    field_3224: typeof WorldSwitcher;
    // 783 obf: bootstrap._of
    field_2840: typeof ScriptRunner;
    // 783 obf: bootstrap._ckq
    field_3742: typeof ClientScriptHelpers;
    // 783 obf: bootstrap._cks
    field_3074: typeof AccountCreationManager;
    // 783 obf: bootstrap._chp
    field_2675: typeof LoginManager;
    // 783 obf: bootstrap._cky
    field_4086: { method_1: () => unknown };
    // 783 obf: bootstrap._clb
    field_2649: { method_1: (arg0: unknown) => unknown; method_2258: () => unknown; method_2620: () => unknown };
    // 783 obf: bootstrap._cld
    field_2676: typeof ChatHistory;
    // 783 obf: bootstrap._bwe
    field_3693: typeof QuickChatManager;
    // 783 obf: bootstrap._clh
    field_3226: typeof ClanManager;
    // 783 obf: bootstrap._clj
    field_3225: typeof class_9;
    // 783 obf: bootstrap._cln
    field_2998: typeof RelationshipManager;
    // 783 obf: bootstrap._clr
    field_3743: typeof class_101;
    // 783 obf: bootstrap._clv
    field_3073: typeof ClientWatch;
    // 783 obf: bootstrap._clx
    field_2702: typeof PlayerList;
    // 783 obf: bootstrap._od
    field_2701: typeof NPCList;
    // 783 obf: bootstrap._cmc
    field_3234: typeof ProjectileList;
    // 783 obf: bootstrap._cmh
    field_3000: typeof SpotAnimationList;
    // 783 obf: bootstrap._cmk
    field_3510: typeof HintTrailList;
    // 783 obf: bootstrap._cmn
    field_3509: typeof HintArrowList;
    // 783 obf: bootstrap._cmp
    field_2236: typeof DelayedStateChange;
    // 783 obf: bootstrap._cmr
    field_3051: typeof MinimapOverlay;
    // 783 obf: bootstrap._cmu
    field_1691: typeof MainLogicManager;
    // 783 obf: bootstrap._cmw
    field_3050: typeof RS2ClientConsole;
    // 783 obf: bootstrap._cmz
    field_2678: typeof ClientDebugOverlay;
    // 783 obf: bootstrap._cnb
    field_2679: { method_1: (arg0: unknown) => unknown; method_3798: () => unknown };
    // 783 obf: bootstrap._cnf
    field_3692: typeof class_103;
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;
    // 783 obf: bootstrap._cnk
    field_4109: { method_1: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 783 obf: bootstrap._cnn
    field_3133: typeof class_81;
    // 783 obf: bootstrap._cnr
    field_3075: typeof MapOverlayManager;
    // 783 obf: bootstrap._cpo
    field_3554: unknown;
    // 783 obf: bootstrap._cpq
    field_3233: unknown;
};
// 783 obf: bootstrap.buc.clientParameters
(Client.clientParameters as { field_3222: { value: unknown } } | typeof class_157) = (field_6754.clientParameters as
    typeof field_6754.clientParameters | typeof class_157) = class_157;
// 783 obf: bootstrap.buc._ckf
Client.field_2703 = field_6754.field_2703 = MiniMenu;
// 783 obf: bootstrap.buc._ckj
Client.field_1694 = (field_6754.field_1694 as { method_1: (arg0: unknown) => unknown } | typeof InterfaceManager) = InterfaceManager;
// 783 obf: bootstrap.buc._ckm
Client.field_3224 = field_6754.field_3224 = WorldSwitcher;
// 783 obf: bootstrap.buc._of
Client.field_2840 = field_6754.field_2840 = ScriptRunner;
// 783 obf: bootstrap.buc._ckq
Client.field_3742 = field_6754.field_3742 = ClientScriptHelpers;
// 783 obf: bootstrap.buc._cks
Client.field_3074 = field_6754.field_3074 = AccountCreationManager;
// 783 obf: bootstrap.buc._chp
Client.field_2675 = field_6754.field_2675 = LoginManager;
// 783 obf: bootstrap.buc._cky
Client.field_4086 = field_6754.field_4086 = AccountAppealLogin;
// 783 obf: bootstrap.buc._clb
(Client.field_2649 as
    | {
          method_2258: () => { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void };
          method_2620: () => { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void };
      }
    | typeof ConnectionManager) = (field_6754.field_2649 as
    { method_1: (arg0: unknown) => unknown; method_2258: () => unknown; method_2620: () => unknown } | typeof ConnectionManager) =
    ConnectionManager;
// 783 obf: bootstrap.buc._cld
Client.field_2676 = field_6754.field_2676 = ChatHistory;
// 783 obf: bootstrap.buc._bwe
Client.field_3693 = field_6754.field_3693 = QuickChatManager;
// 783 obf: bootstrap.buc._clh
Client.field_3226 = field_6754.field_3226 = ClanManager;
// 783 obf: bootstrap.buc._clj
Client.field_3225 = field_6754.field_3225 = class_9;
// 783 obf: bootstrap.buc._cln
Client.field_2998 = field_6754.field_2998 = RelationshipManager;
// 783 obf: bootstrap.buc._clr
Client.field_3743 = field_6754.field_3743 = class_101;
// 783 obf: bootstrap.buc._clv
Client.field_3073 = field_6754.field_3073 = ClientWatch;
// 783 obf: bootstrap.buc._clx
Client.field_2702 = field_6754.field_2702 = PlayerList;
// 783 obf: bootstrap.buc._od
Client.field_2701 = field_6754.field_2701 = NPCList;
// 783 obf: bootstrap.buc._cmc
Client.field_3234 = field_6754.field_3234 = ProjectileList;
// 783 obf: bootstrap.buc._cmh
Client.field_3000 = field_6754.field_3000 = SpotAnimationList;
// 783 obf: bootstrap.buc._cmk
Client.field_3510 = field_6754.field_3510 = HintTrailList;
// 783 obf: bootstrap.buc._cmn
Client.field_3509 = field_6754.field_3509 = HintArrowList;
// 783 obf: bootstrap.buc._cmp
Client.field_2236 = field_6754.field_2236 = DelayedStateChange;
// 783 obf: bootstrap.buc._cmr
Client.field_3051 = field_6754.field_3051 = MinimapOverlay;
// 783 obf: bootstrap.buc._cmu
Client.field_1691 = field_6754.field_1691 = MainLogicManager;
// 783 obf: bootstrap.buc._cmw
Client.field_3050 = field_6754.field_3050 = RS2ClientConsole;
// 783 obf: bootstrap.buc._cmz
Client.field_2678 = field_6754.field_2678 = ClientDebugOverlay;
// 783 obf: bootstrap.buc._cnb
Client.field_2679 = field_6754.field_2679 = ClientDebugTopBar;
// 783 obf: bootstrap.buc._cnf
Client.field_3692 = field_6754.field_3692 = class_103;
// 783 obf: bootstrap.buc._bwm
Client.field_1693 = field_6754.field_1693 = GameStateManager;
// 783 obf: bootstrap.buc._cnk
Client.field_4109 = field_6754.field_4109 = GameActivityOverlay as { method_1: (arg0: unknown) => void; mainDraw: () => void };
// 783 obf: bootstrap.buc._cnn
Client.field_3133 = field_6754.field_3133 = class_81;
// 783 obf: bootstrap.buc._cnr
Client.field_3075 = field_6754.field_3075 = MapOverlayManager;

// 783 obf: bootstrap.buc._cnu
Client.method_3880 = (arg0: unknown, arg1: unknown): void => {
    let var1 = '- ';
    var1 += '- ';
    let var2: CoordGrid | undefined = undefined;
    if (field_6761 !== undefined) {
        const var3 = field_6761.method_1748();
        if (var3 !== undefined) {
            var2 = new CoordGrid();
            var3.method_2250(var2, false);
        }
    }
    if (var2 !== undefined) {
        var1 += var2.level + ',' + var2.x + ',' + var2.field_1784 + ' ';
    } else {
        var1 += '0,0,0 ';
    }
    var1 +=
        '1 ' +
        field_6764!.field_1605.getValue() +
        ' 1 ' +
        Client.field_159.getCanvasWidth() +
        ',' +
        Client.field_159.getCanvasHeight() +
        ' ';
    var1 += 'true ';
    var1 += field_6764!.field_1614.getValue() + ' ';
    var1 += (field_6764!.field_1620.getValue() === 1) + ' ';
    var1 += 'true ';
    var1 += field_6764!.field_1607.getValue() + ' ';
    var1 += 'true ';
    var1 += 0 + ' ';
    var1 += field_6760 + ' ';
    var1 += -1;
    var1 += ' ';
    if (Client.clientParameters.field_3222.value !== undefined) {
        var1 += Client.clientParameters.field_3222.value;
    } else {
        var1 += ',';
    }
    class_81.method_3885(arg0 as { stack: unknown }, arg1 + '|' + var1);
};

// 783 obf: bootstrap.buc._cnv
Client.method_3886 = (arg0: class_26): void => {
    if ((window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal !== undefined) {
        (class_157 as typeof class_157 & { method_3890: (arg0: object | undefined) => void }).method_3890(
            (window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal
        );
    } else if ((window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated !== undefined) {
        (class_157.method_3066 as ((arg0: Record<string, string> | undefined) => void) & typeof class_157.method_3066)(
            (window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated
        );
    } else {
        throw new Error('952 ');
    }

    arg0.method_347(DiskCacheSizeOption.field_990 * 1024 * 1024);
    arg0.method_349('');
    arg0.method_351((class_157.field_3377 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_353(class_157.field_2268.value);
    arg0.method_357(
        (class_157.field_3376 as { id: number; name: string } & { value: { indexOf: (arg0: string) => number } }).value.indexOf(
            'https://'
        ) !== -1
    );
    arg0.method_361((class_157.field_3366 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_355(class_157.field_2270.value);
    let var1 = 'client';
    const var2 = (class_157.field_3375 as { id: number; name: string } & { value: unknown }).value;
    if (var2 === undefined) {
        throw new Error('953 ');
    }
    if (var2 !== '') {
        var1 += '-' + var2;
    }
    arg0.method_359(var1);
    if ((class_157.field_3380 as { id: number; name: string } & { value: boolean }).value === true) {
        field_6767 = false;
        field_6753 = false;
    }
};

// 783 obf: bootstrap.buc._bg
Client.method_1 = (arg0: number, arg1: number, arg2: unknown, arg3: unknown): boolean => {
    field_6757 = arg0;
    field_6758 = arg1;
    if (class_157.field_2268.value === ModeWhere.field_546) {
        field_6756 = (field_6757 << 8) + field_6758;
    }
    let var1 = (class_157.field_3376 as { id: number; name: string } & { value: unknown }).value;
    var1 = (var1 as { substring: (arg0: unknown) => unknown }).substring((var1 as { indexOf: (arg0: string) => number }).indexOf('//') + 2);
    const var2 = (var1 as { indexOf: (arg0: string) => unknown }).indexOf('/');
    if (var2 !== -1) {
        var1 = (var1 as { substring: (arg0: number, arg1: unknown) => unknown }).substring(0, var2);
    }
    const var3 = (var1 as { indexOf: (arg0: string) => unknown }).indexOf(':');
    if (var3 !== -1) {
        var1 = (var1 as { substring: (arg0: number, arg1: unknown) => unknown }).substring(0, var3);
    }
    const var4 = (class_8 as ((arg0: { worldId: number; field_1730: unknown; method_1754: false }) => class_8) & typeof class_8)({
        worldId: (class_157.field_3360 as { id: number; name: string } & { value: number }).value,
        field_1730: var1,
        method_1754: false
    });
    const var5 = class_8({
        worldId: (class_157.field_3363 as { id: number; name: string } & { value: number }).value,
        field_1730: (class_157.field_3364 as { id: number; name: string } & { value: string }).value,
        method_1754: true
    });
    const var6 = class_8({
        worldId: (class_157.field_3378 as { id: number; name: string } & { value: number }).value,
        field_1730: (class_157.field_3379 as { id: number; name: string } & { value: string }).value,
        method_1754: true
    });
    (
        WorldSwitcher.method_1 as ((arg0: typeof Client, arg1: typeof var4, arg2: typeof var5, arg3: typeof var6) => void) &
            typeof WorldSwitcher.method_1
    )(Client, var4, var5, var6);
    (class_81.method_1 as ((arg0: typeof Client, arg1: number, arg2: number) => void) & typeof class_81.method_1)(
        Client,
        field_6757,
        field_6758
    );
    if (!method_5194(field_6753)) {
        return false;
    }
    field_6764 = ClientOptions();
    field_6765 = new HostPlatformStats({});
    Js5Archive.method_405(field_6764.field_1629.getValue());
    const var7 =
        8 +
        (Packet.method_449 as ((arg0: unknown) => number) & typeof Packet.method_449)(
            (class_157.field_3222 as { id: number; name: string } & { value: { length: number } }).value
        );
    if (isNaN(var7)) {
        throw new Error('954 ' + (class_157.field_3222 as { id: number; name: string } & { value: string }).value);
    }
    const var8 = new Packet(var7 + 2);
    var8.method_454(LoginProt.field_3207.field_2066);
    var8.method_454(var7);
    var8.method_458(field_6757);
    var8.method_458(field_6758);
    var8.method_465((class_157.field_3222 as { id: number; name: string } & { value: string }).value);
    let var9 = (class_157.field_2270.value as { field_1820: unknown }).field_1820;
    const var10 = (class_157.field_3375 as { id: number; name: string } & { value: unknown }).value;
    if (var10 !== '') {
        var9 += '-' + var10;
    }
    Js5ResourceProvider.method_1(
        var9,
        var4.method_1761(),
        var6.method_1760(),
        class_157.field_2270.value,
        var8.getData(),
        class_140.field_4073.length,
        Js5Archive,
        class_157.field_2271.value
    );
    Client.field_3072 = (
        Js5Preloader as ((arg0: typeof Js5ResourceProvider, arg1: typeof Js5Archive) => Js5Preloader) & typeof Js5Preloader
    )(Js5ResourceProvider, Js5Archive);
    field_6762 = (PlayerVarDomain as ((arg0: unknown) => PlayerVarDomain) & typeof PlayerVarDomain)({
        field_2052: ConfigProvider
    });
    (QuickChatManager.method_1 as ((arg0: typeof ConfigProvider) => void) & typeof QuickChatManager.method_1)(ConfigProvider);
    (
        ConfigProvider.method_1 as ((
            arg0: typeof Js5ResourceProvider,
            arg1: unknown,
            arg2: unknown,
            arg3: boolean,
            arg4: typeof field_6762,
            arg5: undefined,
            arg6: boolean,
            arg7: typeof QuickChatManager,
            arg8: boolean
        ) => void) &
            typeof ConfigProvider.method_1
    )(
        Js5ResourceProvider,
        class_157.field_2271.value,
        class_157.field_2270.value,
        false,
        field_6762,
        undefined,
        true,
        QuickChatManager,
        true
    );
    (AssetBuilder.method_1 as ((arg0: typeof Js5ResourceProvider, arg1: typeof ConfigProvider) => void) & typeof AssetBuilder.method_1)(
        Js5ResourceProvider,
        ConfigProvider
    );
    Client.field_3663 = new AssetBuilder2(Js5ResourceProvider, ConfigProvider, 2, 0, 20, 100);
    field_6766 = document.getElementById(arg3 as string);
    const displayOptions = new URLSearchParams(location.search);
    const ssaa = displayOptions.get('ssaa');
    if (field_6753) {
        Client.field_159 = RT7Core;
        (RT7Core.method_1 as ((arg0: unknown) => void) & typeof RT7Core.method_1)({
            canvasContainerElementID: arg2,
            canvasElementID: arg3,
            field_1574: false,
            antialias: false,
            supersampling: ssaa === '2' ? true : ssaa === '1' || ssaa === '0' ? false : undefined,
            js5ResourceProvider: Js5ResourceProvider,
            field_1210: Js5Archive.field_997,
            field_1211: Js5Archive.field_1023,
            field_1570: Js5Archive.field_996,
            field_1212: Js5Archive.JS5_SPRITES,
            field_1571: Js5Archive.field_993,
            field_3767: Js5Archive.field_992,
            field_1568: Js5Archive.field_1024,
            field_1569: Js5Archive.field_1025,
            field_1115: Js5Archive.field_1012,
            field_1274: Js5Archive.field_1015,
            field_1388: Js5Archive.field_1013,
            field_1389: 0,
            field_1390: 1,
            field_913: true,
            field_914: ShaderPreloadList,
            field_915: field_6764.method_1590(),
            field_1573: Client.method_3887
        });
        if (displayOptions.get('webgpu') !== '0') {
            upscaler = new SharpUpscaler(field_6766 as HTMLCanvasElement);
        }
    } else {
        Client.field_159 = DummyRT7Core;
        DummyRT7Core.method_1({
            canvasContainerElementID: arg2,
            canvasElementID: arg3,
            js5ResourceProvider: Js5ResourceProvider
        });
    }
    FontProvider.method_1(Js5ResourceProvider, !field_6753);
    FontRenderer.method_1(Client.field_159.field_215 as class_130);
    SceneManager.method_1(Js5ResourceProvider, RT7Core, ConfigProvider, AssetBuilder, Client.field_3663, field_6756, field_6764);
    InventoryManager.method_1(ConfigProvider);
    JavascriptFunction.method_1749(JavascriptFunction.field_1717, [
        Client.field_159.getCanvasWidth(),
        Client.field_159.getCanvasHeight(),
        LockedClientOption.method_1493(),
        LockedClientOption.getMaxScreenSizeValue()
    ]);
    (MiniMenu.method_1 as ((arg0: typeof Client) => void) & typeof MiniMenu.method_1)(Client);
    (InterfaceManager.method_1 as ((arg0: typeof Client) => void) & typeof InterfaceManager.method_1)(Client);
    (ClientDraw2D.method_1 as ((arg0: typeof Client) => void) & typeof ClientDraw2D.method_1)(Client);
    (AccountCreationManager.method_1 as ((arg0: typeof Client) => void) & typeof AccountCreationManager.method_1)(Client);
    (LoginManager.method_1 as ((arg0: typeof Client) => void) & typeof LoginManager.method_1)(Client);
    ClientScriptHelpers.method_1(Client);
    ConnectionManager.method_1(Client);
    AccountAppealLogin.method_1();
    ChatHistory.method_1(Client);
    ClanManager.method_1(Client);
    (class_9.method_1 as ((arg0: typeof Client) => void) & typeof class_9.method_1)(Client);
    (RelationshipManager.method_1 as ((arg0: typeof Client) => void) & typeof RelationshipManager.method_1)(Client);
    class_101.method_1(Client);
    (ClientWatch.method_1 as ((arg0: typeof Client) => void) & typeof ClientWatch.method_1)(Client);
    (PlayerList.method_1 as ((arg0: typeof Client) => void) & typeof PlayerList.method_1)(Client);
    (NPCList.method_1 as ((arg0: typeof Client) => void) & typeof NPCList.method_1)(Client);
    (HintTrailList.method_1 as ((arg0: typeof Client) => void) & typeof HintTrailList.method_1)(Client);
    (HintArrowList.method_1 as ((arg0: typeof Client) => void) & typeof HintArrowList.method_1)(Client);
    (ProjectileList.method_1 as ((arg0: typeof Client) => void) & typeof ProjectileList.method_1)(Client);
    (SpotAnimationList.method_1 as ((arg0: typeof Client) => void) & typeof SpotAnimationList.method_1)(Client);
    (DelayedStateChange.method_1 as ((arg0: typeof Client) => void) & typeof DelayedStateChange.method_1)(Client);
    (MinimapOverlay.method_1 as ((arg0: typeof Client) => void) & typeof MinimapOverlay.method_1)(Client);
    (MainLogicManager.method_1 as ((arg0: typeof Client) => void) & typeof MainLogicManager.method_1)(Client);
    (EntityOverlay.method_1 as ((arg0: typeof Client) => void) & typeof EntityOverlay.method_1)(Client);
    (MapOverlayManager.method_1 as ((arg0: typeof Client) => void) & typeof MapOverlayManager.method_1)(Client);
    (RS2ClientConsole.method_1 as ((arg0: typeof Client) => void) & typeof RS2ClientConsole.method_1)(Client);
    (ClientDebugOverlay.method_1 as ((arg0: typeof Client) => void) & typeof ClientDebugOverlay.method_1)(Client);
    ClientDebugTopBar.method_1(Client);
    class_103.method_1(Js5ResourceProvider, Js5Archive.field_998, 'huffman');
    (GameStateManager.method_1 as ((arg0: typeof Client) => void) & typeof GameStateManager.method_1)(Client);
    (GameActivityOverlay.method_1 as ((arg0: typeof Client) => void) & typeof GameActivityOverlay.method_1)(Client);
    (field_6765.method_1 as ((arg0: typeof Client) => void) & typeof field_6765.method_1)(Client);
    (ScriptRunner.method_1 as ((arg0: typeof Client) => void) & typeof ScriptRunner.method_1)(Client);
    if (!class_23.field_3214) {
        SoundSystem.method_1(100, 3145728, field_6764, Client.method_3888, Client.method_3889);
    }
    Js5Archive.method_796((): void => {
        SoundSystem.method_1617((Js5Archive.field_1026.method_404() ?? 0) > 0);
    });
    Client.field_3554 = field_6754.field_3554 = ObjStackList(Client);
    Client.field_3233 = field_6754.field_3233 = (
        LocationRequestPendingList as ((arg0: typeof Client) => ReturnType<typeof LocationRequestPendingList>) &
            typeof LocationRequestPendingList
    )(Client);
    field_6759 = new UID(LocalStoragePath.method_340('player'));
    field_6759.method_3797();
    return true;
};

// 783 obf: bootstrap.buc._cps
Object.defineProperty(Client, 'method_3888', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_2649 === undefined) {
            return;
        }
        const var1 = Client.field_2649.method_2258();
        if (var1 !== undefined) {
            const var2 = var1.method_2172(ClientProt.field_2430);
            (var2.packet as { method_458: (arg0: {} | null) => void }).method_458(arg0);
            var1.method_2173(var2);
        }
    }
});

// 783 obf: bootstrap.buc._cpt
Object.defineProperty(Client, 'method_3889', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_2649 === undefined) {
            return;
        }
        const var1 = Client.field_2649.method_2620();
        if (var1 !== undefined) {
            const var2 = var1.method_2172(ClientProt.field_2429);
            (var2.packet as { method_458: (arg0: {} | null) => void }).method_458(arg0);
            var1.method_2173(var2);
        }
    }
});
// 783 obf: bootstrap.buc.n
const field_6768 = 2048;
// 783 obf: bootstrap.buc.a
const field_6769 = 221;
// 783 obf: bootstrap.buc.t
const field_6770 = 251;

// 783 obf: bootstrap.buc.u
method_5194 = (arg0: boolean): boolean => {
    let var1 = false;
    let var2 = '';
    if (arg0) {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebGLSupported: () => unknown }).isWebGLSupported()) {
            method_5195('webgl');
            return false;
        }
        const var3 = (GameShell.method_381() as { webGL: unknown }).webGL;
        if ((var3 as { data: { params: { maxTextureSize: number } } }).data.params.maxTextureSize < WebGLSupportQuery.MIN_TEXTURE_SIZE) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += class_89.MAX_TEXTURE_SIZE.id + ',';
        }
        if ((var3 as { data: { params: { maxFragmentUniformVectors: number } } }).data.params.maxFragmentUniformVectors < WebGLSupportQuery.MIN_FRAGMENT_UNIFORM_VECTORS) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += class_89.MAX_FRAGMENT_UNIFORM_VECTORS.id + ',';
        }
        if ((var3 as { data: { params: { maxVertexUniformVectors: number } } }).data.params.maxVertexUniformVectors < WebGLSupportQuery.MIN_VERTEX_UNIFORM_VECTORS) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += class_89.MAX_VERTEX_UNIFORM_VECTORS.id + ',';
        }
    }
    if (var1) {
        method_5195('hardware', var2);
        return false;
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isRequestAnimationFrameSupported: () => unknown }).isRequestAnimationFrameSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_89.field_3976.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_89.field_3977.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_89.field_3978.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_89.field_3979.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_89.field_3980.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemQuotaSupported: () => unknown }).isFileSystemQuotaSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_89.field_3981.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobSupported: () => unknown }).isBlobSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_89.field_3982.id + ',';
    }
    if (var1) {
        method_5195('html5', var2);
    }
    return !var1;
};

// 783 obf: bootstrap.buc._cpv
Client.method_2662 = (arg0: string, arg1?: string): void => {
    const var1 = WorldSwitcher.method_2177();
    field_6755 = var1!.method_1760() + '/error_game_' + arg0 + '.ws';
    if (arg1 !== undefined) {
        field_6755 += '?' + arg1;
    }
};
// 783 obf: bootstrap.buc.h
method_5195 = Client.method_2662;

// 783 obf: bootstrap.buc._cpx
Client.method_3887 = (): void => {
    upscaler?.destroy();
    upscaler = undefined;
    Client.method_2662('webgl_context');
    GameShell.method_367();
};

// 783 obf: bootstrap.buc._rq
Client.method_698 = (): void => {
    RT7Core.method_1553();
    GameStateManager.method_698();
};

// 783 obf: bootstrap.buc._io
Client.mainDraw = (): void => {
    RT7Core.method_1553();
    GameActivityOverlay.mainDraw();
    upscaler?.present();
    if (firstLoginFrame && Client.getMainState() === ClientState.LOGINSCREEN && !GraphicsAutoSetup.isAutoSetupRunning() && !ShaderManager.isPreloadingShaders() && !ShaderManager.isShaderDeferred()) {
        firstLoginFrame = false;
        Client.method_3565()?.dispatchEvent(new CustomEvent('clientready', { bubbles: true }));
    }
};

// 783 obf: bootstrap.buc._cpz
Client.method_3798 = (): void => {
    upscaler?.destroy();
    upscaler = undefined;
    SoundManager.closeAudio();
    ClientDebugTopBar.method_3798();
    RT7Core.method_329();
    Js5ResourceProvider.method_329();
    let var1 = field_6755;
    if (var1 === undefined) {
        if (GameShell.method_368()) {
            const var2 = GameShell.method_382();
            if (var2 !== undefined) {
                var1 = (var2 as typeof var2 & { method_360: () => string | undefined }).method_360();
            }
            if (var1 === undefined) {
                var1 = WebPage.method_1760();
            }
        }
    }
    if (var1 !== undefined) {
        window.onbeforeunload = null;
        window.location = var1 as string & Location;
    }
};
