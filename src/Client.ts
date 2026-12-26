import type { class_105 } from './jagex7/unidentified/class_105';
import type { class_132 } from './jagex7/unidentified/class_132';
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
import { WorldSwitcher } from './jagex7/client/login/WorldSwitcher';
import { MiniMenu } from './jagex7/client/minimenu/MiniMenu';
import { ConnectionManager } from './jagex7/client/network/ConnectionManager';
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
import { class_58 } from './jagex7/unidentified/class_58';
import { class_39 } from './jagex7/unidentified/class_39';
import { class_120 } from './jagex7/unidentified/class_120';
import { class_11 } from './jagex7/unidentified/class_11';
import { class_53 } from './jagex7/unidentified/class_53';
import { class_55 } from './jagex7/unidentified/class_55';

// 822 obf: bootstrap.zg.m
let field_7091: {
    // 822 obf: bootstrap.clientParameters
    clientParameters: {
        field_2740: { value: unknown };
        method_4046: (arg0: unknown) => unknown;
        method_2264: (arg0: unknown) => unknown;
        field_2766: { value: unknown };
        field_1821: { value: unknown };
        field_2765: { value: unknown };
        field_2746: { value: unknown };
        field_2563: { value: unknown };
        field_2764: { value: unknown };
        field_2743: { value: unknown };
        field_2744: { value: unknown };
        field_2767: { value: unknown };
        field_2768: { value: unknown };
        field_2760: { value: unknown };
        field_2564: { value: unknown };
    };
    // 822 obf: bootstrap._clf
    field_3415: typeof WorldSwitcher;
    // 822 obf: bootstrap._og
    field_1654: typeof ScriptRunner;
    // 822 obf: bootstrap._clk
    field_3486: typeof ClientScriptHelpers;
    // 822 obf: bootstrap._cln
    field_3363: typeof AccountCreationManager;
    // 822 obf: bootstrap._cik
    field_2578: typeof LoginManager;
    // 822 obf: bootstrap._cls
    field_4085: { method_1: () => unknown };
    // 822 obf: bootstrap._clv
    field_2356: { method_1: (arg0: unknown) => unknown; method_2173: () => unknown; method_2343: () => unknown };
    // 822 obf: bootstrap._cly
    field_1820: typeof ChatHistory;
    // 822 obf: bootstrap._bwo
    field_4087: typeof QuickChatManager;
    // 822 obf: bootstrap._cme
    field_3505: typeof ClanManager;
    // 822 obf: bootstrap._cmh
    field_3507: typeof PlayerGroupManager;
    // 822 obf: bootstrap._cml
    field_3504: typeof FriendChatManager;
    // 822 obf: bootstrap._cmp
    field_1819: typeof RelationshipManager;
    // 822 obf: bootstrap._cmr
    field_3407: typeof class_11;
    // 822 obf: bootstrap._cmv
    field_3261: typeof DelayedStateChange;
    // 822 obf: bootstrap._cmy
    field_3103: unknown;
    // 822 obf: bootstrap._cnc
    field_1592: typeof PlayerList;
    // 822 obf: bootstrap._cng
    field_3362: typeof MiniMenu;
    // 822 obf: bootstrap._oe
    field_1591: typeof NPCList;
    // 822 obf: bootstrap._cnk
    field_2999: typeof ProjectileList;
    // 822 obf: bootstrap._cno
    field_1823: typeof SpotAnimationList;
    // 822 obf: bootstrap._cns
    field_3393: typeof HintTrailList;
    // 822 obf: bootstrap._cnv
    field_3259: typeof HintArrowList;
    // 822 obf: bootstrap._cnz
    field_3353: typeof MinimapOverlay;
    // 822 obf: bootstrap._coc
    field_1653: typeof MainLogicManager;
    // 822 obf: bootstrap._cog
    field_2876: typeof ClientWatch;
    // 822 obf: bootstrap._coi
    field_3352: typeof RS2ClientConsole;
    // 822 obf: bootstrap._com
    field_41: typeof ClientDebugOverlay;
    // 822 obf: bootstrap._cor
    field_2580: { method_1: (arg0: unknown) => unknown; method_2273: () => unknown };
    // 822 obf: bootstrap._cov
    field_3364: typeof MapOverlayManager;
    // 822 obf: bootstrap._coy
    interfaceManager: { method_1: (arg0: unknown) => unknown };
    // 822 obf: bootstrap._cpb
    field_4257: { method_1: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 822 obf: bootstrap._cph
    field_3506: typeof class_55;
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
    // 822 obf: bootstrap._cpl
    field_1825: typeof ClientError;
    // 822 obf: bootstrap._cqz
    field_2997: unknown;
    // 822 obf: bootstrap._crb
    field_2998: unknown;
};
// 822 obf: bootstrap.zg.e
let method_5427: () => void;
// 822 obf: bootstrap.zg.t
let method_5428: () => unknown;
// 822 obf: bootstrap.zg.y
let method_5429: () => boolean;
// 822 obf: bootstrap.zg.k
let method_5430: (arg0: string, arg1?: string) => void;

// 822 obf: bootstrap.zg.v
let field_7092: string | undefined = undefined;
// 822 obf: bootstrap.zg.z
let field_7093 = 0x540dd58f;

// 822 obf: bootstrap.zg.s
let field_7094: number;

// 822 obf: bootstrap.zg.j
let field_7095: number;

// 822 obf: bootstrap.zg.g
let field_7096: UID;

// 822 obf: bootstrap.zg.u
let field_7097: number = class_39.field_2861;

// 822 obf: bootstrap.zg.c
let field_7098: number = ClientState.STARTUP;
// 822 mapped synthetic binding
let firstLoginFrame = true;
// 822 mapped synthetic binding
let upscaler: SharpUpscaler | undefined;

// 822 obf: bootstrap.zg.h
let field_7099:
    | {
          // 822 obf: bootstrap._ily
          method_1608: () => { method_1781: (arg0: CoordGrid | undefined, arg1: boolean) => void };
      }
    | undefined = undefined;

// 822 obf: bootstrap.zg.b
let field_7100: unknown = undefined;

// 822 obf: bootstrap.zg.n
let field_7101: PlayerVarDomain | null = null;
// 822 obf: bootstrap.zg.o
// 822 obf: bootstrap.zg
export class Client {
    private constructor() {}

    // 822 obf: bootstrap.zg._cjt
    static method_2167(): number {
        return field_7093;
    }

    // 822 obf: bootstrap.zg._cjv
    static method_996(): number {
        return field_7094;
    }

    // 822 obf: bootstrap.zg._cjw
    static method_997(): number {
        return field_7095;
    }

    // 822 obf: bootstrap.zg._cjx
    static method_3405(): UID {
        return field_7096;
    }

    // 822 obf: bootstrap.zg._cjy
    static method_4041(arg0: number): void {
        field_7097 = arg0;
    }

    // 822 obf: bootstrap.zg._cjz
    static method_4031(): number {
        return field_7097;
    }

    // 822 obf: bootstrap.zg._ckb
    static getMainState(): number {
        return field_7098;
    }

    // 822 obf: bootstrap.zg._ckc
    static method_3022(arg0?: number): undefined {
        if (arg0 === undefined) {
            throw new Error('784 ');
        }
        if (arg0 === field_7098) {
            return;
        }
        for (const var1 in field_7091) {
            const var2 = (field_7091 as typeof field_7091 & Record<string, unknown>)[var1];
            if ((var2 as { method_2255: unknown }).method_2255 !== undefined) {
                (var2 as { method_2255: (arg0: number, arg1: number) => void }).method_2255(field_7098, arg0);
            }
        }
        if (arg0 === ClientState.LOGINSCREEN) {
            field_7099 = undefined;
        }
        field_7098 = arg0;
    }

    // 822 obf: bootstrap.zg._cke
    static method_1809(): { method_1608: () => { method_1781: unknown } } | undefined {
        return field_7099;
    }

    // 822 obf: bootstrap.zg._ckg
    static method_3871(arg0: {
        // 822 obf: bootstrap._ily
        method_1608: () => { method_1781: (arg0: CoordGrid | undefined, arg1: boolean) => void };
    }): void {
        field_7099 = arg0;
    }

    // 822 obf: bootstrap.zg._cki
    static method_2922(): unknown {
        return field_7100;
    }

    // 822 obf: bootstrap.zg._ckk
    static method_3953(arg0: unknown): void {
        field_7100 = arg0;
    }

    // 822 obf: bootstrap.zg._qa
    static method_2415(): PlayerVarDomain | null {
        return field_7101;
    }

    // 822 obf: bootstrap.zg._ckm
    static field_3365: unknown;

    // 822 obf: bootstrap.zg._cko
    static method_2314: () => unknown;

    // 822 obf: bootstrap.zg._ckp
    static method_4032: (arg0: unknown) => void;

    // 822 obf: bootstrap.zg._ckr
    static method_2034: () => {
        field_1028: { getValue: () => unknown };
        field_1037: { getValue: () => unknown };
        field_1043: { getValue: () => unknown };
        field_1030: { getValue: () => unknown };
        field_1023: { getValue: () => unknown };
        method_1036: () => unknown;
    } | null;

    // 822 obf: bootstrap.zg._ckt
    static method_3870: () => unknown;

    // 822 obf: bootstrap.zg._cku
    static method_3311: () => HTMLElement | null;

    // 822 obf: bootstrap.zg._bj
    static js5ResourceProvider: typeof Js5ResourceProvider;

    // 822 obf: bootstrap.zg._ir
    static field_1488: typeof ConfigProvider;

    // 822 obf: bootstrap.zg._ckv
    static field_1503: typeof AssetBuilder;

    // 822 obf: bootstrap.zg._ckx
    static field_3827: AssetBuilder2 | undefined;

    // 822 obf: bootstrap.zg._ckz
    static field_2579: typeof FontProvider;

    // 822 obf: bootstrap.zg._cla
    static sceneManager: typeof SceneManager;

    // 822 obf: bootstrap.zg._clb
    static field_3406: typeof EntityOverlay;

    // 822 obf: bootstrap.zg._clc
    static field_3246: {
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

    // 822 obf: bootstrap.zg._cld
    static field_4256: {
        clientParameters: unknown;
        field_3415: unknown;
        field_1654: unknown;
        field_3486: unknown;
        field_3363: unknown;
        field_2578: unknown;
        field_4085: unknown;
        field_2356: unknown;
        field_1820: unknown;
        field_4087: unknown;
        field_3505: unknown;
        field_3507: unknown;
        field_3504: unknown;
        field_1819: unknown;
        field_3407: unknown;
        field_3261: unknown;
        field_3103: unknown;
        field_1592: unknown;
        field_3362: unknown;
        field_1591: unknown;
        field_2999: unknown;
        field_1823: unknown;
        field_3393: unknown;
        field_3259: unknown;
        field_3353: unknown;
        field_1653: unknown;
        field_2876: unknown;
        field_3352: unknown;
        field_41: unknown;
        field_2580: unknown;
        field_3364: unknown;
        interfaceManager: unknown;
        field_4257: unknown;
        field_3506: unknown;
        field_1612: unknown;
        field_1825: unknown;
        field_2997: unknown;
        field_2998: unknown;
    };

    // 822 obf: bootstrap.zg.clientParameters
    static clientParameters: { field_2760: { value: unknown } };

    // 822 obf: bootstrap.zg._clf
    static field_3415: typeof WorldSwitcher;

    // 822 obf: bootstrap.zg._og
    static field_1654: typeof ScriptRunner;

    // 822 obf: bootstrap.zg._clk
    static field_3486: typeof ClientScriptHelpers;

    // 822 obf: bootstrap.zg._cln
    static field_3363: typeof AccountCreationManager;

    // 822 obf: bootstrap.zg._cik
    static field_2578: typeof LoginManager;

    // 822 obf: bootstrap.zg._cls
    static field_4085: { method_1: () => void };

    // 822 obf: bootstrap.zg._clv
    static field_2356: {
        method_2173: () => { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void };
        method_2343: () => { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void };
    };

    // 822 obf: bootstrap.zg._cly
    static field_1820: typeof ChatHistory;

    // 822 obf: bootstrap.zg._bwo
    static field_4087: typeof QuickChatManager;

    // 822 obf: bootstrap.zg._cme
    static field_3505: typeof ClanManager;

    // 822 obf: bootstrap.zg._cmh
    static field_3507: typeof PlayerGroupManager;

    // 822 obf: bootstrap.zg._cml
    static field_3504: typeof FriendChatManager;

    // 822 obf: bootstrap.zg._cmp
    static field_1819: typeof RelationshipManager;

    // 822 obf: bootstrap.zg._cmr
    static field_3407: typeof class_11;

    // 822 obf: bootstrap.zg._cmv
    static field_3261: typeof DelayedStateChange;

    // 822 obf: bootstrap.zg._cmy
    static field_3103: typeof class_120;

    // 822 obf: bootstrap.zg._cnc
    static field_1592: typeof PlayerList;

    // 822 obf: bootstrap.zg._cng
    static field_3362: typeof MiniMenu;

    // 822 obf: bootstrap.zg._oe
    static field_1591: typeof NPCList;

    // 822 obf: bootstrap.zg._cnk
    static field_2999: typeof ProjectileList;

    // 822 obf: bootstrap.zg._cno
    static field_1823: typeof SpotAnimationList;

    // 822 obf: bootstrap.zg._cns
    static field_3393: typeof HintTrailList;

    // 822 obf: bootstrap.zg._cnv
    static field_3259: typeof HintArrowList;

    // 822 obf: bootstrap.zg._cnz
    static field_3353: typeof MinimapOverlay;

    // 822 obf: bootstrap.zg._coc
    static field_1653: typeof MainLogicManager;

    // 822 obf: bootstrap.zg._cog
    static field_2876: typeof ClientWatch;

    // 822 obf: bootstrap.zg._coi
    static field_3352: typeof RS2ClientConsole;

    // 822 obf: bootstrap.zg._com
    static field_41: typeof ClientDebugOverlay;

    // 822 obf: bootstrap.zg._cor
    static field_2580: typeof ClientDebugTopBar;

    // 822 obf: bootstrap.zg._cov
    static field_3364: typeof MapOverlayManager;

    // 822 obf: bootstrap.zg._coy
    static interfaceManager: typeof InterfaceManager;

    // 822 obf: bootstrap.zg._cpb
    static field_4257: { method_1: (arg0: unknown) => void; mainDraw: () => void };

    // 822 obf: bootstrap.zg._cph
    static field_3506: typeof class_55;

    // 822 obf: bootstrap.zg._bwx
    static field_1612: typeof GameStateManager;

    // 822 obf: bootstrap.zg._cpl
    static field_1825: typeof ClientError;

    // 822 obf: bootstrap.zg._cpp
    static method_3950: (arg0: unknown, arg1: unknown) => void;

    // 822 obf: bootstrap.zg._bi
    static field_236: { getCanvasWidth: () => number; getCanvasHeight: () => number; field_844: unknown };

    // 822 obf: bootstrap.zg._cpv
    static method_4042: (arg0: class_132) => void;

    // 822 obf: bootstrap.zg._bg
    static method_1: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => boolean;

    // 822 obf: bootstrap.zg._cpy
    static field_3361: Js5Preloader;

    // 822 obf: bootstrap.zg._cri
    static method_4043: () => void;

    // 822 obf: bootstrap.zg._cqz
    static field_2997: unknown;

    // 822 obf: bootstrap.zg._crb
    static field_2998: unknown;

    // 822 obf: bootstrap.zg._crd
    static method_4044: (arg0?: unknown) => undefined;

    // 822 obf: bootstrap.zg._cre
    static method_4045: (arg0?: unknown) => undefined;

    // 822 obf: bootstrap.zg._crg
    static method_3018: (arg0: string, arg1?: string) => void;

    // 822 obf: bootstrap.zg._rt
    static method_196: () => void;

    // 822 obf: bootstrap.zg._jf
    static mainDraw: () => void;

    // 822 obf: bootstrap.zg._crk
    static method_2273: () => void;
}
// 822 obf: bootstrap.zg._ckm
Client.field_3365 = undefined;

// 822 obf: bootstrap.zg._cko
Client.method_2314 = () => {
    return Client.field_3365;
};

// 822 obf: bootstrap.zg._ckp
Client.method_4032 = (arg0: unknown): void => {
    Client.field_3365 = arg0;
};
// 822 obf: bootstrap.zg.r
let field_7103: ClientOptions | null = null;

// 822 obf: bootstrap.zg._ckr
Client.method_2034 = () => field_7103;
// 822 obf: bootstrap.zg.d
let field_7104: HostPlatformStats | null = null;

// 822 obf: bootstrap.zg._ckt
Client.method_3870 = () => field_7104;
// 822 obf: bootstrap.zg.i
let field_7105: HTMLElement | null = null;

// 822 obf: bootstrap.zg._cku
Client.method_3311 = () => field_7105;
// 822 obf: bootstrap.zg._bj
Client.js5ResourceProvider = Js5ResourceProvider;
// 822 obf: bootstrap.zg._ir
Client.field_1488 = ConfigProvider;
{
    Client.field_1503 = AssetBuilder;
    Client.field_3827 = undefined;
    Client.field_2579 = FontProvider;
    Client.sceneManager = SceneManager;
    Client.field_3406 = EntityOverlay;
}
// 822 obf: bootstrap.zg._clc
Client.field_3246 = InventoryManager;
// 822 obf: bootstrap.zg.m
field_7091 = {} as {
    // 822 obf: bootstrap.clientParameters
    clientParameters: {
        field_2740: { value: unknown };
        method_4046: (arg0: unknown) => unknown;
        method_2264: (arg0: unknown) => unknown;
        field_2766: { value: unknown };
        field_1821: { value: unknown };
        field_2765: { value: unknown };
        field_2746: { value: unknown };
        field_2563: { value: unknown };
        field_2764: { value: unknown };
        field_2743: { value: unknown };
        field_2744: { value: unknown };
        field_2767: { value: unknown };
        field_2768: { value: unknown };
        field_2760: { value: unknown };
        field_2564: { value: unknown };
    };
    // 822 obf: bootstrap._clf
    field_3415: typeof WorldSwitcher;
    // 822 obf: bootstrap._og
    field_1654: typeof ScriptRunner;
    // 822 obf: bootstrap._clk
    field_3486: typeof ClientScriptHelpers;
    // 822 obf: bootstrap._cln
    field_3363: typeof AccountCreationManager;
    // 822 obf: bootstrap._cik
    field_2578: typeof LoginManager;
    // 822 obf: bootstrap._cls
    field_4085: { method_1: () => unknown };
    // 822 obf: bootstrap._clv
    field_2356: { method_1: (arg0: unknown) => unknown; method_2173: () => unknown; method_2343: () => unknown };
    // 822 obf: bootstrap._cly
    field_1820: typeof ChatHistory;
    // 822 obf: bootstrap._bwo
    field_4087: typeof QuickChatManager;
    // 822 obf: bootstrap._cme
    field_3505: typeof ClanManager;
    // 822 obf: bootstrap._cmh
    field_3507: typeof PlayerGroupManager;
    // 822 obf: bootstrap._cml
    field_3504: typeof FriendChatManager;
    // 822 obf: bootstrap._cmp
    field_1819: typeof RelationshipManager;
    // 822 obf: bootstrap._cmr
    field_3407: typeof class_11;
    // 822 obf: bootstrap._cmv
    field_3261: typeof DelayedStateChange;
    // 822 obf: bootstrap._cmy
    field_3103: unknown;
    // 822 obf: bootstrap._cnc
    field_1592: typeof PlayerList;
    // 822 obf: bootstrap._cng
    field_3362: typeof MiniMenu;
    // 822 obf: bootstrap._oe
    field_1591: typeof NPCList;
    // 822 obf: bootstrap._cnk
    field_2999: typeof ProjectileList;
    // 822 obf: bootstrap._cno
    field_1823: typeof SpotAnimationList;
    // 822 obf: bootstrap._cns
    field_3393: typeof HintTrailList;
    // 822 obf: bootstrap._cnv
    field_3259: typeof HintArrowList;
    // 822 obf: bootstrap._cnz
    field_3353: typeof MinimapOverlay;
    // 822 obf: bootstrap._coc
    field_1653: typeof MainLogicManager;
    // 822 obf: bootstrap._cog
    field_2876: typeof ClientWatch;
    // 822 obf: bootstrap._coi
    field_3352: typeof RS2ClientConsole;
    // 822 obf: bootstrap._com
    field_41: typeof ClientDebugOverlay;
    // 822 obf: bootstrap._cor
    field_2580: { method_1: (arg0: unknown) => unknown; method_2273: () => unknown };
    // 822 obf: bootstrap._cov
    field_3364: typeof MapOverlayManager;
    // 822 obf: bootstrap._coy
    interfaceManager: { method_1: (arg0: unknown) => unknown };
    // 822 obf: bootstrap._cpb
    field_4257: { method_1: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 822 obf: bootstrap._cph
    field_3506: typeof class_55;
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
    // 822 obf: bootstrap._cpl
    field_1825: typeof ClientError;
    // 822 obf: bootstrap._cqz
    field_2997: unknown;
    // 822 obf: bootstrap._crb
    field_2998: unknown;
};
// 822 obf: bootstrap.zg._cld
Client.field_4256 = field_7091;
// 822 obf: bootstrap.zg.clientParameters
(Client.clientParameters as { field_2760: { value: unknown } } | typeof ClientParameters) = (field_7091.clientParameters as
    typeof field_7091.clientParameters | typeof ClientParameters) = ClientParameters;
// 822 obf: bootstrap.zg._clf
Client.field_3415 = field_7091.field_3415 = WorldSwitcher;
// 822 obf: bootstrap.zg._og
Client.field_1654 = field_7091.field_1654 = ScriptRunner;
// 822 obf: bootstrap.zg._clk
Client.field_3486 = field_7091.field_3486 = ClientScriptHelpers;
// 822 obf: bootstrap.zg._cln
Client.field_3363 = field_7091.field_3363 = AccountCreationManager;
// 822 obf: bootstrap.zg._cik
Client.field_2578 = field_7091.field_2578 = LoginManager;
// 822 obf: bootstrap.zg._cls
Client.field_4085 = field_7091.field_4085 = AccountAppealLogin;
// 822 obf: bootstrap.zg._clv
(Client.field_2356 as
    | {
          method_2173: () => { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void };
          method_2343: () => { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void };
      }
    | typeof ConnectionManager) = (field_7091.field_2356 as
    { method_1: (arg0: unknown) => unknown; method_2173: () => unknown; method_2343: () => unknown } | typeof ConnectionManager) =
    ConnectionManager;
// 822 obf: bootstrap.zg._cly
Client.field_1820 = field_7091.field_1820 = ChatHistory;
// 822 obf: bootstrap.zg._bwo
Client.field_4087 = field_7091.field_4087 = QuickChatManager;
// 822 obf: bootstrap.zg._cme
Client.field_3505 = field_7091.field_3505 = ClanManager;
// 822 obf: bootstrap.zg._cmh
Client.field_3507 = field_7091.field_3507 = PlayerGroupManager;
// 822 obf: bootstrap.zg._cml
Client.field_3504 = field_7091.field_3504 = FriendChatManager;
// 822 obf: bootstrap.zg._cmp
Client.field_1819 = field_7091.field_1819 = RelationshipManager;
// 822 obf: bootstrap.zg._cmr
Client.field_3407 = field_7091.field_3407 = class_11;
// 822 obf: bootstrap.zg._cmv
Client.field_3261 = field_7091.field_3261 = DelayedStateChange;
// 822 obf: bootstrap.zg._cmy
Client.field_3103 = field_7091.field_3103 = class_120;
// 822 obf: bootstrap.zg._cnc
Client.field_1592 = field_7091.field_1592 = PlayerList;
{
    Client.field_3362 = field_7091.field_3362 = MiniMenu;
    Client.field_1591 = field_7091.field_1591 = NPCList;
    Client.field_2999 = field_7091.field_2999 = ProjectileList;
    Client.field_1823 = field_7091.field_1823 = SpotAnimationList;
    Client.field_3393 = field_7091.field_3393 = HintTrailList;
    Client.field_3259 = field_7091.field_3259 = HintArrowList;
    Client.field_3353 = field_7091.field_3353 = MinimapOverlay;
    Client.field_1653 = field_7091.field_1653 = MainLogicManager;
    Client.field_2876 = field_7091.field_2876 = ClientWatch;
    Client.field_3352 = field_7091.field_3352 = RS2ClientConsole;
    Client.field_41 = field_7091.field_41 = ClientDebugOverlay;
    Client.field_2580 = field_7091.field_2580 = ClientDebugTopBar;
    Client.field_3364 = field_7091.field_3364 = MapOverlayManager;
    Client.interfaceManager = (field_7091.interfaceManager as { method_1: (arg0: unknown) => unknown } | typeof InterfaceManager) =
        InterfaceManager;
    Client.field_4257 = field_7091.field_4257 = GameActivityOverlay as {
        method_1: (arg0: unknown) => void;
        mainDraw: () => void;
    };
}
// 822 obf: bootstrap.zg._cph
Client.field_3506 = field_7091.field_3506 = class_55;
// 822 obf: bootstrap.zg._bwx
Client.field_1612 = field_7091.field_1612 = GameStateManager;
// 822 obf: bootstrap.zg._cpl
Client.field_1825 = field_7091.field_1825 = ClientError;

// 822 obf: bootstrap.zg._cpp
Client.method_3950 = (arg0: unknown, arg1: unknown): void => {
    try {
        let var1 = '- ';
        var1 += '- ';
        let var2: CoordGrid | undefined = undefined;
        if (field_7099 !== undefined) {
            const var3 = field_7099.method_1608();
            if (var3 !== undefined) {
                var2 = new CoordGrid();
                var3.method_1781(var2, false);
            }
        }
        if (var2 !== undefined) {
            var1 += var2.level + ',' + var2.x + ',' + var2.field_1519 + ' ';
        } else {
            var1 += '0,0,0 ';
        }
        {
            var1 +=
                '1 ' +
                field_7103!.field_1028.getValue() +
                ' 1 ' +
                Client.field_236.getCanvasWidth() +
                ',' +
                Client.field_236.getCanvasHeight() +
                ' ';
            var1 += 'true ';
            var1 += field_7103!.field_1037.getValue() + ' ';
            var1 += (field_7103!.field_1043.getValue() === 1) + ' ';
            var1 += 'true ';
            var1 += field_7103!.field_1030.getValue() + ' ';
            var1 += 'true ';
            var1 += 0 + ' ';
        }
        var1 += field_7098 + ' ';
        var1 += -1;
        var1 += ' ';
        if (Client.clientParameters.field_2760.value !== undefined) {
            var1 += Client.clientParameters.field_2760.value;
        } else {
            var1 += ',';
        }
        ClientError.reportError(arg0 as { field_970: unknown; stack: { indexOf: (arg0: unknown) => number } }, arg1 + '|' + var1);
    } catch ($ex) {
        method_5427();
        GameShell.method_998();
    }
};

// 822 obf: bootstrap.zg.e
method_5427 = (): void => {
    const var1 = method_5428();
    const var2 = new class_58({
        worldId: (ClientParameters.field_2740 as { id: number; name: string } & { value: number }).value,
        field_2355: var1,
        method_2079: false
    });
    (
        WorldSwitcher.method_1 as ((arg0: typeof Client, arg1: typeof var2, arg2: undefined, arg3: undefined) => void) &
            typeof WorldSwitcher.method_1
    )(Client, var2, undefined, undefined);
    method_5430('html5', 'ct=' + field_7097);
};

// 822 obf: bootstrap.zg._cpv
Client.method_4042 = (arg0): void => {
    if ((window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal !== undefined) {
        (ClientParameters as typeof ClientParameters & { method_4046: (arg0: object | undefined) => void }).method_4046(
            (window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal
        );
    } else if ((window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated !== undefined) {
        (ClientParameters.method_2264 as ((arg0: Record<string, string> | undefined) => void) & typeof ClientParameters.method_2264)(
            (window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated
        );
    } else {
        throw new Error('785 ');
    }

    arg0.method_969(DiskCacheSizeOption.maxDiskCacheSize * 1024 * 1024);
    arg0.method_971('');
    arg0.method_973((ClientParameters.field_2766 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_975(ClientParameters.field_1821.value);
    arg0.method_979(
        (ClientParameters.field_2765 as { id: number; name: string } & { value: { indexOf: (arg0: string) => number } }).value.indexOf(
            'https://'
        ) !== -1
    );
    arg0.method_983((ClientParameters.field_2746 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_977(ClientParameters.field_2563.value);
    let var1 = 'client';
    const var2 = (ClientParameters.field_2764 as { id: number; name: string } & { value: unknown }).value;
    if (var2 === undefined) {
        throw new Error('786 ');
    }
    if (var2 !== '') {
        var1 += '-' + var2;
    }
    arg0.method_981(var1);
};

// 822 obf: bootstrap.zg.t
method_5428 = (): unknown => {
    let var1 = (ClientParameters.field_2765 as { id: number; name: string } & { value: unknown }).value;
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

// 822 obf: bootstrap.zg._bg
Client.method_1 = (arg0: number, arg1: number, arg2: unknown, arg3: unknown): boolean => {
    field_7094 = arg0;
    field_7095 = arg1;
    if (ClientParameters.field_1821.value === ModeWhere.field_1291) {
        field_7093 = (field_7094 << 8) + field_7095;
    }
    const var1 = method_5428();
    const var2 = new class_58({
        worldId: (ClientParameters.field_2740 as { id: number; name: string } & { value: number }).value,
        field_2355: var1,
        method_2079: false
    });
    const var3 = new class_58({
        worldId: (ClientParameters.field_2743 as { id: number; name: string } & { value: number }).value,
        field_2355: (ClientParameters.field_2744 as { id: number; name: string } & { value: unknown }).value,
        method_2079: true
    });
    const var4 = new class_58({
        worldId: (ClientParameters.field_2767 as { id: number; name: string } & { value: number }).value,
        field_2355: (ClientParameters.field_2768 as { id: number; name: string } & { value: unknown }).value,
        method_2079: true
    });
    (
        WorldSwitcher.method_1 as ((arg0: typeof Client, arg1: typeof var2, arg2: typeof var3, arg3: typeof var4) => void) &
            typeof WorldSwitcher.method_1
    )(Client, var2, var3, var4);
    (ClientError.method_1 as ((arg0: typeof Client, arg1: number, arg2: number, arg3: unknown) => void) & typeof ClientError.method_1)(
        Client,
        field_7094,
        field_7095,
        GameShell.method_1013().method_980()
    );
    if (!method_5429()) {
        return false;
    }
    {
        field_7103 = ClientOptions();
    }
    field_7104 = new HostPlatformStats({});
    Js5Archive.method_447(field_7103.field_1023.getValue());
    const var5 =
        8 +
        (Packet.method_813 as ((arg0: unknown) => number) & typeof Packet.method_813)(
            (ClientParameters.field_2760 as { id: number; name: string } & { value: { length: number } }).value
        );
    if (isNaN(var5)) {
        throw new Error('787 ' + (ClientParameters.field_2760 as { id: number; name: string } & { value: string }).value);
    }
    const var6 = new Packet(var5 + 2);
    var6.method_119(LoginProt.field_2848.field_1902);
    var6.method_119(var5);
    var6.method_120(field_7094);
    var6.method_120(field_7095);
    var6.method_825((ClientParameters.field_2760 as { id: number; name: string } & { value: string }).value);
    let var7 = (ClientParameters.field_2563.value as { domain$0: unknown }).domain$0;
    const var8 = (ClientParameters.field_2764 as { id: number; name: string } & { value: unknown }).value;
    if (var8 !== '') {
        var7 += '-' + var8;
    }
    const var9 = true ? var4.method_2084() : {};
    Js5ResourceProvider.method_1(
        var7,
        var2.method_2085(),
        var9,
        ClientParameters.field_2563.value,
        var6.getData(),
        Js5ResourceGroups.field_4169.length,
        Js5Archive,
        ClientParameters.field_2564.value
    );
    Client.field_3361 = (
        Js5Preloader as ((arg0: typeof Js5ResourceProvider, arg1: typeof Js5Archive) => Js5Preloader) & typeof Js5Preloader
    )(Js5ResourceProvider, Js5Archive);
    field_7101 = (PlayerVarDomain as ((arg0: unknown) => PlayerVarDomain) & typeof PlayerVarDomain)({
        field_1488: ConfigProvider
    });
    (QuickChatManager.method_1 as ((arg0: typeof ConfigProvider) => void) & typeof QuickChatManager.method_1)(ConfigProvider);
    const var10 = (
        globalThis as typeof globalThis & {
            // 822 obf: bootstrap._kgo
            field_36: boolean;
            // 822 obf: bootstrap._kgq
            field_37: boolean;
        }
    ).field_37;
    (
        ConfigProvider.method_1 as ((
            arg0: typeof Js5ResourceProvider,
            arg1: unknown,
            arg2: unknown,
            arg3: boolean,
            arg4: typeof field_7101,
            arg5: undefined,
            arg6: boolean,
            arg7: typeof QuickChatManager,
            arg8: boolean
        ) => void) &
            typeof ConfigProvider.method_1
    )(
        Js5ResourceProvider,
        ClientParameters.field_2564.value,
        ClientParameters.field_2563.value,
        false,
        field_7101,
        undefined,
        var10,
        QuickChatManager,
        var10
    );
    {
        (AssetBuilder.method_1 as ((arg0: typeof Js5ResourceProvider, arg1: typeof ConfigProvider) => void) & typeof AssetBuilder.method_1)(
            Js5ResourceProvider,
            ConfigProvider
        );
        Client.field_3827 = new AssetBuilder2(Js5ResourceProvider, ConfigProvider, 2, 0, 20, 100);
    }
    {
        field_7105 = document.getElementById(arg3 as string);
        const displayOptions = new URLSearchParams(location.search);
        const ssaa = displayOptions.get('ssaa');
        {
            Client.field_236 = RT7Core;
            (RT7Core.method_1 as ((arg0: unknown) => void) & typeof RT7Core.method_1)({
                canvasContainerElementID: arg2,
                canvasElementID: arg3,
                field_1275: false,
                antialias: false,
                supersampling: ssaa === '2' ? true : ssaa === '1' || ssaa === '0' ? false : undefined,
                js5ResourceProvider: Js5ResourceProvider,
                field_680: Js5Archive.field_569,
                field_681: Js5Archive.field_594,
                field_1271: Js5Archive.field_568,
                field_682: Js5Archive.JS5_SPRITES,
                field_1272: Js5Archive.field_564,
                field_4068: Js5Archive.field_563,
                field_1269: Js5Archive.field_595,
                field_1270: Js5Archive.field_596,
                field_242: Js5Archive.field_584,
                field_872: Js5Archive.field_587,
                field_973: Js5Archive.field_585,
                field_974: 0,
                field_975: 1,
                field_498: true,
                field_499: ShaderPreloadList,
                field_500: field_7103.method_1036(),
                field_1274: Client.method_4043
            });
            if (displayOptions.get('webgpu') !== '0') {
                upscaler = new SharpUpscaler(field_7105 as HTMLCanvasElement);
            }
        }
        const var11 = (
            globalThis as typeof globalThis & {
                // 822 obf: bootstrap._kgo
                field_36: boolean;
                // 822 obf: bootstrap._kgq
                field_37: boolean;
            }
        ).field_36;
        FontProvider.method_1(Js5ResourceProvider, !var11);
        FontRenderer.method_1(Client.field_236.field_844 as class_105);
        SceneManager.method_1(Js5ResourceProvider, RT7Core, ConfigProvider, AssetBuilder, Client.field_3827, field_7093, field_7103);
        JavascriptFunction.method_2038(JavascriptFunction.field_2086, [
            Client.field_236.getCanvasWidth(),
            Client.field_236.getCanvasHeight(),
            LockedClientOption.method_1024(),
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
    class_11.method_1(Client);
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
        Client.field_2997 = field_7091.field_2997 = ObjStackList(Client);
        Client.field_2998 = field_7091.field_2998 = (
            LocationRequestPendingList as ((arg0: typeof Client) => ReturnType<typeof LocationRequestPendingList>) &
                typeof LocationRequestPendingList
        )(Client);
        (GameActivityOverlay.method_1 as ((arg0: typeof Client) => void) & typeof GameActivityOverlay.method_1)(Client);
    }
    class_55.method_1(Js5ResourceProvider, Js5Archive.field_570, 'huffman');
    (GameStateManager.method_1 as ((arg0: typeof Client) => void) & typeof GameStateManager.method_1)(Client);
    (field_7104.method_1 as ((arg0: typeof Client) => void) & typeof field_7104.method_1)(Client);
    (ScriptRunner.method_1 as ((arg0: typeof Client) => void) & typeof ScriptRunner.method_1)(Client);
    {
        if (!class_53.field_4196) {
            SoundSystem.method_1(100, 3145728, field_7103, Client.method_4044, Client.method_4045);
        }
        Js5Archive.method_472((): void => {
            SoundSystem.method_1491((Js5Archive.field_597.method_446() ?? 0) > 0);
        });
    }
    field_7096 = new UID(LocalStoragePath.method_263('player'));
    field_7096.method_3044();
    return true;
};

// 822 obf: bootstrap.zg._crd
Object.defineProperty(Client, 'method_4044', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_2356 === undefined) {
            return;
        }
        const var1 = Client.field_2356.method_2173();
        if (var1 !== undefined) {
            const var2 = var1.method_2087(ClientProt.field_1963);
            (var2.packet as { method_120: (arg0: {} | null) => void }).method_120(arg0);
            var1.method_2088(var2);
        }
    }
});

// 822 obf: bootstrap.zg._cre
Object.defineProperty(Client, 'method_4045', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_2356 === undefined) {
            return;
        }
        const var1 = Client.field_2356.method_2343();
        if (var1 !== undefined) {
            const var2 = var1.method_2087(ClientProt.field_1962);
            (var2.packet as { method_120: (arg0: {} | null) => void }).method_120(arg0);
            var1.method_2088(var2);
        }
    }
});
// 822 obf: bootstrap.zg.q
const field_7106 = 2048;
// 822 obf: bootstrap.zg.a
const field_7107 = 221;
// 822 obf: bootstrap.zg.x
const field_7108 = 251;

// 822 obf: bootstrap.zg.y
method_5429 = (): boolean => {
    let var1 = false;
    let var2 = '';
    {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebGLSupported: () => unknown }).isWebGLSupported()) {
            method_5430('webgl');
            return false;
        }
        const var3 = (GameShell.method_1012() as { webGL: unknown }).webGL;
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
        method_5430('hardware', var2);
        return false;
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.field_3798.id + ',';
    }
    {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isRequestAnimationFrameSupported: () => unknown }).isRequestAnimationFrameSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_3797.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_3800.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_3799.id + ',';
        }
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_3801.id + ',';
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobSupported: () => unknown }).isBlobSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobBuilderSupported: () => unknown }).isBlobBuilderSupported()) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += WebGLCapability.field_3803.id + ',';
        }
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isLocalStorageSupported: () => unknown }).isLocalStorageSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.field_3804.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isSessionStorageSupported: () => unknown }).isSessionStorageSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += WebGLCapability.field_3805.id + ',';
    }
    if (var1) {
        var2 += '&ct=' + field_7097;
        method_5430('html5', var2);
    }
    return !var1;
};

// 822 obf: bootstrap.zg._crg
Client.method_3018 = (arg0: string, arg1?: string): void => {
    const var1 = WorldSwitcher.method_2092();
    field_7092 = (var1 as typeof var1 & { method_2084: () => string }).method_2084() + '/error_game_' + arg0 + '.ws';
    if (arg1 !== undefined) {
        field_7092 += '?' + arg1;
    }
};
// 822 obf: bootstrap.zg.k
method_5430 = Client.method_3018;

// 822 obf: bootstrap.zg._cri
Client.method_4043 = (): void => {
    upscaler?.destroy();
    upscaler = undefined;
    Client.method_3018('webgl_context');
    GameShell.method_998();
};

// 822 obf: bootstrap.zg._rt
Client.method_196 = (): void => {
    {
        RT7Core.method_1256();
    }
    GameStateManager.method_196();
};

// 822 obf: bootstrap.zg._jf
Client.mainDraw = (): void => {
    {
        RT7Core.method_1256();
        GameActivityOverlay.mainDraw();
        upscaler?.present();
        if (firstLoginFrame && Client.getMainState() === ClientState.LOGINSCREEN && !GraphicsAutoSetup.isAutoSetupRunning() && !ShaderManager.isPreloadingShaders() && !ShaderManager.isShaderDeferred()) {
            firstLoginFrame = false;
            Client.method_3311()?.dispatchEvent(new CustomEvent('clientready', { bubbles: true }));
        }
    }
};

// 822 obf: bootstrap.zg._crk
Client.method_2273 = (): void => {
    {
        upscaler?.destroy();
        upscaler = undefined;
        SoundManager.closeAudio();
        ClientDebugTopBar.method_2273();
        RT7Core.resetPool();
    }
    Js5ResourceProvider.resetPool();
    let var1 = field_7092;
    if (var1 === undefined) {
        if (GameShell.method_999()) {
            const var2 = GameShell.method_1013();
            if (var2 !== undefined) {
                var1 = (var2 as typeof var2 & { method_982: () => string | undefined }).method_982();
            }
            if (var1 === undefined) {
                var1 = WebPage.method_2084();
            }
        }
    }
    if (var1 !== undefined) {
        window.onbeforeunload = null;
        window.location = var1 as string & Location;
    }
};
