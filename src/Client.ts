import type { class_131 } from './jagex7/unidentified/class_131';
import type { class_43 } from './jagex7/unidentified/class_43';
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
import { WorldSwitcher_ } from './jagex7/client/login/WorldSwitcher';
import { MiniMenu } from './jagex7/client/minimenu/MiniMenu';
import { ConnectionManager } from './jagex7/client/network/ConnectionManager';
import { ClanManager } from './jagex7/client/network/packethandlers/ClanManager';
import { FriendChatManager } from './jagex7/client/network/packethandlers/FriendChatManager';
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
import { RT7Core } from './jagex7/graphics/runetek7/RT7Core';
import { FontRenderer } from './jagex7/graphics/runetek7/fonts/FontRenderer';
import { ShaderManager } from './jagex7/graphics/runetek7/materials/shaders/ShaderManager';
import { ShaderPreloadList } from './jagex7/graphics/runetek7/materials/shaders/ShaderPreloadList';
import { LocalStoragePath } from './jagex7/hal/paths/LocalStoragePath';
import { WebGLSupportQuery } from './jagex7/hal/render/WebGLSupportQuery';
import { Js5Preloader } from './jagex7/js5/Js5Preloader';
import { Js5ResourceProvider } from './jagex7/js5/Js5ResourceProvider';
import { class_36 } from './jagex7/unidentified/class_36';
import { class_122 } from './jagex7/unidentified/class_122';
import { class_49 } from './jagex7/unidentified/class_49';
import { class_94 } from './jagex7/unidentified/class_94';
import { class_147 } from './jagex7/unidentified/class_147';
import { class_182 } from './jagex7/unidentified/class_182';
import { class_13 } from './jagex7/unidentified/class_13';
import { class_108 } from './jagex7/unidentified/class_108';
import { class_97 } from './jagex7/unidentified/class_97';
import { class_21 } from './jagex7/unidentified/class_21';

// 789 obf: bootstrap.mi.m
let field_6926: {
    // 789 obf: bootstrap.clientParameters
    clientParameters: {
        method_3978: (arg0: unknown) => unknown;
        method_3135: (arg0: unknown) => unknown;
        field_3456: { value: unknown };
        field_1817: { value: unknown };
        field_3455: { value: unknown };
        field_3445: { value: unknown };
        field_2500: { value: unknown };
        field_3454: { value: unknown };
        field_3439: { value: unknown };
        field_3442: { value: unknown };
        field_3443: { value: unknown };
        field_3457: { value: unknown };
        field_3458: { value: unknown };
        field_2508: { value: unknown };
        field_2498: { value: unknown };
    };
    // 789 obf: bootstrap._ckz
    field_2510: typeof WorldSwitcher_;
    // 789 obf: bootstrap._oe
    field_1707: typeof ScriptRunner;
    // 789 obf: bootstrap._clf
    field_3812: typeof ClientScriptHelpers;
    // 789 obf: bootstrap._clh
    field_2511: typeof AccountCreationManager;
    // 789 obf: bootstrap._cig
    field_3255: typeof LoginManager;
    // 789 obf: bootstrap._clm
    field_4149: { method_27: () => unknown };
    // 789 obf: bootstrap._clq
    field_2370: { method_27: (arg0: unknown) => unknown; method_2228: () => unknown; method_2081: () => unknown };
    // 789 obf: bootstrap._clt
    field_1816: typeof ChatHistory;
    // 789 obf: bootstrap._bwp
    field_4020: typeof QuickChatManager;
    // 789 obf: bootstrap._clx
    field_2514: typeof ClanManager;
    // 789 obf: bootstrap._clz
    field_2513: typeof FriendChatManager;
    // 789 obf: bootstrap._cmd
    field_1815: typeof RelationshipManager;
    // 789 obf: bootstrap._cmi
    field_3813: typeof class_13;
    // 789 obf: bootstrap._cmm
    field_3250: typeof DelayedStateChange;
    // 789 obf: bootstrap._cmp
    field_2371: unknown;
    // 789 obf: bootstrap._cms
    field_1663: typeof PlayerList;
    // 789 obf: bootstrap._cmv
    field_3076: typeof MiniMenu;
    // 789 obf: bootstrap._oc
    field_1662: typeof NPCList;
    // 789 obf: bootstrap._cmz
    field_2693: typeof ProjectileList;
    // 789 obf: bootstrap._cnc
    field_1819: typeof SpotAnimationList;
    // 789 obf: bootstrap._cng
    field_3354: typeof HintTrailList;
    // 789 obf: bootstrap._cnj
    field_3353: typeof HintArrowList;
    // 789 obf: bootstrap._cnm
    field_2372: typeof MinimapOverlay;
    // 789 obf: bootstrap._cnp
    field_1706: typeof MainLogicManager;
    // 789 obf: bootstrap._cns
    field_2512: typeof ClientWatch;
    // 789 obf: bootstrap._cnw
    field_3249: typeof RS2ClientConsole;
    // 789 obf: bootstrap._cny
    field_3757: typeof ClientDebugOverlay;
    // 789 obf: bootstrap._coc
    field_4151: { method_27: (arg0: unknown) => unknown; method_3146: () => unknown };
    // 789 obf: bootstrap._cog
    field_2172: typeof MapOverlayManager;
    // 789 obf: bootstrap._coj
    interfaceManager: { method_27: (arg0: unknown) => unknown };
    // 789 obf: bootstrap._coo
    field_4234: { method_27: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 789 obf: bootstrap._cor
    field_4136: typeof class_97;
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
    // 789 obf: bootstrap._cox
    field_2439: typeof class_182;
    // 789 obf: bootstrap._cqk
    field_2691: unknown;
    // 789 obf: bootstrap._cqm
    field_2692: unknown;
};
// 789 obf: bootstrap.mi.s
let method_5297: () => boolean;
// 789 obf: bootstrap.mi.r
let method_5298: (arg0: string, arg1?: string) => void;

// 789 obf: bootstrap.mi.o
let field_6927: string | undefined = undefined;
// 789 obf: bootstrap.mi.t
let field_6928 = 0x52a6f174;

// 789 obf: bootstrap.mi.j
let field_6929: number;

// 789 obf: bootstrap.mi.u
let field_6930: number;

// 789 obf: bootstrap.mi.d
let field_6931: UID;

// 789 obf: bootstrap.mi.n
let field_6932: number = class_94.field_2487;

// 789 obf: bootstrap.mi.b
let field_6933: number = ClientState.STARTUP;
// 789 mapped synthetic binding
let firstLoginFrame = true;
// 789 mapped synthetic binding
let upscaler: SharpUpscaler | undefined;

// 789 obf: bootstrap.mi.e
let field_6934:
    | {
          // 789 obf: bootstrap._igw
          method_1629: () => { method_1756: (arg0: CoordGrid | undefined, arg1: boolean) => void };
      }
    | undefined = undefined;

// 789 obf: bootstrap.mi.k
let field_6935: PlayerVarDomain | null = null;
// 789 obf: bootstrap.mi.g
// 789 obf: bootstrap.mi
export class Client {
    private constructor() {}

    // 789 obf: bootstrap.mi._cjp
    static method_3931(): number {
        return field_6928;
    }

    // 789 obf: bootstrap.mi._cjq
    static method_945(): number {
        return field_6929;
    }

    // 789 obf: bootstrap.mi._cjs
    static method_946(): number {
        return field_6930;
    }

    // 789 obf: bootstrap.mi._cju
    static method_2234(): UID {
        return field_6931;
    }

    // 789 obf: bootstrap.mi._cjv
    static method_3973(arg0: number): void {
        field_6932 = arg0;
    }

    // 789 obf: bootstrap.mi._cjx
    static method_2237(): number {
        return field_6932;
    }

    // 789 obf: bootstrap.mi._cjz
    static getMainState(): number {
        return field_6933;
    }

    // 789 obf: bootstrap.mi._cka
    static method_2229(arg0?: number): undefined {
        if (arg0 === undefined) {
            throw new Error('489 ');
        }
        if (arg0 === field_6933) {
            return;
        }
        for (const var1 in field_6926) {
            const var2 = (field_6926 as typeof field_6926 & Record<string, unknown>)[var1];
            if ((var2 as { method_1923: unknown }).method_1923 !== undefined) {
                (var2 as { method_1923: (arg0: number, arg1: number) => void }).method_1923(field_6933, arg0);
            }
        }
        field_6933 = arg0;
    }

    // 789 obf: bootstrap.mi._ckb
    static method_1784(): { method_1629: () => { method_1756: unknown } } | undefined {
        return field_6934;
    }

    // 789 obf: bootstrap.mi._ckd
    static method_2244(arg0: {
        // 789 obf: bootstrap._igw
        method_1629: () => { method_1756: (arg0: CoordGrid | undefined, arg1: boolean) => void };
    }): void {
        field_6934 = arg0;
    }

    // 789 obf: bootstrap.mi._pw
    static method_1868(): PlayerVarDomain | null {
        return field_6935;
    }

    // 789 obf: bootstrap.mi._ckf
    static field_3256: unknown;

    // 789 obf: bootstrap.mi._ckg
    static method_2755: () => unknown;

    // 789 obf: bootstrap.mi._ckh
    static method_2245: (arg0: unknown) => void;

    // 789 obf: bootstrap.mi._cki
    static method_2233: () => {
        field_1112: { getValue: () => unknown };
        field_1121: { getValue: () => unknown };
        field_1127: { getValue: () => unknown };
        field_1114: { getValue: () => unknown };
        field_1109: { getValue: () => unknown };
        method_1056: () => unknown;
    } | null;

    // 789 obf: bootstrap.mi._ckk
    static method_2236: () => unknown;

    // 789 obf: bootstrap.mi._ckl
    static method_3499: () => HTMLElement | null;

    // 789 obf: bootstrap.mi._bk
    static js5ResourceProvider: typeof Js5ResourceProvider;

    // 789 obf: bootstrap.mi._ih
    static field_1523: typeof ConfigProvider;

    // 789 obf: bootstrap.mi._ckn
    static field_1585: typeof AssetBuilder;

    // 789 obf: bootstrap.mi._cko
    static field_3961: AssetBuilder2 | undefined;

    // 789 obf: bootstrap.mi._ckp
    static field_1964: typeof FontProvider;

    // 789 obf: bootstrap.mi._ckr
    static sceneManager: typeof SceneManager;

    // 789 obf: bootstrap.mi._ckt
    static field_3758: typeof EntityOverlay;

    // 789 obf: bootstrap.mi._ckv
    static field_3253: {
        method_27: (arg0: {
            method_27: (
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

    // 789 obf: bootstrap.mi._ckw
    static field_4233: {
        clientParameters: unknown;
        field_2510: unknown;
        field_1707: unknown;
        field_3812: unknown;
        field_2511: unknown;
        field_3255: unknown;
        field_4149: unknown;
        field_2370: unknown;
        field_1816: unknown;
        field_4020: unknown;
        field_2514: unknown;
        field_2513: unknown;
        field_1815: unknown;
        field_3813: unknown;
        field_3250: unknown;
        field_2371: unknown;
        field_1663: unknown;
        field_3076: unknown;
        field_1662: unknown;
        field_2693: unknown;
        field_1819: unknown;
        field_3354: unknown;
        field_3353: unknown;
        field_2372: unknown;
        field_1706: unknown;
        field_2512: unknown;
        field_3249: unknown;
        field_3757: unknown;
        field_4151: unknown;
        field_2172: unknown;
        interfaceManager: unknown;
        field_4234: unknown;
        field_4136: unknown;
        field_1482: unknown;
        field_2439: unknown;
        field_2691: unknown;
        field_2692: unknown;
    };

    // 789 obf: bootstrap.mi.clientParameters
    static clientParameters: { field_2508: { value: unknown } };

    // 789 obf: bootstrap.mi._ckz
    static field_2510: typeof WorldSwitcher_;

    // 789 obf: bootstrap.mi._oe
    static field_1707: typeof ScriptRunner;

    // 789 obf: bootstrap.mi._clf
    static field_3812: typeof ClientScriptHelpers;

    // 789 obf: bootstrap.mi._clh
    static field_2511: typeof AccountCreationManager;

    // 789 obf: bootstrap.mi._cig
    static field_3255: typeof LoginManager;

    // 789 obf: bootstrap.mi._clm
    static field_4149: { method_27: () => void };

    // 789 obf: bootstrap.mi._clq
    static field_2370: {
        method_2228: () => { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void };
        method_2081: () => { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void };
    };

    // 789 obf: bootstrap.mi._clt
    static field_1816: typeof ChatHistory;

    // 789 obf: bootstrap.mi._bwp
    static field_4020: typeof QuickChatManager;

    // 789 obf: bootstrap.mi._clx
    static field_2514: typeof ClanManager;

    // 789 obf: bootstrap.mi._clz
    static field_2513: typeof FriendChatManager;

    // 789 obf: bootstrap.mi._cmd
    static field_1815: typeof RelationshipManager;

    // 789 obf: bootstrap.mi._cmi
    static field_3813: typeof class_13;

    // 789 obf: bootstrap.mi._cmm
    static field_3250: typeof DelayedStateChange;

    // 789 obf: bootstrap.mi._cmp
    static field_2371: typeof class_108;

    // 789 obf: bootstrap.mi._cms
    static field_1663: typeof PlayerList;

    // 789 obf: bootstrap.mi._cmv
    static field_3076: typeof MiniMenu;

    // 789 obf: bootstrap.mi._oc
    static field_1662: typeof NPCList;

    // 789 obf: bootstrap.mi._cmz
    static field_2693: typeof ProjectileList;

    // 789 obf: bootstrap.mi._cnc
    static field_1819: typeof SpotAnimationList;

    // 789 obf: bootstrap.mi._cng
    static field_3354: typeof HintTrailList;

    // 789 obf: bootstrap.mi._cnj
    static field_3353: typeof HintArrowList;

    // 789 obf: bootstrap.mi._cnm
    static field_2372: typeof MinimapOverlay;

    // 789 obf: bootstrap.mi._cnp
    static field_1706: typeof MainLogicManager;

    // 789 obf: bootstrap.mi._cns
    static field_2512: typeof ClientWatch;

    // 789 obf: bootstrap.mi._cnw
    static field_3249: typeof RS2ClientConsole;

    // 789 obf: bootstrap.mi._cny
    static field_3757: typeof ClientDebugOverlay;

    // 789 obf: bootstrap.mi._coc
    static field_4151: typeof ClientDebugTopBar;

    // 789 obf: bootstrap.mi._cog
    static field_2172: typeof MapOverlayManager;

    // 789 obf: bootstrap.mi._coj
    static interfaceManager: typeof InterfaceManager;

    // 789 obf: bootstrap.mi._coo
    static field_4234: { method_27: (arg0: unknown) => void; mainDraw: () => void };

    // 789 obf: bootstrap.mi._cor
    static field_4136: typeof class_97;

    // 789 obf: bootstrap.mi._bxb
    static field_1482: typeof GameStateManager;

    // 789 obf: bootstrap.mi._cox
    static field_2439: typeof class_182;

    // 789 obf: bootstrap.mi._coz
    static method_3875: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap.mi._bj
    static field_259: { getCanvasWidth: () => number; getCanvasHeight: () => number; field_928: unknown };

    // 789 obf: bootstrap.mi._cpb
    static method_3974: (arg0: class_43) => void;

    // 789 obf: bootstrap.mi._bi
    static method_27: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => boolean;

    // 789 obf: bootstrap.mi._cpj
    static field_3254: Js5Preloader;

    // 789 obf: bootstrap.mi._cqu
    static method_3975: () => void;

    // 789 obf: bootstrap.mi._cqk
    static field_2691: unknown;

    // 789 obf: bootstrap.mi._cqm
    static field_2692: unknown;

    // 789 obf: bootstrap.mi._cqo
    static method_3976: (arg0?: unknown) => undefined;

    // 789 obf: bootstrap.mi._cqq
    static method_3977: (arg0?: unknown) => undefined;

    // 789 obf: bootstrap.mi._cqs
    static method_2811: (arg0: string, arg1?: string) => void;

    // 789 obf: bootstrap.mi._rm
    static method_142: () => void;

    // 789 obf: bootstrap.mi._it
    static mainDraw: () => void;

    // 789 obf: bootstrap.mi._cqw
    static method_3146: () => void;
}
// 789 obf: bootstrap.mi._ckf
Client.field_3256 = undefined;

// 789 obf: bootstrap.mi._ckg
Client.method_2755 = () => {
    return Client.field_3256;
};

// 789 obf: bootstrap.mi._ckh
Client.method_2245 = (arg0: unknown): void => {
    Client.field_3256 = arg0;
};
// 789 obf: bootstrap.mi.h
let field_6937: ClientOptions | null = null;

// 789 obf: bootstrap.mi._cki
Client.method_2233 = () => field_6937;
// 789 obf: bootstrap.mi.c
let field_6938: HostPlatformStats | null = null;

// 789 obf: bootstrap.mi._ckk
Client.method_2236 = () => field_6938;
// 789 obf: bootstrap.mi.f
let field_6939: HTMLElement | null = null;

// 789 obf: bootstrap.mi._ckl
Client.method_3499 = () => field_6939;
// 789 obf: bootstrap.mi._bk
Client.js5ResourceProvider = Js5ResourceProvider;
// 789 obf: bootstrap.mi._ih
Client.field_1523 = ConfigProvider;
{
    Client.field_1585 = AssetBuilder;
    Client.field_3961 = undefined;
    Client.field_1964 = FontProvider;
    Client.sceneManager = SceneManager;
    Client.field_3758 = EntityOverlay;
}
// 789 obf: bootstrap.mi._ckv
Client.field_3253 = InventoryManager;
// 789 obf: bootstrap.mi.m
field_6926 = {} as {
    // 789 obf: bootstrap.clientParameters
    clientParameters: {
        method_3978: (arg0: unknown) => unknown;
        method_3135: (arg0: unknown) => unknown;
        field_3456: { value: unknown };
        field_1817: { value: unknown };
        field_3455: { value: unknown };
        field_3445: { value: unknown };
        field_2500: { value: unknown };
        field_3454: { value: unknown };
        field_3439: { value: unknown };
        field_3442: { value: unknown };
        field_3443: { value: unknown };
        field_3457: { value: unknown };
        field_3458: { value: unknown };
        field_2508: { value: unknown };
        field_2498: { value: unknown };
    };
    // 789 obf: bootstrap._ckz
    field_2510: typeof WorldSwitcher_;
    // 789 obf: bootstrap._oe
    field_1707: typeof ScriptRunner;
    // 789 obf: bootstrap._clf
    field_3812: typeof ClientScriptHelpers;
    // 789 obf: bootstrap._clh
    field_2511: typeof AccountCreationManager;
    // 789 obf: bootstrap._cig
    field_3255: typeof LoginManager;
    // 789 obf: bootstrap._clm
    field_4149: { method_27: () => unknown };
    // 789 obf: bootstrap._clq
    field_2370: { method_27: (arg0: unknown) => unknown; method_2228: () => unknown; method_2081: () => unknown };
    // 789 obf: bootstrap._clt
    field_1816: typeof ChatHistory;
    // 789 obf: bootstrap._bwp
    field_4020: typeof QuickChatManager;
    // 789 obf: bootstrap._clx
    field_2514: typeof ClanManager;
    // 789 obf: bootstrap._clz
    field_2513: typeof FriendChatManager;
    // 789 obf: bootstrap._cmd
    field_1815: typeof RelationshipManager;
    // 789 obf: bootstrap._cmi
    field_3813: typeof class_13;
    // 789 obf: bootstrap._cmm
    field_3250: typeof DelayedStateChange;
    // 789 obf: bootstrap._cmp
    field_2371: unknown;
    // 789 obf: bootstrap._cms
    field_1663: typeof PlayerList;
    // 789 obf: bootstrap._cmv
    field_3076: typeof MiniMenu;
    // 789 obf: bootstrap._oc
    field_1662: typeof NPCList;
    // 789 obf: bootstrap._cmz
    field_2693: typeof ProjectileList;
    // 789 obf: bootstrap._cnc
    field_1819: typeof SpotAnimationList;
    // 789 obf: bootstrap._cng
    field_3354: typeof HintTrailList;
    // 789 obf: bootstrap._cnj
    field_3353: typeof HintArrowList;
    // 789 obf: bootstrap._cnm
    field_2372: typeof MinimapOverlay;
    // 789 obf: bootstrap._cnp
    field_1706: typeof MainLogicManager;
    // 789 obf: bootstrap._cns
    field_2512: typeof ClientWatch;
    // 789 obf: bootstrap._cnw
    field_3249: typeof RS2ClientConsole;
    // 789 obf: bootstrap._cny
    field_3757: typeof ClientDebugOverlay;
    // 789 obf: bootstrap._coc
    field_4151: { method_27: (arg0: unknown) => unknown; method_3146: () => unknown };
    // 789 obf: bootstrap._cog
    field_2172: typeof MapOverlayManager;
    // 789 obf: bootstrap._coj
    interfaceManager: { method_27: (arg0: unknown) => unknown };
    // 789 obf: bootstrap._coo
    field_4234: { method_27: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 789 obf: bootstrap._cor
    field_4136: typeof class_97;
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
    // 789 obf: bootstrap._cox
    field_2439: typeof class_182;
    // 789 obf: bootstrap._cqk
    field_2691: unknown;
    // 789 obf: bootstrap._cqm
    field_2692: unknown;
};
// 789 obf: bootstrap.mi._ckw
Client.field_4233 = field_6926;
// 789 obf: bootstrap.mi.clientParameters
(Client.clientParameters as { field_2508: { value: unknown } } | typeof class_147) = (field_6926.clientParameters as
    typeof field_6926.clientParameters | typeof class_147) = class_147;
// 789 obf: bootstrap.mi._ckz
Client.field_2510 = field_6926.field_2510 = WorldSwitcher_;
// 789 obf: bootstrap.mi._oe
Client.field_1707 = field_6926.field_1707 = ScriptRunner;
// 789 obf: bootstrap.mi._clf
Client.field_3812 = field_6926.field_3812 = ClientScriptHelpers;
// 789 obf: bootstrap.mi._clh
Client.field_2511 = field_6926.field_2511 = AccountCreationManager;
// 789 obf: bootstrap.mi._cig
Client.field_3255 = field_6926.field_3255 = LoginManager;
// 789 obf: bootstrap.mi._clm
Client.field_4149 = field_6926.field_4149 = AccountAppealLogin;
// 789 obf: bootstrap.mi._clq
(Client.field_2370 as
    | {
          method_2228: () => { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void };
          method_2081: () => { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void };
      }
    | typeof ConnectionManager) = (field_6926.field_2370 as
    { method_27: (arg0: unknown) => unknown; method_2228: () => unknown; method_2081: () => unknown } | typeof ConnectionManager) =
    ConnectionManager;
// 789 obf: bootstrap.mi._clt
Client.field_1816 = field_6926.field_1816 = ChatHistory;
// 789 obf: bootstrap.mi._bwp
Client.field_4020 = field_6926.field_4020 = QuickChatManager;
// 789 obf: bootstrap.mi._clx
Client.field_2514 = field_6926.field_2514 = ClanManager;
// 789 obf: bootstrap.mi._clz
Client.field_2513 = field_6926.field_2513 = FriendChatManager;
// 789 obf: bootstrap.mi._cmd
Client.field_1815 = field_6926.field_1815 = RelationshipManager;
// 789 obf: bootstrap.mi._cmi
Client.field_3813 = field_6926.field_3813 = class_13;
// 789 obf: bootstrap.mi._cmm
Client.field_3250 = field_6926.field_3250 = DelayedStateChange;
// 789 obf: bootstrap.mi._cmp
Client.field_2371 = field_6926.field_2371 = class_108;
// 789 obf: bootstrap.mi._cms
Client.field_1663 = field_6926.field_1663 = PlayerList;
{
    Client.field_3076 = field_6926.field_3076 = MiniMenu;
    Client.field_1662 = field_6926.field_1662 = NPCList;
    Client.field_2693 = field_6926.field_2693 = ProjectileList;
    Client.field_1819 = field_6926.field_1819 = SpotAnimationList;
    Client.field_3354 = field_6926.field_3354 = HintTrailList;
    Client.field_3353 = field_6926.field_3353 = HintArrowList;
    Client.field_2372 = field_6926.field_2372 = MinimapOverlay;
    Client.field_1706 = field_6926.field_1706 = MainLogicManager;
    Client.field_2512 = field_6926.field_2512 = ClientWatch;
    Client.field_3249 = field_6926.field_3249 = RS2ClientConsole;
    Client.field_3757 = field_6926.field_3757 = ClientDebugOverlay;
    Client.field_4151 = field_6926.field_4151 = ClientDebugTopBar;
    Client.field_2172 = field_6926.field_2172 = MapOverlayManager;
    Client.interfaceManager = (field_6926.interfaceManager as { method_27: (arg0: unknown) => unknown } | typeof InterfaceManager) =
        InterfaceManager;
    Client.field_4234 = field_6926.field_4234 = GameActivityOverlay as {
        method_27: (arg0: unknown) => void;
        mainDraw: () => void;
    };
}
// 789 obf: bootstrap.mi._cor
Client.field_4136 = field_6926.field_4136 = class_97;
// 789 obf: bootstrap.mi._bxb
Client.field_1482 = field_6926.field_1482 = GameStateManager;
// 789 obf: bootstrap.mi._cox
Client.field_2439 = field_6926.field_2439 = class_182;

// 789 obf: bootstrap.mi._coz
Client.method_3875 = (arg0: unknown, arg1: unknown): void => {
    let var1 = '- ';
    var1 += '- ';
    let var2: CoordGrid | undefined = undefined;
    if (field_6934 !== undefined) {
        const var3 = field_6934.method_1629();
        if (var3 !== undefined) {
            var2 = new CoordGrid();
            var3.method_1756(var2, false);
        }
    }
    if (var2 !== undefined) {
        var1 += var2.level + ',' + var2.x + ',' + var2.field_118 + ' ';
    } else {
        var1 += '0,0,0 ';
    }
    {
        var1 +=
            '1 ' +
            field_6937!.field_1112.getValue() +
            ' 1 ' +
            Client.field_259.getCanvasWidth() +
            ',' +
            Client.field_259.getCanvasHeight() +
            ' ';
        var1 += 'true ';
        var1 += field_6937!.field_1121.getValue() + ' ';
        var1 += (field_6937!.field_1127.getValue() === 1) + ' ';
        var1 += 'true ';
        var1 += field_6937!.field_1114.getValue() + ' ';
        var1 += 'true ';
        var1 += 0 + ' ';
    }
    var1 += field_6933 + ' ';
    var1 += -1;
    var1 += ' ';
    if (Client.clientParameters.field_2508.value !== undefined) {
        var1 += Client.clientParameters.field_2508.value;
    } else {
        var1 += ',';
    }
    class_182.method_3166(arg0 as { stack: unknown }, arg1 + '|' + var1);
};

// 789 obf: bootstrap.mi._cpb
Client.method_3974 = (arg0: class_43): void => {
    if ((window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal !== undefined) {
        (class_147 as typeof class_147 & { method_3978: (arg0: object | undefined) => void }).method_3978(
            (window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal
        );
    } else if ((window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated !== undefined) {
        (class_147.method_3135 as ((arg0: Record<string, string> | undefined) => void) & typeof class_147.method_3135)(
            (window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated
        );
    } else {
        throw new Error('490 ');
    }

    arg0.method_835(DiskCacheSizeOption.field_271 * 1024 * 1024);
    arg0.method_837('');
    arg0.method_839((class_147.field_3456 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_841(class_147.field_1817.value);
    arg0.method_845(
        (class_147.field_3455 as { id: number; name: string } & { value: { indexOf: (arg0: string) => number } }).value.indexOf(
            'https://'
        ) !== -1
    );
    arg0.method_849((class_147.field_3445 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_843(class_147.field_2500.value);
    let var1 = 'client';
    const var2 = (class_147.field_3454 as { id: number; name: string } & { value: unknown }).value;
    if (var2 === undefined) {
        throw new Error('491 ');
    }
    if (var2 !== '') {
        var1 += '-' + var2;
    }
    arg0.method_847(var1);
};

// 789 obf: bootstrap.mi._bi
Client.method_27 = (arg0: number, arg1: number, arg2: unknown, arg3: unknown): boolean => {
    field_6929 = arg0;
    field_6930 = arg1;
    if (class_147.field_1817.value === ModeWhere.field_1167) {
        field_6928 = (field_6929 << 8) + field_6930;
    }
    let var1 = (class_147.field_3455 as { id: number; name: string } & { value: unknown }).value;
    var1 = (var1 as { substring: (arg0: unknown) => unknown }).substring((var1 as { indexOf: (arg0: string) => number }).indexOf('//') + 2);
    const var2 = (var1 as { indexOf: (arg0: string) => unknown }).indexOf('/');
    if (var2 !== -1) {
        var1 = (var1 as { substring: (arg0: number, arg1: unknown) => unknown }).substring(0, var2);
    }
    const var3 = (var1 as { indexOf: (arg0: string) => unknown }).indexOf(':');
    if (var3 !== -1) {
        var1 = (var1 as { substring: (arg0: number, arg1: unknown) => unknown }).substring(0, var3);
    }
    const var4 = (class_49 as ((arg0: { worldId: number; field_2441: unknown; method_2205: false }) => class_49) & typeof class_49)({
        worldId: (class_147.field_3439 as { id: number; name: string } & { value: number }).value,
        field_2441: var1,
        method_2205: false
    });
    const var5 = class_49({
        worldId: (class_147.field_3442 as { id: number; name: string } & { value: number }).value,
        field_2441: (class_147.field_3443 as { id: number; name: string } & { value: string }).value,
        method_2205: true
    });
    const var6 = class_49({
        worldId: (class_147.field_3457 as { id: number; name: string } & { value: number }).value,
        field_2441: (class_147.field_3458 as { id: number; name: string } & { value: string }).value,
        method_2205: true
    });
    (
        WorldSwitcher_.method_27 as ((arg0: typeof Client, arg1: typeof var4, arg2: typeof var5, arg3: typeof var6) => void) &
            typeof WorldSwitcher_.method_27
    )(Client, var4, var5, var6);
    (class_182.method_27 as ((arg0: typeof Client, arg1: number, arg2: number, arg3: unknown) => void) & typeof class_182.method_27)(
        Client,
        field_6929,
        field_6930,
        GameShell.method_962().method_846()
    );
    if (!method_5297()) {
        return false;
    }
    {
        field_6937 = ClientOptions();
    }
    field_6938 = new HostPlatformStats({});
    Js5Archive.method_148(field_6937.field_1109.getValue());
    const var7 =
        8 +
        (Packet.method_273 as ((arg0: unknown) => number) & typeof Packet.method_273)(
            (class_147.field_2508 as { id: number; name: string } & { value: { length: number } }).value
        );
    if (isNaN(var7)) {
        throw new Error('492 ' + (class_147.field_2508 as { id: number; name: string } & { value: string }).value);
    }
    const var8 = new Packet(var7 + 2);
    var8.method_187(LoginProt.field_2490.field_2251);
    var8.method_187(var7);
    var8.method_196(field_6929);
    var8.method_196(field_6930);
    var8.method_287((class_147.field_2508 as { id: number; name: string } & { value: string }).value);
    let var9 = (class_147.field_2500.value as { domain$0: unknown }).domain$0;
    const var10 = (class_147.field_3454 as { id: number; name: string } & { value: unknown }).value;
    if (var10 !== '') {
        var9 += '-' + var10;
    }
    Js5ResourceProvider.method_27(
        var9,
        var4.method_2211(),
        var6.method_2210(),
        class_147.field_2500.value,
        var8.getData(),
        class_36.field_2231.length,
        Js5Archive,
        class_147.field_2498.value
    );
    Client.field_3254 = (
        Js5Preloader as ((arg0: typeof Js5ResourceProvider, arg1: typeof Js5Archive) => Js5Preloader) & typeof Js5Preloader
    )(Js5ResourceProvider, Js5Archive);
    field_6935 = (PlayerVarDomain as ((arg0: unknown) => PlayerVarDomain) & typeof PlayerVarDomain)({
        field_1523: ConfigProvider
    });
    (QuickChatManager.method_27 as ((arg0: typeof ConfigProvider) => void) & typeof QuickChatManager.method_27)(ConfigProvider);
    (
        ConfigProvider.method_27 as ((
            arg0: typeof Js5ResourceProvider,
            arg1: unknown,
            arg2: unknown,
            arg3: boolean,
            arg4: typeof field_6935,
            arg5: undefined,
            arg6: boolean,
            arg7: typeof QuickChatManager,
            arg8: boolean
        ) => void) &
            typeof ConfigProvider.method_27
    )(
        Js5ResourceProvider,
        class_147.field_2498.value,
        class_147.field_2500.value,
        false,
        field_6935,
        undefined,
        (
            globalThis as typeof globalThis & {
                // 789 obf: bootstrap._kcj
                field_95: boolean;
                // 789 obf: bootstrap._kck
                field_96: boolean;
            }
        ).field_96,
        QuickChatManager,
        (
            globalThis as typeof globalThis & {
                // 789 obf: bootstrap._kcj
                field_95: boolean;
                // 789 obf: bootstrap._kck
                field_96: boolean;
            }
        ).field_96
    );
    (AssetBuilder.method_27 as ((arg0: typeof Js5ResourceProvider, arg1: typeof ConfigProvider) => void) & typeof AssetBuilder.method_27)(
        Js5ResourceProvider,
        ConfigProvider
    );
    Client.field_3961 = new AssetBuilder2(Js5ResourceProvider, ConfigProvider, 2, 0, 20, 100);
    {
        field_6939 = document.getElementById(arg3 as string);
        const displayOptions = new URLSearchParams(location.search);
        const ssaa = displayOptions.get('ssaa');
        {
            Client.field_259 = RT7Core;
            (RT7Core.method_27 as ((arg0: unknown) => void) & typeof RT7Core.method_27)({
                canvasContainerElementID: arg2,
                canvasElementID: arg3,
                field_1353: false,
                antialias: false,
                supersampling: ssaa === '2' ? true : ssaa === '1' || ssaa === '0' ? false : undefined,
                js5ResourceProvider: Js5ResourceProvider,
                field_869: Js5Archive.field_278,
                field_870: Js5Archive.field_304,
                field_1349: Js5Archive.field_277,
                field_871: Js5Archive.JS5_SPRITES,
                field_1350: Js5Archive.field_274,
                field_4002: Js5Archive.field_273,
                field_1308: Js5Archive.field_305,
                field_1309: Js5Archive.field_306,
                field_212: Js5Archive.field_293,
                field_935: Js5Archive.field_296,
                field_1037: Js5Archive.field_294,
                field_1038: 0,
                field_1039: 1,
                field_706: true,
                field_707: ShaderPreloadList,
                field_708: field_6937.method_1056(),
                field_1352: Client.method_3975
            });
            if (displayOptions.get('webgpu') !== '0') {
                upscaler = new SharpUpscaler(field_6939 as HTMLCanvasElement);
            }
        }
        FontProvider.method_27(
            Js5ResourceProvider,
            !(
                globalThis as typeof globalThis & {
                    // 789 obf: bootstrap._kcj
                    field_95: boolean;
                    // 789 obf: bootstrap._kck
                    field_96: boolean;
                }
            ).field_95
        );
        FontRenderer.method_27(Client.field_259.field_928 as class_131);
        SceneManager.method_27(Js5ResourceProvider, RT7Core, ConfigProvider, AssetBuilder, Client.field_3961, field_6928, field_6937);
        JavascriptFunction.method_2212(JavascriptFunction.field_2463, [
            Client.field_259.getCanvasWidth(),
            Client.field_259.getCanvasHeight(),
            LockedClientOption.method_1044(),
            LockedClientOption.getMaxScreenSizeValue()
        ]);
    }
    InventoryManager.method_27(ConfigProvider);
    (AccountCreationManager.method_27 as ((arg0: typeof Client) => void) & typeof AccountCreationManager.method_27)(Client);
    (LoginManager.method_27 as ((arg0: typeof Client) => void) & typeof LoginManager.method_27)(Client);
    ClientScriptHelpers.method_27(Client);
    ConnectionManager.method_27(Client);
    AccountAppealLogin.method_27();
    ChatHistory.method_27(Client);
    ClanManager.method_27(Client);
    (FriendChatManager.method_27 as ((arg0: typeof Client) => void) & typeof FriendChatManager.method_27)(Client);
    (RelationshipManager.method_27 as ((arg0: typeof Client) => void) & typeof RelationshipManager.method_27)(Client);
    class_13.method_27(Client);
    (DelayedStateChange.method_27 as ((arg0: typeof Client) => void) & typeof DelayedStateChange.method_27)(Client);
    (PlayerList.method_27 as ((arg0: typeof Client) => void) & typeof PlayerList.method_27)(Client);
    {
        (ClientWatch.method_27 as ((arg0: typeof Client) => void) & typeof ClientWatch.method_27)(Client);
        (MiniMenu.method_27 as ((arg0: typeof Client) => void) & typeof MiniMenu.method_27)(Client);
        (NPCList.method_27 as ((arg0: typeof Client) => void) & typeof NPCList.method_27)(Client);
        (HintTrailList.method_27 as ((arg0: typeof Client) => void) & typeof HintTrailList.method_27)(Client);
        (HintArrowList.method_27 as ((arg0: typeof Client) => void) & typeof HintArrowList.method_27)(Client);
        (ProjectileList.method_27 as ((arg0: typeof Client) => void) & typeof ProjectileList.method_27)(Client);
        (SpotAnimationList.method_27 as ((arg0: typeof Client) => void) & typeof SpotAnimationList.method_27)(Client);
        (MinimapOverlay.method_27 as ((arg0: typeof Client) => void) & typeof MinimapOverlay.method_27)(Client);
        (MainLogicManager.method_27 as ((arg0: typeof Client) => void) & typeof MainLogicManager.method_27)(Client);
        (EntityOverlay.method_27 as ((arg0: typeof Client) => void) & typeof EntityOverlay.method_27)(Client);
        (MapOverlayManager.method_27 as ((arg0: typeof Client) => void) & typeof MapOverlayManager.method_27)(Client);
        (RS2ClientConsole.method_27 as ((arg0: typeof Client) => void) & typeof RS2ClientConsole.method_27)(Client);
        (ClientDebugOverlay.method_27 as ((arg0: typeof Client) => void) & typeof ClientDebugOverlay.method_27)(Client);
        ClientDebugTopBar.method_27(Client);
        (InterfaceManager.method_27 as ((arg0: typeof Client) => void) & typeof InterfaceManager.method_27)(Client);
        (ClientDraw2D.method_27 as ((arg0: typeof Client) => void) & typeof ClientDraw2D.method_27)(Client);
        Client.field_2691 = field_6926.field_2691 = ObjStackList(Client);
        Client.field_2692 = field_6926.field_2692 = (
            LocationRequestPendingList as ((arg0: typeof Client) => ReturnType<typeof LocationRequestPendingList>) &
                typeof LocationRequestPendingList
        )(Client);
        (GameActivityOverlay.method_27 as ((arg0: typeof Client) => void) & typeof GameActivityOverlay.method_27)(Client);
    }
    class_97.method_27(Js5ResourceProvider, Js5Archive.field_279, 'huffman');
    (GameStateManager.method_27 as ((arg0: typeof Client) => void) & typeof GameStateManager.method_27)(Client);
    (field_6938.method_27 as ((arg0: typeof Client) => void) & typeof field_6938.method_27)(Client);
    (ScriptRunner.method_27 as ((arg0: typeof Client) => void) & typeof ScriptRunner.method_27)(Client);
    {
        if (!class_122.field_2440) {
            SoundSystem.method_27(100, 3145728, field_6937, Client.method_3976, Client.method_3977);
        }
        Js5Archive.method_146((): void => {
            SoundSystem.method_1377((Js5Archive.field_307.method_149() ?? 0) > 0);
        });
    }
    field_6931 = new UID(LocalStoragePath.method_472('player'));
    field_6931.method_3809();
    return true;
};

// 789 obf: bootstrap.mi._cqo
Object.defineProperty(Client, 'method_3976', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_2370 === undefined) {
            return;
        }
        const var1 = Client.field_2370.method_2228();
        if (var1 !== undefined) {
            const var2 = var1.method_2082(ClientProt.field_2312);
            (var2.packet as { method_196: (arg0: {} | null) => void }).method_196(arg0);
            var1.method_2083(var2);
        }
    }
});

// 789 obf: bootstrap.mi._cqq
Object.defineProperty(Client, 'method_3977', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_2370 === undefined) {
            return;
        }
        const var1 = Client.field_2370.method_2081();
        if (var1 !== undefined) {
            const var2 = var1.method_2082(ClientProt.field_2311);
            (var2.packet as { method_196: (arg0: {} | null) => void }).method_196(arg0);
            var1.method_2083(var2);
        }
    }
});
// 789 obf: bootstrap.mi.i
const field_6940 = 2048;
// 789 obf: bootstrap.mi.a
const field_6941 = 221;
// 789 obf: bootstrap.mi.q
const field_6942 = 251;

// 789 obf: bootstrap.mi.s
method_5297 = (): boolean => {
    let var1 = false;
    let var2 = '';
    {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebGLSupported: () => unknown }).isWebGLSupported()) {
            method_5298('webgl');
            return false;
        }
        const var3 = (GameShell.method_961() as { webGL: unknown }).webGL;
        if ((var3 as { data: { params: { maxTextureSize: number } } }).data.params.maxTextureSize < WebGLSupportQuery.MIN_TEXTURE_SIZE) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += class_21.MAX_TEXTURE_SIZE.id + ',';
        }
        if ((var3 as { data: { params: { maxFragmentUniformVectors: number } } }).data.params.maxFragmentUniformVectors < WebGLSupportQuery.MIN_FRAGMENT_UNIFORM_VECTORS) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += class_21.MAX_FRAGMENT_UNIFORM_VECTORS.id + ',';
        }
        if ((var3 as { data: { params: { maxVertexUniformVectors: number } } }).data.params.maxVertexUniformVectors < WebGLSupportQuery.MIN_VERTEX_UNIFORM_VECTORS) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += class_21.MAX_VERTEX_UNIFORM_VECTORS.id + ',';
        }
    }
    if (var1) {
        method_5298('hardware', var2);
        return false;
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isRequestAnimationFrameSupported: () => unknown }).isRequestAnimationFrameSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_21.field_4185.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_21.field_4186.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_21.field_4187.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_21.field_4188.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_21.field_4189.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemQuotaSupported: () => unknown }).isFileSystemQuotaSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_21.field_4190.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobSupported: () => unknown }).isBlobSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_21.field_4191.id + ',';
    }
    if (var1) {
        method_5298('html5', var2);
    }
    return !var1;
};

// 789 obf: bootstrap.mi._cqs
Client.method_2811 = (arg0: string, arg1?: string): void => {
    const var1 = WorldSwitcher_.method_2224();
    field_6927 = var1!.method_2210() + '/error_game_' + arg0 + '.ws';
    if (arg1 !== undefined) {
        field_6927 += '?' + arg1;
    }
};
// 789 obf: bootstrap.mi.r
method_5298 = Client.method_2811;

// 789 obf: bootstrap.mi._cqu
Client.method_3975 = (): void => {
    upscaler?.destroy();
    upscaler = undefined;
    Client.method_2811('webgl_context');
    GameShell.method_947();
};

// 789 obf: bootstrap.mi._rm
Client.method_142 = (): void => {
    {
        RT7Core.method_1329();
    }
    GameStateManager.method_142();
};

// 789 obf: bootstrap.mi._it
Client.mainDraw = (): void => {
    {
        RT7Core.method_1329();
        GameActivityOverlay.mainDraw();
        upscaler?.present();
        if (firstLoginFrame && Client.getMainState() === ClientState.LOGINSCREEN && !GraphicsAutoSetup.isAutoSetupRunning() && !ShaderManager.isPreloadingShaders() && !ShaderManager.isShaderDeferred()) {
            firstLoginFrame = false;
            Client.method_3499()?.dispatchEvent(new CustomEvent('clientready', { bubbles: true }));
        }
    }
};

// 789 obf: bootstrap.mi._cqw
Client.method_3146 = (): void => {
    {
        upscaler?.destroy();
        upscaler = undefined;
        SoundManager.closeAudio();
        ClientDebugTopBar.method_3146();
        RT7Core.resetPool();
    }
    Js5ResourceProvider.resetPool();
    let var1 = field_6927;
    if (var1 === undefined) {
        if (GameShell.method_948()) {
            const var2 = GameShell.method_962();
            if (var2 !== undefined) {
                var1 = (var2 as typeof var2 & { method_848: () => string | undefined }).method_848();
            }
            if (var1 === undefined) {
                var1 = WebPage.method_2210();
            }
        }
    }
    if (var1 !== undefined) {
        window.onbeforeunload = null;
        window.location = var1 as string & Location;
    }
};
