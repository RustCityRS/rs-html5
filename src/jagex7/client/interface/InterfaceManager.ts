import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { SceneManager } from '../../game/runetek5/scene/SceneManager';
import type { class_161 } from '../../unidentified/class_161';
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
import type { class_87 } from '../../unidentified/class_87';
import { GameCursor } from '../../../host/GameCursor';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { ModeGame } from '../../constants/ModeGame';
import { Priority } from '../../constants/Priority';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { StringTools_ } from '../../core/stringtools/StringTools';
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
import { class_107 } from '../../unidentified/class_107';
import { class_49 } from '../../unidentified/class_49';
import { class_163 } from '../../unidentified/class_163';
import { class_3 } from '../../unidentified/class_3';
import { class_173 } from '../../unidentified/class_173';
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

// 780 obf: bootstrap.gq.aY
let method_4522: (arg0: number) => void;
// 780 obf: bootstrap.gq.a5
let method_4523: () => void;
// 780 obf: bootstrap.gq.a7
let method_4524: (arg0: number, arg1: unknown) => unknown;
// 780 obf: bootstrap.gq.M
let method_4525: (arg0: unknown, arg1: unknown) => unknown;
// 780 obf: bootstrap.gq.aR
let method_4526: () => void;
// 780 obf: bootstrap.gq.aW
let method_4527: () => void;
// 780 obf: bootstrap.gq.aP
let method_4528: (arg0: boolean) => void;
// 780 obf: bootstrap.gq.aT
let method_4529: () => void;
// 780 obf: bootstrap.gq.aQ
let method_4530: (arg0: number) => undefined;
// 780 obf: bootstrap.gq.aM
let method_4531: (
    arg0:
        | {
              // 780 obf: bootstrap._hdf
              getInterfaceID: () => number;

              // 780 obf: bootstrap._hdm
              method_1688: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
) => void;
// 780 obf: bootstrap.gq.ak
let method_4532: (arg0: boolean) => void;
// 780 obf: bootstrap.gq.v
let method_4533: (
    arg0: {
        // 780 obf: bootstrap._kvm
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 780 obf: bootstrap.gq.bF
let method_4534: (
    arg0: {
        method_1099: () => number;
        getCurrentWidth: () => number;
        method_2407: () => number;
        getCurrentHeight: () => number;
        method_2409: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2416: () => unknown;
        method_1687: () => number;
    }[],
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 780 obf: bootstrap.gq.I
let method_4535: (
    arg0: {
        getCurrentWidth: () => unknown;
        getCurrentHeight: () => unknown;
        method_1695: () => number;
        setCurrentWidth: (arg0: unknown) => void;
        getDataWidth: () => unknown;
        method_1697: () => number;
        setCurrentHeight: (arg0: unknown) => void;
        getDataHeight: () => unknown;
        method_1703: () => number;
        method_1705: () => number;
        getAspectRatioheight: () => number;
        method_1745: () => { method_1644: () => unknown };
        method_1489: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 780 obf: bootstrap.gq.c
let method_4536: (
    arg0: {
        method_1691: () => number;
        setCurrentX: (arg0: number) => void;
        getDataX: () => number;
        getCurrentWidth: () => number;
        method_1693: () => number;
        setCurrentY: (arg0: number) => void;
        getDataY: () => number;
        getCurrentHeight: () => number;
    },
    arg1: number,
    arg2: number
) => void;
// 780 obf: bootstrap.gq.h
let method_4537: () => void;
// 780 obf: bootstrap.gq.bD
let method_4538: (arg0: number, arg1: number) => boolean;
// 780 obf: bootstrap.gq.ag
let method_4539: (
    arg0: {
        method_1099: () => number;
        method_2416: () => unknown;
        method_1687: () => number;
        method_1745: () => { method_1637: () => unknown; method_1639: () => unknown };
        method_1489: () => unknown;
        getStaticID: () => number;
        getParentLayerID: () => unknown;
    }[],
    arg1: number
) => void;
// 780 obf: bootstrap.gq.an
let method_4540: () => undefined;
// 780 obf: bootstrap.gq.s
let method_4541: () => void;
// 780 obf: bootstrap.gq.aH
let method_4542: (arg0: {
    method_1721: () => {
        method_1663: () => unknown[][];
        method_1669: () => unknown;
        method_1671: () => number[];
        method_1665: () => unknown[][];
        method_1667: () => number[];
        method_1670: (arg0: Int32Array) => void;
    };
    method_1687: () => number;
    getStaticID: () => number;
    method_1723: () => string;
    method_1745: () => { method_1586: () => unknown };
    method_1489: () => number;
    method_1757: () => number;
    method_1711: () => number;
    method_1713: () => number;
    method_1720: () => class_107 | undefined;
    method_1742: () => string;
    method_1747: () => unknown;
}) => void;
// 780 obf: bootstrap.gq.m
let method_4543: (
    arg0: {
        method_1745: () => {
            method_1619: () => unknown;
            method_1564: () => boolean;
            method_1647: () => boolean;
            method_1648: (arg0: boolean) => void;
            method_1568: () => unknown;
            method_1570: () => unknown;
            method_1572: () => unknown;
            method_1574: () => unknown;
            method_1645: () => boolean;
            method_1646: (arg0: boolean) => void;
            method_1576: () => unknown;
            method_1578: () => unknown;
            method_1580: () => unknown;
            method_1613: () => unknown;
            method_1649: () => number;
            method_1565: () => boolean;
            method_1602: () => unknown;
            method_1657: () => number;
            method_1604: () => unknown[];
            method_1658: (arg0: number) => void;
            method_1606: () => unknown;
            method_1659: () => number;
            method_1608: () => unknown[];
            method_1660: (arg0: number) => void;
            method_1610: () => unknown;
            method_1661: () => number;
            method_1611: () => unknown[];
            method_1662: (arg0: number) => void;
            method_1590: () => unknown;
            method_1651: () => number;
            method_1592: () => unknown[];
            method_1652: (arg0: number) => void;
            method_1594: () => unknown;
            method_1653: () => number;
            method_1596: () => unknown;
            method_1654: (arg0: number) => void;
            method_1598: () => unknown;
            method_1655: () => number;
            method_1600: () => unknown;
            method_1656: (arg0: number) => void;
            method_1622: () => unknown;
            method_1625: () => unknown;
            method_1627: () => unknown;
            method_1629: () => unknown;
            method_1631: () => unknown;
            method_1635: () => unknown;
            method_1633: () => unknown;
            method_1641: () => unknown;
            method_1650: (arg0: number) => void;
            method_1623: () => unknown;
        };
        method_1489: () => number;
    },
    arg1: number,
    arg2: number,
    arg3: boolean,
    arg4: boolean,
    arg5: boolean,
    arg6: {
        // 780 obf: bootstrap.position
        position: { x: number; y: number };
    }
) => void;
// 780 obf: bootstrap.gq.ad
let method_4544: (
    arg0: {
        method_1707: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_1740: () => number;
        method_1229: (
            arg0: {
                method_2625: () => { field_1322: unknown };
                method_2697: () => unknown;
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_266: {
                    field_927: { method_768: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_569: () => unknown;
                    method_748: () => unknown;
                    method_1282: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1265: number;
                    field_1266: number;
                    method_749: () => unknown;
                    method_769: () => unknown;
                    method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_770: () => unknown;
                };
                field_1427: unknown;
                field_1459: typeof GameStateManager;
                clientParameters: { field_2010: { value: unknown }; field_2008: { value: unknown } };
                field_3123: { method_567: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_3134: { method_567: () => unknown; mainDraw: () => unknown };
                getMainState: () => number;
                method_2624: () => boolean;
                field_3122: { method_567: (arg0: unknown) => unknown };
                field_1461: { method_382: () => unknown; method_383: () => unknown };
                field_3047: {
                    mainDraw: () => unknown;
                    method_2699: () => number;
                    isOpen: () => boolean;
                    method_179: () => unknown;
                    method_2700: (arg0: unknown) => unknown;
                    method_2776: (arg0: unknown) => unknown;
                };
                field_3135: { method_2777: (arg0: unknown) => unknown };
                field_3124: { method_2778: (arg0: unknown) => unknown; method_2779: (arg0: unknown) => unknown };
                field_2013: { method_1555: () => unknown };
                field_1460: { method_382: () => unknown; method_383: () => unknown };
                sceneManager: { method_1518: () => unknown };
                field_3136: { method_2780: () => unknown };
                field_3137: { method_2781: () => unknown };
                field_3138: { method_2782: () => unknown };
            },
            arg1: number,
            arg2: number
        ) => unknown;
        method_1761: (
            arg0: {
                method_2673: () => unknown;
                method_2701: () => InterfaceList;
                method_2702: () => typeof ComponentPool;
                method_2703: () => number;
                method_2704: () => unknown[];
                method_395: () => number;
                method_2705: () => unknown[];
                method_2706: () => number;
                method_2707: () => void;
                method_2708: () => number;
                method_2709: () => boolean;
                method_2710: () => unknown;
                method_2711: (arg0: number) => undefined;
                method_2591: () => unknown;
                method_2712: (arg0: { getStaticID: unknown; method_1687: unknown }) => void;
                method_2713: () => void;
                method_2694: () => boolean;
                method_2689: () => boolean;
                method_2714: (arg0: boolean) => void;
                method_2631: () => unknown;
                method_2674: (arg0: unknown) => void;
                method_2675: () => { x: unknown; y: unknown; w: unknown; field_1050: unknown };
                method_2672: () => boolean;
                method_2715: (arg0: boolean) => void;
                method_2716: (arg0: unknown) => void;
                method_2695: () => boolean;
                method_2696: () => number;
                method_2717: () => number;
                method_2718: () => string | null;
                method_2719: (arg0: string | null) => void;
                method_2720: () => null;
                method_2721: (arg0: unknown) => void;
                method_2722: () => number;
                method_2723: () => unknown;
                method_2724: () => unknown;
                method_2725: () => number;
                method_2726: () => number;
                method_2727: (arg0: unknown) => void;
                method_2728: () => void;
                method_2729: (arg0: unknown) => void;
                method_2730: (arg0: unknown) => void;
                method_2731: (arg0: unknown) => void;
                method_2732: (arg0: unknown) => void;
                method_2733: (arg0: unknown) => void;
                method_2734: () => void;
                method_2735: () => void;
                method_2736: () => void;
                method_2737: () => void;
                method_2632: () => void;
                method_2738: (arg0: number) => void;
                method_2739: (arg0: number) => void;
                method_2740: (arg0: number) => void;
                method_2741: () => number;
                method_2742: () => number;
                method_2743: (arg0: number) => void;
                method_2744: () => number;
                method_2745: (arg0: { method_2612: unknown; method_2614: unknown }) => void;
                method_2746: () => undefined;
                method_2747: () => undefined;
                method_2748: (arg0: boolean) => void;
                method_2749: () => boolean;
                method_7: (arg0: {
                    method_2625: unknown;
                    method_2697: unknown;
                    js5ResourceProvider: unknown;
                    field_266: unknown;
                    field_1427: unknown;
                    field_1459: unknown;
                    clientParameters: unknown;
                    field_3123: unknown;
                    field_3134: unknown;
                    getMainState: unknown;
                    method_2624: unknown;
                    field_3122: unknown;
                    field_1461: unknown;
                    field_3047: unknown;
                    field_3135: unknown;
                    field_3124: unknown;
                    field_2013: unknown;
                    field_1460: unknown;
                    sceneManager: unknown;
                    field_3136: unknown;
                    field_3137: unknown;
                    field_3138: unknown;
                }) => void;
                method_1549: (arg0: number, arg1: number) => void;
                method_567: (arg0: number) => undefined;
                mainDraw: (arg0: unknown) => void;
                method_2750: (arg0: number) => void;
                method_2751: () => void;
                method_2752: (arg0: unknown) => void;
                method_2753: () => void;
                method_2754: (arg0: number) => undefined;
                method_2755: (arg0: { method_1688: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_2756: (arg0: { getInterfaceID: unknown; method_1688: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_2757: (arg0: { method_1688: unknown; method_2783: unknown }, arg1: number) => void;
                method_2758: () => undefined;
                method_2759: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_2664: unknown }
                ) => undefined;
                method_2760: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1720: (arg0: { method_1687: unknown; getStaticID: unknown; method_1720: unknown } | undefined) => class_107;
                method_2761: (
                    arg0: { method_1745: unknown; method_1730: unknown; method_1687: unknown; getStaticID: unknown; method_1720: unknown },
                    arg1: unknown
                ) => number;
                method_2762: (arg0: {
                    method_1742: unknown;
                    method_1687: unknown;
                    getStaticID: unknown;
                    method_1720: unknown;
                }) => string | null;
                method_2763: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2407: unknown;
                        getCurrentHeight: unknown;
                        method_2409: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2416: unknown;
                        method_1687: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_2764: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_1695: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_1697: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_1703: unknown;
                        method_1705: unknown;
                        getAspectRatioheight: unknown;
                        method_1745: unknown;
                        method_1489: unknown;
                        method_1691: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_1693: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_2664: unknown }
                ) => void;
                method_2765: (arg0: number) => void;
                method_2766: (
                    arg0: {
                        method_1745: unknown;
                        method_1489: unknown;
                        method_1687: unknown;
                        getStaticID: unknown;
                        method_1757: unknown;
                        method_1711: unknown;
                        method_1713: unknown;
                        method_1720: unknown;
                        method_1742: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2767: () => undefined;
                method_2676: (
                    arg0: { method_2664: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_2768: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2423: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2422: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2769: () => unknown;
                method_2770: () => number;
                method_2771: () => number;
                method_2482: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2483: () => { texture: unknown; width: unknown; height: unknown; field_463: unknown; field_464: unknown };
                method_2772: (
                    arg0: {
                        method_1745: unknown;
                        method_1489: unknown;
                        method_1747: unknown;
                        method_1757: unknown;
                        method_1687: unknown;
                        getStaticID: unknown;
                        method_1720: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_2773: (
                    arg0: { method_1734: unknown; method_1687: unknown; getStaticID: unknown; method_1720: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2774: () => undefined;
                method_2775: () => void;
            },
            arg1: {
                method_2625: () => { field_1322: unknown };
                method_2697: () => unknown;
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_266: {
                    field_927: { method_768: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_569: () => unknown;
                    method_748: () => unknown;
                    method_1282: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1265: number;
                    field_1266: number;
                    method_749: () => unknown;
                    method_769: () => unknown;
                    method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_770: () => unknown;
                };
                field_1427: unknown;
                field_1459: typeof GameStateManager;
                clientParameters: { field_2010: { value: unknown }; field_2008: { value: unknown } };
                field_3123: { method_567: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_3134: { method_567: () => unknown; mainDraw: () => unknown };
                getMainState: () => number;
                method_2624: () => boolean;
                field_3122: { method_567: (arg0: unknown) => unknown };
                field_1461: { method_382: () => unknown; method_383: () => unknown };
                field_3047: {
                    mainDraw: () => unknown;
                    method_2699: () => number;
                    isOpen: () => boolean;
                    method_179: () => unknown;
                    method_2700: (arg0: unknown) => unknown;
                    method_2776: (arg0: unknown) => unknown;
                };
                field_3135: { method_2777: (arg0: unknown) => unknown };
                field_3124: { method_2778: (arg0: unknown) => unknown; method_2779: (arg0: unknown) => unknown };
                field_2013: { method_1555: () => unknown };
                field_1460: { method_382: () => unknown; method_383: () => unknown };
                sceneManager: { method_1518: () => unknown };
                field_3136: { method_2780: () => unknown };
                field_3137: { method_2781: () => unknown };
                field_3138: { method_2782: () => unknown };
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
// 780 obf: bootstrap.gq.R
let method_4545: (
    arg0: {
        // 780 obf: bootstrap._hht
        method_1745: () => { method_1615: () => unknown };

        // 780 obf: bootstrap._gap
        method_1489: () => number;

        // 780 obf: bootstrap._hhw
        method_1747: () => unknown;

        // 780 obf: bootstrap._hir
        method_1757: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => number;

        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hgf
        method_1720: () => class_107 | undefined;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: number,
    arg4: string
) => undefined;
// 780 obf: bootstrap.gq.aN
let method_4546: (
    arg0: {
        method_1557: (arg0: unknown) => { packet: { method_337: (arg0: unknown) => void; method_357: (arg0: unknown) => void } };
        method_1558: (arg0: { packet: { method_337: (arg0: number) => void; method_357: (arg0: number) => void } }) => void;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
) => void;
// 780 obf: bootstrap.gq.am
let method_4547: (
    arg0: {
        method_1557: (arg0: unknown) => {
            packet: {
                method_286: (arg0: number) => void;
                method_339: (arg0: unknown) => void;
                method_330: (arg0: number) => void;
                method_356: (arg0: unknown) => void;
                method_297: (arg0: { length: unknown }) => void;
            };
        };
        method_1558: (arg0: {
            packet: {
                method_286: (arg0: number) => void;
                method_339: (arg0: number) => void;
                method_330: (arg0: number) => void;
                method_356: (arg0: number) => void;
                method_297: (arg0: { length: unknown }) => void;
            };
        }) => void;
    },
    arg1: number,
    arg2: unknown,
    arg3: unknown,
    arg4: {
        // 780 obf: bootstrap.length
        length: number;
    }
) => void;
// 780 obf: bootstrap.gq.O
let method_4548: (
    arg0: {
        // 780 obf: bootstrap._hhc
        method_1734: () => unknown;

        // 780 obf: bootstrap._hdh
        method_1687: () => number;

        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hgf
        method_1720: () => class_107 | undefined;
    },
    arg1: number,
    arg2: number,
    arg3: { method_2664: () => unknown } | null
) => undefined;
// 780 obf: bootstrap.gq.at
let method_4549: () => void;
// 780 obf: bootstrap.gq.aw
let method_4550: () => number[];
// 780 obf: bootstrap.gq.bk
let method_4551: () => unknown;
// 780 obf: bootstrap.gq.L
let method_4552: () => void;

// Candidate method: _oal = resetInterfaceAnimations
// Candidate method: _ocd = resumePauseButton

// 780 obf: bootstrap.gq.aC
let field_5610: {
    // 780 obf: bootstrap._cjx
    method_2625: () => { field_1322: { getValue: () => unknown } };

    // 780 obf: bootstrap._ckb
    method_2697: () => unknown;
    // 780 obf: bootstrap._bo
    js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => unknown };
    // 780 obf: bootstrap._bk
    field_266: {
        field_927: { method_768: () => void };
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_750: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_569: () => void;
        method_748: () => void;
        method_1282: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        field_1265: number;
        field_1266: number;
        method_749: () => void;
        method_769: () => void;
        method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_770: () => void;
    };
    // 780 obf: bootstrap._ib
    field_1427: unknown;
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;
    // 780 obf: bootstrap.clientParameters
    clientParameters: { field_2010: { value: { id: number } }; field_2008: { value: unknown } };
    // 780 obf: bootstrap._cnl
    field_3123: typeof RS2ClientConsole;
    // 780 obf: bootstrap._cnn
    field_3134: typeof ClientDebugOverlay;

    // 780 obf: bootstrap._cjm
    getMainState: () => number;

    // 780 obf: bootstrap._cke
    method_2624: () => unknown;
    // 780 obf: bootstrap._ckm
    field_3122: typeof EntityOverlay;
    // 780 obf: bootstrap._nv
    field_1461: typeof NPCList;
    // 780 obf: bootstrap._ckq
    field_3047: {
        mainDraw: () => void;
        method_2699: () => number;
        isOpen: () => unknown;
        method_179: () => void;
        method_2700: (arg0: {
            method_1707: () => unknown;
            method_1099: () => number;
            method_1689: () => unknown;
            method_1744: () => unknown;
            method_1762: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            getCurrentWidth: () => number;
            getCurrentHeight: () => number;
            opKeyEnabled: () => unknown;
            method_2543: () => boolean;
            method_1718: () => number;
            method_2547: () => number;
            method_1757: () => number;
            method_2559: () => number;
            method_2532: () => unknown;
            method_2530: () => number;
            method_1715: () => unknown;
            method_1709: () => number;
            method_1763: (
                arg0: {
                    method_2673: unknown;
                    method_2701: unknown;
                    method_2702: unknown;
                    method_2703: unknown;
                    method_2704: unknown;
                    method_395: unknown;
                    method_2705: unknown;
                    method_2706: unknown;
                    method_2707: unknown;
                    method_2708: unknown;
                    method_2709: unknown;
                    method_2710: unknown;
                    method_2711: unknown;
                    method_2591: unknown;
                    method_2712: unknown;
                    method_2713: unknown;
                    method_2694: unknown;
                    method_2689: unknown;
                    method_2714: unknown;
                    method_2631: unknown;
                    method_2674: unknown;
                    method_2675: unknown;
                    method_2672: unknown;
                    method_2715: unknown;
                    method_2716: unknown;
                    method_2695: unknown;
                    method_2696: unknown;
                    method_2717: unknown;
                    method_2718: unknown;
                    method_2719: unknown;
                    method_2720: unknown;
                    method_2721: unknown;
                    method_2722: unknown;
                    method_2723: unknown;
                    method_2724: unknown;
                    method_2725: unknown;
                    method_2726: unknown;
                    method_2727: unknown;
                    method_2728: unknown;
                    method_2729: unknown;
                    method_2730: unknown;
                    method_2731: unknown;
                    method_2732: unknown;
                    method_2733: unknown;
                    method_2734: unknown;
                    method_2735: unknown;
                    method_2736: unknown;
                    method_2737: unknown;
                    method_2632: unknown;
                    method_2738: unknown;
                    method_2739: unknown;
                    method_2740: unknown;
                    method_2741: unknown;
                    method_2742: unknown;
                    method_2743: unknown;
                    method_2744: unknown;
                    method_2745: unknown;
                    method_2746: unknown;
                    method_2747: unknown;
                    method_2748: unknown;
                    method_2749: unknown;
                    method_7: unknown;
                    method_1549: unknown;
                    method_567: unknown;
                    mainDraw: unknown;
                    method_2750: unknown;
                    method_2751: unknown;
                    method_2752: unknown;
                    method_2753: unknown;
                    method_2754: unknown;
                    method_2755: unknown;
                    method_2756: unknown;
                    method_2757: unknown;
                    method_2758: unknown;
                    method_2759: unknown;
                    method_2760: unknown;
                    method_1720: unknown;
                    method_2761: unknown;
                    method_2762: unknown;
                    method_2763: unknown;
                    method_2764: unknown;
                    method_2765: unknown;
                    method_2766: unknown;
                    method_2767: unknown;
                    method_2676: unknown;
                    method_2768: unknown;
                    method_2423: unknown;
                    method_2422: unknown;
                    method_2769: unknown;
                    method_2770: unknown;
                    method_2771: unknown;
                    method_2482: unknown;
                    method_2483: unknown;
                    method_2772: unknown;
                    method_2773: unknown;
                    method_2774: unknown;
                    method_2775: unknown;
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
            method_1759: () => number;
            method_1760: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2416: () => unknown;
            method_1687: () => number;
            method_1721: () => {
                method_1663: unknown;
                method_1669: unknown;
                method_1671: unknown;
                method_1665: unknown;
                method_1667: unknown;
                method_1670: unknown;
            };
            getStaticID: () => unknown;
            method_1723: () => unknown;
            method_1745: () => { method_1586: unknown };
            method_1489: () => unknown;
            method_1711: () => number;
            method_1713: () => number;
            method_1720: () => unknown;
            method_1742: () => string;
            method_1734: () => unknown;
            method_1747: () => unknown;
        }) => void;
        method_2776: (arg0: number[]) => void;
    };
    // 780 obf: bootstrap._cla
    field_3135: { method_2777: (arg0: unknown) => void };
    // 780 obf: bootstrap._ob
    field_3124: {
        method_2778: (arg0: unknown) => void;
        method_2779: (
            arg0: { method_2488: () => unknown; method_2489: () => { getStaticID: unknown; method_1688: unknown } } | HookRequest
        ) => void;
    };
    // 780 obf: bootstrap._clm
    field_2013: {
        method_1555: () =>
            | { method_1557: (arg0: unknown) => unknown; method_1558: (arg0: unknown) => void }
            | { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void };
    };
    // 780 obf: bootstrap._cmm
    field_1460: typeof PlayerList;
    // 780 obf: bootstrap._ckk
    sceneManager: { method_1518: () => unknown };
    // 780 obf: bootstrap._clq
    field_3136: typeof ChatHistory;
    // 780 obf: bootstrap._cmc
    field_3137: typeof RelationshipManager;
    // 780 obf: bootstrap._cmh
    field_3138: typeof class_161;
};
// 780 obf: bootstrap.gq.bb
let field_5611: {
    // 780 obf: bootstrap._brk
    method_768: () => void;
};
// 780 obf: bootstrap.gq.k
let field_5612: unknown;

// 780 obf: bootstrap.gq.y
let field_5613: InterfaceList;

// 780 obf: bootstrap.gq.W
const field_5614 = ComponentPool;

// 780 obf: bootstrap.gq.a9
let field_5615 = 0;

// 780 obf: bootstrap.gq.ac
const field_5616 = new Array<unknown>(10);

// 780 obf: bootstrap.gq.aV
let field_5617 = 0;

// 780 obf: bootstrap.gq.al
const field_5618 = new Array<{ keyChar: number; keyCode: unknown }>(10);

// 780 obf: bootstrap.gq.E
let field_5619 = 0;

// 780 obf: bootstrap.gq.a1
const field_5620 = 1;
// 780 obf: bootstrap.gq.a4
const field_5621 = 2;
// 780 obf: bootstrap.gq.S
const field_5622 = 4;
// 780 obf: bootstrap.gq.b
const field_5623 = 8;
// 780 obf: bootstrap.gq.f
let field_5624 = -1;
let field_5625 = -1;
// 780 obf: bootstrap.gq.q
let field_5626 = -1;

// 780 obf: bootstrap.gq.B
let field_5627: {
    // 780 obf: bootstrap._kvm
    getTopLevelComponents: () => unknown;

    // 780 obf: bootstrap._hdf
    getInterfaceID: () => unknown;
} | null = null;

// 780 obf: bootstrap.gq.af
const field_5628: Record<number, undefined> = {};

// 780 obf: bootstrap.gq.u
const field_5629: Record<number, class_107[]> = {};
// 780 obf: bootstrap.gq.aB
let field_5630: {
    // 780 obf: bootstrap._hdj
    getStaticID: () => number;

    // 780 obf: bootstrap._hdh
    method_1687: () => number;
} | null = null;

// 780 obf: bootstrap.gq.j
let field_5631 = false;

// 780 obf: bootstrap.gq.T
let field_5632 = true;

// 780 obf: bootstrap.gq.bf
let field_5633: unknown;

// 780 obf: bootstrap.gq.aA
const field_5634 = {
    // 780 obf: bootstrap.gq.x
    x: 0,
    // 780 obf: bootstrap.gq.y
    y: 0,
    // 780 obf: bootstrap.gq.w
    w: 0,
    // 780 obf: bootstrap.gq._bwl
    field_1050: 0
};

// 780 obf: bootstrap.gq.ai
let field_5635 = true;

// 780 obf: bootstrap.gq.av
const field_5636 = new ArrayQueue(false);

// 780 obf: bootstrap.gq.aa
const field_5637 = new ArrayQueue<HookRequest>(false);
// 780 obf: bootstrap.gq.ap
const field_5638 = new ArrayQueue<HookRequest>(false);
// 780 obf: bootstrap.gq.x
let field_5639 = false;

// 780 obf: bootstrap.gq.a6
let field_5640 = 0;

// 780 obf: bootstrap.gq.N
let field_5641 = -1;

// 780 obf: bootstrap.gq.i
let field_5642: string | null = null;

// 780 obf: bootstrap.gq.p
let field_5643: {} | null = null;

// 780 obf: bootstrap.gq.t
let field_5644 = -1;

// 780 obf: bootstrap.gq.V
let field_5645: unknown;

// 780 obf: bootstrap.gq.bA
let field_5646: unknown;

// 780 obf: bootstrap.gq.G
let field_5647: number;

// 780 obf: bootstrap.gq.aK
let field_5648 = 1;

// 780 obf: bootstrap.gq.a
const field_5649 = 32;
// 780 obf: bootstrap.gq.r
const field_5650 = field_5649 - 1;
// 780 obf: bootstrap.gq.ay
const field_5651 = new Array<unknown>(field_5649);
// 780 obf: bootstrap.gq.by
let field_5652 = 0;

// 780 obf: bootstrap.gq.g
const field_5653 = new Array<unknown>(field_5649);
// 780 obf: bootstrap.gq.br
let field_5654 = 0;

// 780 obf: bootstrap.gq.z
const field_5655 = new Array<unknown>(field_5649);
// 780 obf: bootstrap.gq.bm
let field_5656 = 0;

// 780 obf: bootstrap.gq.ao
const field_5657 = new Array<unknown>(field_5649);
// 780 obf: bootstrap.gq.bi
let field_5658 = 0;

// 780 obf: bootstrap.gq.aU
const field_5659 = new Array<unknown>(field_5649);
// 780 obf: bootstrap.gq.bw
let field_5660 = 0;

// 780 obf: bootstrap.gq.Z
const field_5661 = new Array<unknown>(field_5649);
// 780 obf: bootstrap.gq.bs
let field_5662 = 0;

// 780 obf: bootstrap.gq.U
let field_5663 = 0;

// 780 obf: bootstrap.gq.aZ
let field_5664 = 0;

// 780 obf: bootstrap.gq.K
let field_5665 = 0;

// 780 obf: bootstrap.gq.a0
let field_5666 = 0;

// 780 obf: bootstrap.gq.J
let field_5667 = 0;

// 780 obf: bootstrap.gq.aL
let field_5668 = -1;
let field_5669 = -1;

// 780 obf: bootstrap.gq.a3
let field_5670 = -1;

// 780 obf: bootstrap.gq.bd
let field_5671 = -1;

// 780 obf: bootstrap.gq.A
let field_5672 = -1;

// 780 obf: bootstrap.gq.Q
let field_5673 = -1;

// 780 mapped synthetic binding
const cursorRenderer = new GameCursor();

// 780 obf: bootstrap.gq.Y
const method_4553 = (arg0: number): void => {
    const enabled = field_5610.method_2625().field_1322.getValue() === CustomCursorsOption.field_396;
    cursorRenderer.update(
        field_5610.method_2697() as HTMLCanvasElement,
        enabled ? arg0 : -1,
        (id: unknown) => {
            const file = field_5610.js5ResourceProvider.getFile(Js5Archive.JS5_CONFIG, 33, id, Js5FetchPriority.COPY, Priority.HIGH);
            return file == null ? file : GameCursor.decodeConfig(file as { g1(): number; gSmart2or4null(): number });
        },
        (spriteId: unknown) => {
            const file = field_5610.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, spriteId, 0, Js5FetchPriority.COPY, Priority.HIGH);
            return file == null ? file : RAWDecoder.loadSprite(file as Packet);
        }
    );
    field_5673 = arg0;
};
// 780 obf: bootstrap.gq.az
let field_5674: MiniMap | undefined = undefined;

// 780 obf: bootstrap.gq.n
let field_5675 = false;

// 780 obf: bootstrap.gq.aY
method_4522 = (arg0: number): void => {
    field_5626 = arg0;
    field_5627 = null;
};

// 780 obf: bootstrap.gq.a5
method_4523 = (): void => {
    if (field_5626 !== -1) {
        field_5626 = -1;
        field_5613.method_2670(field_5626, field_5614);
        field_5627 = null;
    }
    for (const var1 in field_5628) {
        const var2 = field_5628[var1];
        if (var2 !== undefined) {
            method_4531(var2, true, false);
        }
    }
    field_5630 = null;
};

// 780 obf: bootstrap.gq.aS
const method_4555 = (arg0: unknown): void => {
    field_5610.field_3135.method_2777(arg0);
};

// 780 obf: bootstrap.gq.a2
let field_5677: typeof field_5613.method_2666 | undefined = undefined;
// 780 obf: bootstrap.gq.a8
let field_5678: typeof field_5613.method_2667 | undefined = undefined;

// 780 obf: bootstrap.gq.a7
method_4524 = (arg0: number, arg1: unknown) => {
    let var1 = undefined;
    const selector = arg0;
    if (selector === ComponentType.field_2121) {
        var1 = ClientLayer;
    } else if (selector === ComponentType.field_2122) {
        var1 = ClientRectangle;
    } else if (selector === ComponentType.field_2123) {
        var1 = ClientText;
    } else if (selector === ComponentType.field_2124) {
        var1 = class_163;
    } else if (selector === ComponentType.field_2125) {
        var1 = class_49;
    } else if (selector === ComponentType.field_781) {
        var1 = ClientLine;
    }
    const selector2 = arg1;
    if (selector2 === ComponentClientCode.field_2168) {
        if (arg0 !== ComponentType.field_2121) {
            throw new Error('1265 ' + arg0);
        }
        var1 = class_3;
    } else if (selector2 === ComponentClientCode.field_2169) {
        if (arg0 !== ComponentType.field_2124) {
            throw new Error('1266 ' + arg0);
        }
        var1 = ClientComponentCompass;
    } else if (selector2 === ComponentClientCode.field_2171) {
        if (arg0 !== ComponentType.field_2121) {
            throw new Error('1267 ' + arg0);
        }
        var1 = ClientComponentWorldMapOverview;
    } else if (selector2 === ComponentClientCode.field_2176) {
        if (arg0 !== ComponentType.field_2121) {
            throw new Error('1268 ' + arg0);
        }
        var1 = ClientComponentColourChooserHue;
    } else if (selector2 === ComponentClientCode.field_2177) {
        if (arg0 !== ComponentType.field_2121) {
            throw new Error('1269 ' + arg0);
        }
        var1 = ClientComponentColourChooserSaturationValue;
    }
    return var1 ?? field_5677!(arg0, arg1);
};

// 780 obf: bootstrap.gq.M
method_4525 = (arg0: unknown, arg1: unknown) => {
    let var1 = undefined;
    const selector3 = arg1;
    if (selector3 === ComponentClientCode.field_2172 || selector3 === ComponentClientCode.field_2167) {
        var1 = ClientComponentScene;
    } else if (selector3 === ComponentClientCode.field_2173) {
        var1 = class_173;
    } else if (selector3 === ComponentClientCode.field_2174) {
        var1 = ClientComponentMouseOverText;
    }
    return var1 ?? (field_5678 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => unknown) & typeof field_5678)(arg0, arg1);
};

// 780 obf: bootstrap.gq.aR
method_4526 = (): void => {
    if (field_5677 === undefined) {
        field_5677 = field_5613.method_2666;
        field_5613.method_2666 = method_4524 as (arg0: number, arg1: unknown) => undefined;
    }
    if (field_5678 === undefined) {
        field_5678 = field_5613.method_2667;
        field_5613.method_2667 = method_4525 as (arg0: unknown, arg1: unknown) => undefined;
    }
};

// 780 obf: bootstrap.gq.aW
method_4527 = (): void => {
    field_5615 = Mouse.method_403() / -120;
    field_5617 = 0;
    while (Keyboard.method_392() !== null) {
        field_5616[field_5617++] = Keyboard.method_392();
        Keyboard.method_393();
    }
    field_5619 = 0;
    while (Keyboard.peekKeyPress() !== null) {
        field_5618[field_5619++] = Keyboard.peekKeyPress()!;
        Keyboard.method_394();
    }
};

// 780 obf: bootstrap.gq.aP
method_4528 = (arg0: boolean) => {
    if (field_5626 === -1 || field_5614.method_2595() !== 0) {
        if (field_5614.method_2595() !== 0) {
            field_5614.method_452();
        }
        return;
    }
    field_5627 = field_5613.method_2668(field_5626, false, method_4555) as {
        // 780 obf: bootstrap._kvm
        getTopLevelComponents: () => unknown;

        // 780 obf: bootstrap._hdf
        getInterfaceID: () => unknown;
    } | null;
    if (field_5627 !== null) {
        method_4532(arg0);
        field_5610.field_3124.method_2778(field_5626);
    }
};

// 780 obf: bootstrap.gq.aT
method_4529 = () => {
    for (const var1 in field_5628) {
        const var2 = field_5628[var1];
        if (var2 !== undefined && !(var2 as { method_1791: () => unknown }).method_1791()) {
            const var3 = (
                field_5613.method_2668 as ((arg0: unknown, arg1: boolean) => { method_607: (arg0: unknown) => void } | null) &
                    typeof field_5613.method_2668
            )((var2 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
            if (var3 === null) {
                return;
            } else {
                const var4 = (
                    field_5613.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_5613.getStaticComponent>) &
                        typeof field_5613.getStaticComponent
                )((var2 as { method_1688: () => unknown }).method_1688());
                if (var4 === null) {
                    return;
                }
                (var2 as { method_2784: (arg0: boolean) => void }).method_2784(true);
                const var5 = (var2 as { method_2785: () => unknown }).method_2785();
                method_4530((var2 as { getInterfaceID: () => number }).getInterfaceID());
                field_5630 = null;
                (method_4533 as ((arg0: typeof var3, arg1: unknown, arg2: unknown, arg3: typeof var5) => void) & typeof method_4533)(
                    var3,
                    (var4 as typeof var4 & { getCurrentWidth: () => number }).getCurrentWidth(),
                    (var4 as typeof var4 & { getCurrentHeight: () => number }).getCurrentHeight(),
                    var5
                );
                if (!var5) {
                    field_5610.field_3124.method_2778((var2 as { getInterfaceID: () => unknown }).getInterfaceID());
                }
                if (!var5 && field_5627 !== null) {
                    method_4538(field_5626, 1);
                }
            }
        }
    }
};

// 780 obf: bootstrap.gq.bE
// 780 obf: bootstrap.gq
export class InterfaceManager {
    private constructor() {}

    // 780 obf: bootstrap.gq._nwk
    static method_2673(): unknown {
        return field_5612;
    }

    // 780 obf: bootstrap.gq._nwl
    static method_2701(): InterfaceList {
        return field_5613;
    }

    // 780 obf: bootstrap.gq._nwm
    static method_2702(): typeof ComponentPool {
        return field_5614;
    }

    // 780 obf: bootstrap.gq._nwn
    static method_2703(): number {
        return field_5615;
    }

    // 780 obf: bootstrap.gq._nwp
    static method_2704(): unknown[] {
        return field_5616;
    }

    // 780 obf: bootstrap.gq._eri
    static method_395(): number {
        return field_5617;
    }

    // 780 obf: bootstrap.gq._nwq
    static method_2705(): { keyChar: number; keyCode: unknown }[] {
        return field_5618;
    }

    // 780 obf: bootstrap.gq._nws
    static method_2706(): number {
        return field_5619;
    }

    // 780 obf: bootstrap.gq._nwu
    static method_2707(): void {
        field_5617 = 0;
        field_5619 = 0;
    }

    // 780 obf: bootstrap.gq._nwv
    static method_2708(): number {
        return field_5626;
    }

    // 780 obf: bootstrap.gq._nwx
    static method_2709(): boolean {
        return field_5627 !== null;
    }

    // 780 obf: bootstrap.gq._nwz
    static method_2710(): unknown {
        return field_5628;
    }

    // 780 obf: bootstrap.gq._nxb
    static method_2711(arg0: number): undefined {
        return field_5628[arg0];
    }

    // 780 obf: bootstrap.gq._nxd
    static method_2591(): { getStaticID: () => number; method_1687: () => number } | null {
        return field_5630;
    }

    // 780 obf: bootstrap.gq._nxf
    static method_2712(arg0: {
        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => number;
    }): void {
        field_5630 = arg0;
    }

    // 780 obf: bootstrap.gq._nxh
    static method_2713(): void {
        field_5631 = true;
    }

    // 780 obf: bootstrap.gq._nxj
    static method_2694(): boolean {
        const var1 = field_5631;
        field_5631 = false;
        return var1;
    }

    // 780 obf: bootstrap.gq._nxl
    static method_2689(): boolean {
        return field_5632;
    }

    // 780 obf: bootstrap.gq._nxm
    static method_2714(arg0: boolean): void {
        field_5632 = arg0;
    }

    // 780 obf: bootstrap.gq._nxn
    static method_2631(): unknown {
        return field_5633;
    }

    // 780 obf: bootstrap.gq._nxp
    static method_2674(arg0: unknown): void {
        field_5633 = arg0;
    }

    // 780 obf: bootstrap.gq._nxq
    static method_2675(): { x: number; y: number; w: number; field_1050: number } {
        return field_5634;
    }

    // 780 obf: bootstrap.gq._nxs
    static method_2672(): boolean {
        return field_5635;
    }

    // 780 obf: bootstrap.gq._nxu
    static method_2715(arg0: boolean): void {
        field_5635 = arg0;
    }

    // 780 obf: bootstrap.gq._nxw
    static method_2716(arg0: unknown): void {
        field_5636.method_2592(arg0);
    }

    // 780 obf: bootstrap.gq._nxy
    static method_2695(): boolean {
        return field_5639;
    }

    // 780 obf: bootstrap.gq._nxz
    static method_2696(): number {
        return field_5640;
    }

    // 780 obf: bootstrap.gq._nyb
    static method_2717(): number {
        return field_5641;
    }

    // 780 obf: bootstrap.gq._nyd
    static method_2718(): string | null {
        return field_5642;
    }

    // 780 obf: bootstrap.gq._nye
    static method_2719(arg0: string | null): void {
        field_5642 = arg0;
    }

    // 780 obf: bootstrap.gq._nyf
    static method_2720(): {} | null {
        return field_5643;
    }

    // 780 obf: bootstrap.gq._nyg
    static method_2721(arg0: unknown): void {
        field_5643 = arg0!;
    }

    // 780 obf: bootstrap.gq._nyi
    static method_2722(): number {
        return field_5644;
    }

    // 780 obf: bootstrap.gq._nyj
    static method_2723(): unknown {
        return field_5645;
    }

    // 780 obf: bootstrap.gq._nyl
    static method_2724(): unknown {
        return field_5646;
    }

    // 780 obf: bootstrap.gq._nym
    static method_2725(): number {
        return field_5647;
    }

    // 780 obf: bootstrap.gq._nyn
    static method_2726(): number {
        return field_5648;
    }

    // 780 obf: bootstrap.gq._nyo
    static method_2727(arg0: unknown): void {
        field_5651[field_5652++ & field_5650] = arg0;
    }

    // 780 obf: bootstrap.gq._nyq
    static method_2728(): void {
        field_5652 += field_5649 + 1;
    }

    // 780 obf: bootstrap.gq._nys
    static method_2729(arg0: unknown): void {
        field_5653[field_5654++ & field_5650] = arg0;
    }

    // 780 obf: bootstrap.gq._nyu
    static method_2730(arg0: unknown): void {
        field_5655[field_5656++ & field_5650] = arg0;
    }

    // 780 obf: bootstrap.gq._nyw
    static method_2731(arg0: unknown): void {
        field_5657[field_5658++ & field_5650] = arg0;
    }

    // 780 obf: bootstrap.gq._nyy
    static method_2732(arg0: unknown): void {
        field_5659[field_5660++ & field_5650] = arg0;
    }

    // 780 obf: bootstrap.gq._nyz
    static method_2733(arg0: unknown): void {
        field_5661[field_5662++ & field_5650] = arg0;
    }

    // 780 obf: bootstrap.gq._nzb
    static method_2734(): void {
        field_5663 = field_5648;
    }

    // 780 obf: bootstrap.gq._nzc
    static method_2735(): void {
        field_5664 = field_5648;
    }

    // 780 obf: bootstrap.gq._nze
    static method_2736(): void {
        field_5665 = field_5648;
    }

    // 780 obf: bootstrap.gq._nzf
    static method_2737(): void {
        field_5666 = field_5648;
    }

    // 780 obf: bootstrap.gq._nzg
    static method_2632(): void {
        field_5667 = field_5648;
    }

    // 780 obf: bootstrap.gq._nzi
    static method_2738(arg0: number): void {
        field_5668 = arg0;
    }

    // 780 obf: bootstrap.gq._nzk
    static method_2739(arg0: number): void {
        field_5669 = arg0;
    }

    // 780 obf: bootstrap.gq._nzm
    static method_2740(arg0: number): void {
        field_5670 = arg0;
    }

    // 780 obf: bootstrap.gq._nzo
    static method_2741(): number {
        return field_5671;
    }

    // 780 obf: bootstrap.gq._nzq
    static method_2742(): number {
        return field_5672;
    }

    // 780 obf: bootstrap.gq._nzs
    static method_2743(arg0: number): void {
        field_5672 = arg0;
    }

    // 780 obf: bootstrap.gq._nzu
    static method_2744(): number {
        return field_5673;
    }

    // 780 obf: bootstrap.gq._nzv
    static method_2745(arg0: MiniMap): void {
        field_5674 = arg0;
    }

    // 780 obf: bootstrap.gq._nzx
    static method_2746(): unknown {
        return field_5674?.method_2612();
    }

    // 780 obf: bootstrap.gq._nzz
    static method_2747(): unknown {
        return field_5674?.method_2614();
    }

    // 780 obf: bootstrap.gq._oaa
    static method_2748(arg0: boolean): void {
        field_5675 = arg0;
    }

    // 780 obf: bootstrap.gq._oac
    static method_2749(): boolean {
        return field_5675;
    }

    // 780 obf: bootstrap.gq._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cjx
        method_2625: () => { field_1322: { getValue: () => unknown } };

        // 780 obf: bootstrap._ckb
        method_2697: () => unknown;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => unknown };
        // 780 obf: bootstrap._bk
        field_266: {
            field_927: { method_768: () => void };
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_750: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_569: () => void;
            method_748: () => void;
            method_1282: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            field_1265: number;
            field_1266: number;
            method_749: () => void;
            method_769: () => void;
            method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (
                arg0: {
                    getWidth: () => number;
                    getHeight: () => number;
                    method_582: () => void;
                    method_574: () => void;
                    method_575: () => unknown;
                } | null
            ) => void;
            method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_770: () => void;
        };
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap.clientParameters
        clientParameters: { field_2010: { value: { id: number } }; field_2008: { value: unknown } };
        // 780 obf: bootstrap._cnl
        field_3123: typeof RS2ClientConsole;
        // 780 obf: bootstrap._cnn
        field_3134: typeof ClientDebugOverlay;

        // 780 obf: bootstrap._cjm
        getMainState: () => number;

        // 780 obf: bootstrap._cke
        method_2624: () => unknown;
        // 780 obf: bootstrap._ckm
        field_3122: typeof EntityOverlay;
        // 780 obf: bootstrap._nv
        field_1461: typeof NPCList;
        // 780 obf: bootstrap._ckq
        field_3047: {
            mainDraw: () => void;
            method_2699: () => number;
            isOpen: () => unknown;
            method_179: () => void;
            method_2700: (arg0: {
                method_1707: () => unknown;
                method_1099: () => number;
                method_1689: () => unknown;
                method_1744: () => unknown;
                method_1762: () => boolean;
                getCurrentX: () => number;
                getCurrentY: () => number;
                getCurrentWidth: () => number;
                getCurrentHeight: () => number;
                opKeyEnabled: () => unknown;
                method_2543: () => boolean;
                method_1718: () => number;
                method_2547: () => number;
                method_1757: () => number;
                method_2559: () => number;
                method_2532: () => unknown;
                method_2530: () => number;
                method_1715: () => unknown;
                method_1709: () => number;
                method_1763: (
                    arg0: {
                        method_2673: unknown;
                        method_2701: unknown;
                        method_2702: unknown;
                        method_2703: unknown;
                        method_2704: unknown;
                        method_395: unknown;
                        method_2705: unknown;
                        method_2706: unknown;
                        method_2707: unknown;
                        method_2708: unknown;
                        method_2709: unknown;
                        method_2710: unknown;
                        method_2711: unknown;
                        method_2591: unknown;
                        method_2712: unknown;
                        method_2713: unknown;
                        method_2694: unknown;
                        method_2689: unknown;
                        method_2714: unknown;
                        method_2631: unknown;
                        method_2674: unknown;
                        method_2675: unknown;
                        method_2672: unknown;
                        method_2715: unknown;
                        method_2716: unknown;
                        method_2695: unknown;
                        method_2696: unknown;
                        method_2717: unknown;
                        method_2718: unknown;
                        method_2719: unknown;
                        method_2720: unknown;
                        method_2721: unknown;
                        method_2722: unknown;
                        method_2723: unknown;
                        method_2724: unknown;
                        method_2725: unknown;
                        method_2726: unknown;
                        method_2727: unknown;
                        method_2728: unknown;
                        method_2729: unknown;
                        method_2730: unknown;
                        method_2731: unknown;
                        method_2732: unknown;
                        method_2733: unknown;
                        method_2734: unknown;
                        method_2735: unknown;
                        method_2736: unknown;
                        method_2737: unknown;
                        method_2632: unknown;
                        method_2738: unknown;
                        method_2739: unknown;
                        method_2740: unknown;
                        method_2741: unknown;
                        method_2742: unknown;
                        method_2743: unknown;
                        method_2744: unknown;
                        method_2745: unknown;
                        method_2746: unknown;
                        method_2747: unknown;
                        method_2748: unknown;
                        method_2749: unknown;
                        method_7: unknown;
                        method_1549: unknown;
                        method_567: unknown;
                        mainDraw: unknown;
                        method_2750: unknown;
                        method_2751: unknown;
                        method_2752: unknown;
                        method_2753: unknown;
                        method_2754: unknown;
                        method_2755: unknown;
                        method_2756: unknown;
                        method_2757: unknown;
                        method_2758: unknown;
                        method_2759: unknown;
                        method_2760: unknown;
                        method_1720: unknown;
                        method_2761: unknown;
                        method_2762: unknown;
                        method_2763: unknown;
                        method_2764: unknown;
                        method_2765: unknown;
                        method_2766: unknown;
                        method_2767: unknown;
                        method_2676: unknown;
                        method_2768: unknown;
                        method_2423: unknown;
                        method_2422: unknown;
                        method_2769: unknown;
                        method_2770: unknown;
                        method_2771: unknown;
                        method_2482: unknown;
                        method_2483: unknown;
                        method_2772: unknown;
                        method_2773: unknown;
                        method_2774: unknown;
                        method_2775: unknown;
                    },
                    arg1: {
                        method_2625: unknown;
                        method_2697: unknown;
                        js5ResourceProvider: unknown;
                        field_266: unknown;
                        field_1427: unknown;
                        field_1459: unknown;
                        clientParameters: unknown;
                        field_3123: unknown;
                        field_3134: unknown;
                        getMainState: unknown;
                        method_2624: unknown;
                        field_3122: unknown;
                        field_1461: unknown;
                        field_3047: unknown;
                        field_3135: unknown;
                        field_3124: unknown;
                        field_2013: unknown;
                        field_1460: unknown;
                        sceneManager: unknown;
                        field_3136: unknown;
                        field_3137: unknown;
                        field_3138: unknown;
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
                method_1759: () => number;
                method_1760: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_2416: () => unknown;
                method_1687: () => number;
                method_1721: () => {
                    method_1663: unknown;
                    method_1669: unknown;
                    method_1671: unknown;
                    method_1665: unknown;
                    method_1667: unknown;
                    method_1670: unknown;
                };
                getStaticID: () => unknown;
                method_1723: () => unknown;
                method_1745: () => { method_1586: unknown };
                method_1489: () => unknown;
                method_1711: () => number;
                method_1713: () => number;
                method_1720: () => unknown;
                method_1742: () => string;
                method_1734: () => unknown;
                method_1747: () => unknown;
            }) => void;
            method_2776: (arg0: number[]) => void;
        };
        // 780 obf: bootstrap._cla
        field_3135: { method_2777: (arg0: unknown) => void };
        // 780 obf: bootstrap._ob
        field_3124: {
            method_2778: (arg0: unknown) => void;
            method_2779: (
                arg0: { method_2488: () => unknown; method_2489: () => { getStaticID: unknown; method_1688: unknown } } | HookRequest
            ) => void;
        };
        // 780 obf: bootstrap._clm
        field_2013: {
            method_1555: () =>
                | { method_1557: (arg0: unknown) => unknown; method_1558: (arg0: unknown) => void }
                | { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void };
        };
        // 780 obf: bootstrap._cmm
        field_1460: typeof PlayerList;
        // 780 obf: bootstrap._ckk
        sceneManager: typeof SceneManager;
        // 780 obf: bootstrap._clq
        field_3136: typeof ChatHistory;
        // 780 obf: bootstrap._cmc
        field_3137: typeof RelationshipManager;
        // 780 obf: bootstrap._cmh
        field_3138: typeof class_161;
    }): void {
        cursorRenderer.destroy();
        field_5673 = -1;
        field_5610 = arg0;
        field_5611 = field_5610.field_266.field_927;
        field_5613 = new InterfaceList({
            js5ResourceProvider: field_5610.js5ResourceProvider,
            field_1427: field_5610.field_1427
        });
        method_4526();
        field_5614.method_7(method_4524, method_4525);
    }

    // 780 obf: bootstrap.gq._can
    static method_1549(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            method_4523();
            const var1 = (
                field_5610.field_1459.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_2698: () => number } | { getLoginInterface: () => unknown }
                ) & { getLoginInterface: () => unknown }
            ).getLoginInterface();
            (method_4522 as ((arg0: typeof var1) => void) & typeof method_4522)(var1);
        } else if (arg1 === ClientState.field_3076) {
            method_4523();
            const var2 = (
                field_5610.field_1459.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_2698: () => number } | { getLoginInterface: () => unknown }
                ) & { method_2698: () => unknown }
            ).method_2698();
            (method_4522 as ((arg0: typeof var2) => void) & typeof method_4522)(var2);
        } else if (arg1 === ClientState.field_3078) {
            if (arg0 !== ClientState.field_3079) {
                method_4523();
            }
        } else if (arg1 === ClientState.field_696) {
            MessageBox.method_771(MessageBox.field_928, LocalisedText.field_696[field_5610.clientParameters.field_2010.value.id]);
        } else if (arg1 === ClientState.field_3079) {
            MessageBox.method_771(
                MessageBox.field_928,
                LocalisedText.field_2456[field_5610.clientParameters.field_2010.value.id] +
                    StringTools_.field_706 +
                    LocalisedText.field_2457[field_5610.clientParameters.field_2010.value.id]
            );
        } else if (arg1 === ClientState.field_3081) {
            MessageBox.method_771(MessageBox.field_928, LocalisedText.field_2494[field_5610.clientParameters.field_2010.value.id]);
        }

        if (arg0 === ClientState.field_696 || arg0 === ClientState.field_3079 || arg0 === ClientState.field_3081) {
            MessageBox.method_772(MessageBox.field_928);
        }
        field_5674 = undefined;
        method_4540();
    }

    // 780 obf: bootstrap.gq._rn
    static method_567(arg0: number): void {
        if (field_5627 === null) {
            method_4528(true);
        }
        if (field_5627 === null) {
            return;
        }
        if (field_5610.field_266.getCanvasWidth() !== field_5624 || field_5610.field_266.getCanvasHeight() !== field_5625) {
            method_4532(true);
        }
        if (!field_5639) {
            field_5671 = -1;
        }
        method_4527();
        field_5610.field_3123.method_567();
        field_5610.field_3134.method_567();
        if (field_5610.getMainState() === ClientState.field_696) {
            return;
        }
        method_4529();
        method_4541();
        field_5648 = arg0;
        method_4537();
        if (ComponentDrag.method_2503() !== null) {
            method_4549();
        }
        if (field_5610.method_2624()) {
            field_5610.field_3122.method_567(field_5610.field_1461);
        }
        field_5614.method_452();
    }

    // 780 obf: bootstrap.gq._ij
    static mainDraw(arg0: unknown): void {
        field_5612 = arg0;
        (
            EffectManager.method_890 as ((arg0: null) => void) & typeof EffectManager.method_890 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_890)
        )(EffectManager.method_888());
        const var1 = field_5610.field_266.getCanvasWidth();
        const var2 = field_5610.field_266.getCanvasHeight();
        if (field_5627 !== null) {
            field_5610.field_266.method_750(0, 0, var1, var2);
            field_5610.field_266.method_569();
            (
                method_4544 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_4544
            )(field_5627.getTopLevelComponents(), 0, 0, 0, 0, var1, var2);
        }
        if (ComponentDrag.method_2523()) {
            field_5610.field_266.method_750(0, 0, var1, var2);
            const var3 = ComponentDrag.method_2525();
            (
                method_4544 as ((
                    arg0: null[],
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_4544 as ((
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
                        typeof method_4544)
            )([ComponentDrag.method_2503()], var3[0], var3[1], 0, 0, var1, var2);
            ComponentDrag.method_2524(false);
        }
        field_5610.field_3134.mainDraw();
        field_5610.field_3047.mainDraw();
        field_5610.field_266.field_927.method_768();
        let var4 = field_5610.field_3047.method_2699();
        if (var4 === -1) {
            var4 = field_5671;
        }
        if (var4 === -1) {
            var4 = field_5670;
        }
        method_4553(var4);
        field_5610.field_3123.mainDraw();
    }

    // 780 obf: bootstrap.gq._oae
    static method_2750: (arg0: number) => void = method_4522;

    // 780 obf: bootstrap.gq._oag
    // 780 obf: bootstrap.gq.aX
    static method_2751(): void {
        method_4530(field_5626);
        field_5627 = null;
    }

    // 780 obf: bootstrap.gq._oai
    static method_2752: (arg0: unknown) => void = method_4555;

    // 780 obf: bootstrap.gq._oak
    static method_2753: () => void = method_4526;

    // 780 obf: bootstrap.gq._oal
    static method_2754(arg0: number): undefined {
        const var1 = field_5613.method_2668(arg0, false);
        if (var1 === null) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_2661: () => unknown }).method_2661();
        for (let var3 = 0; var3 < (var2 as { length: number }).length; var3++) {
            const var4 = (var2 as unknown[])[var3];
            if ((var4 as { method_1099: () => number }).method_1099() === ComponentType.field_2125) {
                (var4 as { method_2481: (arg0: unknown) => void }).method_2481(field_5610.field_1459.method_1480());
            }
        }
    }

    // 780 obf: bootstrap.gq._oam
    // 780 obf: bootstrap.gq.aO
    static method_2755(
        arg0: {
            // 780 obf: bootstrap._hdm
            method_1688: () => number;

            // 780 obf: bootstrap._hdf
            getInterfaceID: () => number;
        },
        arg1: boolean
    ): void {
        const var1 = field_5628[arg0.method_1688()];
        if (var1 !== undefined) {
            if (arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID() || (var1 as { method_1791: () => boolean }).method_1791()) {
                method_4531(var1, arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID(), arg1);
            } else {
                return;
            }
        }
        (field_5628[arg0.method_1688()] as
            | {
                  // 780 obf: bootstrap._hdm
                  method_1688: () => unknown;

                  // 780 obf: bootstrap._hdf
                  getInterfaceID: () => unknown;
              }
            | undefined) = arg0;
        const var2 = field_5613.method_2668(arg0.getInterfaceID(), false);
        if (var2 === null) {
            return;
        }
        const var3 = field_5613.getStaticComponent(arg0.method_1688());
        if (var3 === null) {
            return;
        }
        (method_4533 as ((arg0: typeof var2, arg1: unknown, arg2: unknown, arg3: boolean) => void) & typeof method_4533)(
            var2,
            (var3 as typeof var3 & { getCurrentWidth: () => number }).getCurrentWidth(),
            (var3 as typeof var3 & { getCurrentHeight: () => number }).getCurrentHeight(),
            arg1
        );
    }

    // 780 obf: bootstrap.gq._oao
    static method_2756: (
        arg0: { getInterfaceID: () => number; method_1688: () => number } | undefined,
        arg1: boolean,
        arg2: boolean
    ) => void;

    // 780 obf: bootstrap.gq._oaq
    static method_2757: (arg0: class_87, arg1: number) => void;

    // 780 obf: bootstrap.gq._oar
    static method_2758: () => void;

    // 780 obf: bootstrap.gq._oat
    static method_2759: (
        arg0:
            | {
                  // 780 obf: bootstrap._hdl
                  getLayerID: () => unknown;

                  // 780 obf: bootstrap._hdf
                  getInterfaceID: () => unknown;
              }
            | undefined,
        arg1: {
            // 780 obf: bootstrap._kvi
            getStaticComponent: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._kvo
            method_2664: () => unknown;
        }
    ) => unknown;

    // 780 obf: bootstrap.gq._oav
    static method_2760: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 780 obf: bootstrap.gq._hgf
    static method_1720: (
        arg0:
            | {
                  // 780 obf: bootstrap._hdh
                  method_1687: () => number;

                  // 780 obf: bootstrap._hdj
                  getStaticID: () => number;

                  // 780 obf: bootstrap._hgf
                  method_1720: () => class_107 | undefined;
              }
            | undefined
    ) => unknown;

    // 780 obf: bootstrap.gq._oax
    static method_2761: (
        arg0: {
            // 780 obf: bootstrap._hht
            method_1745: () => { method_1615: () => unknown };

            // 780 obf: bootstrap._hgx
            method_1730: (arg0: unknown) => number;

            // 780 obf: bootstrap._hdh
            method_1687: () => number;

            // 780 obf: bootstrap._hdj
            getStaticID: () => number;

            // 780 obf: bootstrap._hgf
            method_1720: () => unknown;
        },
        arg1: unknown
    ) => number;

    // 780 obf: bootstrap.gq._oaz
    static method_2762: (arg0: {
        // 780 obf: bootstrap._hhq
        method_1742: () => string;

        // 780 obf: bootstrap._hdh
        method_1687: () => number;

        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hgf
        method_1720: () => class_107 | undefined;
    }) => string | null;

    // 780 obf: bootstrap.gq._oba
    static method_2763: (
        arg0: {
            // 780 obf: bootstrap._hfg
            getCurrentWidth: () => number;

            // 780 obf: bootstrap._kah
            method_2407: () => number;

            // 780 obf: bootstrap._hfj
            getCurrentHeight: () => number;

            // 780 obf: bootstrap._kak
            method_2409: () => number;

            // 780 obf: bootstrap._kap
            getStaticChildrenWithOptionalRenderOrder: () => unknown;

            // 780 obf: bootstrap._kaw
            method_2416: () => unknown;

            // 780 obf: bootstrap._hdh
            method_1687: () => number;
        },
        arg1: boolean
    ) => void;

    // 780 obf: bootstrap.gq._obc
    static method_2764: (
        arg0: {
            // 780 obf: bootstrap._hdl
            getLayerID: () => unknown;

            // 780 obf: bootstrap._hdf
            getInterfaceID: () => unknown;

            // 780 obf: bootstrap._hfg
            getCurrentWidth: () => unknown;

            // 780 obf: bootstrap._hfj
            getCurrentHeight: () => unknown;

            // 780 obf: bootstrap._hdz
            method_1695: () => number;

            // 780 obf: bootstrap._hfi
            setCurrentWidth: (arg0: unknown) => void;

            // 780 obf: bootstrap._heo
            getDataWidth: () => unknown;

            // 780 obf: bootstrap._hec
            method_1697: () => number;

            // 780 obf: bootstrap._hfk
            setCurrentHeight: (arg0: unknown) => void;

            // 780 obf: bootstrap._her
            getDataHeight: () => unknown;

            // 780 obf: bootstrap._hev
            method_1703: () => number;

            // 780 obf: bootstrap._hez
            method_1705: () => number;

            // 780 obf: bootstrap.getAspectRatioheight
            getAspectRatioheight: () => number;

            // 780 obf: bootstrap._hht
            method_1745: () => { method_1644: () => unknown };

            // 780 obf: bootstrap._gap
            method_1489: () => unknown;

            // 780 obf: bootstrap._hdq
            method_1691: () => number;

            // 780 obf: bootstrap._hfc
            setCurrentX: (arg0: unknown) => void;

            // 780 obf: bootstrap._heg
            getDataX: () => unknown;

            // 780 obf: bootstrap._hdv
            method_1693: () => number;

            // 780 obf: bootstrap._hff
            setCurrentY: (arg0: unknown) => void;

            // 780 obf: bootstrap._hek
            getDataY: () => unknown;
        },
        arg1: {
            // 780 obf: bootstrap._kvi
            getStaticComponent: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._kvo
            method_2664: () => unknown;
        }
    ) => void;

    // 780 obf: bootstrap.gq._obe
    static method_2765: (arg0: number) => void;

    // 780 obf: bootstrap.gq._obf
    static method_2766: (
        arg0: {
            // 780 obf: bootstrap._hht
            method_1745: () => { method_1586: () => unknown };

            // 780 obf: bootstrap._gap
            method_1489: () => number;

            // 780 obf: bootstrap._hdh
            method_1687: () => number;

            // 780 obf: bootstrap._hdj
            getStaticID: () => number;

            // 780 obf: bootstrap._hir
            method_1757: () => number;

            // 780 obf: bootstrap._hfq
            method_1711: () => number;

            // 780 obf: bootstrap._hft
            method_1713: () => number;

            // 780 obf: bootstrap._hgf
            method_1720: () => class_107 | undefined;

            // 780 obf: bootstrap._hhq
            method_1742: () => string;
        },
        arg1?: unknown
    ) => undefined;

    // 780 obf: bootstrap.gq._obh
    static method_2767: () => undefined;

    // 780 obf: bootstrap.gq._obl
    static method_2676: (
        arg0: { method_2664: () => unknown } | null,
        arg1: {
            method_1707: () => unknown;
            method_1099: () => number;
            method_1689: () => unknown;
            method_1744: () => unknown;
            method_1762: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            getCurrentWidth: () => number;
            getCurrentHeight: () => number;
            opKeyEnabled: () => unknown;
            method_2543: () => boolean;
            method_1718: () => number;
            method_2547: () => number;
            method_1757: () => number;
            method_2559: () => number;
            method_2532: () => unknown;
            method_2530: () => number;
            method_1715: () => unknown;
            method_1709: () => number;
            method_1763: (
                arg0: unknown,
                arg1: {
                    method_2625: unknown;
                    method_2697: unknown;
                    js5ResourceProvider: unknown;
                    field_266: unknown;
                    field_1427: unknown;
                    field_1459: unknown;
                    clientParameters: unknown;
                    field_3123: unknown;
                    field_3134: unknown;
                    getMainState: unknown;
                    method_2624: unknown;
                    field_3122: unknown;
                    field_1461: unknown;
                    field_3047: unknown;
                    field_3135: unknown;
                    field_3124: unknown;
                    field_2013: unknown;
                    field_1460: unknown;
                    sceneManager: unknown;
                    field_3136: unknown;
                    field_3137: unknown;
                    field_3138: unknown;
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
            method_1759: () => number;
            method_1760: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2416: () => unknown;
            method_1687: () => number;
            method_1721: () => {
                method_1663: unknown;
                method_1669: unknown;
                method_1671: unknown;
                method_1665: unknown;
                method_1667: unknown;
                method_1670: unknown;
            };
            getStaticID: () => unknown;
            method_1723: () => unknown;
            method_1745: () => { method_1586: unknown };
            method_1489: () => unknown;
            method_1711: () => number;
            method_1713: () => number;
            method_1720: () => unknown;
            method_1742: () => string;
            method_1734: () => unknown;
            method_1747: () => unknown;
        }[],
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
        }
    ) => void;

    // 780 obf: bootstrap.gq._obn
    static method_2768: (
        arg0: { getInterfaceID: () => unknown } | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown
    ) => void;

    // 780 obf: bootstrap.gq._obp
    static method_2423: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => void;

    // 780 obf: bootstrap.gq._obq
    static method_2422: (
        arg0: {
            method_1707: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            method_1740: () => number;
            method_1229: (
                arg0: {
                    method_2625: unknown;
                    method_2697: unknown;
                    js5ResourceProvider: unknown;
                    field_266: unknown;
                    field_1427: unknown;
                    field_1459: unknown;
                    clientParameters: unknown;
                    field_3123: unknown;
                    field_3134: unknown;
                    getMainState: unknown;
                    method_2624: unknown;
                    field_3122: unknown;
                    field_1461: unknown;
                    field_3047: unknown;
                    field_3135: unknown;
                    field_3124: unknown;
                    field_2013: unknown;
                    field_1460: unknown;
                    sceneManager: unknown;
                    field_3136: unknown;
                    field_3137: unknown;
                    field_3138: unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
            method_1761: (
                arg0: unknown,
                arg1: {
                    method_2625: unknown;
                    method_2697: unknown;
                    js5ResourceProvider: unknown;
                    field_266: unknown;
                    field_1427: unknown;
                    field_1459: unknown;
                    clientParameters: unknown;
                    field_3123: unknown;
                    field_3134: unknown;
                    getMainState: unknown;
                    method_2624: unknown;
                    field_3122: unknown;
                    field_1461: unknown;
                    field_3047: unknown;
                    field_3135: unknown;
                    field_3124: unknown;
                    field_2013: unknown;
                    field_1460: unknown;
                    sceneManager: unknown;
                    field_3136: unknown;
                    field_3137: unknown;
                    field_3138: unknown;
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

    // 780 obf: bootstrap.gq._obs
    static method_2769: () => {
        getWidth: () => number;
        getHeight: () => number;
        method_582: () => void;
        method_574: () => void;
        method_575: () => Texture2D | undefined;
    };

    // 780 obf: bootstrap.gq._obu
    static method_2770: () => number;

    // 780 obf: bootstrap.gq._obv
    static method_2771: () => number;

    // 780 obf: bootstrap.gq._obw
    static method_2482: (arg0: number, arg1: number, arg2: unknown) => void;

    // 780 obf: bootstrap.gq._oby
    static method_2483: () => { texture: unknown; width: unknown; height: unknown; field_463: unknown; field_464: unknown };

    // 780 obf: bootstrap.gq._oca
    static method_2772: (
        arg0: {
            // 780 obf: bootstrap._hht
            method_1745: () => { method_1615: () => unknown };

            // 780 obf: bootstrap._gap
            method_1489: () => number;

            // 780 obf: bootstrap._hhw
            method_1747: () => unknown;

            // 780 obf: bootstrap._hir
            method_1757: () => number;

            // 780 obf: bootstrap._hdh
            method_1687: () => number;

            // 780 obf: bootstrap._hdj
            getStaticID: () => number;

            // 780 obf: bootstrap._hgf
            method_1720: () => class_107 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => undefined;

    // 780 obf: bootstrap.gq._ocb
    static method_2773: (
        arg0: {
            // 780 obf: bootstrap._hhc
            method_1734: () => unknown;

            // 780 obf: bootstrap._hdh
            method_1687: () => number;

            // 780 obf: bootstrap._hdj
            getStaticID: () => number;

            // 780 obf: bootstrap._hgf
            method_1720: () => class_107 | undefined;
        },
        arg1: number,
        arg2: number,
        arg3: { method_2664: () => unknown } | null
    ) => undefined;

    // 780 obf: bootstrap.gq._ocd
    static method_2774: () => undefined;

    // 780 obf: bootstrap.gq._ocf
    static method_2775: () => void;
}

// 780 obf: bootstrap.gq.aQ
method_4530 = InterfaceManager.method_2754;

// 780 obf: bootstrap.gq.aM
method_4531 = (
    arg0:
        | {
              // 780 obf: bootstrap._hdf
              getInterfaceID: () => number;

              // 780 obf: bootstrap._hdm
              method_1688: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
): void => {
    const var1 = arg0!.getInterfaceID();
    const var2 = arg0!.method_1688();
    field_5628[var2] = undefined;
    if (arg1) {
        field_5613.method_2670(var1, field_5614);
    }
    if (!arg2 && field_5626 !== -1) {
        method_4538(field_5626, 1);
    }
    for (const var3 in field_5628) {
        const var4 = field_5628[var3];
        if (var4 !== undefined && (var4 as { method_2786: () => number }).method_2786() === 3) {
            const var5 = (var4 as { method_1688: () => unknown }).method_1688();
            if ((var5 as number) >>> 16 === var1) {
                method_4531(var4, true, arg2);
            }
        }
    }
};
// 780 obf: bootstrap.gq._oao
InterfaceManager.method_2756 = method_4531;

// 780 obf: bootstrap.gq._oaq
InterfaceManager.method_2757 = (arg0: class_87, arg1: number): void => {
    delete field_5628[arg0.method_1688()];
    (field_5628[arg1] as class_87 | undefined) = arg0;
    arg0.method_2783(arg1);
    if (field_5626 !== -1) {
        method_4538(field_5626, 1);
    }
};

// 780 obf: bootstrap.gq.aJ
const method_4557 = () => {
    const var1 = field_5610.field_2013.method_1555();
    if (var1 === undefined) {
        return;
    }
    const var2 = var1.method_1557(ClientProt.field_1787);
    var1.method_1558(var2 as { packet: unknown });
    for (const var3 in field_5628) {
        const var4 = field_5628[var3];
        if (var4 !== undefined && (var4 as { method_2786: () => number }).method_2786() === 0) {
            method_4531(var4, true, true);
        }
    }
    field_5630 = null;
};
// 780 obf: bootstrap.gq._oar
InterfaceManager.method_2758 = method_4557;

// 780 obf: bootstrap.gq.aI
const method_4558 = (
    arg0:
        | {
              // 780 obf: bootstrap._hdl
              getLayerID: () => unknown;

              // 780 obf: bootstrap._hdf
              getInterfaceID: () => unknown;
          }
        | undefined,
    arg1: {
        // 780 obf: bootstrap._kvi
        getStaticComponent: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._kvo
        method_2664: () => unknown;
    }
) => {
    if (arg0!.getLayerID() !== -1) {
        return arg1.getStaticComponent(arg0!.getLayerID());
    }
    if (!arg1.method_2664()) {
        for (const var1 in field_5628) {
            const var2 = field_5628[var1];
            if (var2 !== undefined && (var2 as { getInterfaceID: () => unknown }).getInterfaceID() === arg0!.getInterfaceID()) {
                return (
                    field_5613.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_5613.getStaticComponent>) &
                        typeof field_5613.getStaticComponent
                )((var2 as { method_1688: () => unknown }).method_1688());
            }
        }
    }
    return undefined;
};
// 780 obf: bootstrap.gq._oat
InterfaceManager.method_2759 = method_4558;

// 780 obf: bootstrap.gq.aG
const method_4559 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    let var1: class_107 | undefined;

    for (let var2 = arg1; var2 <= arg2; var2++) {
        let var3 = arg3;
        let var4 = arg4;
        const var5 = field_5629[arg0];

        if (var5 !== undefined) {
            var1 = var5[var2];
        }
        if (var1 === undefined) {
            if (var2 === -1) {
                const var6 = field_5613.getStaticComponent(arg0);
                if (var6 === null) {
                    throw new Error('1270 ');
                }
                if (var3 === undefined) {
                    var3 = (var6 as typeof var6 & { method_1720: () => { getEventField: () => number } }).method_1720().getEventField();
                }
                if (var4 === undefined) {
                    var4 = (var6 as typeof var6 & { method_1720: () => { method_1673: () => number } }).method_1720().method_1673();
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
                var4 = var1.method_1673();
            }
        }
        if (field_5629[arg0] === undefined) {
            (field_5629[arg0] as class_107[] | Record<number, class_107>) = {};
        }
        field_5629[arg0][var2] = new class_107({
            field_2119: var3,
            field_2120: var4
        });
    }
};
// 780 obf: bootstrap.gq._oav
InterfaceManager.method_2760 = method_4559;

// 780 obf: bootstrap.gq.bB
const method_4560 = (
    arg0:
        | {
              // 780 obf: bootstrap._hdh
              method_1687: () => number;

              // 780 obf: bootstrap._hdj
              getStaticID: () => number;

              // 780 obf: bootstrap._hgf
              method_1720: () => unknown;
          }
        | undefined
) => {
    const var1 = field_5629[arg0!.method_1687()];
    if (var1 !== undefined && var1[arg0!.getStaticID()] !== undefined) {
        return var1[arg0!.getStaticID()];
    } else {
        return arg0!.method_1720();
    }
};
// 780 obf: bootstrap.gq._hgf
InterfaceManager.method_1720 = method_4560;

// 780 obf: bootstrap.gq._oax
InterfaceManager.method_2761 = (
    arg0: {
        // 780 obf: bootstrap._hht
        method_1745: () => { method_1615: () => unknown };

        // 780 obf: bootstrap._hgx
        method_1730: (arg0: unknown) => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => number;

        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hgf
        method_1720: () => unknown;
    },
    arg1: unknown
) => {
    const var1 = arg0.method_1745();
    if (!(method_4560(arg0) as { method_1676: (arg0: unknown) => unknown }).method_1676(arg1) && var1 !== undefined && var1.method_1615() === null) {
        return -1;
    } else {
        return arg0.method_1730(arg1);
    }
};

// 780 obf: bootstrap.gq._oaz
InterfaceManager.method_2762 = (arg0: {
    // 780 obf: bootstrap._hhq
    method_1742: () => string;

    // 780 obf: bootstrap._hdh
    method_1687: () => number;

    // 780 obf: bootstrap._hdj
    getStaticID: () => number;

    // 780 obf: bootstrap._hgf
    method_1720: () => class_107 | undefined;
}) => {
    const var1 = method_4560(arg0);
    if ((var1 as { method_1678: () => number }).method_1678() === 0) {
        return null;
    }
    const var2 = arg0.method_1742();
    if (var2 === null || var2.trim().length === 0) {
        return null;
    }
    return var2;
};
// 780 obf: bootstrap.gq.aD
const method_4561 = InterfaceManager.method_2762;

// 780 obf: bootstrap.gq.ak
method_4532 = (arg0: boolean): void => {
    field_5624 = field_5610.field_266.getCanvasWidth() as number;
    field_5625 = field_5610.field_266.getCanvasHeight() as number;
    method_4533(field_5627, field_5624, field_5625, arg0);
    if (field_5627!.getInterfaceID() === (field_5610.field_1459.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_2698: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => unknown }).getLoginInterface()) {
        (fitLoginBackground as ((arg0: typeof field_5627, arg1: number, arg2: number) => void) & typeof fitLoginBackground)(
            field_5627,
            field_5624,
            field_5625
        );
    }
};

// 780 obf: bootstrap.gq.v
method_4533 = (
    arg0: {
        // 780 obf: bootstrap._kvm
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
): void => {
    method_4534(
        arg0!.getTopLevelComponents() as {
            method_1099: () => number;
            getCurrentWidth: () => number;
            method_2407: () => number;
            getCurrentHeight: () => number;
            method_2409: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2416: () => unknown;
            method_1687: () => number;
        }[],
        arg1,
        arg2,
        arg3
    );
};

// 780 obf: bootstrap.gq.ax
const method_4562 = (
    arg0: {
        // 780 obf: bootstrap._hfg
        getCurrentWidth: () => number;

        // 780 obf: bootstrap._kah
        method_2407: () => number;

        // 780 obf: bootstrap._hfj
        getCurrentHeight: () => number;

        // 780 obf: bootstrap._kak
        method_2409: () => number;

        // 780 obf: bootstrap._kap
        getStaticChildrenWithOptionalRenderOrder: () => unknown;

        // 780 obf: bootstrap._kaw
        method_2416: () => unknown;

        // 780 obf: bootstrap._hdh
        method_1687: () => number;
    },
    arg1: boolean
): void => {
    let var1 = arg0.getCurrentWidth();
    const var2 = arg0.method_2407();
    if (var2 !== 0) {
        var1 = var2;
    }
    let var3 = arg0.getCurrentHeight();
    const var4 = arg0.method_2409();
    if (var4 !== 0) {
        var3 = var4;
    }
    const var5 = arg0.getStaticChildrenWithOptionalRenderOrder();
    if (var5 !== null) {
        method_4534(
            var5 as {
                method_1099: () => number;
                getCurrentWidth: () => number;
                method_2407: () => number;
                getCurrentHeight: () => number;
                method_2409: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_2416: () => unknown;
                method_1687: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var6 = arg0.method_2416();
    if (var6 !== null) {
        method_4534(
            var6 as {
                method_1099: () => number;
                getCurrentWidth: () => number;
                method_2407: () => number;
                getCurrentHeight: () => number;
                method_2409: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_2416: () => unknown;
                method_1687: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var7 = field_5628[arg0.method_1687()];
    if (var7 !== undefined && (var7 as { method_1791: () => unknown }).method_1791()) {
        const var8 = (
            field_5613.method_2668 as ((arg0: unknown) => { method_607: (arg0: unknown) => void } | null) & typeof field_5613.method_2668
        )((var7 as { getInterfaceID: () => unknown }).getInterfaceID());
        method_4533(
            var8 as {
                // 780 obf: bootstrap._kvm
                getTopLevelComponents: () => unknown;
            } | null,
            var1,
            var3,
            arg1
        );
    }
    if (arg0 === field_5633) {
        for (let var9 = field_5610.field_1460.method_382(); var9 !== undefined; var9 = field_5610.field_1460.method_383()) {
            if ((var9 as typeof var9 & { method_2683: () => unknown }).method_2683()) {
                const var10: unknown = (var9 as typeof var9 & { method_2684: () => unknown }).method_2684();
                method_4533(
                    var10 as {
                        // 780 obf: bootstrap._kvm
                        getTopLevelComponents: () => unknown;
                    } | null,
                    var1,
                    var3,
                    arg1
                );
            }
        }
        for (let var11 = field_5610.field_1461.method_382(); var11 !== undefined; var11 = field_5610.field_1461.method_383()) {
            if ((var11 as typeof var11 & { method_2683: () => unknown }).method_2683()) {
                const var12: unknown = (var11 as typeof var11 & { method_2684: () => unknown }).method_2684();
                method_4533(
                    var12 as {
                        // 780 obf: bootstrap._kvm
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
// 780 obf: bootstrap.gq._oba
InterfaceManager.method_2763 = method_4562;

// 780 obf: bootstrap.gq.bF
method_4534 = (
    arg0: {
        method_1099: () => number;
        getCurrentWidth: () => number;
        method_2407: () => number;
        getCurrentHeight: () => number;
        method_2409: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2416: () => unknown;
        method_1687: () => number;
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
        (method_4535 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_4535)(
            var2,
            arg1,
            arg2,
            arg3
        );
        (method_4536 as ((arg0: typeof var2, arg1: number, arg2: number) => void) & typeof method_4536)(var2, arg1, arg2);
        if (var2.method_1099() === ComponentType.field_2121) {
            method_4562(var2, arg3);
        }
    }
};

// 780 obf: bootstrap.gq.au
const method_4563 = (
    arg0: {
        // 780 obf: bootstrap._hdl
        getLayerID: () => unknown;

        // 780 obf: bootstrap._hdf
        getInterfaceID: () => unknown;

        // 780 obf: bootstrap._hfg
        getCurrentWidth: () => unknown;

        // 780 obf: bootstrap._hfj
        getCurrentHeight: () => unknown;

        // 780 obf: bootstrap._hdz
        method_1695: () => number;

        // 780 obf: bootstrap._hfi
        setCurrentWidth: (arg0: unknown) => void;

        // 780 obf: bootstrap._heo
        getDataWidth: () => unknown;

        // 780 obf: bootstrap._hec
        method_1697: () => number;

        // 780 obf: bootstrap._hfk
        setCurrentHeight: (arg0: unknown) => void;

        // 780 obf: bootstrap._her
        getDataHeight: () => unknown;

        // 780 obf: bootstrap._hev
        method_1703: () => number;

        // 780 obf: bootstrap._hez
        method_1705: () => number;

        // 780 obf: bootstrap.getAspectRatioheight
        getAspectRatioheight: () => number;

        // 780 obf: bootstrap._hht
        method_1745: () => { method_1644: () => unknown };

        // 780 obf: bootstrap._gap
        method_1489: () => unknown;

        // 780 obf: bootstrap._hdq
        method_1691: () => number;

        // 780 obf: bootstrap._hfc
        setCurrentX: (arg0: unknown) => void;

        // 780 obf: bootstrap._heg
        getDataX: () => unknown;

        // 780 obf: bootstrap._hdv
        method_1693: () => number;

        // 780 obf: bootstrap._hff
        setCurrentY: (arg0: unknown) => void;

        // 780 obf: bootstrap._hek
        getDataY: () => unknown;
    },
    arg1: {
        // 780 obf: bootstrap._kvi
        getStaticComponent: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._kvo
        method_2664: () => unknown;
    }
): void => {
    const var1 = method_4558(arg0, arg1);
    let var2: number;
    let var3: number;
    if (var1 === null || var1 === undefined) {
        var2 = field_5610.field_266.getCanvasWidth() as number;
        var3 = field_5610.field_266.getCanvasHeight() as number;
    } else {
        var2 = (var1 as typeof var1 & { getCurrentWidth: () => number }).getCurrentWidth();
        var3 = (var1 as typeof var1 & { getCurrentHeight: () => number }).getCurrentHeight();
    }
    method_4535(arg0, var2, var3, false);
    (method_4536 as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof method_4536)(arg0, var2, var3);
};
// 780 obf: bootstrap.gq._obc
InterfaceManager.method_2764 = method_4563;

// 780 obf: bootstrap.gq.I
method_4535 = (arg0, arg1: number, arg2: number, arg3: boolean): void => {
    const var1 = arg0.getCurrentWidth();
    const var2 = arg0.getCurrentHeight();
    const var3 = arg0.method_1695();
    if (var3 === ComponentSizeMode.field_3130) {
        arg0.setCurrentWidth(arg0.getDataWidth());
    } else if (var3 === ComponentSizeMode.field_3131) {
        arg0.setCurrentWidth(arg1 - (arg0.getDataWidth() as number));
    } else if (var3 === ComponentSizeMode.field_3132) {
        arg0.setCurrentWidth((arg1 * (arg0.getDataWidth() as number)) >> 14);
    }

    const var4 = arg0.method_1697();
    if (var4 === ComponentSizeMode.field_3130) {
        arg0.setCurrentHeight(arg0.getDataHeight());
    } else if (var4 === ComponentSizeMode.field_3131) {
        arg0.setCurrentHeight(arg2 - (arg0.getDataHeight() as number));
    } else if (var4 === ComponentSizeMode.field_3132) {
        arg0.setCurrentHeight((arg2 * (arg0.getDataHeight() as number)) >> 14);
    }

    if (var3 === ComponentSizeMode.field_3133) {
        arg0.setCurrentWidth(((arg0.getCurrentHeight() as number) * arg0.method_1703()) / arg0.method_1705());
    }
    if (var4 === ComponentSizeMode.field_3133) {
        arg0.setCurrentHeight(((arg0.getCurrentWidth() as number) * arg0.getAspectRatioheight()) / arg0.method_1703());
    }
    const var5 = arg0.method_1745();
    if (arg3 && var5 !== undefined && var5.method_1644() !== null && (var1 !== arg0.getCurrentWidth() || var2 !== arg0.getCurrentHeight())) {
        const var6 = new HookRequest(var5.method_1644(), arg0.method_1489() as number, arg0);
        field_5636.method_2592(var6);
    }
};

// 780 obf: bootstrap.gq.c
method_4536 = (arg0, arg1: number, arg2: number): void => {
    const var1 = arg0.method_1691();
    if (var1 === ComponentPositionMode.field_3082) {
        arg0.setCurrentX(arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3083) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3084) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3085) {
        arg0.setCurrentX((arg1 * arg0.getDataX()) >> 14);
    } else if (var1 === ComponentPositionMode.field_3086) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + ((arg1 * arg0.getDataX()) >> 14));
    } else if (var1 === ComponentPositionMode.field_3087) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - ((arg1 * arg0.getDataX()) >> 14));
    }

    const var2 = arg0.method_1693();
    if (var2 === ComponentPositionMode.field_3082) {
        arg0.setCurrentY(arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3083) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3084) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3085) {
        arg0.setCurrentY((arg2 * arg0.getDataY()) >> 14);
    } else if (var2 === ComponentPositionMode.field_3086) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + ((arg2 * arg0.getDataY()) >> 14));
    } else if (var2 === ComponentPositionMode.field_3087) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - ((arg2 * arg0.getDataY()) >> 14));
    }
};

// 780 obf: bootstrap.gq.h
method_4537 = (): void => {
    while (true) {
        const var1 = field_5637.method_2593() as {
            // 780 obf: bootstrap._jvn
            method_2488: () => unknown;

            // 780 obf: bootstrap._jvp
            method_2489: () => { getStaticID: () => number; method_1688: () => unknown };
        };
        if (var1 === undefined) {
            break;
        } else {
            method_4564(var1);
        }
    }
    while (true) {
        const var2 = field_5638.method_2593() as {
            // 780 obf: bootstrap._jvn
            method_2488: () => unknown;

            // 780 obf: bootstrap._jvp
            method_2489: () => { getStaticID: () => number; method_1688: () => unknown };
        };
        if (var2 === undefined) {
            break;
        } else {
            method_4564(var2);
        }
    }
    while (true) {
        const var3 = field_5636.method_2593() as {
            // 780 obf: bootstrap._jvn
            method_2488: () => unknown;

            // 780 obf: bootstrap._jvp
            method_2489: () => { getStaticID: () => number; method_1688: () => unknown };
        };
        if (var3 === undefined) {
            break;
        } else {
            method_4564(var3);
        }
    }
};

// 780 obf: bootstrap.gq.H
const method_4564 = (arg0: {
    // 780 obf: bootstrap._jvn
    method_2488: () => unknown;

    // 780 obf: bootstrap._jvp
    method_2489: () => { getStaticID: () => number; method_1688: () => unknown };
}) => {
    if (arg0.method_2488()) {
        return;
    }
    const var1 = arg0.method_2489();
    const var2 = var1.getStaticID();
    if (var2 >= 0) {
        const var3 = (
            field_5613.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_5613.getStaticComponent>) &
                typeof field_5613.getStaticComponent
        )(var1.method_1688());
        const var4 = (var3 as typeof var3 & { method_2414: () => unknown }).method_2414();
        if (var3 === null || var4 === null || var2 >= (var4 as typeof var4 & { length: number }).length || (var4 as typeof var4 & unknown[])[var2] !== var1) {
            return;
        }
    }
    field_5610.field_3124.method_2779(arg0);
};

// 780 obf: bootstrap.gq.bD
method_4538 = (arg0: number, arg1: number) => {
    const var1 = field_5613.method_2668(arg0, false, method_4555);
    if (var1 === null) {
        throw new Error('1271 ' + arg0);
    } else {
        method_4539(
            (
                var1 as typeof var1 & {
                    method_2661: () => {
                        method_1099: () => number;
                        method_2416: () => unknown;
                        method_1687: () => number;
                        method_1745: () => { method_1637: () => unknown; method_1639: () => unknown };
                        method_1489: () => unknown;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[];
                }
            ).method_2661(),
            arg1
        );
        return true;
    }
};

// 780 obf: bootstrap.gq._obe
InterfaceManager.method_2765 = (arg0: number): void => {
    if (field_5626 !== -1) {
        method_4538(field_5626, arg0);
    }
};

// 780 obf: bootstrap.gq.ag
method_4539 = (
    arg0: {
        method_1099: () => number;
        method_2416: () => unknown;
        method_1687: () => number;
        method_1745: () => { method_1637: () => unknown; method_1639: () => unknown };
        method_1489: () => unknown;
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
        if (var2.method_1099() === ComponentType.field_2121) {
            if (var2.method_2416() !== null) {
                method_4539(
                    var2.method_2416() as {
                        method_1099: () => number;
                        method_2416: () => unknown;
                        method_1687: () => number;
                        method_1745: () => { method_1637: () => unknown; method_1639: () => unknown };
                        method_1489: () => unknown;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[],
                    arg1
                );
            }
            const var3 = field_5628[var2.method_1687()];
            if (var3 !== undefined && (var3 as { method_1791: () => unknown }).method_1791()) {
                method_4538((var3 as { getInterfaceID: () => number }).getInterfaceID(), arg1);
            }
        }
        const var4 = var2.method_1745();
        if (arg1 === 0 && var4 !== undefined && var4.method_1637() !== null) {
            const var5: HookRequest = new HookRequest(var4.method_1637(), var2.method_1489() as number, var2);
            field_5610.field_3124.method_2779(var5);
        }
        if (arg1 === 1 && var4 !== undefined && var4.method_1639() !== null) {
            const var6 = var2.getStaticID();
            if (var6 >= 0) {
                const var7 = (
                    field_5613.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_5613.getStaticComponent>) &
                        typeof field_5613.getStaticComponent
                )(var2.getParentLayerID());
                if (var7 === null || (var7 as typeof var7 & { method_2414: () => unknown }).method_2414() === null || var6 >= (var7 as typeof var7 & { method_2414: () => { length: number } }).method_2414().length || (var7 as typeof var7 & { method_2414: () => unknown[] }).method_2414()[var6] !== var2) {
                    continue;
                }
            }
            const var8: HookRequest = new HookRequest(var4.method_1639(), var2.method_1489() as number, var2);
            field_5610.field_3124.method_2779(var8);
        }
    }
};

// 780 obf: bootstrap.gq._obf
InterfaceManager.method_2766 = (arg0, arg1?: unknown) => {
    if (arg0 === null) {
        return;
    }
    const var1 = arg0.method_1745();
    if (var1 !== undefined && var1.method_1586() !== null) {
        const var2 = new HookRequest(var1.method_1586(), arg0.method_1489(), arg0);
        field_5636.method_2592(var2);
    }
    const var3 = method_4560(arg0);
    field_5639 = true;
    field_5645 = arg0.method_1687();
    field_5646 = arg0.getStaticID();
    field_5640 = (var3 as { method_1678: () => number }).method_1678();
    field_5641 = (var3 as { method_1673: () => number }).method_1673();
    field_5647 = arg0.method_1757();
    field_5644 = arg0.method_1711();
    field_5642 = method_4561(arg0);
    if (field_5642 === null) {
        field_5642 = 'Null';
    }
    if (arg1 !== undefined) {
        field_5643 = arg1;
    }
    field_5671 = arg0.method_1713();
};
// 780 obf: bootstrap.gq.aq
const method_4565 = InterfaceManager.method_2766;

// 780 obf: bootstrap.gq._obh
InterfaceManager.method_2767 = () => {
    if (!field_5639) {
        return;
    }
    const var1 = (
        field_5613.method_2503 as ((arg0: typeof field_5645, arg1: typeof field_5646) => null | undefined) & typeof field_5613.method_2503
    )(field_5645, field_5646);
    if (var1 !== null) {
        const var2 = (var1! as { method_1745: () => unknown }).method_1745();
        if (var2 !== undefined && (var2 as typeof var2 & { method_1588: () => unknown }).method_1588() !== null) {
            const var3 = new HookRequest(
                (var2 as typeof var2 & { method_1588: () => unknown }).method_1588(),
                (var1! as { method_1489: () => number }).method_1489(),
                var1
            );
            field_5636.method_2592(var3);
        }
    }
    field_5647 = -1;
    field_5671 = -1;
    field_5639 = false;
};
// 780 obf: bootstrap.gq.an
method_4540 = InterfaceManager.method_2767;

// 780 obf: bootstrap.gq.s
method_4541 = () => {
    if (field_5627 === null) {
        return;
    }
    let var1 = Mouse.method_399();
    const var2 = Mouse.method_400();
    if (var2 !== undefined) {
        var1 = (var2 as { position: { x: number; y: number } }).position;
    }
    if (ComponentDrag.method_2503() !== null && ComponentDrag.method_2527()) {
        ComponentDrag.method_2509([0, 0], [field_5610.field_266.getCanvasWidth(), field_5610.field_266.getCanvasHeight()]);
    }
    ComponentDrag.method_2508(null);
    ComponentDrag.method_2520(false);
    if (!!ComponentDrag.method_2527) {
        ComponentDrag.method_2522(true);
    } else {
        ComponentDrag.method_2522(false);
    }
    (
        method_4567 as ((
            arg0: typeof field_5627,
            arg1: unknown,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: unknown,
            arg7: unknown,
            arg8: typeof var1
        ) => void) &
            typeof method_4567
    )(
        field_5627,
        field_5627.getTopLevelComponents(),
        0,
        0,
        0,
        0,
        field_5610.field_266.getCanvasWidth(),
        field_5610.field_266.getCanvasHeight(),
        var1
    );
};

// 780 obf: bootstrap.gq.C
const method_4566 = (
    arg0: {
        // 780 obf: bootstrap._kvo
        method_2664: () => unknown;
    } | null,
    arg1: { getStaticChildrenWithOptionalRenderOrder: () => unknown; method_2416: () => unknown; method_1687: () => number },
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 780 obf: bootstrap.x
        x: number;
        // 780 obf: bootstrap.y
        y: number;
    },
    arg9: boolean
): void => {
    const var1 = arg1.getStaticChildrenWithOptionalRenderOrder();
    if (var1 !== null) {
        (
            method_4567 as ((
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
                typeof method_4567
        )(arg0, var1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var2 = arg1.method_2416();
    if (var2 !== null) {
        (
            method_4567 as ((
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
                typeof method_4567
        )(arg0, var2, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var3 = field_5628[arg1.method_1687()];
    if (var3 !== undefined && (var3 as { method_1791: () => unknown }).method_1791()) {
        const var4 = (
            field_5613.method_2668 as ((arg0: unknown) => { method_607: (arg0: unknown) => void } | null) & typeof field_5613.method_2668
        )((var3 as { getInterfaceID: () => unknown }).getInterfaceID());
        if (field_5610.clientParameters.field_2008.value === ModeGame.field_707 && (var3 as { method_2786: () => number }).method_2786() === 0 && !field_5610.field_3047.isOpen() && arg9 && !(field_5610.sceneManager.method_1518() !== null && (field_5610.sceneManager.method_1518() as { method_2677: () => unknown }).method_2677())) {
            field_5610.field_3047.method_179();
        }
        (var3 as { method_2787: () => void }).method_2787();
        (
            method_4567 as ((
                arg0: {
                    // 780 obf: bootstrap._kvo
                    method_2664: () => unknown;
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
                typeof method_4567
        )(
            var4 as {
                // 780 obf: bootstrap._kvo
                method_2664: () => unknown;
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

// 780 obf: bootstrap.gq.aj
const method_4567 = (
    arg0: {
        // 780 obf: bootstrap._kvo
        method_2664: () => unknown;
    } | null,
    arg1: {
        method_1707: () => unknown;
        method_1099: () => number;
        method_1689: () => unknown;
        method_1744: () => unknown;
        method_1762: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        getCurrentWidth: () => number;
        getCurrentHeight: () => number;
        opKeyEnabled: () => unknown;
        method_2543: () => boolean;
        method_1718: () => number;
        method_2547: () => number;
        method_1757: () => number;
        method_2559: () => number;
        method_2532: () => unknown;
        method_2530: () => number;
        method_1715: () => unknown;
        method_1709: () => number;
        method_1763: (
            arg0: {
                method_2673: () => unknown;
                method_2701: () => InterfaceList;
                method_2702: () => typeof ComponentPool;
                method_2703: () => number;
                method_2704: () => unknown[];
                method_395: () => number;
                method_2705: () => unknown[];
                method_2706: () => number;
                method_2707: () => void;
                method_2708: () => number;
                method_2709: () => boolean;
                method_2710: () => unknown;
                method_2711: (arg0: number) => undefined;
                method_2591: () => unknown;
                method_2712: (arg0: { getStaticID: unknown; method_1687: unknown }) => void;
                method_2713: () => void;
                method_2694: () => boolean;
                method_2689: () => boolean;
                method_2714: (arg0: boolean) => void;
                method_2631: () => unknown;
                method_2674: (arg0: unknown) => void;
                method_2675: () => { x: unknown; y: unknown; w: unknown; field_1050: unknown };
                method_2672: () => boolean;
                method_2715: (arg0: boolean) => void;
                method_2716: (arg0: unknown) => void;
                method_2695: () => boolean;
                method_2696: () => number;
                method_2717: () => number;
                method_2718: () => string | null;
                method_2719: (arg0: string | null) => void;
                method_2720: () => null;
                method_2721: (arg0: unknown) => void;
                method_2722: () => number;
                method_2723: () => unknown;
                method_2724: () => unknown;
                method_2725: () => number;
                method_2726: () => number;
                method_2727: (arg0: unknown) => void;
                method_2728: () => void;
                method_2729: (arg0: unknown) => void;
                method_2730: (arg0: unknown) => void;
                method_2731: (arg0: unknown) => void;
                method_2732: (arg0: unknown) => void;
                method_2733: (arg0: unknown) => void;
                method_2734: () => void;
                method_2735: () => void;
                method_2736: () => void;
                method_2737: () => void;
                method_2632: () => void;
                method_2738: (arg0: number) => void;
                method_2739: (arg0: number) => void;
                method_2740: (arg0: number) => void;
                method_2741: () => number;
                method_2742: () => number;
                method_2743: (arg0: number) => void;
                method_2744: () => number;
                method_2745: (arg0: { method_2612: unknown; method_2614: unknown }) => void;
                method_2746: () => undefined;
                method_2747: () => undefined;
                method_2748: (arg0: boolean) => void;
                method_2749: () => boolean;
                method_7: (arg0: {
                    method_2625: unknown;
                    method_2697: unknown;
                    js5ResourceProvider: unknown;
                    field_266: unknown;
                    field_1427: unknown;
                    field_1459: unknown;
                    clientParameters: unknown;
                    field_3123: unknown;
                    field_3134: unknown;
                    getMainState: unknown;
                    method_2624: unknown;
                    field_3122: unknown;
                    field_1461: unknown;
                    field_3047: unknown;
                    field_3135: unknown;
                    field_3124: unknown;
                    field_2013: unknown;
                    field_1460: unknown;
                    sceneManager: unknown;
                    field_3136: unknown;
                    field_3137: unknown;
                    field_3138: unknown;
                }) => void;
                method_1549: (arg0: number, arg1: number) => void;
                method_567: (arg0: number) => undefined;
                mainDraw: (arg0: unknown) => void;
                method_2750: (arg0: number) => void;
                method_2751: () => void;
                method_2752: (arg0: unknown) => void;
                method_2753: () => void;
                method_2754: (arg0: number) => undefined;
                method_2755: (arg0: { method_1688: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_2756: (arg0: { getInterfaceID: unknown; method_1688: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_2757: (arg0: { method_1688: unknown; method_2783: unknown }, arg1: number) => void;
                method_2758: () => undefined;
                method_2759: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_2664: unknown }
                ) => undefined;
                method_2760: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1720: (arg0: { method_1687: unknown; getStaticID: unknown; method_1720: unknown } | undefined) => class_107;
                method_2761: (
                    arg0: { method_1745: unknown; method_1730: unknown; method_1687: unknown; getStaticID: unknown; method_1720: unknown },
                    arg1: unknown
                ) => number;
                method_2762: (arg0: {
                    method_1742: unknown;
                    method_1687: unknown;
                    getStaticID: unknown;
                    method_1720: unknown;
                }) => string | null;
                method_2763: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2407: unknown;
                        getCurrentHeight: unknown;
                        method_2409: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2416: unknown;
                        method_1687: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_2764: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_1695: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_1697: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_1703: unknown;
                        method_1705: unknown;
                        getAspectRatioheight: unknown;
                        method_1745: unknown;
                        method_1489: unknown;
                        method_1691: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_1693: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_2664: unknown }
                ) => void;
                method_2765: (arg0: number) => void;
                method_2766: (
                    arg0: {
                        method_1745: unknown;
                        method_1489: unknown;
                        method_1687: unknown;
                        getStaticID: unknown;
                        method_1757: unknown;
                        method_1711: unknown;
                        method_1713: unknown;
                        method_1720: unknown;
                        method_1742: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2767: () => undefined;
                method_2676: (
                    arg0: { method_2664: unknown } | null,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_2768: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2423: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2422: (
                    arg0: unknown[],
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2769: () => unknown;
                method_2770: () => number;
                method_2771: () => number;
                method_2482: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2483: () => { texture: unknown; width: unknown; height: unknown; field_463: unknown; field_464: unknown };
                method_2772: (
                    arg0: {
                        method_1745: unknown;
                        method_1489: unknown;
                        method_1747: unknown;
                        method_1757: unknown;
                        method_1687: unknown;
                        getStaticID: unknown;
                        method_1720: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_2773: (
                    arg0: { method_1734: unknown; method_1687: unknown; getStaticID: unknown; method_1720: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2774: () => undefined;
                method_2775: () => void;
            },
            arg1: {
                method_2625: () => { field_1322: unknown };
                method_2697: () => unknown;
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_266: {
                    field_927: { method_768: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_569: () => unknown;
                    method_748: () => unknown;
                    method_1282: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1265: number;
                    field_1266: number;
                    method_749: () => unknown;
                    method_769: () => unknown;
                    method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_770: () => unknown;
                };
                field_1427: unknown;
                field_1459: typeof GameStateManager;
                clientParameters: { field_2010: { value: unknown }; field_2008: { value: unknown } };
                field_3123: typeof RS2ClientConsole;
                field_3134: typeof ClientDebugOverlay;
                getMainState: () => number;
                method_2624: () => boolean;
                field_3122: typeof EntityOverlay;
                field_1461: typeof NPCList;
                field_3047: {
                    mainDraw: () => unknown;
                    method_2699: () => number;
                    isOpen: () => boolean;
                    method_179: () => unknown;
                    method_2700: (arg0: unknown) => unknown;
                    method_2776: (arg0: unknown) => unknown;
                };
                field_3135: { method_2777: (arg0: unknown) => unknown };
                field_3124: { method_2778: (arg0: unknown) => unknown; method_2779: (arg0: unknown) => unknown };
                field_2013: { method_1555: () => unknown };
                field_1460: typeof PlayerList;
                sceneManager: { method_1518: () => unknown };
                field_3136: typeof ChatHistory;
                field_3137: typeof RelationshipManager;
                field_3138: typeof class_161;
            },
            arg2: number,
            arg3: number,
            arg4: boolean,
            arg5: {
                // 780 obf: bootstrap.x
                x: number;
                // 780 obf: bootstrap.y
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
        method_1759: () => number;
        method_1760: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2416: () => unknown;
        method_1687: () => number;
        method_1721: () => {
            method_1663: () => unknown[];
            method_1669: () => unknown;
            method_1671: () => unknown[];
            method_1665: () => unknown[];
            method_1667: () => unknown[];
            method_1670: (arg0: Int32Array) => void;
        };
        getStaticID: () => unknown;
        method_1723: () => unknown;
        method_1745: () => { method_1586: () => unknown };
        method_1489: () => unknown;
        method_1711: () => number;
        method_1713: () => number;
        method_1720: () => unknown;
        method_1742: () => string;
        method_1734: () => unknown;
        method_1747: () => unknown;
    }[],
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 780 obf: bootstrap.x
        x: number;
        // 780 obf: bootstrap.y
        y: number;
    }
): void => {
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        if (var2 === undefined || var2 === null) {
            continue;
        }
        if (var2.method_1707()) {
            continue;
        }
        const var3 = var2.method_1099();
        const var4 = var2.method_1689();
        const var5 =
            var2 === ComponentDrag.method_1508() ||
            var3 === ComponentType.field_2121 ||
            var2.method_1744() ||
            var2.method_1762() ||
            (
                (method_4560 as ((arg0: typeof var2) => ReturnType<typeof method_4560>) & typeof method_4560)(var2) as {
                    method_1674: () => unknown;
                }
            ).method_1674();
        if (!var5) {
            continue;
        }
        const var6 = arg2 + var2.getCurrentX();
        const var7 = arg3 + var2.getCurrentY();
        let var8 = var6 + var2.getCurrentWidth();
        let var9 = var7 + var2.getCurrentHeight();
        if (var3 === ComponentType.field_781) {
            var8++;
            var9++;
        }
        const var10 = var6 > arg4 ? var6 : arg4;
        const var11 = var7 > arg5 ? var7 : arg5;
        const var12 = var8 < arg6 ? var8 : arg6;
        const var13 = var9 < arg7 ? var9 : arg7;
        const var14 = !(var10 >= var12 || var11 >= var13);
        if (var2 === ComponentDrag.method_2503()) {
            ComponentDrag.method_2520(true);
            ComponentDrag.method_2513(var6, var7);
        }
        if (!var2.opKeyEnabled() && !var14) {
            continue;
        }
        let var15 = false;
        if (var3 === ComponentType.field_2124) {
            var15 =
                var2.method_2543() &&
                var2.method_1718() === 255 &&
                var2.method_2547() < 0 &&
                var2.method_1757() === -1 &&
                var2.method_2559() === -1 &&
                !var2.method_2532() &&
                var2.method_2530() === 0;
        }
        const var16 = arg8.x >= var10 && arg8.y >= var11 && arg8.x < var12 && arg8.y < var13;
        let var17 = false;
        if (var16) {
            if (var2.method_1715()) {
                for (let var18 = 0; var18 < field_5636.method_515(); var18++) {
                    const var19 = field_5636.getItem(var18);
                    if ((var19 as { method_2487: () => unknown }).method_2487()) {
                        (var19 as { cancel: () => void }).cancel();
                        (var19 as { method_2489: () => { method_1745: () => { method_1646: (arg0: boolean) => void } } })
                            .method_2489()
                            .method_1745()
                            .method_1646(false);
                    }
                }
                if (ComponentDrag.method_2503() !== null && ComponentDrag.method_2514() === 0) {
                    ComponentDrag.method_2505(null, null);
                    ComponentDrag.method_2506(null);
                }
                if (!field_5610.field_3047.isOpen()) {
                    field_5610.field_3047.method_179();
                }
            }
            if (var15) {
            }
            if (!field_5639) {
                if (var2.method_1709() >= 0) {
                    field_5671 = var2.method_1709();
                } else if (var2.method_1715()) {
                    field_5671 = -1;
                }
            }
            if (!field_5610.field_3047.isOpen() && !arg0!.method_2664()) {
                (field_5610.field_3047.method_2700 as ((arg0: typeof var2) => void) & typeof field_5610.field_3047.method_2700)(var2);
            }
            if (Mouse.method_397(Mouse.field_659)) {
                var17 = true;
            }
        }
        let var20 = false;
        const var21 = Mouse.method_400();
        if (var21 !== undefined) {
            if (var21.button === Mouse.field_659 && (var21 as { position: { x: number } }).position.x >= var10 && (var21 as { position: { y: number } }).position.y >= var11 && (var21 as { position: { x: number } }).position.x < var12 && (var21 as { position: { y: number } }).position.y < var13) {
                if (var15) {
                    var20 = true;
                } else {
                    var20 = true;
                }
            }
        }
        if (var2.opKeyEnabled() && !field_5610.field_3123.isOpen()) {
            (method_4542 as ((arg0: typeof var2) => void) & typeof method_4542)(var2);
        }
        if (var20) {
            (
                method_4548 as ((arg0_2: typeof var2, arg1: number, arg2: number, arg3: typeof arg0) => ReturnType<typeof method_4548>) &
                    typeof method_4548
            )(var2, var21!.position.x - var6, var21!.position.y - var7, arg0);
        }
        if (var16 && ComponentDrag.method_2503() !== null && ComponentDrag.method_2503() !== var2 && ((method_4560 as ((arg0: typeof var2) => ReturnType<typeof method_4560>) & typeof method_4560)(var2) as { method_1680: () => unknown; }).method_1680()) {
            ComponentDrag.method_2508(var2);
        }
        if (var2 === ComponentDrag.method_1508()) {
            ComponentDrag.method_2522(true);
            ComponentDrag.method_2509([var6, var7], [var8, var9]);
        }
        (
            var2.method_1763 as ((
                arg0: typeof InterfaceManager,
                arg1: typeof field_5610,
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
                typeof var2.method_1763
        )(InterfaceManager, field_5610, var6, var7, var16, arg8, var20, arg2, arg3, arg4, arg5, arg6, arg7);
        if (var2.method_1744()) {
            (
                method_4543 as ((
                    arg0: typeof var2,
                    arg1: number,
                    arg2: number,
                    arg3: boolean,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: typeof var21
                ) => void) &
                    typeof method_4543
            )(var2, var6, var7, var20, var17, var16, var21);
        }
        if (var3 === ComponentType.field_2121) {
            const var22 = var6 - var2.method_1759();
            const var23 = var7 - var2.method_1760();
            method_4566(arg0, var2, var22, var23, var10, var11, var12, var13, arg8, var16);
        }
    }
};
// 780 obf: bootstrap.gq._obl
(InterfaceManager.method_2676 as typeof InterfaceManager.method_2676 | typeof method_4567) = method_4567;

// 780 obf: bootstrap.gq.aH
method_4542 = (arg0) => {
    const var1 = arg0.method_1721();
    const var2 = var1.method_1663();
    if (var2 === null) {
        return;
    }
    let var3 = var1.method_1669();
    if (field_5619 > 0 || Keyboard.method_395() > 0) {
        const var4 = field_5610.field_1459.method_1480();
        const var5 = var1.method_1671();
        const var6 = var1.method_1665();
        const var7 = var1.method_1667();
        for (let var8 = 0; var8 < var2.length; var8++) {
            let var9 = false;
            let var10 = false;
            if (var5[var8] > 0) {
                for (let var11 = 0; var11 < field_5619; var11++) {
                    if (var5[var8] == field_5618[var11].keyChar) {
                        var9 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var8] as number) <= var4) {
                            var10 = true;
                        }
                        break;
                    }
                }
            }
            if (!var9 && var2[var8] !== undefined) {
                _ila: for (let var12 = 0; var12 < var2[var8].length; var12++) {
                    if (Keyboard.isKeyHeld(var2[var8][var12] as number)) {
                        var9 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var8] as number) <= var4) {
                            const var13 = var6[var8][var12];
                            if (var13 != 0) {
                                if (((var13 as number) & field_5623) !== 0 && (Keyboard.method_388() || Keyboard.method_389() || Keyboard.method_390())) {
                                    continue _ila;
                                }
                                if (((var13 as number) & field_5621) !== 0 && !Keyboard.method_389()) {
                                    continue _ila;
                                }
                                if (((var13 as number) & field_5620) !== 0 && !Keyboard.method_390()) {
                                    continue _ila;
                                }
                                if (((var13 as number) & field_5622) !== 0 && !Keyboard.method_388()) {
                                    continue _ila;
                                }
                            }
                            var10 = true;
                        }
                        break _ila;
                    }
                }
            }
            if (var10) {
                if (var8 < 10) {
                    (
                        method_4545 as ((
                            arg0_2: typeof arg0,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: number,
                            arg4: string
                        ) => ReturnType<typeof method_4545>) &
                            typeof method_4545
                    )(arg0, arg0.method_1687(), arg0.getStaticID(), var8 + 1, '');
                } else if (var8 === 10) {
                    method_4540();
                    method_4565(arg0, arg0.method_1723());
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
        var1.method_1670(var3 as Int32Array<ArrayBufferLike>);
    } else if (var3 !== null) {
        for (let var15 = 0; var15 < var2.length; var15++) {
            (var3 as typeof var3 & number[])[var15] = 0;
        }
        var1.method_1670(var3 as Int32Array<ArrayBufferLike>);
    }
};

// 780 obf: bootstrap.gq.m
method_4543 = (arg0, arg1: number, arg2: number, arg3: boolean, arg4: boolean, arg5: boolean, arg6): void => {
    const var1 = arg0.method_1745();
    if (arg5 && field_5615 !== 0 && var1.method_1619() !== null) {
        const var2: HookRequest = new HookRequest(var1.method_1619(), arg0.method_1489(), arg0, undefined, 0, field_5615, true);
        field_5636.method_2592(var2);
    }
    if (ComponentDrag.method_2503() !== null) {
        arg3 = false;
        arg4 = false;
    } else if (field_5610.field_3047.isOpen()) {
        arg3 = false;
        arg4 = false;
        arg5 = false;
    }

    if (var1.method_1564()) {
        if (!var1.method_1647() && arg3) {
            var1.method_1648(true);
            if (var1.method_1568() !== null) {
                const var3: HookRequest = new HookRequest(
                    var1.method_1568(),
                    arg0.method_1489(),
                    arg0,
                    undefined,
                    arg6.position.x - arg1,
                    arg6.position.y - arg2,
                    true
                );
                field_5636.method_2592(var3);
            }
        }
        if (var1.method_1647() && arg4) {
            if (var1.method_1570() !== null) {
                const var4: HookRequest = new HookRequest(
                    var1.method_1570(),
                    arg0.method_1489(),
                    arg0,
                    undefined,
                    Mouse.method_399().x - arg1,
                    Mouse.method_399().y - arg2,
                    true
                );
                field_5636.method_2592(var4);
            }
        }
        if (var1.method_1647() && !arg4) {
            var1.method_1648(false);
            if (var1.method_1572() !== null) {
                const var5: HookRequest = new HookRequest(
                    var1.method_1572(),
                    arg0.method_1489(),
                    arg0,
                    undefined,
                    Mouse.method_399().x - arg1,
                    Mouse.method_399().y - arg2,
                    true
                );
                field_5638.method_2592(var5);
            }
        }
        if (arg4) {
            if (var1.method_1574() !== null) {
                const var6: HookRequest = new HookRequest(
                    var1.method_1574(),
                    arg0.method_1489(),
                    arg0,
                    undefined,
                    Mouse.method_399().x - arg1,
                    Mouse.method_399().y - arg2,
                    true
                );
                field_5636.method_2592(var6);
            }
        }
        if (!var1.method_1645() && arg5) {
            var1.method_1646(true);
            if (var1.method_1576() !== null) {
                const var7: HookRequest = new HookRequest(
                    var1.method_1576(),
                    arg0.method_1489(),
                    arg0,
                    undefined,
                    Mouse.method_399().x - arg1,
                    Mouse.method_399().y - arg2,
                    true
                );
                field_5636.method_2592(var7);
            }
        }
        if (var1.method_1645() && arg5) {
            if (var1.method_1578() !== null) {
                const var8: HookRequest = new HookRequest(
                    var1.method_1578(),
                    arg0.method_1489(),
                    arg0,
                    undefined,
                    Mouse.method_399().x - arg1,
                    Mouse.method_399().y - arg2,
                    true
                );
                field_5636.method_2592(var8);
            }
        }
        if (var1.method_1645() && !arg5) {
            var1.method_1646(false);
            if (var1.method_1580() !== null) {
                const var9: HookRequest = new HookRequest(
                    var1.method_1580(),
                    arg0.method_1489(),
                    arg0,
                    undefined,
                    Mouse.method_399().x - arg1,
                    Mouse.method_399().y - arg2,
                    true
                );
                field_5638.method_2592(var9);
            }
        }
    }
    if (var1.method_1613() !== null) {
        const var10: HookRequest = new HookRequest(var1.method_1613(), arg0.method_1489(), arg0);
        field_5637.method_2592(var10);
    }
    const var11 = var1.method_1649();
    if (var1.method_1565()) {
        if (var1.method_1602() !== null && field_5654 > var1.method_1657()) {
            const var12 = var1.method_1604();
            if (var12 === null || field_5654 - var1.method_1657() > field_5649) {
                const var13: HookRequest = new HookRequest(var1.method_1602(), arg0.method_1489(), arg0);
                field_5636.method_2592(var13);
            } else {
                _ila: for (let var14 = var1.method_1657(); var14 < field_5654; var14++) {
                    const var15: unknown = field_5653[var14 & field_5650];
                    for (let var16 = 0; var16 < var12.length; var16++) {
                        if (var12[var16] === var15) {
                            const var17: HookRequest = new HookRequest(var1.method_1602(), arg0.method_1489(), arg0);
                            field_5636.method_2592(var17);
                            break _ila;
                        }
                    }
                }
            }
            var1.method_1658(field_5654);
        }
        if (var1.method_1606() !== null && field_5656 > var1.method_1659()) {
            const var18 = var1.method_1608();
            if (var18 === null || field_5656 - var1.method_1659() > field_5649) {
                const var19: HookRequest = new HookRequest(var1.method_1606(), arg0.method_1489(), arg0);
                field_5636.method_2592(var19);
            } else {
                _ila: for (let var20 = var1.method_1659(); var20 < field_5656; var20++) {
                    const var21: unknown = field_5655[var20 & field_5650];
                    for (let var22 = 0; var22 < var18.length; var22++) {
                        if (var18[var22] === var21) {
                            const var23: HookRequest = new HookRequest(var1.method_1606(), arg0.method_1489(), arg0);
                            field_5636.method_2592(var23);
                            break _ila;
                        }
                    }
                }
            }
            var1.method_1660(field_5656);
        }
        if (var1.method_1610() !== null && field_5658 > var1.method_1661()) {
            const var24 = var1.method_1611();
            if (var24 === null || field_5658 - var1.method_1661() > field_5649) {
                const var25: HookRequest = new HookRequest(var1.method_1610(), arg0.method_1489(), arg0);
                field_5636.method_2592(var25);
            } else {
                _ila: for (let var26 = var1.method_1661(); var26 < field_5658; var26++) {
                    const var27: unknown = field_5657[var26 & field_5650];
                    for (let var28 = 0; var28 < var24.length; var28++) {
                        if (var24[var28] === var27) {
                            const var29: HookRequest = new HookRequest(var1.method_1610(), arg0.method_1489(), arg0);
                            field_5636.method_2592(var29);
                            break _ila;
                        }
                    }
                }
            }
            var1.method_1662(field_5658);
        }
        if (var1.method_1590() !== null && field_5652 > var1.method_1651()) {
            const var30 = var1.method_1592();
            if (var30 === null || field_5652 - var1.method_1651() > field_5649) {
                const var31: HookRequest = new HookRequest(var1.method_1590(), arg0.method_1489(), arg0);
                field_5636.method_2592(var31);
            } else {
                _ila: for (let var32 = var1.method_1651(); var32 < field_5652; var32++) {
                    const var33: unknown = field_5651[var32 & field_5650];
                    for (let var34 = 0; var34 < var30.length; var34++) {
                        if (var30[var34] === var33) {
                            const var35: HookRequest = new HookRequest(var1.method_1590(), arg0.method_1489(), arg0);
                            field_5636.method_2592(var35);
                            break _ila;
                        }
                    }
                }
            }
            var1.method_1652(field_5652);
        }
        if (var1.method_1594() !== null) {
            const var36 = var1.method_1653();
            if (field_5660 > var36) {
                if (var1.method_1596() === null || field_5660 - var36 > field_5649) {
                    const var37: HookRequest = new HookRequest(var1.method_1594(), arg0.method_1489(), arg0);
                    field_5636.method_2592(var37);
                } else {
                    const var38 = var1.method_1596();
                    _ila: for (let var39 = var36; var39 < field_5660; var39++) {
                        const var40 = field_5659[var39 & field_5650];
                        for (let var41 = 0; var41 < (var38 as { length: number }).length; var41++) {
                            if ((var38 as unknown[])[var41] === var40) {
                                const var42: HookRequest = new HookRequest(var1.method_1594(), arg0.method_1489(), arg0);
                                field_5636.method_2592(var42);
                                break _ila;
                            }
                        }
                    }
                }
                var1.method_1654(field_5660);
            }
        }
        if (var1.method_1598() !== null) {
            const var43 = var1.method_1655();
            if (field_5662 > var43) {
                if (var1.method_1600() === null || field_5662 - var43 > field_5649) {
                    const var44: HookRequest = new HookRequest(var1.method_1598(), arg0.method_1489(), arg0);
                    field_5636.method_2592(var44);
                } else {
                    const var45 = var1.method_1600();
                    _ila: for (let var46 = var43; var46 < field_5662; var46++) {
                        const var47 = field_5661[var46 & field_5650];
                        for (let var48 = 0; var48 < (var45 as { length: number }).length; var48++) {
                            if ((var45 as unknown[])[var48] === var47) {
                                const var49: HookRequest = new HookRequest(var1.method_1598(), arg0.method_1489(), arg0);
                                field_5636.method_2592(var49);
                                break _ila;
                            }
                        }
                    }
                }
                var1.method_1656(field_5662);
            }
        }
        if (var1.method_1622() !== null) {
            if (field_5610.field_3136.method_2780() > var11) {
                const var50: HookRequest = new HookRequest(var1.method_1622(), arg0.method_1489(), arg0);
                field_5636.method_2592(var50);
            }
        }
        if (var1.method_1625() !== null) {
            if (field_5610.field_3137.method_2781() > var11) {
                const var51: HookRequest = new HookRequest(var1.method_1625(), arg0.method_1489(), arg0);
                field_5636.method_2592(var51);
            }
        }
        if (var1.method_1627() !== null) {
            if (field_5664 > var11) {
                const var52: HookRequest = new HookRequest(var1.method_1627(), arg0.method_1489(), arg0);
                field_5636.method_2592(var52);
            }
        }
        if (var1.method_1629() !== null) {
            if (field_5665 > var11) {
                const var53: HookRequest = new HookRequest(var1.method_1629(), arg0.method_1489(), arg0);
                field_5636.method_2592(var53);
            }
        }
        if (var1.method_1631() !== null) {
            if (field_5666 > var11) {
                const var54: HookRequest = new HookRequest(var1.method_1631(), arg0.method_1489(), arg0);
                field_5636.method_2592(var54);
            }
        }
        if (var1.method_1635() !== null) {
            if (field_5610.field_3138.method_2782() > var11) {
                const var55: HookRequest = new HookRequest(var1.method_1635(), arg0.method_1489(), arg0);
                field_5636.method_2592(var55);
            }
        }
        if (var1.method_1633() !== null) {
            if (field_5663 > var11) {
                const var56: HookRequest = new HookRequest(var1.method_1633(), arg0.method_1489(), arg0);
                field_5636.method_2592(var56);
            }
        }
    }
    if (var1.method_1641() !== null) {
        if (field_5667 > var11) {
            const var57: HookRequest = new HookRequest(var1.method_1641(), arg0.method_1489(), arg0);
            field_5636.method_2592(var57);
        }
    }
    var1.method_1650(field_5648);
    if (var1.method_1623() !== null) {
        for (let var58 = 0; var58 < field_5619; var58++) {
            const var59: HookRequest = new HookRequest(
                var1.method_1623(),
                arg0.method_1489(),
                arg0,
                undefined,
                undefined,
                undefined,
                undefined,
                field_5618[var58].keyCode,
                field_5618[var58].keyChar
            );
            field_5636.method_2592(var59);
        }
    }
};

// 780 obf: bootstrap.gq.ah
const method_4568 = (
    arg0: { getInterfaceID: () => unknown } | undefined,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown
): void => {
    const var1 = (
        field_5613.method_2668 as ((arg0: unknown) => { method_607: (arg0: unknown) => void } | null) & typeof field_5613.method_2668
    )(arg0!.getInterfaceID());
    (
        method_4544 as ((
            arg0: unknown,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5_2: typeof arg5,
            arg6_2: typeof arg6
        ) => void) &
            typeof method_4544
    )((var1 as typeof var1 & { getTopLevelComponents: () => unknown }).getTopLevelComponents(), arg1, arg2, arg3, arg4, arg5, arg6);
};
// 780 obf: bootstrap.gq._obn
InterfaceManager.method_2768 = method_4568;

// 780 obf: bootstrap.gq.ae
const method_4569 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => {
    const var1 = field_5628[arg0];
    if (var1 === undefined || !(var1 as { method_1791: () => unknown }).method_1791()) {
        return;
    }
    method_4568(var1, arg1, arg2, arg3, arg4, arg5, arg6);
};
// 780 obf: bootstrap.gq._obp
InterfaceManager.method_2423 = method_4569;

// 780 obf: bootstrap.gq.ad
method_4544 = (
    arg0: {
        method_1707: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_1740: () => number;
        method_1229: (
            arg0: {
                method_2625: () => { field_1322: unknown };
                method_2697: () => unknown;
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_266: {
                    field_927: { method_768: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_569: () => unknown;
                    method_748: () => unknown;
                    method_1282: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1265: number;
                    field_1266: number;
                    method_749: () => unknown;
                    method_769: () => unknown;
                    method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_770: () => unknown;
                };
                field_1427: unknown;
                field_1459: typeof GameStateManager;
                clientParameters: { field_2010: { value: unknown }; field_2008: { value: unknown } };
                field_3123: typeof RS2ClientConsole;
                field_3134: typeof ClientDebugOverlay;
                getMainState: () => number;
                method_2624: () => boolean;
                field_3122: typeof EntityOverlay;
                field_1461: typeof NPCList;
                field_3047: {
                    mainDraw: () => unknown;
                    method_2699: () => number;
                    isOpen: () => boolean;
                    method_179: () => unknown;
                    method_2700: (arg0: unknown) => unknown;
                    method_2776: (arg0: unknown) => unknown;
                };
                field_3135: { method_2777: (arg0: unknown) => unknown };
                field_3124: { method_2778: (arg0: unknown) => unknown; method_2779: (arg0: unknown) => unknown };
                field_2013: { method_1555: () => unknown };
                field_1460: typeof PlayerList;
                sceneManager: { method_1518: () => unknown };
                field_3136: typeof ChatHistory;
                field_3137: typeof RelationshipManager;
                field_3138: typeof class_161;
            },
            arg1: number,
            arg2: number
        ) => unknown;
        method_1761: (
            arg0: {
                method_2673: () => unknown;
                method_2701: () => InterfaceList;
                method_2702: () => typeof ComponentPool;
                method_2703: () => number;
                method_2704: () => unknown[];
                method_395: () => number;
                method_2705: () => unknown[];
                method_2706: () => number;
                method_2707: () => void;
                method_2708: () => number;
                method_2709: () => boolean;
                method_2710: () => unknown;
                method_2711: (arg0: number) => undefined;
                method_2591: () => unknown;
                method_2712: (arg0: { getStaticID: unknown; method_1687: unknown }) => void;
                method_2713: () => void;
                method_2694: () => boolean;
                method_2689: () => boolean;
                method_2714: (arg0: boolean) => void;
                method_2631: () => unknown;
                method_2674: (arg0: unknown) => void;
                method_2675: () => { x: unknown; y: unknown; w: unknown; field_1050: unknown };
                method_2672: () => boolean;
                method_2715: (arg0: boolean) => void;
                method_2716: (arg0: unknown) => void;
                method_2695: () => boolean;
                method_2696: () => number;
                method_2717: () => number;
                method_2718: () => string | null;
                method_2719: (arg0: string | null) => void;
                method_2720: () => null;
                method_2721: (arg0: unknown) => void;
                method_2722: () => number;
                method_2723: () => unknown;
                method_2724: () => unknown;
                method_2725: () => number;
                method_2726: () => number;
                method_2727: (arg0: unknown) => void;
                method_2728: () => void;
                method_2729: (arg0: unknown) => void;
                method_2730: (arg0: unknown) => void;
                method_2731: (arg0: unknown) => void;
                method_2732: (arg0: unknown) => void;
                method_2733: (arg0: unknown) => void;
                method_2734: () => void;
                method_2735: () => void;
                method_2736: () => void;
                method_2737: () => void;
                method_2632: () => void;
                method_2738: (arg0: number) => void;
                method_2739: (arg0: number) => void;
                method_2740: (arg0: number) => void;
                method_2741: () => number;
                method_2742: () => number;
                method_2743: (arg0: number) => void;
                method_2744: () => number;
                method_2745: (arg0: { method_2612: unknown; method_2614: unknown }) => void;
                method_2746: () => undefined;
                method_2747: () => undefined;
                method_2748: (arg0: boolean) => void;
                method_2749: () => boolean;
                method_7: (arg0: {
                    method_2625: unknown;
                    method_2697: unknown;
                    js5ResourceProvider: unknown;
                    field_266: unknown;
                    field_1427: unknown;
                    field_1459: unknown;
                    clientParameters: unknown;
                    field_3123: unknown;
                    field_3134: unknown;
                    getMainState: unknown;
                    method_2624: unknown;
                    field_3122: unknown;
                    field_1461: unknown;
                    field_3047: unknown;
                    field_3135: unknown;
                    field_3124: unknown;
                    field_2013: unknown;
                    field_1460: unknown;
                    sceneManager: unknown;
                    field_3136: unknown;
                    field_3137: unknown;
                    field_3138: unknown;
                }) => void;
                method_1549: (arg0: number, arg1: number) => void;
                method_567: (arg0: number) => undefined;
                mainDraw: (arg0: unknown) => void;
                method_2750: (arg0: number) => void;
                method_2751: () => void;
                method_2752: (arg0: unknown) => void;
                method_2753: () => void;
                method_2754: (arg0: number) => undefined;
                method_2755: (arg0: { method_1688: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_2756: (arg0: { getInterfaceID: unknown; method_1688: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_2757: (arg0: { method_1688: unknown; method_2783: unknown }, arg1: number) => void;
                method_2758: () => undefined;
                method_2759: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_2664: unknown }
                ) => undefined;
                method_2760: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1720: (arg0: { method_1687: unknown; getStaticID: unknown; method_1720: unknown } | undefined) => class_107;
                method_2761: (
                    arg0: { method_1745: unknown; method_1730: unknown; method_1687: unknown; getStaticID: unknown; method_1720: unknown },
                    arg1: unknown
                ) => number;
                method_2762: (arg0: {
                    method_1742: unknown;
                    method_1687: unknown;
                    getStaticID: unknown;
                    method_1720: unknown;
                }) => string | null;
                method_2763: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2407: unknown;
                        getCurrentHeight: unknown;
                        method_2409: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2416: unknown;
                        method_1687: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_2764: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_1695: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_1697: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_1703: unknown;
                        method_1705: unknown;
                        getAspectRatioheight: unknown;
                        method_1745: unknown;
                        method_1489: unknown;
                        method_1691: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_1693: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_2664: unknown }
                ) => void;
                method_2765: (arg0: number) => void;
                method_2766: (
                    arg0: {
                        method_1745: unknown;
                        method_1489: unknown;
                        method_1687: unknown;
                        getStaticID: unknown;
                        method_1757: unknown;
                        method_1711: unknown;
                        method_1713: unknown;
                        method_1720: unknown;
                        method_1742: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2767: () => undefined;
                method_2676: (
                    arg0: { method_2664: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_2768: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2423: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2422: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2769: () => unknown;
                method_2770: () => number;
                method_2771: () => number;
                method_2482: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2483: () => { texture: unknown; width: unknown; height: unknown; field_463: unknown; field_464: unknown };
                method_2772: (
                    arg0: {
                        method_1745: unknown;
                        method_1489: unknown;
                        method_1747: unknown;
                        method_1757: unknown;
                        method_1687: unknown;
                        getStaticID: unknown;
                        method_1720: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_2773: (
                    arg0: { method_1734: unknown; method_1687: unknown; getStaticID: unknown; method_1720: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2774: () => undefined;
                method_2775: () => void;
            },
            arg1: {
                method_2625: () => { field_1322: unknown };
                method_2697: () => unknown;
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_266: {
                    field_927: { method_768: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_569: () => unknown;
                    method_748: () => unknown;
                    method_1282: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1265: number;
                    field_1266: number;
                    method_749: () => unknown;
                    method_769: () => unknown;
                    method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_770: () => unknown;
                };
                field_1427: unknown;
                field_1459: typeof GameStateManager;
                clientParameters: { field_2010: { value: unknown }; field_2008: { value: unknown } };
                field_3123: typeof RS2ClientConsole;
                field_3134: typeof ClientDebugOverlay;
                getMainState: () => number;
                method_2624: () => boolean;
                field_3122: typeof EntityOverlay;
                field_1461: typeof NPCList;
                field_3047: {
                    mainDraw: () => unknown;
                    method_2699: () => number;
                    isOpen: () => boolean;
                    method_179: () => unknown;
                    method_2700: (arg0: unknown) => unknown;
                    method_2776: (arg0: unknown) => unknown;
                };
                field_3135: { method_2777: (arg0: unknown) => unknown };
                field_3124: { method_2778: (arg0: unknown) => unknown; method_2779: (arg0: unknown) => unknown };
                field_2013: { method_1555: () => unknown };
                field_1460: typeof PlayerList;
                sceneManager: { method_1518: () => unknown };
                field_3136: typeof ChatHistory;
                field_3137: typeof RelationshipManager;
                field_3138: typeof class_161;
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
    field_5610.field_266.method_748();
    field_5610.field_266.method_1282(arg3, arg4, arg5, arg6);
    if (field_5610.field_266.field_1265 <= 0 || field_5610.field_266.field_1266 <= 0) {
        field_5610.field_266.method_749();
        return;
    }
    const var1 = ComponentDrag.method_2503();
    for (let var2 = 0; var2 < arg0.length; var2++) {
        const var3 = arg0[var2];
        if (var3 === undefined || var3 === null) {
            continue;
        }
        if (var3.method_1707() && !(isWideLoginFooter as ((arg0: typeof var3, arg1: unknown) => boolean) & typeof isWideLoginFooter)(var3, (field_5610.field_1459.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_2698: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => number }).getLoginInterface())) {
            continue;
        }
        let var4 = arg1 + var3.getCurrentX();
        let var5 = arg2 + var3.getCurrentY();
        if (var1 === var3) {
            const var6 = var3.method_1740();
            if (var6 === DragRenderBehaviour.field_2057 || var6 === DragRenderBehaviour.field_2059 || (((method_4560 as ((arg0: typeof var1) => ReturnType<typeof method_4560>) & typeof method_4560)(var1) as { method_1682: () => unknown; }).method_1682() && var6 !== DragRenderBehaviour.field_2060)) {
                if (!ComponentDrag.method_2523()) {
                    ComponentDrag.method_2524(true);
                    ComponentDrag.method_2526(arg1, arg2);
                    continue;
                }
            }
            if (ComponentDrag.method_2517() && ComponentDrag.method_2521() && var6 !== DragRenderBehaviour.field_2060) {
                const var7 = method_4550();
                var4 = var7[0];
                var5 = var7[1];
            }
        }
        if ((var3.method_1229 as ((arg0: typeof field_5610, arg1: number, arg2: number) => ReturnType<typeof var3.method_1229>) & typeof var3.method_1229)(field_5610, var4, var5)) {
            (
                var3.method_1761 as ((arg0: typeof InterfaceManager, arg1: typeof field_5610, arg2: number, arg3: number) => void) &
                    typeof var3.method_1761
            )(InterfaceManager, field_5610, var4, var5);
        }
    }
    field_5610.field_266.method_749();
};
// 780 obf: bootstrap.gq._obq
(InterfaceManager.method_2422 as typeof InterfaceManager.method_2422 | typeof method_4544) = method_4544;
// 780 obf: bootstrap.gq.F
let field_5679: Framebuffer;

// 780 obf: bootstrap.gq._obs
InterfaceManager.method_2769 = () => {
    return field_5679;
};
// 780 obf: bootstrap.gq.D
let field_5680: number;

// 780 obf: bootstrap.gq._obu
InterfaceManager.method_2770 = (): number => {
    return field_5680;
};
// 780 obf: bootstrap.gq.bC
let field_5681: number;

// 780 obf: bootstrap.gq._obv
InterfaceManager.method_2771 = (): number => {
    return field_5681;
};

// 780 obf: bootstrap.gq.ab
const method_4570 = (arg0: number, arg1: number, arg2: unknown): void => {
    field_5610.field_266.field_927.method_768();
    field_5610.field_266.method_769();
    field_5680 = arg0;
    field_5681 = arg1;
    if (field_5679 === undefined || field_5679.getWidth() < field_5680 || field_5679.getHeight() < field_5681) {
        if (field_5679 !== undefined) {
            field_5679.method_582();
        }
        field_5679 = field_5610.field_266.method_568(
            Math.max(field_5679 === undefined ? 0 : field_5679.getWidth(), field_5680),
            Math.max(field_5679 === undefined ? 0 : field_5679.getHeight(), field_5681),
            true,
            false,
            false
        );
        field_5679.method_574();
    }
    field_5610.field_266.bindOnscreenFramebuffer(field_5679);
    EffectManager.method_890(arg2 as EffectState);
    field_5610.field_266.method_572(0, 0, field_5680, field_5681);
    field_5610.field_266.method_750(0, 0, field_5680, field_5681);
    field_5610.field_266.gl.clear(field_5610.field_266.gl.DEPTH_BUFFER_BIT | field_5610.field_266.gl.COLOR_BUFFER_BIT);
};
// 780 obf: bootstrap.gq._obw
InterfaceManager.method_2482 = method_4570;
// 780 obf: bootstrap.gq.d
const field_5682 = {
    // 780 obf: bootstrap.gq.texture
    texture: undefined,
    // 780 obf: bootstrap.gq.width
    width: undefined as number | undefined,
    // 780 obf: bootstrap.gq.height
    height: undefined as number | undefined,
    // 780 obf: bootstrap.gq._gcq
    field_463: undefined as number | undefined,
    // 780 obf: bootstrap.gq._gcr
    field_464: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_463: number; field_464: number };

// 780 obf: bootstrap.gq._oby
InterfaceManager.method_2483 = () => {
    field_5610.field_266.bindOnscreenFramebuffer(null);
    field_5610.field_266.method_770();
    (
        EffectManager.method_890 as ((arg0: null) => void) & typeof EffectManager.method_890 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_890)
    )(EffectManager.method_888());
    field_5682.texture = field_5679.method_575();
    field_5682.width = field_5680;
    field_5682.height = field_5681;
    field_5682.field_463 = field_5680 / field_5679.getWidth();
    field_5682.field_464 = field_5681 / field_5679.getHeight();
    return field_5682;
};

// 780 obf: bootstrap.gq._oca
Object.defineProperty(InterfaceManager, 'method_2772', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 780 obf: bootstrap._hht
            method_1745: () => { method_1615: () => unknown };

            // 780 obf: bootstrap._gap
            method_1489: () => number;

            // 780 obf: bootstrap._hhw
            method_1747: () => unknown;

            // 780 obf: bootstrap._hir
            method_1757: () => number;

            // 780 obf: bootstrap._hdh
            method_1687: () => number;

            // 780 obf: bootstrap._hdj
            getStaticID: () => number;

            // 780 obf: bootstrap._hgf
            method_1720: () => class_107 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => {
        if (arg0 === null) {
            return;
        }
        const var1 = arg0.method_1745();
        if (var1 !== undefined && var1.method_1615() !== null) {
            const var2 = new HookRequest(
                var1.method_1615(),
                arg0.method_1489(),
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
            field_5610.field_3124.method_2779(var2);
        }
        if (!(method_4560(arg0) as { method_1676: (arg0: number) => unknown }).method_1676(arg3 - 1)) {
            return;
        }
        const var3 = field_5610.field_2013.method_1555();
        if (var3 === undefined) {
            return;
        }
        if (arg0.method_1747() !== null) {
            (
                method_4547 as ((arg0: typeof var3, arg1_2: number, arg2_2: typeof arg1, arg3: typeof arg2, arg4: unknown) => void) &
                    typeof method_4547
            )(var3, arg3, arg1, arg2, arg0.method_1747());
        } else if (arg3 === 1) {
            (
                method_4546 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1535: number; field_1477: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4546
            )(var3, ClientProt.field_1744, arg1, arg2, arg0.method_1757());
        } else if (arg3 === 2) {
            (
                method_4546 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1535: number; field_1477: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4546
            )(var3, ClientProt.field_1745, arg1, arg2, arg0.method_1757());
        } else if (arg3 === 3) {
            (
                method_4546 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1535: number; field_1477: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4546
            )(var3, ClientProt.field_1746, arg1, arg2, arg0.method_1757());
        } else if (arg3 === 4) {
            (
                method_4546 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1535: number; field_1477: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4546
            )(var3, ClientProt.field_1747, arg1, arg2, arg0.method_1757());
        } else if (arg3 === 5) {
            (
                method_4546 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1535: number; field_1477: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4546
            )(var3, ClientProt.field_1748, arg1, arg2, arg0.method_1757());
        } else if (arg3 === 6) {
            (
                method_4546 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1535: number; field_1477: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4546
            )(var3, ClientProt.field_1749, arg1, arg2, arg0.method_1757());
        } else if (arg3 === 7) {
            (
                method_4546 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1535: number; field_1477: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4546
            )(var3, ClientProt.field_1750, arg1, arg2, arg0.method_1757());
        } else if (arg3 === 8) {
            (
                method_4546 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1535: number; field_1477: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4546
            )(var3, ClientProt.field_1751, arg1, arg2, arg0.method_1757());
        } else if (arg3 === 9) {
            (
                method_4546 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1535: number; field_1477: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4546
            )(var3, ClientProt.field_1752, arg1, arg2, arg0.method_1757());
        } else if (arg3 === 10) {
            (
                method_4546 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1535: number; field_1477: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4546
            )(var3, ClientProt.field_1753, arg1, arg2, arg0.method_1757());
        }
    }
});
// 780 obf: bootstrap.gq.R
method_4545 = InterfaceManager.method_2772;

// 780 obf: bootstrap.gq.aN
method_4546 = (arg0, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
    const var1 = arg0.method_1557(arg1);
    var1.packet.method_337(arg4);
    var1.packet.method_337(arg3);
    var1.packet.method_357(arg2);
    arg0.method_1558(var1);
};

// 780 obf: bootstrap.gq.am
method_4547 = (arg0, arg1: number, arg2: unknown, arg3: unknown, arg4): void => {
    const var1 = arg0.method_1557(ClientProt.field_1830);
    var1.packet.method_286(7 + arg4.length + 1);
    var1.packet.method_339(arg3);
    var1.packet.method_330(arg1);
    var1.packet.method_356(arg2);
    var1.packet.method_297(arg4);
    arg0.method_1558(var1);
};

// 780 obf: bootstrap.gq._ocb
InterfaceManager.method_2773 = (arg0, arg1: number, arg2: number, arg3: { method_2664: () => unknown } | null) => {
    if (ComponentDrag.method_2503() !== null || field_5610.field_3047.isOpen()) {
        return;
    }
    if (arg0 === null) {
        return;
    }
    const var1 = method_4560(arg0);
    if ((var1 as { method_1679: () => number }).method_1679() === 0 && !(var1 as { method_1682: () => unknown }).method_1682() && arg0.method_1734() === null) {
        return;
    }
    ComponentDrag.method_2505(arg0, arg3);
    let var2 = method_4551();
    if (var2 === null) {
        var2 = arg0.method_1734();
    }
    ComponentDrag.method_2506(var2);
    ComponentDrag.method_2511(arg1, arg2);
    ComponentDrag.method_2515(0);
    ComponentDrag.method_2518(false);
};
// 780 obf: bootstrap.gq.O
method_4548 = InterfaceManager.method_2773;

// 780 obf: bootstrap.gq.at
method_4549 = () => {
    let var1: HookRequest;

    const var2 = ComponentDrag.method_2503();
    ComponentDrag.method_2516();
    if (!ComponentDrag.method_2519() || !ComponentDrag.method_2521()) {
        if (ComponentDrag.method_2514() > 1) {
            ComponentDrag.method_2505(null, null);
            ComponentDrag.method_2506(null);
        }
        return;
    }
    const var3 = method_4550();
    let var4: number;
    let var5: number;
    if (ComponentDrag.method_2527()) {
        var4 = var3[0];
        var5 = var3[1];
    } else {
        const var6 = (ComponentDrag.getBounds() as { method_1019: () => unknown }).method_1019();
        var4 = var3[0] - (var6 as number[])[0] + (ComponentDrag.method_1508() as { method_1759: () => number }).method_1759();
        var5 = var3[1] - (var6 as number[])[1] + (ComponentDrag.method_1508() as { method_1760: () => number }).method_1760();
    }
    if (!Mouse.method_398()) {
        if (ComponentDrag.method_2517()) {
            method_4540();
            const var7: HookProperties = (var2 as { method_1745: () => HookProperties }).method_1745();
            let var8 = null;
            if (var7 !== undefined) {
                var8 = var7.method_1584();
            }
            if (var8 !== null) {
                if (ComponentDrag.method_2507() !== null) {
                    var1 = new HookRequest(
                        var8,
                        (var2 as { method_1489: () => number }).method_1489(),
                        var2,
                        ComponentDrag.method_2507(),
                        var4,
                        var5,
                        true
                    );
                } else {
                    var1 = new HookRequest(var8, (var2 as { method_1489: () => number }).method_1489(), var2, undefined, var4, var5, true);
                }
                field_5610.field_3124.method_2779(var1);
            }
            if (ComponentDrag.method_2507() !== null && method_4551() !== null) {
                method_4552();
            }
        } else {
            const var9 = ComponentDrag.method_2510();
            const var10: number[] = ComponentDrag.method_2512();
            field_5610.field_3047.method_2776([(var9[0] as number) + var10[0], (var9[1] as number) + var10[1]]);
        }
        ComponentDrag.method_2505(null, null);
        ComponentDrag.method_2506(null);
    } else {
        if (ComponentDrag.method_2514() > (var2 as { method_1738: () => number }).method_1738()) {
            const var11: number[] = ComponentDrag.method_2512();
            const var12 = var3[0] - var11[0];
            const var13 = var3[1] - var11[1];
            const var14 = (var2 as { method_1736: () => unknown }).method_1736();
            if (var12 > (var14 as number) || var12 < -(var14 as number) || var13 > (var14 as number) || var13 < -(var14 as number)) {
                ComponentDrag.method_2518(true);
            }
        }
        const var15: HookProperties = (var2 as { method_1745: () => HookProperties }).method_1745();
        let var16 = null;
        if (var15 !== undefined) {
            var16 = var15.method_1582();
        }
        if (var16 !== null && ComponentDrag.method_2517()) {
            var1 = new HookRequest(var16, (var2 as { method_1489: () => number }).method_1489(), var2, undefined, var4, var5, true);
            field_5610.field_3124.method_2779(var1);
        }
    }
};

// 780 obf: bootstrap.gq.aw
method_4550 = () => {
    const var1 = ComponentDrag.method_2503();
    const var2 = Mouse.method_399();
    const var3 = ComponentDrag.method_2510();
    const var4 = [var2.x - (var3[0] as number), var2.y - (var3[1] as number)];
    const var5 = ComponentDrag.getBounds();
    const var6 = (var5 as { method_1019: () => unknown }).method_1019();
    const var7 = (var5 as { method_1020: () => unknown }).method_1020();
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

// 780 obf: bootstrap.gq.bk
method_4551 = () => {
    let var1 = ComponentDrag.method_2503();
    const var2 = (method_4560 as ((arg0: typeof var1) => ReturnType<typeof method_4560>) & typeof method_4560)(var1);
    if ((var2 as { method_1682: () => unknown }).method_1682()) {
        return ComponentDrag.method_2528();
    }
    const var3 = (var2 as { method_1679: () => unknown }).method_1679();
    if (var3 === 0) {
        return null;
    }
    for (let var4 = 0; var4 < (var3 as number); var4++) {
        var1 = (
            method_4558 as ((arg0: typeof var1, arg1: null) => ReturnType<typeof method_4558>) & typeof method_4558 as ((
                arg0: typeof var1,
                arg1: unknown
            ) => unknown) &
                (((arg0: typeof var1, arg1: null) => ReturnType<typeof method_4558>) & typeof method_4558)
        )(var1, ComponentDrag.method_2504());
        if (var1 === null || var1 === undefined) {
            return ComponentDrag.method_2528();
        }
    }
    return var1;
};

// 780 obf: bootstrap.gq._ocd
Object.defineProperty(InterfaceManager, 'method_2774', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        if (field_5630 === null) {
            return;
        }
        const var1 = field_5610.field_2013.method_1555();
        const var2 = var1.method_1557(ClientProt.field_1786);
        (var2 as { packet: { method_288: (arg0: unknown) => void } }).packet.method_288(field_5630.getStaticID());
        (var2 as { packet: { method_356: (arg0: unknown) => void } }).packet.method_356(field_5630.method_1687());
        var1.method_1558(var2 as { packet: unknown });
    }
});

// 780 obf: bootstrap.gq._ocf
InterfaceManager.method_2775 = (): void => {
    const var1 = ComponentDrag.method_2503();
    const var2 = ComponentDrag.method_2507();
    if (var1 === null || var2 === null) {
        throw new Error('1272 ');
    }
    const var3 = field_5610.field_2013.method_1555();
    const var4 = var3.method_1557(ClientProt.field_1742);
    (var4 as { packet: { method_288: (arg0: unknown) => void } }).packet.method_288((var1 as { method_1757: () => unknown }).method_1757());
    (var4 as { packet: { method_357: (arg0: unknown) => void } }).packet.method_357((var1 as { method_1687: () => unknown }).method_1687());
    (var4 as { packet: { method_355: (arg0: unknown) => void } }).packet.method_355((var2 as { method_1687: () => unknown }).method_1687());
    (var4 as { packet: { method_337: (arg0: unknown) => void } }).packet.method_337((var2 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { method_338: (arg0: unknown) => void } }).packet.method_338((var1 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { method_338: (arg0: unknown) => void } }).packet.method_338((var2 as { method_1757: () => unknown }).method_1757());
    var3.method_1558(var4 as { packet: unknown });
};
// 780 obf: bootstrap.gq.L
method_4552 = InterfaceManager.method_2775;
