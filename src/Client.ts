import type { class_104 } from './jagex7/unidentified/class_104';
import type { class_126 } from './jagex7/unidentified/class_126';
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
import { class_96 } from './jagex7/unidentified/class_96';
import { class_66 } from './jagex7/unidentified/class_66';
import { class_68 } from './jagex7/unidentified/class_68';
import { class_13 } from './jagex7/unidentified/class_13';
import { class_137 } from './jagex7/unidentified/class_137';
import { class_144 } from './jagex7/unidentified/class_144';
import { class_69 } from './jagex7/unidentified/class_69';
import { class_161 } from './jagex7/unidentified/class_161';
import { class_61 } from './jagex7/unidentified/class_61';
import { class_51 } from './jagex7/unidentified/class_51';

// 780 obf: bootstrap.ko.f
let field_6726: boolean;
// 780 obf: bootstrap.ko.d
let field_6727: {
    // 780 obf: bootstrap.clientParameters
    clientParameters: {
        method_3863: (arg0: unknown) => unknown;
        method_3792: (arg0: unknown) => unknown;
        field_3979: { value: unknown };
        field_2006: { value: unknown };
        field_3978: { value: unknown };
        field_3971: { value: unknown };
        field_2008: { value: unknown };
        field_3977: { value: unknown };
        field_3982: { value: unknown };
        field_3966: { value: unknown };
        field_3968: { value: unknown };
        field_3969: { value: unknown };
        field_3980: { value: unknown };
        field_3981: { value: unknown };
        field_3665: { value: unknown };
        field_2010: { value: unknown };
    };
    // 780 obf: bootstrap._ckq
    field_3047: typeof MiniMenu;
    // 780 obf: bootstrap._cku
    field_3094: { method_7: (arg0: unknown) => unknown };
    // 780 obf: bootstrap._ckw
    field_3667: typeof WorldSwitcher;
    // 780 obf: bootstrap._ob
    field_3124: typeof ScriptRunner;
    // 780 obf: bootstrap._cla
    field_3135: typeof ClientScriptHelpers;
    // 780 obf: bootstrap._cld
    field_3529: typeof AccountCreationManager;
    // 780 obf: bootstrap._cia
    field_3755: typeof LoginManager;
    // 780 obf: bootstrap._clj
    field_3955: { method_7: () => unknown };
    // 780 obf: bootstrap._clm
    field_2013: { method_7: (arg0: unknown) => unknown; method_2633: () => unknown; method_1555: () => unknown };
    // 780 obf: bootstrap._clq
    field_3136: typeof ChatHistory;
    // 780 obf: bootstrap._bwj
    field_2357: typeof QuickChatManager;
    // 780 obf: bootstrap._clv
    field_3669: typeof class_61;
    // 780 obf: bootstrap._cly
    field_3668: typeof class_69;
    // 780 obf: bootstrap._cmc
    field_3137: typeof RelationshipManager;
    // 780 obf: bootstrap._cmh
    field_3138: typeof class_161;
    // 780 obf: bootstrap._cmj
    field_3514: typeof ClientWatch;
    // 780 obf: bootstrap._cmm
    field_1460: typeof PlayerList;
    // 780 obf: bootstrap._nv
    field_1461: typeof NPCList;
    // 780 obf: bootstrap._cms
    field_1693: typeof ProjectileList;
    // 780 obf: bootstrap._cmu
    field_1694: typeof SpotAnimationList;
    // 780 obf: bootstrap._cmw
    field_3095: typeof HintTrailList;
    // 780 obf: bootstrap._cmy
    field_3093: typeof HintArrowList;
    // 780 obf: bootstrap._cnc
    field_3142: typeof DelayedStateChange;
    // 780 obf: bootstrap._cne
    field_3126: typeof MinimapOverlay;
    // 780 obf: bootstrap._cnh
    field_1689: typeof MainLogicManager;
    // 780 obf: bootstrap._cnl
    field_3123: typeof RS2ClientConsole;
    // 780 obf: bootstrap._cnn
    field_3134: typeof ClientDebugOverlay;
    // 780 obf: bootstrap._cnp
    field_3830: { method_7: (arg0: unknown) => unknown; method_3793: () => unknown };
    // 780 obf: bootstrap._cns
    field_3509: typeof class_96;
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;
    // 780 obf: bootstrap._cnw
    field_4100: { method_7: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 780 obf: bootstrap._cnz
    field_3593: typeof class_144;
    // 780 obf: bootstrap._cob
    field_3121: typeof MapOverlayManager;
    // 780 obf: bootstrap._cpw
    field_1691: unknown;
    // 780 obf: bootstrap._cpx
    field_1692: unknown;
};
// 780 obf: bootstrap.ko.t
let method_5164: (arg0: boolean) => boolean;
// 780 obf: bootstrap.ko.g
let method_5165: (arg0: string, arg1?: string) => void;

// 780 obf: bootstrap.ko.r
let field_6728: string | undefined = undefined;
// 780 obf: bootstrap.ko.u
let field_6729 = 0x5240648d;

// 780 obf: bootstrap.ko.q
let field_6730: number;

// 780 obf: bootstrap.ko.k
let field_6731: number;

// 780 obf: bootstrap.ko.h
let field_6732: UID;

// 780 obf: bootstrap.ko.b
let field_6733: number = ClientState.STARTUP;
// 780 mapped synthetic binding
let firstLoginFrame = true;
// 780 mapped synthetic binding
let upscaler: SharpUpscaler | undefined;

// 780 obf: bootstrap.ko.i
let field_6734:
    | {
          // 780 obf: bootstrap._ifl
          method_1481: () => { method_2660: (arg0: CoordGrid | undefined, arg1: boolean) => void };
      }
    | undefined = undefined;

// 780 obf: bootstrap.ko.o
let field_6735: PlayerVarDomain | null = null;
// 780 obf: bootstrap.ko.m
// 780 obf: bootstrap.ko
export class Client {
    private constructor() {}

    // 780 obf: bootstrap.ko._cjf
    static method_3553(): number {
        return field_6729;
    }

    // 780 obf: bootstrap.ko._cjh
    static method_453(): number {
        return field_6730;
    }

    // 780 obf: bootstrap.ko._cjj
    static method_454(): number {
        return field_6731;
    }

    // 780 obf: bootstrap.ko._cjl
    static method_3330(): UID {
        return field_6732;
    }

    // 780 obf: bootstrap.ko._cjm
    static getMainState(): number {
        return field_6733;
    }

    // 780 obf: bootstrap.ko._cjo
    static method_3327(arg0?: number): undefined {
        if (arg0 === undefined) {
            throw new Error('675 ');
        }
        if (arg0 === field_6733) {
            return;
        }
        for (const var1 in field_6727) {
            const var2 = (field_6727 as typeof field_6727 & Record<string, unknown>)[var1];
            if ((var2 as { method_1549: unknown }).method_1549 !== undefined) {
                (var2 as { method_1549: (arg0: number, arg1: number, arg2: boolean) => void }).method_1549(field_6733, arg0, field_6726);
            }
        }
        field_6733 = arg0;
    }

    // 780 obf: bootstrap.ko._cjq
    static method_1523(): { method_1481: () => { method_2660: unknown } } | undefined {
        return field_6734;
    }

    // 780 obf: bootstrap.ko._cjr
    static method_3333(arg0: {
        // 780 obf: bootstrap._ifl
        method_1481: () => { method_2660: (arg0: CoordGrid | undefined, arg1: boolean) => void };
    }): void {
        field_6734 = arg0;
    }

    // 780 obf: bootstrap.ko._pz
    static method_1919(): PlayerVarDomain | null {
        return field_6735;
    }

    // 780 obf: bootstrap.ko._cjs
    static field_4078: unknown;

    // 780 obf: bootstrap.ko._cju
    static method_3169: () => unknown;

    // 780 obf: bootstrap.ko._cjv
    static method_3334: (arg0: unknown) => void;

    // 780 obf: bootstrap.ko._cjx
    static method_2625: () => {
        field_1305: { getValue: () => unknown };
        field_1314: { getValue: () => unknown };
        field_1320: { getValue: () => unknown };
        field_1307: { getValue: () => unknown };
        field_1329: { getValue: () => unknown };
        method_1326: () => unknown;
    } | null;

    // 780 obf: bootstrap.ko._cjz
    static method_3331: () => unknown;

    // 780 obf: bootstrap.ko._ckb
    static method_2697: () => HTMLElement | null;

    // 780 obf: bootstrap.ko._ckd
    static method_2484: () => boolean;

    // 780 obf: bootstrap.ko._cke
    static method_2624: () => boolean;

    // 780 obf: bootstrap.ko._bo
    static js5ResourceProvider: typeof Js5ResourceProvider;

    // 780 obf: bootstrap.ko._ib
    static field_1427: typeof ConfigProvider;

    // 780 obf: bootstrap.ko._ckf
    static field_1458: typeof AssetBuilder;

    // 780 obf: bootstrap.ko._ckh
    static field_3941: AssetBuilder2 | undefined;

    // 780 obf: bootstrap.ko._cki
    static field_3046: typeof FontProvider;

    // 780 obf: bootstrap.ko._ckk
    static sceneManager: typeof SceneManager;

    // 780 obf: bootstrap.ko._ckm
    static field_3122: typeof EntityOverlay;

    // 780 obf: bootstrap.ko._cko
    static field_2980: {
        method_7: (arg0: {
            method_7: (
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

    // 780 obf: bootstrap.ko.clientParameters
    static clientParameters: { field_3665: { value: unknown } };

    // 780 obf: bootstrap.ko._ckq
    static field_3047: typeof MiniMenu;

    // 780 obf: bootstrap.ko._cku
    static field_3094: typeof InterfaceManager;

    // 780 obf: bootstrap.ko._ckw
    static field_3667: typeof WorldSwitcher;

    // 780 obf: bootstrap.ko._ob
    static field_3124: typeof ScriptRunner;

    // 780 obf: bootstrap.ko._cla
    static field_3135: typeof ClientScriptHelpers;

    // 780 obf: bootstrap.ko._cld
    static field_3529: typeof AccountCreationManager;

    // 780 obf: bootstrap.ko._cia
    static field_3755: typeof LoginManager;

    // 780 obf: bootstrap.ko._clj
    static field_3955: { method_7: () => void };

    // 780 obf: bootstrap.ko._clm
    static field_2013: {
        method_2633: () => { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void };
        method_1555: () => { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void };
    };

    // 780 obf: bootstrap.ko._clq
    static field_3136: typeof ChatHistory;

    // 780 obf: bootstrap.ko._bwj
    static field_2357: typeof QuickChatManager;

    // 780 obf: bootstrap.ko._clv
    static field_3669: typeof class_61;

    // 780 obf: bootstrap.ko._cly
    static field_3668: typeof class_69;

    // 780 obf: bootstrap.ko._cmc
    static field_3137: typeof RelationshipManager;

    // 780 obf: bootstrap.ko._cmh
    static field_3138: typeof class_161;

    // 780 obf: bootstrap.ko._cmj
    static field_3514: typeof ClientWatch;

    // 780 obf: bootstrap.ko._cmm
    static field_1460: typeof PlayerList;

    // 780 obf: bootstrap.ko._nv
    static field_1461: typeof NPCList;

    // 780 obf: bootstrap.ko._cms
    static field_1693: typeof ProjectileList;

    // 780 obf: bootstrap.ko._cmu
    static field_1694: typeof SpotAnimationList;

    // 780 obf: bootstrap.ko._cmw
    static field_3095: typeof HintTrailList;

    // 780 obf: bootstrap.ko._cmy
    static field_3093: typeof HintArrowList;

    // 780 obf: bootstrap.ko._cnc
    static field_3142: typeof DelayedStateChange;

    // 780 obf: bootstrap.ko._cne
    static field_3126: typeof MinimapOverlay;

    // 780 obf: bootstrap.ko._cnh
    static field_1689: typeof MainLogicManager;

    // 780 obf: bootstrap.ko._cnl
    static field_3123: typeof RS2ClientConsole;

    // 780 obf: bootstrap.ko._cnn
    static field_3134: typeof ClientDebugOverlay;

    // 780 obf: bootstrap.ko._cnp
    static field_3830: typeof ClientDebugTopBar;

    // 780 obf: bootstrap.ko._cns
    static field_3509: typeof class_96;

    // 780 obf: bootstrap.ko._bwp
    static field_1459: typeof GameStateManager;

    // 780 obf: bootstrap.ko._cnw
    static field_4100: { method_7: (arg0: unknown) => void; mainDraw: () => void };

    // 780 obf: bootstrap.ko._cnz
    static field_3593: typeof class_144;

    // 780 obf: bootstrap.ko._cob
    static field_3121: typeof MapOverlayManager;

    // 780 obf: bootstrap.ko._cof
    static method_3789: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap.ko._bk
    static field_266: { getCanvasWidth: () => number; getCanvasHeight: () => number; field_927: unknown };

    // 780 obf: bootstrap.ko._coh
    static method_3859: (arg0: class_126) => void;

    // 780 obf: bootstrap.ko._bi
    static method_7: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => boolean;

    // 780 obf: bootstrap.ko._cor
    static field_3876: Js5Preloader;

    // 780 obf: bootstrap.ko._cqd
    static method_3860: () => void;

    // 780 obf: bootstrap.ko._cpz
    static method_3861: (arg0?: unknown) => undefined;

    // 780 obf: bootstrap.ko._cqa
    static method_3862: (arg0?: unknown) => undefined;

    // 780 obf: bootstrap.ko._cpw
    static field_1691: unknown;

    // 780 obf: bootstrap.ko._cpx
    static field_1692: unknown;

    // 780 obf: bootstrap.ko._cqc
    static method_3819: (arg0: string, arg1?: string) => void;

    // 780 obf: bootstrap.ko._rn
    static method_567: () => void;

    // 780 obf: bootstrap.ko._ij
    static mainDraw: () => void;

    // 780 obf: bootstrap.ko._cqf
    static method_3793: () => void;
}
// 780 obf: bootstrap.ko._cjs
Client.field_4078 = undefined;

// 780 obf: bootstrap.ko._cju
Client.method_3169 = () => {
    return Client.field_4078;
};

// 780 obf: bootstrap.ko._cjv
Client.method_3334 = (arg0: unknown): void => {
    Client.field_4078 = arg0;
};
// 780 obf: bootstrap.ko.n
let field_6737: ClientOptions | null = null;

// 780 obf: bootstrap.ko._cjx
Client.method_2625 = () => field_6737;
// 780 obf: bootstrap.ko.c
let field_6738: HostPlatformStats | null = null;

// 780 obf: bootstrap.ko._cjz
Client.method_3331 = () => field_6738;
// 780 obf: bootstrap.ko.j
let field_6739: HTMLElement | null = null;

// 780 obf: bootstrap.ko._ckb
Client.method_2697 = () => field_6739;
// 780 obf: bootstrap.ko.f
field_6726 = true;

// 780 obf: bootstrap.ko._ckd
Client.method_2484 = (): boolean => field_6726;
// 780 obf: bootstrap.ko.e
let field_6740 = true;

// 780 obf: bootstrap.ko._cke
Client.method_2624 = (): boolean => field_6740;
// 780 obf: bootstrap.ko._bo
Client.js5ResourceProvider = Js5ResourceProvider;
// 780 obf: bootstrap.ko._ib
Client.field_1427 = ConfigProvider;
// 780 obf: bootstrap.ko._ckf
Client.field_1458 = AssetBuilder;
// 780 obf: bootstrap.ko._ckh
Client.field_3941 = undefined;
// 780 obf: bootstrap.ko._cki
Client.field_3046 = FontProvider;
// 780 obf: bootstrap.ko._ckk
Client.sceneManager = SceneManager;
// 780 obf: bootstrap.ko._ckm
Client.field_3122 = EntityOverlay;
// 780 obf: bootstrap.ko._cko
Client.field_2980 = InventoryManager;
// 780 obf: bootstrap.ko.d
field_6727 = {} as {
    // 780 obf: bootstrap.clientParameters
    clientParameters: {
        method_3863: (arg0: unknown) => unknown;
        method_3792: (arg0: unknown) => unknown;
        field_3979: { value: unknown };
        field_2006: { value: unknown };
        field_3978: { value: unknown };
        field_3971: { value: unknown };
        field_2008: { value: unknown };
        field_3977: { value: unknown };
        field_3982: { value: unknown };
        field_3966: { value: unknown };
        field_3968: { value: unknown };
        field_3969: { value: unknown };
        field_3980: { value: unknown };
        field_3981: { value: unknown };
        field_3665: { value: unknown };
        field_2010: { value: unknown };
    };
    // 780 obf: bootstrap._ckq
    field_3047: typeof MiniMenu;
    // 780 obf: bootstrap._cku
    field_3094: { method_7: (arg0: unknown) => unknown };
    // 780 obf: bootstrap._ckw
    field_3667: typeof WorldSwitcher;
    // 780 obf: bootstrap._ob
    field_3124: typeof ScriptRunner;
    // 780 obf: bootstrap._cla
    field_3135: typeof ClientScriptHelpers;
    // 780 obf: bootstrap._cld
    field_3529: typeof AccountCreationManager;
    // 780 obf: bootstrap._cia
    field_3755: typeof LoginManager;
    // 780 obf: bootstrap._clj
    field_3955: { method_7: () => unknown };
    // 780 obf: bootstrap._clm
    field_2013: { method_7: (arg0: unknown) => unknown; method_2633: () => unknown; method_1555: () => unknown };
    // 780 obf: bootstrap._clq
    field_3136: typeof ChatHistory;
    // 780 obf: bootstrap._bwj
    field_2357: typeof QuickChatManager;
    // 780 obf: bootstrap._clv
    field_3669: typeof class_61;
    // 780 obf: bootstrap._cly
    field_3668: typeof class_69;
    // 780 obf: bootstrap._cmc
    field_3137: typeof RelationshipManager;
    // 780 obf: bootstrap._cmh
    field_3138: typeof class_161;
    // 780 obf: bootstrap._cmj
    field_3514: typeof ClientWatch;
    // 780 obf: bootstrap._cmm
    field_1460: typeof PlayerList;
    // 780 obf: bootstrap._nv
    field_1461: typeof NPCList;
    // 780 obf: bootstrap._cms
    field_1693: typeof ProjectileList;
    // 780 obf: bootstrap._cmu
    field_1694: typeof SpotAnimationList;
    // 780 obf: bootstrap._cmw
    field_3095: typeof HintTrailList;
    // 780 obf: bootstrap._cmy
    field_3093: typeof HintArrowList;
    // 780 obf: bootstrap._cnc
    field_3142: typeof DelayedStateChange;
    // 780 obf: bootstrap._cne
    field_3126: typeof MinimapOverlay;
    // 780 obf: bootstrap._cnh
    field_1689: typeof MainLogicManager;
    // 780 obf: bootstrap._cnl
    field_3123: typeof RS2ClientConsole;
    // 780 obf: bootstrap._cnn
    field_3134: typeof ClientDebugOverlay;
    // 780 obf: bootstrap._cnp
    field_3830: { method_7: (arg0: unknown) => unknown; method_3793: () => unknown };
    // 780 obf: bootstrap._cns
    field_3509: typeof class_96;
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;
    // 780 obf: bootstrap._cnw
    field_4100: { method_7: (arg0: unknown) => unknown; mainDraw: () => unknown };
    // 780 obf: bootstrap._cnz
    field_3593: typeof class_144;
    // 780 obf: bootstrap._cob
    field_3121: typeof MapOverlayManager;
    // 780 obf: bootstrap._cpw
    field_1691: unknown;
    // 780 obf: bootstrap._cpx
    field_1692: unknown;
};
// 780 obf: bootstrap.ko.clientParameters
(Client.clientParameters as { field_3665: { value: unknown } } | typeof class_137) = (field_6727.clientParameters as
    typeof field_6727.clientParameters | typeof class_137) = class_137;
// 780 obf: bootstrap.ko._ckq
Client.field_3047 = field_6727.field_3047 = MiniMenu;
// 780 obf: bootstrap.ko._cku
Client.field_3094 = (field_6727.field_3094 as { method_7: (arg0: unknown) => unknown } | typeof InterfaceManager) = InterfaceManager;
// 780 obf: bootstrap.ko._ckw
Client.field_3667 = field_6727.field_3667 = WorldSwitcher;
// 780 obf: bootstrap.ko._ob
Client.field_3124 = field_6727.field_3124 = ScriptRunner;
// 780 obf: bootstrap.ko._cla
Client.field_3135 = field_6727.field_3135 = ClientScriptHelpers;
// 780 obf: bootstrap.ko._cld
Client.field_3529 = field_6727.field_3529 = AccountCreationManager;
// 780 obf: bootstrap.ko._cia
Client.field_3755 = field_6727.field_3755 = LoginManager;
// 780 obf: bootstrap.ko._clj
Client.field_3955 = field_6727.field_3955 = AccountAppealLogin;
// 780 obf: bootstrap.ko._clm
(Client.field_2013 as
    | {
          method_2633: () => { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void };
          method_1555: () => { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void };
      }
    | typeof ConnectionManager) = (field_6727.field_2013 as
    { method_7: (arg0: unknown) => unknown; method_2633: () => unknown; method_1555: () => unknown } | typeof ConnectionManager) =
    ConnectionManager;
// 780 obf: bootstrap.ko._clq
Client.field_3136 = field_6727.field_3136 = ChatHistory;
// 780 obf: bootstrap.ko._bwj
Client.field_2357 = field_6727.field_2357 = QuickChatManager;
// 780 obf: bootstrap.ko._clv
Client.field_3669 = field_6727.field_3669 = class_61;
// 780 obf: bootstrap.ko._cly
Client.field_3668 = field_6727.field_3668 = class_69;
// 780 obf: bootstrap.ko._cmc
Client.field_3137 = field_6727.field_3137 = RelationshipManager;
// 780 obf: bootstrap.ko._cmh
Client.field_3138 = field_6727.field_3138 = class_161;
// 780 obf: bootstrap.ko._cmj
Client.field_3514 = field_6727.field_3514 = ClientWatch;
// 780 obf: bootstrap.ko._cmm
Client.field_1460 = field_6727.field_1460 = PlayerList;
// 780 obf: bootstrap.ko._nv
Client.field_1461 = field_6727.field_1461 = NPCList;
// 780 obf: bootstrap.ko._cms
Client.field_1693 = field_6727.field_1693 = ProjectileList;
// 780 obf: bootstrap.ko._cmu
Client.field_1694 = field_6727.field_1694 = SpotAnimationList;
// 780 obf: bootstrap.ko._cmw
Client.field_3095 = field_6727.field_3095 = HintTrailList;
// 780 obf: bootstrap.ko._cmy
Client.field_3093 = field_6727.field_3093 = HintArrowList;
// 780 obf: bootstrap.ko._cnc
Client.field_3142 = field_6727.field_3142 = DelayedStateChange;
// 780 obf: bootstrap.ko._cne
Client.field_3126 = field_6727.field_3126 = MinimapOverlay;
// 780 obf: bootstrap.ko._cnh
Client.field_1689 = field_6727.field_1689 = MainLogicManager;
// 780 obf: bootstrap.ko._cnl
Client.field_3123 = field_6727.field_3123 = RS2ClientConsole;
// 780 obf: bootstrap.ko._cnn
Client.field_3134 = field_6727.field_3134 = ClientDebugOverlay;
// 780 obf: bootstrap.ko._cnp
Client.field_3830 = field_6727.field_3830 = ClientDebugTopBar;
// 780 obf: bootstrap.ko._cns
Client.field_3509 = field_6727.field_3509 = class_96;
// 780 obf: bootstrap.ko._bwp
Client.field_1459 = field_6727.field_1459 = GameStateManager;
// 780 obf: bootstrap.ko._cnw
Client.field_4100 = field_6727.field_4100 = GameActivityOverlay as { method_7: (arg0: unknown) => void; mainDraw: () => void };
// 780 obf: bootstrap.ko._cnz
Client.field_3593 = field_6727.field_3593 = class_144;
// 780 obf: bootstrap.ko._cob
Client.field_3121 = field_6727.field_3121 = MapOverlayManager;

// 780 obf: bootstrap.ko._cof
Client.method_3789 = (arg0: unknown, arg1: unknown): void => {
    let var1 = '- ';
    var1 += '- ';
    let var2: CoordGrid | undefined = undefined;
    if (field_6734 !== undefined) {
        const var3 = field_6734.method_1481();
        if (var3 !== undefined) {
            var2 = new CoordGrid();
            var3.method_2660(var2, false);
        }
    }
    if (var2 !== undefined) {
        var1 += var2.level + ',' + var2.x + ',' + var2.field_954 + ' ';
    } else {
        var1 += '0,0,0 ';
    }
    var1 +=
        '1 ' +
        field_6737!.field_1305.getValue() +
        ' 1 ' +
        Client.field_266.getCanvasWidth() +
        ',' +
        Client.field_266.getCanvasHeight() +
        ' ';
    var1 += 'true ';
    var1 += field_6737!.field_1314.getValue() + ' ';
    var1 += (field_6737!.field_1320.getValue() === 1) + ' ';
    var1 += 'true ';
    var1 += field_6737!.field_1307.getValue() + ' ';
    var1 += 'true ';
    var1 += 0 + ' ';
    var1 += field_6733 + ' ';
    var1 += -1;
    var1 += ' ';
    if (Client.clientParameters.field_3665.value !== undefined) {
        var1 += Client.clientParameters.field_3665.value;
    } else {
        var1 += ',';
    }
    class_144.method_3852(arg0 as { stack: unknown }, arg1 + '|' + var1);
};

// 780 obf: bootstrap.ko._coh
Client.method_3859 = (arg0: class_126): void => {
    if ((window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal !== undefined) {
        (class_137 as typeof class_137 & { method_3863: (arg0: object | undefined) => void }).method_3863(
            (window as typeof window & { clientParametersLocal: object | undefined }).clientParametersLocal
        );
    } else if ((window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated !== undefined) {
        (class_137.method_3792 as ((arg0: Record<string, string> | undefined) => void) & typeof class_137.method_3792)(
            (window as typeof window & { clientParametersObfuscated: Record<string, string> | undefined }).clientParametersObfuscated
        );
    } else {
        throw new Error('676 ');
    }

    arg0.method_407(DiskCacheSizeOption.field_852 * 1024 * 1024);
    arg0.method_409('');
    arg0.method_411((class_137.field_3979 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_413(class_137.field_2006.value);
    arg0.method_417(
        (class_137.field_3978 as { id: number; name: string } & { value: { indexOf: (arg0: string) => number } }).value.indexOf(
            'https://'
        ) !== -1
    );
    arg0.method_421((class_137.field_3971 as { id: number; name: string } & { value: unknown }).value);
    arg0.method_415(class_137.field_2008.value);
    let var1 = 'client';
    const var2 = (class_137.field_3977 as { id: number; name: string } & { value: unknown }).value;
    if (var2 === undefined) {
        throw new Error('677 ');
    }
    if (var2 !== '') {
        var1 += '-' + var2;
    }
    arg0.method_419(var1);
    if ((class_137.field_3982 as { id: number; name: string } & { value: boolean }).value === true) {
        field_6740 = false;
        field_6726 = false;
    }
};

// 780 obf: bootstrap.ko._bi
Client.method_7 = (arg0: number, arg1: number, arg2: unknown, arg3: unknown): boolean => {
    field_6730 = arg0;
    field_6731 = arg1;
    if (class_137.field_2006.value === ModeWhere.field_548) {
        field_6729 = (field_6730 << 8) + field_6731;
    }
    let var1 = (class_137.field_3978 as { id: number; name: string } & { value: unknown }).value;
    var1 = (var1 as { substring: (arg0: unknown) => unknown }).substring((var1 as { indexOf: (arg0: string) => number }).indexOf('//') + 2);
    const var2 = (var1 as { indexOf: (arg0: string) => unknown }).indexOf('/');
    if (var2 !== -1) {
        var1 = (var1 as { substring: (arg0: number, arg1: unknown) => unknown }).substring(0, var2);
    }
    const var3 = (var1 as { indexOf: (arg0: string) => unknown }).indexOf(':');
    if (var3 !== -1) {
        var1 = (var1 as { substring: (arg0: number, arg1: unknown) => unknown }).substring(0, var3);
    }
    const var4 = (class_68 as ((arg0: { worldId: number; field_3655: unknown; method_3307: false }) => class_68) & typeof class_68)({
        worldId: (class_137.field_3966 as { id: number; name: string } & { value: number }).value,
        field_3655: var1,
        method_3307: false
    });
    const var5 = class_68({
        worldId: (class_137.field_3968 as { id: number; name: string } & { value: number }).value,
        field_3655: (class_137.field_3969 as { id: number; name: string } & { value: string }).value,
        method_3307: true
    });
    const var6 = class_68({
        worldId: (class_137.field_3980 as { id: number; name: string } & { value: number }).value,
        field_3655: (class_137.field_3981 as { id: number; name: string } & { value: string }).value,
        method_3307: true
    });
    (
        WorldSwitcher.method_7 as ((arg0: typeof Client, arg1: typeof var4, arg2: typeof var5, arg3: typeof var6) => void) &
            typeof WorldSwitcher.method_7
    )(Client, var4, var5, var6);
    (class_144.method_7 as ((arg0: typeof Client, arg1: number, arg2: number) => void) & typeof class_144.method_7)(
        Client,
        field_6730,
        field_6731
    );
    if (!method_5164(field_6726)) {
        return false;
    }
    field_6737 = ClientOptions();
    field_6738 = new HostPlatformStats({});
    Js5Archive.method_430(field_6737.field_1329.getValue());
    const var7 = 8 + Packet.method_280((class_137.field_3665 as { id: number; name: string } & { value: { length: number } }).value);
    if (isNaN(var7)) {
        throw new Error('678 ' + (class_137.field_3665 as { id: number; name: string } & { value: string }).value);
    }
    const var8 = new Packet(var7 + 2);
    var8.method_286(LoginProt.field_3585.field_1535);
    var8.method_286(var7);
    var8.method_290(field_6730);
    var8.method_290(field_6731);
    var8.method_297((class_137.field_3665 as { id: number; name: string } & { value: string }).value);
    let var9 = (class_137.field_2008.value as { field_2009: unknown }).field_2009;
    const var10 = (class_137.field_3977 as { id: number; name: string } & { value: unknown }).value;
    if (var10 !== '') {
        var9 += '-' + var10;
    }
    Js5ResourceProvider.method_7(
        var9,
        var4.method_3312(),
        var6.method_1554(),
        class_137.field_2008.value,
        var8.getData(),
        class_13.field_3846.length,
        Js5Archive,
        class_137.field_2010.value
    );
    Client.field_3876 = (
        Js5Preloader as ((arg0: typeof Js5ResourceProvider, arg1: typeof Js5Archive) => Js5Preloader) & typeof Js5Preloader
    )(Js5ResourceProvider, Js5Archive);
    field_6735 = (PlayerVarDomain as ((arg0: unknown) => PlayerVarDomain) & typeof PlayerVarDomain)({
        field_1427: ConfigProvider
    });
    (QuickChatManager.method_7 as ((arg0: typeof ConfigProvider) => void) & typeof QuickChatManager.method_7)(ConfigProvider);
    (
        ConfigProvider.method_7 as ((
            arg0: typeof Js5ResourceProvider,
            arg1: unknown,
            arg2: unknown,
            arg3: boolean,
            arg4: typeof field_6735,
            arg5: undefined,
            arg6: boolean,
            arg7: typeof QuickChatManager,
            arg8: boolean
        ) => void) &
            typeof ConfigProvider.method_7
    )(
        Js5ResourceProvider,
        class_137.field_2010.value,
        class_137.field_2008.value,
        false,
        field_6735,
        undefined,
        true,
        QuickChatManager,
        true
    );
    (AssetBuilder.method_7 as ((arg0: typeof Js5ResourceProvider, arg1: typeof ConfigProvider) => void) & typeof AssetBuilder.method_7)(
        Js5ResourceProvider,
        ConfigProvider
    );
    Client.field_3941 = new AssetBuilder2(Js5ResourceProvider, ConfigProvider, 2, 0, 20, 100);
    field_6739 = document.getElementById(arg3 as string);
    const displayOptions = new URLSearchParams(location.search);
    const ssaa = displayOptions.get('ssaa');
    if (field_6726) {
        Client.field_266 = RT7Core;
        (RT7Core.method_7 as ((arg0: unknown) => void) & typeof RT7Core.method_7)({
            canvasContainerElementID: arg2,
            canvasElementID: arg3,
            field_1258: false,
            antialias: false,
            supersampling: ssaa === '2' ? true : ssaa === '1' || ssaa === '0' ? false : undefined,
            js5ResourceProvider: Js5ResourceProvider,
            field_1073: Js5Archive.field_877,
            field_1074: Js5Archive.field_903,
            field_1254: Js5Archive.field_876,
            field_1075: Js5Archive.JS5_SPRITES,
            field_1255: Js5Archive.field_873,
            field_2281: Js5Archive.field_872,
            field_1252: Js5Archive.field_904,
            field_1253: Js5Archive.field_905,
            field_1006: Js5Archive.field_892,
            field_1041: Js5Archive.field_895,
            field_1017: Js5Archive.field_893,
            field_1018: 0,
            field_1019: 1,
            field_817: true,
            field_818: ShaderPreloadList,
            field_819: field_6737.method_1326(),
            field_1257: Client.method_3860
        });
        if (displayOptions.get('webgpu') !== '0') {
            upscaler = new SharpUpscaler(field_6739 as HTMLCanvasElement);
        }
    } else {
        Client.field_266 = DummyRT7Core;
        DummyRT7Core.method_7({
            canvasContainerElementID: arg2,
            canvasElementID: arg3,
            js5ResourceProvider: Js5ResourceProvider
        });
    }
    FontProvider.method_7(Js5ResourceProvider, !field_6726);
    FontRenderer.method_7(Client.field_266.field_927 as class_104);
    SceneManager.method_7(Js5ResourceProvider, RT7Core, ConfigProvider, AssetBuilder, Client.field_3941, field_6729, field_6737);
    InventoryManager.method_7(ConfigProvider);
    JavascriptFunction.method_1550(JavascriptFunction.field_1719, [
        Client.field_266.getCanvasWidth(),
        Client.field_266.getCanvasHeight(),
        LockedClientOption.method_67(),
        LockedClientOption.getMaxScreenSizeValue()
    ]);
    (MiniMenu.method_7 as ((arg0: typeof Client) => void) & typeof MiniMenu.method_7)(Client);
    (InterfaceManager.method_7 as ((arg0: typeof Client) => void) & typeof InterfaceManager.method_7)(Client);
    (ClientDraw2D.method_7 as ((arg0: typeof Client) => void) & typeof ClientDraw2D.method_7)(Client);
    (AccountCreationManager.method_7 as ((arg0: typeof Client) => void) & typeof AccountCreationManager.method_7)(Client);
    (LoginManager.method_7 as ((arg0: typeof Client) => void) & typeof LoginManager.method_7)(Client);
    ClientScriptHelpers.method_7(Client);
    ConnectionManager.method_7(Client);
    AccountAppealLogin.method_7();
    ChatHistory.method_7(Client);
    class_61.method_7(Client);
    (class_69.method_7 as ((arg0: typeof Client) => void) & typeof class_69.method_7)(Client);
    (RelationshipManager.method_7 as ((arg0: typeof Client) => void) & typeof RelationshipManager.method_7)(Client);
    class_161.method_7(Client);
    (ClientWatch.method_7 as ((arg0: typeof Client) => void) & typeof ClientWatch.method_7)(Client);
    (PlayerList.method_7 as ((arg0: typeof Client) => void) & typeof PlayerList.method_7)(Client);
    (NPCList.method_7 as ((arg0: typeof Client) => void) & typeof NPCList.method_7)(Client);
    (HintTrailList.method_7 as ((arg0: typeof Client) => void) & typeof HintTrailList.method_7)(Client);
    (HintArrowList.method_7 as ((arg0: typeof Client) => void) & typeof HintArrowList.method_7)(Client);
    (ProjectileList.method_7 as ((arg0: typeof Client) => void) & typeof ProjectileList.method_7)(Client);
    (SpotAnimationList.method_7 as ((arg0: typeof Client) => void) & typeof SpotAnimationList.method_7)(Client);
    (DelayedStateChange.method_7 as ((arg0: typeof Client) => void) & typeof DelayedStateChange.method_7)(Client);
    (MinimapOverlay.method_7 as ((arg0: typeof Client) => void) & typeof MinimapOverlay.method_7)(Client);
    (MainLogicManager.method_7 as ((arg0: typeof Client) => void) & typeof MainLogicManager.method_7)(Client);
    (EntityOverlay.method_7 as ((arg0: typeof Client) => void) & typeof EntityOverlay.method_7)(Client);
    (MapOverlayManager.method_7 as ((arg0: typeof Client) => void) & typeof MapOverlayManager.method_7)(Client);
    (RS2ClientConsole.method_7 as ((arg0: typeof Client) => void) & typeof RS2ClientConsole.method_7)(Client);
    (ClientDebugOverlay.method_7 as ((arg0: typeof Client) => void) & typeof ClientDebugOverlay.method_7)(Client);
    ClientDebugTopBar.method_7(Client);
    class_96.method_7(Js5ResourceProvider, Js5Archive.field_878, 'huffman');
    (GameStateManager.method_7 as ((arg0: typeof Client) => void) & typeof GameStateManager.method_7)(Client);
    (GameActivityOverlay.method_7 as ((arg0: typeof Client) => void) & typeof GameActivityOverlay.method_7)(Client);
    (field_6738.method_7 as ((arg0: typeof Client) => void) & typeof field_6738.method_7)(Client);
    (ScriptRunner.method_7 as ((arg0: typeof Client) => void) & typeof ScriptRunner.method_7)(Client);
    if (!class_66.field_3531) {
        SoundSystem.method_7(100, 3145728, field_6737, Client.method_3861, Client.method_3862);
    }
    Js5Archive.method_679((): void => {
        SoundSystem.method_1382((Js5Archive.field_906.method_429() ?? 0) > 0);
    });
    Client.field_1691 = field_6727.field_1691 = ObjStackList(Client);
    Client.field_1692 = field_6727.field_1692 = (
        LocationRequestPendingList as ((arg0: typeof Client) => ReturnType<typeof LocationRequestPendingList>) &
            typeof LocationRequestPendingList
    )(Client);
    field_6732 = new UID(LocalStoragePath.method_441('player'));
    field_6732.method_3181();
    return true;
};

// 780 obf: bootstrap.ko._cpz
Object.defineProperty(Client, 'method_3861', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_2013 === undefined) {
            return;
        }
        const var1 = Client.field_2013.method_2633();
        if (var1 !== undefined) {
            const var2 = var1.method_1557(ClientProt.field_1790);
            (var2.packet as { method_290: (arg0: {} | null) => void }).method_290(arg0);
            var1.method_1558(var2);
        }
    }
});

// 780 obf: bootstrap.ko._cqa
Object.defineProperty(Client, 'method_3862', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0?: unknown) => {
        if (arg0 === undefined || Client.field_2013 === undefined) {
            return;
        }
        const var1 = Client.field_2013.method_1555();
        if (var1 !== undefined) {
            const var2 = var1.method_1557(ClientProt.field_1789);
            (var2.packet as { method_290: (arg0: {} | null) => void }).method_290(arg0);
            var1.method_1558(var2);
        }
    }
});
// 780 obf: bootstrap.ko.p
const field_6741 = 2048;
// 780 obf: bootstrap.ko.a
const field_6742 = 221;
// 780 obf: bootstrap.ko.s
const field_6743 = 251;

// 780 obf: bootstrap.ko.t
method_5164 = (arg0: boolean): boolean => {
    let var1 = false;
    let var2 = '';
    if (arg0) {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebGLSupported: () => unknown }).isWebGLSupported()) {
            method_5165('webgl');
            return false;
        }
        const var3 = (GameShell.method_469() as { webGL: unknown }).webGL;
        if ((var3 as { data: { params: { maxTextureSize: number } } }).data.params.maxTextureSize < WebGLSupportQuery.MIN_TEXTURE_SIZE) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += class_51.MAX_TEXTURE_SIZE.id + ',';
        }
        if ((var3 as { data: { params: { maxFragmentUniformVectors: number } } }).data.params.maxFragmentUniformVectors < WebGLSupportQuery.MIN_FRAGMENT_UNIFORM_VECTORS) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += class_51.MAX_FRAGMENT_UNIFORM_VECTORS.id + ',';
        }
        if ((var3 as { data: { params: { maxVertexUniformVectors: number } } }).data.params.maxVertexUniformVectors < WebGLSupportQuery.MIN_VERTEX_UNIFORM_VECTORS) {
            var1 = true;
            if (var2.length <= 0) {
                var2 = 'fl=';
            }
            var2 += class_51.MAX_VERTEX_UNIFORM_VECTORS.id + ',';
        }
    }
    if (var1) {
        method_5165('hardware', var2);
        return false;
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isRequestAnimationFrameSupported: () => unknown }).isRequestAnimationFrameSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_51.field_4093.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_51.field_4094.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_51.field_4095.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_51.field_4096.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_51.field_4097.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemQuotaSupported: () => unknown }).isFileSystemQuotaSupported() && !(WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_51.field_4098.id + ',';
    }
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobSupported: () => unknown }).isBlobSupported()) {
        var1 = true;
        if (var2.length <= 0) {
            var2 = 'fl=';
        }
        var2 += class_51.field_4099.id + ',';
    }
    if (var1) {
        method_5165('html5', var2);
    }
    return !var1;
};

// 780 obf: bootstrap.ko._cqc
Client.method_3819 = (arg0: string, arg1?: string): void => {
    const var1 = WorldSwitcher.method_3324();
    field_6728 = var1!.method_1554() + '/error_game_' + arg0 + '.ws';
    if (arg1 !== undefined) {
        field_6728 += '?' + arg1;
    }
};
// 780 obf: bootstrap.ko.g
method_5165 = Client.method_3819;

// 780 obf: bootstrap.ko._cqd
Client.method_3860 = (): void => {
    upscaler?.destroy();
    upscaler = undefined;
    Client.method_3819('webgl_context');
    GameShell.method_455();
};

// 780 obf: bootstrap.ko._rn
Client.method_567 = (): void => {
    RT7Core.method_1278();
    GameStateManager.method_567();
};

// 780 obf: bootstrap.ko._ij
Client.mainDraw = (): void => {
    RT7Core.method_1278();
    GameActivityOverlay.mainDraw();
    upscaler?.present();
    if (firstLoginFrame && Client.getMainState() === ClientState.LOGINSCREEN && !GraphicsAutoSetup.isAutoSetupRunning() && !ShaderManager.isPreloadingShaders() && !ShaderManager.isShaderDeferred()) {
        firstLoginFrame = false;
        Client.method_2697()?.dispatchEvent(new CustomEvent('clientready', { bubbles: true }));
    }
};

// 780 obf: bootstrap.ko._cqf
Client.method_3793 = (): void => {
    upscaler?.destroy();
    upscaler = undefined;
    SoundManager.closeAudio();
    ClientDebugTopBar.method_3793();
    RT7Core.method_258();
    Js5ResourceProvider.method_258();
    let var1 = field_6728;
    if (var1 === undefined) {
        if (GameShell.method_456()) {
            const var2 = GameShell.method_470();
            if (var2 !== undefined) {
                var1 = (var2 as typeof var2 & { method_420: () => string | undefined }).method_420();
            }
            if (var1 === undefined) {
                var1 = WebPage.method_1554();
            }
        }
    }
    if (var1 !== undefined) {
        window.onbeforeunload = null;
        window.location = var1 as string & Location;
    }
};
