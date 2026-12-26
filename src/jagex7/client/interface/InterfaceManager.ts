import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { class_11 } from '../../unidentified/class_11';
import type { class_120 } from '../../unidentified/class_120';
import type { ChatHistory } from '../chat/ChatHistory';
import type { RS2ClientConsole } from '../debug/RS2ClientConsole';
import type { EntityOverlay } from '../draw/EntityOverlay';
import type { GameStateManager } from '../GameStateManager';
import type { RelationshipManager } from '../logic/social/RelationshipManager';
import type { MiniMenu } from '../minimenu/MiniMenu';
import type { NPCList } from '../scene/NPCList';
import type { PlayerList } from '../scene/PlayerList';
import type { ClientDebugOverlay } from './components/ClientDebugOverlay';
import type { Packet } from '../../bytepacking/Packet';
import type { CoordGrid } from '../../game/shared/movement/CoordGrid';
import type { EffectState } from '../../graphics/runetek7/effects/EffectState';
import type { MiniMap } from '../../game/runetek5/scene/minimap/MiniMap';
import type { Framebuffer } from '../../hal/render/rendertargets/Framebuffer';
import type { HookProperties } from '../../game/runetek5/config/iftype/componentproperties/HookProperties';
import type { class_88 } from '../../unidentified/class_88';
import { GameCursor } from '../../../host/GameCursor';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { StringTools } from '../../core/stringtools/StringTools';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { CustomCursorsOption } from '../../game/runetek5/clientoptions/options/CustomCursorsOption';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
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
import { class_89 } from '../../unidentified/class_89';
import { class_131 } from '../../unidentified/class_131';
import { ClientState } from '../ClientState';
import { ComponentDrag } from './ComponentDrag';
import { ComponentPool } from './ComponentPool';
import { fitLoginBackground, isWideLoginFooter } from './LoginBackground';
import { ClientComponentColourChooserHue } from './components/ClientComponentColourChooserHue';
import { ClientComponentColourChooserSaturationValue } from './components/ClientComponentColourChooserSaturationValue';
import { ClientComponentCompass } from './components/ClientComponentCompass';
import { ClientComponentMinimap } from './components/ClientComponentMinimap';
import { ClientComponentMouseOverText } from './components/ClientComponentMouseOverText';
import { ClientComponentScene } from './components/ClientComponentScene';
import { ClientComponentWorldMapOverview } from './components/ClientComponentWorldMapOverview';
import { ClientLayer } from './components/ClientLayer';
import { ClientLine } from './components/ClientLine';
import { ClientModel } from './components/ClientModel';
import { ClientRectangle } from './components/ClientRectangle';
import { ClientSprite } from './components/ClientSprite';
import { ClientText } from './components/ClientText';

// 822 obf: bootstrap.blk.aA
let method_4860: (arg0: number) => void;
// 822 obf: bootstrap.blk.aZ
let method_4861: () => void;
// 822 obf: bootstrap.blk.a1
let method_4862: (arg0: number, arg1: unknown) => unknown;
// 822 obf: bootstrap.blk.S
let method_4863: (arg0: unknown, arg1: unknown) => unknown;
// 822 obf: bootstrap.blk.av
let method_4864: () => void;
// 822 obf: bootstrap.blk.aR
let method_4865: () => void;
// 822 obf: bootstrap.blk.aO
let method_4866: (arg0: boolean) => void;
// 822 obf: bootstrap.blk.aP
let method_4867: () => void;
// 822 obf: bootstrap.blk.au
let method_4868: (arg0: number) => undefined;
// 822 obf: bootstrap.blk.ao
let method_4869: (
    arg0:
        | {
              // 822 obf: bootstrap._hjg
              getInterfaceID: () => number;

              // 822 obf: bootstrap._hjo
              method_2788: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
) => void;
// 822 obf: bootstrap.blk.aS
let method_4870: (arg0: number) => void;
// 822 obf: bootstrap.blk.ar
let method_4871: (arg0: boolean) => void;
// 822 obf: bootstrap.blk.x
let method_4872: (
    arg0: {
        // 822 obf: bootstrap._lds
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 822 obf: bootstrap.blk.bf
let method_4873: (
    arg0: {
        method_24: () => number;
        getCurrentWidth: () => number;
        method_3047: () => number;
        getCurrentHeight: () => number;
        method_3049: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_3056: () => unknown;
        method_1738: () => number;
    }[],
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 822 obf: bootstrap.blk.N
let method_4874: (
    arg0: {
        getCurrentWidth: () => unknown;
        getCurrentHeight: () => unknown;
        method_2795: () => number;
        setCurrentWidth: (arg0: unknown) => void;
        getDataWidth: () => unknown;
        method_2797: () => number;
        setCurrentHeight: (arg0: unknown) => void;
        getDataHeight: () => unknown;
        method_2803: () => number;
        method_2805: () => number;
        getAspectRatioheight: () => number;
        method_2844: () => { method_2758: () => unknown };
        method_2412: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 822 obf: bootstrap.blk.b
let method_4875: (
    arg0: {
        method_2791: () => number;
        setCurrentX: (arg0: number) => void;
        getDataX: () => number;
        getCurrentWidth: () => number;
        method_2793: () => number;
        setCurrentY: (arg0: number) => void;
        getDataY: () => number;
        getCurrentHeight: () => number;
    },
    arg1: number,
    arg2: number
) => void;
// 822 obf: bootstrap.blk.i
let method_4876: () => void;
// 822 obf: bootstrap.blk.bb
let method_4877: (arg0: number, arg1: number) => boolean;
// 822 obf: bootstrap.blk.an
let method_4878: (
    arg0: {
        method_24: () => number;
        method_3056: () => unknown;
        method_1738: () => number;
        method_2844: () => { method_2751: () => unknown; method_2753: () => unknown };
        method_2412: () => unknown;
        getStaticID: () => number;
        getParentLayerID: () => unknown;
    }[],
    arg1: number
) => void;
// 822 obf: bootstrap.blk.T
let method_4879: () => undefined;
// 822 obf: bootstrap.blk.t
let method_4880: () => void;
// 822 obf: bootstrap.blk.aL
let method_4881: (arg0: {
    method_2820: () => {
        getOpKey: () => unknown[][];
        getOpKeyRepeatCycle: () => unknown;
        getOpKeyDelay: () => unknown;
        getOpKeyChar: () => number[];
        getOpKeyModifiers: () => unknown[][];
        getOpKeyRate: () => number[];
        setOpKeyRepeatCycle: (arg0: Int32Array) => void;
    };
    method_1738: () => number;
    getStaticID: () => number;
    method_2822: () => string;
    method_2844: () => { method_2700: () => unknown };
    method_2412: () => number;
    method_2857: () => number;
    method_2810: () => number;
    method_2812: () => number;
    method_2819: () => class_131 | undefined;
    method_2841: () => string;
    method_2846: () => unknown;
    method_2847: () => unknown;
}) => void;
// 822 obf: bootstrap.blk.n
let method_4882: (
    arg0: {
        method_2844: () => {
            method_2733: () => unknown;
            method_2678: () => boolean;
            method_2765: () => boolean;
            method_2766: (arg0: boolean) => void;
            method_2682: () => unknown;
            method_2684: () => unknown;
            method_2686: () => unknown;
            method_2688: () => unknown;
            method_2763: () => boolean;
            method_2764: (arg0: boolean) => void;
            method_2690: () => unknown;
            method_2692: () => unknown;
            method_2694: () => unknown;
            method_2727: () => unknown;
            method_2767: () => number;
            method_2679: () => boolean;
            method_2716: () => unknown;
            method_2775: () => number;
            method_2718: () => unknown[];
            method_2776: (arg0: number) => void;
            method_2720: () => unknown;
            method_2777: () => number;
            method_2722: () => unknown[];
            method_2778: (arg0: number) => void;
            method_2724: () => unknown;
            method_2779: () => number;
            method_2725: () => unknown[];
            method_2780: (arg0: number) => void;
            method_2704: () => unknown;
            method_2769: () => number;
            method_2706: () => unknown[];
            method_2770: (arg0: number) => void;
            method_2708: () => unknown;
            method_2771: () => number;
            method_2710: () => unknown;
            method_2772: (arg0: number) => void;
            method_2712: () => unknown;
            method_2773: () => number;
            method_2714: () => unknown;
            method_2774: (arg0: number) => void;
            method_2736: () => unknown;
            method_2739: () => unknown;
            method_2741: () => unknown;
            method_2743: () => unknown;
            method_2745: () => unknown;
            method_2749: () => unknown;
            method_2747: () => unknown;
            method_2759: () => unknown;
            method_2761: () => unknown;
            method_2755: () => unknown;
            method_2768: (arg0: number) => void;
            method_2737: () => unknown;
        };
        method_2412: () => number;
    },
    arg1: number,
    arg2: number,
    arg3: boolean,
    arg4: boolean,
    arg5: boolean,
    arg6: {
        // 822 obf: bootstrap.position
        position: { x: number; y: number };
    }
) => void;
// 822 obf: bootstrap.blk.O
let method_4883: (
    arg0: {
        method_1966: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_2839: () => number;
        method_1218: (
            arg0: {
                method_2034: () => { field_1045: unknown };
                method_3311: () => unknown;
                field_1488: { method_1505: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_236: {
                    field_844: { method_601: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_381: () => unknown;
                    method_176: () => unknown;
                    method_1260: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1282: number;
                    field_1283: number;
                    method_177: () => unknown;
                    method_786: () => unknown;
                    method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_787: () => unknown;
                };
                field_3103: typeof class_120;
                field_1612: typeof GameStateManager;
                clientParameters: { field_2564: { value: unknown } };
                field_3352: { method_196: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_41: { method_196: () => unknown; mainDraw: () => unknown };
                getMainState: () => number;
                field_3406: { method_196: (arg0: unknown) => unknown };
                field_1591: { method_474: () => unknown; method_475: () => unknown };
                field_1654: {
                    method_3312: () => number;
                    method_1813: (arg0: unknown) => unknown;
                    method_3313: (arg0: unknown) => unknown;
                };
                field_3362: {
                    mainDraw: () => unknown;
                    method_3314: () => number;
                    isOpen: () => boolean;
                    method_33: () => unknown;
                    method_3315: (arg0: unknown) => unknown;
                    method_3368: (arg0: unknown) => unknown;
                };
                field_3486: { method_3369: (arg0: unknown) => unknown };
                field_2356: { method_2343: () => unknown };
                field_1592: { method_474: () => unknown; method_475: () => unknown };
                field_1820: { method_2254: () => unknown };
                field_1819: { method_3241: () => unknown };
                field_3407: { method_3370: () => unknown };
            },
            arg1: number,
            arg2: number
        ) => unknown;
        method_20: (
            arg0: {
                method_3084: () => unknown;
                method_1806: () => InterfaceList;
                method_3316: () => typeof ComponentPool;
                method_2164: () => number;
                method_2927: () => unknown[];
                method_809: () => number;
                method_2162: () => unknown[];
                method_2163: () => number;
                method_2161: () => void;
                method_3317: () => number;
                method_3318: () => boolean;
                method_3319: () => unknown;
                method_3320: (arg0: number) => undefined;
                method_3307: () => unknown;
                method_3321: (arg0: { getStaticID: unknown; method_1738: unknown }) => void;
                method_3090: (arg0: { pack: unknown } | undefined) => void;
                method_2499: () => void;
                method_3066: () => boolean;
                method_3300: () => boolean;
                method_3322: (arg0: boolean) => void;
                method_3284: () => unknown;
                method_3085: (arg0: unknown) => void;
                method_3086: () => { x: unknown; y: unknown; w: unknown; field_538: unknown };
                method_3083: () => boolean;
                method_3323: (arg0: boolean) => void;
                method_3324: (arg0: unknown) => void;
                method_2996: () => boolean;
                method_2997: () => number;
                method_3325: () => number;
                method_3326: () => string | null;
                method_3327: (arg0: string | null) => void;
                method_3328: () => null;
                method_3329: (arg0: unknown) => void;
                method_3330: () => number;
                method_2994: () => unknown;
                method_2993: () => unknown;
                method_2995: () => number;
                method_3331: (arg0: number) => void;
                method_3332: (arg0: number) => void;
                method_3333: (arg0: number) => void;
                method_3334: () => number;
                method_3335: () => number;
                method_3336: (arg0: number) => void;
                method_3337: () => number;
                method_3338: (arg0: { method_2377: unknown; method_2379: unknown }) => void;
                method_3339: () => undefined;
                method_3340: () => undefined;
                method_3341: (arg0: boolean) => void;
                method_3342: () => boolean;
                method_1: (arg0: {
                    method_2034: unknown;
                    method_3311: unknown;
                    field_1488: unknown;
                    js5ResourceProvider: unknown;
                    field_236: unknown;
                    field_3103: unknown;
                    field_1612: unknown;
                    clientParameters: unknown;
                    field_3352: unknown;
                    field_41: unknown;
                    getMainState: unknown;
                    field_3406: unknown;
                    field_1591: unknown;
                    field_1654: unknown;
                    field_3362: unknown;
                    field_3486: unknown;
                    field_2356: unknown;
                    field_1592: unknown;
                    field_1820: unknown;
                    field_1819: unknown;
                    field_3407: unknown;
                }) => void;
                method_2255: (arg0: number, arg1: number) => void;
                method_196: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3343: (arg0: number) => void;
                method_3344: () => void;
                method_1807: (arg0: unknown) => void;
                method_3345: () => void;
                method_3346: (arg0: number) => undefined;
                method_3347: (arg0: { method_2788: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3348: (arg0: { getInterfaceID: unknown; method_2788: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3349: (arg0: { method_2788: unknown; method_3036: unknown }, arg1: number) => void;
                method_3350: () => undefined;
                method_3351: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3148: unknown }
                ) => undefined;
                method_3352: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2819: (arg0: { method_1738: unknown; getStaticID: unknown; method_2819: unknown } | undefined) => class_131;
                method_3353: (
                    arg0: { method_2844: unknown; method_2829: unknown; method_1738: unknown; getStaticID: unknown; method_2819: unknown },
                    arg1: unknown
                ) => number;
                method_3354: (arg0: {
                    method_2841: unknown;
                    method_1738: unknown;
                    getStaticID: unknown;
                    method_2819: unknown;
                }) => string | null;
                method_3355: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_3047: unknown;
                        getCurrentHeight: unknown;
                        method_3049: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_3056: unknown;
                        method_1738: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3356: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2795: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2797: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2803: unknown;
                        method_2805: unknown;
                        getAspectRatioheight: unknown;
                        method_2844: unknown;
                        method_2412: unknown;
                        method_2791: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2793: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3148: unknown }
                ) => void;
                method_3357: (arg0: number) => void;
                method_3358: (
                    arg0: {
                        method_2844: unknown;
                        method_2412: unknown;
                        method_1738: unknown;
                        getStaticID: unknown;
                        method_2857: unknown;
                        method_2810: unknown;
                        method_2812: unknown;
                        method_2819: unknown;
                        method_2841: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_3359: () => undefined;
                method_3087: (
                    arg0: { method_3148: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3360: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_3063: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3062: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3361: () => unknown;
                method_3362: () => number;
                method_3363: () => number;
                method_2920: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2921: () => { texture: unknown; width: unknown; height: unknown; field_536: unknown; field_537: unknown };
                method_3364: (
                    arg0: {
                        method_2844: unknown;
                        method_2412: unknown;
                        method_2846: unknown;
                        method_2847: unknown;
                        method_2857: unknown;
                        method_1738: unknown;
                        getStaticID: unknown;
                        method_2819: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3365: (
                    arg0: { method_2833: unknown; method_1738: unknown; getStaticID: unknown; method_2819: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_3366: () => undefined;
                method_3367: () => void;
            },
            arg1: {
                method_2034: () => { field_1045: unknown };
                method_3311: () => unknown;
                field_1488: { method_1505: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_236: {
                    field_844: { method_601: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_381: () => unknown;
                    method_176: () => unknown;
                    method_1260: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1282: number;
                    field_1283: number;
                    method_177: () => unknown;
                    method_786: () => unknown;
                    method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_787: () => unknown;
                };
                field_3103: typeof class_120;
                field_1612: typeof GameStateManager;
                clientParameters: { field_2564: { value: unknown } };
                field_3352: { method_196: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_41: { method_196: () => unknown; mainDraw: () => unknown };
                getMainState: () => number;
                field_3406: { method_196: (arg0: unknown) => unknown };
                field_1591: { method_474: () => unknown; method_475: () => unknown };
                field_1654: {
                    method_3312: () => number;
                    method_1813: (arg0: unknown) => unknown;
                    method_3313: (arg0: unknown) => unknown;
                };
                field_3362: {
                    mainDraw: () => unknown;
                    method_3314: () => number;
                    isOpen: () => boolean;
                    method_33: () => unknown;
                    method_3315: (arg0: unknown) => unknown;
                    method_3368: (arg0: unknown) => unknown;
                };
                field_3486: { method_3369: (arg0: unknown) => unknown };
                field_2356: { method_2343: () => unknown };
                field_1592: { method_474: () => unknown; method_475: () => unknown };
                field_1820: { method_2254: () => unknown };
                field_1819: { method_3241: () => unknown };
                field_3407: { method_3370: () => unknown };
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
// 822 obf: bootstrap.blk.H
let method_4884: (
    arg0: {
        // 822 obf: bootstrap._hnk
        method_2844: () => { method_2729: () => unknown };

        // 822 obf: bootstrap._ggo
        method_2412: () => number;

        // 822 obf: bootstrap._hno
        method_2846: () => unknown;

        // 822 obf: bootstrap._hnp
        method_2847: () => unknown;

        // 822 obf: bootstrap._hoh
        method_2857: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => number;

        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hly
        method_2819: () => class_131 | undefined;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: number,
    arg4: string
) => undefined;
// 822 obf: bootstrap.blk.aN
let method_4885: (
    arg0: {
        method_2087: (arg0: unknown) => {
            packet: { method_118: (arg0: unknown) => void; method_880: (arg0: unknown) => void; method_862: (arg0: unknown) => void };
        };
        method_2088: (arg0: {
            packet: { method_118: (arg0: number) => void; method_880: (arg0: number) => void; method_862: (arg0: number) => void };
        }) => void;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
) => void;
// 822 obf: bootstrap.blk.aK
let method_4886: (
    arg0: {
        method_2087: (arg0: unknown) => {
            packet: {
                method_119: (arg0: number) => void;
                method_853: (arg0: number) => void;
                method_862: (arg0: unknown) => void;
                method_855: (arg0: unknown) => void;
                method_880: (arg0: unknown) => void;
                method_825: (arg0: { length: unknown }) => void;
            };
        };
        method_2088: (arg0: {
            packet: {
                method_119: (arg0: number) => void;
                method_853: (arg0: number) => void;
                method_862: (arg0: number) => void;
                method_855: (arg0: number) => void;
                method_880: (arg0: number) => void;
                method_825: (arg0: { length: unknown }) => void;
            };
        }) => void;
    },
    arg1: number,
    arg2: unknown,
    arg3: unknown,
    arg4: {
        // 822 obf: bootstrap.length
        length: number;
    },
    arg5: unknown
) => void;
// 822 obf: bootstrap.blk.aV
let method_4887: () => void;
// 822 obf: bootstrap.blk.E
let method_4888: (
    arg0: {
        // 822 obf: bootstrap._hmv
        method_2833: () => unknown;

        // 822 obf: bootstrap._hjj
        method_1738: () => number;

        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hly
        method_2819: () => class_131 | undefined;
    },
    arg1: number,
    arg2: number,
    arg3: { method_3148: () => unknown } | null
) => undefined;
// 822 obf: bootstrap.blk.aB
let method_4889: () => void;
// 822 obf: bootstrap.blk.aF
let method_4890: () => number[];
// 822 obf: bootstrap.blk.a7
let method_4891: () => unknown;
// 822 obf: bootstrap.blk.z
let method_4892: () => void;

// Candidate method: _onv = resetInterfaceAnimations
// Candidate method: _opf = resumePauseButton

// 822 obf: bootstrap.blk.az
let field_6190: {
    // 822 obf: bootstrap._ckr
    method_2034: () => { field_1045: { getValue: () => unknown } };

    // 822 obf: bootstrap._cku
    method_3311: () => unknown;
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;
    // 822 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 822 obf: bootstrap._bi
    field_236: {
        field_844: { method_601: () => void };
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_178: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_381: () => void;
        method_176: () => void;
        method_1260: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        field_1282: number;
        field_1283: number;
        method_177: () => void;
        method_786: () => void;
        method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_787: () => void;
    };
    // 822 obf: bootstrap._cmy
    field_3103: typeof class_120;
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2564: { value: { id: number } } };
    // 822 obf: bootstrap._coi
    field_3352: typeof RS2ClientConsole;
    // 822 obf: bootstrap._com
    field_41: typeof ClientDebugOverlay;

    // 822 obf: bootstrap._ckb
    getMainState: () => number;
    // 822 obf: bootstrap._clb
    field_3406: typeof EntityOverlay;
    // 822 obf: bootstrap._oe
    field_1591: typeof NPCList;
    // 822 obf: bootstrap._og
    field_1654: {
        method_3312: () => number;
        method_1813: (arg0: unknown) => void;
        method_3313: (
            arg0: { method_3070: () => unknown; method_3071: () => { getStaticID: unknown; method_2788: unknown } } | HookRequest
        ) => void;
    };
    // 822 obf: bootstrap._cng
    field_3362: typeof MiniMenu;
    // 822 obf: bootstrap._clk
    field_3486: { method_3369: (arg0: unknown) => void };
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2343: () =>
            | { method_2087: (arg0: unknown) => unknown; method_2088: (arg0: unknown) => void }
            | { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void };
    };
    // 822 obf: bootstrap._cnc
    field_1592: typeof PlayerList;
    // 822 obf: bootstrap._cly
    field_1820: typeof ChatHistory;
    // 822 obf: bootstrap._cmp
    field_1819: typeof RelationshipManager;
    // 822 obf: bootstrap._cmr
    field_3407: typeof class_11;
};
// 822 obf: bootstrap.blk.U
let field_6191: {
    // 822 obf: bootstrap._brp
    method_601: () => void;
};
// 822 obf: bootstrap.blk.e
let field_6192: typeof class_120;
// 822 obf: bootstrap.blk.m
let field_6193: unknown;

// 822 obf: bootstrap.blk.aY
let field_6194: InterfaceList;

// 822 obf: bootstrap.blk.ag
const field_6195 = ComponentPool;

// 822 obf: bootstrap.blk.a3
let field_6196 = 0;

// 822 obf: bootstrap.blk.al
const field_6197 = new Array<unknown>(10);

// 822 obf: bootstrap.blk.aQ
let field_6198 = 0;

// 822 obf: bootstrap.blk.at
const field_6199 = new Array<{ keyChar: number; keyCode: unknown }>(10);

// 822 obf: bootstrap.blk.G
let field_6200 = 0;

// 822 obf: bootstrap.blk.aT
const field_6201 = 1;
// 822 obf: bootstrap.blk.aX
const field_6202 = 2;
// 822 obf: bootstrap.blk.Z
const field_6203 = 4;
// 822 obf: bootstrap.blk.a
const field_6204 = 8;
// 822 obf: bootstrap.blk.h
let field_6205 = -1;
let field_6206 = -1;
// 822 obf: bootstrap.blk.s
let field_6207 = -1;

// 822 obf: bootstrap.blk.C
let field_6208: {
    // 822 obf: bootstrap._lds
    getTopLevelComponents: () => unknown;

    // 822 obf: bootstrap._hjg
    getInterfaceID: () => unknown;
} | null = null;

// 822 obf: bootstrap.blk.am
const field_6209: Record<number, undefined> = {};

// 822 obf: bootstrap.blk.v
const field_6210: Record<number, class_131[] | undefined> = {};
// 822 obf: bootstrap.blk.aI
let field_6211: {
    // 822 obf: bootstrap._hjl
    getStaticID: () => number;

    // 822 obf: bootstrap._hjj
    method_1738: () => number;
} | null = null;

// 822 obf: bootstrap.blk.aD
let field_6212: CoordGrid | undefined;

// 822 obf: bootstrap.blk.k
let field_6213 = false;

// 822 obf: bootstrap.blk.aa
let field_6214 = true;

// 822 obf: bootstrap.blk.a5
let field_6215: unknown;

// 822 obf: bootstrap.blk.aH
const field_6216 = {
    // 822 obf: bootstrap.blk.x
    x: 0,
    // 822 obf: bootstrap.blk.y
    y: 0,
    // 822 obf: bootstrap.blk.w
    w: 0,
    // 822 obf: bootstrap.blk._bwt
    field_538: 0
};

// 822 obf: bootstrap.blk.aq
let field_6217 = true;

// 822 obf: bootstrap.blk.aE
const field_6218 = new ArrayQueue(false);

// 822 obf: bootstrap.blk.aj
const field_6219 = new ArrayQueue<HookRequest>(false);
// 822 obf: bootstrap.blk.ax
const field_6220 = new ArrayQueue<HookRequest>(false);
// 822 obf: bootstrap.blk.y
let field_6221 = false;

// 822 obf: bootstrap.blk.a0
let field_6222 = 0;

// 822 obf: bootstrap.blk.V
let field_6223 = -1;

// 822 obf: bootstrap.blk.j
let field_6224: string | null = null;

// 822 obf: bootstrap.blk.r
let field_6225: {} | null = null;

// 822 obf: bootstrap.blk.u
let field_6226 = -1;

// 822 obf: bootstrap.blk.ad
let field_6227: unknown;

// 822 obf: bootstrap.blk.a8
let field_6228: unknown;

// 822 obf: bootstrap.blk.J
let field_6229: number;

// 822 obf: bootstrap.blk.aM
let field_6230 = -1;
let field_6231 = -1;

// 822 obf: bootstrap.blk.aW
let field_6232 = -1;

// 822 obf: bootstrap.blk.a4
let field_6233 = -1;

// 822 obf: bootstrap.blk.B
let field_6234 = -1;

// 822 obf: bootstrap.blk.X
let field_6235 = -1;

// 822 mapped synthetic binding
const cursorRenderer = new GameCursor();

// 822 obf: bootstrap.blk.ai
const method_4893 = (arg0: number): void => {
    const enabled = field_6190.method_2034().field_1045.getValue() === CustomCursorsOption.field_527;
    (
        cursorRenderer.update as ((arg0: HTMLCanvasElement, arg1: number, arg2: (id: unknown) => unknown, arg3: unknown) => void) &
            typeof cursorRenderer.update
    )(
        field_6190.method_3311() as HTMLCanvasElement,
        enabled ? arg0 : -1,
        (id: unknown) => field_6190.field_1488.method_1505(Js5ConfigGroup_.field_637.field_614, id),
        (spriteId: number) => {
            const file = field_6190.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, spriteId, 0, Js5FetchPriority.COPY, Priority.HIGH);
            return file == null ? file : RAWDecoder.loadSprite(file);
        }
    );
    field_6235 = arg0;
};
// 822 obf: bootstrap.blk.aG
let field_6236: MiniMap | undefined = undefined;

// 822 obf: bootstrap.blk.o
let field_6237 = false;

// 822 obf: bootstrap.blk.aA
method_4860 = (arg0: number): void => {
    field_6207 = arg0;
    field_6208 = null;
};

// 822 obf: bootstrap.blk.aZ
method_4861 = (): void => {
    if (field_6207 !== -1) {
        field_6194.method_1830(field_6207, field_6195);
        field_6207 = -1;
        field_6208 = null;
    }
    for (const var1 in field_6209) {
        const var2 = field_6209[var1];
        if (var2 !== undefined) {
            method_4869(var2, true, false);
        }
    }
    field_6211 = null;
};

// 822 obf: bootstrap.blk.aw
const method_4895 = (arg0: unknown): void => {
    field_6190.field_3486.method_3369(arg0);
};

// 822 obf: bootstrap.blk.aU
let field_6239: typeof field_6194.method_3216 | undefined = undefined;
// 822 obf: bootstrap.blk.a2
let field_6240: typeof field_6194.method_3217 | undefined = undefined;

// 822 obf: bootstrap.blk.a1
method_4862 = (arg0: number, arg1: unknown) => {
    let var1 = undefined;
    const selector = arg0;
    if (selector === ComponentType.field_3122) {
        var1 = ClientLayer;
    } else if (selector === ComponentType.field_3123) {
        var1 = ClientRectangle;
    } else if (selector === ComponentType.field_3124) {
        var1 = ClientText;
    } else if (selector === ComponentType.field_3125) {
        var1 = ClientSprite;
    } else if (selector === ComponentType.field_2921) {
        var1 = ClientModel;
    } else if (selector === ComponentType.field_464) {
        var1 = ClientLine;
    }
    const selector2 = arg1;
    if (selector2 === ComponentClientCode.field_3106) {
        if (arg0 !== ComponentType.field_3122) {
            throw new Error('1399 ' + arg0);
        }
        var1 = ClientComponentMinimap;
    } else if (selector2 === ComponentClientCode.field_3107) {
        if (arg0 !== ComponentType.field_3125) {
            throw new Error('1400 ' + arg0);
        }
        var1 = ClientComponentCompass;
    } else if (selector2 === ComponentClientCode.field_3109) {
        if (arg0 !== ComponentType.field_3122) {
            throw new Error('1401 ' + arg0);
        }
        var1 = ClientComponentWorldMapOverview;
    } else if (selector2 === ComponentClientCode.field_3114) {
        if (arg0 !== ComponentType.field_3122) {
            throw new Error('1402 ' + arg0);
        }
        var1 = ClientComponentColourChooserHue;
    } else if (selector2 === ComponentClientCode.field_3115) {
        if (arg0 !== ComponentType.field_3122) {
            throw new Error('1403 ' + arg0);
        }
        var1 = ClientComponentColourChooserSaturationValue;
    }
    return var1 ?? field_6239!(arg0, arg1);
};

// 822 obf: bootstrap.blk.S
method_4863 = (arg0: unknown, arg1: unknown) => {
    let var1 = undefined;
    const selector3 = arg1;
    if (selector3 === ComponentClientCode.field_3110 || selector3 === ComponentClientCode.field_3105) {
        var1 = ClientComponentScene;
    } else if (selector3 === ComponentClientCode.field_3111) {
        var1 = class_89;
    } else if (selector3 === ComponentClientCode.field_3112) {
        var1 = ClientComponentMouseOverText;
    }
    return var1 ?? (field_6240 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => unknown) & typeof field_6240)(arg0, arg1);
};

// 822 obf: bootstrap.blk.av
method_4864 = (): void => {
    if (field_6239 === undefined) {
        field_6239 = field_6194.method_3216;
        field_6194.method_3216 = method_4862 as (arg0: number, arg1: unknown) => undefined;
    }
    if (field_6240 === undefined) {
        field_6240 = field_6194.method_3217;
        field_6194.method_3217 = method_4863 as (arg0: unknown, arg1: unknown) => undefined;
    }
};

// 822 obf: bootstrap.blk.aR
method_4865 = (): void => {
    field_6196 = Mouse.method_993() / -120;
    field_6198 = 0;
    while (Keyboard.method_806() !== null) {
        field_6197[field_6198++] = Keyboard.method_806();
        Keyboard.method_807();
    }
    field_6200 = 0;
    while (Keyboard.peekKeyPress() !== null) {
        field_6199[field_6200++] = Keyboard.peekKeyPress()!;
        Keyboard.method_808();
    }
};

// 822 obf: bootstrap.blk.aO
method_4866 = (arg0: boolean) => {
    if (field_6207 === -1 || field_6195.method_3308() !== 0) {
        if (field_6195.method_3308() !== 0) {
            field_6195.service();
        }
        return;
    }
    field_6208 = field_6194.method_1814(field_6207, false, method_4895) as {
        // 822 obf: bootstrap._lds
        getTopLevelComponents: () => unknown;

        // 822 obf: bootstrap._hjg
        getInterfaceID: () => unknown;
    } | null;
    if (field_6208 !== null) {
        method_4871(arg0);
        field_6190.field_1654.method_1813(field_6207);
    }
};

// 822 obf: bootstrap.blk.aP
method_4867 = () => {
    for (const var1 in field_6209) {
        const var2 = field_6209[var1];
        if (var2 !== undefined && !(var2 as { method_2250: () => unknown }).method_2250()) {
            const var3 = (
                field_6194.method_1814 as ((arg0: unknown, arg1: boolean) => { method_150: (arg0: unknown) => void } | null) &
                    typeof field_6194.method_1814
            )((var2 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
            if (var3 === null) {
                return;
            } else {
                const var4 = (
                    field_6194.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6194.getStaticComponent>) &
                        typeof field_6194.getStaticComponent
                )((var2 as { method_2788: () => unknown }).method_2788());
                if (var4 === null) {
                    return;
                }
                (var2 as { method_3035: (arg0: boolean) => void }).method_3035(true);
                const var5 = (var2 as { method_3038: () => unknown }).method_3038();
                method_4868((var2 as { getInterfaceID: () => number }).getInterfaceID());
                field_6211 = null;
                (method_4872 as ((arg0: typeof var3, arg1: unknown, arg2: unknown, arg3: typeof var5) => void) & typeof method_4872)(
                    var3,
                    (var4 as typeof var4 & { getCurrentWidth: () => number }).getCurrentWidth(),
                    (var4 as typeof var4 & { getCurrentHeight: () => number }).getCurrentHeight(),
                    var5
                );
                if (!var5) {
                    field_6190.field_1654.method_1813((var2 as { getInterfaceID: () => unknown }).getInterfaceID());
                }
                if (!var5 && field_6208 !== null) {
                    method_4877(field_6207, 1);
                }
            }
        }
    }
};

// 822 obf: bootstrap.blk.bc
// 822 obf: bootstrap.blk
export class InterfaceManager {
    private constructor() {}

    // 822 obf: bootstrap.blk._olb
    static method_3084(): unknown {
        return field_6193;
    }

    // 822 obf: bootstrap.blk._old
    static method_1806(): InterfaceList {
        return field_6194;
    }

    // 822 obf: bootstrap.blk._ole
    static method_3316(): typeof ComponentPool {
        return field_6195;
    }

    // 822 obf: bootstrap.blk._olf
    static method_2164(): number {
        return field_6196;
    }

    // 822 obf: bootstrap.blk._olg
    static method_2927(): unknown[] {
        return field_6197;
    }

    // 822 obf: bootstrap.blk._evy
    static method_809(): number {
        return field_6198;
    }

    // 822 obf: bootstrap.blk._olh
    static method_2162(): { keyChar: number; keyCode: unknown }[] {
        return field_6199;
    }

    // 822 obf: bootstrap.blk._olj
    static method_2163(): number {
        return field_6200;
    }

    // 822 obf: bootstrap.blk._oll
    static method_2161(): void {
        field_6198 = 0;
        field_6200 = 0;
    }

    // 822 obf: bootstrap.blk._olm
    static method_3317(): number {
        return field_6207;
    }

    // 822 obf: bootstrap.blk._oln
    static method_3318(): boolean {
        return field_6208 !== null;
    }

    // 822 obf: bootstrap.blk._olo
    static method_3319(): unknown {
        return field_6209;
    }

    // 822 obf: bootstrap.blk._olp
    static method_3320(arg0: number): undefined {
        return field_6209[arg0];
    }

    // 822 obf: bootstrap.blk._olq
    static method_3307(): { getStaticID: () => number; method_1738: () => number } | null {
        return field_6211;
    }

    // 822 obf: bootstrap.blk._ols
    static method_3321(arg0: {
        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => number;
    }): void {
        field_6211 = arg0;
    }

    // 822 obf: bootstrap.blk._olt
    static method_3090(arg0: CoordGrid | undefined): void {
        field_6212 = arg0;
    }

    // 822 obf: bootstrap.blk._olu
    static method_2499(): void {
        field_6213 = true;
    }

    // 822 obf: bootstrap.blk._olv
    static method_3066(): boolean {
        const var1 = field_6213;
        field_6213 = false;
        return var1;
    }

    // 822 obf: bootstrap.blk._olw
    static method_3300(): boolean {
        return field_6214;
    }

    // 822 obf: bootstrap.blk._oly
    static method_3322(arg0: boolean): void {
        field_6214 = arg0;
    }

    // 822 obf: bootstrap.blk._olz
    static method_3284(): unknown {
        return field_6215;
    }

    // 822 obf: bootstrap.blk._omb
    static method_3085(arg0: unknown): void {
        field_6215 = arg0;
    }

    // 822 obf: bootstrap.blk._omc
    static method_3086(): { x: number; y: number; w: number; field_538: number } {
        return field_6216;
    }

    // 822 obf: bootstrap.blk._omd
    static method_3083(): boolean {
        return field_6217;
    }

    // 822 obf: bootstrap.blk._ome
    static method_3323(arg0: boolean): void {
        field_6217 = arg0;
    }

    // 822 obf: bootstrap.blk._omg
    static method_3324(arg0: unknown): void {
        field_6218.method_1400(arg0);
    }

    // 822 obf: bootstrap.blk._omi
    static method_2996(): boolean {
        return field_6221;
    }

    // 822 obf: bootstrap.blk._omj
    static method_2997(): number {
        return field_6222;
    }

    // 822 obf: bootstrap.blk._omk
    static method_3325(): number {
        return field_6223;
    }

    // 822 obf: bootstrap.blk._oml
    static method_3326(): string | null {
        return field_6224;
    }

    // 822 obf: bootstrap.blk._omm
    static method_3327(arg0: string | null): void {
        field_6224 = arg0;
    }

    // 822 obf: bootstrap.blk._omo
    static method_3328(): {} | null {
        return field_6225;
    }

    // 822 obf: bootstrap.blk._omp
    static method_3329(arg0: unknown): void {
        field_6225 = arg0!;
    }

    // 822 obf: bootstrap.blk._omr
    static method_3330(): number {
        return field_6226;
    }

    // 822 obf: bootstrap.blk._omt
    static method_2994(): unknown {
        return field_6227;
    }

    // 822 obf: bootstrap.blk._omu
    static method_2993(): unknown {
        return field_6228;
    }

    // 822 obf: bootstrap.blk._omv
    static method_2995(): number {
        return field_6229;
    }

    // 822 obf: bootstrap.blk._omw
    static method_3331(arg0: number): void {
        field_6230 = arg0;
    }

    // 822 obf: bootstrap.blk._omy
    static method_3332(arg0: number): void {
        field_6231 = arg0;
    }

    // 822 obf: bootstrap.blk._omz
    static method_3333(arg0: number): void {
        field_6232 = arg0;
    }

    // 822 obf: bootstrap.blk._onb
    static method_3334(): number {
        return field_6233;
    }

    // 822 obf: bootstrap.blk._ond
    static method_3335(): number {
        return field_6234;
    }

    // 822 obf: bootstrap.blk._onf
    static method_3336(arg0: number): void {
        field_6234 = arg0;
    }

    // 822 obf: bootstrap.blk._onh
    static method_3337(): number {
        return field_6235;
    }

    // 822 obf: bootstrap.blk._oni
    static method_3338(arg0: MiniMap): void {
        field_6236 = arg0;
    }

    // 822 obf: bootstrap.blk._onk
    static method_3339(): unknown {
        return field_6236?.method_2377();
    }

    // 822 obf: bootstrap.blk._onl
    static method_3340(): unknown {
        return field_6236?.method_2379();
    }

    // 822 obf: bootstrap.blk._onm
    static method_3341(arg0: boolean): void {
        field_6237 = arg0;
    }

    // 822 obf: bootstrap.blk._ono
    static method_3342(): boolean {
        return field_6237;
    }

    // 822 obf: bootstrap.blk._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._ckr
        method_2034: () => { field_1045: { getValue: () => unknown } };

        // 822 obf: bootstrap._cku
        method_3311: () => unknown;
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 822 obf: bootstrap._bi
        field_236: {
            field_844: { method_601: () => void };
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_178: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_381: () => void;
            method_176: () => void;
            method_1260: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            field_1282: number;
            field_1283: number;
            method_177: () => void;
            method_786: () => void;
            method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (
                arg0: {
                    getWidth: () => number;
                    getHeight: () => number;
                    method_156: () => void;
                    method_155: () => void;
                    method_379: () => unknown;
                } | null
            ) => void;
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_787: () => void;
        };
        // 822 obf: bootstrap._cmy
        field_3103: typeof class_120;
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_2564: { value: { id: number } } };
        // 822 obf: bootstrap._coi
        field_3352: typeof RS2ClientConsole;
        // 822 obf: bootstrap._com
        field_41: typeof ClientDebugOverlay;

        // 822 obf: bootstrap._ckb
        getMainState: () => number;
        // 822 obf: bootstrap._clb
        field_3406: typeof EntityOverlay;
        // 822 obf: bootstrap._oe
        field_1591: typeof NPCList;
        // 822 obf: bootstrap._og
        field_1654: {
            method_3312: () => number;
            method_1813: (arg0: unknown) => void;
            method_3313: (
                arg0: { method_3070: () => unknown; method_3071: () => { getStaticID: unknown; method_2788: unknown } } | HookRequest
            ) => void;
        };
        // 822 obf: bootstrap._cng
        field_3362: typeof MiniMenu;
        // 822 obf: bootstrap._clk
        field_3486: { method_3369: (arg0: unknown) => void };
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2343: () =>
                | { method_2087: (arg0: unknown) => unknown; method_2088: (arg0: unknown) => void }
                | { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void };
        };
        // 822 obf: bootstrap._cnc
        field_1592: typeof PlayerList;
        // 822 obf: bootstrap._cly
        field_1820: typeof ChatHistory;
        // 822 obf: bootstrap._cmp
        field_1819: typeof RelationshipManager;
        // 822 obf: bootstrap._cmr
        field_3407: typeof class_11;
    }): void {
        cursorRenderer.destroy();
        field_6235 = -1;
        field_6190 = arg0;
        field_6191 = field_6190.field_236.field_844;
        field_6192 = field_6190.field_3103;
        field_6194 = new InterfaceList({
            js5ResourceProvider: field_6190.js5ResourceProvider,
            field_1488: field_6190.field_1488
        });
        method_4864();
        field_6195.method_1(method_4862, method_4863);
    }

    // 822 obf: bootstrap.blk._car
    static method_2255(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            method_4861();
            const var1 = (
                field_6190.field_1612.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_2329: () => number } | { getLoginInterface: () => unknown }
                ) & { getLoginInterface: () => unknown }
            ).getLoginInterface();
            (method_4860 as ((arg0: typeof var1) => void) & typeof method_4860)(var1);
        } else if (arg1 === ClientState.field_3248) {
            method_4861();
            const var2 = (
                field_6190.field_1612.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_2329: () => number } | { getLoginInterface: () => unknown }
                ) & { method_2329: () => unknown }
            ).method_2329();
            (method_4860 as ((arg0: typeof var2) => void) & typeof method_4860)(var2);
        } else if (arg1 === ClientState.field_3250) {
            if (arg0 !== ClientState.field_3251) {
                method_4861();
            }
        } else if (arg1 === ClientState.field_959) {
            MessageBox.method_788(MessageBox.field_845, LocalisedText.field_959[field_6190.clientParameters.field_2564.value.id]);
        } else if (arg1 === ClientState.field_3251) {
            MessageBox.method_788(
                MessageBox.field_845,
                LocalisedText.field_2460[field_6190.clientParameters.field_2564.value.id] +
                    StringTools.field_1393 +
                    LocalisedText.field_2461[field_6190.clientParameters.field_2564.value.id]
            );
        } else if (arg1 === ClientState.field_3253) {
            MessageBox.method_788(MessageBox.field_845, LocalisedText.field_2498[field_6190.clientParameters.field_2564.value.id]);
        }

        if (arg0 === ClientState.field_959 || arg0 === ClientState.field_3251 || arg0 === ClientState.field_3253) {
            MessageBox.method_789(MessageBox.field_845);
        }
        field_6236 = undefined;
        method_4879();
    }

    // 822 obf: bootstrap.blk._rt
    static method_196(): void {
        if (field_6208 === null) {
            method_4866(true);
        }
        if (field_6208 === null) {
            return;
        }
        if (field_6190.field_236.getCanvasWidth() !== field_6205 || field_6190.field_236.getCanvasHeight() !== field_6206) {
            method_4871(true);
        }
        if (!field_6221) {
            field_6233 = -1;
        }
        method_4865();
        field_6190.field_3352.method_196();
        field_6190.field_41.method_196();
        if (field_6190.getMainState() === ClientState.field_959) {
            return;
        }
        method_4867();
        method_4880();
        if (field_6212 !== undefined) {
            method_4887();
        }
        method_4876();
        if (ComponentDrag.method_3218() !== null) {
            method_4889();
        }
        {
            field_6190.field_3406.method_196(field_6190.field_1591);
        }
        if (field_6190.field_1654.method_3312() === 0) {
            field_6195.service();
        }
    }

    // 822 obf: bootstrap.blk._jf
    static mainDraw(arg0: unknown): void {
        field_6193 = arg0;
        (
            EffectManager.method_542 as ((arg0: null) => void) & typeof EffectManager.method_542 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_542)
        )(EffectManager.method_541());
        const var1 = field_6190.field_236.getCanvasWidth();
        const var2 = field_6190.field_236.getCanvasHeight();
        if (field_6208 !== null) {
            field_6190.field_236.method_178(0, 0, var1, var2);
            field_6190.field_236.method_381();
            (
                method_4883 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_4883
            )(field_6208.getTopLevelComponents(), 0, 0, 0, 0, var1, var2);
        }
        if (ComponentDrag.method_3271()) {
            field_6190.field_236.method_178(0, 0, var1, var2);
            const var3 = ComponentDrag.method_3273();
            (
                method_4883 as ((
                    arg0: null[],
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_4883 as ((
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
                        typeof method_4883)
            )([ComponentDrag.method_3218()], var3[0], var3[1], 0, 0, var1, var2);
            ComponentDrag.method_3272(false);
        }
        field_6190.field_41.mainDraw();
        field_6190.field_3362.mainDraw();
        field_6190.field_236.field_844.method_601();
        let var4 = field_6190.field_3362.method_3314();
        if (var4 === -1) {
            var4 = field_6233;
        }
        if (var4 === -1) {
            var4 = field_6232;
        }
        method_4893(var4);
        field_6190.field_3352.mainDraw();
    }

    // 822 obf: bootstrap.blk._onp
    static method_3343: (arg0: number) => void = method_4860;

    // 822 obf: bootstrap.blk._onq
    // 822 obf: bootstrap.blk.ay
    static method_3344(): void {
        method_4868(field_6207);
        field_6208 = null;
    }

    // 822 obf: bootstrap.blk._ons
    static method_1807: (arg0: unknown) => void = method_4895;

    // 822 obf: bootstrap.blk._onu
    static method_3345: () => void = method_4864;

    // 822 obf: bootstrap.blk._onv
    static method_3346(arg0: number): undefined {
        const var1 = field_6194.method_1814(arg0, false);
        if (var1 === null) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_3145: () => unknown }).method_3145();
        for (let var3 = 0; var3 < (var2 as { length: number }).length; var3++) {
            const var4 = (var2 as unknown[])[var3];
            if ((var4 as { method_24: () => number }).method_24() === ComponentType.field_2921) {
                (var4 as { method_2917: (arg0: unknown) => void }).method_2917(field_6190.field_1612.method_1681());
            }
        }
    }

    // 822 obf: bootstrap.blk._onx
    // 822 obf: bootstrap.blk.ap
    static method_3347(
        arg0: {
            // 822 obf: bootstrap._hjo
            method_2788: () => number;

            // 822 obf: bootstrap._hjg
            getInterfaceID: () => number;
        },
        arg1: boolean
    ): void {
        const var1 = field_6209[arg0.method_2788()];
        if (var1 !== undefined) {
            if (arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID() || (var1 as { method_2250: () => boolean }).method_2250()) {
                method_4869(var1, arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID(), arg1);
            } else {
                return;
            }
        }
        (field_6209[arg0.method_2788()] as
            | {
                  // 822 obf: bootstrap._hjo
                  method_2788: () => unknown;

                  // 822 obf: bootstrap._hjg
                  getInterfaceID: () => unknown;
              }
            | undefined) = arg0;
        const var2 = field_6194.method_1814(arg0.getInterfaceID(), false);
        if (var2 === null) {
            return;
        }
        const var3 = field_6194.getStaticComponent(arg0.method_2788());
        if (var3 === null) {
            return;
        }
        (method_4872 as ((arg0: typeof var2, arg1: unknown, arg2: unknown, arg3: boolean) => void) & typeof method_4872)(
            var2,
            (var3 as typeof var3 & { getCurrentWidth: () => number }).getCurrentWidth(),
            (var3 as typeof var3 & { getCurrentHeight: () => number }).getCurrentHeight(),
            arg1
        );
    }

    // 822 obf: bootstrap.blk._ony
    static method_3348: (
        arg0: { getInterfaceID: () => number; method_2788: () => number } | undefined,
        arg1: boolean,
        arg2: boolean
    ) => void;

    // 822 obf: bootstrap.blk._ooa
    static method_3349: (arg0: class_88, arg1: number) => void;

    // 822 obf: bootstrap.blk._ooc
    static method_3350: () => void;

    // 822 obf: bootstrap.blk._ood
    static method_3351: (
        arg0:
            | {
                  // 822 obf: bootstrap._hjn
                  getLayerID: () => unknown;

                  // 822 obf: bootstrap._hjg
                  getInterfaceID: () => unknown;
              }
            | undefined,
        arg1: {
            // 822 obf: bootstrap._ldq
            getStaticComponent: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._ldw
            method_3148: () => unknown;
        }
    ) => unknown;

    // 822 obf: bootstrap.blk._ooe
    static method_3352: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 822 obf: bootstrap.blk._hly
    static method_2819: (
        arg0:
            | {
                  // 822 obf: bootstrap._hjj
                  method_1738: () => number;

                  // 822 obf: bootstrap._hjl
                  getStaticID: () => number;

                  // 822 obf: bootstrap._hly
                  method_2819: () => class_131 | undefined;
              }
            | undefined
    ) => unknown;

    // 822 obf: bootstrap.blk._oof
    static method_3353: (
        arg0: {
            // 822 obf: bootstrap._hnk
            method_2844: () => { method_2729: () => unknown };

            // 822 obf: bootstrap._hmp
            method_2829: (arg0: unknown) => number;

            // 822 obf: bootstrap._hjj
            method_1738: () => number;

            // 822 obf: bootstrap._hjl
            getStaticID: () => number;

            // 822 obf: bootstrap._hly
            method_2819: () => unknown;
        },
        arg1: unknown
    ) => number;

    // 822 obf: bootstrap.blk._oog
    static method_3354: (arg0: {
        // 822 obf: bootstrap._hng
        method_2841: () => string;

        // 822 obf: bootstrap._hjj
        method_1738: () => number;

        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hly
        method_2819: () => class_131 | undefined;
    }) => string | null;

    // 822 obf: bootstrap.blk._ooh
    static method_3355: (
        arg0: {
            // 822 obf: bootstrap._hkz
            getCurrentWidth: () => number;

            // 822 obf: bootstrap._khz
            method_3047: () => number;

            // 822 obf: bootstrap._hlc
            getCurrentHeight: () => number;

            // 822 obf: bootstrap._kid
            method_3049: () => number;

            // 822 obf: bootstrap._kij
            getStaticChildrenWithOptionalRenderOrder: () => unknown;

            // 822 obf: bootstrap._kio
            method_3056: () => unknown;

            // 822 obf: bootstrap._hjj
            method_1738: () => number;
        },
        arg1: boolean
    ) => void;

    // 822 obf: bootstrap.blk._ooj
    static method_3356: (
        arg0: {
            // 822 obf: bootstrap._hjn
            getLayerID: () => unknown;

            // 822 obf: bootstrap._hjg
            getInterfaceID: () => unknown;

            // 822 obf: bootstrap._hkz
            getCurrentWidth: () => unknown;

            // 822 obf: bootstrap._hlc
            getCurrentHeight: () => unknown;

            // 822 obf: bootstrap._hjy
            method_2795: () => number;

            // 822 obf: bootstrap._hla
            setCurrentWidth: (arg0: unknown) => void;

            // 822 obf: bootstrap._hki
            getDataWidth: () => unknown;

            // 822 obf: bootstrap._hkb
            method_2797: () => number;

            // 822 obf: bootstrap._hld
            setCurrentHeight: (arg0: unknown) => void;

            // 822 obf: bootstrap._hkk
            getDataHeight: () => unknown;

            // 822 obf: bootstrap._hkm
            method_2803: () => number;

            // 822 obf: bootstrap._hkp
            method_2805: () => number;

            // 822 obf: bootstrap.getAspectRatioheight
            getAspectRatioheight: () => number;

            // 822 obf: bootstrap._hnk
            method_2844: () => { method_2758: () => unknown };

            // 822 obf: bootstrap._ggo
            method_2412: () => unknown;

            // 822 obf: bootstrap._hjs
            method_2791: () => number;

            // 822 obf: bootstrap._hku
            setCurrentX: (arg0: unknown) => void;

            // 822 obf: bootstrap._hkd
            getDataX: () => unknown;

            // 822 obf: bootstrap._hjv
            method_2793: () => number;

            // 822 obf: bootstrap._hkx
            setCurrentY: (arg0: unknown) => void;

            // 822 obf: bootstrap._hkf
            getDataY: () => unknown;
        },
        arg1: {
            // 822 obf: bootstrap._ldq
            getStaticComponent: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._ldw
            method_3148: () => unknown;
        }
    ) => void;

    // 822 obf: bootstrap.blk._ook
    static method_3357: (arg0: number) => void;

    // 822 obf: bootstrap.blk._ool
    static method_3358: (
        arg0: {
            // 822 obf: bootstrap._hnk
            method_2844: () => { method_2700: () => unknown };

            // 822 obf: bootstrap._ggo
            method_2412: () => number;

            // 822 obf: bootstrap._hjj
            method_1738: () => number;

            // 822 obf: bootstrap._hjl
            getStaticID: () => number;

            // 822 obf: bootstrap._hoh
            method_2857: () => number;

            // 822 obf: bootstrap._hlj
            method_2810: () => number;

            // 822 obf: bootstrap._hln
            method_2812: () => number;

            // 822 obf: bootstrap._hly
            method_2819: () => class_131 | undefined;

            // 822 obf: bootstrap._hng
            method_2841: () => string;
        },
        arg1?: unknown
    ) => undefined;

    // 822 obf: bootstrap.blk._oon
    static method_3359: () => undefined;

    // 822 obf: bootstrap.blk._oop
    static method_3087: (
        arg0: { method_3148: () => unknown } | null,
        arg1: {
            method_1966: () => unknown;
            method_24: () => number;
            method_2789: () => unknown;
            method_2843: () => unknown;
            method_21: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            getCurrentWidth: () => number;
            getCurrentHeight: () => number;
            opKeyEnabled: () => unknown;
            method_3162: () => boolean;
            method_2817: () => number;
            method_3166: () => number;
            method_2857: () => number;
            method_3151: () => unknown;
            method_3149: () => number;
            method_2814: () => unknown;
            method_2808: () => number;
            method_22: (
                arg0: unknown,
                arg1: {
                    method_2034: unknown;
                    method_3311: unknown;
                    field_1488: unknown;
                    js5ResourceProvider: unknown;
                    field_236: unknown;
                    field_3103: unknown;
                    field_1612: unknown;
                    clientParameters: unknown;
                    field_3352: unknown;
                    field_41: unknown;
                    getMainState: unknown;
                    field_3406: unknown;
                    field_1591: unknown;
                    field_1654: unknown;
                    field_3362: unknown;
                    field_3486: unknown;
                    field_2356: unknown;
                    field_1592: unknown;
                    field_1820: unknown;
                    field_1819: unknown;
                    field_3407: unknown;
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
            method_2859: () => number;
            method_2860: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_3056: () => unknown;
            method_1738: () => number;
            method_2820: () => {
                getOpKey: unknown;
                getOpKeyRepeatCycle: unknown;
                getOpKeyDelay: unknown;
                getOpKeyChar: unknown;
                getOpKeyModifiers: unknown;
                getOpKeyRate: unknown;
                setOpKeyRepeatCycle: unknown;
            };
            getStaticID: () => unknown;
            method_2822: () => unknown;
            method_2844: () => { method_2700: unknown };
            method_2412: () => unknown;
            method_2810: () => number;
            method_2812: () => number;
            method_2819: () => unknown;
            method_2841: () => string;
            method_2833: () => unknown;
            method_2846: () => unknown;
            method_2847: () => unknown;
        }[],
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
        }
    ) => void;

    // 822 obf: bootstrap.blk._ooq
    static method_3360: (
        arg0: { getInterfaceID: () => unknown } | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown
    ) => void;

    // 822 obf: bootstrap.blk._oor
    static method_3063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => void;

    // 822 obf: bootstrap.blk._oot
    static method_3062: (
        arg0: {
            method_1966: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            method_2839: () => number;
            method_1218: (
                arg0: {
                    method_2034: unknown;
                    method_3311: unknown;
                    field_1488: unknown;
                    js5ResourceProvider: unknown;
                    field_236: unknown;
                    field_3103: unknown;
                    field_1612: unknown;
                    clientParameters: unknown;
                    field_3352: unknown;
                    field_41: unknown;
                    getMainState: unknown;
                    field_3406: unknown;
                    field_1591: unknown;
                    field_1654: unknown;
                    field_3362: unknown;
                    field_3486: unknown;
                    field_2356: unknown;
                    field_1592: unknown;
                    field_1820: unknown;
                    field_1819: unknown;
                    field_3407: unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
            method_20: (
                arg0: unknown,
                arg1: {
                    method_2034: unknown;
                    method_3311: unknown;
                    field_1488: unknown;
                    js5ResourceProvider: unknown;
                    field_236: unknown;
                    field_3103: unknown;
                    field_1612: unknown;
                    clientParameters: unknown;
                    field_3352: unknown;
                    field_41: unknown;
                    getMainState: unknown;
                    field_3406: unknown;
                    field_1591: unknown;
                    field_1654: unknown;
                    field_3362: unknown;
                    field_3486: unknown;
                    field_2356: unknown;
                    field_1592: unknown;
                    field_1820: unknown;
                    field_1819: unknown;
                    field_3407: unknown;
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

    // 822 obf: bootstrap.blk._oov
    static method_3361: () => {
        getWidth: () => number;
        getHeight: () => number;
        method_156: () => void;
        method_155: () => void;
        method_379: () => Texture2D | undefined;
    };

    // 822 obf: bootstrap.blk._oow
    static method_3362: () => number;

    // 822 obf: bootstrap.blk._oox
    static method_3363: () => number;

    // 822 obf: bootstrap.blk._ooy
    static method_2920: (arg0: number, arg1: number, arg2: unknown) => void;

    // 822 obf: bootstrap.blk._ooz
    static method_2921: () => { texture: unknown; width: unknown; height: unknown; field_536: unknown; field_537: unknown };

    // 822 obf: bootstrap.blk._opb
    static method_3364: (
        arg0: {
            // 822 obf: bootstrap._hnk
            method_2844: () => { method_2729: () => unknown };

            // 822 obf: bootstrap._ggo
            method_2412: () => number;

            // 822 obf: bootstrap._hno
            method_2846: () => unknown;

            // 822 obf: bootstrap._hnp
            method_2847: () => unknown;

            // 822 obf: bootstrap._hoh
            method_2857: () => number;

            // 822 obf: bootstrap._hjj
            method_1738: () => number;

            // 822 obf: bootstrap._hjl
            getStaticID: () => number;

            // 822 obf: bootstrap._hly
            method_2819: () => class_131 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => undefined;

    // 822 obf: bootstrap.blk._opd
    static method_3365: (
        arg0: {
            // 822 obf: bootstrap._hmv
            method_2833: () => unknown;

            // 822 obf: bootstrap._hjj
            method_1738: () => number;

            // 822 obf: bootstrap._hjl
            getStaticID: () => number;

            // 822 obf: bootstrap._hly
            method_2819: () => class_131 | undefined;
        },
        arg1: number,
        arg2: number,
        arg3: { method_3148: () => unknown } | null
    ) => undefined;

    // 822 obf: bootstrap.blk._opf
    static method_3366: () => undefined;

    // 822 obf: bootstrap.blk._oph
    static method_3367: () => void;
}

// 822 obf: bootstrap.blk.au
method_4868 = InterfaceManager.method_3346;

// 822 obf: bootstrap.blk.ao
method_4869 = (
    arg0:
        | {
              // 822 obf: bootstrap._hjg
              getInterfaceID: () => number;

              // 822 obf: bootstrap._hjo
              method_2788: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
): void => {
    const var1 = arg0!.getInterfaceID();
    const var2 = arg0!.method_2788();
    field_6209[var2] = undefined;
    if (arg1) {
        field_6194.method_1830(var1, field_6195);
    }
    method_4870(var1);
    if (!arg2 && field_6207 !== -1) {
        method_4877(field_6207, 1);
    }
    for (const var3 in field_6209) {
        const var4 = field_6209[var3];
        if (var4 !== undefined && (var4 as { method_3037: () => number }).method_3037() === 3) {
            const var5 = (var4 as { method_2788: () => unknown }).method_2788();
            if ((var5 as number) >>> 16 === var1) {
                method_4869(var4, true, arg2);
            }
        }
    }
};
// 822 obf: bootstrap.blk._ony
InterfaceManager.method_3348 = method_4869;

// 822 obf: bootstrap.blk._ooa
InterfaceManager.method_3349 = (arg0: class_88, arg1: number): void => {
    delete field_6209[arg0.method_2788()];
    (field_6209[arg1] as class_88 | undefined) = arg0;
    arg0.method_3036(arg1);
    if (field_6207 !== -1) {
        method_4877(field_6207, 1);
    }
};

// 822 obf: bootstrap.blk.ak
const method_4897 = () => {
    const var1 = field_6190.field_2356.method_2343();
    if (var1 === undefined) {
        return;
    }
    const var2 = var1.method_2087(ClientProt.field_1960);
    var1.method_2088(var2 as { packet: unknown });
    for (const var3 in field_6209) {
        const var4 = field_6209[var3];
        if (var4 !== undefined && (var4 as { method_3037: () => number }).method_3037() === 0) {
            method_4869(var4, true, true);
        }
    }
    field_6211 = null;
};
// 822 obf: bootstrap.blk._ooc
InterfaceManager.method_3350 = method_4897;

// 822 obf: bootstrap.blk.ah
const method_4898 = (
    arg0:
        | {
              // 822 obf: bootstrap._hjn
              getLayerID: () => unknown;

              // 822 obf: bootstrap._hjg
              getInterfaceID: () => unknown;
          }
        | undefined,
    arg1: {
        // 822 obf: bootstrap._ldq
        getStaticComponent: (arg0: unknown) => unknown;

        // 822 obf: bootstrap._ldw
        method_3148: () => unknown;
    }
) => {
    if (arg0!.getLayerID() !== -1) {
        return arg1.getStaticComponent(arg0!.getLayerID());
    }
    if (!arg1.method_3148()) {
        for (const var1 in field_6209) {
            const var2 = field_6209[var1];
            if (var2 !== undefined && (var2 as { getInterfaceID: () => unknown }).getInterfaceID() === arg0!.getInterfaceID()) {
                return (
                    field_6194.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6194.getStaticComponent>) &
                        typeof field_6194.getStaticComponent
                )((var2 as { method_2788: () => unknown }).method_2788());
            }
        }
    }
    return undefined;
};
// 822 obf: bootstrap.blk._ood
InterfaceManager.method_3351 = method_4898;

// 822 obf: bootstrap.blk.af
const method_4899 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    let var1: class_131 | undefined;

    for (let var2 = arg1; var2 <= arg2; var2++) {
        let var3 = arg3;
        let var4 = arg4;
        const var5 = field_6210[arg0];

        if (var5 !== undefined) {
            var1 = var5[var2];
        }
        if (var1 === undefined) {
            if (var2 === -1) {
                const var6 = field_6194.getStaticComponent(arg0);
                if (var6 === null) {
                    throw new Error('1404 ');
                }
                if (var3 === undefined) {
                    var3 = (var6 as typeof var6 & { method_2819: () => { getEventField: () => number } }).method_2819().getEventField();
                }
                if (var4 === undefined) {
                    var4 = (var6 as typeof var6 & { method_2819: () => { method_2667: () => number } }).method_2819().method_2667();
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
                var4 = var1.method_2667();
            }
        }
        if (field_6210[arg0] === undefined) {
            (field_6210[arg0] as class_131[] | Record<number, class_131> | undefined) = {};
        }
        field_6210[arg0]![var2] = new class_131({
            field_3116: var3,
            field_3117: var4
        });
    }
};
// 822 obf: bootstrap.blk._ooe
InterfaceManager.method_3352 = method_4899;

// 822 obf: bootstrap.blk.g
const method_4900 = (
    arg0:
        | {
              // 822 obf: bootstrap._hjj
              method_1738: () => number;

              // 822 obf: bootstrap._hjl
              getStaticID: () => number;

              // 822 obf: bootstrap._hly
              method_2819: () => unknown;
          }
        | undefined
) => {
    const var1 = field_6210[arg0!.method_1738()];
    if (var1 !== undefined && var1[arg0!.getStaticID()] !== undefined) {
        return var1[arg0!.getStaticID()];
    } else {
        return arg0!.method_2819();
    }
};
// 822 obf: bootstrap.blk._hly
InterfaceManager.method_2819 = method_4900;

// 822 obf: bootstrap.blk.aS
method_4870 = (arg0: number): void => {
    for (const var1 in field_6210) {
        if (((+var1 >> 16) & 65535) === arg0) {
            field_6210[var1] = undefined;
        }
    }
};

// 822 obf: bootstrap.blk._oof
InterfaceManager.method_3353 = (
    arg0: {
        // 822 obf: bootstrap._hnk
        method_2844: () => { method_2729: () => unknown };

        // 822 obf: bootstrap._hmp
        method_2829: (arg0: unknown) => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => number;

        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hly
        method_2819: () => unknown;
    },
    arg1: unknown
) => {
    const var1 = arg0.method_2844();
    if (!(method_4900(arg0) as { method_2670: (arg0: unknown) => unknown }).method_2670(arg1) && var1 !== undefined && var1.method_2729() === null) {
        return -1;
    } else {
        return arg0.method_2829(arg1);
    }
};

// 822 obf: bootstrap.blk._oog
InterfaceManager.method_3354 = (arg0: {
    // 822 obf: bootstrap._hng
    method_2841: () => string;

    // 822 obf: bootstrap._hjj
    method_1738: () => number;

    // 822 obf: bootstrap._hjl
    getStaticID: () => number;

    // 822 obf: bootstrap._hly
    method_2819: () => class_131 | undefined;
}) => {
    const var1 = method_4900(arg0);
    if ((var1 as { method_2672: () => number }).method_2672() === 0) {
        return null;
    }
    const var2 = arg0.method_2841();
    if (var2 === null || var2.trim().length === 0) {
        return null;
    }
    return var2;
};
// 822 obf: bootstrap.blk.ac
const method_4901 = InterfaceManager.method_3354;

// 822 obf: bootstrap.blk.ar
method_4871 = (arg0: boolean): void => {
    field_6205 = field_6190.field_236.getCanvasWidth() as number;
    field_6206 = field_6190.field_236.getCanvasHeight() as number;
    method_4872(field_6208, field_6205, field_6206, arg0);
    if (field_6208!.getInterfaceID() === (field_6190.field_1612.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_2329: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => unknown }).getLoginInterface()) {
        (fitLoginBackground as ((arg0: typeof field_6208, arg1: number, arg2: number) => void) & typeof fitLoginBackground)(
            field_6208,
            field_6205,
            field_6206
        );
    }
};

// 822 obf: bootstrap.blk.x
method_4872 = (
    arg0: {
        // 822 obf: bootstrap._lds
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
): void => {
    method_4873(
        arg0!.getTopLevelComponents() as {
            method_24: () => number;
            getCurrentWidth: () => number;
            method_3047: () => number;
            getCurrentHeight: () => number;
            method_3049: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_3056: () => unknown;
            method_1738: () => number;
        }[],
        arg1,
        arg2,
        arg3
    );
};

// 822 obf: bootstrap.blk.ab
const method_4902 = (
    arg0: {
        // 822 obf: bootstrap._hkz
        getCurrentWidth: () => number;

        // 822 obf: bootstrap._khz
        method_3047: () => number;

        // 822 obf: bootstrap._hlc
        getCurrentHeight: () => number;

        // 822 obf: bootstrap._kid
        method_3049: () => number;

        // 822 obf: bootstrap._kij
        getStaticChildrenWithOptionalRenderOrder: () => unknown;

        // 822 obf: bootstrap._kio
        method_3056: () => unknown;

        // 822 obf: bootstrap._hjj
        method_1738: () => number;
    },
    arg1: boolean
): void => {
    let var1 = arg0.getCurrentWidth();
    const var2 = arg0.method_3047();
    if (var2 !== 0) {
        var1 = var2;
    }
    let var3 = arg0.getCurrentHeight();
    const var4 = arg0.method_3049();
    if (var4 !== 0) {
        var3 = var4;
    }
    const var5 = arg0.getStaticChildrenWithOptionalRenderOrder();
    if (var5 !== null) {
        method_4873(
            var5 as {
                method_24: () => number;
                getCurrentWidth: () => number;
                method_3047: () => number;
                getCurrentHeight: () => number;
                method_3049: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_3056: () => unknown;
                method_1738: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var6 = arg0.method_3056();
    if (var6 !== null) {
        method_4873(
            var6 as {
                method_24: () => number;
                getCurrentWidth: () => number;
                method_3047: () => number;
                getCurrentHeight: () => number;
                method_3049: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_3056: () => unknown;
                method_1738: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var7 = field_6209[arg0.method_1738()];
    if (var7 !== undefined) {
        const var8 = (
            field_6194.method_1814 as ((arg0: unknown, arg1: boolean) => { method_150: (arg0: unknown) => void } | null) &
                typeof field_6194.method_1814
        )((var7 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
        if (var8 !== null) {
            (method_4872 as ((arg0: typeof var8, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_4872)(
                var8,
                var1,
                var3,
                arg1
            );
        }
    }
    if (arg0 === field_6215) {
        for (let var9 = field_6190.field_1592.method_474(); var9 !== undefined; var9 = field_6190.field_1592.method_475()) {
            if ((var9 as typeof var9 & { method_1803: () => unknown }).method_1803()) {
                const var10: unknown = (var9 as typeof var9 & { method_1804: () => unknown }).method_1804();
                method_4872(
                    var10 as {
                        // 822 obf: bootstrap._lds
                        getTopLevelComponents: () => unknown;
                    } | null,
                    var1,
                    var3,
                    arg1
                );
            }
        }
        for (let var11 = field_6190.field_1591.method_474(); var11 !== undefined; var11 = field_6190.field_1591.method_475()) {
            if ((var11 as typeof var11 & { method_1803: () => unknown }).method_1803()) {
                const var12: unknown = (var11 as typeof var11 & { method_1804: () => unknown }).method_1804();
                method_4872(
                    var12 as {
                        // 822 obf: bootstrap._lds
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
// 822 obf: bootstrap.blk._ooh
InterfaceManager.method_3355 = method_4902;

// 822 obf: bootstrap.blk.bf
method_4873 = (
    arg0: {
        method_24: () => number;
        getCurrentWidth: () => number;
        method_3047: () => number;
        getCurrentHeight: () => number;
        method_3049: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_3056: () => unknown;
        method_1738: () => number;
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
        (method_4874 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_4874)(
            var2,
            arg1,
            arg2,
            arg3
        );
        (method_4875 as ((arg0: typeof var2, arg1: number, arg2: number) => void) & typeof method_4875)(var2, arg1, arg2);
        if (var2.method_24() === ComponentType.field_3122) {
            method_4902(var2, arg3);
        }
    }
};

// 822 obf: bootstrap.blk.Y
const method_4903 = (
    arg0: {
        // 822 obf: bootstrap._hjn
        getLayerID: () => unknown;

        // 822 obf: bootstrap._hjg
        getInterfaceID: () => unknown;

        // 822 obf: bootstrap._hkz
        getCurrentWidth: () => unknown;

        // 822 obf: bootstrap._hlc
        getCurrentHeight: () => unknown;

        // 822 obf: bootstrap._hjy
        method_2795: () => number;

        // 822 obf: bootstrap._hla
        setCurrentWidth: (arg0: unknown) => void;

        // 822 obf: bootstrap._hki
        getDataWidth: () => unknown;

        // 822 obf: bootstrap._hkb
        method_2797: () => number;

        // 822 obf: bootstrap._hld
        setCurrentHeight: (arg0: unknown) => void;

        // 822 obf: bootstrap._hkk
        getDataHeight: () => unknown;

        // 822 obf: bootstrap._hkm
        method_2803: () => number;

        // 822 obf: bootstrap._hkp
        method_2805: () => number;

        // 822 obf: bootstrap.getAspectRatioheight
        getAspectRatioheight: () => number;

        // 822 obf: bootstrap._hnk
        method_2844: () => { method_2758: () => unknown };

        // 822 obf: bootstrap._ggo
        method_2412: () => unknown;

        // 822 obf: bootstrap._hjs
        method_2791: () => number;

        // 822 obf: bootstrap._hku
        setCurrentX: (arg0: unknown) => void;

        // 822 obf: bootstrap._hkd
        getDataX: () => unknown;

        // 822 obf: bootstrap._hjv
        method_2793: () => number;

        // 822 obf: bootstrap._hkx
        setCurrentY: (arg0: unknown) => void;

        // 822 obf: bootstrap._hkf
        getDataY: () => unknown;
    },
    arg1: {
        // 822 obf: bootstrap._ldq
        getStaticComponent: (arg0: unknown) => unknown;

        // 822 obf: bootstrap._ldw
        method_3148: () => unknown;
    }
): void => {
    const var1 = method_4898(arg0, arg1);
    let var2: number;
    let var3: number;
    if (var1 === null || var1 === undefined) {
        var2 = field_6190.field_236.getCanvasWidth() as number;
        var3 = field_6190.field_236.getCanvasHeight() as number;
    } else {
        var2 = (var1 as typeof var1 & { getCurrentWidth: () => number }).getCurrentWidth();
        var3 = (var1 as typeof var1 & { getCurrentHeight: () => number }).getCurrentHeight();
    }
    method_4874(arg0, var2, var3, false);
    (method_4875 as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof method_4875)(arg0, var2, var3);
};
// 822 obf: bootstrap.blk._ooj
InterfaceManager.method_3356 = method_4903;

// 822 obf: bootstrap.blk.N
method_4874 = (arg0, arg1: number, arg2: number, arg3: boolean): void => {
    const var1 = arg0.getCurrentWidth();
    const var2 = arg0.getCurrentHeight();
    const var3 = arg0.method_2795();
    if (var3 === ComponentSizeMode.field_3370) {
        arg0.setCurrentWidth(arg0.getDataWidth());
    } else if (var3 === ComponentSizeMode.field_3371) {
        arg0.setCurrentWidth(arg1 - (arg0.getDataWidth() as number));
    } else if (var3 === ComponentSizeMode.field_3372) {
        arg0.setCurrentWidth((arg1 * (arg0.getDataWidth() as number)) >> 14);
    }

    const var4 = arg0.method_2797();
    if (var4 === ComponentSizeMode.field_3370) {
        arg0.setCurrentHeight(arg0.getDataHeight());
    } else if (var4 === ComponentSizeMode.field_3371) {
        arg0.setCurrentHeight(arg2 - (arg0.getDataHeight() as number));
    } else if (var4 === ComponentSizeMode.field_3372) {
        arg0.setCurrentHeight((arg2 * (arg0.getDataHeight() as number)) >> 14);
    }

    if (var3 === ComponentSizeMode.field_3373) {
        arg0.setCurrentWidth(((arg0.getCurrentHeight() as number) * arg0.method_2803()) / arg0.method_2805());
    }
    if (var4 === ComponentSizeMode.field_3373) {
        arg0.setCurrentHeight(((arg0.getCurrentWidth() as number) * arg0.getAspectRatioheight()) / arg0.method_2803());
    }
    const var5 = arg0.method_2844();
    if (arg3 && var5 !== undefined && var5.method_2758() !== null && (var1 !== arg0.getCurrentWidth() || var2 !== arg0.getCurrentHeight())) {
        const var6 = new HookRequest(var5.method_2758(), arg0.method_2412() as number, arg0);
        field_6218.method_1400(var6);
    }
};

// 822 obf: bootstrap.blk.b
method_4875 = (arg0, arg1: number, arg2: number): void => {
    const var1 = arg0.method_2791();
    if (var1 === ComponentPositionMode.field_3480) {
        arg0.setCurrentX(arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3481) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3482) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3483) {
        arg0.setCurrentX((arg1 * arg0.getDataX()) >> 14);
    } else if (var1 === ComponentPositionMode.field_3484) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + ((arg1 * arg0.getDataX()) >> 14));
    } else if (var1 === ComponentPositionMode.field_3485) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - ((arg1 * arg0.getDataX()) >> 14));
    }

    const var2 = arg0.method_2793();
    if (var2 === ComponentPositionMode.field_3480) {
        arg0.setCurrentY(arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3481) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3482) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3483) {
        arg0.setCurrentY((arg2 * arg0.getDataY()) >> 14);
    } else if (var2 === ComponentPositionMode.field_3484) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + ((arg2 * arg0.getDataY()) >> 14));
    } else if (var2 === ComponentPositionMode.field_3485) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - ((arg2 * arg0.getDataY()) >> 14));
    }
};

// 822 obf: bootstrap.blk.i
method_4876 = (): void => {
    while (true) {
        const var1 = field_6219.method_1401() as {
            // 822 obf: bootstrap._kdb
            method_3070: () => unknown;

            // 822 obf: bootstrap._kdc
            method_3071: () => { getStaticID: () => number; method_2788: () => unknown };
        };
        if (var1 === undefined) {
            break;
        } else {
            method_4904(var1);
        }
    }
    while (true) {
        const var2 = field_6220.method_1401() as {
            // 822 obf: bootstrap._kdb
            method_3070: () => unknown;

            // 822 obf: bootstrap._kdc
            method_3071: () => { getStaticID: () => number; method_2788: () => unknown };
        };
        if (var2 === undefined) {
            break;
        } else {
            method_4904(var2);
        }
    }
    while (true) {
        const var3 = field_6218.method_1401() as {
            // 822 obf: bootstrap._kdb
            method_3070: () => unknown;

            // 822 obf: bootstrap._kdc
            method_3071: () => { getStaticID: () => number; method_2788: () => unknown };
        };
        if (var3 === undefined) {
            break;
        } else {
            method_4904(var3);
        }
    }
};

// 822 obf: bootstrap.blk.M
const method_4904 = (arg0: {
    // 822 obf: bootstrap._kdb
    method_3070: () => unknown;

    // 822 obf: bootstrap._kdc
    method_3071: () => { getStaticID: () => number; method_2788: () => unknown };
}) => {
    if (arg0.method_3070()) {
        return;
    }
    const var1 = arg0.method_3071();
    const var2 = var1.getStaticID();
    if (var2 >= 0) {
        const var3 = (
            field_6194.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6194.getStaticComponent>) &
                typeof field_6194.getStaticComponent
        )(var1.method_2788());
        let var4: unknown[] | null = null;
        if (var3 !== null) {
            var4 = (var3 as typeof var3 & { method_3054: () => unknown[] | null }).method_3054();
        }
        if (var3 === null || var4 === null || var2 >= var4.length || var4[var2] !== var1) {
            return;
        }
    }
    field_6190.field_1654.method_3313(arg0);
};

// 822 obf: bootstrap.blk.bb
method_4877 = (arg0: number, arg1: number) => {
    const var1 = field_6194.method_1814(arg0, false, method_4895);
    if (var1 === null) {
        throw new Error('1405 ' + arg0);
    } else {
        method_4878(
            (
                var1 as typeof var1 & {
                    method_3145: () => {
                        method_24: () => number;
                        method_3056: () => unknown;
                        method_1738: () => number;
                        method_2844: () => { method_2751: () => unknown; method_2753: () => unknown };
                        method_2412: () => unknown;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[];
                }
            ).method_3145(),
            arg1
        );
        return true;
    }
};

// 822 obf: bootstrap.blk._ook
InterfaceManager.method_3357 = (arg0: number): void => {
    if (field_6207 !== -1) {
        method_4877(field_6207, arg0);
    }
};

// 822 obf: bootstrap.blk.an
method_4878 = (
    arg0: {
        method_24: () => number;
        method_3056: () => unknown;
        method_1738: () => number;
        method_2844: () => { method_2751: () => unknown; method_2753: () => unknown };
        method_2412: () => unknown;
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
        if (var2.method_24() === ComponentType.field_3122) {
            if (var2.method_3056() !== null) {
                method_4878(
                    var2.method_3056() as {
                        method_24: () => number;
                        method_3056: () => unknown;
                        method_1738: () => number;
                        method_2844: () => { method_2751: () => unknown; method_2753: () => unknown };
                        method_2412: () => unknown;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[],
                    arg1
                );
            }
            const var3 = field_6209[var2.method_1738()];
            if (var3 !== undefined && (var3 as { method_2250: () => unknown }).method_2250()) {
                method_4877((var3 as { getInterfaceID: () => number }).getInterfaceID(), arg1);
            }
        }
        const var4 = var2.method_2844();
        if (arg1 === 0 && var4 !== undefined && var4.method_2751() !== null) {
            const var5: HookRequest = new HookRequest(var4.method_2751(), var2.method_2412() as number, var2);
            field_6190.field_1654.method_3313(var5);
        }
        if (arg1 === 1 && var4 !== undefined && var4.method_2753() !== null) {
            const var6 = var2.getStaticID();
            if (var6 >= 0) {
                const var7 = (
                    field_6194.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6194.getStaticComponent>) &
                        typeof field_6194.getStaticComponent
                )(var2.getParentLayerID());
                if (var7 === null || (var7 as typeof var7 & { method_3054: () => unknown }).method_3054() === null || var6 >= (var7 as typeof var7 & { method_3054: () => { length: number } }).method_3054().length || (var7 as typeof var7 & { method_3054: () => unknown[] }).method_3054()[var6] !== var2) {
                    continue;
                }
            }
            const var8: HookRequest = new HookRequest(var4.method_2753(), var2.method_2412() as number, var2);
            field_6190.field_1654.method_3313(var8);
        }
    }
};

// 822 obf: bootstrap.blk._ool
InterfaceManager.method_3358 = (arg0, arg1?: unknown) => {
    if (arg0 === null) {
        return;
    }
    const var1 = arg0.method_2844();
    if (var1 !== undefined && var1.method_2700() !== null) {
        const var2 = new HookRequest(var1.method_2700(), arg0.method_2412(), arg0);
        field_6218.method_1400(var2);
    }
    const var3 = method_4900(arg0);
    field_6221 = true;
    field_6227 = arg0.method_1738();
    field_6228 = arg0.getStaticID();
    field_6222 = (var3 as { method_2672: () => number }).method_2672();
    field_6223 = (var3 as { method_2667: () => number }).method_2667();
    field_6229 = arg0.method_2857();
    field_6226 = arg0.method_2810();
    field_6224 = method_4901(arg0);
    if (field_6224 === null) {
        field_6224 = 'Null';
    }
    if (arg1 !== undefined) {
        field_6225 = arg1;
    }
    field_6233 = arg0.method_2812();
};
// 822 obf: bootstrap.blk.W
const method_4905 = InterfaceManager.method_3358;

// 822 obf: bootstrap.blk._oon
InterfaceManager.method_3359 = () => {
    if (!field_6221) {
        return;
    }
    const var1 = (
        field_6194.method_3218 as ((arg0: typeof field_6227, arg1: typeof field_6228) => null | undefined) & typeof field_6194.method_3218
    )(field_6227, field_6228);
    if (var1 !== null) {
        const var2 = (var1! as { method_2844: () => unknown }).method_2844();
        if (var2 !== undefined && (var2 as typeof var2 & { method_2702: () => unknown }).method_2702() !== null) {
            const var3 = new HookRequest(
                (var2 as typeof var2 & { method_2702: () => unknown }).method_2702(),
                (var1! as { method_2412: () => number }).method_2412(),
                var1
            );
            field_6218.method_1400(var3);
        }
    }
    field_6229 = -1;
    field_6233 = -1;
    field_6221 = false;
};
// 822 obf: bootstrap.blk.T
method_4879 = InterfaceManager.method_3359;

// 822 obf: bootstrap.blk.t
method_4880 = () => {
    if (field_6208 === null) {
        return;
    }
    let var1 = Mouse.method_989();
    const var2 = Mouse.method_990();
    if (var2 !== undefined) {
        var1 = (var2 as { position: { x: number; y: number } }).position;
    }
    if (ComponentDrag.method_3218() !== null && ComponentDrag.method_3275()) {
        ComponentDrag.method_3257([0, 0], [field_6190.field_236.getCanvasWidth(), field_6190.field_236.getCanvasHeight()]);
    }
    ComponentDrag.method_3256(null);
    ComponentDrag.method_3268(false);
    if (ComponentDrag.method_3275()) {
        ComponentDrag.method_3270(true);
    } else {
        ComponentDrag.method_3270(false);
    }
    (
        method_4907 as ((
            arg0: typeof field_6208,
            arg1: unknown,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: unknown,
            arg7: unknown,
            arg8: typeof var1
        ) => void) &
            typeof method_4907
    )(
        field_6208,
        field_6208.getTopLevelComponents(),
        0,
        0,
        0,
        0,
        field_6190.field_236.getCanvasWidth(),
        field_6190.field_236.getCanvasHeight(),
        var1
    );
};

// 822 obf: bootstrap.blk.D
const method_4906 = (
    arg0: {
        // 822 obf: bootstrap._ldw
        method_3148: () => unknown;
    } | null,
    arg1: { getStaticChildrenWithOptionalRenderOrder: () => unknown; method_3056: () => unknown; method_1738: () => number },
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 822 obf: bootstrap.x
        x: number;
        // 822 obf: bootstrap.y
        y: number;
    },
    arg9?: boolean
): void => {
    const var1 = arg1.getStaticChildrenWithOptionalRenderOrder();
    if (var1 !== null) {
        (
            method_4907 as ((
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
                typeof method_4907
        )(arg0, var1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var2 = arg1.method_3056();
    if (var2 !== null) {
        (
            method_4907 as ((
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
                typeof method_4907
        )(arg0, var2, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var3 = field_6209[arg1.method_1738()];
    if (var3 !== undefined && (var3 as { method_2250: () => unknown }).method_2250()) {
        const var4 = (
            field_6194.method_1814 as ((arg0: unknown) => { method_150: (arg0: unknown) => void } | null) & typeof field_6194.method_1814
        )((var3 as { getInterfaceID: () => unknown }).getInterfaceID());
        (var3 as { method_3039: () => void }).method_3039();
        (
            method_4907 as ((
                arg0: {
                    // 822 obf: bootstrap._ldw
                    method_3148: () => unknown;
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
                typeof method_4907
        )(
            var4 as {
                // 822 obf: bootstrap._ldw
                method_3148: () => unknown;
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

// 822 obf: bootstrap.blk.R
const method_4907 = (
    arg0: {
        // 822 obf: bootstrap._ldw
        method_3148: () => unknown;
    } | null,
    arg1: {
        method_1966: () => unknown;
        method_24: () => number;
        method_2789: () => unknown;
        method_2843: () => unknown;
        method_21: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        getCurrentWidth: () => number;
        getCurrentHeight: () => number;
        opKeyEnabled: () => unknown;
        method_3162: () => boolean;
        method_2817: () => number;
        method_3166: () => number;
        method_2857: () => number;
        method_3151: () => unknown;
        method_3149: () => number;
        method_2814: () => unknown;
        method_2808: () => number;
        method_22: (
            arg0: {
                method_3084: () => unknown;
                method_1806: () => InterfaceList;
                method_3316: () => typeof ComponentPool;
                method_2164: () => number;
                method_2927: () => unknown[];
                method_809: () => number;
                method_2162: () => unknown[];
                method_2163: () => number;
                method_2161: () => void;
                method_3317: () => number;
                method_3318: () => boolean;
                method_3319: () => unknown;
                method_3320: (arg0: number) => undefined;
                method_3307: () => unknown;
                method_3321: (arg0: { getStaticID: unknown; method_1738: unknown }) => void;
                method_3090: (arg0: { pack: unknown } | undefined) => void;
                method_2499: () => void;
                method_3066: () => boolean;
                method_3300: () => boolean;
                method_3322: (arg0: boolean) => void;
                method_3284: () => unknown;
                method_3085: (arg0: unknown) => void;
                method_3086: () => { x: unknown; y: unknown; w: unknown; field_538: unknown };
                method_3083: () => boolean;
                method_3323: (arg0: boolean) => void;
                method_3324: (arg0: unknown) => void;
                method_2996: () => boolean;
                method_2997: () => number;
                method_3325: () => number;
                method_3326: () => string | null;
                method_3327: (arg0: string | null) => void;
                method_3328: () => null;
                method_3329: (arg0: unknown) => void;
                method_3330: () => number;
                method_2994: () => unknown;
                method_2993: () => unknown;
                method_2995: () => number;
                method_3331: (arg0: number) => void;
                method_3332: (arg0: number) => void;
                method_3333: (arg0: number) => void;
                method_3334: () => number;
                method_3335: () => number;
                method_3336: (arg0: number) => void;
                method_3337: () => number;
                method_3338: (arg0: { method_2377: unknown; method_2379: unknown }) => void;
                method_3339: () => undefined;
                method_3340: () => undefined;
                method_3341: (arg0: boolean) => void;
                method_3342: () => boolean;
                method_1: (arg0: {
                    method_2034: unknown;
                    method_3311: unknown;
                    field_1488: unknown;
                    js5ResourceProvider: unknown;
                    field_236: unknown;
                    field_3103: unknown;
                    field_1612: unknown;
                    clientParameters: unknown;
                    field_3352: unknown;
                    field_41: unknown;
                    getMainState: unknown;
                    field_3406: unknown;
                    field_1591: unknown;
                    field_1654: unknown;
                    field_3362: unknown;
                    field_3486: unknown;
                    field_2356: unknown;
                    field_1592: unknown;
                    field_1820: unknown;
                    field_1819: unknown;
                    field_3407: unknown;
                }) => void;
                method_2255: (arg0: number, arg1: number) => void;
                method_196: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3343: (arg0: number) => void;
                method_3344: () => void;
                method_1807: (arg0: unknown) => void;
                method_3345: () => void;
                method_3346: (arg0: number) => undefined;
                method_3347: (arg0: { method_2788: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3348: (arg0: { getInterfaceID: unknown; method_2788: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3349: (arg0: { method_2788: unknown; method_3036: unknown }, arg1: number) => void;
                method_3350: () => undefined;
                method_3351: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3148: unknown }
                ) => undefined;
                method_3352: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2819: (arg0: { method_1738: unknown; getStaticID: unknown; method_2819: unknown } | undefined) => class_131;
                method_3353: (
                    arg0: { method_2844: unknown; method_2829: unknown; method_1738: unknown; getStaticID: unknown; method_2819: unknown },
                    arg1: unknown
                ) => number;
                method_3354: (arg0: {
                    method_2841: unknown;
                    method_1738: unknown;
                    getStaticID: unknown;
                    method_2819: unknown;
                }) => string | null;
                method_3355: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_3047: unknown;
                        getCurrentHeight: unknown;
                        method_3049: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_3056: unknown;
                        method_1738: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3356: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2795: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2797: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2803: unknown;
                        method_2805: unknown;
                        getAspectRatioheight: unknown;
                        method_2844: unknown;
                        method_2412: unknown;
                        method_2791: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2793: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3148: unknown }
                ) => void;
                method_3357: (arg0: number) => void;
                method_3358: (
                    arg0: {
                        method_2844: unknown;
                        method_2412: unknown;
                        method_1738: unknown;
                        getStaticID: unknown;
                        method_2857: unknown;
                        method_2810: unknown;
                        method_2812: unknown;
                        method_2819: unknown;
                        method_2841: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_3359: () => undefined;
                method_3087: (
                    arg0: { method_3148: unknown } | null,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3360: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_3063: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3062: (
                    arg0: unknown[],
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3361: () => unknown;
                method_3362: () => number;
                method_3363: () => number;
                method_2920: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2921: () => { texture: unknown; width: unknown; height: unknown; field_536: unknown; field_537: unknown };
                method_3364: (
                    arg0: {
                        method_2844: unknown;
                        method_2412: unknown;
                        method_2846: unknown;
                        method_2847: unknown;
                        method_2857: unknown;
                        method_1738: unknown;
                        getStaticID: unknown;
                        method_2819: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3365: (
                    arg0: { method_2833: unknown; method_1738: unknown; getStaticID: unknown; method_2819: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_3366: () => undefined;
                method_3367: () => void;
            },
            arg1: {
                method_2034: () => { field_1045: unknown };
                method_3311: () => unknown;
                field_1488: { method_1505: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_236: {
                    field_844: { method_601: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_381: () => unknown;
                    method_176: () => unknown;
                    method_1260: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1282: number;
                    field_1283: number;
                    method_177: () => unknown;
                    method_786: () => unknown;
                    method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_787: () => unknown;
                };
                field_3103: typeof class_120;
                field_1612: typeof GameStateManager;
                clientParameters: { field_2564: { value: unknown } };
                field_3352: typeof RS2ClientConsole;
                field_41: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3406: typeof EntityOverlay;
                field_1591: typeof NPCList;
                field_1654: {
                    method_3312: () => number;
                    method_1813: (arg0: unknown) => unknown;
                    method_3313: (arg0: unknown) => unknown;
                };
                field_3362: {
                    mainDraw: () => unknown;
                    method_3314: () => number;
                    isOpen: () => boolean;
                    method_33: () => unknown;
                    method_3315: (arg0: unknown) => unknown;
                    method_3368: (arg0: unknown) => unknown;
                };
                field_3486: { method_3369: (arg0: unknown) => unknown };
                field_2356: { method_2343: () => unknown };
                field_1592: typeof PlayerList;
                field_1820: typeof ChatHistory;
                field_1819: typeof RelationshipManager;
                field_3407: typeof class_11;
            },
            arg2: number,
            arg3: number,
            arg4: boolean,
            arg5: {
                // 822 obf: bootstrap.x
                x: number;
                // 822 obf: bootstrap.y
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
        method_2859: () => number;
        method_2860: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_3056: () => unknown;
        method_1738: () => number;
        method_2820: () => {
            getOpKey: () => unknown[];
            getOpKeyRepeatCycle: () => unknown;
            getOpKeyDelay: () => Int32Array<ArrayBufferLike>;
            getOpKeyChar: () => unknown[];
            getOpKeyModifiers: () => unknown[];
            getOpKeyRate: () => unknown[];
            setOpKeyRepeatCycle: (arg0: Int32Array) => void;
        };
        getStaticID: () => unknown;
        method_2822: () => unknown;
        method_2844: () => { method_2700: () => unknown };
        method_2412: () => unknown;
        method_2810: () => number;
        method_2812: () => number;
        method_2819: () => unknown;
        method_2841: () => string;
        method_2833: () => unknown;
        method_2846: () => unknown;
        method_2847: () => unknown;
    }[],
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 822 obf: bootstrap.x
        x: number;
        // 822 obf: bootstrap.y
        y: number;
    }
): void => {
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        if (var2 === undefined || var2 === null) {
            continue;
        }
        if (var2.method_1966()) {
            continue;
        }
        const var3 = var2.method_24();
        const var4 = var2.method_2789();
        const var5 =
            var2 === ComponentDrag.getLayer() ||
            var3 === ComponentType.field_3122 ||
            var2.method_2843() ||
            var2.method_21() ||
            (
                (method_4900 as ((arg0: typeof var2) => ReturnType<typeof method_4900>) & typeof method_4900)(var2) as {
                    method_2668: () => unknown;
                }
            ).method_2668();
        if (!var5) {
            continue;
        }
        const var6 = arg2 + var2.getCurrentX();
        const var7 = arg3 + var2.getCurrentY();
        let var8 = var6 + var2.getCurrentWidth();
        let var9 = var7 + var2.getCurrentHeight();
        if (var3 === ComponentType.field_464) {
            var8++;
            var9++;
        }
        const var10 = var6 > arg4 ? var6 : arg4;
        const var11 = var7 > arg5 ? var7 : arg5;
        const var12 = var8 < arg6 ? var8 : arg6;
        const var13 = var9 < arg7 ? var9 : arg7;
        const var14 = !(var10 >= var12 || var11 >= var13);
        if (var2 === ComponentDrag.method_3218()) {
            ComponentDrag.method_3268(true);
            ComponentDrag.method_3261(var6, var7);
        }
        if (!var2.opKeyEnabled() && !var14) {
            continue;
        }
        let var15 = false;
        if (var3 === ComponentType.field_3125) {
            var15 =
                var2.method_3162() &&
                var2.method_2817() === 255 &&
                var2.method_3166() < 0 &&
                var2.method_2857() === -1 &&
                !var2.method_3151() &&
                var2.method_3149() === 0;
        }
        const var16 = arg8.x >= var10 && arg8.y >= var11 && arg8.x < var12 && arg8.y < var13;
        let var17 = false;
        if (var16) {
            if (var2.method_2814()) {
                for (let var18 = 0; var18 < field_6218.method_481(); var18++) {
                    const var19 = field_6218.getItem(var18);
                    if ((var19 as { method_3069: () => unknown }).method_3069()) {
                        (var19 as { cancel: () => void }).cancel();
                        (var19 as { method_3071: () => { method_2844: () => { method_2764: (arg0: boolean) => void } } })
                            .method_3071()
                            .method_2844()
                            .method_2764(false);
                    }
                }
                if (ComponentDrag.method_3218() !== null && ComponentDrag.method_3262() === 0) {
                    ComponentDrag.method_3253(null, null);
                    ComponentDrag.method_3254(null);
                }
                if (!field_6190.field_3362.isOpen()) {
                    field_6190.field_3362.method_33();
                }
                InterfaceManager.method_3090(undefined);
            }
            if (var15) {
            }
            if (!field_6221) {
                if (var2.method_2808() >= 0) {
                    field_6233 = var2.method_2808();
                } else if (var2.method_2814()) {
                    field_6233 = -1;
                }
            }
            if (!field_6190.field_3362.isOpen() && !arg0!.method_3148()) {
                (field_6190.field_3362.method_3315 as ((arg0: typeof var2) => void) & typeof field_6190.field_3362.method_3315)(var2);
            }
            if (Mouse.method_987(Mouse.field_1001)) {
                var17 = true;
            }
        }
        let var20 = false;
        const var21 = Mouse.method_990();
        if (var21 !== undefined) {
            if (var21.button === Mouse.field_1001 && (var21 as { position: { x: number } }).position.x >= var10 && (var21 as { position: { y: number } }).position.y >= var11 && (var21 as { position: { x: number } }).position.x < var12 && (var21 as { position: { y: number } }).position.y < var13) {
                if (var15) {
                    var20 = true;
                } else {
                    var20 = true;
                }
            }
        }
        if (var2.opKeyEnabled() && !field_6190.field_3352.isOpen()) {
            (method_4881 as ((arg0: typeof var2) => void) & typeof method_4881)(var2);
        }
        if (var20) {
            (
                method_4888 as ((arg0_2: typeof var2, arg1: number, arg2: number, arg3: typeof arg0) => ReturnType<typeof method_4888>) &
                    typeof method_4888
            )(var2, var21!.position.x - var6, var21!.position.y - var7, arg0);
        }
        if (var16 && ComponentDrag.method_3218() !== null && ComponentDrag.method_3218() !== var2) {
            if (var2.method_2814()) {
                ComponentDrag.method_3256(null);
            }
            if (((method_4900 as ((arg0: typeof var2) => ReturnType<typeof method_4900>) & typeof method_4900)(var2) as { method_2674: () => unknown; }).method_2674()) {
                ComponentDrag.method_3256(var2);
            }
        }
        if (var2 === ComponentDrag.getLayer()) {
            ComponentDrag.method_3270(true);
            ComponentDrag.method_3257([var6, var7], [var8, var9]);
        }
        (
            var2.method_22 as ((
                arg0: typeof InterfaceManager,
                arg1: typeof field_6190,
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
                typeof var2.method_22
        )(InterfaceManager, field_6190, var6, var7, var16, arg8, var20, arg2, arg3, arg4, arg5, arg6, arg7);
        if (var2.method_2843()) {
            (
                method_4882 as ((
                    arg0: typeof var2,
                    arg1: number,
                    arg2: number,
                    arg3: boolean,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: typeof var21
                ) => void) &
                    typeof method_4882
            )(var2, var6, var7, var20, var17, var16, var21);
        }
        if (var3 === ComponentType.field_3122) {
            const var22 = var6 - var2.method_2859();
            const var23 = var7 - var2.method_2860();
            method_4906(arg0, var2, var22, var23, var10, var11, var12, var13, arg8, var16);
        }
    }
};
// 822 obf: bootstrap.blk._oop
(InterfaceManager.method_3087 as typeof InterfaceManager.method_3087 | typeof method_4907) = method_4907;

// 822 obf: bootstrap.blk.aL
method_4881 = (arg0) => {
    const var1 = arg0.method_2820();
    const var2 = var1.getOpKey();
    if (var2 === null) {
        return;
    }
    let var3 = var1.getOpKeyRepeatCycle();
    let var4 = var1.getOpKeyDelay();
    if (field_6200 > 0 || Keyboard.method_809() > 0) {
        const var5 = field_6190.field_1612.method_1681();
        const var6 = var1.getOpKeyChar();
        const var7 = var1.getOpKeyModifiers();
        const var8 = var1.getOpKeyRate();
        for (let var9 = 0; var9 < var2.length; var9++) {
            let var10 = false;
            let var11 = false;
            if (var6[var9] > 0) {
                for (let var12 = 0; var12 < field_6200; var12++) {
                    if (var6[var9] == field_6199[var12].keyChar) {
                        var10 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var9] as number) <= var5) {
                            var11 = true;
                        }
                        break;
                    }
                }
            }
            if (!var10 && var2[var9] !== undefined) {
                _irs: for (let var13 = 0; var13 < var2[var9].length; var13++) {
                    if (Keyboard.isKeyHeld(var2[var9][var13] as number)) {
                        var10 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var9] as number) <= var5) {
                            const var14 = var7[var9][var13];
                            if (var14 != 0) {
                                if (((var14 as number) & field_6204) !== 0 && (Keyboard.method_802() || Keyboard.method_803() || Keyboard.method_804())) {
                                    continue _irs;
                                }
                                if (((var14 as number) & field_6202) !== 0 && !Keyboard.method_803()) {
                                    continue _irs;
                                }
                                if (((var14 as number) & field_6201) !== 0 && !Keyboard.method_804()) {
                                    continue _irs;
                                }
                                if (((var14 as number) & field_6203) !== 0 && !Keyboard.method_802()) {
                                    continue _irs;
                                }
                            }
                            var11 = true;
                        }
                        break _irs;
                    }
                }
            }
            if (var11) {
                if (var9 < 10) {
                    (
                        method_4884 as ((
                            arg0_2: typeof arg0,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: number,
                            arg4: string
                        ) => ReturnType<typeof method_4884>) &
                            typeof method_4884
                    )(arg0, arg0.method_1738(), arg0.getStaticID(), var9 + 1, '');
                } else if (var9 === 10) {
                    method_4879();
                    method_4905(arg0, arg0.method_2822());
                }

                const var15 = var8[var9];
                if (var3 === null) {
                    var3 = new Int32Array(var2.length);
                }
                if (var4 === null) {
                    var4 = new Int32Array(var2.length);
                }
                if (var15 != 0) {
                    if ((var3 as number[])[var9] === 0) {
                        (var3 as unknown[])[var9] = var5 + var15 + ((var4 as unknown[])[var9] as number);
                    } else {
                        (var3 as unknown[])[var9] = var5 + var15;
                    }
                } else {
                    (var3 as number[])[var9] = 0x7fffffff;
                }
            }
            if (!var10) {
                if (var3 !== null) {
                    (var3 as typeof var3 & number[])[var9] = 0;
                }
            }
        }
        var1.setOpKeyRepeatCycle(var3 as Int32Array<ArrayBufferLike>);
    } else if (var3 !== null) {
        for (let var16 = 0; var16 < var2.length; var16++) {
            (var3 as typeof var3 & number[])[var16] = 0;
        }
        var1.setOpKeyRepeatCycle(var3 as Int32Array<ArrayBufferLike>);
    }
};

// 822 obf: bootstrap.blk.n
method_4882 = (arg0, arg1: number, arg2: number, arg3: boolean, arg4: boolean, arg5: boolean, arg6): void => {
    const var1 = arg0.method_2844();
    if (arg5 && field_6196 !== 0 && var1.method_2733() !== null) {
        const var2: HookRequest = new HookRequest(var1.method_2733(), arg0.method_2412(), arg0, undefined, 0, field_6196, true);
        field_6218.method_1400(var2);
    }
    if (ComponentDrag.method_3218() !== null) {
        arg3 = false;
        arg4 = false;
    } else if (field_6190.field_3362.isOpen()) {
        arg3 = false;
        arg4 = false;
        arg5 = false;
    }

    if (var1.method_2678()) {
        if (!var1.method_2765() && arg3) {
            var1.method_2766(true);
            if (var1.method_2682() !== null) {
                const var3: HookRequest = new HookRequest(
                    var1.method_2682(),
                    arg0.method_2412(),
                    arg0,
                    undefined,
                    arg6.position.x - arg1,
                    arg6.position.y - arg2,
                    true
                );
                field_6218.method_1400(var3);
            }
        }
        if (var1.method_2765() && arg4) {
            if (var1.method_2684() !== null) {
                const var4: HookRequest = new HookRequest(
                    var1.method_2684(),
                    arg0.method_2412(),
                    arg0,
                    undefined,
                    Mouse.method_989().x - arg1,
                    Mouse.method_989().y - arg2,
                    true
                );
                field_6218.method_1400(var4);
            }
        }
        if (var1.method_2765() && !arg4) {
            var1.method_2766(false);
            if (var1.method_2686() !== null) {
                const var5: HookRequest = new HookRequest(
                    var1.method_2686(),
                    arg0.method_2412(),
                    arg0,
                    undefined,
                    Mouse.method_989().x - arg1,
                    Mouse.method_989().y - arg2,
                    true
                );
                field_6220.method_1400(var5);
            }
        }
        if (arg4) {
            if (var1.method_2688() !== null) {
                const var6: HookRequest = new HookRequest(
                    var1.method_2688(),
                    arg0.method_2412(),
                    arg0,
                    undefined,
                    Mouse.method_989().x - arg1,
                    Mouse.method_989().y - arg2,
                    true
                );
                field_6218.method_1400(var6);
            }
        }
        if (!var1.method_2763() && arg5) {
            var1.method_2764(true);
            if (var1.method_2690() !== null) {
                const var7: HookRequest = new HookRequest(
                    var1.method_2690(),
                    arg0.method_2412(),
                    arg0,
                    undefined,
                    Mouse.method_989().x - arg1,
                    Mouse.method_989().y - arg2,
                    true
                );
                field_6218.method_1400(var7);
            }
        }
        if (var1.method_2763() && arg5) {
            if (var1.method_2692() !== null) {
                const var8: HookRequest = new HookRequest(
                    var1.method_2692(),
                    arg0.method_2412(),
                    arg0,
                    undefined,
                    Mouse.method_989().x - arg1,
                    Mouse.method_989().y - arg2,
                    true
                );
                field_6218.method_1400(var8);
            }
        }
        if (var1.method_2763() && !arg5) {
            var1.method_2764(false);
            if (var1.method_2694() !== null) {
                const var9: HookRequest = new HookRequest(
                    var1.method_2694(),
                    arg0.method_2412(),
                    arg0,
                    undefined,
                    Mouse.method_989().x - arg1,
                    Mouse.method_989().y - arg2,
                    true
                );
                field_6220.method_1400(var9);
            }
        }
    }
    if (var1.method_2727() !== null) {
        const var10: HookRequest = new HookRequest(var1.method_2727(), arg0.method_2412(), arg0);
        field_6219.method_1400(var10);
    }
    const var11 = var1.method_2767();
    if (var1.method_2679()) {
        const var12 = field_6192.method_2775();
        if (var1.method_2716() !== null && var12 > var1.method_2775()) {
            const var13 = var1.method_2718();
            if (var13 === null || var12 - var1.method_2775() > field_6192.method_3105()) {
                const var14: HookRequest = new HookRequest(var1.method_2716(), arg0.method_2412(), arg0);
                field_6218.method_1400(var14);
            } else {
                _irs: for (let var15 = var1.method_2775(); var15 < var12; var15++) {
                    const var16: unknown = field_6192.method_3109(var15);
                    for (let var17 = 0; var17 < var13.length; var17++) {
                        if (var13[var17] === var16) {
                            const var18: HookRequest = new HookRequest(var1.method_2716(), arg0.method_2412(), arg0);
                            field_6218.method_1400(var18);
                            break _irs;
                        }
                    }
                }
            }
            var1.method_2776(var12);
        }
        const var19 = field_6192.method_2777();
        if (var1.method_2720() !== null && var19 > var1.method_2777()) {
            const var20 = var1.method_2722();
            if (var20 === null || var19 - var1.method_2777() > field_6192.method_3105()) {
                const var21: HookRequest = new HookRequest(var1.method_2720(), arg0.method_2412(), arg0);
                field_6218.method_1400(var21);
            } else {
                _irs: for (let var22 = var1.method_2777(); var22 < var19; var22++) {
                    const var23: unknown = field_6192.method_3111(var22);
                    for (let var24 = 0; var24 < var20.length; var24++) {
                        if (var20[var24] === var23) {
                            const var25: HookRequest = new HookRequest(var1.method_2720(), arg0.method_2412(), arg0);
                            field_6218.method_1400(var25);
                            break _irs;
                        }
                    }
                }
            }
            var1.method_2778(var19);
        }
        const var26 = field_6192.method_2779();
        if (var1.method_2724() !== null && var26 > var1.method_2779()) {
            const var27 = var1.method_2725();
            if (var27 === null || var26 - var1.method_2779() > field_6192.method_3105()) {
                const var28: HookRequest = new HookRequest(var1.method_2724(), arg0.method_2412(), arg0);
                field_6218.method_1400(var28);
            } else {
                _irs: for (let var29 = var1.method_2779(); var29 < var26; var29++) {
                    const var30: unknown = field_6192.method_3113(var29);
                    for (let var31 = 0; var31 < var27.length; var31++) {
                        if (var27[var31] === var30) {
                            const var32: HookRequest = new HookRequest(var1.method_2724(), arg0.method_2412(), arg0);
                            field_6218.method_1400(var32);
                            break _irs;
                        }
                    }
                }
            }
            var1.method_2780(var26);
        }
        const var33 = field_6192.method_2769();
        if (var1.method_2704() !== null && var33 > var1.method_2769()) {
            const var34 = var1.method_2706();
            if (var34 === null || var33 - var1.method_2769() > field_6192.method_3105()) {
                const var35: HookRequest = new HookRequest(var1.method_2704(), arg0.method_2412(), arg0);
                field_6218.method_1400(var35);
            } else {
                _irs: for (let var36 = var1.method_2769(); var36 < var33; var36++) {
                    const var37: unknown = field_6192.method_3106(var36);
                    for (let var38 = 0; var38 < var34.length; var38++) {
                        if (var34[var38] === var37) {
                            const var39: HookRequest = new HookRequest(var1.method_2704(), arg0.method_2412(), arg0);
                            field_6218.method_1400(var39);
                            break _irs;
                        }
                    }
                }
            }
            var1.method_2770(var33);
        }
        if (var1.method_2708() !== null) {
            const var40 = field_6192.method_2771();
            const var41 = var1.method_2771();
            if (var40 > var41) {
                if (var1.method_2710() === null || var40 - var41 > field_6192.method_3105()) {
                    const var42: HookRequest = new HookRequest(var1.method_2708(), arg0.method_2412(), arg0);
                    field_6218.method_1400(var42);
                } else {
                    const var43 = var1.method_2710();
                    _irs: for (let var44 = var41; var44 < var40; var44++) {
                        const var45 = field_6192.method_3114(var44);
                        for (let var46 = 0; var46 < (var43 as { length: number }).length; var46++) {
                            if ((var43 as unknown[])[var46] === var45) {
                                const var47: HookRequest = new HookRequest(var1.method_2708(), arg0.method_2412(), arg0);
                                field_6218.method_1400(var47);
                                break _irs;
                            }
                        }
                    }
                }
                var1.method_2772(var40);
            }
        }
        if (var1.method_2712() !== null) {
            const var48 = field_6192.method_2773();
            const var49 = var1.method_2773();
            if (var48 > var49) {
                if (var1.method_2714() === null || var48 - var49 > field_6192.method_3105()) {
                    const var50: HookRequest = new HookRequest(var1.method_2712(), arg0.method_2412(), arg0);
                    field_6218.method_1400(var50);
                } else {
                    const var51 = var1.method_2714();
                    _irs: for (let var52 = var49; var52 < var48; var52++) {
                        const var53 = field_6192.method_3116(var52);
                        for (let var54 = 0; var54 < (var51 as { length: number }).length; var54++) {
                            if ((var51 as unknown[])[var54] === var53) {
                                const var55: HookRequest = new HookRequest(var1.method_2712(), arg0.method_2412(), arg0);
                                field_6218.method_1400(var55);
                                break _irs;
                            }
                        }
                    }
                }
                var1.method_2774(var48);
            }
        }
        if (var1.method_2736() !== null) {
            if (field_6190.field_1820.method_2254() >= var11) {
                const var56: HookRequest = new HookRequest(var1.method_2736(), arg0.method_2412(), arg0);
                field_6218.method_1400(var56);
            }
        }
        if (var1.method_2739() !== null) {
            if (field_6190.field_1819.method_3241() >= var11) {
                const var57: HookRequest = new HookRequest(var1.method_2739(), arg0.method_2412(), arg0);
                field_6218.method_1400(var57);
            }
        }
        if (var1.method_2741() !== null) {
            if (field_6192.method_3119() >= var11) {
                const var58: HookRequest = new HookRequest(var1.method_2741(), arg0.method_2412(), arg0);
                field_6218.method_1400(var58);
            }
        }
        if (var1.method_2743() !== null) {
            if (field_6192.method_3121() >= var11) {
                const var59: HookRequest = new HookRequest(var1.method_2743(), arg0.method_2412(), arg0);
                field_6218.method_1400(var59);
            }
        }
        if (var1.method_2745() !== null) {
            if (field_6192.method_3123() >= var11) {
                const var60: HookRequest = new HookRequest(var1.method_2745(), arg0.method_2412(), arg0);
                field_6218.method_1400(var60);
            }
        }
        if (var1.method_2749() !== null) {
            if (field_6190.field_3407.method_3370() >= var11) {
                const var61: HookRequest = new HookRequest(var1.method_2749(), arg0.method_2412(), arg0);
                field_6218.method_1400(var61);
            }
        }
        if (var1.method_2747() !== null) {
            if (field_6192.method_3117() >= var11) {
                const var62: HookRequest = new HookRequest(var1.method_2747(), arg0.method_2412(), arg0);
                field_6218.method_1400(var62);
            }
        }
        if (var1.method_2759() !== null) {
            if (field_6192.method_3125() >= var11) {
                const var63: HookRequest = new HookRequest(var1.method_2759(), arg0.method_2412(), arg0);
                field_6218.method_1400(var63);
            }
        }
        if (var1.method_2761() !== null) {
            if (field_6192.method_3127() >= var11) {
                const var64: HookRequest = new HookRequest(var1.method_2761(), arg0.method_2412(), arg0);
                field_6218.method_1400(var64);
            }
        }
    }
    if (var1.method_2755() !== null) {
        if (field_6192.method_3129() >= var11) {
            const var65: HookRequest = new HookRequest(var1.method_2755(), arg0.method_2412(), arg0);
            field_6218.method_1400(var65);
        }
    }
    var1.method_2768(field_6192.method_2658());
    if (var1.method_2737() !== null) {
        for (let var66 = 0; var66 < field_6200; var66++) {
            const var67: HookRequest = new HookRequest(
                var1.method_2737(),
                arg0.method_2412(),
                arg0,
                undefined,
                undefined,
                undefined,
                undefined,
                field_6199[var66].keyCode,
                field_6199[var66].keyChar
            );
            field_6218.method_1400(var67);
        }
    }
};

// 822 obf: bootstrap.blk.Q
const method_4908 = (
    arg0: { getInterfaceID: () => unknown } | undefined,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown
): void => {
    const var1 = (
        field_6194.method_1814 as ((arg0: unknown) => { method_150: (arg0: unknown) => void } | null) & typeof field_6194.method_1814
    )(arg0!.getInterfaceID());
    (
        method_4883 as ((
            arg0: unknown,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5_2: typeof arg5,
            arg6_2: typeof arg6
        ) => void) &
            typeof method_4883
    )((var1 as typeof var1 & { getTopLevelComponents: () => unknown }).getTopLevelComponents(), arg1, arg2, arg3, arg4, arg5, arg6);
};
// 822 obf: bootstrap.blk._ooq
InterfaceManager.method_3360 = method_4908;

// 822 obf: bootstrap.blk.P
const method_4909 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => {
    const var1 = field_6209[arg0];
    if (var1 === undefined || !(var1 as { method_2250: () => unknown }).method_2250()) {
        return;
    }
    method_4908(var1, arg1, arg2, arg3, arg4, arg5, arg6);
};
// 822 obf: bootstrap.blk._oor
InterfaceManager.method_3063 = method_4909;

// 822 obf: bootstrap.blk.O
method_4883 = (
    arg0: {
        method_1966: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_2839: () => number;
        method_1218: (
            arg0: {
                method_2034: () => { field_1045: unknown };
                method_3311: () => unknown;
                field_1488: { method_1505: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_236: {
                    field_844: { method_601: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_381: () => unknown;
                    method_176: () => unknown;
                    method_1260: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1282: number;
                    field_1283: number;
                    method_177: () => unknown;
                    method_786: () => unknown;
                    method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_787: () => unknown;
                };
                field_3103: typeof class_120;
                field_1612: typeof GameStateManager;
                clientParameters: { field_2564: { value: unknown } };
                field_3352: typeof RS2ClientConsole;
                field_41: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3406: typeof EntityOverlay;
                field_1591: typeof NPCList;
                field_1654: {
                    method_3312: () => number;
                    method_1813: (arg0: unknown) => unknown;
                    method_3313: (arg0: unknown) => unknown;
                };
                field_3362: {
                    mainDraw: () => unknown;
                    method_3314: () => number;
                    isOpen: () => boolean;
                    method_33: () => unknown;
                    method_3315: (arg0: unknown) => unknown;
                    method_3368: (arg0: unknown) => unknown;
                };
                field_3486: { method_3369: (arg0: unknown) => unknown };
                field_2356: { method_2343: () => unknown };
                field_1592: typeof PlayerList;
                field_1820: typeof ChatHistory;
                field_1819: typeof RelationshipManager;
                field_3407: typeof class_11;
            },
            arg1: number,
            arg2: number
        ) => unknown;
        method_20: (
            arg0: {
                method_3084: () => unknown;
                method_1806: () => InterfaceList;
                method_3316: () => typeof ComponentPool;
                method_2164: () => number;
                method_2927: () => unknown[];
                method_809: () => number;
                method_2162: () => unknown[];
                method_2163: () => number;
                method_2161: () => void;
                method_3317: () => number;
                method_3318: () => boolean;
                method_3319: () => unknown;
                method_3320: (arg0: number) => undefined;
                method_3307: () => unknown;
                method_3321: (arg0: { getStaticID: unknown; method_1738: unknown }) => void;
                method_3090: (arg0: { pack: unknown } | undefined) => void;
                method_2499: () => void;
                method_3066: () => boolean;
                method_3300: () => boolean;
                method_3322: (arg0: boolean) => void;
                method_3284: () => unknown;
                method_3085: (arg0: unknown) => void;
                method_3086: () => { x: unknown; y: unknown; w: unknown; field_538: unknown };
                method_3083: () => boolean;
                method_3323: (arg0: boolean) => void;
                method_3324: (arg0: unknown) => void;
                method_2996: () => boolean;
                method_2997: () => number;
                method_3325: () => number;
                method_3326: () => string | null;
                method_3327: (arg0: string | null) => void;
                method_3328: () => null;
                method_3329: (arg0: unknown) => void;
                method_3330: () => number;
                method_2994: () => unknown;
                method_2993: () => unknown;
                method_2995: () => number;
                method_3331: (arg0: number) => void;
                method_3332: (arg0: number) => void;
                method_3333: (arg0: number) => void;
                method_3334: () => number;
                method_3335: () => number;
                method_3336: (arg0: number) => void;
                method_3337: () => number;
                method_3338: (arg0: { method_2377: unknown; method_2379: unknown }) => void;
                method_3339: () => undefined;
                method_3340: () => undefined;
                method_3341: (arg0: boolean) => void;
                method_3342: () => boolean;
                method_1: (arg0: {
                    method_2034: unknown;
                    method_3311: unknown;
                    field_1488: unknown;
                    js5ResourceProvider: unknown;
                    field_236: unknown;
                    field_3103: unknown;
                    field_1612: unknown;
                    clientParameters: unknown;
                    field_3352: unknown;
                    field_41: unknown;
                    getMainState: unknown;
                    field_3406: unknown;
                    field_1591: unknown;
                    field_1654: unknown;
                    field_3362: unknown;
                    field_3486: unknown;
                    field_2356: unknown;
                    field_1592: unknown;
                    field_1820: unknown;
                    field_1819: unknown;
                    field_3407: unknown;
                }) => void;
                method_2255: (arg0: number, arg1: number) => void;
                method_196: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3343: (arg0: number) => void;
                method_3344: () => void;
                method_1807: (arg0: unknown) => void;
                method_3345: () => void;
                method_3346: (arg0: number) => undefined;
                method_3347: (arg0: { method_2788: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3348: (arg0: { getInterfaceID: unknown; method_2788: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3349: (arg0: { method_2788: unknown; method_3036: unknown }, arg1: number) => void;
                method_3350: () => undefined;
                method_3351: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3148: unknown }
                ) => undefined;
                method_3352: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2819: (arg0: { method_1738: unknown; getStaticID: unknown; method_2819: unknown } | undefined) => class_131;
                method_3353: (
                    arg0: { method_2844: unknown; method_2829: unknown; method_1738: unknown; getStaticID: unknown; method_2819: unknown },
                    arg1: unknown
                ) => number;
                method_3354: (arg0: {
                    method_2841: unknown;
                    method_1738: unknown;
                    getStaticID: unknown;
                    method_2819: unknown;
                }) => string | null;
                method_3355: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_3047: unknown;
                        getCurrentHeight: unknown;
                        method_3049: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_3056: unknown;
                        method_1738: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3356: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2795: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2797: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2803: unknown;
                        method_2805: unknown;
                        getAspectRatioheight: unknown;
                        method_2844: unknown;
                        method_2412: unknown;
                        method_2791: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2793: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3148: unknown }
                ) => void;
                method_3357: (arg0: number) => void;
                method_3358: (
                    arg0: {
                        method_2844: unknown;
                        method_2412: unknown;
                        method_1738: unknown;
                        getStaticID: unknown;
                        method_2857: unknown;
                        method_2810: unknown;
                        method_2812: unknown;
                        method_2819: unknown;
                        method_2841: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_3359: () => undefined;
                method_3087: (
                    arg0: { method_3148: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3360: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_3063: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3062: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3361: () => unknown;
                method_3362: () => number;
                method_3363: () => number;
                method_2920: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2921: () => { texture: unknown; width: unknown; height: unknown; field_536: unknown; field_537: unknown };
                method_3364: (
                    arg0: {
                        method_2844: unknown;
                        method_2412: unknown;
                        method_2846: unknown;
                        method_2847: unknown;
                        method_2857: unknown;
                        method_1738: unknown;
                        getStaticID: unknown;
                        method_2819: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3365: (
                    arg0: { method_2833: unknown; method_1738: unknown; getStaticID: unknown; method_2819: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_3366: () => undefined;
                method_3367: () => void;
            },
            arg1: {
                method_2034: () => { field_1045: unknown };
                method_3311: () => unknown;
                field_1488: { method_1505: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_236: {
                    field_844: { method_601: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_381: () => unknown;
                    method_176: () => unknown;
                    method_1260: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1282: number;
                    field_1283: number;
                    method_177: () => unknown;
                    method_786: () => unknown;
                    method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_787: () => unknown;
                };
                field_3103: typeof class_120;
                field_1612: typeof GameStateManager;
                clientParameters: { field_2564: { value: unknown } };
                field_3352: typeof RS2ClientConsole;
                field_41: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3406: typeof EntityOverlay;
                field_1591: typeof NPCList;
                field_1654: {
                    method_3312: () => number;
                    method_1813: (arg0: unknown) => unknown;
                    method_3313: (arg0: unknown) => unknown;
                };
                field_3362: {
                    mainDraw: () => unknown;
                    method_3314: () => number;
                    isOpen: () => boolean;
                    method_33: () => unknown;
                    method_3315: (arg0: unknown) => unknown;
                    method_3368: (arg0: unknown) => unknown;
                };
                field_3486: { method_3369: (arg0: unknown) => unknown };
                field_2356: { method_2343: () => unknown };
                field_1592: typeof PlayerList;
                field_1820: typeof ChatHistory;
                field_1819: typeof RelationshipManager;
                field_3407: typeof class_11;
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
    field_6190.field_236.method_176();
    field_6190.field_236.method_1260(arg3, arg4, arg5, arg6);
    if (field_6190.field_236.field_1282 <= 0 || field_6190.field_236.field_1283 <= 0) {
        field_6190.field_236.method_177();
        return;
    }
    const var1 = ComponentDrag.method_3218();
    for (let var2 = 0; var2 < arg0.length; var2++) {
        const var3 = arg0[var2];
        if (var3 === undefined || var3 === null) {
            continue;
        }
        if (var3.method_1966() && !(isWideLoginFooter as ((arg0: typeof var3, arg1: unknown) => boolean) & typeof isWideLoginFooter)(var3, (field_6190.field_1612.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_2329: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => number }).getLoginInterface())) {
            continue;
        }
        let var4 = arg1 + var3.getCurrentX();
        let var5 = arg2 + var3.getCurrentY();
        if (var1 === var3) {
            const var6 = var3.method_2839();
            if (var6 === DragRenderBehaviour.field_3118 || var6 === DragRenderBehaviour.field_3120 || (((method_4900 as ((arg0: typeof var1) => ReturnType<typeof method_4900>) & typeof method_4900)(var1) as { method_2676: () => unknown; }).method_2676() && var6 !== DragRenderBehaviour.field_3121)) {
                if (!ComponentDrag.method_3271()) {
                    ComponentDrag.method_3272(true);
                    ComponentDrag.method_3274(arg1, arg2);
                    continue;
                }
            }
            if (ComponentDrag.method_3265() && ComponentDrag.method_3269() && var6 !== DragRenderBehaviour.field_3121) {
                const var7 = method_4890();
                var4 = var7[0];
                var5 = var7[1];
            }
        }
        if ((var3.method_1218 as ((arg0: typeof field_6190, arg1: number, arg2: number) => ReturnType<typeof var3.method_1218>) & typeof var3.method_1218)(field_6190, var4, var5)) {
            (
                var3.method_20 as ((arg0: typeof InterfaceManager, arg1: typeof field_6190, arg2: number, arg3: number) => void) &
                    typeof var3.method_20
            )(InterfaceManager, field_6190, var4, var5);
        }
    }
    field_6190.field_236.method_177();
};
// 822 obf: bootstrap.blk._oot
(InterfaceManager.method_3062 as typeof InterfaceManager.method_3062 | typeof method_4883) = method_4883;
// 822 obf: bootstrap.blk.I
let field_6241: Framebuffer;

// 822 obf: bootstrap.blk._oov
InterfaceManager.method_3361 = () => {
    return field_6241;
};
// 822 obf: bootstrap.blk.F
let field_6242: number;

// 822 obf: bootstrap.blk._oow
InterfaceManager.method_3362 = (): number => {
    return field_6242;
};
// 822 obf: bootstrap.blk.a9
let field_6243: number;

// 822 obf: bootstrap.blk._oox
InterfaceManager.method_3363 = (): number => {
    return field_6243;
};

// 822 obf: bootstrap.blk.L
const method_4910 = (arg0: number, arg1: number, arg2: unknown): void => {
    field_6190.field_236.field_844.method_601();
    field_6190.field_236.method_786();
    field_6242 = arg0;
    field_6243 = arg1;
    if (field_6241 === undefined || field_6241.getWidth() < field_6242 || field_6241.getHeight() < field_6243) {
        if (field_6241 !== undefined) {
            field_6241.method_156();
        }
        field_6241 = field_6190.field_236.method_173(
            Math.max(field_6241 === undefined ? 0 : field_6241.getWidth(), field_6242),
            Math.max(field_6241 === undefined ? 0 : field_6241.getHeight(), field_6243),
            true,
            false,
            false
        );
        field_6241.method_155();
    }
    field_6190.field_236.bindOnscreenFramebuffer(field_6241);
    EffectManager.method_542(arg2 as EffectState);
    field_6190.field_236.method_380(0, 0, field_6242, field_6243);
    field_6190.field_236.method_178(0, 0, field_6242, field_6243);
    field_6190.field_236.gl.clear(field_6190.field_236.gl.DEPTH_BUFFER_BIT | field_6190.field_236.gl.COLOR_BUFFER_BIT);
};
// 822 obf: bootstrap.blk._ooy
InterfaceManager.method_2920 = method_4910;
// 822 obf: bootstrap.blk.d
const field_6244 = {
    // 822 obf: bootstrap.blk.texture
    texture: undefined,
    // 822 obf: bootstrap.blk.width
    width: undefined as number | undefined,
    // 822 obf: bootstrap.blk.height
    height: undefined as number | undefined,
    // 822 obf: bootstrap.blk._gjr
    field_536: undefined as number | undefined,
    // 822 obf: bootstrap.blk._gjt
    field_537: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_536: number; field_537: number };

// 822 obf: bootstrap.blk._ooz
InterfaceManager.method_2921 = () => {
    field_6190.field_236.bindOnscreenFramebuffer(null);
    field_6190.field_236.method_787();
    (
        EffectManager.method_542 as ((arg0: null) => void) & typeof EffectManager.method_542 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_542)
    )(EffectManager.method_541());
    field_6244.texture = field_6241.method_379();
    field_6244.width = field_6242;
    field_6244.height = field_6243;
    field_6244.field_536 = field_6242 / field_6241.getWidth();
    field_6244.field_537 = field_6243 / field_6241.getHeight();
    return field_6244;
};

// 822 obf: bootstrap.blk._opb
Object.defineProperty(InterfaceManager, 'method_3364', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 822 obf: bootstrap._hnk
            method_2844: () => { method_2729: () => unknown };

            // 822 obf: bootstrap._ggo
            method_2412: () => number;

            // 822 obf: bootstrap._hno
            method_2846: () => unknown;

            // 822 obf: bootstrap._hnp
            method_2847: () => unknown;

            // 822 obf: bootstrap._hoh
            method_2857: () => number;

            // 822 obf: bootstrap._hjj
            method_1738: () => number;

            // 822 obf: bootstrap._hjl
            getStaticID: () => number;

            // 822 obf: bootstrap._hly
            method_2819: () => class_131 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => {
        if (arg0 === null) {
            return;
        }
        const var1 = arg0.method_2844();
        if (var1 !== undefined && var1.method_2729() !== null) {
            const var2 = new HookRequest(
                var1.method_2729(),
                arg0.method_2412(),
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
            field_6190.field_1654.method_3313(var2);
        }
        if (!(method_4900(arg0) as { method_2670: (arg0: number) => unknown }).method_2670(arg3 - 1)) {
            return;
        }
        const var3 = field_6190.field_2356.method_2343();
        if (var3 === undefined) {
            return;
        }
        if (arg0.method_2846() !== undefined) {
            (
                method_4886 as ((
                    arg0: typeof var3,
                    arg1_2: number,
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown,
                    arg5: unknown
                ) => void) &
                    typeof method_4886
            )(var3, arg3, arg1, arg2, arg0.method_2846(), arg0.method_2847());
        } else if (arg3 === 1) {
            (
                method_4885 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1902: number; field_1903: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4885
            )(var3, ClientProt.field_1917, arg1, arg2, arg0.method_2857());
        } else if (arg3 === 2) {
            (
                method_4885 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1902: number; field_1903: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4885
            )(var3, ClientProt.field_1918, arg1, arg2, arg0.method_2857());
        } else if (arg3 === 3) {
            (
                method_4885 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1902: number; field_1903: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4885
            )(var3, ClientProt.field_1919, arg1, arg2, arg0.method_2857());
        } else if (arg3 === 4) {
            (
                method_4885 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1902: number; field_1903: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4885
            )(var3, ClientProt.field_1920, arg1, arg2, arg0.method_2857());
        } else if (arg3 === 5) {
            (
                method_4885 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1902: number; field_1903: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4885
            )(var3, ClientProt.field_1921, arg1, arg2, arg0.method_2857());
        } else if (arg3 === 6) {
            (
                method_4885 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1902: number; field_1903: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4885
            )(var3, ClientProt.field_1922, arg1, arg2, arg0.method_2857());
        } else if (arg3 === 7) {
            (
                method_4885 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1902: number; field_1903: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4885
            )(var3, ClientProt.field_1923, arg1, arg2, arg0.method_2857());
        } else if (arg3 === 8) {
            (
                method_4885 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1902: number; field_1903: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4885
            )(var3, ClientProt.field_1924, arg1, arg2, arg0.method_2857());
        } else if (arg3 === 9) {
            (
                method_4885 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1902: number; field_1903: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4885
            )(var3, ClientProt.field_1925, arg1, arg2, arg0.method_2857());
        } else if (arg3 === 10) {
            (
                method_4885 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1902: number; field_1903: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4885
            )(var3, ClientProt.field_1926, arg1, arg2, arg0.method_2857());
        }
    }
});
// 822 obf: bootstrap.blk.H
method_4884 = InterfaceManager.method_3364;

// 822 obf: bootstrap.blk.aN
method_4885 = (arg0, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
    const var1 = arg0.method_2087(arg1);
    var1.packet.method_118(arg4);
    var1.packet.method_880(arg2);
    var1.packet.method_862(arg3);
    arg0.method_2088(var1);
};

// 822 obf: bootstrap.blk.aK
method_4886 = (arg0, arg1: number, arg2: unknown, arg3: unknown, arg4, arg5: unknown): void => {
    const var1 = arg0.method_2087(ClientProt.field_2006);
    var1.packet.method_119(7 + arg4.length + 1 + 1);
    var1.packet.method_853(arg1);
    var1.packet.method_862(arg3);
    var1.packet.method_855(arg5);
    var1.packet.method_880(arg2);
    var1.packet.method_825(arg4);
    arg0.method_2088(var1);
};

// 822 obf: bootstrap.blk.aV
method_4887 = (): void => {
    const var1 = field_6190.field_2356.method_2343();
    const var2 = var1.method_2087(ClientProt.field_1968);
    const var3 = field_6212!.pack();
    (var2 as { packet: { method_120: (arg0: unknown) => void } }).packet.method_120(var3);
    var1.method_2088(var2 as { packet: unknown });
};

// 822 obf: bootstrap.blk._opd
InterfaceManager.method_3365 = (arg0, arg1: number, arg2: number, arg3: { method_3148: () => unknown } | null) => {
    if (ComponentDrag.method_3218() !== null || field_6190.field_3362.isOpen()) {
        return;
    }
    if (arg0 === null) {
        return;
    }
    const var1 = method_4900(arg0);
    if ((var1 as { method_2673: () => number }).method_2673() === 0 && !(var1 as { method_2676: () => unknown }).method_2676() && arg0.method_2833() === null) {
        return;
    }
    ComponentDrag.method_3253(arg0, arg3);
    let var2 = method_4891();
    if (var2 === null) {
        var2 = arg0.method_2833();
    }
    ComponentDrag.method_3254(var2);
    ComponentDrag.method_3259(arg1, arg2);
    ComponentDrag.method_3263(0);
    ComponentDrag.method_3266(false);
};
// 822 obf: bootstrap.blk.E
method_4888 = InterfaceManager.method_3365;

// 822 obf: bootstrap.blk.aB
method_4889 = () => {
    const var1 = ComponentDrag.method_3218();
    ComponentDrag.method_3264();
    if (!ComponentDrag.method_3267() || !ComponentDrag.method_3269()) {
        if (ComponentDrag.method_3262() > 1) {
            ComponentDrag.method_3253(null, null);
            ComponentDrag.method_3254(null);
        }
        return;
    }
    const var2 = method_4890();
    let var3: number;
    let var4: number;
    if (ComponentDrag.method_3275()) {
        var3 = var2[0];
        var4 = var2[1];
    } else {
        const var5 = (ComponentDrag.getBounds() as { method_619: () => unknown }).method_619();
        var3 = var2[0] - (var5 as number[])[0] + (ComponentDrag.getLayer() as { method_2859: () => number }).method_2859();
        var4 = var2[1] - (var5 as number[])[1] + (ComponentDrag.getLayer() as { method_2860: () => number }).method_2860();
    }
    if (!Mouse.method_988()) {
        if (ComponentDrag.method_3265()) {
            method_4879();
            const var6: HookProperties = (var1 as { method_2844: () => HookProperties }).method_2844();
            let var7 = null;
            if (var6 !== undefined) {
                var7 = var6.method_2698();
            }
            if (var7 !== null) {
                let var8 = ComponentDrag.method_3255();
                const var9 = method_4891();
                let var10 = var8;
                let var11 = false;
                while (
                    var10 !== undefined &&
                    var10 !== null &&
                    var9 != null &&
                    (var10 as { method_2788: () => number }).method_2788() !== -1 &&
                    var9 !== ComponentDrag.method_3276()
                ) {
                    if ((var10 as { method_1738: () => unknown }).method_1738() === (var9 as typeof var9 & { method_1738: () => unknown }).method_1738()) {
                        var11 = true;
                        break;
                    }
                    var10 = (
                        field_6194.getStaticComponent as ((
                            arg0: unknown,
                            arg1: unknown
                        ) => ReturnType<typeof field_6194.getStaticComponent>) &
                            typeof field_6194.getStaticComponent
                    )((var10 as { method_2788: () => unknown }).method_2788(), (var10 as { getLayerID: () => unknown }).getLayerID());
                }
                if (var10 !== undefined && var9 !== undefined && var9 !== ComponentDrag.method_3276() && !var11) {
                    var8 = undefined;
                }
                const var12: HookRequest = new HookRequest(
                    var7,
                    (var1 as { method_2412: () => number }).method_2412(),
                    var1,
                    var8,
                    var3,
                    var4,
                    true
                );
                field_6190.field_1654.method_3313(var12);
            }
            if (ComponentDrag.method_3255() !== null && method_4891() !== null) {
                method_4892();
            }
        } else {
            const var13 = ComponentDrag.method_3258();
            const var14: number[] = ComponentDrag.method_3260();
            field_6190.field_3362.method_3368({
                x: (var13[0] as number) + var14[0],
                y: (var13[1] as number) + var14[1]
            });
        }
        ComponentDrag.method_3253(null, null);
        ComponentDrag.method_3254(null);
    } else {
        if (ComponentDrag.method_3262() > (var1 as { method_2837: () => number }).method_2837()) {
            const var15: number[] = ComponentDrag.method_3260();
            const var16 = var2[0] - var15[0];
            const var17 = var2[1] - var15[1];
            const var18 = (var1 as { method_2835: () => unknown }).method_2835();
            if (var16 > (var18 as number) || var16 < -(var18 as number) || var17 > (var18 as number) || var17 < -(var18 as number)) {
                ComponentDrag.method_3266(true);
            }
        }
        const var19: HookProperties = (var1 as { method_2844: () => HookProperties }).method_2844();
        let var20 = null;
        if (var19 !== undefined) {
            var20 = var19.method_2696();
        }
        if (var20 !== null && ComponentDrag.method_3265()) {
            const var21: HookRequest = new HookRequest(
                var20,
                (var1 as { method_2412: () => number }).method_2412(),
                var1,
                undefined,
                var3,
                var4,
                true
            );
            field_6190.field_1654.method_3313(var21);
        }
    }
};

// 822 obf: bootstrap.blk.aF
method_4890 = () => {
    const var1 = ComponentDrag.method_3218();
    const var2 = Mouse.method_989();
    const var3 = ComponentDrag.method_3258();
    const var4 = [var2.x - (var3[0] as number), var2.y - (var3[1] as number)];
    const var5 = ComponentDrag.getBounds();
    const var6 = (var5 as { method_619: () => unknown }).method_619();
    const var7 = (var5 as { method_620: () => unknown }).method_620();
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

// 822 obf: bootstrap.blk.a7
method_4891 = () => {
    let var1 = ComponentDrag.method_3218();
    const var2 = (method_4900 as ((arg0: typeof var1) => ReturnType<typeof method_4900>) & typeof method_4900)(var1);
    if ((var2 as { method_2676: () => unknown }).method_2676()) {
        return ComponentDrag.method_3276();
    }
    const var3 = (var2 as { method_2673: () => unknown }).method_2673();
    if (var3 === 0) {
        return null;
    }
    for (let var4 = 0; var4 < (var3 as number); var4++) {
        var1 = (
            method_4898 as ((arg0: typeof var1, arg1: null) => ReturnType<typeof method_4898>) & typeof method_4898 as ((
                arg0: typeof var1,
                arg1: unknown
            ) => unknown) &
                (((arg0: typeof var1, arg1: null) => ReturnType<typeof method_4898>) & typeof method_4898)
        )(var1, ComponentDrag.method_3252());
        if (var1 === null || var1 === undefined) {
            return ComponentDrag.method_3276();
        }
    }
    return var1;
};

// 822 obf: bootstrap.blk._opf
Object.defineProperty(InterfaceManager, 'method_3366', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        if (field_6211 === null) {
            return;
        }
        const var1 = field_6190.field_2356.method_2343();
        const var2 = var1.method_2087(ClientProt.field_1959);
        (var2 as { packet: { method_864: (arg0: unknown) => void } }).packet.method_864(field_6211.getStaticID());
        (var2 as { packet: { method_880: (arg0: unknown) => void } }).packet.method_880(field_6211.method_1738());
        var1.method_2088(var2 as { packet: unknown });
    }
});

// 822 obf: bootstrap.blk._oph
InterfaceManager.method_3367 = (): void => {
    const var1 = ComponentDrag.method_3218();
    const var2 = ComponentDrag.method_3255();
    if (var1 === null || var2 === null) {
        throw new Error('1406 ');
    }
    const var3 = field_6190.field_2356.method_2343();
    const var4 = var3.method_2087(ClientProt.field_1915);
    (var4 as { packet: { method_862: (arg0: unknown) => void } }).packet.method_862((var2 as { method_2857: () => unknown }).method_2857());
    (var4 as { packet: { method_880: (arg0: unknown) => void } }).packet.method_880((var1 as { method_1738: () => unknown }).method_1738());
    (var4 as { packet: { method_863: (arg0: unknown) => void } }).packet.method_863((var2 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { method_118: (arg0: unknown) => void } }).packet.method_118((var1 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { method_862: (arg0: unknown) => void } }).packet.method_862((var1 as { method_2857: () => unknown }).method_2857());
    (var4 as { packet: { method_881: (arg0: unknown) => void } }).packet.method_881((var2 as { method_1738: () => unknown }).method_1738());
    var3.method_2088(var4 as { packet: unknown });
};
// 822 obf: bootstrap.blk.z
method_4892 = InterfaceManager.method_3367;
