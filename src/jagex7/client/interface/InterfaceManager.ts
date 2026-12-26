import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { SceneManager } from '../../game/runetek5/scene/SceneManager';
import type { class_101 } from '../../unidentified/class_101';
import type { ChatHistory } from '../chat/ChatHistory';
import type { RS2ClientConsole } from '../debug/RS2ClientConsole';
import type { EntityOverlay } from '../draw/EntityOverlay';
import type { GameStateManager } from '../GameStateManager';
import type { RelationshipManager } from '../logic/social/RelationshipManager';
import type { NPCList } from '../scene/NPCList';
import type { PlayerList } from '../scene/PlayerList';
import type { ClientDebugOverlay } from './components/ClientDebugOverlay';
import type { Packet } from '../../bytepacking/Packet';
import type { EffectState } from '../../graphics/runetek7/effects/EffectState';
import type { MiniMap } from '../../game/runetek5/scene/minimap/MiniMap';
import type { Framebuffer } from '../../hal/render/rendertargets/Framebuffer';
import type { HookProperties } from '../../game/runetek5/config/iftype/componentproperties/HookProperties';
import type { class_144 } from '../../unidentified/class_144';
import { GameCursor } from '../../../host/GameCursor';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ModeGame } from '../../constants/ModeGame';
import { Priority } from '../../constants/Priority';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { StringTools } from '../../core/stringtools/StringTools';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { CustomCursorsOption } from '../../game/runetek5/clientoptions/options/CustomCursorsOption';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { ComponentClientCode } from '../../game/runetek5/config/iftype/ComponentClientCode';
import { ComponentPositionMode } from '../../game/runetek5/config/iftype/ComponentPositionMode';
import { ComponentSizeMode } from '../../game/runetek5/config/iftype/ComponentSizeMode';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';
import { DragRenderBehaviour } from '../../game/runetek5/config/iftype/DragRenderBehaviour';
import { InterfaceList } from '../../game/runetek5/config/iftype/InterfaceList';
import { MessageBox } from '../../game/runetek5/load/MessageBox';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { EffectManager } from '../../graphics/runetek7/effects/EffectManager';
import { RAWDecoder } from '../../image/RAWDecoder';
import { class_156 } from '../../unidentified/class_156';
import { class_5 } from '../../unidentified/class_5';
import { class_104 } from '../../unidentified/class_104';
import { class_111 } from '../../unidentified/class_111';
import { class_4 } from '../../unidentified/class_4';
import { ClientState } from '../ClientState';
import { ComponentDrag } from './ComponentDrag';
import { ComponentPool } from './ComponentPool';
import { fitLoginBackground, isWideLoginFooter } from './LoginBackground';
import { ClientComponentColourChooserHue } from './components/ClientComponentColourChooserHue';
import { ClientComponentColourChooserSaturationValue } from './components/ClientComponentColourChooserSaturationValue';
import { ClientComponentCompass } from './components/ClientComponentCompass';
import { ClientComponentMouseOverText } from './components/ClientComponentMouseOverText';
import { ClientComponentScene } from './components/ClientComponentScene';
import { ClientComponentWorldMapOverview } from './components/ClientComponentWorldMapOverview';
import { ClientLayer } from './components/ClientLayer';
import { ClientLine } from './components/ClientLine';
import { ClientRectangle } from './components/ClientRectangle';
import { ClientText } from './components/ClientText';

// 783 obf: bootstrap.bml.aF
let method_4864: (arg0: number) => void;
// 783 obf: bootstrap.bml.a7
let method_4865: () => void;
// 783 obf: bootstrap.bml.a9
let method_4866: (arg0: number, arg1: unknown) => unknown;
// 783 obf: bootstrap.bml.O
let method_4867: (arg0: unknown, arg1: unknown) => unknown;
// 783 obf: bootstrap.bml.aA
let method_4868: () => void;
// 783 obf: bootstrap.bml.aX
let method_4869: () => void;
// 783 obf: bootstrap.bml.aP
let method_4870: (arg0: boolean) => void;
// 783 obf: bootstrap.bml.aT
let method_4871: () => void;
// 783 obf: bootstrap.bml.ay
let method_4872: (arg0: number) => undefined;
// 783 obf: bootstrap.bml.at
let method_4873: (
    arg0:
        | {
              // 783 obf: bootstrap._hcz
              getInterfaceID: () => number;

              // 783 obf: bootstrap._hdh
              method_197: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
) => void;
// 783 obf: bootstrap.bml.ag
let method_4874: (arg0: boolean) => void;
// 783 obf: bootstrap.bml.z
let method_4875: (
    arg0: {
        // 783 obf: bootstrap._kuz
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 783 obf: bootstrap.bml.bF
let method_4876: (
    arg0: {
        method_199: () => number;
        getCurrentWidth: () => number;
        method_280: () => number;
        getCurrentHeight: () => number;
        method_282: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_289: () => unknown;
        method_196: () => number;
    }[],
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 783 obf: bootstrap.bml.K
let method_4877: (
    arg0: {
        getCurrentWidth: () => unknown;
        getCurrentHeight: () => unknown;
        method_207: () => number;
        setCurrentWidth: (arg0: unknown) => void;
        getDataWidth: () => unknown;
        method_209: () => number;
        setCurrentHeight: (arg0: unknown) => void;
        getDataHeight: () => unknown;
        method_215: () => number;
        method_217: () => number;
        getAspectRatioheight: () => number;
        method_258: () => { method_152: () => unknown };
        method_198: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 783 obf: bootstrap.bml.c
let method_4878: (
    arg0: {
        method_203: () => number;
        setCurrentX: (arg0: number) => void;
        getDataX: () => number;
        getCurrentWidth: () => number;
        method_205: () => number;
        setCurrentY: (arg0: number) => void;
        getDataY: () => number;
        getCurrentHeight: () => number;
    },
    arg1: number,
    arg2: number
) => void;
// 783 obf: bootstrap.bml.h
let method_4879: () => void;
// 783 obf: bootstrap.bml.bB
let method_4880: (arg0: number, arg1: number) => boolean;
// 783 obf: bootstrap.bml.ac
let method_4881: (
    arg0: {
        method_199: () => number;
        method_289: () => unknown;
        method_196: () => number;
        method_258: () => { method_145: () => unknown; method_147: () => unknown };
        method_198: () => unknown;
        getStaticID: () => number;
        getParentLayerID: () => unknown;
    }[],
    arg1: number
) => void;
// 783 obf: bootstrap.bml.aK
let method_4882: () => undefined;
// 783 obf: bootstrap.bml.v
let method_4883: () => void;
// 783 obf: bootstrap.bml.aH
let method_4884: (arg0: {
    method_234: () => {
        method_20: () => unknown[][];
        method_26: () => unknown;
        method_28: () => number[];
        method_22: () => unknown[][];
        method_24: () => number[];
        method_27: (arg0: Int32Array) => void;
    };
    method_196: () => number;
    getStaticID: () => number;
    method_236: () => string;
    method_258: () => { method_94: () => unknown };
    method_198: () => number;
    method_270: () => number;
    method_223: () => number;
    method_225: () => number;
    method_233: () => class_156 | undefined;
    method_255: () => string;
    method_260: () => unknown;
}) => void;
// 783 obf: bootstrap.bml.o
let method_4885: (
    arg0: {
        method_258: () => {
            method_127: () => unknown;
            method_72: () => boolean;
            method_155: () => boolean;
            method_156: (arg0: boolean) => void;
            method_76: () => unknown;
            method_78: () => unknown;
            method_80: () => unknown;
            method_82: () => unknown;
            method_153: () => boolean;
            method_154: (arg0: boolean) => void;
            method_84: () => unknown;
            method_86: () => unknown;
            method_88: () => unknown;
            method_121: () => unknown;
            method_157: () => number;
            method_73: () => boolean;
            method_110: () => unknown;
            method_165: () => number;
            method_112: () => unknown[];
            method_166: (arg0: number) => void;
            method_114: () => unknown;
            method_167: () => number;
            method_116: () => unknown[];
            method_168: (arg0: number) => void;
            method_118: () => unknown;
            method_169: () => number;
            method_119: () => unknown[];
            method_170: (arg0: number) => void;
            method_98: () => unknown;
            method_159: () => number;
            method_100: () => unknown[];
            method_160: (arg0: number) => void;
            method_102: () => unknown;
            method_161: () => number;
            method_104: () => unknown;
            method_162: (arg0: number) => void;
            method_106: () => unknown;
            method_163: () => number;
            method_108: () => unknown;
            method_164: (arg0: number) => void;
            method_130: () => unknown;
            method_133: () => unknown;
            method_135: () => unknown;
            method_137: () => unknown;
            method_139: () => unknown;
            method_143: () => unknown;
            method_141: () => unknown;
            method_149: () => unknown;
            method_158: (arg0: number) => void;
            method_131: () => unknown;
        };
        method_198: () => number;
    },
    arg1: number,
    arg2: number,
    arg3: boolean,
    arg4: boolean,
    arg5: boolean,
    arg6: {
        // 783 obf: bootstrap.position
        position: { x: number; y: number };
    }
) => void;
// 783 obf: bootstrap.bml.aE
let method_4886: (
    arg0: {
        method_219: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_253: () => number;
        method_191: (
            arg0: {
                method_2116: () => { field_1622: unknown };
                method_3565: () => unknown;
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_159: {
                    field_215: { method_1120: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_711: () => unknown;
                    method_806: () => unknown;
                    method_1557: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1581: number;
                    field_1582: number;
                    method_807: () => unknown;
                    method_1147: () => unknown;
                    method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1148: () => unknown;
                };
                field_2052: unknown;
                field_1693: typeof GameStateManager;
                clientParameters: { field_2271: { value: unknown }; field_2270: { value: unknown } };
                field_3050: { method_698: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_2678: { method_698: () => unknown; mainDraw: () => unknown };
                getMainState: () => number;
                method_2660: () => boolean;
                field_3703: { method_698: (arg0: unknown) => unknown };
                field_2701: { method_386: () => unknown; method_387: () => unknown };
                field_2703: {
                    mainDraw: () => unknown;
                    method_3566: () => number;
                    isOpen: () => boolean;
                    method_388: () => unknown;
                    method_3567: (arg0: unknown) => unknown;
                    method_3602: (arg0: unknown) => unknown;
                };
                field_3742: { method_2520: (arg0: unknown) => unknown };
                field_2840: { method_2438: (arg0: unknown) => unknown; method_2750: (arg0: unknown) => unknown };
                field_2649: { method_2620: () => unknown };
                field_2702: { method_386: () => unknown; method_387: () => unknown };
                sceneManager: { method_1745: () => unknown };
                field_2676: { method_3603: () => unknown };
                field_2998: { method_3604: () => unknown };
                field_3743: { method_3605: () => unknown };
            },
            arg1: number,
            arg2: number
        ) => unknown;
        method_274: (
            arg0: {
                method_3499: () => unknown;
                method_2435: () => InterfaceList;
                method_2522: () => typeof ComponentPool;
                method_2246: () => number;
                method_3568: () => unknown[];
                method_327: () => number;
                method_2244: () => unknown[];
                method_2245: () => number;
                method_2243: () => void;
                method_3434: () => number;
                method_3454: () => boolean;
                method_3435: () => unknown;
                method_3456: (arg0: number) => undefined;
                method_2524: () => unknown;
                method_2525: (arg0: { getStaticID: unknown; method_196: unknown }) => void;
                method_3313: () => void;
                method_3564: () => boolean;
                method_3562: () => boolean;
                method_3569: (arg0: boolean) => void;
                method_1747: () => unknown;
                method_3500: (arg0: unknown) => void;
                method_3501: () => { x: unknown; y: unknown; w: unknown; field_428: unknown };
                method_3498: () => boolean;
                method_3430: (arg0: boolean) => void;
                method_3570: (arg0: unknown) => void;
                method_2601: () => boolean;
                method_2602: () => number;
                method_3571: () => number;
                method_3572: () => string | null;
                method_3573: (arg0: string | null) => void;
                method_3574: () => null;
                method_3575: (arg0: unknown) => void;
                method_3576: () => number;
                method_2600: () => unknown;
                method_2598: () => unknown;
                method_2599: () => number;
                method_3577: () => number;
                method_2669: (arg0: unknown) => void;
                method_1904: () => void;
                method_2802: (arg0: unknown) => void;
                method_2803: (arg0: unknown) => void;
                method_1905: (arg0: unknown) => void;
                method_3578: (arg0: unknown) => void;
                method_1906: (arg0: unknown) => void;
                method_2706: () => void;
                method_3579: () => void;
                method_2939: () => void;
                method_2940: () => void;
                method_3552: () => void;
                method_3580: (arg0: number) => void;
                method_3581: (arg0: number) => void;
                method_3582: (arg0: number) => void;
                method_3583: () => number;
                method_3584: () => number;
                method_3585: (arg0: number) => void;
                method_3586: () => number;
                method_3587: (arg0: { method_3384: unknown; method_3386: unknown }) => void;
                method_3588: () => undefined;
                method_3589: () => undefined;
                method_3590: (arg0: boolean) => void;
                method_3591: () => boolean;
                method_1: (arg0: {
                    method_2116: unknown;
                    method_3565: unknown;
                    js5ResourceProvider: unknown;
                    field_159: unknown;
                    field_2052: unknown;
                    field_1693: unknown;
                    clientParameters: unknown;
                    field_3050: unknown;
                    field_2678: unknown;
                    getMainState: unknown;
                    method_2660: unknown;
                    field_3703: unknown;
                    field_2701: unknown;
                    field_2703: unknown;
                    field_3742: unknown;
                    field_2840: unknown;
                    field_2649: unknown;
                    field_2702: unknown;
                    sceneManager: unknown;
                    field_2676: unknown;
                    field_2998: unknown;
                    field_3743: unknown;
                }) => void;
                method_2501: (arg0: number, arg1: number) => void;
                method_698: (arg0: number) => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3453: (arg0: number) => void;
                method_3592: () => void;
                method_2436: (arg0: unknown) => void;
                method_3593: () => void;
                method_3452: (arg0: number) => undefined;
                method_3455: (arg0: { method_197: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3457: (arg0: { getInterfaceID: unknown; method_197: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3458: (arg0: { method_197: unknown; method_3068: unknown }, arg1: number) => void;
                method_3594: () => undefined;
                method_2527: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3436: unknown }
                ) => undefined;
                method_3459: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_233: (arg0: { method_196: unknown; getStaticID: unknown; method_233: unknown } | undefined) => class_156;
                method_3595: (
                    arg0: { method_258: unknown; method_243: unknown; method_196: unknown; getStaticID: unknown; method_233: unknown },
                    arg1: unknown
                ) => number;
                method_3596: (arg0: {
                    method_255: unknown;
                    method_196: unknown;
                    getStaticID: unknown;
                    method_233: unknown;
                }) => string | null;
                method_3432: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_280: unknown;
                        getCurrentHeight: unknown;
                        method_282: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_289: unknown;
                        method_196: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3431: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_207: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_209: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_215: unknown;
                        method_217: unknown;
                        getAspectRatioheight: unknown;
                        method_258: unknown;
                        method_198: unknown;
                        method_203: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_205: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3436: unknown }
                ) => void;
                method_3460: (arg0: number) => void;
                method_2748: (
                    arg0: {
                        method_258: unknown;
                        method_198: unknown;
                        method_196: unknown;
                        getStaticID: unknown;
                        method_270: unknown;
                        method_223: unknown;
                        method_225: unknown;
                        method_233: unknown;
                        method_255: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2747: () => undefined;
                method_3502: (
                    arg0: { method_3436: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3597: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_296: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_295: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3598: () => unknown;
                method_3599: () => number;
                method_3600: () => number;
                method_3545: (arg0: number, arg1: number, arg2: unknown) => void;
                method_3546: () => { texture: unknown; width: unknown; height: unknown; field_909: unknown; field_910: unknown };
                method_2749: (
                    arg0: {
                        method_258: unknown;
                        method_198: unknown;
                        method_260: unknown;
                        method_270: unknown;
                        method_196: unknown;
                        getStaticID: unknown;
                        method_233: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3433: (
                    arg0: { method_247: unknown; method_196: unknown; getStaticID: unknown; method_233: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2526: () => undefined;
                method_3601: () => void;
            },
            arg1: {
                method_2116: () => { field_1622: unknown };
                method_3565: () => unknown;
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_159: {
                    field_215: { method_1120: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_711: () => unknown;
                    method_806: () => unknown;
                    method_1557: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1581: number;
                    field_1582: number;
                    method_807: () => unknown;
                    method_1147: () => unknown;
                    method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1148: () => unknown;
                };
                field_2052: unknown;
                field_1693: typeof GameStateManager;
                clientParameters: { field_2271: { value: unknown }; field_2270: { value: unknown } };
                field_3050: { method_698: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_2678: { method_698: () => unknown; mainDraw: () => unknown };
                getMainState: () => number;
                method_2660: () => boolean;
                field_3703: { method_698: (arg0: unknown) => unknown };
                field_2701: { method_386: () => unknown; method_387: () => unknown };
                field_2703: {
                    mainDraw: () => unknown;
                    method_3566: () => number;
                    isOpen: () => boolean;
                    method_388: () => unknown;
                    method_3567: (arg0: unknown) => unknown;
                    method_3602: (arg0: unknown) => unknown;
                };
                field_3742: { method_2520: (arg0: unknown) => unknown };
                field_2840: { method_2438: (arg0: unknown) => unknown; method_2750: (arg0: unknown) => unknown };
                field_2649: { method_2620: () => unknown };
                field_2702: { method_386: () => unknown; method_387: () => unknown };
                sceneManager: { method_1745: () => unknown };
                field_2676: { method_3603: () => unknown };
                field_2998: { method_3604: () => unknown };
                field_3743: { method_3605: () => unknown };
            },
            arg2: number,
            arg3: number
        ) => void;
    }[],
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown
) => void;
// 783 obf: bootstrap.bml.af
let method_4887: (
    arg0: {
        // 783 obf: bootstrap._hhe
        method_258: () => { method_123: () => unknown };

        // 783 obf: bootstrap._gaj
        method_198: () => number;

        // 783 obf: bootstrap._hhh
        method_260: () => unknown;

        // 783 obf: bootstrap._hia
        method_270: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => number;

        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hfr
        method_233: () => class_156 | undefined;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: number,
    arg4: string
) => undefined;
// 783 obf: bootstrap.bml.aO
let method_4888: (
    arg0: {
        method_2172: (arg0: unknown) => {
            packet: { method_456: (arg0: unknown) => void; method_506: (arg0: unknown) => void; method_458: (arg0: unknown) => void };
        };
        method_2173: (arg0: {
            packet: { method_456: (arg0: number) => void; method_506: (arg0: number) => void; method_458: (arg0: number) => void };
        }) => void;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
) => void;
// 783 obf: bootstrap.bml.ai
let method_4889: (
    arg0: {
        method_2172: (arg0: unknown) => {
            packet: {
                method_454: (arg0: number) => void;
                method_465: (arg0: { length: unknown }) => void;
                method_458: (arg0: unknown) => void;
                method_497: (arg0: number) => void;
                method_456: (arg0: unknown) => void;
            };
        };
        method_2173: (arg0: {
            packet: {
                method_454: (arg0: number) => void;
                method_465: (arg0: { length: unknown }) => void;
                method_458: (arg0: number) => void;
                method_497: (arg0: number) => void;
                method_456: (arg0: number) => void;
            };
        }) => void;
    },
    arg1: number,
    arg2: unknown,
    arg3: unknown,
    arg4: {
        // 783 obf: bootstrap.length
        length: number;
    }
) => void;
// 783 obf: bootstrap.bml.ad
let method_4890: (
    arg0: {
        // 783 obf: bootstrap._hgm
        method_247: () => unknown;

        // 783 obf: bootstrap._hdc
        method_196: () => number;

        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hfr
        method_233: () => class_156 | undefined;
    },
    arg1: number,
    arg2: number,
    arg3: { method_3436: () => unknown } | null
) => undefined;
// 783 obf: bootstrap.bml.an
let method_4891: () => void;
// 783 obf: bootstrap.bml.ar
let method_4892: () => number[];
// 783 obf: bootstrap.bml.bm
let method_4893: () => unknown;
// 783 obf: bootstrap.bml.aa
let method_4894: () => void;

// Candidate method: _nzw = resetInterfaceAnimations
// Candidate method: _obo = resumePauseButton

// 783 obf: bootstrap.bml.ap
let field_6114: {
    // 783 obf: bootstrap._cjm
    method_2116: () => { field_1622: { getValue: () => unknown } };

    // 783 obf: bootstrap._cjo
    method_3565: () => unknown;
    // 783 obf: bootstrap._bi
    js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => unknown };
    // 783 obf: bootstrap._bh
    field_159: {
        field_215: { method_1120: () => void };
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_808: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_711: () => void;
        method_806: () => void;
        method_1557: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        field_1581: number;
        field_1582: number;
        method_807: () => void;
        method_1147: () => void;
        method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_1148: () => void;
    };
    // 783 obf: bootstrap._ie
    field_2052: unknown;
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;
    // 783 obf: bootstrap.clientParameters
    clientParameters: { field_2271: { value: { id: number } }; field_2270: { value: unknown } };
    // 783 obf: bootstrap._cmw
    field_3050: typeof RS2ClientConsole;
    // 783 obf: bootstrap._cmz
    field_2678: typeof ClientDebugOverlay;

    // 783 obf: bootstrap._cjb
    getMainState: () => number;

    // 783 obf: bootstrap._cjs
    method_2660: () => unknown;
    // 783 obf: bootstrap._cka
    field_3703: typeof EntityOverlay;
    // 783 obf: bootstrap._od
    field_2701: typeof NPCList;
    // 783 obf: bootstrap._ckf
    field_2703: {
        mainDraw: () => void;
        method_3566: () => number;
        isOpen: () => unknown;
        method_388: () => void;
        method_3567: (arg0: {
            method_219: () => unknown;
            method_199: () => number;
            method_200: () => unknown;
            method_257: () => unknown;
            method_275: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            getCurrentWidth: () => number;
            getCurrentHeight: () => number;
            opKeyEnabled: () => unknown;
            method_2991: () => boolean;
            method_231: () => number;
            method_2996: () => number;
            method_270: () => number;
            method_3008: () => number;
            method_2980: () => unknown;
            method_2978: () => number;
            method_227: () => unknown;
            method_221: () => number;
            method_276: (
                arg0: {
                    method_3499: unknown;
                    method_2435: unknown;
                    method_2522: unknown;
                    method_2246: unknown;
                    method_3568: unknown;
                    method_327: unknown;
                    method_2244: unknown;
                    method_2245: unknown;
                    method_2243: unknown;
                    method_3434: unknown;
                    method_3454: unknown;
                    method_3435: unknown;
                    method_3456: unknown;
                    method_2524: unknown;
                    method_2525: unknown;
                    method_3313: unknown;
                    method_3564: unknown;
                    method_3562: unknown;
                    method_3569: unknown;
                    method_1747: unknown;
                    method_3500: unknown;
                    method_3501: unknown;
                    method_3498: unknown;
                    method_3430: unknown;
                    method_3570: unknown;
                    method_2601: unknown;
                    method_2602: unknown;
                    method_3571: unknown;
                    method_3572: unknown;
                    method_3573: unknown;
                    method_3574: unknown;
                    method_3575: unknown;
                    method_3576: unknown;
                    method_2600: unknown;
                    method_2598: unknown;
                    method_2599: unknown;
                    method_3577: unknown;
                    method_2669: unknown;
                    method_1904: unknown;
                    method_2802: unknown;
                    method_2803: unknown;
                    method_1905: unknown;
                    method_3578: unknown;
                    method_1906: unknown;
                    method_2706: unknown;
                    method_3579: unknown;
                    method_2939: unknown;
                    method_2940: unknown;
                    method_3552: unknown;
                    method_3580: unknown;
                    method_3581: unknown;
                    method_3582: unknown;
                    method_3583: unknown;
                    method_3584: unknown;
                    method_3585: unknown;
                    method_3586: unknown;
                    method_3587: unknown;
                    method_3588: unknown;
                    method_3589: unknown;
                    method_3590: unknown;
                    method_3591: unknown;
                    method_1: unknown;
                    method_2501: unknown;
                    method_698: unknown;
                    mainDraw: unknown;
                    method_3453: unknown;
                    method_3592: unknown;
                    method_2436: unknown;
                    method_3593: unknown;
                    method_3452: unknown;
                    method_3455: unknown;
                    method_3457: unknown;
                    method_3458: unknown;
                    method_3594: unknown;
                    method_2527: unknown;
                    method_3459: unknown;
                    method_233: unknown;
                    method_3595: unknown;
                    method_3596: unknown;
                    method_3432: unknown;
                    method_3431: unknown;
                    method_3460: unknown;
                    method_2748: unknown;
                    method_2747: unknown;
                    method_3502: unknown;
                    method_3597: unknown;
                    method_296: unknown;
                    method_295: unknown;
                    method_3598: unknown;
                    method_3599: unknown;
                    method_3600: unknown;
                    method_3545: unknown;
                    method_3546: unknown;
                    method_2749: unknown;
                    method_3433: unknown;
                    method_2526: unknown;
                    method_3601: unknown;
                },
                arg1: unknown,
                arg2: number,
                arg3: number,
                arg4: boolean,
                arg5: { x: unknown; y: unknown },
                arg6: boolean,
                arg7: number,
                arg8: number,
                arg9: number,
                arg10: number,
                arg11: number,
                arg12: number
            ) => void;
            method_272: () => number;
            method_273: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_289: () => unknown;
            method_196: () => number;
            method_234: () => {
                method_20: unknown;
                method_26: unknown;
                method_28: unknown;
                method_22: unknown;
                method_24: unknown;
                method_27: unknown;
            };
            getStaticID: () => unknown;
            method_236: () => unknown;
            method_258: () => { method_94: unknown };
            method_198: () => unknown;
            method_223: () => number;
            method_225: () => number;
            method_233: () => unknown;
            method_255: () => string;
            method_247: () => unknown;
            method_260: () => unknown;
        }) => void;
        method_3602: (arg0: number[]) => void;
    };
    // 783 obf: bootstrap._ckq
    field_3742: { method_2520: (arg0: unknown) => void };
    // 783 obf: bootstrap._of
    field_2840: {
        method_2438: (arg0: unknown) => void;
        method_2750: (
            arg0: { method_2737: () => unknown; method_2738: () => { getStaticID: unknown; method_197: unknown } } | HookRequest
        ) => void;
    };
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2620: () =>
            | { method_2172: (arg0: unknown) => unknown; method_2173: (arg0: unknown) => void }
            | { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void };
    };
    // 783 obf: bootstrap._clx
    field_2702: typeof PlayerList;
    // 783 obf: bootstrap._cjz
    sceneManager: { method_1745: () => unknown };
    // 783 obf: bootstrap._cld
    field_2676: typeof ChatHistory;
    // 783 obf: bootstrap._cln
    field_2998: typeof RelationshipManager;
    // 783 obf: bootstrap._clr
    field_3743: typeof class_101;
};
// 783 obf: bootstrap.bml.br
let field_6115: {
    // 783 obf: bootstrap._bre
    method_1120: () => void;
};
// 783 obf: bootstrap.bml.n
let field_6116: unknown;

// 783 obf: bootstrap.bml.j
let field_6117: InterfaceList;

// 783 obf: bootstrap.bml.V
const field_6118 = ComponentPool;

// 783 obf: bootstrap.bml.bc
let field_6119 = 0;

// 783 obf: bootstrap.bml.Z
const field_6120 = new Array<unknown>(10);

// 783 obf: bootstrap.bml.aV
let field_6121 = 0;

// 783 obf: bootstrap.bml.ah
const field_6122 = new Array<{ keyChar: number; keyCode: unknown }>(10);

// 783 obf: bootstrap.bml.G
let field_6123 = 0;

// 783 obf: bootstrap.bml.a3
const field_6124 = 1;
// 783 obf: bootstrap.bml.a6
const field_6125 = 2;
// 783 obf: bootstrap.bml.R
const field_6126 = 4;
// 783 obf: bootstrap.bml.b
const field_6127 = 8;
// 783 obf: bootstrap.bml.e
let field_6128 = -1;
let field_6129 = -1;
// 783 obf: bootstrap.bml.t
let field_6130 = -1;

// 783 obf: bootstrap.bml.D
let field_6131: {
    // 783 obf: bootstrap._kuz
    getTopLevelComponents: () => unknown;

    // 783 obf: bootstrap._hcz
    getInterfaceID: () => unknown;
} | null = null;

// 783 obf: bootstrap.bml.ab
const field_6132: Record<number, undefined> = {};

// 783 obf: bootstrap.bml.y
const field_6133: Record<number, class_156[]> = {};
// 783 obf: bootstrap.bml.az
let field_6134: {
    // 783 obf: bootstrap._hdd
    getStaticID: () => number;

    // 783 obf: bootstrap._hdc
    method_196: () => number;
} | null = null;

// 783 obf: bootstrap.bml.m
let field_6135 = false;

// 783 obf: bootstrap.bml.S
let field_6136 = true;

// 783 obf: bootstrap.bml.bh
let field_6137: unknown;

// 783 obf: bootstrap.bml.ax
const field_6138 = {
    // 783 obf: bootstrap.bml.x
    x: 0,
    // 783 obf: bootstrap.bml.y
    y: 0,
    // 783 obf: bootstrap.bml.w
    w: 0,
    // 783 obf: bootstrap.bml._bwh
    field_428: 0
};

// 783 obf: bootstrap.bml.ae
let field_6139 = true;

// 783 obf: bootstrap.bml.aq
const field_6140 = new ArrayQueue(false);

// 783 obf: bootstrap.bml.Y
const field_6141 = new ArrayQueue<HookRequest>(false);
// 783 obf: bootstrap.bml.al
const field_6142 = new ArrayQueue<HookRequest>(false);
// 783 obf: bootstrap.bml.A
let field_6143 = false;

// 783 obf: bootstrap.bml.a8
let field_6144 = 0;

// 783 obf: bootstrap.bml.P
let field_6145 = -1;

// 783 obf: bootstrap.bml.k
let field_6146: string | null = null;

// 783 obf: bootstrap.bml.s
let field_6147: {} | null = null;

// 783 obf: bootstrap.bml.x
let field_6148 = -1;

// 783 obf: bootstrap.bml.U
let field_6149: unknown;

// 783 obf: bootstrap.bml.bt
let field_6150: unknown;

// 783 obf: bootstrap.bml.I
let field_6151: number;

// 783 obf: bootstrap.bml.aL
let field_6152 = 1;

// 783 obf: bootstrap.bml.a
const field_6153 = 32;
// 783 obf: bootstrap.bml.u
const field_6154 = field_6153 - 1;
// 783 obf: bootstrap.bml.au
const field_6155 = new Array<unknown>(field_6153);
// 783 obf: bootstrap.bml.bG
let field_6156 = 0;

// 783 obf: bootstrap.bml.f
const field_6157 = new Array<unknown>(field_6153);
// 783 obf: bootstrap.bml.bx
let field_6158 = 0;

// 783 obf: bootstrap.bml.B
const field_6159 = new Array<unknown>(field_6153);
// 783 obf: bootstrap.bml.bv
let field_6160 = 0;

// 783 obf: bootstrap.bml.ak
const field_6161 = new Array<unknown>(field_6153);
// 783 obf: bootstrap.bml.bp
let field_6162 = 0;

// 783 obf: bootstrap.bml.aU
const field_6163 = new Array<unknown>(field_6153);
// 783 obf: bootstrap.bml.bE
let field_6164 = 0;

// 783 obf: bootstrap.bml.X
const field_6165 = new Array<unknown>(field_6153);
// 783 obf: bootstrap.bml.bD
let field_6166 = 0;

// 783 obf: bootstrap.bml.T
let field_6167 = 0;

// 783 obf: bootstrap.bml.aZ
let field_6168 = 0;

// 783 obf: bootstrap.bml.M
let field_6169 = 0;

// 783 obf: bootstrap.bml.a2
let field_6170 = 0;

// 783 obf: bootstrap.bml.L
let field_6171 = 0;

// 783 obf: bootstrap.bml.aM
let field_6172 = -1;
let field_6173 = -1;

// 783 obf: bootstrap.bml.a5
let field_6174 = -1;

// 783 obf: bootstrap.bml.bf
let field_6175 = -1;

// 783 obf: bootstrap.bml.C
let field_6176 = -1;

// 783 obf: bootstrap.bml.Q
let field_6177 = -1;

// 783 mapped synthetic binding
const cursorRenderer = new GameCursor();

// 783 obf: bootstrap.bml.W
const method_4895 = (arg0: number): void => {
    const enabled = field_6114.method_2116().field_1622.getValue() === CustomCursorsOption.field_918;
    cursorRenderer.update(
        field_6114.method_3565() as HTMLCanvasElement,
        enabled ? arg0 : -1,
        (id: unknown) => {
            const file = field_6114.js5ResourceProvider.getFile(Js5Archive.JS5_CONFIG, 33, id, Js5FetchPriority.COPY, Priority.HIGH);
            return file == null ? file : GameCursor.decodeConfig(file as { g1(): number; gSmart2or4null(): number });
        },
        (spriteId: unknown) => {
            const file = field_6114.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, spriteId, 0, Js5FetchPriority.COPY, Priority.HIGH);
            return file == null ? file : RAWDecoder.loadSprite(file as Packet);
        }
    );
    field_6177 = arg0;
};
// 783 obf: bootstrap.bml.aw
let field_6178: MiniMap | undefined = undefined;

// 783 obf: bootstrap.bml.q
let field_6179 = false;

// 783 obf: bootstrap.bml.aF
method_4864 = (arg0: number): void => {
    field_6130 = arg0;
    field_6131 = null;
};

// 783 obf: bootstrap.bml.a7
method_4865 = (): void => {
    if (field_6130 !== -1) {
        field_6130 = -1;
        field_6117.method_2445(field_6130, field_6118);
        field_6131 = null;
    }
    for (const var1 in field_6132) {
        const var2 = field_6132[var1];
        if (var2 !== undefined) {
            method_4873(var2, true, false);
        }
    }
    field_6134 = null;
};

// 783 obf: bootstrap.bml.aB
const method_4897 = (arg0: unknown): void => {
    field_6114.field_3742.method_2520(arg0);
};

// 783 obf: bootstrap.bml.a4
let field_6181: typeof field_6117.method_3543 | undefined = undefined;
// 783 obf: bootstrap.bml.bb
let field_6182: typeof field_6117.method_3544 | undefined = undefined;

// 783 obf: bootstrap.bml.a9
method_4866 = (arg0: number, arg1: unknown) => {
    let var1 = undefined;
    const selector = arg0;
    if (selector === ComponentType.field_72) {
        var1 = ClientLayer;
    } else if (selector === ComponentType.field_73) {
        var1 = ClientRectangle;
    } else if (selector === ComponentType.field_74) {
        var1 = ClientText;
    } else if (selector === ComponentType.field_75) {
        var1 = class_104;
    } else if (selector === ComponentType.field_76) {
        var1 = class_111;
    } else if (selector === ComponentType.field_77) {
        var1 = ClientLine;
    }
    const selector2 = arg1;
    if (selector2 === ComponentClientCode.field_46) {
        if (arg0 !== ComponentType.field_72) {
            throw new Error('1549 ' + arg0);
        }
        var1 = class_4;
    } else if (selector2 === ComponentClientCode.field_47) {
        if (arg0 !== ComponentType.field_75) {
            throw new Error('1550 ' + arg0);
        }
        var1 = ClientComponentCompass;
    } else if (selector2 === ComponentClientCode.field_49) {
        if (arg0 !== ComponentType.field_72) {
            throw new Error('1551 ' + arg0);
        }
        var1 = ClientComponentWorldMapOverview;
    } else if (selector2 === ComponentClientCode.field_54) {
        if (arg0 !== ComponentType.field_72) {
            throw new Error('1552 ' + arg0);
        }
        var1 = ClientComponentColourChooserHue;
    } else if (selector2 === ComponentClientCode.field_55) {
        if (arg0 !== ComponentType.field_72) {
            throw new Error('1553 ' + arg0);
        }
        var1 = ClientComponentColourChooserSaturationValue;
    }
    return var1 ?? field_6181!(arg0, arg1);
};

// 783 obf: bootstrap.bml.O
method_4867 = (arg0: unknown, arg1: unknown) => {
    let var1 = undefined;
    const selector3 = arg1;
    if (selector3 === ComponentClientCode.field_50 || selector3 === ComponentClientCode.field_45) {
        var1 = ClientComponentScene;
    } else if (selector3 === ComponentClientCode.field_51) {
        var1 = class_5;
    } else if (selector3 === ComponentClientCode.field_52) {
        var1 = ClientComponentMouseOverText;
    }
    return var1 ?? (field_6182 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => unknown) & typeof field_6182)(arg0, arg1);
};

// 783 obf: bootstrap.bml.aA
method_4868 = (): void => {
    if (field_6181 === undefined) {
        field_6181 = field_6117.method_3543;
        field_6117.method_3543 = method_4866 as (arg0: number, arg1: unknown) => undefined;
    }
    if (field_6182 === undefined) {
        field_6182 = field_6117.method_3544;
        field_6117.method_3544 = method_4867 as (arg0: unknown, arg1: unknown) => undefined;
    }
};

// 783 obf: bootstrap.bml.aX
method_4869 = (): void => {
    field_6119 = Mouse.method_336() / -120;
    field_6121 = 0;
    while (Keyboard.method_324() !== null) {
        field_6120[field_6121++] = Keyboard.method_324();
        Keyboard.method_325();
    }
    field_6123 = 0;
    while (Keyboard.peekKeyPress() !== null) {
        field_6122[field_6123++] = Keyboard.peekKeyPress()!;
        Keyboard.method_326();
    }
};

// 783 obf: bootstrap.bml.aP
method_4870 = (arg0: boolean) => {
    if (field_6130 === -1 || field_6118.method_3510() !== 0) {
        if (field_6118.method_3510() !== 0) {
            field_6118.method_46();
        }
        return;
    }
    field_6131 = field_6117.method_2439(field_6130, false, method_4897) as {
        // 783 obf: bootstrap._kuz
        getTopLevelComponents: () => unknown;

        // 783 obf: bootstrap._hcz
        getInterfaceID: () => unknown;
    } | null;
    if (field_6131 !== null) {
        method_4874(arg0);
        field_6114.field_2840.method_2438(field_6130);
    }
};

// 783 obf: bootstrap.bml.aT
method_4871 = () => {
    for (const var1 in field_6132) {
        const var2 = field_6132[var1];
        if (var2 !== undefined && !(var2 as { method_3065: () => unknown }).method_3065()) {
            const var3 = (
                field_6117.method_2439 as ((arg0: unknown, arg1: boolean) => { method_68: (arg0: unknown) => void } | null) &
                    typeof field_6117.method_2439
            )((var2 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
            if (var3 === null) {
                return;
            } else {
                const var4 = (
                    field_6117.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6117.getStaticComponent>) &
                        typeof field_6117.getStaticComponent
                )((var2 as { method_197: () => unknown }).method_197());
                if (var4 === null) {
                    return;
                }
                (var2 as { method_3067: (arg0: boolean) => void }).method_3067(true);
                const var5 = (var2 as { method_3070: () => unknown }).method_3070();
                method_4872((var2 as { getInterfaceID: () => number }).getInterfaceID());
                field_6134 = null;
                (method_4875 as ((arg0: typeof var3, arg1: unknown, arg2: unknown, arg3: typeof var5) => void) & typeof method_4875)(
                    var3,
                    (var4 as typeof var4 & { getCurrentWidth: () => number }).getCurrentWidth(),
                    (var4 as typeof var4 & { getCurrentHeight: () => number }).getCurrentHeight(),
                    var5
                );
                if (!var5) {
                    field_6114.field_2840.method_2438((var2 as { getInterfaceID: () => unknown }).getInterfaceID());
                }
                if (!var5 && field_6131 !== null) {
                    method_4880(field_6130, 1);
                }
            }
        }
    }
};

// 783 obf: bootstrap.bml.bC
// 783 obf: bootstrap.bml
export class InterfaceManager {
    private constructor() {}

    // 783 obf: bootstrap.bml._nvy
    static method_3499(): unknown {
        return field_6116;
    }

    // 783 obf: bootstrap.bml._nvz
    static method_2435(): InterfaceList {
        return field_6117;
    }

    // 783 obf: bootstrap.bml._nwb
    static method_2522(): typeof ComponentPool {
        return field_6118;
    }

    // 783 obf: bootstrap.bml._nwd
    static method_2246(): number {
        return field_6119;
    }

    // 783 obf: bootstrap.bml._nwe
    static method_3568(): unknown[] {
        return field_6120;
    }

    // 783 obf: bootstrap.bml._eqt
    static method_327(): number {
        return field_6121;
    }

    // 783 obf: bootstrap.bml._nwg
    static method_2244(): { keyChar: number; keyCode: unknown }[] {
        return field_6122;
    }

    // 783 obf: bootstrap.bml._nwi
    static method_2245(): number {
        return field_6123;
    }

    // 783 obf: bootstrap.bml._nwj
    static method_2243(): void {
        field_6121 = 0;
        field_6123 = 0;
    }

    // 783 obf: bootstrap.bml._nwl
    static method_3434(): number {
        return field_6130;
    }

    // 783 obf: bootstrap.bml._nwn
    static method_3454(): boolean {
        return field_6131 !== null;
    }

    // 783 obf: bootstrap.bml._nwp
    static method_3435(): unknown {
        return field_6132;
    }

    // 783 obf: bootstrap.bml._nwq
    static method_3456(arg0: number): undefined {
        return field_6132[arg0];
    }

    // 783 obf: bootstrap.bml._nwr
    static method_2524(): { getStaticID: () => number; method_196: () => number } | null {
        return field_6134;
    }

    // 783 obf: bootstrap.bml._nwt
    static method_2525(arg0: {
        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => number;
    }): void {
        field_6134 = arg0;
    }

    // 783 obf: bootstrap.bml._nwv
    static method_3313(): void {
        field_6135 = true;
    }

    // 783 obf: bootstrap.bml._nww
    static method_3564(): boolean {
        const var1 = field_6135;
        field_6135 = false;
        return var1;
    }

    // 783 obf: bootstrap.bml._nwy
    static method_3562(): boolean {
        return field_6136;
    }

    // 783 obf: bootstrap.bml._nxa
    static method_3569(arg0: boolean): void {
        field_6136 = arg0;
    }

    // 783 obf: bootstrap.bml._nxc
    static method_1747(): unknown {
        return field_6137;
    }

    // 783 obf: bootstrap.bml._nxe
    static method_3500(arg0: unknown): void {
        field_6137 = arg0;
    }

    // 783 obf: bootstrap.bml._nxf
    static method_3501(): { x: number; y: number; w: number; field_428: number } {
        return field_6138;
    }

    // 783 obf: bootstrap.bml._nxh
    static method_3498(): boolean {
        return field_6139;
    }

    // 783 obf: bootstrap.bml._nxj
    static method_3430(arg0: boolean): void {
        field_6139 = arg0;
    }

    // 783 obf: bootstrap.bml._nxk
    static method_3570(arg0: unknown): void {
        field_6140.method_2344(arg0);
    }

    // 783 obf: bootstrap.bml._nxm
    static method_2601(): boolean {
        return field_6143;
    }

    // 783 obf: bootstrap.bml._nxo
    static method_2602(): number {
        return field_6144;
    }

    // 783 obf: bootstrap.bml._nxq
    static method_3571(): number {
        return field_6145;
    }

    // 783 obf: bootstrap.bml._nxr
    static method_3572(): string | null {
        return field_6146;
    }

    // 783 obf: bootstrap.bml._nxs
    static method_3573(arg0: string | null): void {
        field_6146 = arg0;
    }

    // 783 obf: bootstrap.bml._nxu
    static method_3574(): {} | null {
        return field_6147;
    }

    // 783 obf: bootstrap.bml._nxv
    static method_3575(arg0: unknown): void {
        field_6147 = arg0!;
    }

    // 783 obf: bootstrap.bml._nxx
    static method_3576(): number {
        return field_6148;
    }

    // 783 obf: bootstrap.bml._nxz
    static method_2600(): unknown {
        return field_6149;
    }

    // 783 obf: bootstrap.bml._nyb
    static method_2598(): unknown {
        return field_6150;
    }

    // 783 obf: bootstrap.bml._nyd
    static method_2599(): number {
        return field_6151;
    }

    // 783 obf: bootstrap.bml._nye
    static method_3577(): number {
        return field_6152;
    }

    // 783 obf: bootstrap.bml._nyf
    static method_2669(arg0: unknown): void {
        field_6155[field_6156++ & field_6154] = arg0;
    }

    // 783 obf: bootstrap.bml._nyg
    static method_1904(): void {
        field_6156 += field_6153 + 1;
    }

    // 783 obf: bootstrap.bml._nyi
    static method_2802(arg0: unknown): void {
        field_6157[field_6158++ & field_6154] = arg0;
    }

    // 783 obf: bootstrap.bml._nyj
    static method_2803(arg0: unknown): void {
        field_6159[field_6160++ & field_6154] = arg0;
    }

    // 783 obf: bootstrap.bml._nyl
    static method_1905(arg0: unknown): void {
        field_6161[field_6162++ & field_6154] = arg0;
    }

    // 783 obf: bootstrap.bml._nyn
    static method_3578(arg0: unknown): void {
        field_6163[field_6164++ & field_6154] = arg0;
    }

    // 783 obf: bootstrap.bml._nyp
    static method_1906(arg0: unknown): void {
        field_6165[field_6166++ & field_6154] = arg0;
    }

    // 783 obf: bootstrap.bml._nyr
    static method_2706(): void {
        field_6167 = field_6152;
    }

    // 783 obf: bootstrap.bml._nys
    static method_3579(): void {
        field_6168 = field_6152;
    }

    // 783 obf: bootstrap.bml._nyu
    static method_2939(): void {
        field_6169 = field_6152;
    }

    // 783 obf: bootstrap.bml._nyw
    static method_2940(): void {
        field_6170 = field_6152;
    }

    // 783 obf: bootstrap.bml._nyx
    static method_3552(): void {
        field_6171 = field_6152;
    }

    // 783 obf: bootstrap.bml._nyz
    static method_3580(arg0: number): void {
        field_6172 = arg0;
    }

    // 783 obf: bootstrap.bml._nzb
    static method_3581(arg0: number): void {
        field_6173 = arg0;
    }

    // 783 obf: bootstrap.bml._nzd
    static method_3582(arg0: number): void {
        field_6174 = arg0;
    }

    // 783 obf: bootstrap.bml._nze
    static method_3583(): number {
        return field_6175;
    }

    // 783 obf: bootstrap.bml._nzg
    static method_3584(): number {
        return field_6176;
    }

    // 783 obf: bootstrap.bml._nzh
    static method_3585(arg0: number): void {
        field_6176 = arg0;
    }

    // 783 obf: bootstrap.bml._nzj
    static method_3586(): number {
        return field_6177;
    }

    // 783 obf: bootstrap.bml._nzk
    static method_3587(arg0: MiniMap): void {
        field_6178 = arg0;
    }

    // 783 obf: bootstrap.bml._nzl
    static method_3588(): unknown {
        return field_6178?.method_3384();
    }

    // 783 obf: bootstrap.bml._nzn
    static method_3589(): unknown {
        return field_6178?.method_3386();
    }

    // 783 obf: bootstrap.bml._nzo
    static method_3590(arg0: boolean): void {
        field_6179 = arg0;
    }

    // 783 obf: bootstrap.bml._nzq
    static method_3591(): boolean {
        return field_6179;
    }

    // 783 obf: bootstrap.bml._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cjm
        method_2116: () => { field_1622: { getValue: () => unknown } };

        // 783 obf: bootstrap._cjo
        method_3565: () => unknown;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => unknown };
        // 783 obf: bootstrap._bh
        field_159: {
            field_215: { method_1120: () => void };
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_808: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_711: () => void;
            method_806: () => void;
            method_1557: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            field_1581: number;
            field_1582: number;
            method_807: () => void;
            method_1147: () => void;
            method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (
                arg0: {
                    getWidth: () => number;
                    getHeight: () => number;
                    method_66: () => void;
                    method_65: () => void;
                    method_718: () => unknown;
                } | null
            ) => void;
            method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_1148: () => void;
        };
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap.clientParameters
        clientParameters: { field_2271: { value: { id: number } }; field_2270: { value: unknown } };
        // 783 obf: bootstrap._cmw
        field_3050: typeof RS2ClientConsole;
        // 783 obf: bootstrap._cmz
        field_2678: typeof ClientDebugOverlay;

        // 783 obf: bootstrap._cjb
        getMainState: () => number;

        // 783 obf: bootstrap._cjs
        method_2660: () => unknown;
        // 783 obf: bootstrap._cka
        field_3703: typeof EntityOverlay;
        // 783 obf: bootstrap._od
        field_2701: typeof NPCList;
        // 783 obf: bootstrap._ckf
        field_2703: {
            mainDraw: () => void;
            method_3566: () => number;
            isOpen: () => unknown;
            method_388: () => void;
            method_3567: (arg0: {
                method_219: () => unknown;
                method_199: () => number;
                method_200: () => unknown;
                method_257: () => unknown;
                method_275: () => boolean;
                getCurrentX: () => number;
                getCurrentY: () => number;
                getCurrentWidth: () => number;
                getCurrentHeight: () => number;
                opKeyEnabled: () => unknown;
                method_2991: () => boolean;
                method_231: () => number;
                method_2996: () => number;
                method_270: () => number;
                method_3008: () => number;
                method_2980: () => unknown;
                method_2978: () => number;
                method_227: () => unknown;
                method_221: () => number;
                method_276: (
                    arg0: {
                        method_3499: unknown;
                        method_2435: unknown;
                        method_2522: unknown;
                        method_2246: unknown;
                        method_3568: unknown;
                        method_327: unknown;
                        method_2244: unknown;
                        method_2245: unknown;
                        method_2243: unknown;
                        method_3434: unknown;
                        method_3454: unknown;
                        method_3435: unknown;
                        method_3456: unknown;
                        method_2524: unknown;
                        method_2525: unknown;
                        method_3313: unknown;
                        method_3564: unknown;
                        method_3562: unknown;
                        method_3569: unknown;
                        method_1747: unknown;
                        method_3500: unknown;
                        method_3501: unknown;
                        method_3498: unknown;
                        method_3430: unknown;
                        method_3570: unknown;
                        method_2601: unknown;
                        method_2602: unknown;
                        method_3571: unknown;
                        method_3572: unknown;
                        method_3573: unknown;
                        method_3574: unknown;
                        method_3575: unknown;
                        method_3576: unknown;
                        method_2600: unknown;
                        method_2598: unknown;
                        method_2599: unknown;
                        method_3577: unknown;
                        method_2669: unknown;
                        method_1904: unknown;
                        method_2802: unknown;
                        method_2803: unknown;
                        method_1905: unknown;
                        method_3578: unknown;
                        method_1906: unknown;
                        method_2706: unknown;
                        method_3579: unknown;
                        method_2939: unknown;
                        method_2940: unknown;
                        method_3552: unknown;
                        method_3580: unknown;
                        method_3581: unknown;
                        method_3582: unknown;
                        method_3583: unknown;
                        method_3584: unknown;
                        method_3585: unknown;
                        method_3586: unknown;
                        method_3587: unknown;
                        method_3588: unknown;
                        method_3589: unknown;
                        method_3590: unknown;
                        method_3591: unknown;
                        method_1: unknown;
                        method_2501: unknown;
                        method_698: unknown;
                        mainDraw: unknown;
                        method_3453: unknown;
                        method_3592: unknown;
                        method_2436: unknown;
                        method_3593: unknown;
                        method_3452: unknown;
                        method_3455: unknown;
                        method_3457: unknown;
                        method_3458: unknown;
                        method_3594: unknown;
                        method_2527: unknown;
                        method_3459: unknown;
                        method_233: unknown;
                        method_3595: unknown;
                        method_3596: unknown;
                        method_3432: unknown;
                        method_3431: unknown;
                        method_3460: unknown;
                        method_2748: unknown;
                        method_2747: unknown;
                        method_3502: unknown;
                        method_3597: unknown;
                        method_296: unknown;
                        method_295: unknown;
                        method_3598: unknown;
                        method_3599: unknown;
                        method_3600: unknown;
                        method_3545: unknown;
                        method_3546: unknown;
                        method_2749: unknown;
                        method_3433: unknown;
                        method_2526: unknown;
                        method_3601: unknown;
                    },
                    arg1: {
                        method_2116: unknown;
                        method_3565: unknown;
                        js5ResourceProvider: unknown;
                        field_159: unknown;
                        field_2052: unknown;
                        field_1693: unknown;
                        clientParameters: unknown;
                        field_3050: unknown;
                        field_2678: unknown;
                        getMainState: unknown;
                        method_2660: unknown;
                        field_3703: unknown;
                        field_2701: unknown;
                        field_2703: unknown;
                        field_3742: unknown;
                        field_2840: unknown;
                        field_2649: unknown;
                        field_2702: unknown;
                        sceneManager: unknown;
                        field_2676: unknown;
                        field_2998: unknown;
                        field_3743: unknown;
                    },
                    arg2: number,
                    arg3: number,
                    arg4: boolean,
                    arg5: { x: unknown; y: unknown },
                    arg6: boolean,
                    arg7: number,
                    arg8: number,
                    arg9: number,
                    arg10: number,
                    arg11: number,
                    arg12: number
                ) => void;
                method_272: () => number;
                method_273: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_289: () => unknown;
                method_196: () => number;
                method_234: () => {
                    method_20: unknown;
                    method_26: unknown;
                    method_28: unknown;
                    method_22: unknown;
                    method_24: unknown;
                    method_27: unknown;
                };
                getStaticID: () => unknown;
                method_236: () => unknown;
                method_258: () => { method_94: unknown };
                method_198: () => unknown;
                method_223: () => number;
                method_225: () => number;
                method_233: () => unknown;
                method_255: () => string;
                method_247: () => unknown;
                method_260: () => unknown;
            }) => void;
            method_3602: (arg0: number[]) => void;
        };
        // 783 obf: bootstrap._ckq
        field_3742: { method_2520: (arg0: unknown) => void };
        // 783 obf: bootstrap._of
        field_2840: {
            method_2438: (arg0: unknown) => void;
            method_2750: (
                arg0: { method_2737: () => unknown; method_2738: () => { getStaticID: unknown; method_197: unknown } } | HookRequest
            ) => void;
        };
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2620: () =>
                | { method_2172: (arg0: unknown) => unknown; method_2173: (arg0: unknown) => void }
                | { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void };
        };
        // 783 obf: bootstrap._clx
        field_2702: typeof PlayerList;
        // 783 obf: bootstrap._cjz
        sceneManager: typeof SceneManager;
        // 783 obf: bootstrap._cld
        field_2676: typeof ChatHistory;
        // 783 obf: bootstrap._cln
        field_2998: typeof RelationshipManager;
        // 783 obf: bootstrap._clr
        field_3743: typeof class_101;
    }): void {
        cursorRenderer.destroy();
        field_6177 = -1;
        field_6114 = arg0;
        field_6115 = field_6114.field_159.field_215;
        field_6117 = new InterfaceList({
            js5ResourceProvider: field_6114.js5ResourceProvider,
            field_2052: field_6114.field_2052
        });
        method_4868();
        field_6118.method_1(method_4866, method_4867);
    }

    // 783 obf: bootstrap.bml._cag
    static method_2501(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            method_4865();
            const var1 = (
                field_6114.field_1693.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_2642: () => number } | { getLoginInterface: () => unknown }
                ) & { getLoginInterface: () => unknown }
            ).getLoginInterface();
            (method_4864 as ((arg0: typeof var1) => void) & typeof method_4864)(var1);
        } else if (arg1 === ClientState.field_3065) {
            method_4865();
            const var2 = (
                field_6114.field_1693.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_2642: () => number } | { getLoginInterface: () => unknown }
                ) & { method_2642: () => unknown }
            ).method_2642();
            (method_4864 as ((arg0: typeof var2) => void) & typeof method_4864)(var2);
        } else if (arg1 === ClientState.field_3067) {
            if (arg0 !== ClientState.field_3068) {
                method_4865();
            }
        } else if (arg1 === ClientState.field_519) {
            MessageBox.method_1149(MessageBox.field_1269, LocalisedText.field_519[field_6114.clientParameters.field_2271.value.id]);
        } else if (arg1 === ClientState.field_3068) {
            MessageBox.method_1149(
                MessageBox.field_1269,
                LocalisedText.field_1976[field_6114.clientParameters.field_2271.value.id] +
                    StringTools.field_572 +
                    LocalisedText.field_1977[field_6114.clientParameters.field_2271.value.id]
            );
        } else if (arg1 === ClientState.field_3070) {
            MessageBox.method_1149(MessageBox.field_1269, LocalisedText.field_2014[field_6114.clientParameters.field_2271.value.id]);
        }

        if (arg0 === ClientState.field_519 || arg0 === ClientState.field_3068 || arg0 === ClientState.field_3070) {
            MessageBox.method_1150(MessageBox.field_1269);
        }
        field_6178 = undefined;
        method_4882();
    }

    // 783 obf: bootstrap.bml._rq
    static method_698(arg0: number): void {
        if (field_6131 === null) {
            method_4870(true);
        }
        if (field_6131 === null) {
            return;
        }
        if (field_6114.field_159.getCanvasWidth() !== field_6128 || field_6114.field_159.getCanvasHeight() !== field_6129) {
            method_4874(true);
        }
        if (!field_6143) {
            field_6175 = -1;
        }
        method_4869();
        field_6114.field_3050.method_698();
        field_6114.field_2678.method_698();
        if (field_6114.getMainState() === ClientState.field_519) {
            return;
        }
        method_4871();
        method_4883();
        field_6152 = arg0;
        method_4879();
        if (ComponentDrag.method_2523() !== null) {
            method_4891();
        }
        if (field_6114.method_2660()) {
            field_6114.field_3703.method_698(field_6114.field_2701);
        }
        field_6118.method_46();
    }

    // 783 obf: bootstrap.bml._io
    static mainDraw(arg0: unknown): void {
        field_6116 = arg0;
        (
            EffectManager.method_1056 as ((arg0: null) => void) & typeof EffectManager.method_1056 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_1056)
        )(EffectManager.method_1054());
        const var1 = field_6114.field_159.getCanvasWidth();
        const var2 = field_6114.field_159.getCanvasHeight();
        if (field_6131 !== null) {
            field_6114.field_159.method_808(0, 0, var1, var2);
            field_6114.field_159.method_711();
            (
                method_4886 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_4886
            )(field_6131.getTopLevelComponents(), 0, 0, 0, 0, var1, var2);
        }
        if (ComponentDrag.method_2968()) {
            field_6114.field_159.method_808(0, 0, var1, var2);
            const var3 = ComponentDrag.method_2970();
            (
                method_4886 as ((
                    arg0: null[],
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_4886 as ((
                    arg0: unknown[],
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    (((
                        arg0: null[],
                        arg1: unknown,
                        arg2: unknown,
                        arg3: number,
                        arg4: number,
                        arg5: typeof var1,
                        arg6: typeof var2
                    ) => void) &
                        typeof method_4886)
            )([ComponentDrag.method_2523()], var3[0], var3[1], 0, 0, var1, var2);
            ComponentDrag.method_2969(false);
        }
        field_6114.field_2678.mainDraw();
        field_6114.field_2703.mainDraw();
        field_6114.field_159.field_215.method_1120();
        let var4 = field_6114.field_2703.method_3566();
        if (var4 === -1) {
            var4 = field_6175;
        }
        if (var4 === -1) {
            var4 = field_6174;
        }
        method_4895(var4);
        field_6114.field_3050.mainDraw();
    }

    // 783 obf: bootstrap.bml._nzr
    static method_3453: (arg0: number) => void = method_4864;

    // 783 obf: bootstrap.bml._nzs
    // 783 obf: bootstrap.bml.aD
    static method_3592(): void {
        method_4872(field_6130);
        field_6131 = null;
    }

    // 783 obf: bootstrap.bml._nzu
    static method_2436: (arg0: unknown) => void = method_4897;

    // 783 obf: bootstrap.bml._nzv
    static method_3593: () => void = method_4868;

    // 783 obf: bootstrap.bml._nzw
    static method_3452(arg0: number): undefined {
        const var1 = field_6117.method_2439(arg0, false);
        if (var1 === null) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_2528: () => unknown }).method_2528();
        for (let var3 = 0; var3 < (var2 as { length: number }).length; var3++) {
            const var4 = (var2 as unknown[])[var3];
            if ((var4 as { method_199: () => number }).method_199() === ComponentType.field_76) {
                (var4 as { method_3237: (arg0: unknown) => void }).method_3237(field_6114.field_1693.method_1746());
            }
        }
    }

    // 783 obf: bootstrap.bml._nzx
    // 783 obf: bootstrap.bml.av
    static method_3455(
        arg0: {
            // 783 obf: bootstrap._hdh
            method_197: () => number;

            // 783 obf: bootstrap._hcz
            getInterfaceID: () => number;
        },
        arg1: boolean
    ): void {
        const var1 = field_6132[arg0.method_197()];
        if (var1 !== undefined) {
            if (arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID() || (var1 as { method_3065: () => boolean }).method_3065()) {
                method_4873(var1, arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID(), arg1);
            } else {
                return;
            }
        }
        (field_6132[arg0.method_197()] as
            | {
                  // 783 obf: bootstrap._hdh
                  method_197: () => unknown;

                  // 783 obf: bootstrap._hcz
                  getInterfaceID: () => unknown;
              }
            | undefined) = arg0;
        const var2 = field_6117.method_2439(arg0.getInterfaceID(), false);
        if (var2 === null) {
            return;
        }
        const var3 = field_6117.getStaticComponent(arg0.method_197());
        if (var3 === null) {
            return;
        }
        (method_4875 as ((arg0: typeof var2, arg1: unknown, arg2: unknown, arg3: boolean) => void) & typeof method_4875)(
            var2,
            (var3 as typeof var3 & { getCurrentWidth: () => number }).getCurrentWidth(),
            (var3 as typeof var3 & { getCurrentHeight: () => number }).getCurrentHeight(),
            arg1
        );
    }

    // 783 obf: bootstrap.bml._nzz
    static method_3457: (
        arg0: { getInterfaceID: () => number; method_197: () => number } | undefined,
        arg1: boolean,
        arg2: boolean
    ) => void;

    // 783 obf: bootstrap.bml._oaa
    static method_3458: (arg0: class_144, arg1: number) => void;

    // 783 obf: bootstrap.bml._oab
    static method_3594: () => void;

    // 783 obf: bootstrap.bml._oac
    static method_2527: (
        arg0:
            | {
                  // 783 obf: bootstrap._hdf
                  getLayerID: () => unknown;

                  // 783 obf: bootstrap._hcz
                  getInterfaceID: () => unknown;
              }
            | undefined,
        arg1: {
            // 783 obf: bootstrap._kux
            getStaticComponent: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._kvd
            method_3436: () => unknown;
        }
    ) => unknown;

    // 783 obf: bootstrap.bml._oae
    static method_3459: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 783 obf: bootstrap.bml._hfr
    static method_233: (
        arg0:
            | {
                  // 783 obf: bootstrap._hdc
                  method_196: () => number;

                  // 783 obf: bootstrap._hdd
                  getStaticID: () => number;

                  // 783 obf: bootstrap._hfr
                  method_233: () => class_156 | undefined;
              }
            | undefined
    ) => unknown;

    // 783 obf: bootstrap.bml._oag
    static method_3595: (
        arg0: {
            // 783 obf: bootstrap._hhe
            method_258: () => { method_123: () => unknown };

            // 783 obf: bootstrap._hgg
            method_243: (arg0: unknown) => number;

            // 783 obf: bootstrap._hdc
            method_196: () => number;

            // 783 obf: bootstrap._hdd
            getStaticID: () => number;

            // 783 obf: bootstrap._hfr
            method_233: () => unknown;
        },
        arg1: unknown
    ) => number;

    // 783 obf: bootstrap.bml._oai
    static method_3596: (arg0: {
        // 783 obf: bootstrap._hgy
        method_255: () => string;

        // 783 obf: bootstrap._hdc
        method_196: () => number;

        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hfr
        method_233: () => class_156 | undefined;
    }) => string | null;

    // 783 obf: bootstrap.bml._oaj
    static method_3432: (
        arg0: {
            // 783 obf: bootstrap._hes
            getCurrentWidth: () => number;

            // 783 obf: bootstrap._kao
            method_280: () => number;

            // 783 obf: bootstrap._heu
            getCurrentHeight: () => number;

            // 783 obf: bootstrap._kar
            method_282: () => number;

            // 783 obf: bootstrap._kax
            getStaticChildrenWithOptionalRenderOrder: () => unknown;

            // 783 obf: bootstrap._kbd
            method_289: () => unknown;

            // 783 obf: bootstrap._hdc
            method_196: () => number;
        },
        arg1: boolean
    ) => void;

    // 783 obf: bootstrap.bml._oal
    static method_3431: (
        arg0: {
            // 783 obf: bootstrap._hdf
            getLayerID: () => unknown;

            // 783 obf: bootstrap._hcz
            getInterfaceID: () => unknown;

            // 783 obf: bootstrap._hes
            getCurrentWidth: () => unknown;

            // 783 obf: bootstrap._heu
            getCurrentHeight: () => unknown;

            // 783 obf: bootstrap._hdq
            method_207: () => number;

            // 783 obf: bootstrap._het
            setCurrentWidth: (arg0: unknown) => void;

            // 783 obf: bootstrap._hec
            getDataWidth: () => unknown;

            // 783 obf: bootstrap._hdt
            method_209: () => number;

            // 783 obf: bootstrap._hev
            setCurrentHeight: (arg0: unknown) => void;

            // 783 obf: bootstrap._heg
            getDataHeight: () => unknown;

            // 783 obf: bootstrap._hei
            method_215: () => number;

            // 783 obf: bootstrap._hel
            method_217: () => number;

            // 783 obf: bootstrap.getAspectRatioheight
            getAspectRatioheight: () => number;

            // 783 obf: bootstrap._hhe
            method_258: () => { method_152: () => unknown };

            // 783 obf: bootstrap._gaj
            method_198: () => unknown;

            // 783 obf: bootstrap._hdm
            method_203: () => number;

            // 783 obf: bootstrap._hep
            setCurrentX: (arg0: unknown) => void;

            // 783 obf: bootstrap._hdw
            getDataX: () => unknown;

            // 783 obf: bootstrap._hdo
            method_205: () => number;

            // 783 obf: bootstrap._her
            setCurrentY: (arg0: unknown) => void;

            // 783 obf: bootstrap._hdz
            getDataY: () => unknown;
        },
        arg1: {
            // 783 obf: bootstrap._kux
            getStaticComponent: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._kvd
            method_3436: () => unknown;
        }
    ) => void;

    // 783 obf: bootstrap.bml._oam
    static method_3460: (arg0: number) => void;

    // 783 obf: bootstrap.bml._oao
    static method_2748: (
        arg0: {
            // 783 obf: bootstrap._hhe
            method_258: () => { method_94: () => unknown };

            // 783 obf: bootstrap._gaj
            method_198: () => number;

            // 783 obf: bootstrap._hdc
            method_196: () => number;

            // 783 obf: bootstrap._hdd
            getStaticID: () => number;

            // 783 obf: bootstrap._hia
            method_270: () => number;

            // 783 obf: bootstrap._hfc
            method_223: () => number;

            // 783 obf: bootstrap._hff
            method_225: () => number;

            // 783 obf: bootstrap._hfr
            method_233: () => class_156 | undefined;

            // 783 obf: bootstrap._hgy
            method_255: () => string;
        },
        arg1?: unknown
    ) => undefined;

    // 783 obf: bootstrap.bml._oaq
    static method_2747: () => undefined;

    // 783 obf: bootstrap.bml._oas
    static method_3502: (
        arg0: { method_3436: () => unknown } | null,
        arg1: {
            method_219: () => unknown;
            method_199: () => number;
            method_200: () => unknown;
            method_257: () => unknown;
            method_275: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            getCurrentWidth: () => number;
            getCurrentHeight: () => number;
            opKeyEnabled: () => unknown;
            method_2991: () => boolean;
            method_231: () => number;
            method_2996: () => number;
            method_270: () => number;
            method_3008: () => number;
            method_2980: () => unknown;
            method_2978: () => number;
            method_227: () => unknown;
            method_221: () => number;
            method_276: (
                arg0: unknown,
                arg1: {
                    method_2116: unknown;
                    method_3565: unknown;
                    js5ResourceProvider: unknown;
                    field_159: unknown;
                    field_2052: unknown;
                    field_1693: unknown;
                    clientParameters: unknown;
                    field_3050: unknown;
                    field_2678: unknown;
                    getMainState: unknown;
                    method_2660: unknown;
                    field_3703: unknown;
                    field_2701: unknown;
                    field_2703: unknown;
                    field_3742: unknown;
                    field_2840: unknown;
                    field_2649: unknown;
                    field_2702: unknown;
                    sceneManager: unknown;
                    field_2676: unknown;
                    field_2998: unknown;
                    field_3743: unknown;
                },
                arg2: number,
                arg3: number,
                arg4: boolean,
                arg5: { x: unknown; y: unknown },
                arg6: boolean,
                arg7: number,
                arg8: number,
                arg9: number,
                arg10: number,
                arg11: number,
                arg12: number
            ) => void;
            method_272: () => number;
            method_273: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_289: () => unknown;
            method_196: () => number;
            method_234: () => {
                method_20: unknown;
                method_26: unknown;
                method_28: unknown;
                method_22: unknown;
                method_24: unknown;
                method_27: unknown;
            };
            getStaticID: () => unknown;
            method_236: () => unknown;
            method_258: () => { method_94: unknown };
            method_198: () => unknown;
            method_223: () => number;
            method_225: () => number;
            method_233: () => unknown;
            method_255: () => string;
            method_247: () => unknown;
            method_260: () => unknown;
        }[],
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
        }
    ) => void;

    // 783 obf: bootstrap.bml._oat
    static method_3597: (
        arg0: { getInterfaceID: () => unknown } | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown
    ) => void;

    // 783 obf: bootstrap.bml._oau
    static method_296: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => void;

    // 783 obf: bootstrap.bml._oaw
    static method_295: (
        arg0: {
            method_219: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            method_253: () => number;
            method_191: (
                arg0: {
                    method_2116: unknown;
                    method_3565: unknown;
                    js5ResourceProvider: unknown;
                    field_159: unknown;
                    field_2052: unknown;
                    field_1693: unknown;
                    clientParameters: unknown;
                    field_3050: unknown;
                    field_2678: unknown;
                    getMainState: unknown;
                    method_2660: unknown;
                    field_3703: unknown;
                    field_2701: unknown;
                    field_2703: unknown;
                    field_3742: unknown;
                    field_2840: unknown;
                    field_2649: unknown;
                    field_2702: unknown;
                    sceneManager: unknown;
                    field_2676: unknown;
                    field_2998: unknown;
                    field_3743: unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
            method_274: (
                arg0: unknown,
                arg1: {
                    method_2116: unknown;
                    method_3565: unknown;
                    js5ResourceProvider: unknown;
                    field_159: unknown;
                    field_2052: unknown;
                    field_1693: unknown;
                    clientParameters: unknown;
                    field_3050: unknown;
                    field_2678: unknown;
                    getMainState: unknown;
                    method_2660: unknown;
                    field_3703: unknown;
                    field_2701: unknown;
                    field_2703: unknown;
                    field_3742: unknown;
                    field_2840: unknown;
                    field_2649: unknown;
                    field_2702: unknown;
                    sceneManager: unknown;
                    field_2676: unknown;
                    field_2998: unknown;
                    field_3743: unknown;
                },
                arg2: number,
                arg3: number
            ) => void;
        }[],
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown
    ) => undefined;

    // 783 obf: bootstrap.bml._oay
    static method_3598: () => {
        getWidth: () => number;
        getHeight: () => number;
        method_66: () => void;
        method_65: () => void;
        method_718: () => Texture2D | undefined;
    };

    // 783 obf: bootstrap.bml._oba
    static method_3599: () => number;

    // 783 obf: bootstrap.bml._obd
    static method_3600: () => number;

    // 783 obf: bootstrap.bml._obf
    static method_3545: (arg0: number, arg1: number, arg2: unknown) => void;

    // 783 obf: bootstrap.bml._obh
    static method_3546: () => { texture: unknown; width: unknown; height: unknown; field_909: unknown; field_910: unknown };

    // 783 obf: bootstrap.bml._obl
    static method_2749: (
        arg0: {
            // 783 obf: bootstrap._hhe
            method_258: () => { method_123: () => unknown };

            // 783 obf: bootstrap._gaj
            method_198: () => number;

            // 783 obf: bootstrap._hhh
            method_260: () => unknown;

            // 783 obf: bootstrap._hia
            method_270: () => number;

            // 783 obf: bootstrap._hdc
            method_196: () => number;

            // 783 obf: bootstrap._hdd
            getStaticID: () => number;

            // 783 obf: bootstrap._hfr
            method_233: () => class_156 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => undefined;

    // 783 obf: bootstrap.bml._obn
    static method_3433: (
        arg0: {
            // 783 obf: bootstrap._hgm
            method_247: () => unknown;

            // 783 obf: bootstrap._hdc
            method_196: () => number;

            // 783 obf: bootstrap._hdd
            getStaticID: () => number;

            // 783 obf: bootstrap._hfr
            method_233: () => class_156 | undefined;
        },
        arg1: number,
        arg2: number,
        arg3: { method_3436: () => unknown } | null
    ) => undefined;

    // 783 obf: bootstrap.bml._obo
    static method_2526: () => undefined;

    // 783 obf: bootstrap.bml._obq
    static method_3601: () => void;
}

// 783 obf: bootstrap.bml.ay
method_4872 = InterfaceManager.method_3452;

// 783 obf: bootstrap.bml.at
method_4873 = (
    arg0:
        | {
              // 783 obf: bootstrap._hcz
              getInterfaceID: () => number;

              // 783 obf: bootstrap._hdh
              method_197: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
): void => {
    const var1 = arg0!.getInterfaceID();
    const var2 = arg0!.method_197();
    field_6132[var2] = undefined;
    if (arg1) {
        field_6117.method_2445(var1, field_6118);
    }
    if (!arg2 && field_6130 !== -1) {
        method_4880(field_6130, 1);
    }
    for (const var3 in field_6132) {
        const var4 = field_6132[var3];
        if (var4 !== undefined && (var4 as { method_3069: () => number }).method_3069() === 3) {
            const var5 = (var4 as { method_197: () => unknown }).method_197();
            if ((var5 as number) >>> 16 === var1) {
                method_4873(var4, true, arg2);
            }
        }
    }
};
// 783 obf: bootstrap.bml._nzz
InterfaceManager.method_3457 = method_4873;

// 783 obf: bootstrap.bml._oaa
InterfaceManager.method_3458 = (arg0: class_144, arg1: number): void => {
    delete field_6132[arg0.method_197()];
    (field_6132[arg1] as class_144 | undefined) = arg0;
    arg0.method_3068(arg1);
    if (field_6130 !== -1) {
        method_4880(field_6130, 1);
    }
};

// 783 obf: bootstrap.bml.a1
const method_4899 = () => {
    const var1 = field_6114.field_2649.method_2620();
    if (var1 === undefined) {
        return;
    }
    const var2 = var1.method_2172(ClientProt.field_2427);
    var1.method_2173(var2 as { packet: unknown });
    for (const var3 in field_6132) {
        const var4 = field_6132[var3];
        if (var4 !== undefined && (var4 as { method_3069: () => number }).method_3069() === 0) {
            method_4873(var4, true, true);
        }
    }
    field_6134 = null;
};
// 783 obf: bootstrap.bml._oab
InterfaceManager.method_3594 = method_4899;

// 783 obf: bootstrap.bml.a0
const method_4900 = (
    arg0:
        | {
              // 783 obf: bootstrap._hdf
              getLayerID: () => unknown;

              // 783 obf: bootstrap._hcz
              getInterfaceID: () => unknown;
          }
        | undefined,
    arg1: {
        // 783 obf: bootstrap._kux
        getStaticComponent: (arg0: unknown) => unknown;

        // 783 obf: bootstrap._kvd
        method_3436: () => unknown;
    }
) => {
    if (arg0!.getLayerID() !== -1) {
        return arg1.getStaticComponent(arg0!.getLayerID());
    }
    if (!arg1.method_3436()) {
        for (const var1 in field_6132) {
            const var2 = field_6132[var1];
            if (var2 !== undefined && (var2 as { getInterfaceID: () => unknown }).getInterfaceID() === arg0!.getInterfaceID()) {
                return (
                    field_6117.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6117.getStaticComponent>) &
                        typeof field_6117.getStaticComponent
                )((var2 as { method_197: () => unknown }).method_197());
            }
        }
    }
    return undefined;
};
// 783 obf: bootstrap.bml._oac
InterfaceManager.method_2527 = method_4900;

// 783 obf: bootstrap.bml.aY
const method_4901 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    let var1: class_156 | undefined;

    for (let var2 = arg1; var2 <= arg2; var2++) {
        let var3 = arg3;
        let var4 = arg4;
        const var5 = field_6133[arg0];

        if (var5 !== undefined) {
            var1 = var5[var2];
        }
        if (var1 === undefined) {
            if (var2 === -1) {
                const var6 = field_6117.getStaticComponent(arg0);
                if (var6 === null) {
                    throw new Error('1554 ');
                }
                if (var3 === undefined) {
                    var3 = (var6 as typeof var6 & { method_233: () => { getEventField: () => number } }).method_233().getEventField();
                }
                if (var4 === undefined) {
                    var4 = (var6 as typeof var6 & { method_233: () => { method_55: () => number } }).method_233().method_55();
                }
            } else {
                if (var3 === undefined) {
                    var3 = 0;
                }
                if (var4 === undefined) {
                    var4 = -1;
                }
            }
        } else {
            if (var3 === undefined) {
                var3 = (var1 as typeof var1 & { getEventField: () => number }).getEventField();
            }
            if (var4 === undefined) {
                var4 = var1.method_55();
            }
        }
        if (field_6133[arg0] === undefined) {
            (field_6133[arg0] as class_156[] | Record<number, class_156>) = {};
        }
        field_6133[arg0][var2] = new class_156({
            field_79: var3,
            field_80: var4
        });
    }
};
// 783 obf: bootstrap.bml._oae
InterfaceManager.method_3459 = method_4901;

// 783 obf: bootstrap.bml.g
const method_4902 = (
    arg0:
        | {
              // 783 obf: bootstrap._hdc
              method_196: () => number;

              // 783 obf: bootstrap._hdd
              getStaticID: () => number;

              // 783 obf: bootstrap._hfr
              method_233: () => unknown;
          }
        | undefined
) => {
    const var1 = field_6133[arg0!.method_196()];
    if (var1 !== undefined && var1[arg0!.getStaticID()] !== undefined) {
        return var1[arg0!.getStaticID()];
    } else {
        return arg0!.method_233();
    }
};
// 783 obf: bootstrap.bml._hfr
InterfaceManager.method_233 = method_4902;

// 783 obf: bootstrap.bml._oag
InterfaceManager.method_3595 = (
    arg0: {
        // 783 obf: bootstrap._hhe
        method_258: () => { method_123: () => unknown };

        // 783 obf: bootstrap._hgg
        method_243: (arg0: unknown) => number;

        // 783 obf: bootstrap._hdc
        method_196: () => number;

        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hfr
        method_233: () => unknown;
    },
    arg1: unknown
) => {
    const var1 = arg0.method_258();
    if (!(method_4902(arg0) as { method_58: (arg0: unknown) => unknown }).method_58(arg1) && var1 !== undefined && var1.method_123() === null) {
        return -1;
    } else {
        return arg0.method_243(arg1);
    }
};

// 783 obf: bootstrap.bml._oai
InterfaceManager.method_3596 = (arg0: {
    // 783 obf: bootstrap._hgy
    method_255: () => string;

    // 783 obf: bootstrap._hdc
    method_196: () => number;

    // 783 obf: bootstrap._hdd
    getStaticID: () => number;

    // 783 obf: bootstrap._hfr
    method_233: () => class_156 | undefined;
}) => {
    const var1 = method_4902(arg0);
    if ((var1 as { method_60: () => number }).method_60() === 0) {
        return null;
    }
    const var2 = arg0.method_255();
    if (var2 === null || var2.trim().length === 0) {
        return null;
    }
    return var2;
};
// 783 obf: bootstrap.bml.aS
const method_4903 = InterfaceManager.method_3596;

// 783 obf: bootstrap.bml.ag
method_4874 = (arg0: boolean): void => {
    field_6128 = field_6114.field_159.getCanvasWidth() as number;
    field_6129 = field_6114.field_159.getCanvasHeight() as number;
    method_4875(field_6131, field_6128, field_6129, arg0);
    if (field_6131!.getInterfaceID() === (field_6114.field_1693.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_2642: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => unknown }).getLoginInterface()) {
        (fitLoginBackground as ((arg0: typeof field_6131, arg1: number, arg2: number) => void) & typeof fitLoginBackground)(
            field_6131,
            field_6128,
            field_6129
        );
    }
};

// 783 obf: bootstrap.bml.z
method_4875 = (
    arg0: {
        // 783 obf: bootstrap._kuz
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
): void => {
    method_4876(
        arg0!.getTopLevelComponents() as {
            method_199: () => number;
            getCurrentWidth: () => number;
            method_280: () => number;
            getCurrentHeight: () => number;
            method_282: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_289: () => unknown;
            method_196: () => number;
        }[],
        arg1,
        arg2,
        arg3
    );
};

// 783 obf: bootstrap.bml.aR
const method_4904 = (
    arg0: {
        // 783 obf: bootstrap._hes
        getCurrentWidth: () => number;

        // 783 obf: bootstrap._kao
        method_280: () => number;

        // 783 obf: bootstrap._heu
        getCurrentHeight: () => number;

        // 783 obf: bootstrap._kar
        method_282: () => number;

        // 783 obf: bootstrap._kax
        getStaticChildrenWithOptionalRenderOrder: () => unknown;

        // 783 obf: bootstrap._kbd
        method_289: () => unknown;

        // 783 obf: bootstrap._hdc
        method_196: () => number;
    },
    arg1: boolean
): void => {
    let var1 = arg0.getCurrentWidth();
    const var2 = arg0.method_280();
    if (var2 !== 0) {
        var1 = var2;
    }
    let var3 = arg0.getCurrentHeight();
    const var4 = arg0.method_282();
    if (var4 !== 0) {
        var3 = var4;
    }
    const var5 = arg0.getStaticChildrenWithOptionalRenderOrder();
    if (var5 !== null) {
        method_4876(
            var5 as {
                method_199: () => number;
                getCurrentWidth: () => number;
                method_280: () => number;
                getCurrentHeight: () => number;
                method_282: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_289: () => unknown;
                method_196: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var6 = arg0.method_289();
    if (var6 !== null) {
        method_4876(
            var6 as {
                method_199: () => number;
                getCurrentWidth: () => number;
                method_280: () => number;
                getCurrentHeight: () => number;
                method_282: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_289: () => unknown;
                method_196: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var7 = field_6132[arg0.method_196()];
    if (var7 !== undefined && (var7 as { method_3065: () => unknown }).method_3065()) {
        const var8 = (
            field_6117.method_2439 as ((arg0: unknown) => { method_68: (arg0: unknown) => void } | null) & typeof field_6117.method_2439
        )((var7 as { getInterfaceID: () => unknown }).getInterfaceID());
        method_4875(
            var8 as {
                // 783 obf: bootstrap._kuz
                getTopLevelComponents: () => unknown;
            } | null,
            var1,
            var3,
            arg1
        );
    }
    if (arg0 === field_6137) {
        for (let var9 = field_6114.field_2702.method_386(); var9 !== undefined; var9 = field_6114.field_2702.method_387()) {
            if ((var9 as typeof var9 & { method_2432: () => unknown }).method_2432()) {
                const var10: unknown = (var9 as typeof var9 & { method_2433: () => unknown }).method_2433();
                method_4875(
                    var10 as {
                        // 783 obf: bootstrap._kuz
                        getTopLevelComponents: () => unknown;
                    } | null,
                    var1,
                    var3,
                    arg1
                );
            }
        }
        for (let var11 = field_6114.field_2701.method_386(); var11 !== undefined; var11 = field_6114.field_2701.method_387()) {
            if ((var11 as typeof var11 & { method_2432: () => unknown }).method_2432()) {
                const var12: unknown = (var11 as typeof var11 & { method_2433: () => unknown }).method_2433();
                method_4875(
                    var12 as {
                        // 783 obf: bootstrap._kuz
                        getTopLevelComponents: () => unknown;
                    } | null,
                    var1,
                    var3,
                    arg1
                );
            }
        }
    }
};
// 783 obf: bootstrap.bml._oaj
InterfaceManager.method_3432 = method_4904;

// 783 obf: bootstrap.bml.bF
method_4876 = (
    arg0: {
        method_199: () => number;
        getCurrentWidth: () => number;
        method_280: () => number;
        getCurrentHeight: () => number;
        method_282: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_289: () => unknown;
        method_196: () => number;
    }[],
    arg1: number,
    arg2: number,
    arg3: boolean
): void => {
    for (let var1 = 0; var1 < arg0.length; var1++) {
        const var2 = arg0[var1];
        if (var2 === undefined || var2 === null) {
            continue;
        }
        (method_4877 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_4877)(
            var2,
            arg1,
            arg2,
            arg3
        );
        (method_4878 as ((arg0: typeof var2, arg1: number, arg2: number) => void) & typeof method_4878)(var2, arg1, arg2);
        if (var2.method_199() === ComponentType.field_72) {
            method_4904(var2, arg3);
        }
    }
};

// 783 obf: bootstrap.bml.aQ
const method_4905 = (
    arg0: {
        // 783 obf: bootstrap._hdf
        getLayerID: () => unknown;

        // 783 obf: bootstrap._hcz
        getInterfaceID: () => unknown;

        // 783 obf: bootstrap._hes
        getCurrentWidth: () => unknown;

        // 783 obf: bootstrap._heu
        getCurrentHeight: () => unknown;

        // 783 obf: bootstrap._hdq
        method_207: () => number;

        // 783 obf: bootstrap._het
        setCurrentWidth: (arg0: unknown) => void;

        // 783 obf: bootstrap._hec
        getDataWidth: () => unknown;

        // 783 obf: bootstrap._hdt
        method_209: () => number;

        // 783 obf: bootstrap._hev
        setCurrentHeight: (arg0: unknown) => void;

        // 783 obf: bootstrap._heg
        getDataHeight: () => unknown;

        // 783 obf: bootstrap._hei
        method_215: () => number;

        // 783 obf: bootstrap._hel
        method_217: () => number;

        // 783 obf: bootstrap.getAspectRatioheight
        getAspectRatioheight: () => number;

        // 783 obf: bootstrap._hhe
        method_258: () => { method_152: () => unknown };

        // 783 obf: bootstrap._gaj
        method_198: () => unknown;

        // 783 obf: bootstrap._hdm
        method_203: () => number;

        // 783 obf: bootstrap._hep
        setCurrentX: (arg0: unknown) => void;

        // 783 obf: bootstrap._hdw
        getDataX: () => unknown;

        // 783 obf: bootstrap._hdo
        method_205: () => number;

        // 783 obf: bootstrap._her
        setCurrentY: (arg0: unknown) => void;

        // 783 obf: bootstrap._hdz
        getDataY: () => unknown;
    },
    arg1: {
        // 783 obf: bootstrap._kux
        getStaticComponent: (arg0: unknown) => unknown;

        // 783 obf: bootstrap._kvd
        method_3436: () => unknown;
    }
): void => {
    const var1 = method_4900(arg0, arg1);
    let var2: number;
    let var3: number;
    if (var1 === null || var1 === undefined) {
        var2 = field_6114.field_159.getCanvasWidth() as number;
        var3 = field_6114.field_159.getCanvasHeight() as number;
    } else {
        var2 = (var1 as typeof var1 & { getCurrentWidth: () => number }).getCurrentWidth();
        var3 = (var1 as typeof var1 & { getCurrentHeight: () => number }).getCurrentHeight();
    }
    method_4877(arg0, var2, var3, false);
    (method_4878 as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof method_4878)(arg0, var2, var3);
};
// 783 obf: bootstrap.bml._oal
InterfaceManager.method_3431 = method_4905;

// 783 obf: bootstrap.bml.K
method_4877 = (arg0, arg1: number, arg2: number, arg3: boolean): void => {
    const var1 = arg0.getCurrentWidth();
    const var2 = arg0.getCurrentHeight();
    const var3 = arg0.method_207();
    if (var3 === ComponentSizeMode.field_3696) {
        arg0.setCurrentWidth(arg0.getDataWidth());
    } else if (var3 === ComponentSizeMode.field_3697) {
        arg0.setCurrentWidth(arg1 - (arg0.getDataWidth() as number));
    } else if (var3 === ComponentSizeMode.field_3698) {
        arg0.setCurrentWidth((arg1 * (arg0.getDataWidth() as number)) >> 14);
    }

    const var4 = arg0.method_209();
    if (var4 === ComponentSizeMode.field_3696) {
        arg0.setCurrentHeight(arg0.getDataHeight());
    } else if (var4 === ComponentSizeMode.field_3697) {
        arg0.setCurrentHeight(arg2 - (arg0.getDataHeight() as number));
    } else if (var4 === ComponentSizeMode.field_3698) {
        arg0.setCurrentHeight((arg2 * (arg0.getDataHeight() as number)) >> 14);
    }

    if (var3 === ComponentSizeMode.field_3699) {
        arg0.setCurrentWidth(((arg0.getCurrentHeight() as number) * arg0.method_215()) / arg0.method_217());
    }
    if (var4 === ComponentSizeMode.field_3699) {
        arg0.setCurrentHeight(((arg0.getCurrentWidth() as number) * arg0.getAspectRatioheight()) / arg0.method_215());
    }
    const var5 = arg0.method_258();
    if (arg3 && var5 !== undefined && var5.method_152() !== null && (var1 !== arg0.getCurrentWidth() || var2 !== arg0.getCurrentHeight())) {
        const var6 = new HookRequest(var5.method_152(), arg0.method_198() as number, arg0);
        field_6140.method_2344(var6);
    }
};

// 783 obf: bootstrap.bml.c
method_4878 = (arg0, arg1: number, arg2: number): void => {
    const var1 = arg0.method_203();
    if (var1 === ComponentPositionMode.field_3733) {
        arg0.setCurrentX(arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3734) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3735) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3736) {
        arg0.setCurrentX((arg1 * arg0.getDataX()) >> 14);
    } else if (var1 === ComponentPositionMode.field_3737) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + ((arg1 * arg0.getDataX()) >> 14));
    } else if (var1 === ComponentPositionMode.field_3738) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - ((arg1 * arg0.getDataX()) >> 14));
    }

    const var2 = arg0.method_205();
    if (var2 === ComponentPositionMode.field_3733) {
        arg0.setCurrentY(arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3734) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3735) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3736) {
        arg0.setCurrentY((arg2 * arg0.getDataY()) >> 14);
    } else if (var2 === ComponentPositionMode.field_3737) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + ((arg2 * arg0.getDataY()) >> 14));
    } else if (var2 === ComponentPositionMode.field_3738) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - ((arg2 * arg0.getDataY()) >> 14));
    }
};

// 783 obf: bootstrap.bml.h
method_4879 = (): void => {
    while (true) {
        const var1 = field_6141.method_2345() as {
            // 783 obf: bootstrap._jvz
            method_2737: () => unknown;

            // 783 obf: bootstrap._jwb
            method_2738: () => { getStaticID: () => number; method_197: () => unknown };
        };
        if (var1 === undefined) {
            break;
        } else {
            method_4906(var1);
        }
    }
    while (true) {
        const var2 = field_6142.method_2345() as {
            // 783 obf: bootstrap._jvz
            method_2737: () => unknown;

            // 783 obf: bootstrap._jwb
            method_2738: () => { getStaticID: () => number; method_197: () => unknown };
        };
        if (var2 === undefined) {
            break;
        } else {
            method_4906(var2);
        }
    }
    while (true) {
        const var3 = field_6140.method_2345() as {
            // 783 obf: bootstrap._jvz
            method_2737: () => unknown;

            // 783 obf: bootstrap._jwb
            method_2738: () => { getStaticID: () => number; method_197: () => unknown };
        };
        if (var3 === undefined) {
            break;
        } else {
            method_4906(var3);
        }
    }
};

// 783 obf: bootstrap.bml.J
const method_4906 = (arg0: {
    // 783 obf: bootstrap._jvz
    method_2737: () => unknown;

    // 783 obf: bootstrap._jwb
    method_2738: () => { getStaticID: () => number; method_197: () => unknown };
}) => {
    if (arg0.method_2737()) {
        return;
    }
    const var1 = arg0.method_2738();
    const var2 = var1.getStaticID();
    if (var2 >= 0) {
        const var3 = (
            field_6117.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6117.getStaticComponent>) &
                typeof field_6117.getStaticComponent
        )(var1.method_197());
        const var4 = (var3 as typeof var3 & { method_287: () => unknown }).method_287();
        if (var3 === null || var4 === null || var2 >= (var4 as typeof var4 & { length: number }).length || (var4 as typeof var4 & unknown[])[var2] !== var1) {
            return;
        }
    }
    field_6114.field_2840.method_2750(arg0);
};

// 783 obf: bootstrap.bml.bB
method_4880 = (arg0: number, arg1: number) => {
    const var1 = field_6117.method_2439(arg0, false, method_4897);
    if (var1 === null) {
        throw new Error('1555 ' + arg0);
    } else {
        method_4881(
            (
                var1 as typeof var1 & {
                    method_2528: () => {
                        method_199: () => number;
                        method_289: () => unknown;
                        method_196: () => number;
                        method_258: () => { method_145: () => unknown; method_147: () => unknown };
                        method_198: () => unknown;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[];
                }
            ).method_2528(),
            arg1
        );
        return true;
    }
};

// 783 obf: bootstrap.bml._oam
InterfaceManager.method_3460 = (arg0: number): void => {
    if (field_6130 !== -1) {
        method_4880(field_6130, arg0);
    }
};

// 783 obf: bootstrap.bml.ac
method_4881 = (
    arg0: {
        method_199: () => number;
        method_289: () => unknown;
        method_196: () => number;
        method_258: () => { method_145: () => unknown; method_147: () => unknown };
        method_198: () => unknown;
        getStaticID: () => number;
        getParentLayerID: () => unknown;
    }[],
    arg1: number
): void => {
    for (let var1 = 0; var1 < arg0.length; var1++) {
        const var2 = arg0[var1];
        if (var2 === null || var2 === undefined) {
            continue;
        }
        if (var2.method_199() === ComponentType.field_72) {
            if (var2.method_289() !== null) {
                method_4881(
                    var2.method_289() as {
                        method_199: () => number;
                        method_289: () => unknown;
                        method_196: () => number;
                        method_258: () => { method_145: () => unknown; method_147: () => unknown };
                        method_198: () => unknown;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[],
                    arg1
                );
            }
            const var3 = field_6132[var2.method_196()];
            if (var3 !== undefined && (var3 as { method_3065: () => unknown }).method_3065()) {
                method_4880((var3 as { getInterfaceID: () => number }).getInterfaceID(), arg1);
            }
        }
        const var4 = var2.method_258();
        if (arg1 === 0 && var4 !== undefined && var4.method_145() !== null) {
            const var5: HookRequest = new HookRequest(var4.method_145(), var2.method_198() as number, var2);
            field_6114.field_2840.method_2750(var5);
        }
        if (arg1 === 1 && var4 !== undefined && var4.method_147() !== null) {
            const var6 = var2.getStaticID();
            if (var6 >= 0) {
                const var7 = (
                    field_6117.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6117.getStaticComponent>) &
                        typeof field_6117.getStaticComponent
                )(var2.getParentLayerID());
                if (var7 === null || (var7 as typeof var7 & { method_287: () => unknown }).method_287() === null || var6 >= (var7 as typeof var7 & { method_287: () => { length: number } }).method_287().length || (var7 as typeof var7 & { method_287: () => unknown[] }).method_287()[var6] !== var2) {
                    continue;
                }
            }
            const var8: HookRequest = new HookRequest(var4.method_147(), var2.method_198() as number, var2);
            field_6114.field_2840.method_2750(var8);
        }
    }
};

// 783 obf: bootstrap.bml._oao
InterfaceManager.method_2748 = (arg0, arg1?: unknown) => {
    if (arg0 === null) {
        return;
    }
    const var1 = arg0.method_258();
    if (var1 !== undefined && var1.method_94() !== null) {
        const var2 = new HookRequest(var1.method_94(), arg0.method_198(), arg0);
        field_6140.method_2344(var2);
    }
    const var3 = method_4902(arg0);
    field_6143 = true;
    field_6149 = arg0.method_196();
    field_6150 = arg0.getStaticID();
    field_6144 = (var3 as { method_60: () => number }).method_60();
    field_6145 = (var3 as { method_55: () => number }).method_55();
    field_6151 = arg0.method_270();
    field_6148 = arg0.method_223();
    field_6146 = method_4903(arg0);
    if (field_6146 === null) {
        field_6146 = 'Null';
    }
    if (arg1 !== undefined) {
        field_6147 = arg1;
    }
    field_6175 = arg0.method_225();
};
// 783 obf: bootstrap.bml.aN
const method_4907 = InterfaceManager.method_2748;

// 783 obf: bootstrap.bml._oaq
InterfaceManager.method_2747 = () => {
    if (!field_6143) {
        return;
    }
    const var1 = (
        field_6117.method_2523 as ((arg0: typeof field_6149, arg1: typeof field_6150) => null | undefined) & typeof field_6117.method_2523
    )(field_6149, field_6150);
    if (var1 !== null) {
        const var2 = (var1! as { method_258: () => unknown }).method_258();
        if (var2 !== undefined && (var2 as typeof var2 & { method_96: () => unknown }).method_96() !== null) {
            const var3 = new HookRequest(
                (var2 as typeof var2 & { method_96: () => unknown }).method_96(),
                (var1! as { method_198: () => number }).method_198(),
                var1
            );
            field_6140.method_2344(var3);
        }
    }
    field_6151 = -1;
    field_6175 = -1;
    field_6143 = false;
};
// 783 obf: bootstrap.bml.aK
method_4882 = InterfaceManager.method_2747;

// 783 obf: bootstrap.bml.v
method_4883 = () => {
    if (field_6131 === null) {
        return;
    }
    let var1 = Mouse.method_332();
    const var2 = Mouse.method_333();
    if (var2 !== undefined) {
        var1 = (var2 as { position: { x: number; y: number } }).position;
    }
    if (ComponentDrag.method_2523() !== null && ComponentDrag.method_2972()) {
        ComponentDrag.method_2954([0, 0], [field_6114.field_159.getCanvasWidth(), field_6114.field_159.getCanvasHeight()]);
    }
    ComponentDrag.method_2953(null);
    ComponentDrag.method_2965(false);
    if (!!ComponentDrag.method_2972) {
        ComponentDrag.method_2967(true);
    } else {
        ComponentDrag.method_2967(false);
    }
    (
        method_4909 as ((
            arg0: typeof field_6131,
            arg1: unknown,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: unknown,
            arg7: unknown,
            arg8: typeof var1
        ) => void) &
            typeof method_4909
    )(
        field_6131,
        field_6131.getTopLevelComponents(),
        0,
        0,
        0,
        0,
        field_6114.field_159.getCanvasWidth(),
        field_6114.field_159.getCanvasHeight(),
        var1
    );
};

// 783 obf: bootstrap.bml.E
const method_4908 = (
    arg0: {
        // 783 obf: bootstrap._kvd
        method_3436: () => unknown;
    } | null,
    arg1: { getStaticChildrenWithOptionalRenderOrder: () => unknown; method_289: () => unknown; method_196: () => number },
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 783 obf: bootstrap.x
        x: number;
        // 783 obf: bootstrap.y
        y: number;
    },
    arg9: boolean
): void => {
    const var1 = arg1.getStaticChildrenWithOptionalRenderOrder();
    if (var1 !== null) {
        (
            method_4909 as ((
                arg0_2: typeof arg0,
                arg1: typeof var1,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8_2: typeof arg8
            ) => void) &
                typeof method_4909
        )(arg0, var1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var2 = arg1.method_289();
    if (var2 !== null) {
        (
            method_4909 as ((
                arg0_2: typeof arg0,
                arg1: typeof var2,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8_2: typeof arg8
            ) => void) &
                typeof method_4909
        )(arg0, var2, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var3 = field_6132[arg1.method_196()];
    if (var3 !== undefined && (var3 as { method_3065: () => unknown }).method_3065()) {
        const var4 = (
            field_6117.method_2439 as ((arg0: unknown) => { method_68: (arg0: unknown) => void } | null) & typeof field_6117.method_2439
        )((var3 as { getInterfaceID: () => unknown }).getInterfaceID());
        if (field_6114.clientParameters.field_2270.value === ModeGame.field_573 && (var3 as { method_3069: () => number }).method_3069() === 0 && !field_6114.field_2703.isOpen() && arg9 && !(field_6114.sceneManager.method_1745() !== null && (field_6114.sceneManager.method_1745() as { method_2441: () => unknown }).method_2441())) {
            field_6114.field_2703.method_388();
        }
        (var3 as { method_3071: () => void }).method_3071();
        (
            method_4909 as ((
                arg0: {
                    // 783 obf: bootstrap._kvd
                    method_3436: () => unknown;
                } | null,
                arg1: unknown,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8_2: typeof arg8
            ) => void) &
                typeof method_4909
        )(
            var4 as {
                // 783 obf: bootstrap._kvd
                method_3436: () => unknown;
            } | null,
            (var4 as typeof var4 & { getTopLevelComponents: () => unknown }).getTopLevelComponents(),
            arg2,
            arg3,
            arg4,
            arg5,
            arg6,
            arg7,
            arg8
        );
    }
};

// 783 obf: bootstrap.bml.aJ
const method_4909 = (
    arg0: {
        // 783 obf: bootstrap._kvd
        method_3436: () => unknown;
    } | null,
    arg1: {
        method_219: () => unknown;
        method_199: () => number;
        method_200: () => unknown;
        method_257: () => unknown;
        method_275: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        getCurrentWidth: () => number;
        getCurrentHeight: () => number;
        opKeyEnabled: () => unknown;
        method_2991: () => boolean;
        method_231: () => number;
        method_2996: () => number;
        method_270: () => number;
        method_3008: () => number;
        method_2980: () => unknown;
        method_2978: () => number;
        method_227: () => unknown;
        method_221: () => number;
        method_276: (
            arg0: {
                method_3499: () => unknown;
                method_2435: () => InterfaceList;
                method_2522: () => typeof ComponentPool;
                method_2246: () => number;
                method_3568: () => unknown[];
                method_327: () => number;
                method_2244: () => unknown[];
                method_2245: () => number;
                method_2243: () => void;
                method_3434: () => number;
                method_3454: () => boolean;
                method_3435: () => unknown;
                method_3456: (arg0: number) => undefined;
                method_2524: () => unknown;
                method_2525: (arg0: { getStaticID: unknown; method_196: unknown }) => void;
                method_3313: () => void;
                method_3564: () => boolean;
                method_3562: () => boolean;
                method_3569: (arg0: boolean) => void;
                method_1747: () => unknown;
                method_3500: (arg0: unknown) => void;
                method_3501: () => { x: unknown; y: unknown; w: unknown; field_428: unknown };
                method_3498: () => boolean;
                method_3430: (arg0: boolean) => void;
                method_3570: (arg0: unknown) => void;
                method_2601: () => boolean;
                method_2602: () => number;
                method_3571: () => number;
                method_3572: () => string | null;
                method_3573: (arg0: string | null) => void;
                method_3574: () => null;
                method_3575: (arg0: unknown) => void;
                method_3576: () => number;
                method_2600: () => unknown;
                method_2598: () => unknown;
                method_2599: () => number;
                method_3577: () => number;
                method_2669: (arg0: unknown) => void;
                method_1904: () => void;
                method_2802: (arg0: unknown) => void;
                method_2803: (arg0: unknown) => void;
                method_1905: (arg0: unknown) => void;
                method_3578: (arg0: unknown) => void;
                method_1906: (arg0: unknown) => void;
                method_2706: () => void;
                method_3579: () => void;
                method_2939: () => void;
                method_2940: () => void;
                method_3552: () => void;
                method_3580: (arg0: number) => void;
                method_3581: (arg0: number) => void;
                method_3582: (arg0: number) => void;
                method_3583: () => number;
                method_3584: () => number;
                method_3585: (arg0: number) => void;
                method_3586: () => number;
                method_3587: (arg0: { method_3384: unknown; method_3386: unknown }) => void;
                method_3588: () => undefined;
                method_3589: () => undefined;
                method_3590: (arg0: boolean) => void;
                method_3591: () => boolean;
                method_1: (arg0: {
                    method_2116: unknown;
                    method_3565: unknown;
                    js5ResourceProvider: unknown;
                    field_159: unknown;
                    field_2052: unknown;
                    field_1693: unknown;
                    clientParameters: unknown;
                    field_3050: unknown;
                    field_2678: unknown;
                    getMainState: unknown;
                    method_2660: unknown;
                    field_3703: unknown;
                    field_2701: unknown;
                    field_2703: unknown;
                    field_3742: unknown;
                    field_2840: unknown;
                    field_2649: unknown;
                    field_2702: unknown;
                    sceneManager: unknown;
                    field_2676: unknown;
                    field_2998: unknown;
                    field_3743: unknown;
                }) => void;
                method_2501: (arg0: number, arg1: number) => void;
                method_698: (arg0: number) => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3453: (arg0: number) => void;
                method_3592: () => void;
                method_2436: (arg0: unknown) => void;
                method_3593: () => void;
                method_3452: (arg0: number) => undefined;
                method_3455: (arg0: { method_197: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3457: (arg0: { getInterfaceID: unknown; method_197: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3458: (arg0: { method_197: unknown; method_3068: unknown }, arg1: number) => void;
                method_3594: () => undefined;
                method_2527: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3436: unknown }
                ) => undefined;
                method_3459: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_233: (arg0: { method_196: unknown; getStaticID: unknown; method_233: unknown } | undefined) => class_156;
                method_3595: (
                    arg0: { method_258: unknown; method_243: unknown; method_196: unknown; getStaticID: unknown; method_233: unknown },
                    arg1: unknown
                ) => number;
                method_3596: (arg0: {
                    method_255: unknown;
                    method_196: unknown;
                    getStaticID: unknown;
                    method_233: unknown;
                }) => string | null;
                method_3432: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_280: unknown;
                        getCurrentHeight: unknown;
                        method_282: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_289: unknown;
                        method_196: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3431: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_207: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_209: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_215: unknown;
                        method_217: unknown;
                        getAspectRatioheight: unknown;
                        method_258: unknown;
                        method_198: unknown;
                        method_203: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_205: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3436: unknown }
                ) => void;
                method_3460: (arg0: number) => void;
                method_2748: (
                    arg0: {
                        method_258: unknown;
                        method_198: unknown;
                        method_196: unknown;
                        getStaticID: unknown;
                        method_270: unknown;
                        method_223: unknown;
                        method_225: unknown;
                        method_233: unknown;
                        method_255: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2747: () => undefined;
                method_3502: (
                    arg0: { method_3436: unknown } | null,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3597: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_296: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_295: (
                    arg0: unknown[],
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3598: () => unknown;
                method_3599: () => number;
                method_3600: () => number;
                method_3545: (arg0: number, arg1: number, arg2: unknown) => void;
                method_3546: () => { texture: unknown; width: unknown; height: unknown; field_909: unknown; field_910: unknown };
                method_2749: (
                    arg0: {
                        method_258: unknown;
                        method_198: unknown;
                        method_260: unknown;
                        method_270: unknown;
                        method_196: unknown;
                        getStaticID: unknown;
                        method_233: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3433: (
                    arg0: { method_247: unknown; method_196: unknown; getStaticID: unknown; method_233: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2526: () => undefined;
                method_3601: () => void;
            },
            arg1: {
                method_2116: () => { field_1622: unknown };
                method_3565: () => unknown;
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_159: {
                    field_215: { method_1120: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_711: () => unknown;
                    method_806: () => unknown;
                    method_1557: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1581: number;
                    field_1582: number;
                    method_807: () => unknown;
                    method_1147: () => unknown;
                    method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1148: () => unknown;
                };
                field_2052: unknown;
                field_1693: typeof GameStateManager;
                clientParameters: { field_2271: { value: unknown }; field_2270: { value: unknown } };
                field_3050: typeof RS2ClientConsole;
                field_2678: typeof ClientDebugOverlay;
                getMainState: () => number;
                method_2660: () => boolean;
                field_3703: typeof EntityOverlay;
                field_2701: typeof NPCList;
                field_2703: {
                    mainDraw: () => unknown;
                    method_3566: () => number;
                    isOpen: () => boolean;
                    method_388: () => unknown;
                    method_3567: (arg0: unknown) => unknown;
                    method_3602: (arg0: unknown) => unknown;
                };
                field_3742: { method_2520: (arg0: unknown) => unknown };
                field_2840: { method_2438: (arg0: unknown) => unknown; method_2750: (arg0: unknown) => unknown };
                field_2649: { method_2620: () => unknown };
                field_2702: typeof PlayerList;
                sceneManager: { method_1745: () => unknown };
                field_2676: typeof ChatHistory;
                field_2998: typeof RelationshipManager;
                field_3743: typeof class_101;
            },
            arg2: number,
            arg3: number,
            arg4: boolean,
            arg5: {
                // 783 obf: bootstrap.x
                x: number;
                // 783 obf: bootstrap.y
                y: number;
            },
            arg6: boolean,
            arg7: number,
            arg8: number,
            arg9: number,
            arg10: number,
            arg11: number,
            arg12: number
        ) => void;
        method_272: () => number;
        method_273: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_289: () => unknown;
        method_196: () => number;
        method_234: () => {
            method_20: () => unknown[];
            method_26: () => unknown;
            method_28: () => unknown[];
            method_22: () => unknown[];
            method_24: () => unknown[];
            method_27: (arg0: Int32Array) => void;
        };
        getStaticID: () => unknown;
        method_236: () => unknown;
        method_258: () => { method_94: () => unknown };
        method_198: () => unknown;
        method_223: () => number;
        method_225: () => number;
        method_233: () => unknown;
        method_255: () => string;
        method_247: () => unknown;
        method_260: () => unknown;
    }[],
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 783 obf: bootstrap.x
        x: number;
        // 783 obf: bootstrap.y
        y: number;
    }
): void => {
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        if (var2 === undefined || var2 === null) {
            continue;
        }
        if (var2.method_219()) {
            continue;
        }
        const var3 = var2.method_199();
        const var4 = var2.method_200();
        const var5 =
            var2 === ComponentDrag.method_2082() ||
            var3 === ComponentType.field_72 ||
            var2.method_257() ||
            var2.method_275() ||
            (
                (method_4902 as ((arg0: typeof var2) => ReturnType<typeof method_4902>) & typeof method_4902)(var2) as {
                    method_56: () => unknown;
                }
            ).method_56();
        if (!var5) {
            continue;
        }
        const var6 = arg2 + var2.getCurrentX();
        const var7 = arg3 + var2.getCurrentY();
        let var8 = var6 + var2.getCurrentWidth();
        let var9 = var7 + var2.getCurrentHeight();
        if (var3 === ComponentType.field_77) {
            var8++;
            var9++;
        }
        const var10 = var6 > arg4 ? var6 : arg4;
        const var11 = var7 > arg5 ? var7 : arg5;
        const var12 = var8 < arg6 ? var8 : arg6;
        const var13 = var9 < arg7 ? var9 : arg7;
        const var14 = !(var10 >= var12 || var11 >= var13);
        if (var2 === ComponentDrag.method_2523()) {
            ComponentDrag.method_2965(true);
            ComponentDrag.method_2958(var6, var7);
        }
        if (!var2.opKeyEnabled() && !var14) {
            continue;
        }
        let var15 = false;
        if (var3 === ComponentType.field_75) {
            var15 =
                var2.method_2991() &&
                var2.method_231() === 255 &&
                var2.method_2996() < 0 &&
                var2.method_270() === -1 &&
                var2.method_3008() === -1 &&
                !var2.method_2980() &&
                var2.method_2978() === 0;
        }
        const var16 = arg8.x >= var10 && arg8.y >= var11 && arg8.x < var12 && arg8.y < var13;
        let var17 = false;
        if (var16) {
            if (var2.method_227()) {
                for (let var18 = 0; var18 < field_6140.method_429(); var18++) {
                    const var19 = field_6140.getItem(var18);
                    if ((var19 as { method_2736: () => unknown }).method_2736()) {
                        (var19 as { cancel: () => void }).cancel();
                        (var19 as { method_2738: () => { method_258: () => { method_154: (arg0: boolean) => void } } })
                            .method_2738()
                            .method_258()
                            .method_154(false);
                    }
                }
                if (ComponentDrag.method_2523() !== null && ComponentDrag.method_2959() === 0) {
                    ComponentDrag.method_2540(null, null);
                    ComponentDrag.method_2951(null);
                }
                if (!field_6114.field_2703.isOpen()) {
                    field_6114.field_2703.method_388();
                }
            }
            if (var15) {
            }
            if (!field_6143) {
                if (var2.method_221() >= 0) {
                    field_6175 = var2.method_221();
                } else if (var2.method_227()) {
                    field_6175 = -1;
                }
            }
            if (!field_6114.field_2703.isOpen() && !arg0!.method_3436()) {
                (field_6114.field_2703.method_3567 as ((arg0: typeof var2) => void) & typeof field_6114.field_2703.method_3567)(var2);
            }
            if (Mouse.method_330(Mouse.field_512)) {
                var17 = true;
            }
        }
        let var20 = false;
        const var21 = Mouse.method_333();
        if (var21 !== undefined) {
            if (var21.button === Mouse.field_512 && (var21 as { position: { x: number } }).position.x >= var10 && (var21 as { position: { y: number } }).position.y >= var11 && (var21 as { position: { x: number } }).position.x < var12 && (var21 as { position: { y: number } }).position.y < var13) {
                if (var15) {
                    var20 = true;
                } else {
                    var20 = true;
                }
            }
        }
        if (var2.opKeyEnabled() && !field_6114.field_3050.isOpen()) {
            (method_4884 as ((arg0: typeof var2) => void) & typeof method_4884)(var2);
        }
        if (var20) {
            (
                method_4890 as ((arg0_2: typeof var2, arg1: number, arg2: number, arg3: typeof arg0) => ReturnType<typeof method_4890>) &
                    typeof method_4890
            )(var2, var21!.position.x - var6, var21!.position.y - var7, arg0);
        }
        if (var16 && ComponentDrag.method_2523() !== null && ComponentDrag.method_2523() !== var2 && ((method_4902 as ((arg0: typeof var2) => ReturnType<typeof method_4902>) & typeof method_4902)(var2) as { method_62: () => unknown; }).method_62()) {
            ComponentDrag.method_2953(var2);
        }
        if (var2 === ComponentDrag.method_2082()) {
            ComponentDrag.method_2967(true);
            ComponentDrag.method_2954([var6, var7], [var8, var9]);
        }
        (
            var2.method_276 as ((
                arg0: typeof InterfaceManager,
                arg1: typeof field_6114,
                arg2: number,
                arg3: number,
                arg4: boolean,
                arg5: typeof arg8,
                arg6: boolean,
                arg7: number,
                arg8_2: number,
                arg9: number,
                arg10: number,
                arg11: number,
                arg12: number
            ) => void) &
                typeof var2.method_276
        )(InterfaceManager, field_6114, var6, var7, var16, arg8, var20, arg2, arg3, arg4, arg5, arg6, arg7);
        if (var2.method_257()) {
            (
                method_4885 as ((
                    arg0: typeof var2,
                    arg1: number,
                    arg2: number,
                    arg3: boolean,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: typeof var21
                ) => void) &
                    typeof method_4885
            )(var2, var6, var7, var20, var17, var16, var21);
        }
        if (var3 === ComponentType.field_72) {
            const var22 = var6 - var2.method_272();
            const var23 = var7 - var2.method_273();
            method_4908(arg0, var2, var22, var23, var10, var11, var12, var13, arg8, var16);
        }
    }
};
// 783 obf: bootstrap.bml._oas
(InterfaceManager.method_3502 as typeof InterfaceManager.method_3502 | typeof method_4909) = method_4909;

// 783 obf: bootstrap.bml.aH
method_4884 = (arg0) => {
    const var1 = arg0.method_234();
    const var2 = var1.method_20();
    if (var2 === null) {
        return;
    }
    let var3 = var1.method_26();
    if (field_6123 > 0 || Keyboard.method_327() > 0) {
        const var4 = field_6114.field_1693.method_1746();
        const var5 = var1.method_28();
        const var6 = var1.method_22();
        const var7 = var1.method_24();
        for (let var8 = 0; var8 < var2.length; var8++) {
            let var9 = false;
            let var10 = false;
            if (var5[var8] > 0) {
                for (let var11 = 0; var11 < field_6123; var11++) {
                    if (var5[var8] == field_6122[var11].keyChar) {
                        var9 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var8] as number) <= var4) {
                            var10 = true;
                        }
                        break;
                    }
                }
            }
            if (!var9 && var2[var8] !== undefined) {
                _ikr: for (let var12 = 0; var12 < var2[var8].length; var12++) {
                    if (Keyboard.isKeyHeld(var2[var8][var12] as number)) {
                        var9 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var8] as number) <= var4) {
                            const var13 = var6[var8][var12];
                            if (var13 != 0) {
                                if (((var13 as number) & field_6127) !== 0 && (Keyboard.method_320() || Keyboard.method_321() || Keyboard.method_322())) {
                                    continue _ikr;
                                }
                                if (((var13 as number) & field_6125) !== 0 && !Keyboard.method_321()) {
                                    continue _ikr;
                                }
                                if (((var13 as number) & field_6124) !== 0 && !Keyboard.method_322()) {
                                    continue _ikr;
                                }
                                if (((var13 as number) & field_6126) !== 0 && !Keyboard.method_320()) {
                                    continue _ikr;
                                }
                            }
                            var10 = true;
                        }
                        break _ikr;
                    }
                }
            }
            if (var10) {
                if (var8 < 10) {
                    (
                        method_4887 as ((
                            arg0_2: typeof arg0,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: number,
                            arg4: string
                        ) => ReturnType<typeof method_4887>) &
                            typeof method_4887
                    )(arg0, arg0.method_196(), arg0.getStaticID(), var8 + 1, '');
                } else if (var8 === 10) {
                    method_4882();
                    method_4907(arg0, arg0.method_236());
                }

                const var14 = var7[var8];
                if (var3 === null) {
                    var3 = new Int32Array(var2.length);
                }
                if (var14 != 0) {
                    (var3 as unknown[])[var8] = var4 + var14;
                } else {
                    (var3 as number[])[var8] = 0x7fffffff;
                }
            }
            if (!var9) {
                if (var3 !== null) {
                    (var3 as typeof var3 & number[])[var8] = 0;
                }
            }
        }
        var1.method_27(var3 as Int32Array<ArrayBufferLike>);
    } else if (var3 !== null) {
        for (let var15 = 0; var15 < var2.length; var15++) {
            (var3 as typeof var3 & number[])[var15] = 0;
        }
        var1.method_27(var3 as Int32Array<ArrayBufferLike>);
    }
};

// 783 obf: bootstrap.bml.o
method_4885 = (arg0, arg1: number, arg2: number, arg3: boolean, arg4: boolean, arg5: boolean, arg6): void => {
    const var1 = arg0.method_258();
    if (arg5 && field_6119 !== 0 && var1.method_127() !== null) {
        const var2: HookRequest = new HookRequest(var1.method_127(), arg0.method_198(), arg0, undefined, 0, field_6119, true);
        field_6140.method_2344(var2);
    }
    if (ComponentDrag.method_2523() !== null) {
        arg3 = false;
        arg4 = false;
    } else if (field_6114.field_2703.isOpen()) {
        arg3 = false;
        arg4 = false;
        arg5 = false;
    }

    if (var1.method_72()) {
        if (!var1.method_155() && arg3) {
            var1.method_156(true);
            if (var1.method_76() !== null) {
                const var3: HookRequest = new HookRequest(
                    var1.method_76(),
                    arg0.method_198(),
                    arg0,
                    undefined,
                    arg6.position.x - arg1,
                    arg6.position.y - arg2,
                    true
                );
                field_6140.method_2344(var3);
            }
        }
        if (var1.method_155() && arg4) {
            if (var1.method_78() !== null) {
                const var4: HookRequest = new HookRequest(
                    var1.method_78(),
                    arg0.method_198(),
                    arg0,
                    undefined,
                    Mouse.method_332().x - arg1,
                    Mouse.method_332().y - arg2,
                    true
                );
                field_6140.method_2344(var4);
            }
        }
        if (var1.method_155() && !arg4) {
            var1.method_156(false);
            if (var1.method_80() !== null) {
                const var5: HookRequest = new HookRequest(
                    var1.method_80(),
                    arg0.method_198(),
                    arg0,
                    undefined,
                    Mouse.method_332().x - arg1,
                    Mouse.method_332().y - arg2,
                    true
                );
                field_6142.method_2344(var5);
            }
        }
        if (arg4) {
            if (var1.method_82() !== null) {
                const var6: HookRequest = new HookRequest(
                    var1.method_82(),
                    arg0.method_198(),
                    arg0,
                    undefined,
                    Mouse.method_332().x - arg1,
                    Mouse.method_332().y - arg2,
                    true
                );
                field_6140.method_2344(var6);
            }
        }
        if (!var1.method_153() && arg5) {
            var1.method_154(true);
            if (var1.method_84() !== null) {
                const var7: HookRequest = new HookRequest(
                    var1.method_84(),
                    arg0.method_198(),
                    arg0,
                    undefined,
                    Mouse.method_332().x - arg1,
                    Mouse.method_332().y - arg2,
                    true
                );
                field_6140.method_2344(var7);
            }
        }
        if (var1.method_153() && arg5) {
            if (var1.method_86() !== null) {
                const var8: HookRequest = new HookRequest(
                    var1.method_86(),
                    arg0.method_198(),
                    arg0,
                    undefined,
                    Mouse.method_332().x - arg1,
                    Mouse.method_332().y - arg2,
                    true
                );
                field_6140.method_2344(var8);
            }
        }
        if (var1.method_153() && !arg5) {
            var1.method_154(false);
            if (var1.method_88() !== null) {
                const var9: HookRequest = new HookRequest(
                    var1.method_88(),
                    arg0.method_198(),
                    arg0,
                    undefined,
                    Mouse.method_332().x - arg1,
                    Mouse.method_332().y - arg2,
                    true
                );
                field_6142.method_2344(var9);
            }
        }
    }
    if (var1.method_121() !== null) {
        const var10: HookRequest = new HookRequest(var1.method_121(), arg0.method_198(), arg0);
        field_6141.method_2344(var10);
    }
    const var11 = var1.method_157();
    if (var1.method_73()) {
        if (var1.method_110() !== null && field_6158 > var1.method_165()) {
            const var12 = var1.method_112();
            if (var12 === null || field_6158 - var1.method_165() > field_6153) {
                const var13: HookRequest = new HookRequest(var1.method_110(), arg0.method_198(), arg0);
                field_6140.method_2344(var13);
            } else {
                _ikr: for (let var14 = var1.method_165(); var14 < field_6158; var14++) {
                    const var15: unknown = field_6157[var14 & field_6154];
                    for (let var16 = 0; var16 < var12.length; var16++) {
                        if (var12[var16] === var15) {
                            const var17: HookRequest = new HookRequest(var1.method_110(), arg0.method_198(), arg0);
                            field_6140.method_2344(var17);
                            break _ikr;
                        }
                    }
                }
            }
            var1.method_166(field_6158);
        }
        if (var1.method_114() !== null && field_6160 > var1.method_167()) {
            const var18 = var1.method_116();
            if (var18 === null || field_6160 - var1.method_167() > field_6153) {
                const var19: HookRequest = new HookRequest(var1.method_114(), arg0.method_198(), arg0);
                field_6140.method_2344(var19);
            } else {
                _ikr: for (let var20 = var1.method_167(); var20 < field_6160; var20++) {
                    const var21: unknown = field_6159[var20 & field_6154];
                    for (let var22 = 0; var22 < var18.length; var22++) {
                        if (var18[var22] === var21) {
                            const var23: HookRequest = new HookRequest(var1.method_114(), arg0.method_198(), arg0);
                            field_6140.method_2344(var23);
                            break _ikr;
                        }
                    }
                }
            }
            var1.method_168(field_6160);
        }
        if (var1.method_118() !== null && field_6162 > var1.method_169()) {
            const var24 = var1.method_119();
            if (var24 === null || field_6162 - var1.method_169() > field_6153) {
                const var25: HookRequest = new HookRequest(var1.method_118(), arg0.method_198(), arg0);
                field_6140.method_2344(var25);
            } else {
                _ikr: for (let var26 = var1.method_169(); var26 < field_6162; var26++) {
                    const var27: unknown = field_6161[var26 & field_6154];
                    for (let var28 = 0; var28 < var24.length; var28++) {
                        if (var24[var28] === var27) {
                            const var29: HookRequest = new HookRequest(var1.method_118(), arg0.method_198(), arg0);
                            field_6140.method_2344(var29);
                            break _ikr;
                        }
                    }
                }
            }
            var1.method_170(field_6162);
        }
        if (var1.method_98() !== null && field_6156 > var1.method_159()) {
            const var30 = var1.method_100();
            if (var30 === null || field_6156 - var1.method_159() > field_6153) {
                const var31: HookRequest = new HookRequest(var1.method_98(), arg0.method_198(), arg0);
                field_6140.method_2344(var31);
            } else {
                _ikr: for (let var32 = var1.method_159(); var32 < field_6156; var32++) {
                    const var33: unknown = field_6155[var32 & field_6154];
                    for (let var34 = 0; var34 < var30.length; var34++) {
                        if (var30[var34] === var33) {
                            const var35: HookRequest = new HookRequest(var1.method_98(), arg0.method_198(), arg0);
                            field_6140.method_2344(var35);
                            break _ikr;
                        }
                    }
                }
            }
            var1.method_160(field_6156);
        }
        if (var1.method_102() !== null) {
            const var36 = var1.method_161();
            if (field_6164 > var36) {
                if (var1.method_104() === null || field_6164 - var36 > field_6153) {
                    const var37: HookRequest = new HookRequest(var1.method_102(), arg0.method_198(), arg0);
                    field_6140.method_2344(var37);
                } else {
                    const var38 = var1.method_104();
                    _ikr: for (let var39 = var36; var39 < field_6164; var39++) {
                        const var40 = field_6163[var39 & field_6154];
                        for (let var41 = 0; var41 < (var38 as { length: number }).length; var41++) {
                            if ((var38 as unknown[])[var41] === var40) {
                                const var42: HookRequest = new HookRequest(var1.method_102(), arg0.method_198(), arg0);
                                field_6140.method_2344(var42);
                                break _ikr;
                            }
                        }
                    }
                }
                var1.method_162(field_6164);
            }
        }
        if (var1.method_106() !== null) {
            const var43 = var1.method_163();
            if (field_6166 > var43) {
                if (var1.method_108() === null || field_6166 - var43 > field_6153) {
                    const var44: HookRequest = new HookRequest(var1.method_106(), arg0.method_198(), arg0);
                    field_6140.method_2344(var44);
                } else {
                    const var45 = var1.method_108();
                    _ikr: for (let var46 = var43; var46 < field_6166; var46++) {
                        const var47 = field_6165[var46 & field_6154];
                        for (let var48 = 0; var48 < (var45 as { length: number }).length; var48++) {
                            if ((var45 as unknown[])[var48] === var47) {
                                const var49: HookRequest = new HookRequest(var1.method_106(), arg0.method_198(), arg0);
                                field_6140.method_2344(var49);
                                break _ikr;
                            }
                        }
                    }
                }
                var1.method_164(field_6166);
            }
        }
        if (var1.method_130() !== null) {
            if (field_6114.field_2676.method_3603() > var11) {
                const var50: HookRequest = new HookRequest(var1.method_130(), arg0.method_198(), arg0);
                field_6140.method_2344(var50);
            }
        }
        if (var1.method_133() !== null) {
            if (field_6114.field_2998.method_3604() > var11) {
                const var51: HookRequest = new HookRequest(var1.method_133(), arg0.method_198(), arg0);
                field_6140.method_2344(var51);
            }
        }
        if (var1.method_135() !== null) {
            if (field_6168 > var11) {
                const var52: HookRequest = new HookRequest(var1.method_135(), arg0.method_198(), arg0);
                field_6140.method_2344(var52);
            }
        }
        if (var1.method_137() !== null) {
            if (field_6169 > var11) {
                const var53: HookRequest = new HookRequest(var1.method_137(), arg0.method_198(), arg0);
                field_6140.method_2344(var53);
            }
        }
        if (var1.method_139() !== null) {
            if (field_6170 > var11) {
                const var54: HookRequest = new HookRequest(var1.method_139(), arg0.method_198(), arg0);
                field_6140.method_2344(var54);
            }
        }
        if (var1.method_143() !== null) {
            if (field_6114.field_3743.method_3605() > var11) {
                const var55: HookRequest = new HookRequest(var1.method_143(), arg0.method_198(), arg0);
                field_6140.method_2344(var55);
            }
        }
        if (var1.method_141() !== null) {
            if (field_6167 > var11) {
                const var56: HookRequest = new HookRequest(var1.method_141(), arg0.method_198(), arg0);
                field_6140.method_2344(var56);
            }
        }
    }
    if (var1.method_149() !== null) {
        if (field_6171 > var11) {
            const var57: HookRequest = new HookRequest(var1.method_149(), arg0.method_198(), arg0);
            field_6140.method_2344(var57);
        }
    }
    var1.method_158(field_6152);
    if (var1.method_131() !== null) {
        for (let var58 = 0; var58 < field_6123; var58++) {
            const var59: HookRequest = new HookRequest(
                var1.method_131(),
                arg0.method_198(),
                arg0,
                undefined,
                undefined,
                undefined,
                undefined,
                field_6122[var58].keyCode,
                field_6122[var58].keyChar
            );
            field_6140.method_2344(var59);
        }
    }
};

// 783 obf: bootstrap.bml.aI
const method_4910 = (
    arg0: { getInterfaceID: () => unknown } | undefined,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown
): void => {
    const var1 = (
        field_6117.method_2439 as ((arg0: unknown) => { method_68: (arg0: unknown) => void } | null) & typeof field_6117.method_2439
    )(arg0!.getInterfaceID());
    (
        method_4886 as ((
            arg0: unknown,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5_2: typeof arg5,
            arg6_2: typeof arg6
        ) => void) &
            typeof method_4886
    )((var1 as typeof var1 & { getTopLevelComponents: () => unknown }).getTopLevelComponents(), arg1, arg2, arg3, arg4, arg5, arg6);
};
// 783 obf: bootstrap.bml._oat
InterfaceManager.method_3597 = method_4910;

// 783 obf: bootstrap.bml.aG
const method_4911 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => {
    const var1 = field_6132[arg0];
    if (var1 === undefined || !(var1 as { method_3065: () => unknown }).method_3065()) {
        return;
    }
    method_4910(var1, arg1, arg2, arg3, arg4, arg5, arg6);
};
// 783 obf: bootstrap.bml._oau
InterfaceManager.method_296 = method_4911;

// 783 obf: bootstrap.bml.aE
method_4886 = (
    arg0: {
        method_219: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_253: () => number;
        method_191: (
            arg0: {
                method_2116: () => { field_1622: unknown };
                method_3565: () => unknown;
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_159: {
                    field_215: { method_1120: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_711: () => unknown;
                    method_806: () => unknown;
                    method_1557: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1581: number;
                    field_1582: number;
                    method_807: () => unknown;
                    method_1147: () => unknown;
                    method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1148: () => unknown;
                };
                field_2052: unknown;
                field_1693: typeof GameStateManager;
                clientParameters: { field_2271: { value: unknown }; field_2270: { value: unknown } };
                field_3050: typeof RS2ClientConsole;
                field_2678: typeof ClientDebugOverlay;
                getMainState: () => number;
                method_2660: () => boolean;
                field_3703: typeof EntityOverlay;
                field_2701: typeof NPCList;
                field_2703: {
                    mainDraw: () => unknown;
                    method_3566: () => number;
                    isOpen: () => boolean;
                    method_388: () => unknown;
                    method_3567: (arg0: unknown) => unknown;
                    method_3602: (arg0: unknown) => unknown;
                };
                field_3742: { method_2520: (arg0: unknown) => unknown };
                field_2840: { method_2438: (arg0: unknown) => unknown; method_2750: (arg0: unknown) => unknown };
                field_2649: { method_2620: () => unknown };
                field_2702: typeof PlayerList;
                sceneManager: { method_1745: () => unknown };
                field_2676: typeof ChatHistory;
                field_2998: typeof RelationshipManager;
                field_3743: typeof class_101;
            },
            arg1: number,
            arg2: number
        ) => unknown;
        method_274: (
            arg0: {
                method_3499: () => unknown;
                method_2435: () => InterfaceList;
                method_2522: () => typeof ComponentPool;
                method_2246: () => number;
                method_3568: () => unknown[];
                method_327: () => number;
                method_2244: () => unknown[];
                method_2245: () => number;
                method_2243: () => void;
                method_3434: () => number;
                method_3454: () => boolean;
                method_3435: () => unknown;
                method_3456: (arg0: number) => undefined;
                method_2524: () => unknown;
                method_2525: (arg0: { getStaticID: unknown; method_196: unknown }) => void;
                method_3313: () => void;
                method_3564: () => boolean;
                method_3562: () => boolean;
                method_3569: (arg0: boolean) => void;
                method_1747: () => unknown;
                method_3500: (arg0: unknown) => void;
                method_3501: () => { x: unknown; y: unknown; w: unknown; field_428: unknown };
                method_3498: () => boolean;
                method_3430: (arg0: boolean) => void;
                method_3570: (arg0: unknown) => void;
                method_2601: () => boolean;
                method_2602: () => number;
                method_3571: () => number;
                method_3572: () => string | null;
                method_3573: (arg0: string | null) => void;
                method_3574: () => null;
                method_3575: (arg0: unknown) => void;
                method_3576: () => number;
                method_2600: () => unknown;
                method_2598: () => unknown;
                method_2599: () => number;
                method_3577: () => number;
                method_2669: (arg0: unknown) => void;
                method_1904: () => void;
                method_2802: (arg0: unknown) => void;
                method_2803: (arg0: unknown) => void;
                method_1905: (arg0: unknown) => void;
                method_3578: (arg0: unknown) => void;
                method_1906: (arg0: unknown) => void;
                method_2706: () => void;
                method_3579: () => void;
                method_2939: () => void;
                method_2940: () => void;
                method_3552: () => void;
                method_3580: (arg0: number) => void;
                method_3581: (arg0: number) => void;
                method_3582: (arg0: number) => void;
                method_3583: () => number;
                method_3584: () => number;
                method_3585: (arg0: number) => void;
                method_3586: () => number;
                method_3587: (arg0: { method_3384: unknown; method_3386: unknown }) => void;
                method_3588: () => undefined;
                method_3589: () => undefined;
                method_3590: (arg0: boolean) => void;
                method_3591: () => boolean;
                method_1: (arg0: {
                    method_2116: unknown;
                    method_3565: unknown;
                    js5ResourceProvider: unknown;
                    field_159: unknown;
                    field_2052: unknown;
                    field_1693: unknown;
                    clientParameters: unknown;
                    field_3050: unknown;
                    field_2678: unknown;
                    getMainState: unknown;
                    method_2660: unknown;
                    field_3703: unknown;
                    field_2701: unknown;
                    field_2703: unknown;
                    field_3742: unknown;
                    field_2840: unknown;
                    field_2649: unknown;
                    field_2702: unknown;
                    sceneManager: unknown;
                    field_2676: unknown;
                    field_2998: unknown;
                    field_3743: unknown;
                }) => void;
                method_2501: (arg0: number, arg1: number) => void;
                method_698: (arg0: number) => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3453: (arg0: number) => void;
                method_3592: () => void;
                method_2436: (arg0: unknown) => void;
                method_3593: () => void;
                method_3452: (arg0: number) => undefined;
                method_3455: (arg0: { method_197: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3457: (arg0: { getInterfaceID: unknown; method_197: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3458: (arg0: { method_197: unknown; method_3068: unknown }, arg1: number) => void;
                method_3594: () => undefined;
                method_2527: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3436: unknown }
                ) => undefined;
                method_3459: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_233: (arg0: { method_196: unknown; getStaticID: unknown; method_233: unknown } | undefined) => class_156;
                method_3595: (
                    arg0: { method_258: unknown; method_243: unknown; method_196: unknown; getStaticID: unknown; method_233: unknown },
                    arg1: unknown
                ) => number;
                method_3596: (arg0: {
                    method_255: unknown;
                    method_196: unknown;
                    getStaticID: unknown;
                    method_233: unknown;
                }) => string | null;
                method_3432: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_280: unknown;
                        getCurrentHeight: unknown;
                        method_282: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_289: unknown;
                        method_196: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3431: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_207: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_209: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_215: unknown;
                        method_217: unknown;
                        getAspectRatioheight: unknown;
                        method_258: unknown;
                        method_198: unknown;
                        method_203: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_205: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3436: unknown }
                ) => void;
                method_3460: (arg0: number) => void;
                method_2748: (
                    arg0: {
                        method_258: unknown;
                        method_198: unknown;
                        method_196: unknown;
                        getStaticID: unknown;
                        method_270: unknown;
                        method_223: unknown;
                        method_225: unknown;
                        method_233: unknown;
                        method_255: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2747: () => undefined;
                method_3502: (
                    arg0: { method_3436: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3597: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_296: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_295: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3598: () => unknown;
                method_3599: () => number;
                method_3600: () => number;
                method_3545: (arg0: number, arg1: number, arg2: unknown) => void;
                method_3546: () => { texture: unknown; width: unknown; height: unknown; field_909: unknown; field_910: unknown };
                method_2749: (
                    arg0: {
                        method_258: unknown;
                        method_198: unknown;
                        method_260: unknown;
                        method_270: unknown;
                        method_196: unknown;
                        getStaticID: unknown;
                        method_233: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3433: (
                    arg0: { method_247: unknown; method_196: unknown; getStaticID: unknown; method_233: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2526: () => undefined;
                method_3601: () => void;
            },
            arg1: {
                method_2116: () => { field_1622: unknown };
                method_3565: () => unknown;
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_159: {
                    field_215: { method_1120: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_711: () => unknown;
                    method_806: () => unknown;
                    method_1557: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1581: number;
                    field_1582: number;
                    method_807: () => unknown;
                    method_1147: () => unknown;
                    method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1148: () => unknown;
                };
                field_2052: unknown;
                field_1693: typeof GameStateManager;
                clientParameters: { field_2271: { value: unknown }; field_2270: { value: unknown } };
                field_3050: typeof RS2ClientConsole;
                field_2678: typeof ClientDebugOverlay;
                getMainState: () => number;
                method_2660: () => boolean;
                field_3703: typeof EntityOverlay;
                field_2701: typeof NPCList;
                field_2703: {
                    mainDraw: () => unknown;
                    method_3566: () => number;
                    isOpen: () => boolean;
                    method_388: () => unknown;
                    method_3567: (arg0: unknown) => unknown;
                    method_3602: (arg0: unknown) => unknown;
                };
                field_3742: { method_2520: (arg0: unknown) => unknown };
                field_2840: { method_2438: (arg0: unknown) => unknown; method_2750: (arg0: unknown) => unknown };
                field_2649: { method_2620: () => unknown };
                field_2702: typeof PlayerList;
                sceneManager: { method_1745: () => unknown };
                field_2676: typeof ChatHistory;
                field_2998: typeof RelationshipManager;
                field_3743: typeof class_101;
            },
            arg2: number,
            arg3: number
        ) => void;
    }[],
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown
) => {
    field_6114.field_159.method_806();
    field_6114.field_159.method_1557(arg3, arg4, arg5, arg6);
    if (field_6114.field_159.field_1581 <= 0 || field_6114.field_159.field_1582 <= 0) {
        field_6114.field_159.method_807();
        return;
    }
    const var1 = ComponentDrag.method_2523();
    for (let var2 = 0; var2 < arg0.length; var2++) {
        const var3 = arg0[var2];
        if (var3 === undefined || var3 === null) {
            continue;
        }
        if (var3.method_219() && !(isWideLoginFooter as ((arg0: typeof var3, arg1: unknown) => boolean) & typeof isWideLoginFooter)(var3, (field_6114.field_1693.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_2642: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => number }).getLoginInterface())) {
            continue;
        }
        let var4 = arg1 + var3.getCurrentX();
        let var5 = arg2 + var3.getCurrentY();
        if (var1 === var3) {
            const var6 = var3.method_253();
            if (var6 === DragRenderBehaviour.field_164 || var6 === DragRenderBehaviour.field_166 || (((method_4902 as ((arg0: typeof var1) => ReturnType<typeof method_4902>) & typeof method_4902)(var1) as { method_64: () => unknown; }).method_64() && var6 !== DragRenderBehaviour.field_167)) {
                if (!ComponentDrag.method_2968()) {
                    ComponentDrag.method_2969(true);
                    ComponentDrag.method_2971(arg1, arg2);
                    continue;
                }
            }
            if (ComponentDrag.method_2962() && ComponentDrag.method_2966() && var6 !== DragRenderBehaviour.field_167) {
                const var7 = method_4892();
                var4 = var7[0];
                var5 = var7[1];
            }
        }
        if ((var3.method_191 as ((arg0: typeof field_6114, arg1: number, arg2: number) => ReturnType<typeof var3.method_191>) & typeof var3.method_191)(field_6114, var4, var5)) {
            (
                var3.method_274 as ((arg0: typeof InterfaceManager, arg1: typeof field_6114, arg2: number, arg3: number) => void) &
                    typeof var3.method_274
            )(InterfaceManager, field_6114, var4, var5);
        }
    }
    field_6114.field_159.method_807();
};
// 783 obf: bootstrap.bml._oaw
(InterfaceManager.method_295 as typeof InterfaceManager.method_295 | typeof method_4886) = method_4886;
// 783 obf: bootstrap.bml.H
let field_6183: Framebuffer;

// 783 obf: bootstrap.bml._oay
InterfaceManager.method_3598 = () => {
    return field_6183;
};
// 783 obf: bootstrap.bml.F
let field_6184: number;

// 783 obf: bootstrap.bml._oba
InterfaceManager.method_3599 = (): number => {
    return field_6184;
};
// 783 obf: bootstrap.bml.bA
let field_6185: number;

// 783 obf: bootstrap.bml._obd
InterfaceManager.method_3600 = (): number => {
    return field_6185;
};

// 783 obf: bootstrap.bml.am
const method_4912 = (arg0: number, arg1: number, arg2: unknown): void => {
    field_6114.field_159.field_215.method_1120();
    field_6114.field_159.method_1147();
    field_6184 = arg0;
    field_6185 = arg1;
    if (field_6183 === undefined || field_6183.getWidth() < field_6184 || field_6183.getHeight() < field_6185) {
        if (field_6183 !== undefined) {
            field_6183.method_66();
        }
        field_6183 = field_6114.field_159.method_709(
            Math.max(field_6183 === undefined ? 0 : field_6183.getWidth(), field_6184),
            Math.max(field_6183 === undefined ? 0 : field_6183.getHeight(), field_6185),
            true,
            false,
            false
        );
        field_6183.method_65();
    }
    field_6114.field_159.bindOnscreenFramebuffer(field_6183);
    EffectManager.method_1056(arg2 as EffectState);
    field_6114.field_159.method_710(0, 0, field_6184, field_6185);
    field_6114.field_159.method_808(0, 0, field_6184, field_6185);
    field_6114.field_159.gl.clear(field_6114.field_159.gl.DEPTH_BUFFER_BIT | field_6114.field_159.gl.COLOR_BUFFER_BIT);
};
// 783 obf: bootstrap.bml._obf
InterfaceManager.method_3545 = method_4912;
// 783 obf: bootstrap.bml.d
const field_6186 = {
    // 783 obf: bootstrap.bml.texture
    texture: undefined,
    // 783 obf: bootstrap.bml.width
    width: undefined as number | undefined,
    // 783 obf: bootstrap.bml.height
    height: undefined as number | undefined,
    // 783 obf: bootstrap.bml._gco
    field_909: undefined as number | undefined,
    // 783 obf: bootstrap.bml._gcq
    field_910: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_909: number; field_910: number };

// 783 obf: bootstrap.bml._obh
InterfaceManager.method_3546 = () => {
    field_6114.field_159.bindOnscreenFramebuffer(null);
    field_6114.field_159.method_1148();
    (
        EffectManager.method_1056 as ((arg0: null) => void) & typeof EffectManager.method_1056 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_1056)
    )(EffectManager.method_1054());
    field_6186.texture = field_6183.method_718();
    field_6186.width = field_6184;
    field_6186.height = field_6185;
    field_6186.field_909 = field_6184 / field_6183.getWidth();
    field_6186.field_910 = field_6185 / field_6183.getHeight();
    return field_6186;
};

// 783 obf: bootstrap.bml._obl
Object.defineProperty(InterfaceManager, 'method_2749', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 783 obf: bootstrap._hhe
            method_258: () => { method_123: () => unknown };

            // 783 obf: bootstrap._gaj
            method_198: () => number;

            // 783 obf: bootstrap._hhh
            method_260: () => unknown;

            // 783 obf: bootstrap._hia
            method_270: () => number;

            // 783 obf: bootstrap._hdc
            method_196: () => number;

            // 783 obf: bootstrap._hdd
            getStaticID: () => number;

            // 783 obf: bootstrap._hfr
            method_233: () => class_156 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => {
        if (arg0 === null) {
            return;
        }
        const var1 = arg0.method_258();
        if (var1 !== undefined && var1.method_123() !== null) {
            const var2 = new HookRequest(
                var1.method_123(),
                arg0.method_198(),
                arg0,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                arg3,
                arg4
            );
            field_6114.field_2840.method_2750(var2);
        }
        if (!(method_4902(arg0) as { method_58: (arg0: number) => unknown }).method_58(arg3 - 1)) {
            return;
        }
        const var3 = field_6114.field_2649.method_2620();
        if (var3 === undefined) {
            return;
        }
        if (arg0.method_260() !== null) {
            (
                method_4889 as ((arg0: typeof var3, arg1_2: number, arg2_2: typeof arg1, arg3: typeof arg2, arg4: unknown) => void) &
                    typeof method_4889
            )(var3, arg3, arg1, arg2, arg0.method_260());
        } else if (arg3 === 1) {
            (
                method_4888 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2066: number; field_2067: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4888
            )(var3, ClientProt.field_2384, arg1, arg2, arg0.method_270());
        } else if (arg3 === 2) {
            (
                method_4888 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2066: number; field_2067: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4888
            )(var3, ClientProt.field_2385, arg1, arg2, arg0.method_270());
        } else if (arg3 === 3) {
            (
                method_4888 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2066: number; field_2067: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4888
            )(var3, ClientProt.field_2386, arg1, arg2, arg0.method_270());
        } else if (arg3 === 4) {
            (
                method_4888 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2066: number; field_2067: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4888
            )(var3, ClientProt.field_2387, arg1, arg2, arg0.method_270());
        } else if (arg3 === 5) {
            (
                method_4888 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2066: number; field_2067: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4888
            )(var3, ClientProt.field_2388, arg1, arg2, arg0.method_270());
        } else if (arg3 === 6) {
            (
                method_4888 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2066: number; field_2067: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4888
            )(var3, ClientProt.field_2389, arg1, arg2, arg0.method_270());
        } else if (arg3 === 7) {
            (
                method_4888 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2066: number; field_2067: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4888
            )(var3, ClientProt.field_2390, arg1, arg2, arg0.method_270());
        } else if (arg3 === 8) {
            (
                method_4888 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2066: number; field_2067: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4888
            )(var3, ClientProt.field_2391, arg1, arg2, arg0.method_270());
        } else if (arg3 === 9) {
            (
                method_4888 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2066: number; field_2067: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4888
            )(var3, ClientProt.field_2392, arg1, arg2, arg0.method_270());
        } else if (arg3 === 10) {
            (
                method_4888 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2066: number; field_2067: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4888
            )(var3, ClientProt.field_2393, arg1, arg2, arg0.method_270());
        }
    }
});
// 783 obf: bootstrap.bml.af
method_4887 = InterfaceManager.method_2749;

// 783 obf: bootstrap.bml.aO
method_4888 = (arg0, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
    const var1 = arg0.method_2172(arg1);
    var1.packet.method_456(arg3);
    var1.packet.method_506(arg4);
    var1.packet.method_458(arg2);
    arg0.method_2173(var1);
};

// 783 obf: bootstrap.bml.ai
method_4889 = (arg0, arg1: number, arg2: unknown, arg3: unknown, arg4): void => {
    const var1 = arg0.method_2172(ClientProt.field_2471);
    var1.packet.method_454(7 + arg4.length + 1);
    var1.packet.method_465(arg4);
    var1.packet.method_458(arg2);
    var1.packet.method_497(arg1);
    var1.packet.method_456(arg3);
    arg0.method_2173(var1);
};

// 783 obf: bootstrap.bml._obn
InterfaceManager.method_3433 = (arg0, arg1: number, arg2: number, arg3: { method_3436: () => unknown } | null) => {
    if (ComponentDrag.method_2523() !== null || field_6114.field_2703.isOpen()) {
        return;
    }
    if (arg0 === null) {
        return;
    }
    const var1 = method_4902(arg0);
    if ((var1 as { method_61: () => number }).method_61() === 0 && !(var1 as { method_64: () => unknown }).method_64() && arg0.method_247() === null) {
        return;
    }
    ComponentDrag.method_2540(arg0, arg3);
    let var2 = method_4893();
    if (var2 === null) {
        var2 = arg0.method_247();
    }
    ComponentDrag.method_2951(var2);
    ComponentDrag.method_2956(arg1, arg2);
    ComponentDrag.method_2960(0);
    ComponentDrag.method_2963(false);
};
// 783 obf: bootstrap.bml.ad
method_4890 = InterfaceManager.method_3433;

// 783 obf: bootstrap.bml.an
method_4891 = () => {
    let var1: HookRequest;

    const var2 = ComponentDrag.method_2523();
    ComponentDrag.method_2961();
    if (!ComponentDrag.method_2964() || !ComponentDrag.method_2966()) {
        if (ComponentDrag.method_2959() > 1) {
            ComponentDrag.method_2540(null, null);
            ComponentDrag.method_2951(null);
        }
        return;
    }
    const var3 = method_4892();
    let var4: number;
    let var5: number;
    if (ComponentDrag.method_2972()) {
        var4 = var3[0];
        var5 = var3[1];
    } else {
        const var6 = (ComponentDrag.getBounds() as { method_1242: () => unknown }).method_1242();
        var4 = var3[0] - (var6 as number[])[0] + (ComponentDrag.method_2082() as { method_272: () => number }).method_272();
        var5 = var3[1] - (var6 as number[])[1] + (ComponentDrag.method_2082() as { method_273: () => number }).method_273();
    }
    if (!Mouse.method_331()) {
        if (ComponentDrag.method_2962()) {
            method_4882();
            const var7: HookProperties = (var2 as { method_258: () => HookProperties }).method_258();
            let var8 = null;
            if (var7 !== undefined) {
                var8 = var7.method_92();
            }
            if (var8 !== null) {
                if (ComponentDrag.method_2952() !== null) {
                    var1 = new HookRequest(
                        var8,
                        (var2 as { method_198: () => number }).method_198(),
                        var2,
                        ComponentDrag.method_2952(),
                        var4,
                        var5,
                        true
                    );
                } else {
                    var1 = new HookRequest(var8, (var2 as { method_198: () => number }).method_198(), var2, undefined, var4, var5, true);
                }
                field_6114.field_2840.method_2750(var1);
            }
            if (ComponentDrag.method_2952() !== null && method_4893() !== null) {
                method_4894();
            }
        } else {
            const var9 = ComponentDrag.method_2955();
            const var10: number[] = ComponentDrag.method_2957();
            field_6114.field_2703.method_3602([(var9[0] as number) + var10[0], (var9[1] as number) + var10[1]]);
        }
        ComponentDrag.method_2540(null, null);
        ComponentDrag.method_2951(null);
    } else {
        if (ComponentDrag.method_2959() > (var2 as { method_251: () => number }).method_251()) {
            const var11: number[] = ComponentDrag.method_2957();
            const var12 = var3[0] - var11[0];
            const var13 = var3[1] - var11[1];
            const var14 = (var2 as { method_249: () => unknown }).method_249();
            if (var12 > (var14 as number) || var12 < -(var14 as number) || var13 > (var14 as number) || var13 < -(var14 as number)) {
                ComponentDrag.method_2963(true);
            }
        }
        const var15: HookProperties = (var2 as { method_258: () => HookProperties }).method_258();
        let var16 = null;
        if (var15 !== undefined) {
            var16 = var15.method_90();
        }
        if (var16 !== null && ComponentDrag.method_2962()) {
            var1 = new HookRequest(var16, (var2 as { method_198: () => number }).method_198(), var2, undefined, var4, var5, true);
            field_6114.field_2840.method_2750(var1);
        }
    }
};

// 783 obf: bootstrap.bml.ar
method_4892 = () => {
    const var1 = ComponentDrag.method_2523();
    const var2 = Mouse.method_332();
    const var3 = ComponentDrag.method_2955();
    const var4 = [var2.x - (var3[0] as number), var2.y - (var3[1] as number)];
    const var5 = ComponentDrag.getBounds();
    const var6 = (var5 as { method_1242: () => unknown }).method_1242();
    const var7 = (var5 as { method_1243: () => unknown }).method_1243();
    if (var4[0] < (var6 as number[])[0]) {
        var4[0] = (var6 as number[])[0];
    }
    if (var4[0] + (var1 as { getCurrentWidth: () => number }).getCurrentWidth() > ((var7 as unknown[])[0] as number)) {
        var4[0] = (var7 as number[])[0] - (var1 as { getCurrentWidth: () => number }).getCurrentWidth();
    }
    if (var4[1] < (var6 as number[])[1]) {
        var4[1] = (var6 as number[])[1];
    }
    if (var4[1] + (var1 as { getCurrentHeight: () => number }).getCurrentHeight() > ((var7 as unknown[])[1] as number)) {
        var4[1] = (var7 as number[])[1] - (var1 as { getCurrentHeight: () => number }).getCurrentHeight();
    }
    return var4;
};

// 783 obf: bootstrap.bml.bm
method_4893 = () => {
    let var1 = ComponentDrag.method_2523();
    const var2 = (method_4902 as ((arg0: typeof var1) => ReturnType<typeof method_4902>) & typeof method_4902)(var1);
    if ((var2 as { method_64: () => unknown }).method_64()) {
        return ComponentDrag.method_2973();
    }
    const var3 = (var2 as { method_61: () => unknown }).method_61();
    if (var3 === 0) {
        return null;
    }
    for (let var4 = 0; var4 < (var3 as number); var4++) {
        var1 = (
            method_4900 as ((arg0: typeof var1, arg1: null) => ReturnType<typeof method_4900>) & typeof method_4900 as ((
                arg0: typeof var1,
                arg1: unknown
            ) => unknown) &
                (((arg0: typeof var1, arg1: null) => ReturnType<typeof method_4900>) & typeof method_4900)
        )(var1, ComponentDrag.method_2538());
        if (var1 === null || var1 === undefined) {
            return ComponentDrag.method_2973();
        }
    }
    return var1;
};

// 783 obf: bootstrap.bml._obo
Object.defineProperty(InterfaceManager, 'method_2526', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        if (field_6134 === null) {
            return;
        }
        const var1 = field_6114.field_2649.method_2620();
        const var2 = var1.method_2172(ClientProt.field_2426);
        (var2 as { packet: { method_456: (arg0: unknown) => void } }).packet.method_456(field_6134.getStaticID());
        (var2 as { packet: { method_522: (arg0: unknown) => void } }).packet.method_522(field_6134.method_196());
        var1.method_2173(var2 as { packet: unknown });
    }
});

// 783 obf: bootstrap.bml._obq
InterfaceManager.method_3601 = (): void => {
    const var1 = ComponentDrag.method_2523();
    const var2 = ComponentDrag.method_2952();
    if (var1 === null || var2 === null) {
        throw new Error('1556 ');
    }
    const var3 = field_6114.field_2649.method_2620();
    const var4 = var3.method_2172(ClientProt.field_2382);
    (var4 as { packet: { method_523: (arg0: unknown) => void } }).packet.method_523((var2 as { method_196: () => unknown }).method_196());
    (var4 as { packet: { method_524: (arg0: unknown) => void } }).packet.method_524((var1 as { method_196: () => unknown }).method_196());
    (var4 as { packet: { method_456: (arg0: unknown) => void } }).packet.method_456((var1 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { method_506: (arg0: unknown) => void } }).packet.method_506((var2 as { method_270: () => unknown }).method_270());
    (var4 as { packet: { method_506: (arg0: unknown) => void } }).packet.method_506((var1 as { method_270: () => unknown }).method_270());
    (var4 as { packet: { method_505: (arg0: unknown) => void } }).packet.method_505((var2 as { getStaticID: () => unknown }).getStaticID());
    var3.method_2173(var4 as { packet: unknown });
};
// 783 obf: bootstrap.bml.aa
method_4894 = InterfaceManager.method_3601;
