import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { SceneManager } from '../../game/runetek5/scene/SceneManager';
import type { class_108 } from '../../unidentified/class_108';
import type { class_13 } from '../../unidentified/class_13';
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
import type { class_35 } from '../../unidentified/class_35';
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
import { class_117 } from '../../unidentified/class_117';
import { class_180 } from '../../unidentified/class_180';
import { class_141 } from '../../unidentified/class_141';
import { class_54 } from '../../unidentified/class_54';
import { class_155 } from '../../unidentified/class_155';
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

// 789 obf: bootstrap.xs.aQ
let method_4792: (arg0: number) => void;
// 789 obf: bootstrap.xs.aV
let method_4793: () => void;
// 789 obf: bootstrap.xs.aX
let method_4794: (arg0: number, arg1: unknown) => unknown;
// 789 obf: bootstrap.xs.J
let method_4795: (arg0: unknown, arg1: unknown) => unknown;
// 789 obf: bootstrap.xs.aK
let method_4796: () => void;
// 789 obf: bootstrap.xs.aO
let method_4797: () => void;
// 789 obf: bootstrap.xs.aH
let method_4798: (arg0: boolean) => void;
// 789 obf: bootstrap.xs.aL
let method_4799: () => void;
// 789 obf: bootstrap.xs.aJ
let method_4800: (arg0: number) => undefined;
// 789 obf: bootstrap.xs.aG
let method_4801: (
    arg0:
        | {
              // 789 obf: bootstrap._hfh
              getInterfaceID: () => number;

              // 789 obf: bootstrap._hfo
              method_2068: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
) => void;
// 789 obf: bootstrap.xs.ad
let method_4802: (arg0: boolean) => void;
// 789 obf: bootstrap.xs.v
let method_4803: (
    arg0: {
        // 789 obf: bootstrap._kzh
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 789 obf: bootstrap.xs.a8
let method_4804: (
    arg0: {
        method_1072: () => number;
        getCurrentWidth: () => number;
        method_2631: () => number;
        getCurrentHeight: () => number;
        method_2133: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2639: () => unknown;
        method_1713: () => number;
    }[],
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 789 obf: bootstrap.xs.H
let method_4805: (
    arg0: {
        getCurrentWidth: () => unknown;
        getCurrentHeight: () => unknown;
        method_2568: () => number;
        setCurrentWidth: (arg0: unknown) => void;
        getDataWidth: () => unknown;
        method_2570: () => number;
        setCurrentHeight: (arg0: unknown) => void;
        getDataHeight: () => unknown;
        method_2574: () => number;
        method_2576: () => number;
        getAspectRatioheight: () => number;
        method_2614: () => { method_2531: () => unknown };
        method_2285: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 789 obf: bootstrap.xs.c
let method_4806: (
    arg0: {
        method_2566: () => number;
        setCurrentX: (arg0: number) => void;
        getDataX: () => number;
        getCurrentWidth: () => number;
        method_2567: () => number;
        setCurrentY: (arg0: number) => void;
        getDataY: () => number;
        getCurrentHeight: () => number;
    },
    arg1: number,
    arg2: number
) => void;
// 789 obf: bootstrap.xs.f
let method_4807: () => void;
// 789 obf: bootstrap.xs.a6
let method_4808: (arg0: number, arg1: number) => boolean;
// 789 obf: bootstrap.xs.Z
let method_4809: (
    arg0: {
        method_1072: () => number;
        method_2639: () => unknown;
        method_1713: () => number;
        method_2614: () => { method_2524: () => unknown; method_2526: () => unknown };
        method_2285: () => unknown;
        getStaticID: () => number;
        getParentLayerID: () => unknown;
    }[],
    arg1: number
) => void;
// 789 obf: bootstrap.xs.ai
let method_4810: () => undefined;
// 789 obf: bootstrap.xs.s
let method_4811: () => void;
// 789 obf: bootstrap.xs.aA
let method_4812: (arg0: {
    method_2590: () => {
        method_2440: () => unknown[][];
        method_2446: () => unknown;
        method_2448: () => number[];
        method_2442: () => unknown[][];
        method_2444: () => number[];
        method_2447: (arg0: Int32Array) => void;
    };
    method_1713: () => number;
    getStaticID: () => number;
    method_2592: () => string;
    method_2614: () => { method_2473: () => unknown };
    method_2285: () => number;
    method_2123: () => number;
    method_2581: () => number;
    method_2583: () => number;
    method_2589: () => class_117 | undefined;
    method_2611: () => string;
    method_2616: () => unknown;
}) => void;
// 789 obf: bootstrap.xs.m
let method_4813: (
    arg0: {
        method_2614: () => {
            method_2506: () => unknown;
            method_2451: () => boolean;
            method_2534: () => boolean;
            method_2535: (arg0: boolean) => void;
            method_2455: () => unknown;
            method_2457: () => unknown;
            method_2459: () => unknown;
            method_2461: () => unknown;
            method_2532: () => boolean;
            method_2533: (arg0: boolean) => void;
            method_2463: () => unknown;
            method_2465: () => unknown;
            method_2467: () => unknown;
            method_2500: () => unknown;
            method_2536: () => number;
            method_2452: () => boolean;
            method_2489: () => unknown;
            method_2544: () => number;
            method_2491: () => unknown[];
            method_2545: (arg0: number) => void;
            method_2493: () => unknown;
            method_2546: () => number;
            method_2495: () => unknown[];
            method_2547: (arg0: number) => void;
            method_2497: () => unknown;
            method_2548: () => number;
            method_2498: () => unknown[];
            method_2549: (arg0: number) => void;
            method_2477: () => unknown;
            method_2538: () => number;
            method_2479: () => unknown[];
            method_2539: (arg0: number) => void;
            method_2481: () => unknown;
            method_2540: () => number;
            method_2483: () => unknown;
            method_2541: (arg0: number) => void;
            method_2485: () => unknown;
            method_2542: () => number;
            method_2487: () => unknown;
            method_2543: (arg0: number) => void;
            method_2509: () => unknown;
            method_2512: () => unknown;
            method_2514: () => unknown;
            method_2516: () => unknown;
            method_2518: () => unknown;
            method_2522: () => unknown;
            method_2520: () => unknown;
            method_2528: () => unknown;
            method_2537: (arg0: number) => void;
            method_2510: () => unknown;
        };
        method_2285: () => number;
    },
    arg1: number,
    arg2: number,
    arg3: boolean,
    arg4: boolean,
    arg5: boolean,
    arg6: {
        // 789 obf: bootstrap.position
        position: { x: number; y: number };
    }
) => void;
// 789 obf: bootstrap.xs.ab
let method_4814: (
    arg0: {
        method_2578: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_2609: () => number;
        method_1203: (
            arg0: {
                method_2233: () => { field_1129: unknown };
                method_3499: () => unknown;
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_259: {
                    field_928: { method_870: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_510: () => unknown;
                    method_191: () => unknown;
                    method_1333: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1360: number;
                    field_1361: number;
                    method_192: () => unknown;
                    method_927: () => unknown;
                    method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_928: () => unknown;
                };
                field_2371: typeof class_108;
                field_1523: unknown;
                field_1482: typeof GameStateManager;
                clientParameters: { field_2498: { value: unknown }; field_2500: { value: unknown } };
                field_3249: { method_142: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_3757: { method_142: () => unknown; mainDraw: () => unknown };
                getMainState: () => number;
                field_3758: { method_142: (arg0: unknown) => unknown };
                field_1662: { method_150: () => unknown; method_151: () => unknown };
                field_3076: {
                    mainDraw: () => unknown;
                    method_3500: () => number;
                    isOpen: () => boolean;
                    method_444: () => unknown;
                    method_3501: (arg0: unknown) => unknown;
                    method_3540: (arg0: unknown) => unknown;
                };
                field_3812: { method_3541: (arg0: unknown) => unknown };
                field_1707: { method_1788: (arg0: unknown) => unknown; method_3194: (arg0: unknown) => unknown };
                field_2370: { method_2081: () => unknown };
                field_1663: { method_150: () => unknown; method_151: () => unknown };
                sceneManager: { method_1785: () => unknown };
                field_1816: { method_3542: () => unknown };
                field_1815: { method_3543: () => unknown };
                field_3813: { method_3404: () => unknown };
            },
            arg1: number,
            arg2: number
        ) => unknown;
        method_2626: (
            arg0: {
                method_3407: () => unknown;
                method_1781: () => InterfaceList;
                method_3502: () => typeof ComponentPool;
                method_3503: () => number;
                method_3156: () => unknown[];
                method_944: () => number;
                method_3504: () => unknown[];
                method_3505: () => number;
                method_3506: () => void;
                method_3507: () => number;
                method_3207: () => boolean;
                method_3508: () => unknown;
                method_3209: (arg0: number) => undefined;
                method_3190: () => unknown;
                method_3191: (arg0: { getStaticID: unknown; method_1713: unknown }) => void;
                method_2306: () => void;
                method_2655: () => boolean;
                method_3110: () => boolean;
                method_3509: (arg0: boolean) => void;
                method_3041: () => unknown;
                method_3408: (arg0: unknown) => void;
                method_3409: () => { x: unknown; y: unknown; w: unknown; field_218: unknown };
                method_3406: () => boolean;
                method_3510: (arg0: boolean) => void;
                method_3511: (arg0: unknown) => void;
                method_2656: () => boolean;
                method_2657: () => number;
                method_3512: () => number;
                method_3513: () => string | null;
                method_3514: (arg0: string | null) => void;
                method_3515: () => null;
                method_3516: (arg0: unknown) => void;
                method_3517: () => number;
                method_2796: () => unknown;
                method_2797: () => unknown;
                method_2795: () => number;
                method_3133: (arg0: number) => void;
                method_3134: (arg0: number) => void;
                method_3131: (arg0: number) => void;
                method_3518: () => number;
                method_3519: () => number;
                method_3132: (arg0: number) => void;
                method_3520: () => number;
                method_3521: (arg0: { method_2053: unknown; method_2055: unknown }) => void;
                method_3522: () => undefined;
                method_3523: () => undefined;
                method_3524: (arg0: boolean) => void;
                method_3525: () => boolean;
                method_27: (arg0: {
                    method_2233: unknown;
                    method_3499: unknown;
                    js5ResourceProvider: unknown;
                    field_259: unknown;
                    field_2371: unknown;
                    field_1523: unknown;
                    field_1482: unknown;
                    clientParameters: unknown;
                    field_3249: unknown;
                    field_3757: unknown;
                    getMainState: unknown;
                    field_3758: unknown;
                    field_1662: unknown;
                    field_3076: unknown;
                    field_3812: unknown;
                    field_1707: unknown;
                    field_2370: unknown;
                    field_1663: unknown;
                    sceneManager: unknown;
                    field_1816: unknown;
                    field_1815: unknown;
                    field_3813: unknown;
                }) => void;
                method_1923: (arg0: number, arg1: number) => void;
                method_142: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3206: (arg0: number) => void;
                method_3526: () => void;
                method_1782: (arg0: unknown) => void;
                method_3527: () => void;
                method_3205: (arg0: number) => undefined;
                method_3208: (arg0: { method_2068: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3210: (arg0: { getInterfaceID: unknown; method_2068: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3211: (arg0: { method_2068: unknown; method_2069: unknown }, arg1: number) => void;
                method_3528: () => undefined;
                method_3529: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3417: unknown }
                ) => undefined;
                method_3212: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2589: (arg0: { method_1713: unknown; getStaticID: unknown; method_2589: unknown } | undefined) => class_117;
                method_3530: (
                    arg0: { method_2614: unknown; method_2599: unknown; method_1713: unknown; getStaticID: unknown; method_2589: unknown },
                    arg1: unknown
                ) => number;
                method_3531: (arg0: {
                    method_2611: unknown;
                    method_1713: unknown;
                    getStaticID: unknown;
                    method_2589: unknown;
                }) => string | null;
                method_3532: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2631: unknown;
                        getCurrentHeight: unknown;
                        method_2133: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2639: unknown;
                        method_1713: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3533: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2568: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2570: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2574: unknown;
                        method_2576: unknown;
                        getAspectRatioheight: unknown;
                        method_2614: unknown;
                        method_2285: unknown;
                        method_2566: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2567: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3417: unknown }
                ) => void;
                method_3213: (arg0: number) => void;
                method_3189: (
                    arg0: {
                        method_2614: unknown;
                        method_2285: unknown;
                        method_1713: unknown;
                        getStaticID: unknown;
                        method_2123: unknown;
                        method_2581: unknown;
                        method_2583: unknown;
                        method_2589: unknown;
                        method_2611: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_3188: () => undefined;
                method_3410: (
                    arg0: { method_3417: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3534: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2646: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2645: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3535: () => unknown;
                method_3536: () => number;
                method_3537: () => number;
                method_3479: (arg0: number, arg1: number, arg2: unknown) => void;
                method_3480: () => { texture: unknown; width: unknown; height: unknown; field_320: unknown; field_322: unknown };
                method_3193: (
                    arg0: {
                        method_2614: unknown;
                        method_2285: unknown;
                        method_2616: unknown;
                        method_2123: unknown;
                        method_1713: unknown;
                        getStaticID: unknown;
                        method_2589: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3538: (
                    arg0: { method_2603: unknown; method_1713: unknown; getStaticID: unknown; method_2589: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_3192: () => undefined;
                method_3539: () => void;
            },
            arg1: {
                method_2233: () => { field_1129: unknown };
                method_3499: () => unknown;
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_259: {
                    field_928: { method_870: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_510: () => unknown;
                    method_191: () => unknown;
                    method_1333: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1360: number;
                    field_1361: number;
                    method_192: () => unknown;
                    method_927: () => unknown;
                    method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_928: () => unknown;
                };
                field_2371: typeof class_108;
                field_1523: unknown;
                field_1482: typeof GameStateManager;
                clientParameters: { field_2498: { value: unknown }; field_2500: { value: unknown } };
                field_3249: { method_142: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_3757: { method_142: () => unknown; mainDraw: () => unknown };
                getMainState: () => number;
                field_3758: { method_142: (arg0: unknown) => unknown };
                field_1662: { method_150: () => unknown; method_151: () => unknown };
                field_3076: {
                    mainDraw: () => unknown;
                    method_3500: () => number;
                    isOpen: () => boolean;
                    method_444: () => unknown;
                    method_3501: (arg0: unknown) => unknown;
                    method_3540: (arg0: unknown) => unknown;
                };
                field_3812: { method_3541: (arg0: unknown) => unknown };
                field_1707: { method_1788: (arg0: unknown) => unknown; method_3194: (arg0: unknown) => unknown };
                field_2370: { method_2081: () => unknown };
                field_1663: { method_150: () => unknown; method_151: () => unknown };
                sceneManager: { method_1785: () => unknown };
                field_1816: { method_3542: () => unknown };
                field_1815: { method_3543: () => unknown };
                field_3813: { method_3404: () => unknown };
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
// 789 obf: bootstrap.xs.U
let method_4815: (
    arg0: {
        // 789 obf: bootstrap._hjx
        method_2614: () => { method_2502: () => unknown };

        // 789 obf: bootstrap._gdz
        method_2285: () => number;

        // 789 obf: bootstrap._hkb
        method_2616: () => unknown;

        // 789 obf: bootstrap._hkq
        method_2123: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => number;

        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hif
        method_2589: () => class_117 | undefined;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: number,
    arg4: string
) => undefined;
// 789 obf: bootstrap.xs.aF
let method_4816: (
    arg0: {
        method_2082: (arg0: unknown) => { packet: { method_329: (arg0: unknown) => void; method_347: (arg0: unknown) => void } };
        method_2083: (arg0: { packet: { method_329: (arg0: number) => void; method_347: (arg0: number) => void } }) => void;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
) => void;
// 789 obf: bootstrap.xs.af
let method_4817: (
    arg0: {
        method_2082: (arg0: unknown) => {
            packet: {
                method_187: (arg0: number) => void;
                method_287: (arg0: { length: unknown }) => void;
                method_186: (arg0: unknown) => void;
                method_319: (arg0: number) => void;
                method_347: (arg0: unknown) => void;
            };
        };
        method_2083: (arg0: {
            packet: {
                method_187: (arg0: number) => void;
                method_287: (arg0: { length: unknown }) => void;
                method_186: (arg0: number) => void;
                method_319: (arg0: number) => void;
                method_347: (arg0: number) => void;
            };
        }) => void;
    },
    arg1: number,
    arg2: unknown,
    arg3: unknown,
    arg4: {
        // 789 obf: bootstrap.length
        length: number;
    }
) => void;
// 789 obf: bootstrap.xs.P
let method_4818: (
    arg0: {
        // 789 obf: bootstrap._hje
        method_2603: () => unknown;

        // 789 obf: bootstrap._hfk
        method_1713: () => number;

        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hif
        method_2589: () => class_117 | undefined;
    },
    arg1: number,
    arg2: number,
    arg3: { method_3417: () => unknown } | null
) => undefined;
// 789 obf: bootstrap.xs.am
let method_4819: () => void;
// 789 obf: bootstrap.xs.aq
let method_4820: () => number[];
// 789 obf: bootstrap.xs.a2
let method_4821: () => unknown;
// 789 obf: bootstrap.xs.M
let method_4822: () => void;

// Candidate method: _ogp = resetInterfaceAnimations
// Candidate method: _oid = resumePauseButton

// 789 obf: bootstrap.xs.an
let field_6178: {
    // 789 obf: bootstrap._cki
    method_2233: () => { field_1129: { getValue: () => unknown } };

    // 789 obf: bootstrap._ckl
    method_3499: () => unknown;
    // 789 obf: bootstrap._bk
    js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => unknown };
    // 789 obf: bootstrap._bj
    field_259: {
        field_928: { method_870: () => void };
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_193: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_510: () => void;
        method_191: () => void;
        method_1333: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        field_1360: number;
        field_1361: number;
        method_192: () => void;
        method_927: () => void;
        method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_928: () => void;
    };
    // 789 obf: bootstrap._cmp
    field_2371: typeof class_108;
    // 789 obf: bootstrap._ih
    field_1523: unknown;
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2498: { value: { id: number } }; field_2500: { value: unknown } };
    // 789 obf: bootstrap._cnw
    field_3249: typeof RS2ClientConsole;
    // 789 obf: bootstrap._cny
    field_3757: typeof ClientDebugOverlay;

    // 789 obf: bootstrap._cjz
    getMainState: () => number;
    // 789 obf: bootstrap._ckt
    field_3758: typeof EntityOverlay;
    // 789 obf: bootstrap._oc
    field_1662: typeof NPCList;
    // 789 obf: bootstrap._cmv
    field_3076: {
        mainDraw: () => void;
        method_3500: () => number;
        isOpen: () => unknown;
        method_444: () => void;
        method_3501: (arg0: {
            method_2578: () => unknown;
            method_1072: () => number;
            method_2564: () => unknown;
            method_2613: () => unknown;
            method_2627: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            getCurrentWidth: () => number;
            getCurrentHeight: () => number;
            opKeyEnabled: () => unknown;
            method_3074: () => boolean;
            method_2587: () => number;
            method_3080: () => number;
            method_2123: () => number;
            method_3092: () => number;
            method_3063: () => unknown;
            method_3061: () => number;
            method_2585: () => unknown;
            method_2579: () => number;
            method_2628: (
                arg0: {
                    method_3407: unknown;
                    method_1781: unknown;
                    method_3502: unknown;
                    method_3503: unknown;
                    method_3156: unknown;
                    method_944: unknown;
                    method_3504: unknown;
                    method_3505: unknown;
                    method_3506: unknown;
                    method_3507: unknown;
                    method_3207: unknown;
                    method_3508: unknown;
                    method_3209: unknown;
                    method_3190: unknown;
                    method_3191: unknown;
                    method_2306: unknown;
                    method_2655: unknown;
                    method_3110: unknown;
                    method_3509: unknown;
                    method_3041: unknown;
                    method_3408: unknown;
                    method_3409: unknown;
                    method_3406: unknown;
                    method_3510: unknown;
                    method_3511: unknown;
                    method_2656: unknown;
                    method_2657: unknown;
                    method_3512: unknown;
                    method_3513: unknown;
                    method_3514: unknown;
                    method_3515: unknown;
                    method_3516: unknown;
                    method_3517: unknown;
                    method_2796: unknown;
                    method_2797: unknown;
                    method_2795: unknown;
                    method_3133: unknown;
                    method_3134: unknown;
                    method_3131: unknown;
                    method_3518: unknown;
                    method_3519: unknown;
                    method_3132: unknown;
                    method_3520: unknown;
                    method_3521: unknown;
                    method_3522: unknown;
                    method_3523: unknown;
                    method_3524: unknown;
                    method_3525: unknown;
                    method_27: unknown;
                    method_1923: unknown;
                    method_142: unknown;
                    mainDraw: unknown;
                    method_3206: unknown;
                    method_3526: unknown;
                    method_1782: unknown;
                    method_3527: unknown;
                    method_3205: unknown;
                    method_3208: unknown;
                    method_3210: unknown;
                    method_3211: unknown;
                    method_3528: unknown;
                    method_3529: unknown;
                    method_3212: unknown;
                    method_2589: unknown;
                    method_3530: unknown;
                    method_3531: unknown;
                    method_3532: unknown;
                    method_3533: unknown;
                    method_3213: unknown;
                    method_3189: unknown;
                    method_3188: unknown;
                    method_3410: unknown;
                    method_3534: unknown;
                    method_2646: unknown;
                    method_2645: unknown;
                    method_3535: unknown;
                    method_3536: unknown;
                    method_3537: unknown;
                    method_3479: unknown;
                    method_3480: unknown;
                    method_3193: unknown;
                    method_3538: unknown;
                    method_3192: unknown;
                    method_3539: unknown;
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
            method_2625: () => number;
            method_2134: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2639: () => unknown;
            method_1713: () => number;
            method_2590: () => {
                method_2440: unknown;
                method_2446: unknown;
                method_2448: unknown;
                method_2442: unknown;
                method_2444: unknown;
                method_2447: unknown;
            };
            getStaticID: () => unknown;
            method_2592: () => unknown;
            method_2614: () => { method_2473: unknown };
            method_2285: () => unknown;
            method_2581: () => number;
            method_2583: () => number;
            method_2589: () => unknown;
            method_2611: () => string;
            method_2603: () => unknown;
            method_2616: () => unknown;
        }) => void;
        method_3540: (arg0: number[]) => void;
    };
    // 789 obf: bootstrap._clf
    field_3812: { method_3541: (arg0: unknown) => void };
    // 789 obf: bootstrap._oe
    field_1707: {
        method_1788: (arg0: unknown) => void;
        method_3194: (
            arg0: { method_3178: () => unknown; method_3179: () => { getStaticID: unknown; method_2068: unknown } } | HookRequest
        ) => void;
    };
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2081: () =>
            | { method_2082: (arg0: unknown) => unknown; method_2083: (arg0: unknown) => void }
            | { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void };
    };
    // 789 obf: bootstrap._cms
    field_1663: typeof PlayerList;
    // 789 obf: bootstrap._ckr
    sceneManager: { method_1785: () => unknown };
    // 789 obf: bootstrap._clt
    field_1816: typeof ChatHistory;
    // 789 obf: bootstrap._cmd
    field_1815: typeof RelationshipManager;
    // 789 obf: bootstrap._cmi
    field_3813: typeof class_13;
};
// 789 obf: bootstrap.xs.i
let field_6179: {
    // 789 obf: bootstrap._brn
    method_870: () => void;
};
// 789 obf: bootstrap.xs.g
let field_6180: typeof class_108;
// 789 obf: bootstrap.xs.k
let field_6181: unknown;

// 789 obf: bootstrap.xs.y
let field_6182: InterfaceList;

// 789 obf: bootstrap.xs.R
const field_6183 = ComponentPool;

// 789 obf: bootstrap.xs.aZ
let field_6184 = 0;

// 789 obf: bootstrap.xs.V
const field_6185 = new Array<unknown>(10);

// 789 obf: bootstrap.xs.aM
let field_6186 = 0;

// 789 obf: bootstrap.xs.ae
const field_6187 = new Array<{ keyChar: number; keyCode: unknown }>(10);

// 789 obf: bootstrap.xs.D
let field_6188 = 0;

// 789 obf: bootstrap.xs.aR
const field_6189 = 1;
// 789 obf: bootstrap.xs.aU
const field_6190 = 2;
// 789 obf: bootstrap.xs.N
const field_6191 = 4;
// 789 obf: bootstrap.xs.b
const field_6192 = 8;
// 789 obf: bootstrap.xs.e
let field_6193 = -1;
let field_6194 = -1;
// 789 obf: bootstrap.xs.r
let field_6195 = -1;

// 789 obf: bootstrap.xs.A
let field_6196: {
    // 789 obf: bootstrap._kzh
    getTopLevelComponents: () => unknown;

    // 789 obf: bootstrap._hfh
    getInterfaceID: () => unknown;
} | null = null;

// 789 obf: bootstrap.xs.Y
const field_6197: Record<number, undefined> = {};

// 789 obf: bootstrap.xs.u
const field_6198: Record<number, class_117[]> = {};
// 789 obf: bootstrap.xs.ax
let field_6199: {
    // 789 obf: bootstrap._hfl
    getStaticID: () => number;

    // 789 obf: bootstrap._hfk
    method_1713: () => number;
} | null = null;

// 789 obf: bootstrap.xs.j
let field_6200 = false;

// 789 obf: bootstrap.xs.O
let field_6201 = true;

// 789 obf: bootstrap.xs.a1
let field_6202: unknown;

// 789 obf: bootstrap.xs.av
const field_6203 = {
    // 789 obf: bootstrap.xs.x
    x: 0,
    // 789 obf: bootstrap.xs.y
    y: 0,
    // 789 obf: bootstrap.xs.w
    w: 0,
    // 789 obf: bootstrap.xs._bww
    field_218: 0
};

// 789 obf: bootstrap.xs.aa
let field_6204 = true;

// 789 obf: bootstrap.xs.ap
const field_6205 = new ArrayQueue(false);

// 789 obf: bootstrap.xs.T
const field_6206 = new ArrayQueue<HookRequest>(false);
// 789 obf: bootstrap.xs.aj
const field_6207 = new ArrayQueue<HookRequest>(false);
// 789 obf: bootstrap.xs.x
let field_6208 = false;

// 789 obf: bootstrap.xs.aW
let field_6209 = 0;

// 789 obf: bootstrap.xs.K
let field_6210 = -1;

// 789 obf: bootstrap.xs.h
let field_6211: string | null = null;

// 789 obf: bootstrap.xs.q
let field_6212: {} | null = null;

// 789 obf: bootstrap.xs.t
let field_6213 = -1;

// 789 obf: bootstrap.xs.Q
let field_6214: unknown;

// 789 obf: bootstrap.xs.a4
let field_6215: unknown;

// 789 obf: bootstrap.xs.F
let field_6216: number;

// 789 obf: bootstrap.xs.aE
let field_6217 = -1;
let field_6218 = -1;

// 789 obf: bootstrap.xs.aT
let field_6219 = -1;

// 789 obf: bootstrap.xs.a0
let field_6220 = -1;

// 789 obf: bootstrap.xs.z
let field_6221 = -1;

// 789 obf: bootstrap.xs.L
let field_6222 = -1;

// 789 mapped synthetic binding
const cursorRenderer = new GameCursor();

// 789 obf: bootstrap.xs.S
const method_4823 = (arg0: number): void => {
    const enabled = field_6178.method_2233().field_1129.getValue() === CustomCursorsOption.field_719;
    cursorRenderer.update(
        field_6178.method_3499() as HTMLCanvasElement,
        enabled ? arg0 : -1,
        (id: unknown) => {
            const file = field_6178.js5ResourceProvider.getFile(Js5Archive.JS5_CONFIG, 33, id, Js5FetchPriority.COPY, Priority.HIGH);
            return file == null ? file : GameCursor.decodeConfig(file as { g1(): number; gSmart2or4null(): number });
        },
        (spriteId: unknown) => {
            const file = field_6178.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, spriteId, 0, Js5FetchPriority.COPY, Priority.HIGH);
            return file == null ? file : RAWDecoder.loadSprite(file as Packet);
        }
    );
    field_6222 = arg0;
};
// 789 obf: bootstrap.xs.au
let field_6223: MiniMap | undefined = undefined;

// 789 obf: bootstrap.xs.n
let field_6224 = false;

// 789 obf: bootstrap.xs.aQ
method_4792 = (arg0: number): void => {
    field_6195 = arg0;
    field_6196 = null;
};

// 789 obf: bootstrap.xs.aV
method_4793 = (): void => {
    if (field_6195 !== -1) {
        field_6195 = -1;
        field_6182.method_1806(field_6195, field_6183);
        field_6196 = null;
    }
    for (const var1 in field_6197) {
        const var2 = field_6197[var1];
        if (var2 !== undefined) {
            method_4801(var2, true, false);
        }
    }
    field_6199 = null;
};

// 789 obf: bootstrap.xs.aN
const method_4825 = (arg0: unknown): void => {
    field_6178.field_3812.method_3541(arg0);
};

// 789 obf: bootstrap.xs.aS
let field_6226: typeof field_6182.method_3471 | undefined = undefined;
// 789 obf: bootstrap.xs.aY
let field_6227: typeof field_6182.method_3472 | undefined = undefined;

// 789 obf: bootstrap.xs.aX
method_4794 = (arg0: number, arg1: unknown) => {
    let var1 = undefined;
    const selector = arg0;
    if (selector === ComponentType.field_2245) {
        var1 = ClientLayer;
    } else if (selector === ComponentType.field_2246) {
        var1 = ClientRectangle;
    } else if (selector === ComponentType.field_2247) {
        var1 = ClientText;
    } else if (selector === ComponentType.field_2248) {
        var1 = class_141;
    } else if (selector === ComponentType.field_2249) {
        var1 = class_155;
    } else if (selector === ComponentType.field_675) {
        var1 = ClientLine;
    }
    const selector2 = arg1;
    if (selector2 === ComponentClientCode.field_3060) {
        if (arg0 !== ComponentType.field_2245) {
            throw new Error('1089 ' + arg0);
        }
        var1 = class_180;
    } else if (selector2 === ComponentClientCode.field_3061) {
        if (arg0 !== ComponentType.field_2248) {
            throw new Error('1090 ' + arg0);
        }
        var1 = ClientComponentCompass;
    } else if (selector2 === ComponentClientCode.field_3063) {
        if (arg0 !== ComponentType.field_2245) {
            throw new Error('1091 ' + arg0);
        }
        var1 = ClientComponentWorldMapOverview;
    } else if (selector2 === ComponentClientCode.field_3068) {
        if (arg0 !== ComponentType.field_2245) {
            throw new Error('1092 ' + arg0);
        }
        var1 = ClientComponentColourChooserHue;
    } else if (selector2 === ComponentClientCode.field_3069) {
        if (arg0 !== ComponentType.field_2245) {
            throw new Error('1093 ' + arg0);
        }
        var1 = ClientComponentColourChooserSaturationValue;
    }
    return var1 ?? field_6226!(arg0, arg1);
};

// 789 obf: bootstrap.xs.J
method_4795 = (arg0: unknown, arg1: unknown) => {
    let var1 = undefined;
    const selector3 = arg1;
    if (selector3 === ComponentClientCode.field_3064 || selector3 === ComponentClientCode.field_3059) {
        var1 = ClientComponentScene;
    } else if (selector3 === ComponentClientCode.field_3065) {
        var1 = class_54;
    } else if (selector3 === ComponentClientCode.field_3066) {
        var1 = ClientComponentMouseOverText;
    }
    return var1 ?? (field_6227 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => unknown) & typeof field_6227)(arg0, arg1);
};

// 789 obf: bootstrap.xs.aK
method_4796 = (): void => {
    if (field_6226 === undefined) {
        field_6226 = field_6182.method_3471;
        field_6182.method_3471 = method_4794 as (arg0: number, arg1: unknown) => undefined;
    }
    if (field_6227 === undefined) {
        field_6227 = field_6182.method_3472;
        field_6182.method_3472 = method_4795 as (arg0: unknown, arg1: unknown) => undefined;
    }
};

// 789 obf: bootstrap.xs.aO
method_4797 = (): void => {
    field_6184 = Mouse.method_724() / -120;
    field_6186 = 0;
    while (Keyboard.method_941() !== null) {
        field_6185[field_6186++] = Keyboard.method_941();
        Keyboard.method_942();
    }
    field_6188 = 0;
    while (Keyboard.peekKeyPress() !== null) {
        field_6187[field_6188++] = Keyboard.peekKeyPress()!;
        Keyboard.method_943();
    }
};

// 789 obf: bootstrap.xs.aH
method_4798 = (arg0: boolean) => {
    if (field_6195 === -1 || field_6183.method_3476() !== 0) {
        if (field_6183.method_3476() !== 0) {
            field_6183.method_138();
        }
        return;
    }
    field_6196 = field_6182.method_1789(field_6195, false, method_4825) as {
        // 789 obf: bootstrap._kzh
        getTopLevelComponents: () => unknown;

        // 789 obf: bootstrap._hfh
        getInterfaceID: () => unknown;
    } | null;
    if (field_6196 !== null) {
        method_4802(arg0);
        field_6178.field_1707.method_1788(field_6195);
    }
};

// 789 obf: bootstrap.xs.aL
method_4799 = () => {
    for (const var1 in field_6197) {
        const var2 = field_6197[var1];
        if (var2 !== undefined && !(var2 as { method_2051: () => unknown }).method_2051()) {
            const var3 = (
                field_6182.method_1789 as ((arg0: unknown, arg1: boolean) => { method_135: (arg0: unknown) => void } | null) &
                    typeof field_6182.method_1789
            )((var2 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
            if (var3 === null) {
                return;
            } else {
                const var4 = (
                    field_6182.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6182.getStaticComponent>) &
                        typeof field_6182.getStaticComponent
                )((var2 as { method_2068: () => unknown }).method_2068());
                if (var4 === null) {
                    return;
                }
                (var2 as { method_2067: (arg0: boolean) => void }).method_2067(true);
                const var5 = (var2 as { method_2071: () => unknown }).method_2071();
                method_4800((var2 as { getInterfaceID: () => number }).getInterfaceID());
                field_6199 = null;
                (method_4803 as ((arg0: typeof var3, arg1: unknown, arg2: unknown, arg3: typeof var5) => void) & typeof method_4803)(
                    var3,
                    (var4 as typeof var4 & { getCurrentWidth: () => number }).getCurrentWidth(),
                    (var4 as typeof var4 & { getCurrentHeight: () => number }).getCurrentHeight(),
                    var5
                );
                if (!var5) {
                    field_6178.field_1707.method_1788((var2 as { getInterfaceID: () => unknown }).getInterfaceID());
                }
                if (!var5 && field_6196 !== null) {
                    method_4808(field_6195, 1);
                }
            }
        }
    }
};

// 789 obf: bootstrap.xs.a7
// 789 obf: bootstrap.xs
export class InterfaceManager {
    private constructor() {}

    // 789 obf: bootstrap.xs._odr
    static method_3407(): unknown {
        return field_6181;
    }

    // 789 obf: bootstrap.xs._ods
    static method_1781(): InterfaceList {
        return field_6182;
    }

    // 789 obf: bootstrap.xs._odu
    static method_3502(): typeof ComponentPool {
        return field_6183;
    }

    // 789 obf: bootstrap.xs._odw
    static method_3503(): number {
        return field_6184;
    }

    // 789 obf: bootstrap.xs._ody
    static method_3156(): unknown[] {
        return field_6185;
    }

    // 789 obf: bootstrap.xs._etj
    static method_944(): number {
        return field_6186;
    }

    // 789 obf: bootstrap.xs._oea
    static method_3504(): { keyChar: number; keyCode: unknown }[] {
        return field_6187;
    }

    // 789 obf: bootstrap.xs._oec
    static method_3505(): number {
        return field_6188;
    }

    // 789 obf: bootstrap.xs._oed
    static method_3506(): void {
        field_6186 = 0;
        field_6188 = 0;
    }

    // 789 obf: bootstrap.xs._oee
    static method_3507(): number {
        return field_6195;
    }

    // 789 obf: bootstrap.xs._oef
    static method_3207(): boolean {
        return field_6196 !== null;
    }

    // 789 obf: bootstrap.xs._oeh
    static method_3508(): unknown {
        return field_6197;
    }

    // 789 obf: bootstrap.xs._oej
    static method_3209(arg0: number): undefined {
        return field_6197[arg0];
    }

    // 789 obf: bootstrap.xs._oek
    static method_3190(): { getStaticID: () => number; method_1713: () => number } | null {
        return field_6199;
    }

    // 789 obf: bootstrap.xs._oel
    static method_3191(arg0: {
        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => number;
    }): void {
        field_6199 = arg0;
    }

    // 789 obf: bootstrap.xs._oem
    static method_2306(): void {
        field_6200 = true;
    }

    // 789 obf: bootstrap.xs._oen
    static method_2655(): boolean {
        const var1 = field_6200;
        field_6200 = false;
        return var1;
    }

    // 789 obf: bootstrap.xs._oep
    static method_3110(): boolean {
        return field_6201;
    }

    // 789 obf: bootstrap.xs._oeq
    static method_3509(arg0: boolean): void {
        field_6201 = arg0;
    }

    // 789 obf: bootstrap.xs._oer
    static method_3041(): unknown {
        return field_6202;
    }

    // 789 obf: bootstrap.xs._oes
    static method_3408(arg0: unknown): void {
        field_6202 = arg0;
    }

    // 789 obf: bootstrap.xs._oet
    static method_3409(): { x: number; y: number; w: number; field_218: number } {
        return field_6203;
    }

    // 789 obf: bootstrap.xs._oev
    static method_3406(): boolean {
        return field_6204;
    }

    // 789 obf: bootstrap.xs._oex
    static method_3510(arg0: boolean): void {
        field_6204 = arg0;
    }

    // 789 obf: bootstrap.xs._oez
    static method_3511(arg0: unknown): void {
        field_6205.method_1388(arg0);
    }

    // 789 obf: bootstrap.xs._ofa
    static method_2656(): boolean {
        return field_6208;
    }

    // 789 obf: bootstrap.xs._ofb
    static method_2657(): number {
        return field_6209;
    }

    // 789 obf: bootstrap.xs._ofc
    static method_3512(): number {
        return field_6210;
    }

    // 789 obf: bootstrap.xs._ofd
    static method_3513(): string | null {
        return field_6211;
    }

    // 789 obf: bootstrap.xs._ofe
    static method_3514(arg0: string | null): void {
        field_6211 = arg0;
    }

    // 789 obf: bootstrap.xs._ofh
    static method_3515(): {} | null {
        return field_6212;
    }

    // 789 obf: bootstrap.xs._ofj
    static method_3516(arg0: unknown): void {
        field_6212 = arg0!;
    }

    // 789 obf: bootstrap.xs._ofl
    static method_3517(): number {
        return field_6213;
    }

    // 789 obf: bootstrap.xs._ofm
    static method_2796(): unknown {
        return field_6214;
    }

    // 789 obf: bootstrap.xs._ofn
    static method_2797(): unknown {
        return field_6215;
    }

    // 789 obf: bootstrap.xs._ofo
    static method_2795(): number {
        return field_6216;
    }

    // 789 obf: bootstrap.xs._ofq
    static method_3133(arg0: number): void {
        field_6217 = arg0;
    }

    // 789 obf: bootstrap.xs._ofr
    static method_3134(arg0: number): void {
        field_6218 = arg0;
    }

    // 789 obf: bootstrap.xs._ofs
    static method_3131(arg0: number): void {
        field_6219 = arg0;
    }

    // 789 obf: bootstrap.xs._ofu
    static method_3518(): number {
        return field_6220;
    }

    // 789 obf: bootstrap.xs._ofw
    static method_3519(): number {
        return field_6221;
    }

    // 789 obf: bootstrap.xs._ofx
    static method_3132(arg0: number): void {
        field_6221 = arg0;
    }

    // 789 obf: bootstrap.xs._ofz
    static method_3520(): number {
        return field_6222;
    }

    // 789 obf: bootstrap.xs._ogb
    static method_3521(arg0: MiniMap): void {
        field_6223 = arg0;
    }

    // 789 obf: bootstrap.xs._ogd
    static method_3522(): unknown {
        return field_6223?.method_2053();
    }

    // 789 obf: bootstrap.xs._oge
    static method_3523(): unknown {
        return field_6223?.method_2055();
    }

    // 789 obf: bootstrap.xs._ogg
    static method_3524(arg0: boolean): void {
        field_6224 = arg0;
    }

    // 789 obf: bootstrap.xs._ogh
    static method_3525(): boolean {
        return field_6224;
    }

    // 789 obf: bootstrap.xs._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cki
        method_2233: () => { field_1129: { getValue: () => unknown } };

        // 789 obf: bootstrap._ckl
        method_3499: () => unknown;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => unknown };
        // 789 obf: bootstrap._bj
        field_259: {
            field_928: { method_870: () => void };
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_193: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_510: () => void;
            method_191: () => void;
            method_1333: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            field_1360: number;
            field_1361: number;
            method_192: () => void;
            method_927: () => void;
            method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (
                arg0: {
                    getWidth: () => number;
                    getHeight: () => number;
                    method_167: () => void;
                    method_166: () => void;
                    method_518: () => unknown;
                } | null
            ) => void;
            method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_928: () => void;
        };
        // 789 obf: bootstrap._cmp
        field_2371: typeof class_108;
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_2498: { value: { id: number } }; field_2500: { value: unknown } };
        // 789 obf: bootstrap._cnw
        field_3249: typeof RS2ClientConsole;
        // 789 obf: bootstrap._cny
        field_3757: typeof ClientDebugOverlay;

        // 789 obf: bootstrap._cjz
        getMainState: () => number;
        // 789 obf: bootstrap._ckt
        field_3758: typeof EntityOverlay;
        // 789 obf: bootstrap._oc
        field_1662: typeof NPCList;
        // 789 obf: bootstrap._cmv
        field_3076: {
            mainDraw: () => void;
            method_3500: () => number;
            isOpen: () => unknown;
            method_444: () => void;
            method_3501: (arg0: {
                method_2578: () => unknown;
                method_1072: () => number;
                method_2564: () => unknown;
                method_2613: () => unknown;
                method_2627: () => boolean;
                getCurrentX: () => number;
                getCurrentY: () => number;
                getCurrentWidth: () => number;
                getCurrentHeight: () => number;
                opKeyEnabled: () => unknown;
                method_3074: () => boolean;
                method_2587: () => number;
                method_3080: () => number;
                method_2123: () => number;
                method_3092: () => number;
                method_3063: () => unknown;
                method_3061: () => number;
                method_2585: () => unknown;
                method_2579: () => number;
                method_2628: (
                    arg0: {
                        method_3407: unknown;
                        method_1781: unknown;
                        method_3502: unknown;
                        method_3503: unknown;
                        method_3156: unknown;
                        method_944: unknown;
                        method_3504: unknown;
                        method_3505: unknown;
                        method_3506: unknown;
                        method_3507: unknown;
                        method_3207: unknown;
                        method_3508: unknown;
                        method_3209: unknown;
                        method_3190: unknown;
                        method_3191: unknown;
                        method_2306: unknown;
                        method_2655: unknown;
                        method_3110: unknown;
                        method_3509: unknown;
                        method_3041: unknown;
                        method_3408: unknown;
                        method_3409: unknown;
                        method_3406: unknown;
                        method_3510: unknown;
                        method_3511: unknown;
                        method_2656: unknown;
                        method_2657: unknown;
                        method_3512: unknown;
                        method_3513: unknown;
                        method_3514: unknown;
                        method_3515: unknown;
                        method_3516: unknown;
                        method_3517: unknown;
                        method_2796: unknown;
                        method_2797: unknown;
                        method_2795: unknown;
                        method_3133: unknown;
                        method_3134: unknown;
                        method_3131: unknown;
                        method_3518: unknown;
                        method_3519: unknown;
                        method_3132: unknown;
                        method_3520: unknown;
                        method_3521: unknown;
                        method_3522: unknown;
                        method_3523: unknown;
                        method_3524: unknown;
                        method_3525: unknown;
                        method_27: unknown;
                        method_1923: unknown;
                        method_142: unknown;
                        mainDraw: unknown;
                        method_3206: unknown;
                        method_3526: unknown;
                        method_1782: unknown;
                        method_3527: unknown;
                        method_3205: unknown;
                        method_3208: unknown;
                        method_3210: unknown;
                        method_3211: unknown;
                        method_3528: unknown;
                        method_3529: unknown;
                        method_3212: unknown;
                        method_2589: unknown;
                        method_3530: unknown;
                        method_3531: unknown;
                        method_3532: unknown;
                        method_3533: unknown;
                        method_3213: unknown;
                        method_3189: unknown;
                        method_3188: unknown;
                        method_3410: unknown;
                        method_3534: unknown;
                        method_2646: unknown;
                        method_2645: unknown;
                        method_3535: unknown;
                        method_3536: unknown;
                        method_3537: unknown;
                        method_3479: unknown;
                        method_3480: unknown;
                        method_3193: unknown;
                        method_3538: unknown;
                        method_3192: unknown;
                        method_3539: unknown;
                    },
                    arg1: {
                        method_2233: unknown;
                        method_3499: unknown;
                        js5ResourceProvider: unknown;
                        field_259: unknown;
                        field_2371: unknown;
                        field_1523: unknown;
                        field_1482: unknown;
                        clientParameters: unknown;
                        field_3249: unknown;
                        field_3757: unknown;
                        getMainState: unknown;
                        field_3758: unknown;
                        field_1662: unknown;
                        field_3076: unknown;
                        field_3812: unknown;
                        field_1707: unknown;
                        field_2370: unknown;
                        field_1663: unknown;
                        sceneManager: unknown;
                        field_1816: unknown;
                        field_1815: unknown;
                        field_3813: unknown;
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
                method_2625: () => number;
                method_2134: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_2639: () => unknown;
                method_1713: () => number;
                method_2590: () => {
                    method_2440: unknown;
                    method_2446: unknown;
                    method_2448: unknown;
                    method_2442: unknown;
                    method_2444: unknown;
                    method_2447: unknown;
                };
                getStaticID: () => unknown;
                method_2592: () => unknown;
                method_2614: () => { method_2473: unknown };
                method_2285: () => unknown;
                method_2581: () => number;
                method_2583: () => number;
                method_2589: () => unknown;
                method_2611: () => string;
                method_2603: () => unknown;
                method_2616: () => unknown;
            }) => void;
            method_3540: (arg0: number[]) => void;
        };
        // 789 obf: bootstrap._clf
        field_3812: { method_3541: (arg0: unknown) => void };
        // 789 obf: bootstrap._oe
        field_1707: {
            method_1788: (arg0: unknown) => void;
            method_3194: (
                arg0: { method_3178: () => unknown; method_3179: () => { getStaticID: unknown; method_2068: unknown } } | HookRequest
            ) => void;
        };
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2081: () =>
                | { method_2082: (arg0: unknown) => unknown; method_2083: (arg0: unknown) => void }
                | { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void };
        };
        // 789 obf: bootstrap._cms
        field_1663: typeof PlayerList;
        // 789 obf: bootstrap._ckr
        sceneManager: typeof SceneManager;
        // 789 obf: bootstrap._clt
        field_1816: typeof ChatHistory;
        // 789 obf: bootstrap._cmd
        field_1815: typeof RelationshipManager;
        // 789 obf: bootstrap._cmi
        field_3813: typeof class_13;
    }): void {
        cursorRenderer.destroy();
        field_6222 = -1;
        field_6178 = arg0;
        field_6179 = field_6178.field_259.field_928;
        field_6180 = field_6178.field_2371;
        field_6182 = new InterfaceList({
            js5ResourceProvider: field_6178.js5ResourceProvider,
            field_1523: field_6178.field_1523
        });
        method_4796();
        field_6183.method_27(method_4794, method_4795);
    }

    // 789 obf: bootstrap.xs._cav
    static method_1923(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            method_4793();
            const var1 = (
                field_6178.field_1482.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_2783: () => number } | { getLoginInterface: () => unknown }
                ) & { getLoginInterface: () => unknown }
            ).getLoginInterface();
            (method_4792 as ((arg0: typeof var1) => void) & typeof method_4792)(var1);
        } else if (arg1 === ClientState.field_2239) {
            method_4793();
            const var2 = (
                field_6178.field_1482.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_2783: () => number } | { getLoginInterface: () => unknown }
                ) & { method_2783: () => unknown }
            ).method_2783();
            (method_4792 as ((arg0: typeof var2) => void) & typeof method_4792)(var2);
        } else if (arg1 === ClientState.field_2241) {
            if (arg0 !== ClientState.field_2242) {
                method_4793();
            }
        } else if (arg1 === ClientState.field_939) {
            MessageBox.method_929(MessageBox.field_929, LocalisedText.field_939[field_6178.clientParameters.field_2498.value.id]);
        } else if (arg1 === ClientState.field_2242) {
            MessageBox.method_929(
                MessageBox.field_929,
                LocalisedText.field_2862[field_6178.clientParameters.field_2498.value.id] +
                    StringTools.field_1231 +
                    LocalisedText.field_2863[field_6178.clientParameters.field_2498.value.id]
            );
        } else if (arg1 === ClientState.field_2244) {
            MessageBox.method_929(MessageBox.field_929, LocalisedText.field_2900[field_6178.clientParameters.field_2498.value.id]);
        }

        if (arg0 === ClientState.field_939 || arg0 === ClientState.field_2242 || arg0 === ClientState.field_2244) {
            MessageBox.method_930(MessageBox.field_929);
        }
        field_6223 = undefined;
        method_4810();
    }

    // 789 obf: bootstrap.xs._rm
    static method_142(): void {
        if (field_6196 === null) {
            method_4798(true);
        }
        if (field_6196 === null) {
            return;
        }
        if (field_6178.field_259.getCanvasWidth() !== field_6193 || field_6178.field_259.getCanvasHeight() !== field_6194) {
            method_4802(true);
        }
        if (!field_6208) {
            field_6220 = -1;
        }
        method_4797();
        field_6178.field_3249.method_142();
        field_6178.field_3757.method_142();
        if (field_6178.getMainState() === ClientState.field_939) {
            return;
        }
        method_4799();
        method_4811();
        method_4807();
        if (ComponentDrag.method_2902() !== null) {
            method_4819();
        }
        {
            field_6178.field_3758.method_142(field_6178.field_1662);
        }
        field_6183.method_138();
    }

    // 789 obf: bootstrap.xs._it
    static mainDraw(arg0: unknown): void {
        field_6181 = arg0;
        (
            EffectManager.method_716 as ((arg0: null) => void) & typeof EffectManager.method_716 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_716)
        )(EffectManager.method_714());
        const var1 = field_6178.field_259.getCanvasWidth();
        const var2 = field_6178.field_259.getCanvasHeight();
        if (field_6196 !== null) {
            field_6178.field_259.method_193(0, 0, var1, var2);
            field_6178.field_259.method_510();
            (
                method_4814 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_4814
            )(field_6196.getTopLevelComponents(), 0, 0, 0, 0, var1, var2);
        }
        if (ComponentDrag.method_2922()) {
            field_6178.field_259.method_193(0, 0, var1, var2);
            const var3 = ComponentDrag.method_2924();
            (
                method_4814 as ((
                    arg0: null[],
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_4814 as ((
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
                        typeof method_4814)
            )([ComponentDrag.method_2902()], var3[0], var3[1], 0, 0, var1, var2);
            ComponentDrag.method_2923(false);
        }
        field_6178.field_3757.mainDraw();
        field_6178.field_3076.mainDraw();
        field_6178.field_259.field_928.method_870();
        let var4 = field_6178.field_3076.method_3500();
        if (var4 === -1) {
            var4 = field_6220;
        }
        if (var4 === -1) {
            var4 = field_6219;
        }
        method_4823(var4);
        field_6178.field_3249.mainDraw();
    }

    // 789 obf: bootstrap.xs._ogj
    static method_3206: (arg0: number) => void = method_4792;

    // 789 obf: bootstrap.xs._ogk
    // 789 obf: bootstrap.xs.aP
    static method_3526(): void {
        method_4800(field_6195);
        field_6196 = null;
    }

    // 789 obf: bootstrap.xs._ogm
    static method_1782: (arg0: unknown) => void = method_4825;

    // 789 obf: bootstrap.xs._ogn
    static method_3527: () => void = method_4796;

    // 789 obf: bootstrap.xs._ogp
    static method_3205(arg0: number): undefined {
        const var1 = field_6182.method_1789(arg0, false);
        if (var1 === null) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_3111: () => unknown }).method_3111();
        for (let var3 = 0; var3 < (var2 as { length: number }).length; var3++) {
            const var4 = (var2 as unknown[])[var3];
            if ((var4 as { method_1072: () => number }).method_1072() === ComponentType.field_2249) {
                (var4 as { method_3452: (arg0: unknown) => void }).method_3452(field_6178.field_1482.method_1492());
            }
        }
    }

    // 789 obf: bootstrap.xs._ogr
    // 789 obf: bootstrap.xs.aI
    static method_3208(
        arg0: {
            // 789 obf: bootstrap._hfo
            method_2068: () => number;

            // 789 obf: bootstrap._hfh
            getInterfaceID: () => number;
        },
        arg1: boolean
    ): void {
        const var1 = field_6197[arg0.method_2068()];
        if (var1 !== undefined) {
            if (arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID() || (var1 as { method_2051: () => boolean }).method_2051()) {
                method_4801(var1, arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID(), arg1);
            } else {
                return;
            }
        }
        (field_6197[arg0.method_2068()] as
            | {
                  // 789 obf: bootstrap._hfo
                  method_2068: () => unknown;

                  // 789 obf: bootstrap._hfh
                  getInterfaceID: () => unknown;
              }
            | undefined) = arg0;
        const var2 = field_6182.method_1789(arg0.getInterfaceID(), false);
        if (var2 === null) {
            return;
        }
        const var3 = field_6182.getStaticComponent(arg0.method_2068());
        if (var3 === null) {
            return;
        }
        (method_4803 as ((arg0: typeof var2, arg1: unknown, arg2: unknown, arg3: boolean) => void) & typeof method_4803)(
            var2,
            (var3 as typeof var3 & { getCurrentWidth: () => number }).getCurrentWidth(),
            (var3 as typeof var3 & { getCurrentHeight: () => number }).getCurrentHeight(),
            arg1
        );
    }

    // 789 obf: bootstrap.xs._ogs
    static method_3210: (
        arg0: { getInterfaceID: () => number; method_2068: () => number } | undefined,
        arg1: boolean,
        arg2: boolean
    ) => void;

    // 789 obf: bootstrap.xs._ogu
    static method_3211: (arg0: class_35, arg1: number) => void;

    // 789 obf: bootstrap.xs._ogw
    static method_3528: () => void;

    // 789 obf: bootstrap.xs._ogy
    static method_3529: (
        arg0:
            | {
                  // 789 obf: bootstrap._hfn
                  getLayerID: () => unknown;

                  // 789 obf: bootstrap._hfh
                  getInterfaceID: () => unknown;
              }
            | undefined,
        arg1: {
            // 789 obf: bootstrap._kze
            getStaticComponent: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._kzk
            method_3417: () => unknown;
        }
    ) => unknown;

    // 789 obf: bootstrap.xs._oha
    static method_3212: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 789 obf: bootstrap.xs._hif
    static method_2589: (
        arg0:
            | {
                  // 789 obf: bootstrap._hfk
                  method_1713: () => number;

                  // 789 obf: bootstrap._hfl
                  getStaticID: () => number;

                  // 789 obf: bootstrap._hif
                  method_2589: () => class_117 | undefined;
              }
            | undefined
    ) => unknown;

    // 789 obf: bootstrap.xs._ohb
    static method_3530: (
        arg0: {
            // 789 obf: bootstrap._hjx
            method_2614: () => { method_2502: () => unknown };

            // 789 obf: bootstrap._hja
            method_2599: (arg0: unknown) => number;

            // 789 obf: bootstrap._hfk
            method_1713: () => number;

            // 789 obf: bootstrap._hfl
            getStaticID: () => number;

            // 789 obf: bootstrap._hif
            method_2589: () => unknown;
        },
        arg1: unknown
    ) => number;

    // 789 obf: bootstrap.xs._ohd
    static method_3531: (arg0: {
        // 789 obf: bootstrap._hjr
        method_2611: () => string;

        // 789 obf: bootstrap._hfk
        method_1713: () => number;

        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hif
        method_2589: () => class_117 | undefined;
    }) => string | null;

    // 789 obf: bootstrap.xs._ohf
    static method_3532: (
        arg0: {
            // 789 obf: bootstrap._hhf
            getCurrentWidth: () => number;

            // 789 obf: bootstrap._kea
            method_2631: () => number;

            // 789 obf: bootstrap._hhi
            getCurrentHeight: () => number;

            // 789 obf: bootstrap._ked
            method_2133: () => number;

            // 789 obf: bootstrap._kej
            getStaticChildrenWithOptionalRenderOrder: () => unknown;

            // 789 obf: bootstrap._keq
            method_2639: () => unknown;

            // 789 obf: bootstrap._hfk
            method_1713: () => number;
        },
        arg1: boolean
    ) => void;

    // 789 obf: bootstrap.xs._ohg
    static method_3533: (
        arg0: {
            // 789 obf: bootstrap._hfn
            getLayerID: () => unknown;

            // 789 obf: bootstrap._hfh
            getInterfaceID: () => unknown;

            // 789 obf: bootstrap._hhf
            getCurrentWidth: () => unknown;

            // 789 obf: bootstrap._hhi
            getCurrentHeight: () => unknown;

            // 789 obf: bootstrap._hgb
            method_2568: () => number;

            // 789 obf: bootstrap._hhh
            setCurrentWidth: (arg0: unknown) => void;

            // 789 obf: bootstrap._hgn
            getDataWidth: () => unknown;

            // 789 obf: bootstrap._hge
            method_2570: () => number;

            // 789 obf: bootstrap._hhj
            setCurrentHeight: (arg0: unknown) => void;

            // 789 obf: bootstrap._hgp
            getDataHeight: () => unknown;

            // 789 obf: bootstrap._hgt
            method_2574: () => number;

            // 789 obf: bootstrap._hgw
            method_2576: () => number;

            // 789 obf: bootstrap.getAspectRatioheight
            getAspectRatioheight: () => number;

            // 789 obf: bootstrap._hjx
            method_2614: () => { method_2531: () => unknown };

            // 789 obf: bootstrap._gdz
            method_2285: () => unknown;

            // 789 obf: bootstrap._hft
            method_2566: () => number;

            // 789 obf: bootstrap._hhb
            setCurrentX: (arg0: unknown) => void;

            // 789 obf: bootstrap._hgh
            getDataX: () => unknown;

            // 789 obf: bootstrap._hfx
            method_2567: () => number;

            // 789 obf: bootstrap._hhe
            setCurrentY: (arg0: unknown) => void;

            // 789 obf: bootstrap._hgk
            getDataY: () => unknown;
        },
        arg1: {
            // 789 obf: bootstrap._kze
            getStaticComponent: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._kzk
            method_3417: () => unknown;
        }
    ) => void;

    // 789 obf: bootstrap.xs._ohi
    static method_3213: (arg0: number) => void;

    // 789 obf: bootstrap.xs._ohk
    static method_3189: (
        arg0: {
            // 789 obf: bootstrap._hjx
            method_2614: () => { method_2473: () => unknown };

            // 789 obf: bootstrap._gdz
            method_2285: () => number;

            // 789 obf: bootstrap._hfk
            method_1713: () => number;

            // 789 obf: bootstrap._hfl
            getStaticID: () => number;

            // 789 obf: bootstrap._hkq
            method_2123: () => number;

            // 789 obf: bootstrap._hhq
            method_2581: () => number;

            // 789 obf: bootstrap._hht
            method_2583: () => number;

            // 789 obf: bootstrap._hif
            method_2589: () => class_117 | undefined;

            // 789 obf: bootstrap._hjr
            method_2611: () => string;
        },
        arg1?: unknown
    ) => undefined;

    // 789 obf: bootstrap.xs._ohm
    static method_3188: () => undefined;

    // 789 obf: bootstrap.xs._ohn
    static method_3410: (
        arg0: { method_3417: () => unknown } | null,
        arg1: {
            method_2578: () => unknown;
            method_1072: () => number;
            method_2564: () => unknown;
            method_2613: () => unknown;
            method_2627: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            getCurrentWidth: () => number;
            getCurrentHeight: () => number;
            opKeyEnabled: () => unknown;
            method_3074: () => boolean;
            method_2587: () => number;
            method_3080: () => number;
            method_2123: () => number;
            method_3092: () => number;
            method_3063: () => unknown;
            method_3061: () => number;
            method_2585: () => unknown;
            method_2579: () => number;
            method_2628: (
                arg0: unknown,
                arg1: {
                    method_2233: unknown;
                    method_3499: unknown;
                    js5ResourceProvider: unknown;
                    field_259: unknown;
                    field_2371: unknown;
                    field_1523: unknown;
                    field_1482: unknown;
                    clientParameters: unknown;
                    field_3249: unknown;
                    field_3757: unknown;
                    getMainState: unknown;
                    field_3758: unknown;
                    field_1662: unknown;
                    field_3076: unknown;
                    field_3812: unknown;
                    field_1707: unknown;
                    field_2370: unknown;
                    field_1663: unknown;
                    sceneManager: unknown;
                    field_1816: unknown;
                    field_1815: unknown;
                    field_3813: unknown;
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
            method_2625: () => number;
            method_2134: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2639: () => unknown;
            method_1713: () => number;
            method_2590: () => {
                method_2440: unknown;
                method_2446: unknown;
                method_2448: unknown;
                method_2442: unknown;
                method_2444: unknown;
                method_2447: unknown;
            };
            getStaticID: () => unknown;
            method_2592: () => unknown;
            method_2614: () => { method_2473: unknown };
            method_2285: () => unknown;
            method_2581: () => number;
            method_2583: () => number;
            method_2589: () => unknown;
            method_2611: () => string;
            method_2603: () => unknown;
            method_2616: () => unknown;
        }[],
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
        }
    ) => void;

    // 789 obf: bootstrap.xs._ohp
    static method_3534: (
        arg0: { getInterfaceID: () => unknown } | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown
    ) => void;

    // 789 obf: bootstrap.xs._ohq
    static method_2646: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => void;

    // 789 obf: bootstrap.xs._ohr
    static method_2645: (
        arg0: {
            method_2578: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            method_2609: () => number;
            method_1203: (
                arg0: {
                    method_2233: unknown;
                    method_3499: unknown;
                    js5ResourceProvider: unknown;
                    field_259: unknown;
                    field_2371: unknown;
                    field_1523: unknown;
                    field_1482: unknown;
                    clientParameters: unknown;
                    field_3249: unknown;
                    field_3757: unknown;
                    getMainState: unknown;
                    field_3758: unknown;
                    field_1662: unknown;
                    field_3076: unknown;
                    field_3812: unknown;
                    field_1707: unknown;
                    field_2370: unknown;
                    field_1663: unknown;
                    sceneManager: unknown;
                    field_1816: unknown;
                    field_1815: unknown;
                    field_3813: unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
            method_2626: (
                arg0: unknown,
                arg1: {
                    method_2233: unknown;
                    method_3499: unknown;
                    js5ResourceProvider: unknown;
                    field_259: unknown;
                    field_2371: unknown;
                    field_1523: unknown;
                    field_1482: unknown;
                    clientParameters: unknown;
                    field_3249: unknown;
                    field_3757: unknown;
                    getMainState: unknown;
                    field_3758: unknown;
                    field_1662: unknown;
                    field_3076: unknown;
                    field_3812: unknown;
                    field_1707: unknown;
                    field_2370: unknown;
                    field_1663: unknown;
                    sceneManager: unknown;
                    field_1816: unknown;
                    field_1815: unknown;
                    field_3813: unknown;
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

    // 789 obf: bootstrap.xs._ohs
    static method_3535: () => {
        getWidth: () => number;
        getHeight: () => number;
        method_167: () => void;
        method_166: () => void;
        method_518: () => Texture2D | undefined;
    };

    // 789 obf: bootstrap.xs._ohu
    static method_3536: () => number;

    // 789 obf: bootstrap.xs._ohv
    static method_3537: () => number;

    // 789 obf: bootstrap.xs._ohw
    static method_3479: (arg0: number, arg1: number, arg2: unknown) => void;

    // 789 obf: bootstrap.xs._ohx
    static method_3480: () => { texture: unknown; width: unknown; height: unknown; field_320: unknown; field_322: unknown };

    // 789 obf: bootstrap.xs._ohz
    static method_3193: (
        arg0: {
            // 789 obf: bootstrap._hjx
            method_2614: () => { method_2502: () => unknown };

            // 789 obf: bootstrap._gdz
            method_2285: () => number;

            // 789 obf: bootstrap._hkb
            method_2616: () => unknown;

            // 789 obf: bootstrap._hkq
            method_2123: () => number;

            // 789 obf: bootstrap._hfk
            method_1713: () => number;

            // 789 obf: bootstrap._hfl
            getStaticID: () => number;

            // 789 obf: bootstrap._hif
            method_2589: () => class_117 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => undefined;

    // 789 obf: bootstrap.xs._oib
    static method_3538: (
        arg0: {
            // 789 obf: bootstrap._hje
            method_2603: () => unknown;

            // 789 obf: bootstrap._hfk
            method_1713: () => number;

            // 789 obf: bootstrap._hfl
            getStaticID: () => number;

            // 789 obf: bootstrap._hif
            method_2589: () => class_117 | undefined;
        },
        arg1: number,
        arg2: number,
        arg3: { method_3417: () => unknown } | null
    ) => undefined;

    // 789 obf: bootstrap.xs._oid
    static method_3192: () => undefined;

    // 789 obf: bootstrap.xs._oie
    static method_3539: () => void;
}

// 789 obf: bootstrap.xs.aJ
method_4800 = InterfaceManager.method_3205;

// 789 obf: bootstrap.xs.aG
method_4801 = (
    arg0:
        | {
              // 789 obf: bootstrap._hfh
              getInterfaceID: () => number;

              // 789 obf: bootstrap._hfo
              method_2068: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
): void => {
    const var1 = arg0!.getInterfaceID();
    const var2 = arg0!.method_2068();
    field_6197[var2] = undefined;
    if (arg1) {
        field_6182.method_1806(var1, field_6183);
    }
    if (!arg2 && field_6195 !== -1) {
        method_4808(field_6195, 1);
    }
    for (const var3 in field_6197) {
        const var4 = field_6197[var3];
        if (var4 !== undefined && (var4 as { method_2070: () => number }).method_2070() === 3) {
            const var5 = (var4 as { method_2068: () => unknown }).method_2068();
            if ((var5 as number) >>> 16 === var1) {
                method_4801(var4, true, arg2);
            }
        }
    }
};
// 789 obf: bootstrap.xs._ogs
InterfaceManager.method_3210 = method_4801;

// 789 obf: bootstrap.xs._ogu
InterfaceManager.method_3211 = (arg0: class_35, arg1: number): void => {
    delete field_6197[arg0.method_2068()];
    (field_6197[arg1] as class_35 | undefined) = arg0;
    arg0.method_2069(arg1);
    if (field_6195 !== -1) {
        method_4808(field_6195, 1);
    }
};

// 789 obf: bootstrap.xs.aD
const method_4827 = () => {
    const var1 = field_6178.field_2370.method_2081();
    if (var1 === undefined) {
        return;
    }
    const var2 = var1.method_2082(ClientProt.field_2309);
    var1.method_2083(var2 as { packet: unknown });
    for (const var3 in field_6197) {
        const var4 = field_6197[var3];
        if (var4 !== undefined && (var4 as { method_2070: () => number }).method_2070() === 0) {
            method_4801(var4, true, true);
        }
    }
    field_6199 = null;
};
// 789 obf: bootstrap.xs._ogw
InterfaceManager.method_3528 = method_4827;

// 789 obf: bootstrap.xs.aC
const method_4828 = (
    arg0:
        | {
              // 789 obf: bootstrap._hfn
              getLayerID: () => unknown;

              // 789 obf: bootstrap._hfh
              getInterfaceID: () => unknown;
          }
        | undefined,
    arg1: {
        // 789 obf: bootstrap._kze
        getStaticComponent: (arg0: unknown) => unknown;

        // 789 obf: bootstrap._kzk
        method_3417: () => unknown;
    }
) => {
    if (arg0!.getLayerID() !== -1) {
        return arg1.getStaticComponent(arg0!.getLayerID());
    }
    if (!arg1.method_3417()) {
        for (const var1 in field_6197) {
            const var2 = field_6197[var1];
            if (var2 !== undefined && (var2 as { getInterfaceID: () => unknown }).getInterfaceID() === arg0!.getInterfaceID()) {
                return (
                    field_6182.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6182.getStaticComponent>) &
                        typeof field_6182.getStaticComponent
                )((var2 as { method_2068: () => unknown }).method_2068());
            }
        }
    }
    return undefined;
};
// 789 obf: bootstrap.xs._ogy
InterfaceManager.method_3529 = method_4828;

// 789 obf: bootstrap.xs.ay
const method_4829 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    let var1: class_117 | undefined;

    for (let var2 = arg1; var2 <= arg2; var2++) {
        let var3 = arg3;
        let var4 = arg4;
        const var5 = field_6198[arg0];

        if (var5 !== undefined) {
            var1 = var5[var2];
        }
        if (var1 === undefined) {
            if (var2 === -1) {
                const var6 = field_6182.getStaticComponent(arg0);
                if (var6 === null) {
                    throw new Error('1094 ');
                }
                if (var3 === undefined) {
                    var3 = (var6 as typeof var6 & { method_2589: () => { getEventField: () => number } }).method_2589().getEventField();
                }
                if (var4 === undefined) {
                    var4 = (var6 as typeof var6 & { method_2589: () => { method_2550: () => number } }).method_2589().method_2550();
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
                var4 = var1.method_2550();
            }
        }
        if (field_6198[arg0] === undefined) {
            (field_6198[arg0] as class_117[] | Record<number, class_117>) = {};
        }
        field_6198[arg0][var2] = new class_117({
            field_3012: var3,
            field_3013: var4
        });
    }
};
// 789 obf: bootstrap.xs._oha
InterfaceManager.method_3212 = method_4829;

// 789 obf: bootstrap.xs.aB
const method_4830 = (
    arg0:
        | {
              // 789 obf: bootstrap._hfk
              method_1713: () => number;

              // 789 obf: bootstrap._hfl
              getStaticID: () => number;

              // 789 obf: bootstrap._hif
              method_2589: () => unknown;
          }
        | undefined
) => {
    const var1 = field_6198[arg0!.method_1713()];
    if (var1 !== undefined && var1[arg0!.getStaticID()] !== undefined) {
        return var1[arg0!.getStaticID()];
    } else {
        return arg0!.method_2589();
    }
};
// 789 obf: bootstrap.xs._hif
InterfaceManager.method_2589 = method_4830;

// 789 obf: bootstrap.xs._ohb
InterfaceManager.method_3530 = (
    arg0: {
        // 789 obf: bootstrap._hjx
        method_2614: () => { method_2502: () => unknown };

        // 789 obf: bootstrap._hja
        method_2599: (arg0: unknown) => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => number;

        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hif
        method_2589: () => unknown;
    },
    arg1: unknown
) => {
    const var1 = arg0.method_2614();
    if (!(method_4830(arg0) as { method_2553: (arg0: unknown) => unknown }).method_2553(arg1) && var1 !== undefined && var1.method_2502() === null) {
        return -1;
    } else {
        return arg0.method_2599(arg1);
    }
};

// 789 obf: bootstrap.xs._ohd
InterfaceManager.method_3531 = (arg0: {
    // 789 obf: bootstrap._hjr
    method_2611: () => string;

    // 789 obf: bootstrap._hfk
    method_1713: () => number;

    // 789 obf: bootstrap._hfl
    getStaticID: () => number;

    // 789 obf: bootstrap._hif
    method_2589: () => class_117 | undefined;
}) => {
    const var1 = method_4830(arg0);
    if ((var1 as { method_2555: () => number }).method_2555() === 0) {
        return null;
    }
    const var2 = arg0.method_2611();
    if (var2 === null || var2.trim().length === 0) {
        return null;
    }
    return var2;
};
// 789 obf: bootstrap.xs.at
const method_4831 = InterfaceManager.method_3531;

// 789 obf: bootstrap.xs.ad
method_4802 = (arg0: boolean): void => {
    field_6193 = field_6178.field_259.getCanvasWidth() as number;
    field_6194 = field_6178.field_259.getCanvasHeight() as number;
    method_4803(field_6196, field_6193, field_6194, arg0);
    if (field_6196!.getInterfaceID() === (field_6178.field_1482.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_2783: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => unknown }).getLoginInterface()) {
        (fitLoginBackground as ((arg0: typeof field_6196, arg1: number, arg2: number) => void) & typeof fitLoginBackground)(
            field_6196,
            field_6193,
            field_6194
        );
    }
};

// 789 obf: bootstrap.xs.v
method_4803 = (
    arg0: {
        // 789 obf: bootstrap._kzh
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
): void => {
    method_4804(
        arg0!.getTopLevelComponents() as {
            method_1072: () => number;
            getCurrentWidth: () => number;
            method_2631: () => number;
            getCurrentHeight: () => number;
            method_2133: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2639: () => unknown;
            method_1713: () => number;
        }[],
        arg1,
        arg2,
        arg3
    );
};

// 789 obf: bootstrap.xs.ar
const method_4832 = (
    arg0: {
        // 789 obf: bootstrap._hhf
        getCurrentWidth: () => number;

        // 789 obf: bootstrap._kea
        method_2631: () => number;

        // 789 obf: bootstrap._hhi
        getCurrentHeight: () => number;

        // 789 obf: bootstrap._ked
        method_2133: () => number;

        // 789 obf: bootstrap._kej
        getStaticChildrenWithOptionalRenderOrder: () => unknown;

        // 789 obf: bootstrap._keq
        method_2639: () => unknown;

        // 789 obf: bootstrap._hfk
        method_1713: () => number;
    },
    arg1: boolean
): void => {
    let var1 = arg0.getCurrentWidth();
    const var2 = arg0.method_2631();
    if (var2 !== 0) {
        var1 = var2;
    }
    let var3 = arg0.getCurrentHeight();
    const var4 = arg0.method_2133();
    if (var4 !== 0) {
        var3 = var4;
    }
    const var5 = arg0.getStaticChildrenWithOptionalRenderOrder();
    if (var5 !== null) {
        method_4804(
            var5 as {
                method_1072: () => number;
                getCurrentWidth: () => number;
                method_2631: () => number;
                getCurrentHeight: () => number;
                method_2133: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_2639: () => unknown;
                method_1713: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var6 = arg0.method_2639();
    if (var6 !== null) {
        method_4804(
            var6 as {
                method_1072: () => number;
                getCurrentWidth: () => number;
                method_2631: () => number;
                getCurrentHeight: () => number;
                method_2133: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_2639: () => unknown;
                method_1713: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var7 = field_6197[arg0.method_1713()];
    if (var7 !== undefined && (var7 as { method_2051: () => unknown }).method_2051()) {
        const var8 = (
            field_6182.method_1789 as ((arg0: unknown) => { method_135: (arg0: unknown) => void } | null) & typeof field_6182.method_1789
        )((var7 as { getInterfaceID: () => unknown }).getInterfaceID());
        method_4803(
            var8 as {
                // 789 obf: bootstrap._kzh
                getTopLevelComponents: () => unknown;
            } | null,
            var1,
            var3,
            arg1
        );
    }
    if (arg0 === field_6202) {
        for (let var9 = field_6178.field_1663.method_150(); var9 !== undefined; var9 = field_6178.field_1663.method_151()) {
            if ((var9 as typeof var9 & { method_1778: () => unknown }).method_1778()) {
                const var10: unknown = (var9 as typeof var9 & { method_1779: () => unknown }).method_1779();
                method_4803(
                    var10 as {
                        // 789 obf: bootstrap._kzh
                        getTopLevelComponents: () => unknown;
                    } | null,
                    var1,
                    var3,
                    arg1
                );
            }
        }
        for (let var11 = field_6178.field_1662.method_150(); var11 !== undefined; var11 = field_6178.field_1662.method_151()) {
            if ((var11 as typeof var11 & { method_1778: () => unknown }).method_1778()) {
                const var12: unknown = (var11 as typeof var11 & { method_1779: () => unknown }).method_1779();
                method_4803(
                    var12 as {
                        // 789 obf: bootstrap._kzh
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
// 789 obf: bootstrap.xs._ohf
InterfaceManager.method_3532 = method_4832;

// 789 obf: bootstrap.xs.a8
method_4804 = (
    arg0: {
        method_1072: () => number;
        getCurrentWidth: () => number;
        method_2631: () => number;
        getCurrentHeight: () => number;
        method_2133: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2639: () => unknown;
        method_1713: () => number;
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
        (method_4805 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_4805)(
            var2,
            arg1,
            arg2,
            arg3
        );
        (method_4806 as ((arg0: typeof var2, arg1: number, arg2: number) => void) & typeof method_4806)(var2, arg1, arg2);
        if (var2.method_1072() === ComponentType.field_2245) {
            method_4832(var2, arg3);
        }
    }
};

// 789 obf: bootstrap.xs.ao
const method_4833 = (
    arg0: {
        // 789 obf: bootstrap._hfn
        getLayerID: () => unknown;

        // 789 obf: bootstrap._hfh
        getInterfaceID: () => unknown;

        // 789 obf: bootstrap._hhf
        getCurrentWidth: () => unknown;

        // 789 obf: bootstrap._hhi
        getCurrentHeight: () => unknown;

        // 789 obf: bootstrap._hgb
        method_2568: () => number;

        // 789 obf: bootstrap._hhh
        setCurrentWidth: (arg0: unknown) => void;

        // 789 obf: bootstrap._hgn
        getDataWidth: () => unknown;

        // 789 obf: bootstrap._hge
        method_2570: () => number;

        // 789 obf: bootstrap._hhj
        setCurrentHeight: (arg0: unknown) => void;

        // 789 obf: bootstrap._hgp
        getDataHeight: () => unknown;

        // 789 obf: bootstrap._hgt
        method_2574: () => number;

        // 789 obf: bootstrap._hgw
        method_2576: () => number;

        // 789 obf: bootstrap.getAspectRatioheight
        getAspectRatioheight: () => number;

        // 789 obf: bootstrap._hjx
        method_2614: () => { method_2531: () => unknown };

        // 789 obf: bootstrap._gdz
        method_2285: () => unknown;

        // 789 obf: bootstrap._hft
        method_2566: () => number;

        // 789 obf: bootstrap._hhb
        setCurrentX: (arg0: unknown) => void;

        // 789 obf: bootstrap._hgh
        getDataX: () => unknown;

        // 789 obf: bootstrap._hfx
        method_2567: () => number;

        // 789 obf: bootstrap._hhe
        setCurrentY: (arg0: unknown) => void;

        // 789 obf: bootstrap._hgk
        getDataY: () => unknown;
    },
    arg1: {
        // 789 obf: bootstrap._kze
        getStaticComponent: (arg0: unknown) => unknown;

        // 789 obf: bootstrap._kzk
        method_3417: () => unknown;
    }
): void => {
    const var1 = method_4828(arg0, arg1);
    let var2: number;
    let var3: number;
    if (var1 === null || var1 === undefined) {
        var2 = field_6178.field_259.getCanvasWidth() as number;
        var3 = field_6178.field_259.getCanvasHeight() as number;
    } else {
        var2 = (var1 as typeof var1 & { getCurrentWidth: () => number }).getCurrentWidth();
        var3 = (var1 as typeof var1 & { getCurrentHeight: () => number }).getCurrentHeight();
    }
    method_4805(arg0, var2, var3, false);
    (method_4806 as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof method_4806)(arg0, var2, var3);
};
// 789 obf: bootstrap.xs._ohg
InterfaceManager.method_3533 = method_4833;

// 789 obf: bootstrap.xs.H
method_4805 = (arg0, arg1: number, arg2: number, arg3: boolean): void => {
    const var1 = arg0.getCurrentWidth();
    const var2 = arg0.getCurrentHeight();
    const var3 = arg0.method_2568();
    if (var3 === ComponentSizeMode.field_2221) {
        arg0.setCurrentWidth(arg0.getDataWidth());
    } else if (var3 === ComponentSizeMode.field_2222) {
        arg0.setCurrentWidth(arg1 - (arg0.getDataWidth() as number));
    } else if (var3 === ComponentSizeMode.field_2223) {
        arg0.setCurrentWidth((arg1 * (arg0.getDataWidth() as number)) >> 14);
    }

    const var4 = arg0.method_2570();
    if (var4 === ComponentSizeMode.field_2221) {
        arg0.setCurrentHeight(arg0.getDataHeight());
    } else if (var4 === ComponentSizeMode.field_2222) {
        arg0.setCurrentHeight(arg2 - (arg0.getDataHeight() as number));
    } else if (var4 === ComponentSizeMode.field_2223) {
        arg0.setCurrentHeight((arg2 * (arg0.getDataHeight() as number)) >> 14);
    }

    if (var3 === ComponentSizeMode.field_2224) {
        arg0.setCurrentWidth(((arg0.getCurrentHeight() as number) * arg0.method_2574()) / arg0.method_2576());
    }
    if (var4 === ComponentSizeMode.field_2224) {
        arg0.setCurrentHeight(((arg0.getCurrentWidth() as number) * arg0.getAspectRatioheight()) / arg0.method_2574());
    }
    const var5 = arg0.method_2614();
    if (arg3 && var5 !== undefined && var5.method_2531() !== null && (var1 !== arg0.getCurrentWidth() || var2 !== arg0.getCurrentHeight())) {
        const var6 = new HookRequest(var5.method_2531(), arg0.method_2285() as number, arg0);
        field_6205.method_1388(var6);
    }
};

// 789 obf: bootstrap.xs.c
method_4806 = (arg0, arg1: number, arg2: number): void => {
    const var1 = arg0.method_2566();
    if (var1 === ComponentPositionMode.field_3801) {
        arg0.setCurrentX(arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3802) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3803) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3804) {
        arg0.setCurrentX((arg1 * arg0.getDataX()) >> 14);
    } else if (var1 === ComponentPositionMode.field_3805) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + ((arg1 * arg0.getDataX()) >> 14));
    } else if (var1 === ComponentPositionMode.field_3806) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - ((arg1 * arg0.getDataX()) >> 14));
    }

    const var2 = arg0.method_2567();
    if (var2 === ComponentPositionMode.field_3801) {
        arg0.setCurrentY(arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3802) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3803) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3804) {
        arg0.setCurrentY((arg2 * arg0.getDataY()) >> 14);
    } else if (var2 === ComponentPositionMode.field_3805) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + ((arg2 * arg0.getDataY()) >> 14));
    } else if (var2 === ComponentPositionMode.field_3806) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - ((arg2 * arg0.getDataY()) >> 14));
    }
};

// 789 obf: bootstrap.xs.f
method_4807 = (): void => {
    while (true) {
        const var1 = field_6206.method_1389() as {
            // 789 obf: bootstrap._jym
            method_3178: () => unknown;

            // 789 obf: bootstrap._jyn
            method_3179: () => { getStaticID: () => number; method_2068: () => unknown };
        };
        if (var1 === undefined) {
            break;
        } else {
            method_4834(var1);
        }
    }
    while (true) {
        const var2 = field_6207.method_1389() as {
            // 789 obf: bootstrap._jym
            method_3178: () => unknown;

            // 789 obf: bootstrap._jyn
            method_3179: () => { getStaticID: () => number; method_2068: () => unknown };
        };
        if (var2 === undefined) {
            break;
        } else {
            method_4834(var2);
        }
    }
    while (true) {
        const var3 = field_6205.method_1389() as {
            // 789 obf: bootstrap._jym
            method_3178: () => unknown;

            // 789 obf: bootstrap._jyn
            method_3179: () => { getStaticID: () => number; method_2068: () => unknown };
        };
        if (var3 === undefined) {
            break;
        } else {
            method_4834(var3);
        }
    }
};

// 789 obf: bootstrap.xs.G
const method_4834 = (arg0: {
    // 789 obf: bootstrap._jym
    method_3178: () => unknown;

    // 789 obf: bootstrap._jyn
    method_3179: () => { getStaticID: () => number; method_2068: () => unknown };
}) => {
    if (arg0.method_3178()) {
        return;
    }
    const var1 = arg0.method_3179();
    const var2 = var1.getStaticID();
    if (var2 >= 0) {
        const var3 = (
            field_6182.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6182.getStaticComponent>) &
                typeof field_6182.getStaticComponent
        )(var1.method_2068());
        const var4 = (var3 as typeof var3 & { method_2637: () => unknown }).method_2637();
        if (var3 === null || var4 === null || var2 >= (var4 as typeof var4 & { length: number }).length || (var4 as typeof var4 & unknown[])[var2] !== var1) {
            return;
        }
    }
    field_6178.field_1707.method_3194(arg0);
};

// 789 obf: bootstrap.xs.a6
method_4808 = (arg0: number, arg1: number) => {
    const var1 = field_6182.method_1789(arg0, false, method_4825);
    if (var1 === null) {
        throw new Error('1095 ' + arg0);
    } else {
        method_4809(
            (
                var1 as typeof var1 & {
                    method_3111: () => {
                        method_1072: () => number;
                        method_2639: () => unknown;
                        method_1713: () => number;
                        method_2614: () => { method_2524: () => unknown; method_2526: () => unknown };
                        method_2285: () => unknown;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[];
                }
            ).method_3111(),
            arg1
        );
        return true;
    }
};

// 789 obf: bootstrap.xs._ohi
InterfaceManager.method_3213 = (arg0: number): void => {
    if (field_6195 !== -1) {
        method_4808(field_6195, arg0);
    }
};

// 789 obf: bootstrap.xs.Z
method_4809 = (
    arg0: {
        method_1072: () => number;
        method_2639: () => unknown;
        method_1713: () => number;
        method_2614: () => { method_2524: () => unknown; method_2526: () => unknown };
        method_2285: () => unknown;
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
        if (var2.method_1072() === ComponentType.field_2245) {
            if (var2.method_2639() !== null) {
                method_4809(
                    var2.method_2639() as {
                        method_1072: () => number;
                        method_2639: () => unknown;
                        method_1713: () => number;
                        method_2614: () => { method_2524: () => unknown; method_2526: () => unknown };
                        method_2285: () => unknown;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[],
                    arg1
                );
            }
            const var3 = field_6197[var2.method_1713()];
            if (var3 !== undefined && (var3 as { method_2051: () => unknown }).method_2051()) {
                method_4808((var3 as { getInterfaceID: () => number }).getInterfaceID(), arg1);
            }
        }
        const var4 = var2.method_2614();
        if (arg1 === 0 && var4 !== undefined && var4.method_2524() !== null) {
            const var5: HookRequest = new HookRequest(var4.method_2524(), var2.method_2285() as number, var2);
            field_6178.field_1707.method_3194(var5);
        }
        if (arg1 === 1 && var4 !== undefined && var4.method_2526() !== null) {
            const var6 = var2.getStaticID();
            if (var6 >= 0) {
                const var7 = (
                    field_6182.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6182.getStaticComponent>) &
                        typeof field_6182.getStaticComponent
                )(var2.getParentLayerID());
                if (var7 === null || (var7 as typeof var7 & { method_2637: () => unknown }).method_2637() === null || var6 >= (var7 as typeof var7 & { method_2637: () => { length: number } }).method_2637().length || (var7 as typeof var7 & { method_2637: () => unknown[] }).method_2637()[var6] !== var2) {
                    continue;
                }
            }
            const var8: HookRequest = new HookRequest(var4.method_2526(), var2.method_2285() as number, var2);
            field_6178.field_1707.method_3194(var8);
        }
    }
};

// 789 obf: bootstrap.xs._ohk
InterfaceManager.method_3189 = (arg0, arg1?: unknown) => {
    if (arg0 === null) {
        return;
    }
    const var1 = arg0.method_2614();
    if (var1 !== undefined && var1.method_2473() !== null) {
        const var2 = new HookRequest(var1.method_2473(), arg0.method_2285(), arg0);
        field_6205.method_1388(var2);
    }
    const var3 = method_4830(arg0);
    field_6208 = true;
    field_6214 = arg0.method_1713();
    field_6215 = arg0.getStaticID();
    field_6209 = (var3 as { method_2555: () => number }).method_2555();
    field_6210 = (var3 as { method_2550: () => number }).method_2550();
    field_6216 = arg0.method_2123();
    field_6213 = arg0.method_2581();
    field_6211 = method_4831(arg0);
    if (field_6211 === null) {
        field_6211 = 'Null';
    }
    if (arg1 !== undefined) {
        field_6212 = arg1;
    }
    field_6220 = arg0.method_2583();
};
// 789 obf: bootstrap.xs.ak
const method_4835 = InterfaceManager.method_3189;

// 789 obf: bootstrap.xs._ohm
InterfaceManager.method_3188 = () => {
    if (!field_6208) {
        return;
    }
    const var1 = (
        field_6182.method_2902 as ((arg0: typeof field_6214, arg1: typeof field_6215) => null | undefined) & typeof field_6182.method_2902
    )(field_6214, field_6215);
    if (var1 !== null) {
        const var2 = (var1! as { method_2614: () => unknown }).method_2614();
        if (var2 !== undefined && (var2 as typeof var2 & { method_2475: () => unknown }).method_2475() !== null) {
            const var3 = new HookRequest(
                (var2 as typeof var2 & { method_2475: () => unknown }).method_2475(),
                (var1! as { method_2285: () => number }).method_2285(),
                var1
            );
            field_6205.method_1388(var3);
        }
    }
    field_6216 = -1;
    field_6220 = -1;
    field_6208 = false;
};
// 789 obf: bootstrap.xs.ai
method_4810 = InterfaceManager.method_3188;

// 789 obf: bootstrap.xs.s
method_4811 = () => {
    if (field_6196 === null) {
        return;
    }
    let var1 = Mouse.method_720();
    const var2 = Mouse.method_721();
    if (var2 !== undefined) {
        var1 = (var2 as { position: { x: number; y: number } }).position;
    }
    if (ComponentDrag.method_2902() !== null && ComponentDrag.method_2926()) {
        ComponentDrag.method_2908([0, 0], [field_6178.field_259.getCanvasWidth(), field_6178.field_259.getCanvasHeight()]);
    }
    ComponentDrag.method_2907(null);
    ComponentDrag.method_2919(false);
    if (!!ComponentDrag.method_2926) {
        ComponentDrag.method_2921(true);
    } else {
        ComponentDrag.method_2921(false);
    }
    (
        method_4837 as ((
            arg0: typeof field_6196,
            arg1: unknown,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: unknown,
            arg7: unknown,
            arg8: typeof var1
        ) => void) &
            typeof method_4837
    )(
        field_6196,
        field_6196.getTopLevelComponents(),
        0,
        0,
        0,
        0,
        field_6178.field_259.getCanvasWidth(),
        field_6178.field_259.getCanvasHeight(),
        var1
    );
};

// 789 obf: bootstrap.xs.B
const method_4836 = (
    arg0: {
        // 789 obf: bootstrap._kzk
        method_3417: () => unknown;
    } | null,
    arg1: { getStaticChildrenWithOptionalRenderOrder: () => unknown; method_2639: () => unknown; method_1713: () => number },
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 789 obf: bootstrap.x
        x: number;
        // 789 obf: bootstrap.y
        y: number;
    },
    arg9: boolean
): void => {
    const var1 = arg1.getStaticChildrenWithOptionalRenderOrder();
    if (var1 !== null) {
        (
            method_4837 as ((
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
                typeof method_4837
        )(arg0, var1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var2 = arg1.method_2639();
    if (var2 !== null) {
        (
            method_4837 as ((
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
                typeof method_4837
        )(arg0, var2, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var3 = field_6197[arg1.method_1713()];
    if (var3 !== undefined && (var3 as { method_2051: () => unknown }).method_2051()) {
        const var4 = (
            field_6182.method_1789 as ((arg0: unknown) => { method_135: (arg0: unknown) => void } | null) & typeof field_6182.method_1789
        )((var3 as { getInterfaceID: () => unknown }).getInterfaceID());
        if (field_6178.clientParameters.field_2500.value === ModeGame.field_1232 && (var3 as { method_2070: () => number }).method_2070() === 0 && !field_6178.field_3076.isOpen() && arg9 && !(field_6178.sceneManager.method_1785() !== null && (field_6178.sceneManager.method_1785() as { method_1793: () => unknown }).method_1793())) {
            field_6178.field_3076.method_444();
        }
        (var3 as { method_2072: () => void }).method_2072();
        (
            method_4837 as ((
                arg0: {
                    // 789 obf: bootstrap._kzk
                    method_3417: () => unknown;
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
                typeof method_4837
        )(
            var4 as {
                // 789 obf: bootstrap._kzk
                method_3417: () => unknown;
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

// 789 obf: bootstrap.xs.ah
const method_4837 = (
    arg0: {
        // 789 obf: bootstrap._kzk
        method_3417: () => unknown;
    } | null,
    arg1: {
        method_2578: () => unknown;
        method_1072: () => number;
        method_2564: () => unknown;
        method_2613: () => unknown;
        method_2627: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        getCurrentWidth: () => number;
        getCurrentHeight: () => number;
        opKeyEnabled: () => unknown;
        method_3074: () => boolean;
        method_2587: () => number;
        method_3080: () => number;
        method_2123: () => number;
        method_3092: () => number;
        method_3063: () => unknown;
        method_3061: () => number;
        method_2585: () => unknown;
        method_2579: () => number;
        method_2628: (
            arg0: {
                method_3407: () => unknown;
                method_1781: () => InterfaceList;
                method_3502: () => typeof ComponentPool;
                method_3503: () => number;
                method_3156: () => unknown[];
                method_944: () => number;
                method_3504: () => unknown[];
                method_3505: () => number;
                method_3506: () => void;
                method_3507: () => number;
                method_3207: () => boolean;
                method_3508: () => unknown;
                method_3209: (arg0: number) => undefined;
                method_3190: () => unknown;
                method_3191: (arg0: { getStaticID: unknown; method_1713: unknown }) => void;
                method_2306: () => void;
                method_2655: () => boolean;
                method_3110: () => boolean;
                method_3509: (arg0: boolean) => void;
                method_3041: () => unknown;
                method_3408: (arg0: unknown) => void;
                method_3409: () => { x: unknown; y: unknown; w: unknown; field_218: unknown };
                method_3406: () => boolean;
                method_3510: (arg0: boolean) => void;
                method_3511: (arg0: unknown) => void;
                method_2656: () => boolean;
                method_2657: () => number;
                method_3512: () => number;
                method_3513: () => string | null;
                method_3514: (arg0: string | null) => void;
                method_3515: () => null;
                method_3516: (arg0: unknown) => void;
                method_3517: () => number;
                method_2796: () => unknown;
                method_2797: () => unknown;
                method_2795: () => number;
                method_3133: (arg0: number) => void;
                method_3134: (arg0: number) => void;
                method_3131: (arg0: number) => void;
                method_3518: () => number;
                method_3519: () => number;
                method_3132: (arg0: number) => void;
                method_3520: () => number;
                method_3521: (arg0: { method_2053: unknown; method_2055: unknown }) => void;
                method_3522: () => undefined;
                method_3523: () => undefined;
                method_3524: (arg0: boolean) => void;
                method_3525: () => boolean;
                method_27: (arg0: {
                    method_2233: unknown;
                    method_3499: unknown;
                    js5ResourceProvider: unknown;
                    field_259: unknown;
                    field_2371: unknown;
                    field_1523: unknown;
                    field_1482: unknown;
                    clientParameters: unknown;
                    field_3249: unknown;
                    field_3757: unknown;
                    getMainState: unknown;
                    field_3758: unknown;
                    field_1662: unknown;
                    field_3076: unknown;
                    field_3812: unknown;
                    field_1707: unknown;
                    field_2370: unknown;
                    field_1663: unknown;
                    sceneManager: unknown;
                    field_1816: unknown;
                    field_1815: unknown;
                    field_3813: unknown;
                }) => void;
                method_1923: (arg0: number, arg1: number) => void;
                method_142: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3206: (arg0: number) => void;
                method_3526: () => void;
                method_1782: (arg0: unknown) => void;
                method_3527: () => void;
                method_3205: (arg0: number) => undefined;
                method_3208: (arg0: { method_2068: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3210: (arg0: { getInterfaceID: unknown; method_2068: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3211: (arg0: { method_2068: unknown; method_2069: unknown }, arg1: number) => void;
                method_3528: () => undefined;
                method_3529: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3417: unknown }
                ) => undefined;
                method_3212: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2589: (arg0: { method_1713: unknown; getStaticID: unknown; method_2589: unknown } | undefined) => class_117;
                method_3530: (
                    arg0: { method_2614: unknown; method_2599: unknown; method_1713: unknown; getStaticID: unknown; method_2589: unknown },
                    arg1: unknown
                ) => number;
                method_3531: (arg0: {
                    method_2611: unknown;
                    method_1713: unknown;
                    getStaticID: unknown;
                    method_2589: unknown;
                }) => string | null;
                method_3532: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2631: unknown;
                        getCurrentHeight: unknown;
                        method_2133: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2639: unknown;
                        method_1713: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3533: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2568: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2570: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2574: unknown;
                        method_2576: unknown;
                        getAspectRatioheight: unknown;
                        method_2614: unknown;
                        method_2285: unknown;
                        method_2566: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2567: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3417: unknown }
                ) => void;
                method_3213: (arg0: number) => void;
                method_3189: (
                    arg0: {
                        method_2614: unknown;
                        method_2285: unknown;
                        method_1713: unknown;
                        getStaticID: unknown;
                        method_2123: unknown;
                        method_2581: unknown;
                        method_2583: unknown;
                        method_2589: unknown;
                        method_2611: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_3188: () => undefined;
                method_3410: (
                    arg0: { method_3417: unknown } | null,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3534: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2646: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2645: (
                    arg0: unknown[],
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3535: () => unknown;
                method_3536: () => number;
                method_3537: () => number;
                method_3479: (arg0: number, arg1: number, arg2: unknown) => void;
                method_3480: () => { texture: unknown; width: unknown; height: unknown; field_320: unknown; field_322: unknown };
                method_3193: (
                    arg0: {
                        method_2614: unknown;
                        method_2285: unknown;
                        method_2616: unknown;
                        method_2123: unknown;
                        method_1713: unknown;
                        getStaticID: unknown;
                        method_2589: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3538: (
                    arg0: { method_2603: unknown; method_1713: unknown; getStaticID: unknown; method_2589: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_3192: () => undefined;
                method_3539: () => void;
            },
            arg1: {
                method_2233: () => { field_1129: unknown };
                method_3499: () => unknown;
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_259: {
                    field_928: { method_870: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_510: () => unknown;
                    method_191: () => unknown;
                    method_1333: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1360: number;
                    field_1361: number;
                    method_192: () => unknown;
                    method_927: () => unknown;
                    method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_928: () => unknown;
                };
                field_2371: typeof class_108;
                field_1523: unknown;
                field_1482: typeof GameStateManager;
                clientParameters: { field_2498: { value: unknown }; field_2500: { value: unknown } };
                field_3249: typeof RS2ClientConsole;
                field_3757: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3758: typeof EntityOverlay;
                field_1662: typeof NPCList;
                field_3076: {
                    mainDraw: () => unknown;
                    method_3500: () => number;
                    isOpen: () => boolean;
                    method_444: () => unknown;
                    method_3501: (arg0: unknown) => unknown;
                    method_3540: (arg0: unknown) => unknown;
                };
                field_3812: { method_3541: (arg0: unknown) => unknown };
                field_1707: { method_1788: (arg0: unknown) => unknown; method_3194: (arg0: unknown) => unknown };
                field_2370: { method_2081: () => unknown };
                field_1663: typeof PlayerList;
                sceneManager: { method_1785: () => unknown };
                field_1816: typeof ChatHistory;
                field_1815: typeof RelationshipManager;
                field_3813: typeof class_13;
            },
            arg2: number,
            arg3: number,
            arg4: boolean,
            arg5: {
                // 789 obf: bootstrap.x
                x: number;
                // 789 obf: bootstrap.y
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
        method_2625: () => number;
        method_2134: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2639: () => unknown;
        method_1713: () => number;
        method_2590: () => {
            method_2440: () => unknown[];
            method_2446: () => unknown;
            method_2448: () => unknown[];
            method_2442: () => unknown[];
            method_2444: () => unknown[];
            method_2447: (arg0: Int32Array) => void;
        };
        getStaticID: () => unknown;
        method_2592: () => unknown;
        method_2614: () => { method_2473: () => unknown };
        method_2285: () => unknown;
        method_2581: () => number;
        method_2583: () => number;
        method_2589: () => unknown;
        method_2611: () => string;
        method_2603: () => unknown;
        method_2616: () => unknown;
    }[],
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 789 obf: bootstrap.x
        x: number;
        // 789 obf: bootstrap.y
        y: number;
    }
): void => {
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        if (var2 === undefined || var2 === null) {
            continue;
        }
        if (var2.method_2578()) {
            continue;
        }
        const var3 = var2.method_1072();
        const var4 = var2.method_2564();
        const var5 =
            var2 === ComponentDrag.getLayer() ||
            var3 === ComponentType.field_2245 ||
            var2.method_2613() ||
            var2.method_2627() ||
            (
                (method_4830 as ((arg0: typeof var2) => ReturnType<typeof method_4830>) & typeof method_4830)(var2) as {
                    method_2551: () => unknown;
                }
            ).method_2551();
        if (!var5) {
            continue;
        }
        const var6 = arg2 + var2.getCurrentX();
        const var7 = arg3 + var2.getCurrentY();
        let var8 = var6 + var2.getCurrentWidth();
        let var9 = var7 + var2.getCurrentHeight();
        if (var3 === ComponentType.field_675) {
            var8++;
            var9++;
        }
        const var10 = var6 > arg4 ? var6 : arg4;
        const var11 = var7 > arg5 ? var7 : arg5;
        const var12 = var8 < arg6 ? var8 : arg6;
        const var13 = var9 < arg7 ? var9 : arg7;
        const var14 = !(var10 >= var12 || var11 >= var13);
        if (var2 === ComponentDrag.method_2902()) {
            ComponentDrag.method_2919(true);
            ComponentDrag.method_2912(var6, var7);
        }
        if (!var2.opKeyEnabled() && !var14) {
            continue;
        }
        let var15 = false;
        if (var3 === ComponentType.field_2248) {
            var15 =
                var2.method_3074() &&
                var2.method_2587() === 255 &&
                var2.method_3080() < 0 &&
                var2.method_2123() === -1 &&
                var2.method_3092() === -1 &&
                !var2.method_3063() &&
                var2.method_3061() === 0;
        }
        const var16 = arg8.x >= var10 && arg8.y >= var11 && arg8.x < var12 && arg8.y < var13;
        let var17 = false;
        if (var16) {
            if (var2.method_2585()) {
                for (let var18 = 0; var18 < field_6205.method_527(); var18++) {
                    const var19 = field_6205.getItem(var18);
                    if ((var19 as { method_3177: () => unknown }).method_3177()) {
                        (var19 as { cancel: () => void }).cancel();
                        (var19 as { method_3179: () => { method_2614: () => { method_2533: (arg0: boolean) => void } } })
                            .method_3179()
                            .method_2614()
                            .method_2533(false);
                    }
                }
                if (ComponentDrag.method_2902() !== null && ComponentDrag.method_2913() === 0) {
                    ComponentDrag.method_2904(null, null);
                    ComponentDrag.method_2905(null);
                }
                if (!field_6178.field_3076.isOpen()) {
                    field_6178.field_3076.method_444();
                }
            }
            if (var15) {
            }
            if (!field_6208) {
                if (var2.method_2579() >= 0) {
                    field_6220 = var2.method_2579();
                } else if (var2.method_2585()) {
                    field_6220 = -1;
                }
            }
            if (!field_6178.field_3076.isOpen() && !arg0!.method_3417()) {
                (field_6178.field_3076.method_3501 as ((arg0: typeof var2) => void) & typeof field_6178.field_3076.method_3501)(var2);
            }
            if (Mouse.method_718(Mouse.field_759)) {
                var17 = true;
            }
        }
        let var20 = false;
        const var21 = Mouse.method_721();
        if (var21 !== undefined) {
            if (var21.button === Mouse.field_759 && (var21 as { position: { x: number } }).position.x >= var10 && (var21 as { position: { y: number } }).position.y >= var11 && (var21 as { position: { x: number } }).position.x < var12 && (var21 as { position: { y: number } }).position.y < var13) {
                if (var15) {
                    var20 = true;
                } else {
                    var20 = true;
                }
            }
        }
        if (var2.opKeyEnabled() && !field_6178.field_3249.isOpen()) {
            (method_4812 as ((arg0: typeof var2) => void) & typeof method_4812)(var2);
        }
        if (var20) {
            (
                method_4818 as ((arg0_2: typeof var2, arg1: number, arg2: number, arg3: typeof arg0) => ReturnType<typeof method_4818>) &
                    typeof method_4818
            )(var2, var21!.position.x - var6, var21!.position.y - var7, arg0);
        }
        if (var16 && ComponentDrag.method_2902() !== null && ComponentDrag.method_2902() !== var2) {
            if (var2.method_2585()) {
                ComponentDrag.method_2907(null);
            }
            if (((method_4830 as ((arg0: typeof var2) => ReturnType<typeof method_4830>) & typeof method_4830)(var2) as { method_2557: () => unknown; }).method_2557()) {
                ComponentDrag.method_2907(var2);
            }
        }
        if (var2 === ComponentDrag.getLayer()) {
            ComponentDrag.method_2921(true);
            ComponentDrag.method_2908([var6, var7], [var8, var9]);
        }
        (
            var2.method_2628 as ((
                arg0: typeof InterfaceManager,
                arg1: typeof field_6178,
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
                typeof var2.method_2628
        )(InterfaceManager, field_6178, var6, var7, var16, arg8, var20, arg2, arg3, arg4, arg5, arg6, arg7);
        if (var2.method_2613()) {
            (
                method_4813 as ((
                    arg0: typeof var2,
                    arg1: number,
                    arg2: number,
                    arg3: boolean,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: typeof var21
                ) => void) &
                    typeof method_4813
            )(var2, var6, var7, var20, var17, var16, var21);
        }
        if (var3 === ComponentType.field_2245) {
            const var22 = var6 - var2.method_2625();
            const var23 = var7 - var2.method_2134();
            method_4836(arg0, var2, var22, var23, var10, var11, var12, var13, arg8, var16);
        }
    }
};
// 789 obf: bootstrap.xs._ohn
(InterfaceManager.method_3410 as typeof InterfaceManager.method_3410 | typeof method_4837) = method_4837;

// 789 obf: bootstrap.xs.aA
method_4812 = (arg0) => {
    const var1 = arg0.method_2590();
    const var2 = var1.method_2440();
    if (var2 === null) {
        return;
    }
    let var3 = var1.method_2446();
    if (field_6188 > 0 || Keyboard.method_944() > 0) {
        const var4 = field_6178.field_1482.method_1492();
        const var5 = var1.method_2448();
        const var6 = var1.method_2442();
        const var7 = var1.method_2444();
        for (let var8 = 0; var8 < var2.length; var8++) {
            let var9 = false;
            let var10 = false;
            if (var5[var8] > 0) {
                for (let var11 = 0; var11 < field_6188; var11++) {
                    if (var5[var8] == field_6187[var11].keyChar) {
                        var9 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var8] as number) <= var4) {
                            var10 = true;
                        }
                        break;
                    }
                }
            }
            if (!var9 && var2[var8] !== undefined) {
                _imp: for (let var12 = 0; var12 < var2[var8].length; var12++) {
                    if (Keyboard.isKeyHeld(var2[var8][var12] as number)) {
                        var9 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var8] as number) <= var4) {
                            const var13 = var6[var8][var12];
                            if (var13 != 0) {
                                if (((var13 as number) & field_6192) !== 0 && (Keyboard.method_937() || Keyboard.method_938() || Keyboard.method_939())) {
                                    continue _imp;
                                }
                                if (((var13 as number) & field_6190) !== 0 && !Keyboard.method_938()) {
                                    continue _imp;
                                }
                                if (((var13 as number) & field_6189) !== 0 && !Keyboard.method_939()) {
                                    continue _imp;
                                }
                                if (((var13 as number) & field_6191) !== 0 && !Keyboard.method_937()) {
                                    continue _imp;
                                }
                            }
                            var10 = true;
                        }
                        break _imp;
                    }
                }
            }
            if (var10) {
                if (var8 < 10) {
                    (
                        method_4815 as ((
                            arg0_2: typeof arg0,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: number,
                            arg4: string
                        ) => ReturnType<typeof method_4815>) &
                            typeof method_4815
                    )(arg0, arg0.method_1713(), arg0.getStaticID(), var8 + 1, '');
                } else if (var8 === 10) {
                    method_4810();
                    method_4835(arg0, arg0.method_2592());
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
        var1.method_2447(var3 as Int32Array<ArrayBufferLike>);
    } else if (var3 !== null) {
        for (let var15 = 0; var15 < var2.length; var15++) {
            (var3 as typeof var3 & number[])[var15] = 0;
        }
        var1.method_2447(var3 as Int32Array<ArrayBufferLike>);
    }
};

// 789 obf: bootstrap.xs.m
method_4813 = (arg0, arg1: number, arg2: number, arg3: boolean, arg4: boolean, arg5: boolean, arg6): void => {
    const var1 = arg0.method_2614();
    if (arg5 && field_6184 !== 0 && var1.method_2506() !== null) {
        const var2: HookRequest = new HookRequest(var1.method_2506(), arg0.method_2285(), arg0, undefined, 0, field_6184, true);
        field_6205.method_1388(var2);
    }
    if (ComponentDrag.method_2902() !== null) {
        arg3 = false;
        arg4 = false;
    } else if (field_6178.field_3076.isOpen()) {
        arg3 = false;
        arg4 = false;
        arg5 = false;
    }

    if (var1.method_2451()) {
        if (!var1.method_2534() && arg3) {
            var1.method_2535(true);
            if (var1.method_2455() !== null) {
                const var3: HookRequest = new HookRequest(
                    var1.method_2455(),
                    arg0.method_2285(),
                    arg0,
                    undefined,
                    arg6.position.x - arg1,
                    arg6.position.y - arg2,
                    true
                );
                field_6205.method_1388(var3);
            }
        }
        if (var1.method_2534() && arg4) {
            if (var1.method_2457() !== null) {
                const var4: HookRequest = new HookRequest(
                    var1.method_2457(),
                    arg0.method_2285(),
                    arg0,
                    undefined,
                    Mouse.method_720().x - arg1,
                    Mouse.method_720().y - arg2,
                    true
                );
                field_6205.method_1388(var4);
            }
        }
        if (var1.method_2534() && !arg4) {
            var1.method_2535(false);
            if (var1.method_2459() !== null) {
                const var5: HookRequest = new HookRequest(
                    var1.method_2459(),
                    arg0.method_2285(),
                    arg0,
                    undefined,
                    Mouse.method_720().x - arg1,
                    Mouse.method_720().y - arg2,
                    true
                );
                field_6207.method_1388(var5);
            }
        }
        if (arg4) {
            if (var1.method_2461() !== null) {
                const var6: HookRequest = new HookRequest(
                    var1.method_2461(),
                    arg0.method_2285(),
                    arg0,
                    undefined,
                    Mouse.method_720().x - arg1,
                    Mouse.method_720().y - arg2,
                    true
                );
                field_6205.method_1388(var6);
            }
        }
        if (!var1.method_2532() && arg5) {
            var1.method_2533(true);
            if (var1.method_2463() !== null) {
                const var7: HookRequest = new HookRequest(
                    var1.method_2463(),
                    arg0.method_2285(),
                    arg0,
                    undefined,
                    Mouse.method_720().x - arg1,
                    Mouse.method_720().y - arg2,
                    true
                );
                field_6205.method_1388(var7);
            }
        }
        if (var1.method_2532() && arg5) {
            if (var1.method_2465() !== null) {
                const var8: HookRequest = new HookRequest(
                    var1.method_2465(),
                    arg0.method_2285(),
                    arg0,
                    undefined,
                    Mouse.method_720().x - arg1,
                    Mouse.method_720().y - arg2,
                    true
                );
                field_6205.method_1388(var8);
            }
        }
        if (var1.method_2532() && !arg5) {
            var1.method_2533(false);
            if (var1.method_2467() !== null) {
                const var9: HookRequest = new HookRequest(
                    var1.method_2467(),
                    arg0.method_2285(),
                    arg0,
                    undefined,
                    Mouse.method_720().x - arg1,
                    Mouse.method_720().y - arg2,
                    true
                );
                field_6207.method_1388(var9);
            }
        }
    }
    if (var1.method_2500() !== null) {
        const var10: HookRequest = new HookRequest(var1.method_2500(), arg0.method_2285(), arg0);
        field_6206.method_1388(var10);
    }
    const var11 = var1.method_2536();
    if (var1.method_2452()) {
        const var12 = field_6180.method_2544();
        if (var1.method_2489() !== null && var12 > var1.method_2544()) {
            const var13 = var1.method_2491();
            if (var13 === null || var12 - var1.method_2544() > field_6180.method_3482()) {
                const var14: HookRequest = new HookRequest(var1.method_2489(), arg0.method_2285(), arg0);
                field_6205.method_1388(var14);
            } else {
                _imp: for (let var15 = var1.method_2544(); var15 < var12; var15++) {
                    const var16: unknown = field_6180.method_3485(var15);
                    for (let var17 = 0; var17 < var13.length; var17++) {
                        if (var13[var17] === var16) {
                            const var18: HookRequest = new HookRequest(var1.method_2489(), arg0.method_2285(), arg0);
                            field_6205.method_1388(var18);
                            break _imp;
                        }
                    }
                }
            }
            var1.method_2545(var12);
        }
        const var19 = field_6180.method_2546();
        if (var1.method_2493() !== null && var19 > var1.method_2546()) {
            const var20 = var1.method_2495();
            if (var20 === null || var19 - var1.method_2546() > field_6180.method_3482()) {
                const var21: HookRequest = new HookRequest(var1.method_2493(), arg0.method_2285(), arg0);
                field_6205.method_1388(var21);
            } else {
                _imp: for (let var22 = var1.method_2546(); var22 < var19; var22++) {
                    const var23: unknown = field_6180.method_3486(var22);
                    for (let var24 = 0; var24 < var20.length; var24++) {
                        if (var20[var24] === var23) {
                            const var25: HookRequest = new HookRequest(var1.method_2493(), arg0.method_2285(), arg0);
                            field_6205.method_1388(var25);
                            break _imp;
                        }
                    }
                }
            }
            var1.method_2547(var19);
        }
        const var26 = field_6180.method_2548();
        if (var1.method_2497() !== null && var26 > var1.method_2548()) {
            const var27 = var1.method_2498();
            if (var27 === null || var26 - var1.method_2548() > field_6180.method_3482()) {
                const var28: HookRequest = new HookRequest(var1.method_2497(), arg0.method_2285(), arg0);
                field_6205.method_1388(var28);
            } else {
                _imp: for (let var29 = var1.method_2548(); var29 < var26; var29++) {
                    const var30: unknown = field_6180.method_3488(var29);
                    for (let var31 = 0; var31 < var27.length; var31++) {
                        if (var27[var31] === var30) {
                            const var32: HookRequest = new HookRequest(var1.method_2497(), arg0.method_2285(), arg0);
                            field_6205.method_1388(var32);
                            break _imp;
                        }
                    }
                }
            }
            var1.method_2549(var26);
        }
        const var33 = field_6180.method_2538();
        if (var1.method_2477() !== null && var33 > var1.method_2538()) {
            const var34 = var1.method_2479();
            if (var34 === null || var33 - var1.method_2538() > field_6180.method_3482()) {
                const var35: HookRequest = new HookRequest(var1.method_2477(), arg0.method_2285(), arg0);
                field_6205.method_1388(var35);
            } else {
                _imp: for (let var36 = var1.method_2538(); var36 < var33; var36++) {
                    const var37: unknown = field_6180.method_3483(var36);
                    for (let var38 = 0; var38 < var34.length; var38++) {
                        if (var34[var38] === var37) {
                            const var39: HookRequest = new HookRequest(var1.method_2477(), arg0.method_2285(), arg0);
                            field_6205.method_1388(var39);
                            break _imp;
                        }
                    }
                }
            }
            var1.method_2539(var33);
        }
        if (var1.method_2481() !== null) {
            const var40 = field_6180.method_2540();
            const var41 = var1.method_2540();
            if (var40 > var41) {
                if (var1.method_2483() === null || var40 - var41 > field_6180.method_3482()) {
                    const var42: HookRequest = new HookRequest(var1.method_2481(), arg0.method_2285(), arg0);
                    field_6205.method_1388(var42);
                } else {
                    const var43 = var1.method_2483();
                    _imp: for (let var44 = var41; var44 < var40; var44++) {
                        const var45 = field_6180.method_3490(var44);
                        for (let var46 = 0; var46 < (var43 as { length: number }).length; var46++) {
                            if ((var43 as unknown[])[var46] === var45) {
                                const var47: HookRequest = new HookRequest(var1.method_2481(), arg0.method_2285(), arg0);
                                field_6205.method_1388(var47);
                                break _imp;
                            }
                        }
                    }
                }
                var1.method_2541(var40);
            }
        }
        if (var1.method_2485() !== null) {
            const var48 = field_6180.method_2542();
            const var49 = var1.method_2542();
            if (var48 > var49) {
                if (var1.method_2487() === null || var48 - var49 > field_6180.method_3482()) {
                    const var50: HookRequest = new HookRequest(var1.method_2485(), arg0.method_2285(), arg0);
                    field_6205.method_1388(var50);
                } else {
                    const var51 = var1.method_2487();
                    _imp: for (let var52 = var49; var52 < var48; var52++) {
                        const var53 = field_6180.method_3492(var52);
                        for (let var54 = 0; var54 < (var51 as { length: number }).length; var54++) {
                            if ((var51 as unknown[])[var54] === var53) {
                                const var55: HookRequest = new HookRequest(var1.method_2485(), arg0.method_2285(), arg0);
                                field_6205.method_1388(var55);
                                break _imp;
                            }
                        }
                    }
                }
                var1.method_2543(var48);
            }
        }
        if (var1.method_2509() !== null) {
            if (field_6178.field_1816.method_3542() >= var11) {
                const var56: HookRequest = new HookRequest(var1.method_2509(), arg0.method_2285(), arg0);
                field_6205.method_1388(var56);
            }
        }
        if (var1.method_2512() !== null) {
            if (field_6178.field_1815.method_3543() >= var11) {
                const var57: HookRequest = new HookRequest(var1.method_2512(), arg0.method_2285(), arg0);
                field_6205.method_1388(var57);
            }
        }
        if (var1.method_2514() !== null) {
            if (field_6180.method_3495() >= var11) {
                const var58: HookRequest = new HookRequest(var1.method_2514(), arg0.method_2285(), arg0);
                field_6205.method_1388(var58);
            }
        }
        if (var1.method_2516() !== null) {
            if (field_6180.method_3496() >= var11) {
                const var59: HookRequest = new HookRequest(var1.method_2516(), arg0.method_2285(), arg0);
                field_6205.method_1388(var59);
            }
        }
        if (var1.method_2518() !== null) {
            if (field_6180.method_3497() >= var11) {
                const var60: HookRequest = new HookRequest(var1.method_2518(), arg0.method_2285(), arg0);
                field_6205.method_1388(var60);
            }
        }
        if (var1.method_2522() !== null) {
            if (field_6178.field_3813.method_3404() >= var11) {
                const var61: HookRequest = new HookRequest(var1.method_2522(), arg0.method_2285(), arg0);
                field_6205.method_1388(var61);
            }
        }
        if (var1.method_2520() !== null) {
            if (field_6180.method_3493() >= var11) {
                const var62: HookRequest = new HookRequest(var1.method_2520(), arg0.method_2285(), arg0);
                field_6205.method_1388(var62);
            }
        }
    }
    if (var1.method_2528() !== null) {
        if (field_6180.method_3498() >= var11) {
            const var63: HookRequest = new HookRequest(var1.method_2528(), arg0.method_2285(), arg0);
            field_6205.method_1388(var63);
        }
    }
    var1.method_2537(field_6180.method_3481());
    if (var1.method_2510() !== null) {
        for (let var64 = 0; var64 < field_6188; var64++) {
            const var65: HookRequest = new HookRequest(
                var1.method_2510(),
                arg0.method_2285(),
                arg0,
                undefined,
                undefined,
                undefined,
                undefined,
                field_6187[var64].keyCode,
                field_6187[var64].keyChar
            );
            field_6205.method_1388(var65);
        }
    }
};

// 789 obf: bootstrap.xs.ag
const method_4838 = (
    arg0: { getInterfaceID: () => unknown } | undefined,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown
): void => {
    const var1 = (
        field_6182.method_1789 as ((arg0: unknown) => { method_135: (arg0: unknown) => void } | null) & typeof field_6182.method_1789
    )(arg0!.getInterfaceID());
    (
        method_4814 as ((
            arg0: unknown,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5_2: typeof arg5,
            arg6_2: typeof arg6
        ) => void) &
            typeof method_4814
    )((var1 as typeof var1 & { getTopLevelComponents: () => unknown }).getTopLevelComponents(), arg1, arg2, arg3, arg4, arg5, arg6);
};
// 789 obf: bootstrap.xs._ohp
InterfaceManager.method_3534 = method_4838;

// 789 obf: bootstrap.xs.ac
const method_4839 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => {
    const var1 = field_6197[arg0];
    if (var1 === undefined || !(var1 as { method_2051: () => unknown }).method_2051()) {
        return;
    }
    method_4838(var1, arg1, arg2, arg3, arg4, arg5, arg6);
};
// 789 obf: bootstrap.xs._ohq
InterfaceManager.method_2646 = method_4839;

// 789 obf: bootstrap.xs.ab
method_4814 = (
    arg0: {
        method_2578: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_2609: () => number;
        method_1203: (
            arg0: {
                method_2233: () => { field_1129: unknown };
                method_3499: () => unknown;
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_259: {
                    field_928: { method_870: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_510: () => unknown;
                    method_191: () => unknown;
                    method_1333: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1360: number;
                    field_1361: number;
                    method_192: () => unknown;
                    method_927: () => unknown;
                    method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_928: () => unknown;
                };
                field_2371: typeof class_108;
                field_1523: unknown;
                field_1482: typeof GameStateManager;
                clientParameters: { field_2498: { value: unknown }; field_2500: { value: unknown } };
                field_3249: typeof RS2ClientConsole;
                field_3757: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3758: typeof EntityOverlay;
                field_1662: typeof NPCList;
                field_3076: {
                    mainDraw: () => unknown;
                    method_3500: () => number;
                    isOpen: () => boolean;
                    method_444: () => unknown;
                    method_3501: (arg0: unknown) => unknown;
                    method_3540: (arg0: unknown) => unknown;
                };
                field_3812: { method_3541: (arg0: unknown) => unknown };
                field_1707: { method_1788: (arg0: unknown) => unknown; method_3194: (arg0: unknown) => unknown };
                field_2370: { method_2081: () => unknown };
                field_1663: typeof PlayerList;
                sceneManager: { method_1785: () => unknown };
                field_1816: typeof ChatHistory;
                field_1815: typeof RelationshipManager;
                field_3813: typeof class_13;
            },
            arg1: number,
            arg2: number
        ) => unknown;
        method_2626: (
            arg0: {
                method_3407: () => unknown;
                method_1781: () => InterfaceList;
                method_3502: () => typeof ComponentPool;
                method_3503: () => number;
                method_3156: () => unknown[];
                method_944: () => number;
                method_3504: () => unknown[];
                method_3505: () => number;
                method_3506: () => void;
                method_3507: () => number;
                method_3207: () => boolean;
                method_3508: () => unknown;
                method_3209: (arg0: number) => undefined;
                method_3190: () => unknown;
                method_3191: (arg0: { getStaticID: unknown; method_1713: unknown }) => void;
                method_2306: () => void;
                method_2655: () => boolean;
                method_3110: () => boolean;
                method_3509: (arg0: boolean) => void;
                method_3041: () => unknown;
                method_3408: (arg0: unknown) => void;
                method_3409: () => { x: unknown; y: unknown; w: unknown; field_218: unknown };
                method_3406: () => boolean;
                method_3510: (arg0: boolean) => void;
                method_3511: (arg0: unknown) => void;
                method_2656: () => boolean;
                method_2657: () => number;
                method_3512: () => number;
                method_3513: () => string | null;
                method_3514: (arg0: string | null) => void;
                method_3515: () => null;
                method_3516: (arg0: unknown) => void;
                method_3517: () => number;
                method_2796: () => unknown;
                method_2797: () => unknown;
                method_2795: () => number;
                method_3133: (arg0: number) => void;
                method_3134: (arg0: number) => void;
                method_3131: (arg0: number) => void;
                method_3518: () => number;
                method_3519: () => number;
                method_3132: (arg0: number) => void;
                method_3520: () => number;
                method_3521: (arg0: { method_2053: unknown; method_2055: unknown }) => void;
                method_3522: () => undefined;
                method_3523: () => undefined;
                method_3524: (arg0: boolean) => void;
                method_3525: () => boolean;
                method_27: (arg0: {
                    method_2233: unknown;
                    method_3499: unknown;
                    js5ResourceProvider: unknown;
                    field_259: unknown;
                    field_2371: unknown;
                    field_1523: unknown;
                    field_1482: unknown;
                    clientParameters: unknown;
                    field_3249: unknown;
                    field_3757: unknown;
                    getMainState: unknown;
                    field_3758: unknown;
                    field_1662: unknown;
                    field_3076: unknown;
                    field_3812: unknown;
                    field_1707: unknown;
                    field_2370: unknown;
                    field_1663: unknown;
                    sceneManager: unknown;
                    field_1816: unknown;
                    field_1815: unknown;
                    field_3813: unknown;
                }) => void;
                method_1923: (arg0: number, arg1: number) => void;
                method_142: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3206: (arg0: number) => void;
                method_3526: () => void;
                method_1782: (arg0: unknown) => void;
                method_3527: () => void;
                method_3205: (arg0: number) => undefined;
                method_3208: (arg0: { method_2068: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3210: (arg0: { getInterfaceID: unknown; method_2068: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3211: (arg0: { method_2068: unknown; method_2069: unknown }, arg1: number) => void;
                method_3528: () => undefined;
                method_3529: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3417: unknown }
                ) => undefined;
                method_3212: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2589: (arg0: { method_1713: unknown; getStaticID: unknown; method_2589: unknown } | undefined) => class_117;
                method_3530: (
                    arg0: { method_2614: unknown; method_2599: unknown; method_1713: unknown; getStaticID: unknown; method_2589: unknown },
                    arg1: unknown
                ) => number;
                method_3531: (arg0: {
                    method_2611: unknown;
                    method_1713: unknown;
                    getStaticID: unknown;
                    method_2589: unknown;
                }) => string | null;
                method_3532: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2631: unknown;
                        getCurrentHeight: unknown;
                        method_2133: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2639: unknown;
                        method_1713: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3533: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2568: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2570: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2574: unknown;
                        method_2576: unknown;
                        getAspectRatioheight: unknown;
                        method_2614: unknown;
                        method_2285: unknown;
                        method_2566: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2567: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3417: unknown }
                ) => void;
                method_3213: (arg0: number) => void;
                method_3189: (
                    arg0: {
                        method_2614: unknown;
                        method_2285: unknown;
                        method_1713: unknown;
                        getStaticID: unknown;
                        method_2123: unknown;
                        method_2581: unknown;
                        method_2583: unknown;
                        method_2589: unknown;
                        method_2611: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_3188: () => undefined;
                method_3410: (
                    arg0: { method_3417: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3534: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2646: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2645: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3535: () => unknown;
                method_3536: () => number;
                method_3537: () => number;
                method_3479: (arg0: number, arg1: number, arg2: unknown) => void;
                method_3480: () => { texture: unknown; width: unknown; height: unknown; field_320: unknown; field_322: unknown };
                method_3193: (
                    arg0: {
                        method_2614: unknown;
                        method_2285: unknown;
                        method_2616: unknown;
                        method_2123: unknown;
                        method_1713: unknown;
                        getStaticID: unknown;
                        method_2589: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3538: (
                    arg0: { method_2603: unknown; method_1713: unknown; getStaticID: unknown; method_2589: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_3192: () => undefined;
                method_3539: () => void;
            },
            arg1: {
                method_2233: () => { field_1129: unknown };
                method_3499: () => unknown;
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_259: {
                    field_928: { method_870: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_510: () => unknown;
                    method_191: () => unknown;
                    method_1333: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1360: number;
                    field_1361: number;
                    method_192: () => unknown;
                    method_927: () => unknown;
                    method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_928: () => unknown;
                };
                field_2371: typeof class_108;
                field_1523: unknown;
                field_1482: typeof GameStateManager;
                clientParameters: { field_2498: { value: unknown }; field_2500: { value: unknown } };
                field_3249: typeof RS2ClientConsole;
                field_3757: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3758: typeof EntityOverlay;
                field_1662: typeof NPCList;
                field_3076: {
                    mainDraw: () => unknown;
                    method_3500: () => number;
                    isOpen: () => boolean;
                    method_444: () => unknown;
                    method_3501: (arg0: unknown) => unknown;
                    method_3540: (arg0: unknown) => unknown;
                };
                field_3812: { method_3541: (arg0: unknown) => unknown };
                field_1707: { method_1788: (arg0: unknown) => unknown; method_3194: (arg0: unknown) => unknown };
                field_2370: { method_2081: () => unknown };
                field_1663: typeof PlayerList;
                sceneManager: { method_1785: () => unknown };
                field_1816: typeof ChatHistory;
                field_1815: typeof RelationshipManager;
                field_3813: typeof class_13;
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
    field_6178.field_259.method_191();
    field_6178.field_259.method_1333(arg3, arg4, arg5, arg6);
    if (field_6178.field_259.field_1360 <= 0 || field_6178.field_259.field_1361 <= 0) {
        field_6178.field_259.method_192();
        return;
    }
    const var1 = ComponentDrag.method_2902();
    for (let var2 = 0; var2 < arg0.length; var2++) {
        const var3 = arg0[var2];
        if (var3 === undefined || var3 === null) {
            continue;
        }
        if (var3.method_2578() && !(isWideLoginFooter as ((arg0: typeof var3, arg1: unknown) => boolean) & typeof isWideLoginFooter)(var3, (field_6178.field_1482.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_2783: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => number }).getLoginInterface())) {
            continue;
        }
        let var4 = arg1 + var3.getCurrentX();
        let var5 = arg2 + var3.getCurrentY();
        if (var1 === var3) {
            const var6 = var3.method_2609();
            if (var6 === DragRenderBehaviour.field_3008 || var6 === DragRenderBehaviour.field_3010 || (((method_4830 as ((arg0: typeof var1) => ReturnType<typeof method_4830>) & typeof method_4830)(var1) as { method_2559: () => unknown; }).method_2559() && var6 !== DragRenderBehaviour.field_3011)) {
                if (!ComponentDrag.method_2922()) {
                    ComponentDrag.method_2923(true);
                    ComponentDrag.method_2925(arg1, arg2);
                    continue;
                }
            }
            if (ComponentDrag.method_2916() && ComponentDrag.method_2920() && var6 !== DragRenderBehaviour.field_3011) {
                const var7 = method_4820();
                var4 = var7[0];
                var5 = var7[1];
            }
        }
        if ((var3.method_1203 as ((arg0: typeof field_6178, arg1: number, arg2: number) => ReturnType<typeof var3.method_1203>) & typeof var3.method_1203)(field_6178, var4, var5)) {
            (
                var3.method_2626 as ((arg0: typeof InterfaceManager, arg1: typeof field_6178, arg2: number, arg3: number) => void) &
                    typeof var3.method_2626
            )(InterfaceManager, field_6178, var4, var5);
        }
    }
    field_6178.field_259.method_192();
};
// 789 obf: bootstrap.xs._ohr
(InterfaceManager.method_2645 as typeof InterfaceManager.method_2645 | typeof method_4814) = method_4814;
// 789 obf: bootstrap.xs.E
let field_6228: Framebuffer;

// 789 obf: bootstrap.xs._ohs
InterfaceManager.method_3535 = () => {
    return field_6228;
};
// 789 obf: bootstrap.xs.C
let field_6229: number;

// 789 obf: bootstrap.xs._ohu
InterfaceManager.method_3536 = (): number => {
    return field_6229;
};
// 789 obf: bootstrap.xs.a5
let field_6230: number;

// 789 obf: bootstrap.xs._ohv
InterfaceManager.method_3537 = (): number => {
    return field_6230;
};

// 789 obf: bootstrap.xs.X
const method_4840 = (arg0: number, arg1: number, arg2: unknown): void => {
    field_6178.field_259.field_928.method_870();
    field_6178.field_259.method_927();
    field_6229 = arg0;
    field_6230 = arg1;
    if (field_6228 === undefined || field_6228.getWidth() < field_6229 || field_6228.getHeight() < field_6230) {
        if (field_6228 !== undefined) {
            field_6228.method_167();
        }
        field_6228 = field_6178.field_259.method_188(
            Math.max(field_6228 === undefined ? 0 : field_6228.getWidth(), field_6229),
            Math.max(field_6228 === undefined ? 0 : field_6228.getHeight(), field_6230),
            true,
            false,
            false
        );
        field_6228.method_166();
    }
    field_6178.field_259.bindOnscreenFramebuffer(field_6228);
    EffectManager.method_716(arg2 as EffectState);
    field_6178.field_259.method_248(0, 0, field_6229, field_6230);
    field_6178.field_259.method_193(0, 0, field_6229, field_6230);
    field_6178.field_259.gl.clear(field_6178.field_259.gl.DEPTH_BUFFER_BIT | field_6178.field_259.gl.COLOR_BUFFER_BIT);
};
// 789 obf: bootstrap.xs._ohw
InterfaceManager.method_3479 = method_4840;
// 789 obf: bootstrap.xs.d
const field_6231 = {
    // 789 obf: bootstrap.xs.texture
    texture: undefined,
    // 789 obf: bootstrap.xs.width
    width: undefined as number | undefined,
    // 789 obf: bootstrap.xs.height
    height: undefined as number | undefined,
    // 789 obf: bootstrap.xs._gfv
    field_320: undefined as number | undefined,
    // 789 obf: bootstrap.xs._gfw
    field_322: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_320: number; field_322: number };

// 789 obf: bootstrap.xs._ohx
InterfaceManager.method_3480 = () => {
    field_6178.field_259.bindOnscreenFramebuffer(null);
    field_6178.field_259.method_928();
    (
        EffectManager.method_716 as ((arg0: null) => void) & typeof EffectManager.method_716 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_716)
    )(EffectManager.method_714());
    field_6231.texture = field_6228.method_518();
    field_6231.width = field_6229;
    field_6231.height = field_6230;
    field_6231.field_320 = field_6229 / field_6228.getWidth();
    field_6231.field_322 = field_6230 / field_6228.getHeight();
    return field_6231;
};

// 789 obf: bootstrap.xs._ohz
Object.defineProperty(InterfaceManager, 'method_3193', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 789 obf: bootstrap._hjx
            method_2614: () => { method_2502: () => unknown };

            // 789 obf: bootstrap._gdz
            method_2285: () => number;

            // 789 obf: bootstrap._hkb
            method_2616: () => unknown;

            // 789 obf: bootstrap._hkq
            method_2123: () => number;

            // 789 obf: bootstrap._hfk
            method_1713: () => number;

            // 789 obf: bootstrap._hfl
            getStaticID: () => number;

            // 789 obf: bootstrap._hif
            method_2589: () => class_117 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => {
        if (arg0 === null) {
            return;
        }
        const var1 = arg0.method_2614();
        if (var1 !== undefined && var1.method_2502() !== null) {
            const var2 = new HookRequest(
                var1.method_2502(),
                arg0.method_2285(),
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
            field_6178.field_1707.method_3194(var2);
        }
        if (!(method_4830(arg0) as { method_2553: (arg0: number) => unknown }).method_2553(arg3 - 1)) {
            return;
        }
        const var3 = field_6178.field_2370.method_2081();
        if (var3 === undefined) {
            return;
        }
        if (arg0.method_2616() !== null) {
            (
                method_4817 as ((arg0: typeof var3, arg1_2: number, arg2_2: typeof arg1, arg3: typeof arg2, arg4: unknown) => void) &
                    typeof method_4817
            )(var3, arg3, arg1, arg2, arg0.method_2616());
        } else if (arg3 === 1) {
            (
                method_4816 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2251: number; field_2252: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4816
            )(var3, ClientProt.field_2266, arg1, arg2, arg0.method_2123());
        } else if (arg3 === 2) {
            (
                method_4816 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2251: number; field_2252: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4816
            )(var3, ClientProt.field_2267, arg1, arg2, arg0.method_2123());
        } else if (arg3 === 3) {
            (
                method_4816 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2251: number; field_2252: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4816
            )(var3, ClientProt.field_2268, arg1, arg2, arg0.method_2123());
        } else if (arg3 === 4) {
            (
                method_4816 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2251: number; field_2252: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4816
            )(var3, ClientProt.field_2269, arg1, arg2, arg0.method_2123());
        } else if (arg3 === 5) {
            (
                method_4816 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2251: number; field_2252: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4816
            )(var3, ClientProt.field_2270, arg1, arg2, arg0.method_2123());
        } else if (arg3 === 6) {
            (
                method_4816 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2251: number; field_2252: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4816
            )(var3, ClientProt.field_2271, arg1, arg2, arg0.method_2123());
        } else if (arg3 === 7) {
            (
                method_4816 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2251: number; field_2252: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4816
            )(var3, ClientProt.field_2272, arg1, arg2, arg0.method_2123());
        } else if (arg3 === 8) {
            (
                method_4816 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2251: number; field_2252: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4816
            )(var3, ClientProt.field_2273, arg1, arg2, arg0.method_2123());
        } else if (arg3 === 9) {
            (
                method_4816 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2251: number; field_2252: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4816
            )(var3, ClientProt.field_2274, arg1, arg2, arg0.method_2123());
        } else if (arg3 === 10) {
            (
                method_4816 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2251: number; field_2252: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4816
            )(var3, ClientProt.field_2275, arg1, arg2, arg0.method_2123());
        }
    }
});
// 789 obf: bootstrap.xs.U
method_4815 = InterfaceManager.method_3193;

// 789 obf: bootstrap.xs.aF
method_4816 = (arg0, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
    const var1 = arg0.method_2082(arg1);
    var1.packet.method_329(arg4);
    var1.packet.method_347(arg2);
    var1.packet.method_329(arg3);
    arg0.method_2083(var1);
};

// 789 obf: bootstrap.xs.af
method_4817 = (arg0, arg1: number, arg2: unknown, arg3: unknown, arg4): void => {
    const var1 = arg0.method_2082(ClientProt.field_2355);
    var1.packet.method_187(7 + arg4.length + 1);
    var1.packet.method_287(arg4);
    var1.packet.method_186(arg3);
    var1.packet.method_319(arg1);
    var1.packet.method_347(arg2);
    arg0.method_2083(var1);
};

// 789 obf: bootstrap.xs._oib
InterfaceManager.method_3538 = (arg0, arg1: number, arg2: number, arg3: { method_3417: () => unknown } | null) => {
    if (ComponentDrag.method_2902() !== null || field_6178.field_3076.isOpen()) {
        return;
    }
    if (arg0 === null) {
        return;
    }
    const var1 = method_4830(arg0);
    if ((var1 as { method_2556: () => number }).method_2556() === 0 && !(var1 as { method_2559: () => unknown }).method_2559() && arg0.method_2603() === null) {
        return;
    }
    ComponentDrag.method_2904(arg0, arg3);
    let var2 = method_4821();
    if (var2 === null) {
        var2 = arg0.method_2603();
    }
    ComponentDrag.method_2905(var2);
    ComponentDrag.method_2910(arg1, arg2);
    ComponentDrag.method_2914(0);
    ComponentDrag.method_2917(false);
};
// 789 obf: bootstrap.xs.P
method_4818 = InterfaceManager.method_3538;

// 789 obf: bootstrap.xs.am
method_4819 = () => {
    let var1: HookRequest;

    const var2 = ComponentDrag.method_2902();
    ComponentDrag.method_2915();
    if (!ComponentDrag.method_2918() || !ComponentDrag.method_2920()) {
        if (ComponentDrag.method_2913() > 1) {
            ComponentDrag.method_2904(null, null);
            ComponentDrag.method_2905(null);
        }
        return;
    }
    const var3 = method_4820();
    let var4: number;
    let var5: number;
    if (ComponentDrag.method_2926()) {
        var4 = var3[0];
        var5 = var3[1];
    } else {
        const var6 = (ComponentDrag.getBounds() as { method_521: () => unknown }).method_521();
        var4 = var3[0] - (var6 as number[])[0] + (ComponentDrag.getLayer() as { method_2625: () => number }).method_2625();
        var5 = var3[1] - (var6 as number[])[1] + (ComponentDrag.getLayer() as { method_2134: () => number }).method_2134();
    }
    if (!Mouse.method_719()) {
        if (ComponentDrag.method_2916()) {
            method_4810();
            const var7: HookProperties = (var2 as { method_2614: () => HookProperties }).method_2614();
            let var8 = null;
            if (var7 !== undefined) {
                var8 = var7.method_2471();
            }
            if (var8 !== null) {
                if (ComponentDrag.method_2906() !== null) {
                    var1 = new HookRequest(
                        var8,
                        (var2 as { method_2285: () => number }).method_2285(),
                        var2,
                        ComponentDrag.method_2906(),
                        var4,
                        var5,
                        true
                    );
                } else {
                    var1 = new HookRequest(var8, (var2 as { method_2285: () => number }).method_2285(), var2, undefined, var4, var5, true);
                }
                field_6178.field_1707.method_3194(var1);
            }
            if (ComponentDrag.method_2906() !== null && method_4821() !== null) {
                method_4822();
            }
        } else {
            const var9 = ComponentDrag.method_2909();
            const var10: number[] = ComponentDrag.method_2911();
            field_6178.field_3076.method_3540([(var9[0] as number) + var10[0], (var9[1] as number) + var10[1]]);
        }
        ComponentDrag.method_2904(null, null);
        ComponentDrag.method_2905(null);
    } else {
        if (ComponentDrag.method_2913() > (var2 as { method_2607: () => number }).method_2607()) {
            const var11: number[] = ComponentDrag.method_2911();
            const var12 = var3[0] - var11[0];
            const var13 = var3[1] - var11[1];
            const var14 = (var2 as { method_2605: () => unknown }).method_2605();
            if (var12 > (var14 as number) || var12 < -(var14 as number) || var13 > (var14 as number) || var13 < -(var14 as number)) {
                ComponentDrag.method_2917(true);
            }
        }
        const var15: HookProperties = (var2 as { method_2614: () => HookProperties }).method_2614();
        let var16 = null;
        if (var15 !== undefined) {
            var16 = var15.method_2469();
        }
        if (var16 !== null && ComponentDrag.method_2916()) {
            var1 = new HookRequest(var16, (var2 as { method_2285: () => number }).method_2285(), var2, undefined, var4, var5, true);
            field_6178.field_1707.method_3194(var1);
        }
    }
};

// 789 obf: bootstrap.xs.aq
method_4820 = () => {
    const var1 = ComponentDrag.method_2902();
    const var2 = Mouse.method_720();
    const var3 = ComponentDrag.method_2909();
    const var4 = [var2.x - (var3[0] as number), var2.y - (var3[1] as number)];
    const var5 = ComponentDrag.getBounds();
    const var6 = (var5 as { method_521: () => unknown }).method_521();
    const var7 = (var5 as { method_522: () => unknown }).method_522();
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

// 789 obf: bootstrap.xs.a2
method_4821 = () => {
    let var1 = ComponentDrag.method_2902();
    const var2 = (method_4830 as ((arg0: typeof var1) => ReturnType<typeof method_4830>) & typeof method_4830)(var1);
    if ((var2 as { method_2559: () => unknown }).method_2559()) {
        return ComponentDrag.method_2927();
    }
    const var3 = (var2 as { method_2556: () => unknown }).method_2556();
    if (var3 === 0) {
        return null;
    }
    for (let var4 = 0; var4 < (var3 as number); var4++) {
        var1 = (
            method_4828 as ((arg0: typeof var1, arg1: null) => ReturnType<typeof method_4828>) & typeof method_4828 as ((
                arg0: typeof var1,
                arg1: unknown
            ) => unknown) &
                (((arg0: typeof var1, arg1: null) => ReturnType<typeof method_4828>) & typeof method_4828)
        )(var1, ComponentDrag.method_2903());
        if (var1 === null || var1 === undefined) {
            return ComponentDrag.method_2927();
        }
    }
    return var1;
};

// 789 obf: bootstrap.xs._oid
Object.defineProperty(InterfaceManager, 'method_3192', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        if (field_6199 === null) {
            return;
        }
        const var1 = field_6178.field_2370.method_2081();
        const var2 = var1.method_2082(ClientProt.field_2308);
        (var2 as { packet: { method_329: (arg0: unknown) => void } }).packet.method_329(field_6199.getStaticID());
        (var2 as { packet: { method_347: (arg0: unknown) => void } }).packet.method_347(field_6199.method_1713());
        var1.method_2083(var2 as { packet: unknown });
    }
});

// 789 obf: bootstrap.xs._oie
InterfaceManager.method_3539 = (): void => {
    const var1 = ComponentDrag.method_2902();
    const var2 = ComponentDrag.method_2906();
    if (var1 === null || var2 === null) {
        throw new Error('1096 ');
    }
    const var3 = field_6178.field_2370.method_2081();
    const var4 = var3.method_2082(ClientProt.field_2264);
    (var4 as { packet: { method_329: (arg0: unknown) => void } }).packet.method_329((var2 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { method_347: (arg0: unknown) => void } }).packet.method_347((var1 as { method_1713: () => unknown }).method_1713());
    (var4 as { packet: { method_345: (arg0: unknown) => void } }).packet.method_345((var2 as { method_1713: () => unknown }).method_1713());
    (var4 as { packet: { method_329: (arg0: unknown) => void } }).packet.method_329((var1 as { method_2123: () => unknown }).method_2123());
    (var4 as { packet: { method_327: (arg0: unknown) => void } }).packet.method_327((var2 as { method_2123: () => unknown }).method_2123());
    (var4 as { packet: { method_328: (arg0: unknown) => void } }).packet.method_328((var1 as { getStaticID: () => unknown }).getStaticID());
    var3.method_2083(var4 as { packet: unknown });
};
// 789 obf: bootstrap.xs.M
method_4822 = InterfaceManager.method_3539;
