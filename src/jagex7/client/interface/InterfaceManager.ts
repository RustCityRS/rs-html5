import type { EffectState } from '../../graphics/runetek7/effects/EffectState';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { RS2ClientConsole } from '../debug/RS2ClientConsole';
import type { EntityOverlay } from '../draw/EntityOverlay';
import type { GameStateManager } from '../GameStateManager';
import type { MainLogicManager } from '../logic/MainLogicManager';
import type { MiniMenu } from '../minimenu/MiniMenu';
import type { TransmissionManager } from '../network/TransmissionManager';
import type { NPCList } from '../scene/NPCList';
import type { PlayerList } from '../scene/PlayerList';
import type { ClientDebugOverlay } from './components/ClientDebugOverlay';
import type { Packet } from '../../bytepacking/Packet';
import type { CoordGrid } from '../../game/shared/movement/CoordGrid';
import type { MiniMap } from '../../game/runetek5/scene/minimap/MiniMap';
import type { Framebuffer } from '../../hal/render/rendertargets/Framebuffer';
import type { HookProperties } from '../../game/runetek5/config/iftype/componentproperties/HookProperties';
import type { class_113 } from '../../unidentified/class_113';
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
import { GamepadInput } from '../../game/shared/framework/input/GamepadInput';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { EffectManager } from '../../graphics/runetek7/effects/EffectManager';
import { RAWDecoder } from '../../image/RAWDecoder';
import { class_105 } from '../../unidentified/class_105';
import { class_37 } from '../../unidentified/class_37';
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

// 855 obf: bootstrap.ca.W
let method_4842: (arg0: number) => void;
// 855 obf: bootstrap.ca.a0
let method_4843: () => void;
// 855 obf: bootstrap.ca.a3
let method_4844: (arg0: number, arg1: unknown) => unknown;
// 855 obf: bootstrap.ca.ah
let method_4845: (arg0: unknown, arg1: unknown) => unknown;
// 855 obf: bootstrap.ca.P
let method_4846: () => void;
// 855 obf: bootstrap.ca.aT
let method_4847: () => void;
// 855 obf: bootstrap.ca.aQ
let method_4848: (arg0: boolean) => void;
// 855 obf: bootstrap.ca.aR
let method_4849: () => void;
// 855 obf: bootstrap.ca.O
let method_4850: (arg0: number) => undefined;
// 855 obf: bootstrap.ca.L
let method_4851: (
    arg0:
        | {
              // 855 obf: bootstrap._hjz
              getInterfaceID: () => number;

              // 855 obf: bootstrap._hki
              method_2109: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
) => void;
// 855 obf: bootstrap.ca.aU
let method_4852: (arg0: number) => void;
// 855 obf: bootstrap.ca.av
let method_4853: (arg0: boolean) => void;
// 855 obf: bootstrap.ca.U
let method_4854: (
    arg0: {
        // 855 obf: bootstrap._liy
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 855 obf: bootstrap.ca.bB
let method_4855: (
    arg0: {
        method_1145: () => number;
        getCurrentWidth: () => number;
        method_2827: () => number;
        getCurrentHeight: () => number;
        method_2829: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2836: () => unknown;
        method_1293: () => number;
    }[],
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 855 obf: bootstrap.ca.af
let method_4856: (
    arg0: {
        getCurrentWidth: () => unknown;
        getCurrentHeight: () => unknown;
        method_2116: () => number;
        setCurrentWidth: (arg0: unknown) => void;
        getDataWidth: () => unknown;
        method_2118: () => number;
        setCurrentHeight: (arg0: unknown) => void;
        getDataHeight: () => unknown;
        method_2124: () => number;
        method_2126: () => number;
        getAspectRatioheight: () => number;
        method_1257: () => { getOnResize: () => unknown };
        method_1245: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 855 obf: bootstrap.ca.d
let method_4857: (
    arg0: {
        method_2112: () => number;
        setCurrentX: (arg0: number) => void;
        getDataX: () => number;
        getCurrentWidth: () => number;
        method_2114: () => number;
        setCurrentY: (arg0: number) => void;
        getDataY: () => number;
        getCurrentHeight: () => number;
    },
    arg1: number,
    arg2: number
) => void;
// 855 obf: bootstrap.ca.m
let method_4858: () => void;
// 855 obf: bootstrap.ca.bu
let method_4859: (arg0: number, arg1: number) => boolean;
// 855 obf: bootstrap.ca.at
let method_4860: (
    arg0: {
        method_1145: () => number;
        method_2836: () => unknown;
        method_1293: () => number;
        method_1257: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
        method_1245: () => unknown;
        getStaticID: () => number;
        getParentLayerID: () => unknown;
    }[],
    arg1: number
) => void;
// 855 obf: bootstrap.ca.u
let method_4861: () => undefined;
// 855 obf: bootstrap.ca.M
let method_4862: () => void;
// 855 obf: bootstrap.ca.s
let method_4863: (
    arg0: {
        // 855 obf: bootstrap._ljb
        method_3264: () => unknown;
    } | null,
    arg1: {
        method_1145: () => number;
        method_2110: () => unknown;
        method_2159: () => unknown;
        method_2175: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        getCurrentWidth: () => number;
        getCurrentHeight: () => number;
        opKeyEnabled: () => unknown;
        method_2238: () => boolean;
        method_2138: () => number;
        method_2247: () => number;
        method_1259: () => number;
        method_2227: () => unknown;
        method_2225: () => number;
        method_2135: () => unknown;
        method_2129: () => number;
        method_2176: (
            arg0: {
                method_3249: () => unknown;
                method_1246: () => InterfaceList;
                method_3304: () => typeof ComponentPool;
                method_3305: () => number;
                method_3306: () => unknown[];
                method_289: () => number;
                method_1286: () => unknown[];
                method_1287: () => number;
                method_3307: () => void;
                method_278: () => number;
                method_3308: () => unknown[];
                method_3259: (arg0: boolean) => void;
                method_3258: () => boolean;
                method_3256: (arg0: boolean) => void;
                method_1288: () => boolean;
                method_3309: () => number;
                method_3310: () => boolean;
                method_3311: () => unknown;
                method_3312: (arg0: number) => undefined;
                method_1251: () => unknown;
                method_1252: (arg0: { getStaticID: unknown; method_1293: unknown }) => void;
                method_3254: (arg0: { pack: unknown }) => void;
                method_3257: () => unknown;
                method_3255: (arg0: boolean) => void;
                method_3313: () => void;
                method_3245: () => boolean;
                method_2415: () => boolean;
                method_3314: (arg0: boolean) => void;
                method_2381: () => unknown;
                method_3250: (arg0: unknown) => void;
                method_3251: () => { x: unknown; y: unknown; w: unknown; field_134: unknown };
                method_3248: () => boolean;
                method_3315: (arg0: boolean) => void;
                method_3316: (arg0: unknown) => void;
                method_1163: () => boolean;
                method_1164: () => number;
                method_1291: () => number;
                method_1289: () => string | null;
                method_3317: (arg0: string | null) => void;
                method_1290: () => null;
                method_3318: (arg0: unknown) => void;
                method_1300: () => number;
                method_1162: () => unknown;
                method_1161: () => unknown;
                method_1160: () => number;
                method_3319: (arg0: number) => void;
                method_3320: (arg0: number) => void;
                method_3321: (arg0: number) => void;
                method_1304: () => number;
                method_1303: () => number;
                method_3322: (arg0: number) => void;
                method_3323: () => number;
                method_3324: (arg0: { method_3195: unknown; method_3197: unknown }) => void;
                method_3325: () => undefined;
                method_3326: () => undefined;
                method_3327: (arg0: boolean) => void;
                method_3328: () => boolean;
                method_1: (arg0: {
                    method_1315: unknown;
                    method_3300: unknown;
                    field_1634: unknown;
                    js5ResourceProvider: unknown;
                    field_129: unknown;
                    field_2489: unknown;
                    field_1322: unknown;
                    clientParameters: unknown;
                    field_1578: unknown;
                    field_3352: unknown;
                    getMainState: unknown;
                    field_3454: unknown;
                    field_2318: unknown;
                    field_1584: unknown;
                    field_1582: unknown;
                    field_3464: unknown;
                    field_2774: unknown;
                    field_1579: unknown;
                    field_1583: unknown;
                }) => void;
                changeMainState: (arg0: number, arg1: number) => void;
                method_124: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3329: (arg0: number) => void;
                method_3330: () => void;
                method_2776: (arg0: unknown) => void;
                method_3331: () => void;
                method_3332: (arg0: number) => undefined;
                method_3333: (arg0: { method_2109: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3334: (arg0: { getInterfaceID: unknown; method_2109: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3335: (arg0: { method_2109: unknown; method_2904: unknown }, arg1: number) => void;
                method_3336: () => undefined;
                method_1306: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3264: unknown }
                ) => undefined;
                method_3337: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1292: (arg0: { method_1293: unknown; getStaticID: unknown; method_1292: unknown } | undefined) => class_105;
                method_1301: (
                    arg0: { method_1257: unknown; method_2146: unknown; method_1293: unknown; getStaticID: unknown; method_1292: unknown },
                    arg1: unknown
                ) => number;
                method_1302: (arg0: {
                    method_2157: unknown;
                    method_1293: unknown;
                    getStaticID: unknown;
                    method_1292: unknown;
                }) => string | null;
                method_3338: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2827: unknown;
                        getCurrentHeight: unknown;
                        method_2829: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2836: unknown;
                        method_1293: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3339: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2116: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2118: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2124: unknown;
                        method_2126: unknown;
                        getAspectRatioheight: unknown;
                        method_1257: unknown;
                        method_1245: unknown;
                        method_2112: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2114: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3264: unknown }
                ) => void;
                method_3340: (arg0: number) => void;
                method_1250: (
                    arg0: {
                        method_1257: unknown;
                        method_1245: unknown;
                        method_1293: unknown;
                        getStaticID: unknown;
                        method_1259: unknown;
                        method_2131: unknown;
                        method_2133: unknown;
                        method_1292: unknown;
                        method_2157: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_1249: () => undefined;
                method_1855: (arg0: { method_2110: unknown; method_1855: unknown }) => boolean;
                method_3252: (
                    arg0: { method_3264: unknown } | null,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3341: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2843: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2842: (
                    arg0: unknown[],
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3342: () => unknown;
                method_3343: () => number;
                method_3344: () => number;
                method_2897: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2898: () => { texture: unknown; width: unknown; height: unknown; field_145: unknown; field_147: unknown };
                method_1254: (
                    arg0: {
                        method_1257: unknown;
                        method_1245: unknown;
                        method_2161: unknown;
                        method_2162: unknown;
                        method_1259: unknown;
                        method_1293: unknown;
                        getStaticID: unknown;
                        method_1292: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3345: (
                    arg0: { method_2149: unknown; method_1293: unknown; getStaticID: unknown; method_1292: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_1253: () => undefined;
                method_3346: () => void;
            },
            arg1: {
                method_1315: () => { field_1921: unknown };
                method_3300: () => unknown;
                field_1634: { method_1317: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_129: {
                    field_1107: { method_485: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_429: () => unknown;
                    method_183: () => unknown;
                    method_1088: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1104: number;
                    field_1105: number;
                    method_184: () => unknown;
                    method_1083: () => unknown;
                    method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1085: () => unknown;
                };
                field_2489: typeof TransmissionManager;
                field_1322: typeof GameStateManager;
                clientParameters: { field_1633: { value: unknown } };
                field_1578: { method_124: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_3352: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3454: { method_124: (arg0: unknown) => unknown };
                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                field_1584: {
                    method_3303: () => number;
                    method_3047: (arg0: unknown) => unknown;
                    method_1255: (arg0: unknown) => unknown;
                };
                field_1582: {
                    mainDraw: () => unknown;
                    method_1131: () => number;
                    method_1382: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_380: () => unknown;
                    method_1374: (arg0: unknown) => unknown;
                    method_1370: (arg0: unknown) => unknown;
                };
                field_3464: { method_2771: (arg0: unknown) => unknown };
                field_2774: { method_2388: () => unknown };
                field_1579: { method_1256: () => unknown };
                field_1583: { getFirst: () => unknown; getNext: () => unknown };
            },
            arg2: number,
            arg3: number,
            arg4: boolean,
            arg5: {
                // 855 obf: bootstrap.x
                x: number;
                // 855 obf: bootstrap.y
                y: number;
            },
            arg6: boolean,
            arg7: boolean,
            arg8: number,
            arg9: number,
            arg10: number,
            arg11: number,
            arg12: number,
            arg13: number
        ) => void;
        method_2173: () => number;
        method_2174: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2836: () => unknown;
        method_1293: () => number;
        method_2140: () => {
            getOpKey: () => unknown[];
            getOpKeyRepeatCycle: () => unknown;
            getOpKeyDelay: () => Int32Array<ArrayBufferLike>;
            getOpKeyChar: () => unknown[];
            getOpKeyModifiers: () => unknown[];
            getOpKeyRate: () => unknown[];
            setOpKeyRepeatCycle: (arg0: Int32Array) => void;
        };
        getStaticID: () => unknown;
        method_1248: () => unknown;
        method_1257: () => { getOnTargetEnter: () => unknown };
        method_1245: () => unknown;
        method_2131: () => number;
        method_2133: () => number;
        method_1292: () => unknown;
        method_2157: () => string;
        method_2149: () => unknown;
        method_2161: () => unknown;
        method_2162: () => unknown;
    }[],
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap.y
        y: number;
    }
) => void;
// 855 obf: bootstrap.ca.aN
let method_4864: (arg0: {
    method_2140: () => {
        getOpKey: () => unknown[][];
        getOpKeyRepeatCycle: () => unknown;
        getOpKeyDelay: () => unknown;
        getOpKeyChar: () => number[];
        getOpKeyModifiers: () => unknown[][];
        getOpKeyRate: () => number[];
        setOpKeyRepeatCycle: (arg0: Int32Array) => void;
    };
    method_1293: () => number;
    getStaticID: () => number;
    method_1248: () => string;
    method_1257: () => { getOnTargetEnter: () => unknown };
    method_1245: () => number;
    method_1259: () => number;
    method_2131: () => number;
    method_2133: () => number;
    method_1292: () => class_105 | undefined;
    method_2157: () => string;
    method_2161: () => unknown;
    method_2162: () => unknown;
}) => void;
// 855 obf: bootstrap.ca.C
let method_4865: (
    arg0: {
        method_1257: () => {
            getOnScrollWheel: () => unknown;
            method_2058: () => boolean;
            method_2082: () => boolean;
            method_2083: (arg0: boolean) => void;
            getOnClick: () => unknown;
            getOnClickRepeat: () => unknown;
            getOnRelease: () => unknown;
            getOnHold: () => unknown;
            method_2080: () => boolean;
            method_2081: (arg0: boolean) => void;
            getOnMouseOver: () => unknown;
            getOnMouseRepeat: () => unknown;
            getOnMouseLeave: () => unknown;
            getOnTimer: () => unknown;
            method_2084: () => number;
            method_2059: () => boolean;
            getOnVarcTransmit: () => unknown;
            method_2092: () => number;
            getOnVarcTransmitList: () => unknown[];
            method_2093: (arg0: number) => void;
            getOnVarcStrTransmit: () => unknown;
            method_2094: () => number;
            getVarcStrTransmitList: () => unknown[];
            method_2095: (arg0: number) => void;
            getOnVarClanTransmit: () => unknown;
            method_2096: () => number;
            getOnVarClanTransmitList: () => unknown[];
            method_2097: (arg0: number) => void;
            getOnVarTransmit: () => unknown;
            method_2086: () => number;
            getOnVarTransmitList: () => unknown[];
            method_2087: (arg0: number) => void;
            getOnInvTransmit: () => unknown;
            method_2088: () => number;
            getOnInvTransmitList: () => unknown;
            method_2089: (arg0: number) => void;
            getOnStatTransmit: () => unknown;
            method_2090: () => number;
            getOnStatTransmitList: () => unknown;
            method_2091: (arg0: number) => void;
            getOnChatTransmit: () => unknown;
            getOnFriendTransmit: () => unknown;
            getOnClanTransmit: () => unknown;
            getOnClanSettingsTransmit: () => unknown;
            getOnClanChannelTransmit: () => unknown;
            getOnStockTransmit: () => unknown;
            getOnMiscTransmit: () => unknown;
            getOnPlayerGroupTransmit: () => unknown;
            getOnPlayerGroupVarpTransmit: () => unknown;
            getOnCameraUpdateTransmit: () => unknown;
            getOnCamFinished: () => unknown;
            method_2085: (arg0: number) => void;
            getOnKey: () => unknown;
            getOnGamepadButton: () => unknown;
            getOnGamepadButtonHeld: () => unknown;
            getOnGamepadTrigger: () => unknown;
            getOnGamepadAxis: () => unknown;
        };
        method_1245: () => number;
    },
    arg1: number,
    arg2: number,
    arg3: boolean,
    arg4: boolean,
    arg5: boolean,
    arg6: {
        // 855 obf: bootstrap.position
        position: { x: number; y: number };
    }
) => void;
// 855 obf: bootstrap.ca.j
let method_4866: (
    arg0: {
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_2155: () => number;
        method_487: (
            arg0: {
                method_1315: () => { field_1921: unknown };
                method_3300: () => unknown;
                field_1634: { method_1317: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_129: {
                    field_1107: { method_485: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_429: () => unknown;
                    method_183: () => unknown;
                    method_1088: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1104: number;
                    field_1105: number;
                    method_184: () => unknown;
                    method_1083: () => unknown;
                    method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1085: () => unknown;
                };
                field_2489: typeof TransmissionManager;
                field_1322: typeof GameStateManager;
                clientParameters: { field_1633: { value: unknown } };
                field_1578: { method_124: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_3352: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3454: { method_124: (arg0: unknown) => unknown };
                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                field_1584: {
                    method_3303: () => number;
                    method_3047: (arg0: unknown) => unknown;
                    method_1255: (arg0: unknown) => unknown;
                };
                field_1582: {
                    mainDraw: () => unknown;
                    method_1131: () => number;
                    method_1382: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_380: () => unknown;
                    method_1374: (arg0: unknown) => unknown;
                    method_1370: (arg0: unknown) => unknown;
                };
                field_3464: { method_2771: (arg0: unknown) => unknown };
                field_2774: { method_2388: () => unknown };
                field_1579: { method_1256: () => unknown };
                field_1583: { getFirst: () => unknown; getNext: () => unknown };
            },
            arg1: number,
            arg2: number
        ) => unknown;
        drawComponent: (
            arg0: {
                method_3249: () => unknown;
                method_1246: () => InterfaceList;
                method_3304: () => typeof ComponentPool;
                method_3305: () => number;
                method_3306: () => unknown[];
                method_289: () => number;
                method_1286: () => unknown[];
                method_1287: () => number;
                method_3307: () => void;
                method_278: () => number;
                method_3308: () => unknown[];
                method_3259: (arg0: boolean) => void;
                method_3258: () => boolean;
                method_3256: (arg0: boolean) => void;
                method_1288: () => boolean;
                method_3309: () => number;
                method_3310: () => boolean;
                method_3311: () => unknown;
                method_3312: (arg0: number) => undefined;
                method_1251: () => unknown;
                method_1252: (arg0: { getStaticID: unknown; method_1293: unknown }) => void;
                method_3254: (arg0: { pack: unknown }) => void;
                method_3257: () => unknown;
                method_3255: (arg0: boolean) => void;
                method_3313: () => void;
                method_3245: () => boolean;
                method_2415: () => boolean;
                method_3314: (arg0: boolean) => void;
                method_2381: () => unknown;
                method_3250: (arg0: unknown) => void;
                method_3251: () => { x: unknown; y: unknown; w: unknown; field_134: unknown };
                method_3248: () => boolean;
                method_3315: (arg0: boolean) => void;
                method_3316: (arg0: unknown) => void;
                method_1163: () => boolean;
                method_1164: () => number;
                method_1291: () => number;
                method_1289: () => string | null;
                method_3317: (arg0: string | null) => void;
                method_1290: () => null;
                method_3318: (arg0: unknown) => void;
                method_1300: () => number;
                method_1162: () => unknown;
                method_1161: () => unknown;
                method_1160: () => number;
                method_3319: (arg0: number) => void;
                method_3320: (arg0: number) => void;
                method_3321: (arg0: number) => void;
                method_1304: () => number;
                method_1303: () => number;
                method_3322: (arg0: number) => void;
                method_3323: () => number;
                method_3324: (arg0: { method_3195: unknown; method_3197: unknown }) => void;
                method_3325: () => undefined;
                method_3326: () => undefined;
                method_3327: (arg0: boolean) => void;
                method_3328: () => boolean;
                method_1: (arg0: {
                    method_1315: unknown;
                    method_3300: unknown;
                    field_1634: unknown;
                    js5ResourceProvider: unknown;
                    field_129: unknown;
                    field_2489: unknown;
                    field_1322: unknown;
                    clientParameters: unknown;
                    field_1578: unknown;
                    field_3352: unknown;
                    getMainState: unknown;
                    field_3454: unknown;
                    field_2318: unknown;
                    field_1584: unknown;
                    field_1582: unknown;
                    field_3464: unknown;
                    field_2774: unknown;
                    field_1579: unknown;
                    field_1583: unknown;
                }) => void;
                changeMainState: (arg0: number, arg1: number) => void;
                method_124: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3329: (arg0: number) => void;
                method_3330: () => void;
                method_2776: (arg0: unknown) => void;
                method_3331: () => void;
                method_3332: (arg0: number) => undefined;
                method_3333: (arg0: { method_2109: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3334: (arg0: { getInterfaceID: unknown; method_2109: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3335: (arg0: { method_2109: unknown; method_2904: unknown }, arg1: number) => void;
                method_3336: () => undefined;
                method_1306: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3264: unknown }
                ) => undefined;
                method_3337: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1292: (arg0: { method_1293: unknown; getStaticID: unknown; method_1292: unknown } | undefined) => class_105;
                method_1301: (
                    arg0: { method_1257: unknown; method_2146: unknown; method_1293: unknown; getStaticID: unknown; method_1292: unknown },
                    arg1: unknown
                ) => number;
                method_1302: (arg0: {
                    method_2157: unknown;
                    method_1293: unknown;
                    getStaticID: unknown;
                    method_1292: unknown;
                }) => string | null;
                method_3338: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2827: unknown;
                        getCurrentHeight: unknown;
                        method_2829: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2836: unknown;
                        method_1293: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3339: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2116: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2118: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2124: unknown;
                        method_2126: unknown;
                        getAspectRatioheight: unknown;
                        method_1257: unknown;
                        method_1245: unknown;
                        method_2112: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2114: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3264: unknown }
                ) => void;
                method_3340: (arg0: number) => void;
                method_1250: (
                    arg0: {
                        method_1257: unknown;
                        method_1245: unknown;
                        method_1293: unknown;
                        getStaticID: unknown;
                        method_1259: unknown;
                        method_2131: unknown;
                        method_2133: unknown;
                        method_1292: unknown;
                        method_2157: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_1249: () => undefined;
                method_1855: (arg0: { method_2110: unknown; method_1855: unknown }) => boolean;
                method_3252: (
                    arg0: { method_3264: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3341: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2843: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2842: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3342: () => unknown;
                method_3343: () => number;
                method_3344: () => number;
                method_2897: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2898: () => { texture: unknown; width: unknown; height: unknown; field_145: unknown; field_147: unknown };
                method_1254: (
                    arg0: {
                        method_1257: unknown;
                        method_1245: unknown;
                        method_2161: unknown;
                        method_2162: unknown;
                        method_1259: unknown;
                        method_1293: unknown;
                        getStaticID: unknown;
                        method_1292: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3345: (
                    arg0: { method_2149: unknown; method_1293: unknown; getStaticID: unknown; method_1292: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_1253: () => undefined;
                method_3346: () => void;
            },
            arg1: {
                method_1315: () => { field_1921: unknown };
                method_3300: () => unknown;
                field_1634: { method_1317: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_129: {
                    field_1107: { method_485: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_429: () => unknown;
                    method_183: () => unknown;
                    method_1088: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1104: number;
                    field_1105: number;
                    method_184: () => unknown;
                    method_1083: () => unknown;
                    method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1085: () => unknown;
                };
                field_2489: typeof TransmissionManager;
                field_1322: typeof GameStateManager;
                clientParameters: { field_1633: { value: unknown } };
                field_1578: { method_124: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_3352: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3454: { method_124: (arg0: unknown) => unknown };
                field_2318: { getFirst: () => unknown; getNext: () => unknown };
                field_1584: {
                    method_3303: () => number;
                    method_3047: (arg0: unknown) => unknown;
                    method_1255: (arg0: unknown) => unknown;
                };
                field_1582: {
                    mainDraw: () => unknown;
                    method_1131: () => number;
                    method_1382: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_380: () => unknown;
                    method_1374: (arg0: unknown) => unknown;
                    method_1370: (arg0: unknown) => unknown;
                };
                field_3464: { method_2771: (arg0: unknown) => unknown };
                field_2774: { method_2388: () => unknown };
                field_1579: { method_1256: () => unknown };
                field_1583: { getFirst: () => unknown; getNext: () => unknown };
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
// 855 obf: bootstrap.ca.a
let method_4867: (
    arg0: {
        // 855 obf: bootstrap._hoe
        method_1257: () => { getOnOp: () => unknown };

        // 855 obf: bootstrap._gfi
        method_1245: () => number;

        // 855 obf: bootstrap._hoh
        method_2161: () => unknown;

        // 855 obf: bootstrap._hoi
        method_2162: () => unknown;

        // 855 obf: bootstrap._hoy
        method_1259: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => number;

        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hmr
        method_1292: () => class_105 | undefined;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: number,
    arg4: string
) => undefined;
// 855 obf: bootstrap.ca.aP
let method_4868: (
    arg0: {
        method_1157: (arg0: unknown) => {
            packet: { method_178: (arg0: unknown) => void; method_684: (arg0: unknown) => void; method_188: (arg0: unknown) => void };
        };
        method_1156: (arg0: {
            packet: { method_178: (arg0: number) => void; method_684: (arg0: number) => void; method_188: (arg0: number) => void };
        }) => void;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
) => void;
// 855 obf: bootstrap.ca.aM
let method_4869: (
    arg0: {
        method_1157: (arg0: unknown) => {
            packet: {
                method_179: (arg0: number) => void;
                method_685: (arg0: unknown) => void;
                method_701: (arg0: unknown) => void;
                method_676: (arg0: number) => void;
                method_675: (arg0: unknown) => void;
                method_643: (arg0: { length: unknown }) => void;
            };
        };
        method_1156: (arg0: {
            packet: {
                method_179: (arg0: number) => void;
                method_685: (arg0: number) => void;
                method_701: (arg0: number) => void;
                method_676: (arg0: number) => void;
                method_675: (arg0: number) => void;
                method_643: (arg0: { length: unknown }) => void;
            };
        }) => void;
    },
    arg1: number,
    arg2: unknown,
    arg3: unknown,
    arg4: {
        // 855 obf: bootstrap.length
        length: number;
    },
    arg5: unknown
) => void;
// 855 obf: bootstrap.ca.aX
let method_4870: () => void;
// 855 obf: bootstrap.ca.bA
let method_4871: (
    arg0: {
        // 855 obf: bootstrap._hnl
        method_2149: () => unknown;

        // 855 obf: bootstrap._hkc
        method_1293: () => number;

        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hmr
        method_1292: () => class_105 | undefined;
    },
    arg1: number,
    arg2: number,
    arg3: { method_3264: () => unknown } | null
) => undefined;
// 855 obf: bootstrap.ca.aA
let method_4872: () => void;
// 855 obf: bootstrap.ca.aE
let method_4873: () => number[];
// 855 obf: bootstrap.ca.bf
let method_4874: () => unknown;
// 855 obf: bootstrap.ca.bo
let method_4875: () => void;

// Candidate method: _ovt = resetInterfaceAnimations
// Candidate method: _oxf = resumePauseButton

// 855 obf: bootstrap.ca.ay
let field_6050: {
    // 855 obf: bootstrap._ckn
    method_1315: () => { field_1921: { getValue: () => unknown } };

    // 855 obf: bootstrap._ckq
    method_3300: () => unknown;
    // 855 obf: bootstrap._il
    field_1634: typeof ConfigProvider;
    // 855 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 855 obf: bootstrap._bi
    field_129: {
        field_1107: { method_485: () => void };
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_185: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_429: () => void;
        method_183: () => void;
        method_1088: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        field_1104: number;
        field_1105: number;
        method_184: () => void;
        method_1083: () => void;
        method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_1085: () => void;
    };
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_1633: { value: { id: number } } };
    // 855 obf: bootstrap._cny
    field_1578: typeof RS2ClientConsole;
    // 855 obf: bootstrap._coa
    field_3352: typeof ClientDebugOverlay;

    // 855 obf: bootstrap._cjx
    getMainState: () => number;
    // 855 obf: bootstrap._ckx
    field_3454: typeof EntityOverlay;
    // 855 obf: bootstrap._ol
    field_2318: typeof NPCList;
    // 855 obf: bootstrap._om
    field_1584: {
        method_3303: () => number;
        method_3047: (arg0: unknown) => void;
        method_1255: (
            arg0: { method_1233: () => unknown; method_1234: () => { getStaticID: unknown; method_2109: unknown } } | HookRequest
        ) => void;
    };
    // 855 obf: bootstrap._cmy
    field_1582: typeof MiniMenu;
    // 855 obf: bootstrap._clj
    field_3464: { method_2771: (arg0: unknown) => void };
    // 855 obf: bootstrap._cnr
    field_2774: typeof MainLogicManager;
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1256: () =>
            | { method_1157: (arg0: unknown) => unknown; method_1156: (arg0: unknown) => void }
            | { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void };
    };
    // 855 obf: bootstrap._cmw
    field_1583: typeof PlayerList;
};
// 855 obf: bootstrap.ca.aG
let field_6051: {
    // 855 obf: bootstrap._bro
    method_485: () => void;
};
// 855 obf: bootstrap.ca.i
let field_6052: typeof TransmissionManager;
// 855 obf: bootstrap.ca.y
let field_6053: unknown;

// 855 obf: bootstrap.ca.a5
let field_6054: InterfaceList;

// 855 obf: bootstrap.ca.an
const field_6055 = ComponentPool;

// 855 obf: bootstrap.ca.a6
let field_6056 = 0;

// 855 obf: bootstrap.ca.aq
const field_6057 = new Array<unknown>(10);

// 855 obf: bootstrap.ca.aS
let field_6058 = 0;

// 855 obf: bootstrap.ca.aw
const field_6059 = new Array<{ keyChar: number; keyCode: unknown }>(10);

// 855 obf: bootstrap.ca.ab
let field_6060 = 0;

// 855 obf: bootstrap.ca.bb
let field_6061 = 0;

// 855 obf: bootstrap.ca.a1
const field_6062 = new Array<unknown>(GamepadInput.field_480);

// 855 obf: bootstrap.ca.aJ
const field_6063 = new Array<{ value: unknown; field_496: unknown }>(GamepadInput.field_480);
// 855 obf: bootstrap.ca.aV
const field_6064 = 1;
// 855 obf: bootstrap.ca.aZ
const field_6065 = 2;
// 855 obf: bootstrap.ca.ak
const field_6066 = 4;
// 855 obf: bootstrap.ca.c
const field_6067 = 8;
// 855 obf: bootstrap.ca.az
let field_6068 = false;
// 855 obf: bootstrap.ca.t
let field_6069 = false;

// 855 obf: bootstrap.ca.h
let field_6070 = -1;
let field_6071 = -1;
// 855 obf: bootstrap.ca.K
let field_6072 = -1;

// 855 obf: bootstrap.ca.Y
let field_6073: {
    // 855 obf: bootstrap._liy
    getTopLevelComponents: () => unknown;

    // 855 obf: bootstrap._hjz
    getInterfaceID: () => unknown;
} | null = null;

// 855 obf: bootstrap.ca.ar
const field_6074: Record<number, undefined> = {};

// 855 obf: bootstrap.ca.R
const field_6075: Record<number, class_105[] | undefined> = {};
// 855 obf: bootstrap.ca.aK
let field_6076: {
    // 855 obf: bootstrap._hke
    getStaticID: () => number;

    // 855 obf: bootstrap._hkc
    method_1293: () => number;
} | null = null;

// 855 obf: bootstrap.ca.aC
let field_6077: CoordGrid;

// 855 obf: bootstrap.ca.aF
let field_6078 = false;

// 855 obf: bootstrap.ca.v
let field_6079 = false;

// 855 obf: bootstrap.ca.al
let field_6080 = true;

// 855 obf: bootstrap.ca.a9
let field_6081: unknown;

// 855 obf: bootstrap.ca.aI
const field_6082 = {
    // 855 obf: bootstrap.ca.x
    x: 0,
    // 855 obf: bootstrap.ca.y
    y: 0,
    // 855 obf: bootstrap.ca.w
    w: 0,
    // 855 obf: bootstrap.ca._bwm
    field_134: 0
};

// 855 obf: bootstrap.ca.au
let field_6083 = true;

// 855 obf: bootstrap.ca.aD
const field_6084 = new ArrayQueue(false);

// 855 obf: bootstrap.ca.ap
const field_6085 = new ArrayQueue(false);
// 855 obf: bootstrap.ca.ax
const field_6086 = new ArrayQueue(false);
// 855 obf: bootstrap.ca.V
let field_6087 = false;

// 855 obf: bootstrap.ca.a2
let field_6088 = 0;

// 855 obf: bootstrap.ca.ai
let field_6089 = -1;

// 855 obf: bootstrap.ca.r
let field_6090: string | null = null;

// 855 obf: bootstrap.ca.J
let field_6091: {} | null = null;

// 855 obf: bootstrap.ca.Q
let field_6092 = -1;

// 855 obf: bootstrap.ca.am
let field_6093: unknown;

// 855 obf: bootstrap.ca.bm
let field_6094: unknown;

// 855 obf: bootstrap.ca.ad
let field_6095: number;

// 855 obf: bootstrap.ca.aO
let field_6096 = -1;
let field_6097 = -1;

// 855 obf: bootstrap.ca.aY
let field_6098 = -1;

// 855 obf: bootstrap.ca.a7
let field_6099 = -1;

// 855 obf: bootstrap.ca.X
let field_6100 = -1;

// 855 obf: bootstrap.ca.aj
let field_6101 = -1;

// 855 mapped synthetic binding
const cursorRenderer = new GameCursor();

// 855 obf: bootstrap.ca.ao
const method_4876 = (arg0: number): void => {
    const enabled = field_6050.method_1315().field_1921.getValue() === CustomCursorsOption.field_1687;
    (
        cursorRenderer.update as ((arg0: HTMLCanvasElement, arg1: number, arg2: (id: unknown) => unknown, arg3: unknown) => void) &
            typeof cursorRenderer.update
    )(
        field_6050.method_3300() as HTMLCanvasElement,
        enabled ? arg0 : -1,
        (id: unknown) => field_6050.field_1634.method_1317(Js5ConfigGroup_.field_353.field_330, id),
        (spriteId: number) => {
            const file = field_6050.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, spriteId, 0, Js5FetchPriority.COPY, Priority.HIGH);
            return file == null ? file : RAWDecoder.loadSprite(file);
        }
    );
    field_6101 = arg0;
};
// 855 obf: bootstrap.ca.aH
let field_6102: MiniMap | undefined = undefined;

// 855 obf: bootstrap.ca.D
let field_6103 = false;

// 855 obf: bootstrap.ca.W
method_4842 = (arg0: number): void => {
    field_6072 = arg0;
    field_6073 = null;
};

// 855 obf: bootstrap.ca.a0
method_4843 = (): void => {
    if (field_6072 !== -1) {
        field_6054.method_3053(field_6072, field_6055);
        field_6072 = -1;
        field_6073 = null;
    }
    for (const var1 in field_6074) {
        const var2 = field_6074[var1];
        if (var2 !== undefined) {
            method_4851(var2, true, false);
        }
    }
    field_6076 = null;
};

// 855 obf: bootstrap.ca.S
const method_4878 = (arg0: unknown): void => {
    field_6050.field_3464.method_2771(arg0);
};

// 855 obf: bootstrap.ca.aW
let field_6105: typeof field_6054.method_3266 | undefined = undefined;
// 855 obf: bootstrap.ca.a4
let field_6106: typeof field_6054.method_3267 | undefined = undefined;

// 855 obf: bootstrap.ca.a3
method_4844 = (arg0: number, arg1: unknown) => {
    let var1 = undefined;
    const selector = arg0;
    if (selector === ComponentType.field_1617) {
        var1 = ClientLayer;
    } else if (selector === ComponentType.field_1618) {
        var1 = ClientRectangle;
    } else if (selector === ComponentType.field_1619) {
        var1 = ClientText;
    } else if (selector === ComponentType.field_1620) {
        var1 = ClientSprite;
    } else if (selector === ComponentType.field_1621) {
        var1 = ClientModel;
    } else if (selector === ComponentType.field_711) {
        var1 = ClientLine;
    }
    const selector2 = arg1;
    if (selector2 === ComponentClientCode.field_2410) {
        if (arg0 !== ComponentType.field_1617) {
            throw new Error('1458 ' + arg0);
        }
        var1 = ClientComponentMinimap;
    } else if (selector2 === ComponentClientCode.field_2411) {
        if (arg0 !== ComponentType.field_1620) {
            throw new Error('1459 ' + arg0);
        }
        var1 = ClientComponentCompass;
    } else if (selector2 === ComponentClientCode.field_2413) {
        if (arg0 !== ComponentType.field_1617) {
            throw new Error('1460 ' + arg0);
        }
        var1 = ClientComponentWorldMapOverview;
    } else if (selector2 === ComponentClientCode.field_2418) {
        if (arg0 !== ComponentType.field_1617) {
            throw new Error('1461 ' + arg0);
        }
        var1 = ClientComponentColourChooserHue;
    } else if (selector2 === ComponentClientCode.field_2419) {
        if (arg0 !== ComponentType.field_1617) {
            throw new Error('1462 ' + arg0);
        }
        var1 = ClientComponentColourChooserSaturationValue;
    }
    return var1 ?? field_6105!(arg0, arg1);
};

// 855 obf: bootstrap.ca.ah
method_4845 = (arg0: unknown, arg1: unknown) => {
    let var1 = undefined;
    const selector3 = arg1;
    if (selector3 === ComponentClientCode.field_2414 || selector3 === ComponentClientCode.field_2409) {
        var1 = ClientComponentScene;
    } else if (selector3 === ComponentClientCode.field_2415) {
        var1 = class_37;
    } else if (selector3 === ComponentClientCode.field_2416) {
        var1 = ClientComponentMouseOverText;
    }
    return var1 ?? (field_6106 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => unknown) & typeof field_6106)(arg0, arg1);
};

// 855 obf: bootstrap.ca.P
method_4846 = (): void => {
    if (field_6105 === undefined) {
        field_6105 = field_6054.method_3266;
        field_6054.method_3266 = method_4844 as (arg0: number, arg1: unknown) => undefined;
    }
    if (field_6106 === undefined) {
        field_6106 = field_6054.method_3267;
        field_6054.method_3267 = method_4845 as (arg0: unknown, arg1: unknown) => undefined;
    }
};

// 855 obf: bootstrap.ca.aT
method_4847 = (): void => {
    field_6056 = Mouse.method_226() / -120;
    field_6058 = 0;
    while (Keyboard.method_286() !== null) {
        field_6057[field_6058++] = Keyboard.method_286();
        Keyboard.method_287();
    }
    field_6060 = 0;
    while (Keyboard.peekKeyPress() !== null) {
        field_6059[field_6060++] = Keyboard.peekKeyPress()!;
        Keyboard.method_288();
    }
    field_6061 = 0;
    while (GamepadInput.method_280() !== undefined) {
        if (!field_6050.field_2774.method_2388()) {
            field_6063[field_6061++] = GamepadInput.method_280()!;
        }
        GamepadInput.method_281();
    }
};

// 855 obf: bootstrap.ca.aQ
method_4848 = (arg0: boolean) => {
    if (field_6072 === -1 || field_6055.method_3238() !== 0) {
        if (field_6055.method_3238() !== 0) {
            field_6055.service();
        }
        return;
    }
    field_6073 = field_6054.method_1305(field_6072, false, method_4878) as {
        // 855 obf: bootstrap._liy
        getTopLevelComponents: () => unknown;

        // 855 obf: bootstrap._hjz
        getInterfaceID: () => unknown;
    } | null;
    if (field_6073 !== null) {
        method_4853(arg0);
        field_6050.field_1584.method_3047(field_6072);
    }
};

// 855 obf: bootstrap.ca.aR
method_4849 = () => {
    for (const var1 in field_6074) {
        const var2 = field_6074[var1];
        if (var2 !== undefined && !(var2 as { method_2680: () => unknown }).method_2680()) {
            const var3 = (
                field_6054.method_1305 as ((arg0: unknown, arg1: boolean) => { method_93: (arg0: unknown) => void } | null) &
                    typeof field_6054.method_1305
            )((var2 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
            if (var3 === null) {
                return;
            } else {
                const var4 = (
                    field_6054.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6054.getStaticComponent>) &
                        typeof field_6054.getStaticComponent
                )((var2 as { method_2109: () => unknown }).method_2109());
                if (var4 === null) {
                    return;
                }
                (var2 as { method_2903: (arg0: boolean) => void }).method_2903(true);
                const var5 = (var2 as { method_2906: () => unknown }).method_2906();
                method_4850((var2 as { getInterfaceID: () => number }).getInterfaceID());
                field_6076 = null;
                (method_4854 as ((arg0: typeof var3, arg1: unknown, arg2: unknown, arg3: typeof var5) => void) & typeof method_4854)(
                    var3,
                    (var4 as typeof var4 & { getCurrentWidth: () => number }).getCurrentWidth(),
                    (var4 as typeof var4 & { getCurrentHeight: () => number }).getCurrentHeight(),
                    var5
                );
                if (!var5) {
                    field_6050.field_1584.method_3047((var2 as { getInterfaceID: () => unknown }).getInterfaceID());
                }
                if (!var5 && field_6073 !== null) {
                    method_4859(field_6072, 1);
                }
            }
        }
    }
};

// 855 obf: bootstrap.ca.by
// 855 obf: bootstrap.ca
export class InterfaceManager {
    private constructor() {}

    // 855 obf: bootstrap.ca._osd
    static method_3249(): unknown {
        return field_6053;
    }

    // 855 obf: bootstrap.ca._osf
    static method_1246(): InterfaceList {
        return field_6054;
    }

    // 855 obf: bootstrap.ca._osh
    static method_3304(): typeof ComponentPool {
        return field_6055;
    }

    // 855 obf: bootstrap.ca._osj
    static method_3305(): number {
        return field_6056;
    }

    // 855 obf: bootstrap.ca._osl
    static method_3306(): unknown[] {
        return field_6057;
    }

    // 855 obf: bootstrap.ca._esn
    static method_289(): number {
        return field_6058;
    }

    // 855 obf: bootstrap.ca._osn
    static method_1286(): { keyChar: number; keyCode: unknown }[] {
        return field_6059;
    }

    // 855 obf: bootstrap.ca._oso
    static method_1287(): number {
        return field_6060;
    }

    // 855 obf: bootstrap.ca._osp
    static method_3307(): void {
        field_6058 = 0;
        field_6060 = 0;
    }

    // 855 obf: bootstrap.ca._osr
    static method_278(): number {
        return field_6061;
    }

    // 855 obf: bootstrap.ca._ost
    static method_3308(): unknown[] {
        return field_6062;
    }

    // 855 obf: bootstrap.ca._osv
    static method_3259(arg0: boolean): void {
        field_6069 = arg0;
    }

    // 855 obf: bootstrap.ca._osw
    static method_3258(): boolean {
        return field_6069;
    }

    // 855 obf: bootstrap.ca._osy
    static method_3256(arg0: boolean): void {
        field_6068 = arg0;
    }

    // 855 obf: bootstrap.ca._ota
    static method_1288(): boolean {
        return field_6068;
    }

    // 855 obf: bootstrap.ca._otc
    static method_3309(): number {
        return field_6072;
    }

    // 855 obf: bootstrap.ca._otd
    static method_3310(): boolean {
        return field_6073 !== null;
    }

    // 855 obf: bootstrap.ca._otf
    static method_3311(): unknown {
        return field_6074;
    }

    // 855 obf: bootstrap.ca._otg
    static method_3312(arg0: number): undefined {
        return field_6074[arg0];
    }

    // 855 obf: bootstrap.ca._oti
    static method_1251(): { getStaticID: () => number; method_1293: () => number } | null {
        return field_6076;
    }

    // 855 obf: bootstrap.ca._otk
    static method_1252(arg0: {
        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => number;
    }): void {
        field_6076 = arg0;
    }

    // 855 obf: bootstrap.ca._otl
    static method_3254(arg0: CoordGrid): void {
        field_6077 = arg0;
    }

    // 855 obf: bootstrap.ca._otn
    static method_3257(): { pack: () => unknown } {
        return field_6077;
    }

    // 855 obf: bootstrap.ca._otp
    static method_3255(arg0: boolean): void {
        field_6078 = arg0;
    }

    // 855 obf: bootstrap.ca._otq
    static method_3313(): void {
        field_6079 = true;
    }

    // 855 obf: bootstrap.ca._ots
    static method_3245(): boolean {
        const var1 = field_6079;
        field_6079 = false;
        return var1;
    }

    // 855 obf: bootstrap.ca._ott
    static method_2415(): boolean {
        return field_6080;
    }

    // 855 obf: bootstrap.ca._otu
    static method_3314(arg0: boolean): void {
        field_6080 = arg0;
    }

    // 855 obf: bootstrap.ca._otw
    static method_2381(): unknown {
        return field_6081;
    }

    // 855 obf: bootstrap.ca._oty
    static method_3250(arg0: unknown): void {
        field_6081 = arg0;
    }

    // 855 obf: bootstrap.ca._oua
    static method_3251(): { x: number; y: number; w: number; field_134: number } {
        return field_6082;
    }

    // 855 obf: bootstrap.ca._oub
    static method_3248(): boolean {
        return field_6083;
    }

    // 855 obf: bootstrap.ca._oud
    static method_3315(arg0: boolean): void {
        field_6083 = arg0;
    }

    // 855 obf: bootstrap.ca._oue
    static method_3316(arg0: unknown): void {
        field_6084.method_1502(arg0);
    }

    // 855 obf: bootstrap.ca._ouf
    static method_1163(): boolean {
        return field_6087;
    }

    // 855 obf: bootstrap.ca._oug
    static method_1164(): number {
        return field_6088;
    }

    // 855 obf: bootstrap.ca._ouh
    static method_1291(): number {
        return field_6089;
    }

    // 855 obf: bootstrap.ca._oui
    static method_1289(): string | null {
        return field_6090;
    }

    // 855 obf: bootstrap.ca._ouk
    static method_3317(arg0: string | null): void {
        field_6090 = arg0;
    }

    // 855 obf: bootstrap.ca._oul
    static method_1290(): {} | null {
        return field_6091;
    }

    // 855 obf: bootstrap.ca._oun
    static method_3318(arg0: unknown): void {
        field_6091 = arg0!;
    }

    // 855 obf: bootstrap.ca._oup
    static method_1300(): number {
        return field_6092;
    }

    // 855 obf: bootstrap.ca._ouq
    static method_1162(): unknown {
        return field_6093;
    }

    // 855 obf: bootstrap.ca._ous
    static method_1161(): unknown {
        return field_6094;
    }

    // 855 obf: bootstrap.ca._ouu
    static method_1160(): number {
        return field_6095;
    }

    // 855 obf: bootstrap.ca._ouw
    static method_3319(arg0: number): void {
        field_6096 = arg0;
    }

    // 855 obf: bootstrap.ca._ouy
    static method_3320(arg0: number): void {
        field_6097 = arg0;
    }

    // 855 obf: bootstrap.ca._ouz
    static method_3321(arg0: number): void {
        field_6098 = arg0;
    }

    // 855 obf: bootstrap.ca._ova
    static method_1304(): number {
        return field_6099;
    }

    // 855 obf: bootstrap.ca._ovb
    static method_1303(): number {
        return field_6100;
    }

    // 855 obf: bootstrap.ca._ovc
    static method_3322(arg0: number): void {
        field_6100 = arg0;
    }

    // 855 obf: bootstrap.ca._ovd
    static method_3323(): number {
        return field_6101;
    }

    // 855 obf: bootstrap.ca._ove
    static method_3324(arg0: MiniMap): void {
        field_6102 = arg0;
    }

    // 855 obf: bootstrap.ca._ovf
    static method_3325(): unknown {
        return field_6102?.method_3195();
    }

    // 855 obf: bootstrap.ca._ovh
    static method_3326(): unknown {
        return field_6102?.method_3197();
    }

    // 855 obf: bootstrap.ca._ovj
    static method_3327(arg0: boolean): void {
        field_6103 = arg0;
    }

    // 855 obf: bootstrap.ca._ovl
    static method_3328(): boolean {
        return field_6103;
    }

    // 855 obf: bootstrap.ca._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._ckn
        method_1315: () => { field_1921: { getValue: () => unknown } };

        // 855 obf: bootstrap._ckq
        method_3300: () => unknown;
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._bi
        field_129: {
            field_1107: { method_485: () => void };
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_185: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_429: () => void;
            method_183: () => void;
            method_1088: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            field_1104: number;
            field_1105: number;
            method_184: () => void;
            method_1083: () => void;
            method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (
                arg0: {
                    getWidth: () => number;
                    getHeight: () => number;
                    method_91: () => void;
                    method_90: () => void;
                    method_428: () => unknown;
                } | null
            ) => void;
            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_1085: () => void;
        };
        // 855 obf: bootstrap._cmt
        field_2489: typeof TransmissionManager;
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_1633: { value: { id: number } } };
        // 855 obf: bootstrap._cny
        field_1578: typeof RS2ClientConsole;
        // 855 obf: bootstrap._coa
        field_3352: typeof ClientDebugOverlay;

        // 855 obf: bootstrap._cjx
        getMainState: () => number;
        // 855 obf: bootstrap._ckx
        field_3454: typeof EntityOverlay;
        // 855 obf: bootstrap._ol
        field_2318: typeof NPCList;
        // 855 obf: bootstrap._om
        field_1584: {
            method_3303: () => number;
            method_3047: (arg0: unknown) => void;
            method_1255: (
                arg0: { method_1233: () => unknown; method_1234: () => { getStaticID: unknown; method_2109: unknown } } | HookRequest
            ) => void;
        };
        // 855 obf: bootstrap._cmy
        field_1582: typeof MiniMenu;
        // 855 obf: bootstrap._clj
        field_3464: { method_2771: (arg0: unknown) => void };
        // 855 obf: bootstrap._cnr
        field_2774: typeof MainLogicManager;
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1256: () =>
                | { method_1157: (arg0: unknown) => unknown; method_1156: (arg0: unknown) => void }
                | { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void };
        };
        // 855 obf: bootstrap._cmw
        field_1583: typeof PlayerList;
    }): void {
        cursorRenderer.destroy();
        field_6101 = -1;
        field_6050 = arg0;
        field_6051 = field_6050.field_129.field_1107;
        field_6052 = field_6050.field_2489;
        field_6054 = new InterfaceList({
            js5ResourceProvider: field_6050.js5ResourceProvider,
            field_1634: field_6050.field_1634
        });
        method_4846();
        field_6055.method_1(method_4844, method_4845);
    }

    // 855 obf: bootstrap.ca._cag
    static changeMainState(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            method_4843();
            const var1 = (
                field_6050.field_1322.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_3301: () => number } | { getLoginInterface: () => unknown }
                ) & { getLoginInterface: () => unknown }
            ).getLoginInterface();
            (method_4842 as ((arg0: typeof var1) => void) & typeof method_4842)(var1);
        } else if (arg1 === ClientState.field_785) {
            method_4843();
            const var2 = (
                field_6050.field_1322.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_3301: () => number } | { getLoginInterface: () => unknown }
                ) & { method_3301: () => unknown }
            ).method_3301();
            (method_4842 as ((arg0: typeof var2) => void) & typeof method_4842)(var2);
        } else if (arg1 === ClientState.field_787) {
            if (arg0 !== ClientState.field_788) {
                method_4843();
            }
        } else if (arg1 === ClientState.field_449) {
            MessageBox.method_1627(MessageBox.field_1888, LocalisedText.field_449[field_6050.clientParameters.field_1633.value.id]);
        } else if (arg1 === ClientState.field_788) {
            MessageBox.method_1627(
                MessageBox.field_1888,
                LocalisedText.field_1235[field_6050.clientParameters.field_1633.value.id] +
                    StringTools.field_1709 +
                    LocalisedText.field_1236[field_6050.clientParameters.field_1633.value.id]
            );
        } else if (arg1 === ClientState.field_790) {
            MessageBox.method_1627(MessageBox.field_1888, LocalisedText.field_1273[field_6050.clientParameters.field_1633.value.id]);
        }

        if (arg0 === ClientState.field_449 || arg0 === ClientState.field_788 || arg0 === ClientState.field_790) {
            MessageBox.method_1628(MessageBox.field_1888);
        }
        field_6102 = undefined;
        method_4861();
    }

    // 855 obf: bootstrap.ca._rw
    static method_124(): void {
        if (field_6073 === null) {
            method_4848(true);
        }
        if (field_6073 === null) {
            return;
        }
        if (field_6050.field_129.getCanvasWidth() !== field_6070 || field_6050.field_129.getCanvasHeight() !== field_6071) {
            method_4853(true);
        }
        if (!field_6087) {
            field_6099 = -1;
        }
        method_4847();
        field_6050.field_1578.method_124();
        field_6050.field_3352.method_124();
        if (field_6050.getMainState() === ClientState.field_449) {
            return;
        }
        method_4849();
        method_4862();
        if (field_6078 && field_6077 !== undefined) {
            method_4870();
        }
        method_4858();
        if (ComponentDrag.method_1247() !== null) {
            method_4872();
        }
        {
            field_6050.field_3454.method_124(field_6050.field_2318);
        }
        if (field_6050.field_1584.method_3303() === 0) {
            field_6055.service();
        }
    }

    // 855 obf: bootstrap.ca._iu
    static mainDraw(arg0: unknown): void {
        field_6053 = arg0;
        (
            EffectManager.method_754 as ((arg0: null) => void) & typeof EffectManager.method_754 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_754)
        )(EffectManager.method_752());
        const var1 = field_6050.field_129.getCanvasWidth();
        const var2 = field_6050.field_129.getCanvasHeight();
        if (field_6073 !== null) {
            field_6050.field_129.method_185(0, 0, var1, var2);
            field_6050.field_129.method_429();
            (
                method_4866 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_4866
            )(field_6073.getTopLevelComponents(), 0, 0, 0, 0, var1, var2);
        }
        if (ComponentDrag.method_1279()) {
            field_6050.field_129.method_185(0, 0, var1, var2);
            const var3 = ComponentDrag.method_1281();
            (
                method_4866 as ((
                    arg0: null[],
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_4866 as ((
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
                        typeof method_4866)
            )([ComponentDrag.method_1247()], var3[0], var3[1], 0, 0, var1, var2);
            ComponentDrag.method_1280(false);
        }
        field_6050.field_3352.mainDraw();
        field_6050.field_1582.mainDraw();
        field_6050.field_129.field_1107.method_485();
        let var4 = field_6050.field_1582.method_1131();
        if (var4 === -1) {
            var4 = field_6099;
        }
        if (var4 === -1) {
            var4 = field_6098;
        }
        method_4876(var4);
        field_6050.field_1578.mainDraw();
    }

    // 855 obf: bootstrap.ca._ovn
    static method_3329: (arg0: number) => void = method_4842;

    // 855 obf: bootstrap.ca._ovp
    // 855 obf: bootstrap.ca.T
    static method_3330(): void {
        method_4850(field_6072);
        field_6073 = null;
    }

    // 855 obf: bootstrap.ca._ovq
    static method_2776: (arg0: unknown) => void = method_4878;

    // 855 obf: bootstrap.ca._ovs
    static method_3331: () => void = method_4846;

    // 855 obf: bootstrap.ca._ovt
    static method_3332(arg0: number): undefined {
        const var1 = field_6054.method_1305(arg0, false);
        if (var1 === null) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_2777: () => unknown }).method_2777();
        for (let var3 = 0; var3 < (var2 as { length: number }).length; var3++) {
            const var4 = (var2 as unknown[])[var3];
            if ((var4 as { method_1145: () => number }).method_1145() === ComponentType.field_1621) {
                (var4 as { method_2895: (arg0: unknown) => void }).method_2895(field_6050.field_1322.method_2287());
            }
        }
    }

    // 855 obf: bootstrap.ca._ovv
    // 855 obf: bootstrap.ca.N
    static method_3333(
        arg0: {
            // 855 obf: bootstrap._hki
            method_2109: () => number;

            // 855 obf: bootstrap._hjz
            getInterfaceID: () => number;
        },
        arg1: boolean
    ): void {
        const var1 = field_6074[arg0.method_2109()];
        if (var1 !== undefined) {
            if (arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID() || (var1 as { method_2680: () => boolean }).method_2680()) {
                method_4851(var1, arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID(), arg1);
            } else {
                return;
            }
        }
        (field_6074[arg0.method_2109()] as
            | {
                  // 855 obf: bootstrap._hki
                  method_2109: () => unknown;

                  // 855 obf: bootstrap._hjz
                  getInterfaceID: () => unknown;
              }
            | undefined) = arg0;
        const var2 = field_6054.method_1305(arg0.getInterfaceID(), false);
        if (var2 === null) {
            return;
        }
        const var3 = field_6054.getStaticComponent(arg0.method_2109());
        if (var3 === null) {
            return;
        }
        (method_4854 as ((arg0: typeof var2, arg1: unknown, arg2: unknown, arg3: boolean) => void) & typeof method_4854)(
            var2,
            (var3 as typeof var3 & { getCurrentWidth: () => number }).getCurrentWidth(),
            (var3 as typeof var3 & { getCurrentHeight: () => number }).getCurrentHeight(),
            arg1
        );
    }

    // 855 obf: bootstrap.ca._ovx
    static method_3334: (
        arg0: { getInterfaceID: () => number; method_2109: () => number } | undefined,
        arg1: boolean,
        arg2: boolean
    ) => void;

    // 855 obf: bootstrap.ca._ovy
    static method_3335: (arg0: class_113, arg1: number) => void;

    // 855 obf: bootstrap.ca._owa
    static method_3336: () => void;

    // 855 obf: bootstrap.ca._owb
    static method_1306: (
        arg0:
            | {
                  // 855 obf: bootstrap._hkg
                  getLayerID: () => unknown;

                  // 855 obf: bootstrap._hjz
                  getInterfaceID: () => unknown;
              }
            | undefined,
        arg1: {
            // 855 obf: bootstrap._liv
            getStaticComponent: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._ljb
            method_3264: () => unknown;
        }
    ) => unknown;

    // 855 obf: bootstrap.ca._owc
    static method_3337: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 855 obf: bootstrap.ca._hmr
    static method_1292: (
        arg0:
            | {
                  // 855 obf: bootstrap._hkc
                  method_1293: () => number;

                  // 855 obf: bootstrap._hke
                  getStaticID: () => number;

                  // 855 obf: bootstrap._hmr
                  method_1292: () => class_105 | undefined;
              }
            | undefined
    ) => unknown;

    // 855 obf: bootstrap.ca._owd
    static method_1301: (
        arg0: {
            // 855 obf: bootstrap._hoe
            method_1257: () => { getOnOp: () => unknown };

            // 855 obf: bootstrap._hng
            method_2146: (arg0: unknown) => number;

            // 855 obf: bootstrap._hkc
            method_1293: () => number;

            // 855 obf: bootstrap._hke
            getStaticID: () => number;

            // 855 obf: bootstrap._hmr
            method_1292: () => unknown;
        },
        arg1: unknown
    ) => number;

    // 855 obf: bootstrap.ca._owf
    static method_1302: (arg0: {
        // 855 obf: bootstrap._hny
        method_2157: () => string;

        // 855 obf: bootstrap._hkc
        method_1293: () => number;

        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hmr
        method_1292: () => class_105 | undefined;
    }) => string | null;

    // 855 obf: bootstrap.ca._owg
    static method_3338: (
        arg0: {
            // 855 obf: bootstrap._hlw
            getCurrentWidth: () => number;

            // 855 obf: bootstrap._kmm
            method_2827: () => number;

            // 855 obf: bootstrap._hly
            getCurrentHeight: () => number;

            // 855 obf: bootstrap._kmp
            method_2829: () => number;

            // 855 obf: bootstrap._kmu
            getStaticChildrenWithOptionalRenderOrder: () => unknown;

            // 855 obf: bootstrap._kna
            method_2836: () => unknown;

            // 855 obf: bootstrap._hkc
            method_1293: () => number;
        },
        arg1: boolean
    ) => void;

    // 855 obf: bootstrap.ca._owh
    static method_3339: (
        arg0: {
            // 855 obf: bootstrap._hkg
            getLayerID: () => unknown;

            // 855 obf: bootstrap._hjz
            getInterfaceID: () => unknown;

            // 855 obf: bootstrap._hlw
            getCurrentWidth: () => unknown;

            // 855 obf: bootstrap._hly
            getCurrentHeight: () => unknown;

            // 855 obf: bootstrap._hkt
            method_2116: () => number;

            // 855 obf: bootstrap._hlx
            setCurrentWidth: (arg0: unknown) => void;

            // 855 obf: bootstrap._hle
            getDataWidth: () => unknown;

            // 855 obf: bootstrap._hkv
            method_2118: () => number;

            // 855 obf: bootstrap._hlz
            setCurrentHeight: (arg0: unknown) => void;

            // 855 obf: bootstrap._hlg
            getDataHeight: () => unknown;

            // 855 obf: bootstrap._hlj
            method_2124: () => number;

            // 855 obf: bootstrap._hln
            method_2126: () => number;

            // 855 obf: bootstrap.getAspectRatioheight
            getAspectRatioheight: () => number;

            // 855 obf: bootstrap._hoe
            method_1257: () => { getOnResize: () => unknown };

            // 855 obf: bootstrap._gfi
            method_1245: () => unknown;

            // 855 obf: bootstrap._hkn
            method_2112: () => number;

            // 855 obf: bootstrap._hlr
            setCurrentX: (arg0: unknown) => void;

            // 855 obf: bootstrap._hky
            getDataX: () => unknown;

            // 855 obf: bootstrap._hkr
            method_2114: () => number;

            // 855 obf: bootstrap._hlu
            setCurrentY: (arg0: unknown) => void;

            // 855 obf: bootstrap._hlb
            getDataY: () => unknown;
        },
        arg1: {
            // 855 obf: bootstrap._liv
            getStaticComponent: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._ljb
            method_3264: () => unknown;
        }
    ) => void;

    // 855 obf: bootstrap.ca._owi
    static method_3340: (arg0: number) => void;

    // 855 obf: bootstrap.ca._owk
    static method_1250: (
        arg0: {
            // 855 obf: bootstrap._hoe
            method_1257: () => { getOnTargetEnter: () => unknown };

            // 855 obf: bootstrap._gfi
            method_1245: () => number;

            // 855 obf: bootstrap._hkc
            method_1293: () => number;

            // 855 obf: bootstrap._hke
            getStaticID: () => number;

            // 855 obf: bootstrap._hoy
            method_1259: () => number;

            // 855 obf: bootstrap._hme
            method_2131: () => number;

            // 855 obf: bootstrap._hmi
            method_2133: () => number;

            // 855 obf: bootstrap._hmr
            method_1292: () => class_105 | undefined;

            // 855 obf: bootstrap._hny
            method_2157: () => string;
        },
        arg1?: unknown
    ) => undefined;

    // 855 obf: bootstrap.ca._owm
    static method_1249: () => undefined;

    // 855 obf: bootstrap.ca._bzc
    static method_1855: (arg0: {
        // 855 obf: bootstrap._hkk
        method_2110: () => number;

        // 855 obf: bootstrap._bzc
        method_1855: () => boolean;
    }) => boolean;

    // 855 obf: bootstrap.ca._own
    static method_3252: (
        arg0: { method_3264: () => unknown } | null,
        arg1: {
            method_1145: () => number;
            method_2110: () => unknown;
            method_2159: () => unknown;
            method_2175: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            getCurrentWidth: () => number;
            getCurrentHeight: () => number;
            opKeyEnabled: () => unknown;
            method_2238: () => boolean;
            method_2138: () => number;
            method_2247: () => number;
            method_1259: () => number;
            method_2227: () => unknown;
            method_2225: () => number;
            method_2135: () => unknown;
            method_2129: () => number;
            method_2176: (
                arg0: unknown,
                arg1: {
                    method_1315: unknown;
                    method_3300: unknown;
                    field_1634: unknown;
                    js5ResourceProvider: unknown;
                    field_129: unknown;
                    field_2489: unknown;
                    field_1322: unknown;
                    clientParameters: unknown;
                    field_1578: unknown;
                    field_3352: unknown;
                    getMainState: unknown;
                    field_3454: unknown;
                    field_2318: unknown;
                    field_1584: unknown;
                    field_1582: unknown;
                    field_3464: unknown;
                    field_2774: unknown;
                    field_1579: unknown;
                    field_1583: unknown;
                },
                arg2: number,
                arg3: number,
                arg4: boolean,
                arg5: { x: unknown; y: unknown },
                arg6: boolean,
                arg7: boolean,
                arg8: number,
                arg9: number,
                arg10: number,
                arg11: number,
                arg12: number,
                arg13: number
            ) => void;
            method_2173: () => number;
            method_2174: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2836: () => unknown;
            method_1293: () => number;
            method_2140: () => {
                getOpKey: unknown;
                getOpKeyRepeatCycle: unknown;
                getOpKeyDelay: unknown;
                getOpKeyChar: unknown;
                getOpKeyModifiers: unknown;
                getOpKeyRate: unknown;
                setOpKeyRepeatCycle: unknown;
            };
            getStaticID: () => unknown;
            method_1248: () => unknown;
            method_1257: () => { getOnTargetEnter: unknown };
            method_1245: () => unknown;
            method_2131: () => number;
            method_2133: () => number;
            method_1292: () => unknown;
            method_2157: () => string;
            method_2149: () => unknown;
            method_2161: () => unknown;
            method_2162: () => unknown;
        }[],
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
        }
    ) => void;

    // 855 obf: bootstrap.ca._owo
    static method_3341: (
        arg0: { getInterfaceID: () => unknown } | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown
    ) => void;

    // 855 obf: bootstrap.ca._owq
    static method_2843: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => void;

    // 855 obf: bootstrap.ca._owr
    static method_2842: (
        arg0: {
            getCurrentX: () => number;
            getCurrentY: () => number;
            method_2155: () => number;
            method_487: (
                arg0: {
                    method_1315: unknown;
                    method_3300: unknown;
                    field_1634: unknown;
                    js5ResourceProvider: unknown;
                    field_129: unknown;
                    field_2489: unknown;
                    field_1322: unknown;
                    clientParameters: unknown;
                    field_1578: unknown;
                    field_3352: unknown;
                    getMainState: unknown;
                    field_3454: unknown;
                    field_2318: unknown;
                    field_1584: unknown;
                    field_1582: unknown;
                    field_3464: unknown;
                    field_2774: unknown;
                    field_1579: unknown;
                    field_1583: unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
            drawComponent: (
                arg0: unknown,
                arg1: {
                    method_1315: unknown;
                    method_3300: unknown;
                    field_1634: unknown;
                    js5ResourceProvider: unknown;
                    field_129: unknown;
                    field_2489: unknown;
                    field_1322: unknown;
                    clientParameters: unknown;
                    field_1578: unknown;
                    field_3352: unknown;
                    getMainState: unknown;
                    field_3454: unknown;
                    field_2318: unknown;
                    field_1584: unknown;
                    field_1582: unknown;
                    field_3464: unknown;
                    field_2774: unknown;
                    field_1579: unknown;
                    field_1583: unknown;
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

    // 855 obf: bootstrap.ca._ows
    static method_3342: () => {
        getWidth: () => number;
        getHeight: () => number;
        method_91: () => void;
        method_90: () => void;
        method_428: () => Texture2D | undefined;
    };

    // 855 obf: bootstrap.ca._owu
    static method_3343: () => number;

    // 855 obf: bootstrap.ca._oww
    static method_3344: () => number;

    // 855 obf: bootstrap.ca._owy
    static method_2897: (arg0: number, arg1: number, arg2: unknown) => void;

    // 855 obf: bootstrap.ca._oxa
    static method_2898: () => { texture: unknown; width: unknown; height: unknown; field_145: unknown; field_147: unknown };

    // 855 obf: bootstrap.ca._oxc
    static method_1254: (
        arg0: {
            // 855 obf: bootstrap._hoe
            method_1257: () => { getOnOp: () => unknown };

            // 855 obf: bootstrap._gfi
            method_1245: () => number;

            // 855 obf: bootstrap._hoh
            method_2161: () => unknown;

            // 855 obf: bootstrap._hoi
            method_2162: () => unknown;

            // 855 obf: bootstrap._hoy
            method_1259: () => number;

            // 855 obf: bootstrap._hkc
            method_1293: () => number;

            // 855 obf: bootstrap._hke
            getStaticID: () => number;

            // 855 obf: bootstrap._hmr
            method_1292: () => class_105 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => undefined;

    // 855 obf: bootstrap.ca._oxe
    static method_3345: (
        arg0: {
            // 855 obf: bootstrap._hnl
            method_2149: () => unknown;

            // 855 obf: bootstrap._hkc
            method_1293: () => number;

            // 855 obf: bootstrap._hke
            getStaticID: () => number;

            // 855 obf: bootstrap._hmr
            method_1292: () => class_105 | undefined;
        },
        arg1: number,
        arg2: number,
        arg3: { method_3264: () => unknown } | null
    ) => undefined;

    // 855 obf: bootstrap.ca._oxf
    static method_1253: () => undefined;

    // 855 obf: bootstrap.ca._oxh
    static method_3346: () => void;
}

// 855 obf: bootstrap.ca.O
method_4850 = InterfaceManager.method_3332;

// 855 obf: bootstrap.ca.L
method_4851 = (
    arg0:
        | {
              // 855 obf: bootstrap._hjz
              getInterfaceID: () => number;

              // 855 obf: bootstrap._hki
              method_2109: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
): void => {
    const var1 = arg0!.getInterfaceID();
    const var2 = arg0!.method_2109();
    field_6074[var2] = undefined;
    if (arg1) {
        field_6054.method_3053(var1, field_6055);
    }
    method_4852(var1);
    field_6050.field_1582.method_1382(var1);
    if (!arg2 && field_6072 !== -1) {
        method_4859(field_6072, 1);
    }
    for (const var3 in field_6074) {
        const var4 = field_6074[var3];
        if (var4 !== undefined && (var4 as { method_2905: () => number }).method_2905() === 3) {
            const var5 = (var4 as { method_2109: () => unknown }).method_2109();
            if ((var5 as number) >>> 16 === var1) {
                method_4851(var4, true, arg2);
            }
        }
    }
};
// 855 obf: bootstrap.ca._ovx
InterfaceManager.method_3334 = method_4851;

// 855 obf: bootstrap.ca._ovy
InterfaceManager.method_3335 = (arg0: class_113, arg1: number): void => {
    delete field_6074[arg0.method_2109()];
    (field_6074[arg1] as class_113 | undefined) = arg0;
    arg0.method_2904(arg1);
    if (field_6072 !== -1) {
        method_4859(field_6072, 1);
    }
};

// 855 obf: bootstrap.ca.I
const method_4880 = () => {
    const var1 = field_6050.field_1579.method_1256();
    if (var1 === undefined) {
        return;
    }
    const var2 = var1.method_1157(ClientProt.field_1492);
    var1.method_1156(var2 as { packet: unknown });
    for (const var3 in field_6074) {
        const var4 = field_6074[var3];
        if (var4 !== undefined && (var4 as { method_2905: () => number }).method_2905() === 0) {
            method_4851(var4, true, true);
        }
    }
    field_6076 = null;
};
// 855 obf: bootstrap.ca._owa
InterfaceManager.method_3336 = method_4880;

// 855 obf: bootstrap.ca.H
const method_4881 = (
    arg0:
        | {
              // 855 obf: bootstrap._hkg
              getLayerID: () => unknown;

              // 855 obf: bootstrap._hjz
              getInterfaceID: () => unknown;
          }
        | undefined,
    arg1: {
        // 855 obf: bootstrap._liv
        getStaticComponent: (arg0: unknown) => unknown;

        // 855 obf: bootstrap._ljb
        method_3264: () => unknown;
    }
) => {
    if (arg0!.getLayerID() !== -1) {
        return arg1.getStaticComponent(arg0!.getLayerID());
    }
    if (!arg1.method_3264()) {
        for (const var1 in field_6074) {
            const var2 = field_6074[var1];
            if (var2 !== undefined && (var2 as { getInterfaceID: () => unknown }).getInterfaceID() === arg0!.getInterfaceID()) {
                return (
                    field_6054.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6054.getStaticComponent>) &
                        typeof field_6054.getStaticComponent
                )((var2 as { method_2109: () => unknown }).method_2109());
            }
        }
    }
    return undefined;
};
// 855 obf: bootstrap.ca._owb
InterfaceManager.method_1306 = method_4881;

// 855 obf: bootstrap.ca.G
const method_4882 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    let var1: class_105 | undefined;

    for (let var2 = arg1; var2 <= arg2; var2++) {
        let var3 = arg3;
        let var4 = arg4;
        const var5 = field_6075[arg0];

        if (var5 !== undefined) {
            var1 = var5[var2];
        }
        if (var1 === undefined) {
            if (var2 === -1) {
                const var6 = field_6054.getStaticComponent(arg0);
                if (var6 === null) {
                    throw new Error('1463 ');
                }
                if (var3 === undefined) {
                    var3 = (var6 as typeof var6 & { method_1292: () => { getEventField: () => number } }).method_1292().getEventField();
                }
                if (var4 === undefined) {
                    var4 = (var6 as typeof var6 & { method_1292: () => { method_2098: () => number } }).method_1292().method_2098();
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
                var4 = var1.method_2098();
            }
        }
        if (field_6075[arg0] === undefined) {
            (field_6075[arg0] as class_105[] | Record<number, class_105> | undefined) = {};
        }
        field_6075[arg0]![var2] = new class_105({
            field_2369: var3,
            field_2370: var4
        });
    }
};
// 855 obf: bootstrap.ca._owc
InterfaceManager.method_3337 = method_4882;

// 855 obf: bootstrap.ca.bl
const method_4883 = (
    arg0:
        | {
              // 855 obf: bootstrap._hkc
              method_1293: () => number;

              // 855 obf: bootstrap._hke
              getStaticID: () => number;

              // 855 obf: bootstrap._hmr
              method_1292: () => unknown;
          }
        | undefined
) => {
    const var1 = field_6075[arg0!.method_1293()];
    if (var1 !== undefined && var1[arg0!.getStaticID()] !== undefined) {
        return var1[arg0!.getStaticID()];
    } else {
        return arg0!.method_1292();
    }
};
// 855 obf: bootstrap.ca._hmr
InterfaceManager.method_1292 = method_4883;

// 855 obf: bootstrap.ca.aU
method_4852 = (arg0: number): void => {
    for (const var1 in field_6075) {
        if (((+var1 >> 16) & 65535) === arg0) {
            field_6075[var1] = undefined;
        }
    }
};

// 855 obf: bootstrap.ca._owd
InterfaceManager.method_1301 = (
    arg0: {
        // 855 obf: bootstrap._hoe
        method_1257: () => { getOnOp: () => unknown };

        // 855 obf: bootstrap._hng
        method_2146: (arg0: unknown) => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => number;

        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hmr
        method_1292: () => unknown;
    },
    arg1: unknown
) => {
    const var1 = arg0.method_1257();
    if (!(method_4883(arg0) as { method_1299: (arg0: unknown) => unknown }).method_1299(arg1) && var1 !== undefined && var1.getOnOp() === null) {
        return -1;
    } else {
        return arg0.method_2146(arg1);
    }
};

// 855 obf: bootstrap.ca._owf
InterfaceManager.method_1302 = (arg0: {
    // 855 obf: bootstrap._hny
    method_2157: () => string;

    // 855 obf: bootstrap._hkc
    method_1293: () => number;

    // 855 obf: bootstrap._hke
    getStaticID: () => number;

    // 855 obf: bootstrap._hmr
    method_1292: () => class_105 | undefined;
}) => {
    const var1 = method_4883(arg0);
    if ((var1 as { method_2101: () => number }).method_2101() === 0) {
        return null;
    }
    const var2 = arg0.method_2157();
    if (var2 === null || var2.trim().length === 0) {
        return null;
    }
    return var2;
};
// 855 obf: bootstrap.ca.B
const method_4884 = InterfaceManager.method_1302;

// 855 obf: bootstrap.ca.av
method_4853 = (arg0: boolean): void => {
    field_6070 = field_6050.field_129.getCanvasWidth() as number;
    field_6071 = field_6050.field_129.getCanvasHeight() as number;
    method_4854(field_6073, field_6070, field_6071, arg0);
    if (field_6073!.getInterfaceID() === (field_6050.field_1322.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_3301: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => unknown }).getLoginInterface()) {
        (fitLoginBackground as ((arg0: typeof field_6073, arg1: number, arg2: number) => void) & typeof fitLoginBackground)(
            field_6073,
            field_6070,
            field_6071
        );
    }
};

// 855 obf: bootstrap.ca.U
method_4854 = (
    arg0: {
        // 855 obf: bootstrap._liy
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
): void => {
    method_4855(
        arg0!.getTopLevelComponents() as {
            method_1145: () => number;
            getCurrentWidth: () => number;
            method_2827: () => number;
            getCurrentHeight: () => number;
            method_2829: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2836: () => unknown;
            method_1293: () => number;
        }[],
        arg1,
        arg2,
        arg3
    );
};

// 855 obf: bootstrap.ca.A
const method_4885 = (
    arg0: {
        // 855 obf: bootstrap._hlw
        getCurrentWidth: () => number;

        // 855 obf: bootstrap._kmm
        method_2827: () => number;

        // 855 obf: bootstrap._hly
        getCurrentHeight: () => number;

        // 855 obf: bootstrap._kmp
        method_2829: () => number;

        // 855 obf: bootstrap._kmu
        getStaticChildrenWithOptionalRenderOrder: () => unknown;

        // 855 obf: bootstrap._kna
        method_2836: () => unknown;

        // 855 obf: bootstrap._hkc
        method_1293: () => number;
    },
    arg1: boolean
): void => {
    let var1 = arg0.getCurrentWidth();
    const var2 = arg0.method_2827();
    if (var2 !== 0) {
        var1 = var2;
    }
    let var3 = arg0.getCurrentHeight();
    const var4 = arg0.method_2829();
    if (var4 !== 0) {
        var3 = var4;
    }
    const var5 = arg0.getStaticChildrenWithOptionalRenderOrder();
    if (var5 !== null) {
        method_4855(
            var5 as {
                method_1145: () => number;
                getCurrentWidth: () => number;
                method_2827: () => number;
                getCurrentHeight: () => number;
                method_2829: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_2836: () => unknown;
                method_1293: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var6 = arg0.method_2836();
    if (var6 !== null) {
        method_4855(
            var6 as {
                method_1145: () => number;
                getCurrentWidth: () => number;
                method_2827: () => number;
                getCurrentHeight: () => number;
                method_2829: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_2836: () => unknown;
                method_1293: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var7 = field_6074[arg0.method_1293()];
    if (var7 !== undefined) {
        const var8 = (
            field_6054.method_1305 as ((arg0: unknown, arg1: boolean) => { method_93: (arg0: unknown) => void } | null) &
                typeof field_6054.method_1305
        )((var7 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
        if (var8 !== null) {
            (method_4854 as ((arg0: typeof var8, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_4854)(
                var8,
                var1,
                var3,
                arg1
            );
        }
    }
    if (arg0 === field_6081) {
        for (let var9 = field_6050.field_1583.getFirst(); var9 !== undefined; var9 = field_6050.field_1583.getNext()) {
            if ((var9 as typeof var9 & { method_3043: () => unknown }).method_3043()) {
                const var10: unknown = (var9 as typeof var9 & { method_3044: () => unknown }).method_3044();
                method_4854(
                    var10 as {
                        // 855 obf: bootstrap._liy
                        getTopLevelComponents: () => unknown;
                    } | null,
                    var1,
                    var3,
                    arg1
                );
            }
        }
        for (let var11 = field_6050.field_2318.getFirst(); var11 !== undefined; var11 = field_6050.field_2318.getNext()) {
            if ((var11 as typeof var11 & { method_3043: () => unknown }).method_3043()) {
                const var12: unknown = (var11 as typeof var11 & { method_3044: () => unknown }).method_3044();
                method_4854(
                    var12 as {
                        // 855 obf: bootstrap._liy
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
// 855 obf: bootstrap.ca._owg
InterfaceManager.method_3338 = method_4885;

// 855 obf: bootstrap.ca.bB
method_4855 = (
    arg0: {
        method_1145: () => number;
        getCurrentWidth: () => number;
        method_2827: () => number;
        getCurrentHeight: () => number;
        method_2829: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2836: () => unknown;
        method_1293: () => number;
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
        (method_4856 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_4856)(
            var2,
            arg1,
            arg2,
            arg3
        );
        (method_4857 as ((arg0: typeof var2, arg1: number, arg2: number) => void) & typeof method_4857)(var2, arg1, arg2);
        if (var2.method_1145() === ComponentType.field_1617) {
            method_4885(var2, arg3);
        }
    }
};

// 855 obf: bootstrap.ca.z
const method_4886 = (
    arg0: {
        // 855 obf: bootstrap._hkg
        getLayerID: () => unknown;

        // 855 obf: bootstrap._hjz
        getInterfaceID: () => unknown;

        // 855 obf: bootstrap._hlw
        getCurrentWidth: () => unknown;

        // 855 obf: bootstrap._hly
        getCurrentHeight: () => unknown;

        // 855 obf: bootstrap._hkt
        method_2116: () => number;

        // 855 obf: bootstrap._hlx
        setCurrentWidth: (arg0: unknown) => void;

        // 855 obf: bootstrap._hle
        getDataWidth: () => unknown;

        // 855 obf: bootstrap._hkv
        method_2118: () => number;

        // 855 obf: bootstrap._hlz
        setCurrentHeight: (arg0: unknown) => void;

        // 855 obf: bootstrap._hlg
        getDataHeight: () => unknown;

        // 855 obf: bootstrap._hlj
        method_2124: () => number;

        // 855 obf: bootstrap._hln
        method_2126: () => number;

        // 855 obf: bootstrap.getAspectRatioheight
        getAspectRatioheight: () => number;

        // 855 obf: bootstrap._hoe
        method_1257: () => { getOnResize: () => unknown };

        // 855 obf: bootstrap._gfi
        method_1245: () => unknown;

        // 855 obf: bootstrap._hkn
        method_2112: () => number;

        // 855 obf: bootstrap._hlr
        setCurrentX: (arg0: unknown) => void;

        // 855 obf: bootstrap._hky
        getDataX: () => unknown;

        // 855 obf: bootstrap._hkr
        method_2114: () => number;

        // 855 obf: bootstrap._hlu
        setCurrentY: (arg0: unknown) => void;

        // 855 obf: bootstrap._hlb
        getDataY: () => unknown;
    },
    arg1: {
        // 855 obf: bootstrap._liv
        getStaticComponent: (arg0: unknown) => unknown;

        // 855 obf: bootstrap._ljb
        method_3264: () => unknown;
    }
): void => {
    const var1 = method_4881(arg0, arg1);
    let var2: number;
    let var3: number;
    if (var1 === null || var1 === undefined) {
        var2 = field_6050.field_129.getCanvasWidth() as number;
        var3 = field_6050.field_129.getCanvasHeight() as number;
    } else {
        var2 = (var1 as typeof var1 & { getCurrentWidth: () => number }).getCurrentWidth();
        var3 = (var1 as typeof var1 & { getCurrentHeight: () => number }).getCurrentHeight();
    }
    method_4856(arg0, var2, var3, false);
    (method_4857 as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof method_4857)(arg0, var2, var3);
};
// 855 obf: bootstrap.ca._owh
InterfaceManager.method_3339 = method_4886;

// 855 obf: bootstrap.ca.af
method_4856 = (arg0, arg1: number, arg2: number, arg3: boolean): void => {
    const var1 = arg0.getCurrentWidth();
    const var2 = arg0.getCurrentHeight();
    const var3 = arg0.method_2116();
    if (var3 === ComponentSizeMode.field_3087) {
        arg0.setCurrentWidth(arg0.getDataWidth());
    } else if (var3 === ComponentSizeMode.field_3088) {
        arg0.setCurrentWidth(arg1 - (arg0.getDataWidth() as number));
    } else if (var3 === ComponentSizeMode.field_3089) {
        arg0.setCurrentWidth((arg1 * (arg0.getDataWidth() as number)) >> 14);
    }

    const var4 = arg0.method_2118();
    if (var4 === ComponentSizeMode.field_3087) {
        arg0.setCurrentHeight(arg0.getDataHeight());
    } else if (var4 === ComponentSizeMode.field_3088) {
        arg0.setCurrentHeight(arg2 - (arg0.getDataHeight() as number));
    } else if (var4 === ComponentSizeMode.field_3089) {
        arg0.setCurrentHeight((arg2 * (arg0.getDataHeight() as number)) >> 14);
    }

    if (var3 === ComponentSizeMode.field_3090) {
        arg0.setCurrentWidth(((arg0.getCurrentHeight() as number) * arg0.method_2124()) / arg0.method_2126());
    }
    if (var4 === ComponentSizeMode.field_3090) {
        arg0.setCurrentHeight(((arg0.getCurrentWidth() as number) * arg0.getAspectRatioheight()) / arg0.method_2124());
    }
    const var5 = arg0.method_1257();
    if (arg3 && var5 !== undefined && var5.getOnResize() !== null && (var1 !== arg0.getCurrentWidth() || var2 !== arg0.getCurrentHeight())) {
        const var6 = HookRequest(var5.getOnResize(), arg0.method_1245() as number, arg0);
        field_6084.method_1502(var6);
    }
};

// 855 obf: bootstrap.ca.d
method_4857 = (arg0, arg1: number, arg2: number): void => {
    const var1 = arg0.method_2112();
    if (var1 === ComponentPositionMode.field_3455) {
        arg0.setCurrentX(arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3456) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3457) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3458) {
        arg0.setCurrentX((arg1 * arg0.getDataX()) >> 14);
    } else if (var1 === ComponentPositionMode.field_3459) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + ((arg1 * arg0.getDataX()) >> 14));
    } else if (var1 === ComponentPositionMode.field_3460) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - ((arg1 * arg0.getDataX()) >> 14));
    }

    const var2 = arg0.method_2114();
    if (var2 === ComponentPositionMode.field_3455) {
        arg0.setCurrentY(arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3456) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3457) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3458) {
        arg0.setCurrentY((arg2 * arg0.getDataY()) >> 14);
    } else if (var2 === ComponentPositionMode.field_3459) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + ((arg2 * arg0.getDataY()) >> 14));
    } else if (var2 === ComponentPositionMode.field_3460) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - ((arg2 * arg0.getDataY()) >> 14));
    }
};

// 855 obf: bootstrap.ca.m
method_4858 = (): void => {
    while (true) {
        const var1 = field_6085.method_1503() as {
            // 855 obf: bootstrap._kgy
            method_1233: () => unknown;

            // 855 obf: bootstrap._kgz
            method_1234: () => { getStaticID: () => number; method_2109: () => unknown };
        };
        if (var1 === undefined) {
            break;
        } else {
            method_4887(var1);
        }
    }
    while (true) {
        const var2 = field_6086.method_1503() as {
            // 855 obf: bootstrap._kgy
            method_1233: () => unknown;

            // 855 obf: bootstrap._kgz
            method_1234: () => { getStaticID: () => number; method_2109: () => unknown };
        };
        if (var2 === undefined) {
            break;
        } else {
            method_4887(var2);
        }
    }
    while (true) {
        const var3 = field_6084.method_1503() as {
            // 855 obf: bootstrap._kgy
            method_1233: () => unknown;

            // 855 obf: bootstrap._kgz
            method_1234: () => { getStaticID: () => number; method_2109: () => unknown };
        };
        if (var3 === undefined) {
            break;
        } else {
            method_4887(var3);
        }
    }
};

// 855 obf: bootstrap.ca.ae
const method_4887 = (arg0: {
    // 855 obf: bootstrap._kgy
    method_1233: () => unknown;

    // 855 obf: bootstrap._kgz
    method_1234: () => { getStaticID: () => number; method_2109: () => unknown };
}) => {
    if (arg0.method_1233()) {
        return;
    }
    const var1 = arg0.method_1234();
    const var2 = var1.getStaticID();
    if (var2 >= 0) {
        const var3 = (
            field_6054.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6054.getStaticComponent>) &
                typeof field_6054.getStaticComponent
        )(var1.method_2109());
        let var4: unknown[] | null = null;
        if (var3 !== null) {
            var4 = (var3 as typeof var3 & { method_2834: () => unknown[] | null }).method_2834();
        }
        if (var3 === null || var4 === null || var2 >= var4.length || var4[var2] !== var1) {
            return;
        }
    }
    field_6050.field_1584.method_1255(arg0);
};

// 855 obf: bootstrap.ca.bu
method_4859 = (arg0: number, arg1: number) => {
    const var1 = field_6054.method_1305(arg0, false, method_4878);
    if (var1 === null) {
        throw new Error('1464 ' + arg0);
    } else {
        method_4860(
            (
                var1 as typeof var1 & {
                    method_2777: () => {
                        method_1145: () => number;
                        method_2836: () => unknown;
                        method_1293: () => number;
                        method_1257: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
                        method_1245: () => unknown;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[];
                }
            ).method_2777(),
            arg1
        );
        return true;
    }
};

// 855 obf: bootstrap.ca._owi
InterfaceManager.method_3340 = (arg0: number): void => {
    if (field_6072 !== -1) {
        method_4859(field_6072, arg0);
    }
};

// 855 obf: bootstrap.ca.at
method_4860 = (
    arg0: {
        method_1145: () => number;
        method_2836: () => unknown;
        method_1293: () => number;
        method_1257: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
        method_1245: () => unknown;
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
        if (var2.method_1145() === ComponentType.field_1617) {
            if (var2.method_2836() !== null) {
                method_4860(
                    var2.method_2836() as {
                        method_1145: () => number;
                        method_2836: () => unknown;
                        method_1293: () => number;
                        method_1257: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
                        method_1245: () => unknown;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[],
                    arg1
                );
            }
            const var3 = field_6074[var2.method_1293()];
            if (var3 !== undefined && (var3 as { method_2680: () => unknown }).method_2680()) {
                method_4859((var3 as { getInterfaceID: () => number }).getInterfaceID(), arg1);
            }
        }
        const var4 = var2.method_1257();
        if (arg1 === 0 && var4 !== undefined && var4.getOnDialogAbort() !== null) {
            const var5: HookRequest = new (
                HookRequest as typeof HookRequest & (new (arg0: unknown, arg1: unknown, arg2: unknown) => HookRequest)
            )(var4.getOnDialogAbort(), var2.method_1245(), var2);
            field_6050.field_1584.method_1255(var5);
        }
        if (arg1 === 1 && var4 !== undefined && var4.getOnSubChange() !== null) {
            const var6 = var2.getStaticID();
            if (var6 >= 0) {
                const var7 = (
                    field_6054.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6054.getStaticComponent>) &
                        typeof field_6054.getStaticComponent
                )(var2.getParentLayerID());
                if (var7 === null || (var7 as typeof var7 & { method_2834: () => unknown }).method_2834() === null || var6 >= (var7 as typeof var7 & { method_2834: () => { length: number } }).method_2834().length || (var7 as typeof var7 & { method_2834: () => unknown[] }).method_2834()[var6] !== var2) {
                    continue;
                }
            }
            const var8: HookRequest = new (
                HookRequest as typeof HookRequest & (new (arg0: unknown, arg1: unknown, arg2: unknown) => HookRequest)
            )(var4.getOnSubChange(), var2.method_1245(), var2);
            field_6050.field_1584.method_1255(var8);
        }
    }
};

// 855 obf: bootstrap.ca._owk
InterfaceManager.method_1250 = (arg0, arg1?: unknown) => {
    if (arg0 === null) {
        return;
    }
    const var1 = arg0.method_1257();
    if (var1 !== undefined && var1.getOnTargetEnter() !== null) {
        const var2 = HookRequest(var1.getOnTargetEnter(), arg0.method_1245(), arg0);
        field_6084.method_1502(var2);
    }
    const var3 = method_4883(arg0);
    field_6087 = true;
    field_6093 = arg0.method_1293();
    field_6094 = arg0.getStaticID();
    field_6088 = (var3 as { method_2101: () => number }).method_2101();
    field_6089 = (var3 as { method_2098: () => number }).method_2098();
    field_6095 = arg0.method_1259();
    field_6092 = arg0.method_2131();
    field_6090 = method_4884(arg0);
    if (field_6090 === null) {
        field_6090 = 'Null';
    }
    if (arg1 !== undefined) {
        field_6091 = arg1;
    }
    field_6099 = arg0.method_2133();
};
// 855 obf: bootstrap.ca.x
const method_4888 = InterfaceManager.method_1250;

// 855 obf: bootstrap.ca._owm
InterfaceManager.method_1249 = () => {
    if (!field_6087) {
        return;
    }
    const var1 = (
        field_6054.method_1247 as ((arg0: typeof field_6093, arg1: typeof field_6094) => null | undefined) & typeof field_6054.method_1247
    )(field_6093, field_6094);
    if (var1 !== null) {
        const var2 = (var1! as { method_1257: () => unknown }).method_1257();
        if (var2 !== undefined && (var2 as typeof var2 & { getOnTargetLeave: () => unknown }).getOnTargetLeave() !== null) {
            const var3 = HookRequest(
                (var2 as typeof var2 & { getOnTargetLeave: () => unknown }).getOnTargetLeave(),
                (var1! as { method_1245: () => number }).method_1245(),
                var1
            );
            field_6084.method_1502(var3);
        }
    }
    field_6095 = -1;
    field_6099 = -1;
    field_6087 = false;
};
// 855 obf: bootstrap.ca.u
method_4861 = InterfaceManager.method_1249;

// 855 obf: bootstrap.ca.M
method_4862 = () => {
    if (field_6073 === null) {
        return;
    }
    let var1 = Mouse.method_222();
    const var2 = Mouse.method_223();
    if (var2 !== undefined) {
        var1 = (var2 as { position: { x: number; y: number } }).position;
    }
    if (ComponentDrag.method_1247() !== null && ComponentDrag.method_1283()) {
        ComponentDrag.method_1265([0, 0], [field_6050.field_129.getCanvasWidth(), field_6050.field_129.getCanvasHeight()]);
    }
    ComponentDrag.method_1264(null);
    ComponentDrag.method_1276(false);
    if (ComponentDrag.method_1283()) {
        ComponentDrag.method_1278(true);
    } else {
        ComponentDrag.method_1278(false);
    }
    (
        method_4863 as ((
            arg0: typeof field_6073,
            arg1: unknown,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: unknown,
            arg7: unknown,
            arg8: typeof var1
        ) => void) &
            typeof method_4863
    )(
        field_6073,
        field_6073.getTopLevelComponents(),
        0,
        0,
        0,
        0,
        field_6050.field_129.getCanvasWidth(),
        field_6050.field_129.getCanvasHeight(),
        var1
    );
};

// 855 obf: bootstrap.ca.Z
const method_4889 = (
    arg0: {
        // 855 obf: bootstrap._ljb
        method_3264: () => unknown;
    } | null,
    arg1: { getStaticChildrenWithOptionalRenderOrder: () => unknown; method_2836: () => unknown; method_1293: () => number },
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap.y
        y: number;
    },
    arg9?: boolean
): void => {
    const var1 = arg1.getStaticChildrenWithOptionalRenderOrder();
    if (var1 !== null) {
        (
            method_4863 as ((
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
                typeof method_4863
        )(arg0, var1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var2 = arg1.method_2836();
    if (var2 !== null) {
        (
            method_4863 as ((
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
                typeof method_4863
        )(arg0, var2, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var3 = field_6074[arg1.method_1293()];
    if (var3 !== undefined && (var3 as { method_2680: () => unknown }).method_2680()) {
        const var4 = (
            field_6054.method_1305 as ((arg0: unknown) => { method_93: (arg0: unknown) => void } | null) & typeof field_6054.method_1305
        )((var3 as { getInterfaceID: () => unknown }).getInterfaceID());
        (var3 as { method_2907: () => void }).method_2907();
        (
            method_4863 as ((
                arg0: {
                    // 855 obf: bootstrap._ljb
                    method_3264: () => unknown;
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
                typeof method_4863
        )(
            var4 as {
                // 855 obf: bootstrap._ljb
                method_3264: () => unknown;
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

// 855 obf: bootstrap.ca.k
const method_4890 = (arg0: {
    // 855 obf: bootstrap._hkk
    method_2110: () => number;

    // 855 obf: bootstrap._bzc
    method_1855: () => boolean;
}): boolean => {
    if (arg0.method_2110() === ComponentClientCode.field_2415) {
        return arg0.method_1855() || !field_6050.field_3352.method_3302();
    }
    return arg0.method_1855();
};
// 855 obf: bootstrap.ca._bzc
InterfaceManager.method_1855 = method_4890;

// 855 obf: bootstrap.ca.s
method_4863 = (
    arg0: {
        // 855 obf: bootstrap._ljb
        method_3264: () => unknown;
    } | null,
    arg1: {
        method_1145: () => number;
        method_2110: () => unknown;
        method_2159: () => unknown;
        method_2175: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        getCurrentWidth: () => number;
        getCurrentHeight: () => number;
        opKeyEnabled: () => unknown;
        method_2238: () => boolean;
        method_2138: () => number;
        method_2247: () => number;
        method_1259: () => number;
        method_2227: () => unknown;
        method_2225: () => number;
        method_2135: () => unknown;
        method_2129: () => number;
        method_2176: (
            arg0: {
                method_3249: () => unknown;
                method_1246: () => InterfaceList;
                method_3304: () => typeof ComponentPool;
                method_3305: () => number;
                method_3306: () => unknown[];
                method_289: () => number;
                method_1286: () => unknown[];
                method_1287: () => number;
                method_3307: () => void;
                method_278: () => number;
                method_3308: () => unknown[];
                method_3259: (arg0: boolean) => void;
                method_3258: () => boolean;
                method_3256: (arg0: boolean) => void;
                method_1288: () => boolean;
                method_3309: () => number;
                method_3310: () => boolean;
                method_3311: () => unknown;
                method_3312: (arg0: number) => undefined;
                method_1251: () => unknown;
                method_1252: (arg0: { getStaticID: unknown; method_1293: unknown }) => void;
                method_3254: (arg0: { pack: unknown }) => void;
                method_3257: () => unknown;
                method_3255: (arg0: boolean) => void;
                method_3313: () => void;
                method_3245: () => boolean;
                method_2415: () => boolean;
                method_3314: (arg0: boolean) => void;
                method_2381: () => unknown;
                method_3250: (arg0: unknown) => void;
                method_3251: () => { x: unknown; y: unknown; w: unknown; field_134: unknown };
                method_3248: () => boolean;
                method_3315: (arg0: boolean) => void;
                method_3316: (arg0: unknown) => void;
                method_1163: () => boolean;
                method_1164: () => number;
                method_1291: () => number;
                method_1289: () => string | null;
                method_3317: (arg0: string | null) => void;
                method_1290: () => null;
                method_3318: (arg0: unknown) => void;
                method_1300: () => number;
                method_1162: () => unknown;
                method_1161: () => unknown;
                method_1160: () => number;
                method_3319: (arg0: number) => void;
                method_3320: (arg0: number) => void;
                method_3321: (arg0: number) => void;
                method_1304: () => number;
                method_1303: () => number;
                method_3322: (arg0: number) => void;
                method_3323: () => number;
                method_3324: (arg0: { method_3195: unknown; method_3197: unknown }) => void;
                method_3325: () => undefined;
                method_3326: () => undefined;
                method_3327: (arg0: boolean) => void;
                method_3328: () => boolean;
                method_1: (arg0: {
                    method_1315: unknown;
                    method_3300: unknown;
                    field_1634: unknown;
                    js5ResourceProvider: unknown;
                    field_129: unknown;
                    field_2489: unknown;
                    field_1322: unknown;
                    clientParameters: unknown;
                    field_1578: unknown;
                    field_3352: unknown;
                    getMainState: unknown;
                    field_3454: unknown;
                    field_2318: unknown;
                    field_1584: unknown;
                    field_1582: unknown;
                    field_3464: unknown;
                    field_2774: unknown;
                    field_1579: unknown;
                    field_1583: unknown;
                }) => void;
                changeMainState: (arg0: number, arg1: number) => void;
                method_124: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3329: (arg0: number) => void;
                method_3330: () => void;
                method_2776: (arg0: unknown) => void;
                method_3331: () => void;
                method_3332: (arg0: number) => undefined;
                method_3333: (arg0: { method_2109: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3334: (arg0: { getInterfaceID: unknown; method_2109: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3335: (arg0: { method_2109: unknown; method_2904: unknown }, arg1: number) => void;
                method_3336: () => undefined;
                method_1306: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3264: unknown }
                ) => undefined;
                method_3337: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1292: (arg0: { method_1293: unknown; getStaticID: unknown; method_1292: unknown } | undefined) => class_105;
                method_1301: (
                    arg0: { method_1257: unknown; method_2146: unknown; method_1293: unknown; getStaticID: unknown; method_1292: unknown },
                    arg1: unknown
                ) => number;
                method_1302: (arg0: {
                    method_2157: unknown;
                    method_1293: unknown;
                    getStaticID: unknown;
                    method_1292: unknown;
                }) => string | null;
                method_3338: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2827: unknown;
                        getCurrentHeight: unknown;
                        method_2829: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2836: unknown;
                        method_1293: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3339: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2116: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2118: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2124: unknown;
                        method_2126: unknown;
                        getAspectRatioheight: unknown;
                        method_1257: unknown;
                        method_1245: unknown;
                        method_2112: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2114: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3264: unknown }
                ) => void;
                method_3340: (arg0: number) => void;
                method_1250: (
                    arg0: {
                        method_1257: unknown;
                        method_1245: unknown;
                        method_1293: unknown;
                        getStaticID: unknown;
                        method_1259: unknown;
                        method_2131: unknown;
                        method_2133: unknown;
                        method_1292: unknown;
                        method_2157: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_1249: () => undefined;
                method_1855: (arg0: { method_2110: unknown; method_1855: unknown }) => boolean;
                method_3252: (
                    arg0: { method_3264: unknown } | null,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3341: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2843: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2842: (
                    arg0: unknown[],
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3342: () => unknown;
                method_3343: () => number;
                method_3344: () => number;
                method_2897: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2898: () => { texture: unknown; width: unknown; height: unknown; field_145: unknown; field_147: unknown };
                method_1254: (
                    arg0: {
                        method_1257: unknown;
                        method_1245: unknown;
                        method_2161: unknown;
                        method_2162: unknown;
                        method_1259: unknown;
                        method_1293: unknown;
                        getStaticID: unknown;
                        method_1292: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3345: (
                    arg0: { method_2149: unknown; method_1293: unknown; getStaticID: unknown; method_1292: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_1253: () => undefined;
                method_3346: () => void;
            },
            arg1: {
                method_1315: () => { field_1921: unknown };
                method_3300: () => unknown;
                field_1634: { method_1317: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_129: {
                    field_1107: { method_485: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_429: () => unknown;
                    method_183: () => unknown;
                    method_1088: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1104: number;
                    field_1105: number;
                    method_184: () => unknown;
                    method_1083: () => unknown;
                    method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1085: () => unknown;
                };
                field_2489: typeof TransmissionManager;
                field_1322: typeof GameStateManager;
                clientParameters: { field_1633: { value: unknown } };
                field_1578: typeof RS2ClientConsole;
                field_3352: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3454: typeof EntityOverlay;
                field_2318: typeof NPCList;
                field_1584: {
                    method_3303: () => number;
                    method_3047: (arg0: unknown) => unknown;
                    method_1255: (arg0: unknown) => unknown;
                };
                field_1582: {
                    mainDraw: () => unknown;
                    method_1131: () => number;
                    method_1382: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_380: () => unknown;
                    method_1374: (arg0: unknown) => unknown;
                    method_1370: (arg0: unknown) => unknown;
                };
                field_3464: { method_2771: (arg0: unknown) => unknown };
                field_2774: typeof MainLogicManager;
                field_1579: { method_1256: () => unknown };
                field_1583: typeof PlayerList;
            },
            arg2: number,
            arg3: number,
            arg4: boolean,
            arg5: {
                // 855 obf: bootstrap.x
                x: number;
                // 855 obf: bootstrap.y
                y: number;
            },
            arg6: boolean,
            arg7: boolean,
            arg8: number,
            arg9: number,
            arg10: number,
            arg11: number,
            arg12: number,
            arg13: number
        ) => void;
        method_2173: () => number;
        method_2174: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2836: () => unknown;
        method_1293: () => number;
        method_2140: () => {
            getOpKey: () => unknown[];
            getOpKeyRepeatCycle: () => unknown;
            getOpKeyDelay: () => Int32Array<ArrayBufferLike>;
            getOpKeyChar: () => unknown[];
            getOpKeyModifiers: () => unknown[];
            getOpKeyRate: () => unknown[];
            setOpKeyRepeatCycle: (arg0: Int32Array) => void;
        };
        getStaticID: () => unknown;
        method_1248: () => unknown;
        method_1257: () => { getOnTargetEnter: () => unknown };
        method_1245: () => unknown;
        method_2131: () => number;
        method_2133: () => number;
        method_1292: () => unknown;
        method_2157: () => string;
        method_2149: () => unknown;
        method_2161: () => unknown;
        method_2162: () => unknown;
    }[],
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8
): void => {
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        if (var2 === undefined || var2 === null) {
            continue;
        }
        if ((method_4890 as ((arg0: typeof var2) => boolean) & typeof method_4890)(var2)) {
            continue;
        }
        const var3 = var2.method_1145();
        const var4 = var2.method_2110();
        const var5 =
            var2 === ComponentDrag.getLayer() ||
            var3 === ComponentType.field_1617 ||
            var2.method_2159() ||
            var2.method_2175() ||
            (
                (method_4883 as ((arg0: typeof var2) => ReturnType<typeof method_4883>) & typeof method_4883)(var2) as {
                    method_2099: () => unknown;
                }
            ).method_2099();
        if (!var5) {
            continue;
        }
        const var6 = arg2 + var2.getCurrentX();
        const var7 = arg3 + var2.getCurrentY();
        let var8 = var6 + var2.getCurrentWidth();
        let var9 = var7 + var2.getCurrentHeight();
        if (var3 === ComponentType.field_711) {
            var8++;
            var9++;
        }
        const var10 = var6 > arg4 ? var6 : arg4;
        const var11 = var7 > arg5 ? var7 : arg5;
        const var12 = var8 < arg6 ? var8 : arg6;
        const var13 = var9 < arg7 ? var9 : arg7;
        const var14 = !(var10 >= var12 || var11 >= var13);
        if (var2 === ComponentDrag.method_1247()) {
            ComponentDrag.method_1276(true);
            ComponentDrag.method_1269(var6, var7);
        }
        if (!var2.opKeyEnabled() && !var14) {
            continue;
        }
        let var15 = false;
        if (var3 === ComponentType.field_1620) {
            var15 =
                var2.method_2238() &&
                var2.method_2138() === 255 &&
                var2.method_2247() < 0 &&
                var2.method_1259() === -1 &&
                !var2.method_2227() &&
                var2.method_2225() === 0;
        }
        const var16 = arg8.x >= var10 && arg8.y >= var11 && arg8.x < var12 && arg8.y < var13;
        let var17 = false;
        if (var16) {
            if (var2.method_2135()) {
                for (let var18 = 0; var18 < field_6084.method_449(); var18++) {
                    const var19 = field_6084.getItem(var18);
                    if ((var19 as { method_1232: () => unknown }).method_1232()) {
                        (var19 as { cancel: () => void }).cancel();
                        (var19 as { method_1234: () => { method_1257: () => { method_2081: (arg0: boolean) => void } } })
                            .method_1234()
                            .method_1257()
                            .method_2081(false);
                    }
                }
                if (ComponentDrag.method_1247() !== null && ComponentDrag.method_1270() === 0) {
                    ComponentDrag.method_1261(null, null);
                    ComponentDrag.method_1262(null);
                }
                if (!field_6050.field_1582.isOpen()) {
                    field_6050.field_1582.method_380();
                }
                field_6078 = false;
            }
            if (var15) {
            }
            if (!field_6087) {
                if (var2.method_2129() >= 0) {
                    field_6099 = var2.method_2129();
                } else if (var2.method_2135()) {
                    field_6099 = -1;
                }
            }
            if (!field_6050.field_1582.isOpen() && !arg0!.method_3264()) {
                (field_6050.field_1582.method_1374 as ((arg0: typeof var2) => void) & typeof field_6050.field_1582.method_1374)(var2);
            }
            if (Mouse.method_220(Mouse.field_426)) {
                var17 = true;
            }
        }
        let var20 = false;
        const var21 = Mouse.method_223();
        if (var21 !== undefined) {
            if (var21.button === Mouse.field_426 && (var21 as { position: { x: number } }).position.x >= var10 && (var21 as { position: { y: number } }).position.y >= var11 && (var21 as { position: { x: number } }).position.x < var12 && (var21 as { position: { y: number } }).position.y < var13) {
                if (var15) {
                    var20 = true;
                } else {
                    var20 = true;
                }
            }
        }
        if (var2.opKeyEnabled() && !field_6050.field_1578.isOpen()) {
            (method_4864 as ((arg0: typeof var2) => void) & typeof method_4864)(var2);
        }
        if (var20) {
            (
                method_4871 as ((arg0_2: typeof var2, arg1: number, arg2: number, arg3: typeof arg0) => ReturnType<typeof method_4871>) &
                    typeof method_4871
            )(var2, var21!.position.x - var6, var21!.position.y - var7, arg0);
        }
        if (var16 && ComponentDrag.method_1247() !== null && ComponentDrag.method_1247() !== var2) {
            if (var2.method_2135()) {
                ComponentDrag.method_1264(null);
            }
            if (((method_4883 as ((arg0: typeof var2) => ReturnType<typeof method_4883>) & typeof method_4883)(var2) as { method_2103: () => unknown; }).method_2103()) {
                ComponentDrag.method_1264(var2);
            }
        }
        if (var2 === ComponentDrag.getLayer()) {
            ComponentDrag.method_1278(true);
            ComponentDrag.method_1265([var6, var7], [var8, var9]);
        }
        (
            var2.method_2176 as ((
                arg0: typeof InterfaceManager,
                arg1: typeof field_6050,
                arg2: number,
                arg3: number,
                arg4: boolean,
                arg5: typeof arg8,
                arg6: boolean,
                arg7: boolean,
                arg8_2: number,
                arg9: number,
                arg10: number,
                arg11: number,
                arg12: number,
                arg13: number
            ) => void) &
                typeof var2.method_2176
        )(InterfaceManager, field_6050, var6, var7, var16, arg8, var20, var17, arg2, arg3, arg4, arg5, arg6, arg7);
        if (var2.method_2159()) {
            (
                method_4865 as ((
                    arg0: typeof var2,
                    arg1: number,
                    arg2: number,
                    arg3: boolean,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: typeof var21
                ) => void) &
                    typeof method_4865
            )(var2, var6, var7, var20, var17, var16, var21);
        }
        if (var3 === ComponentType.field_1617) {
            const var22 = var6 - var2.method_2173();
            const var23 = var7 - var2.method_2174();
            method_4889(arg0, var2, var22, var23, var10, var11, var12, var13, arg8, var16);
        }
    }
};
// 855 obf: bootstrap.ca._own
(InterfaceManager.method_3252 as typeof InterfaceManager.method_3252 | typeof method_4863) = method_4863;

// 855 obf: bootstrap.ca.aN
method_4864 = (arg0) => {
    const var1 = arg0.method_2140();
    const var2 = var1.getOpKey();
    if (var2 === null) {
        return;
    }
    let var3 = var1.getOpKeyRepeatCycle();
    let var4 = var1.getOpKeyDelay();
    if (field_6060 > 0 || Keyboard.method_289() > 0) {
        const var5 = field_6050.field_1322.method_2287();
        const var6 = var1.getOpKeyChar();
        const var7 = var1.getOpKeyModifiers();
        const var8 = var1.getOpKeyRate();
        for (let var9 = 0; var9 < var2.length; var9++) {
            let var10 = false;
            let var11 = false;
            if (var6[var9] > 0) {
                for (let var12 = 0; var12 < field_6060; var12++) {
                    if (var6[var9] == field_6059[var12].keyChar) {
                        var10 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var9] as number) <= var5) {
                            var11 = true;
                        }
                        break;
                    }
                }
            }
            if (!var10 && var2[var9] !== undefined) {
                _ivj: for (let var13 = 0; var13 < var2[var9].length; var13++) {
                    if (Keyboard.isKeyHeld(var2[var9][var13] as number)) {
                        var10 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var9] as number) <= var5) {
                            const var14 = var7[var9][var13];
                            if (var14 != 0) {
                                if (((var14 as number) & field_6067) !== 0 && (Keyboard.method_282() || Keyboard.method_283() || Keyboard.method_284())) {
                                    continue _ivj;
                                }
                                if (((var14 as number) & field_6065) !== 0 && !Keyboard.method_283()) {
                                    continue _ivj;
                                }
                                if (((var14 as number) & field_6064) !== 0 && !Keyboard.method_284()) {
                                    continue _ivj;
                                }
                                if (((var14 as number) & field_6066) !== 0 && !Keyboard.method_282()) {
                                    continue _ivj;
                                }
                            }
                            var11 = true;
                        }
                        break _ivj;
                    }
                }
            }
            if (var11) {
                if (var9 < 10) {
                    (
                        method_4867 as ((
                            arg0_2: typeof arg0,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: number,
                            arg4: string
                        ) => ReturnType<typeof method_4867>) &
                            typeof method_4867
                    )(arg0, arg0.method_1293(), arg0.getStaticID(), var9 + 1, '');
                } else if (var9 === 10) {
                    method_4861();
                    method_4888(arg0, arg0.method_1248());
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

// 855 obf: bootstrap.ca.C
method_4865 = (arg0, arg1: number, arg2: number, arg3: boolean, arg4: boolean, arg5: boolean, arg6): void => {
    let var1: number | string;

    const var2 = arg0.method_1257();
    if (arg5 && field_6056 !== 0 && var2.getOnScrollWheel() !== null) {
        const var3: HookRequest = HookRequest(var2.getOnScrollWheel(), arg0.method_1245(), arg0, undefined, 0, field_6056, true);
        field_6084.method_1502(var3);
    }
    if (ComponentDrag.method_1247() !== null) {
        arg3 = false;
        arg4 = false;
    } else if (field_6050.field_1582.isOpen()) {
        arg3 = false;
        arg4 = false;
        arg5 = false;
    }

    if (var2.method_2058()) {
        if (!var2.method_2082() && arg3) {
            var2.method_2083(true);
            if (var2.getOnClick() !== null) {
                const var4: HookRequest = HookRequest(
                    var2.getOnClick(),
                    arg0.method_1245(),
                    arg0,
                    undefined,
                    arg6.position.x - arg1,
                    arg6.position.y - arg2,
                    true
                );
                field_6084.method_1502(var4);
            }
        }
        if (var2.method_2082() && arg4) {
            if (var2.getOnClickRepeat() !== null) {
                const var5: HookRequest = HookRequest(
                    var2.getOnClickRepeat(),
                    arg0.method_1245(),
                    arg0,
                    undefined,
                    Mouse.method_222().x - arg1,
                    Mouse.method_222().y - arg2,
                    true
                );
                field_6084.method_1502(var5);
            }
        }
        if (var2.method_2082() && !arg4) {
            var2.method_2083(false);
            if (var2.getOnRelease() !== null) {
                const var6: HookRequest = HookRequest(
                    var2.getOnRelease(),
                    arg0.method_1245(),
                    arg0,
                    undefined,
                    Mouse.method_222().x - arg1,
                    Mouse.method_222().y - arg2,
                    true
                );
                field_6086.method_1502(var6);
            }
        }
        if (arg4) {
            if (var2.getOnHold() !== null) {
                const var7: HookRequest = HookRequest(
                    var2.getOnHold(),
                    arg0.method_1245(),
                    arg0,
                    undefined,
                    Mouse.method_222().x - arg1,
                    Mouse.method_222().y - arg2,
                    true
                );
                field_6084.method_1502(var7);
            }
        }
        if (!var2.method_2080() && arg5) {
            var2.method_2081(true);
            if (var2.getOnMouseOver() !== null) {
                const var8: HookRequest = HookRequest(
                    var2.getOnMouseOver(),
                    arg0.method_1245(),
                    arg0,
                    undefined,
                    Mouse.method_222().x - arg1,
                    Mouse.method_222().y - arg2,
                    true
                );
                field_6084.method_1502(var8);
            }
        }
        if (var2.method_2080() && arg5) {
            if (var2.getOnMouseRepeat() !== null) {
                const var9: HookRequest = HookRequest(
                    var2.getOnMouseRepeat(),
                    arg0.method_1245(),
                    arg0,
                    undefined,
                    Mouse.method_222().x - arg1,
                    Mouse.method_222().y - arg2,
                    true
                );
                field_6084.method_1502(var9);
            }
        }
        if (var2.method_2080() && !arg5) {
            var2.method_2081(false);
            if (var2.getOnMouseLeave() !== null) {
                const var10: HookRequest = HookRequest(
                    var2.getOnMouseLeave(),
                    arg0.method_1245(),
                    arg0,
                    undefined,
                    Mouse.method_222().x - arg1,
                    Mouse.method_222().y - arg2,
                    true
                );
                field_6086.method_1502(var10);
            }
        }
    }
    if (var2.getOnTimer() !== null) {
        const var11: HookRequest = HookRequest(var2.getOnTimer(), arg0.method_1245(), arg0);
        field_6085.method_1502(var11);
    }
    const var12 = var2.method_2084();
    if (var2.method_2059()) {
        const var13 = field_6052.method_2092();
        if (var2.getOnVarcTransmit() !== null && var13 > var2.method_2092()) {
            const var14 = var2.getOnVarcTransmitList();
            if (var14 === null || var13 - var2.method_2092() > field_6052.method_3269()) {
                const var15: HookRequest = HookRequest(var2.getOnVarcTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var15);
            } else {
                _ivj: for (let var16 = var2.method_2092(); var16 < var13; var16++) {
                    const var17: unknown = field_6052.method_3274(var16);
                    for (let var18 = 0; var18 < var14.length; var18++) {
                        if (var14[var18] === var17) {
                            const var19: HookRequest = HookRequest(var2.getOnVarcTransmit(), arg0.method_1245(), arg0);
                            field_6084.method_1502(var19);
                            break _ivj;
                        }
                    }
                }
            }
            var2.method_2093(var13);
        }
        const var20 = field_6052.method_2094();
        if (var2.getOnVarcStrTransmit() !== null && var20 > var2.method_2094()) {
            const var21 = var2.getVarcStrTransmitList();
            if (var21 === null || var20 - var2.method_2094() > field_6052.method_3269()) {
                const var22: HookRequest = HookRequest(var2.getOnVarcStrTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var22);
            } else {
                _ivj: for (let var23 = var2.method_2094(); var23 < var20; var23++) {
                    const var24: unknown = field_6052.method_3276(var23);
                    for (let var25 = 0; var25 < var21.length; var25++) {
                        if (var21[var25] === var24) {
                            const var26: HookRequest = HookRequest(var2.getOnVarcStrTransmit(), arg0.method_1245(), arg0);
                            field_6084.method_1502(var26);
                            break _ivj;
                        }
                    }
                }
            }
            var2.method_2095(var20);
        }
        const var27 = field_6052.method_2096();
        if (var2.getOnVarClanTransmit() !== null && var27 > var2.method_2096()) {
            const var28 = var2.getOnVarClanTransmitList();
            if (var28 === null || var27 - var2.method_2096() > field_6052.method_3269()) {
                const var29: HookRequest = HookRequest(var2.getOnVarClanTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var29);
            } else {
                _ivj: for (let var30 = var2.method_2096(); var30 < var27; var30++) {
                    const var31: unknown = field_6052.method_3277(var30);
                    for (let var32 = 0; var32 < var28.length; var32++) {
                        if (var28[var32] === var31) {
                            const var33: HookRequest = HookRequest(var2.getOnVarClanTransmit(), arg0.method_1245(), arg0);
                            field_6084.method_1502(var33);
                            break _ivj;
                        }
                    }
                }
            }
            var2.method_2097(var27);
        }
        const var34 = field_6052.method_2086();
        if (var2.getOnVarTransmit() !== null && var34 > var2.method_2086()) {
            const var35 = var2.getOnVarTransmitList();
            if (var35 === null || var34 - var2.method_2086() > field_6052.method_3269()) {
                const var36: HookRequest = HookRequest(var2.getOnVarTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var36);
            } else {
                _ivj: for (let var37 = var2.method_2086(); var37 < var34; var37++) {
                    const var38: unknown = field_6052.method_3271(var37);
                    for (let var39 = 0; var39 < var35.length; var39++) {
                        if (var35[var39] === var38) {
                            const var40: HookRequest = HookRequest(var2.getOnVarTransmit(), arg0.method_1245(), arg0);
                            field_6084.method_1502(var40);
                            break _ivj;
                        }
                    }
                }
            }
            var2.method_2087(var34);
        }
        if (var2.getOnInvTransmit() !== null) {
            const var41 = field_6052.method_2088();
            const var42 = var2.method_2088();
            if (var41 > var42) {
                if (var2.getOnInvTransmitList() === null || var41 - var42 > field_6052.method_3269()) {
                    const var43: HookRequest = HookRequest(var2.getOnInvTransmit(), arg0.method_1245(), arg0);
                    field_6084.method_1502(var43);
                } else {
                    const var44 = var2.getOnInvTransmitList();
                    _ivj: for (let var45 = var42; var45 < var41; var45++) {
                        const var46 = field_6052.method_3278(var45);
                        for (let var47 = 0; var47 < (var44 as { length: number }).length; var47++) {
                            if ((var44 as unknown[])[var47] === var46) {
                                const var48: HookRequest = HookRequest(var2.getOnInvTransmit(), arg0.method_1245(), arg0);
                                field_6084.method_1502(var48);
                                break _ivj;
                            }
                        }
                    }
                }
                var2.method_2089(var41);
            }
        }
        if (var2.getOnStatTransmit() !== null) {
            const var49 = field_6052.method_2090();
            const var50 = var2.method_2090();
            if (var49 > var50) {
                if (var2.getOnStatTransmitList() === null || var49 - var50 > field_6052.method_3269()) {
                    const var51: HookRequest = HookRequest(var2.getOnStatTransmit(), arg0.method_1245(), arg0);
                    field_6084.method_1502(var51);
                } else {
                    const var52 = var2.getOnStatTransmitList();
                    _ivj: for (let var53 = var50; var53 < var49; var53++) {
                        const var54 = field_6052.method_3280(var53);
                        for (let var55 = 0; var55 < (var52 as { length: number }).length; var55++) {
                            if ((var52 as unknown[])[var55] === var54) {
                                const var56: HookRequest = HookRequest(var2.getOnStatTransmit(), arg0.method_1245(), arg0);
                                field_6084.method_1502(var56);
                                break _ivj;
                            }
                        }
                    }
                }
                var2.method_2091(var49);
            }
        }
        if (var2.getOnChatTransmit() !== null) {
            if (field_6052.method_3281() >= var12) {
                const var57: HookRequest = HookRequest(var2.getOnChatTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var57);
            }
        }
        if (var2.getOnFriendTransmit() !== null) {
            if (field_6052.method_3282() >= var12) {
                const var58: HookRequest = HookRequest(var2.getOnFriendTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var58);
            }
        }
        if (var2.getOnClanTransmit() !== null) {
            if (field_6052.method_3286() >= var12) {
                const var59: HookRequest = HookRequest(var2.getOnClanTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var59);
            }
        }
        if (var2.getOnClanSettingsTransmit() !== null) {
            if (field_6052.method_3288() >= var12) {
                const var60: HookRequest = HookRequest(var2.getOnClanSettingsTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var60);
            }
        }
        if (var2.getOnClanChannelTransmit() !== null) {
            if (field_6052.method_3290() >= var12) {
                const var61: HookRequest = HookRequest(var2.getOnClanChannelTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var61);
            }
        }
        if (var2.getOnStockTransmit() !== null) {
            if (field_6052.method_3292() >= var12) {
                const var62: HookRequest = HookRequest(var2.getOnStockTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var62);
            }
        }
        if (var2.getOnMiscTransmit() !== null) {
            if (field_6052.method_3284() >= var12) {
                const var63: HookRequest = HookRequest(var2.getOnMiscTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var63);
            }
        }
        if (var2.getOnPlayerGroupTransmit() !== null) {
            if (field_6052.method_3294() >= var12) {
                const var64: HookRequest = HookRequest(var2.getOnPlayerGroupTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var64);
            }
        }
        if (var2.getOnPlayerGroupVarpTransmit() !== null) {
            if (field_6052.method_3296() >= var12) {
                const var65: HookRequest = HookRequest(var2.getOnPlayerGroupVarpTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var65);
            }
        }
        if (var2.getOnCameraUpdateTransmit() !== null) {
            if (field_6052.method_3298() >= var12) {
                const var66: HookRequest = HookRequest(var2.getOnCameraUpdateTransmit(), arg0.method_1245(), arg0);
                field_6084.method_1502(var66);
            }
        }
    }
    if (var2.getOnCamFinished() !== null) {
        if (field_6052.method_3299() >= var12) {
            const var67: HookRequest = HookRequest(var2.getOnCamFinished(), arg0.method_1245(), arg0);
            field_6084.method_1502(var67);
        }
    }
    var2.method_2085(field_6052.method_3268());
    if (var2.getOnKey() !== null) {
        for (let var68 = 0; var68 < field_6060; var68++) {
            const var69: HookRequest = HookRequest(
                var2.getOnKey(),
                arg0.method_1245(),
                arg0,
                undefined,
                undefined,
                undefined,
                undefined,
                field_6059[var68].keyCode,
                field_6059[var68].keyChar
            );
            field_6084.method_1502(var69);
        }
    }
    if (var2.getOnGamepadButton() !== null && field_6061 > 0) {
        for (var1 = 0; var1 < field_6061; var1++) {
            const var70 = field_6063[var1];
            const var71: HookRequest = (
                HookRequest as ((
                    arg0_2: unknown,
                    arg1: number,
                    arg2: typeof arg0,
                    arg3: undefined,
                    arg4: undefined,
                    arg5: undefined,
                    arg6: undefined,
                    arg7: undefined,
                    arg8: undefined,
                    arg9: undefined,
                    arg10: undefined,
                    arg11: undefined,
                    arg12: unknown,
                    arg13: unknown
                ) => HookRequest) &
                    typeof HookRequest
            )(
                var2.getOnGamepadButton(),
                arg0.method_1245(),
                arg0,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                var70.value,
                var70.field_496
            );
            field_6084.method_1502(var71);
        }
    }
    if (var2.getOnGamepadButtonHeld() !== null) {
        const var72 = GamepadInput.method_279();
        if (GamepadInput.method_278() !== 0) {
            for (var1 in var72) {
                if (var72[var1] === 1) {
                    const var73: HookRequest = (
                        HookRequest as ((
                            arg0_2: unknown,
                            arg1: number,
                            arg2: typeof arg0,
                            arg3: undefined,
                            arg4: undefined,
                            arg5: undefined,
                            arg6: undefined,
                            arg7: undefined,
                            arg8: undefined,
                            arg9: undefined,
                            arg10: undefined,
                            arg11: undefined,
                            arg12: number,
                            arg13: string
                        ) => HookRequest) &
                            typeof HookRequest
                    )(
                        var2.getOnGamepadButtonHeld(),
                        arg0.method_1245(),
                        arg0,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        1,
                        var1
                    );
                    field_6084.method_1502(var73);
                }
            }
        }
    }
    if (!field_6050.field_2774.method_2388()) {
        if (var2.getOnGamepadTrigger() !== null) {
            const var74 = GamepadInput.method_277();
            for (const var75 in var74 as typeof var74 & Record<string, unknown>) {
                if ((var74 as typeof var74 & Record<string, number>)[var75] > 0) {
                    const var76: HookRequest = (
                        HookRequest as ((
                            arg0_2: unknown,
                            arg1: number,
                            arg2: typeof arg0,
                            arg3: undefined,
                            arg4: undefined,
                            arg5: undefined,
                            arg6: undefined,
                            arg7: undefined,
                            arg8: undefined,
                            arg9: undefined,
                            arg10: undefined,
                            arg11: undefined,
                            arg12: number | undefined,
                            arg13: string
                        ) => HookRequest) &
                            typeof HookRequest
                    )(
                        var2.getOnGamepadTrigger(),
                        arg0.method_1245(),
                        arg0,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        (var74 as typeof var74 & Record<string, number | undefined>)[var75],
                        var75
                    );
                    field_6084.method_1502(var76);
                }
            }
        }
        if (var2.getOnGamepadAxis() !== null) {
            const var77 = GamepadInput.method_276();
            for (const var78 in var77 as typeof var77 & Record<string, unknown>) {
                if (Math.abs((var77 as typeof var77 & Record<string, number>)[var78]) > GamepadInput.field_459) {
                    const var79: HookRequest = (
                        HookRequest as ((
                            arg0_2: unknown,
                            arg1: number,
                            arg2: typeof arg0,
                            arg3: undefined,
                            arg4: undefined,
                            arg5: undefined,
                            arg6: undefined,
                            arg7: undefined,
                            arg8: undefined,
                            arg9: undefined,
                            arg10: undefined,
                            arg11: undefined,
                            arg12: number | undefined,
                            arg13: string
                        ) => HookRequest) &
                            typeof HookRequest
                    )(
                        var2.getOnGamepadAxis(),
                        arg0.method_1245(),
                        arg0,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        (var77 as typeof var77 & Record<string, number | undefined>)[var78],
                        var78
                    );
                    field_6084.method_1502(var79);
                }
            }
        }
    }
};

// 855 obf: bootstrap.ca.q
const method_4891 = (
    arg0: { getInterfaceID: () => unknown } | undefined,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown
): void => {
    const var1 = (
        field_6054.method_1305 as ((arg0: unknown) => { method_93: (arg0: unknown) => void } | null) & typeof field_6054.method_1305
    )(arg0!.getInterfaceID());
    (
        method_4866 as ((
            arg0: unknown,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5_2: typeof arg5,
            arg6_2: typeof arg6
        ) => void) &
            typeof method_4866
    )((var1 as typeof var1 & { getTopLevelComponents: () => unknown }).getTopLevelComponents(), arg1, arg2, arg3, arg4, arg5, arg6);
};
// 855 obf: bootstrap.ca._owo
InterfaceManager.method_3341 = method_4891;

// 855 obf: bootstrap.ca.n
const method_4892 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => {
    const var1 = field_6074[arg0];
    if (var1 === undefined || !(var1 as { method_2680: () => unknown }).method_2680()) {
        return;
    }
    method_4891(var1, arg1, arg2, arg3, arg4, arg5, arg6);
};
// 855 obf: bootstrap.ca._owq
InterfaceManager.method_2843 = method_4892;

// 855 obf: bootstrap.ca.j
method_4866 = (
    arg0: {
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_2155: () => number;
        method_487: (
            arg0: {
                method_1315: () => { field_1921: unknown };
                method_3300: () => unknown;
                field_1634: { method_1317: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_129: {
                    field_1107: { method_485: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_429: () => unknown;
                    method_183: () => unknown;
                    method_1088: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1104: number;
                    field_1105: number;
                    method_184: () => unknown;
                    method_1083: () => unknown;
                    method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1085: () => unknown;
                };
                field_2489: typeof TransmissionManager;
                field_1322: typeof GameStateManager;
                clientParameters: { field_1633: { value: unknown } };
                field_1578: typeof RS2ClientConsole;
                field_3352: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3454: typeof EntityOverlay;
                field_2318: typeof NPCList;
                field_1584: {
                    method_3303: () => number;
                    method_3047: (arg0: unknown) => unknown;
                    method_1255: (arg0: unknown) => unknown;
                };
                field_1582: {
                    mainDraw: () => unknown;
                    method_1131: () => number;
                    method_1382: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_380: () => unknown;
                    method_1374: (arg0: unknown) => unknown;
                    method_1370: (arg0: unknown) => unknown;
                };
                field_3464: { method_2771: (arg0: unknown) => unknown };
                field_2774: typeof MainLogicManager;
                field_1579: { method_1256: () => unknown };
                field_1583: typeof PlayerList;
            },
            arg1: number,
            arg2: number
        ) => unknown;
        drawComponent: (
            arg0: {
                method_3249: () => unknown;
                method_1246: () => InterfaceList;
                method_3304: () => typeof ComponentPool;
                method_3305: () => number;
                method_3306: () => unknown[];
                method_289: () => number;
                method_1286: () => unknown[];
                method_1287: () => number;
                method_3307: () => void;
                method_278: () => number;
                method_3308: () => unknown[];
                method_3259: (arg0: boolean) => void;
                method_3258: () => boolean;
                method_3256: (arg0: boolean) => void;
                method_1288: () => boolean;
                method_3309: () => number;
                method_3310: () => boolean;
                method_3311: () => unknown;
                method_3312: (arg0: number) => undefined;
                method_1251: () => unknown;
                method_1252: (arg0: { getStaticID: unknown; method_1293: unknown }) => void;
                method_3254: (arg0: { pack: unknown }) => void;
                method_3257: () => unknown;
                method_3255: (arg0: boolean) => void;
                method_3313: () => void;
                method_3245: () => boolean;
                method_2415: () => boolean;
                method_3314: (arg0: boolean) => void;
                method_2381: () => unknown;
                method_3250: (arg0: unknown) => void;
                method_3251: () => { x: unknown; y: unknown; w: unknown; field_134: unknown };
                method_3248: () => boolean;
                method_3315: (arg0: boolean) => void;
                method_3316: (arg0: unknown) => void;
                method_1163: () => boolean;
                method_1164: () => number;
                method_1291: () => number;
                method_1289: () => string | null;
                method_3317: (arg0: string | null) => void;
                method_1290: () => null;
                method_3318: (arg0: unknown) => void;
                method_1300: () => number;
                method_1162: () => unknown;
                method_1161: () => unknown;
                method_1160: () => number;
                method_3319: (arg0: number) => void;
                method_3320: (arg0: number) => void;
                method_3321: (arg0: number) => void;
                method_1304: () => number;
                method_1303: () => number;
                method_3322: (arg0: number) => void;
                method_3323: () => number;
                method_3324: (arg0: { method_3195: unknown; method_3197: unknown }) => void;
                method_3325: () => undefined;
                method_3326: () => undefined;
                method_3327: (arg0: boolean) => void;
                method_3328: () => boolean;
                method_1: (arg0: {
                    method_1315: unknown;
                    method_3300: unknown;
                    field_1634: unknown;
                    js5ResourceProvider: unknown;
                    field_129: unknown;
                    field_2489: unknown;
                    field_1322: unknown;
                    clientParameters: unknown;
                    field_1578: unknown;
                    field_3352: unknown;
                    getMainState: unknown;
                    field_3454: unknown;
                    field_2318: unknown;
                    field_1584: unknown;
                    field_1582: unknown;
                    field_3464: unknown;
                    field_2774: unknown;
                    field_1579: unknown;
                    field_1583: unknown;
                }) => void;
                changeMainState: (arg0: number, arg1: number) => void;
                method_124: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3329: (arg0: number) => void;
                method_3330: () => void;
                method_2776: (arg0: unknown) => void;
                method_3331: () => void;
                method_3332: (arg0: number) => undefined;
                method_3333: (arg0: { method_2109: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_3334: (arg0: { getInterfaceID: unknown; method_2109: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3335: (arg0: { method_2109: unknown; method_2904: unknown }, arg1: number) => void;
                method_3336: () => undefined;
                method_1306: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3264: unknown }
                ) => undefined;
                method_3337: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1292: (arg0: { method_1293: unknown; getStaticID: unknown; method_1292: unknown } | undefined) => class_105;
                method_1301: (
                    arg0: { method_1257: unknown; method_2146: unknown; method_1293: unknown; getStaticID: unknown; method_1292: unknown },
                    arg1: unknown
                ) => number;
                method_1302: (arg0: {
                    method_2157: unknown;
                    method_1293: unknown;
                    getStaticID: unknown;
                    method_1292: unknown;
                }) => string | null;
                method_3338: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2827: unknown;
                        getCurrentHeight: unknown;
                        method_2829: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2836: unknown;
                        method_1293: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3339: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2116: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2118: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2124: unknown;
                        method_2126: unknown;
                        getAspectRatioheight: unknown;
                        method_1257: unknown;
                        method_1245: unknown;
                        method_2112: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2114: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3264: unknown }
                ) => void;
                method_3340: (arg0: number) => void;
                method_1250: (
                    arg0: {
                        method_1257: unknown;
                        method_1245: unknown;
                        method_1293: unknown;
                        getStaticID: unknown;
                        method_1259: unknown;
                        method_2131: unknown;
                        method_2133: unknown;
                        method_1292: unknown;
                        method_2157: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_1249: () => undefined;
                method_1855: (arg0: { method_2110: unknown; method_1855: unknown }) => boolean;
                method_3252: (
                    arg0: { method_3264: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3341: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2843: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2842: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3342: () => unknown;
                method_3343: () => number;
                method_3344: () => number;
                method_2897: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2898: () => { texture: unknown; width: unknown; height: unknown; field_145: unknown; field_147: unknown };
                method_1254: (
                    arg0: {
                        method_1257: unknown;
                        method_1245: unknown;
                        method_2161: unknown;
                        method_2162: unknown;
                        method_1259: unknown;
                        method_1293: unknown;
                        getStaticID: unknown;
                        method_1292: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3345: (
                    arg0: { method_2149: unknown; method_1293: unknown; getStaticID: unknown; method_1292: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_1253: () => undefined;
                method_3346: () => void;
            },
            arg1: {
                method_1315: () => { field_1921: unknown };
                method_3300: () => unknown;
                field_1634: { method_1317: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_129: {
                    field_1107: { method_485: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_429: () => unknown;
                    method_183: () => unknown;
                    method_1088: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1104: number;
                    field_1105: number;
                    method_184: () => unknown;
                    method_1083: () => unknown;
                    method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1085: () => unknown;
                };
                field_2489: typeof TransmissionManager;
                field_1322: typeof GameStateManager;
                clientParameters: { field_1633: { value: unknown } };
                field_1578: typeof RS2ClientConsole;
                field_3352: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3454: typeof EntityOverlay;
                field_2318: typeof NPCList;
                field_1584: {
                    method_3303: () => number;
                    method_3047: (arg0: unknown) => unknown;
                    method_1255: (arg0: unknown) => unknown;
                };
                field_1582: {
                    mainDraw: () => unknown;
                    method_1131: () => number;
                    method_1382: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_380: () => unknown;
                    method_1374: (arg0: unknown) => unknown;
                    method_1370: (arg0: unknown) => unknown;
                };
                field_3464: { method_2771: (arg0: unknown) => unknown };
                field_2774: typeof MainLogicManager;
                field_1579: { method_1256: () => unknown };
                field_1583: typeof PlayerList;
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
    field_6050.field_129.method_183();
    field_6050.field_129.method_1088(arg3, arg4, arg5, arg6);
    if (field_6050.field_129.field_1104 <= 0 || field_6050.field_129.field_1105 <= 0) {
        field_6050.field_129.method_184();
        return;
    }
    const var1 = ComponentDrag.method_1247();
    for (let var2 = 0; var2 < arg0.length; var2++) {
        const var3 = arg0[var2];
        if (var3 === undefined || var3 === null) {
            continue;
        }
        if ((method_4890 as ((arg0: typeof var3) => boolean) & typeof method_4890)(var3) && !(isWideLoginFooter as ((arg0: typeof var3, arg1: unknown) => boolean) & typeof isWideLoginFooter)(var3, (field_6050.field_1322.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_3301: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => number }).getLoginInterface())) {
            continue;
        }
        let var4 = arg1 + var3.getCurrentX();
        let var5 = arg2 + var3.getCurrentY();
        if (var1 === var3) {
            const var6 = var3.method_2155();
            if (var6 === DragRenderBehaviour.field_2365 || var6 === DragRenderBehaviour.field_2367 || (((method_4883 as ((arg0: typeof var1) => ReturnType<typeof method_4883>) & typeof method_4883)(var1) as { method_2104: () => unknown; }).method_2104() && var6 !== DragRenderBehaviour.field_2368)) {
                if (!ComponentDrag.method_1279()) {
                    ComponentDrag.method_1280(true);
                    ComponentDrag.method_1282(arg1, arg2);
                    continue;
                }
            }
            if (ComponentDrag.method_1273() && ComponentDrag.method_1277() && var6 !== DragRenderBehaviour.field_2368) {
                const var7 = method_4873();
                var4 = var7[0];
                var5 = var7[1];
            }
        }
        if ((var3.method_487 as ((arg0: typeof field_6050, arg1: number, arg2: number) => ReturnType<typeof var3.method_487>) & typeof var3.method_487)(field_6050, var4, var5)) {
            (
                var3.drawComponent as ((arg0: typeof InterfaceManager, arg1: typeof field_6050, arg2: number, arg3: number) => void) &
                    typeof var3.drawComponent
            )(InterfaceManager, field_6050, var4, var5);
        }
    }
    field_6050.field_129.method_184();
};
// 855 obf: bootstrap.ca._owr
(InterfaceManager.method_2842 as typeof InterfaceManager.method_2842 | typeof method_4866) = method_4866;
// 855 obf: bootstrap.ca.ac
let field_6107: Framebuffer;

// 855 obf: bootstrap.ca._ows
InterfaceManager.method_3342 = () => {
    return field_6107;
};
// 855 obf: bootstrap.ca.aa
let field_6108: number;

// 855 obf: bootstrap.ca._owu
InterfaceManager.method_3343 = (): number => {
    return field_6108;
};
// 855 obf: bootstrap.ca.br
let field_6109: number;

// 855 obf: bootstrap.ca._oww
InterfaceManager.method_3344 = (): number => {
    return field_6109;
};

// 855 obf: bootstrap.ca.g
const method_4893 = (arg0: number, arg1: number, arg2: unknown): void => {
    field_6050.field_129.field_1107.method_485();
    field_6050.field_129.method_1083();
    field_6108 = arg0;
    field_6109 = arg1;
    if (field_6107 === undefined || field_6107.getWidth() < field_6108 || field_6107.getHeight() < field_6109) {
        if (field_6107 !== undefined) {
            field_6107.method_91();
        }
        field_6107 = field_6050.field_129.method_180(
            Math.max(field_6107 === undefined ? 0 : field_6107.getWidth(), field_6108),
            Math.max(field_6107 === undefined ? 0 : field_6107.getHeight(), field_6109),
            true,
            false,
            false
        );
        field_6107.method_90();
    }
    field_6050.field_129.bindOnscreenFramebuffer(field_6107);
    EffectManager.method_754(arg2 as EffectState);
    field_6050.field_129.method_203(0, 0, field_6108, field_6109);
    field_6050.field_129.method_185(0, 0, field_6108, field_6109);
    field_6050.field_129.gl.clear(field_6050.field_129.gl.DEPTH_BUFFER_BIT | field_6050.field_129.gl.COLOR_BUFFER_BIT);
};
// 855 obf: bootstrap.ca._owy
InterfaceManager.method_2897 = method_4893;
// 855 obf: bootstrap.ca.e
const field_6110 = {
    // 855 obf: bootstrap.ca.texture
    texture: undefined,
    // 855 obf: bootstrap.ca.width
    width: undefined as number | undefined,
    // 855 obf: bootstrap.ca.height
    height: undefined as number | undefined,
    // 855 obf: bootstrap.ca._gil
    field_145: undefined as number | undefined,
    // 855 obf: bootstrap.ca._gin
    field_147: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_145: number; field_147: number };

// 855 obf: bootstrap.ca._oxa
InterfaceManager.method_2898 = () => {
    field_6050.field_129.bindOnscreenFramebuffer(null);
    field_6050.field_129.method_1085();
    (
        EffectManager.method_754 as ((arg0: null) => void) & typeof EffectManager.method_754 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_754)
    )(EffectManager.method_752());
    field_6110.texture = field_6107.method_428();
    field_6110.width = field_6108;
    field_6110.height = field_6109;
    field_6110.field_145 = field_6108 / field_6107.getWidth();
    field_6110.field_147 = field_6109 / field_6107.getHeight();
    return field_6110;
};

// 855 obf: bootstrap.ca._oxc
Object.defineProperty(InterfaceManager, 'method_1254', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 855 obf: bootstrap._hoe
            method_1257: () => { getOnOp: () => unknown };

            // 855 obf: bootstrap._gfi
            method_1245: () => number;

            // 855 obf: bootstrap._hoh
            method_2161: () => unknown;

            // 855 obf: bootstrap._hoi
            method_2162: () => unknown;

            // 855 obf: bootstrap._hoy
            method_1259: () => number;

            // 855 obf: bootstrap._hkc
            method_1293: () => number;

            // 855 obf: bootstrap._hke
            getStaticID: () => number;

            // 855 obf: bootstrap._hmr
            method_1292: () => class_105 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => {
        if (arg0 === null) {
            return;
        }
        const var1 = arg0.method_1257();
        if (var1 !== undefined && var1.getOnOp() !== null) {
            const var2 = HookRequest(
                var1.getOnOp(),
                arg0.method_1245(),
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
            field_6050.field_1584.method_1255(var2);
        }
        if (!(method_4883(arg0) as { method_1299: (arg0: number) => unknown }).method_1299(arg3 - 1)) {
            return;
        }
        const var3 = field_6050.field_1579.method_1256();
        if (var3 === undefined) {
            return;
        }
        if (arg0.method_2161() !== undefined) {
            (
                method_4869 as ((
                    arg0: typeof var3,
                    arg1_2: number,
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown,
                    arg5: unknown
                ) => void) &
                    typeof method_4869
            )(var3, arg3, arg1, arg2, arg0.method_2161(), arg0.method_2162());
        } else if (arg3 === 1) {
            (
                method_4868 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1435: number; field_1436: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4868
            )(var3, ClientProt.field_1449, arg1, arg2, arg0.method_1259());
        } else if (arg3 === 2) {
            (
                method_4868 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1435: number; field_1436: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4868
            )(var3, ClientProt.field_1450, arg1, arg2, arg0.method_1259());
        } else if (arg3 === 3) {
            (
                method_4868 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1435: number; field_1436: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4868
            )(var3, ClientProt.field_1451, arg1, arg2, arg0.method_1259());
        } else if (arg3 === 4) {
            (
                method_4868 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1435: number; field_1436: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4868
            )(var3, ClientProt.field_1452, arg1, arg2, arg0.method_1259());
        } else if (arg3 === 5) {
            (
                method_4868 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1435: number; field_1436: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4868
            )(var3, ClientProt.field_1453, arg1, arg2, arg0.method_1259());
        } else if (arg3 === 6) {
            (
                method_4868 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1435: number; field_1436: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4868
            )(var3, ClientProt.field_1454, arg1, arg2, arg0.method_1259());
        } else if (arg3 === 7) {
            (
                method_4868 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1435: number; field_1436: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4868
            )(var3, ClientProt.field_1455, arg1, arg2, arg0.method_1259());
        } else if (arg3 === 8) {
            (
                method_4868 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1435: number; field_1436: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4868
            )(var3, ClientProt.field_1456, arg1, arg2, arg0.method_1259());
        } else if (arg3 === 9) {
            (
                method_4868 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1435: number; field_1436: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4868
            )(var3, ClientProt.field_1457, arg1, arg2, arg0.method_1259());
        } else if (arg3 === 10) {
            (
                method_4868 as ((
                    arg0: typeof var3,
                    arg1_2: { field_1435: number; field_1436: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_4868
            )(var3, ClientProt.field_1458, arg1, arg2, arg0.method_1259());
        }
    }
});
// 855 obf: bootstrap.ca.a
method_4867 = InterfaceManager.method_1254;

// 855 obf: bootstrap.ca.aP
method_4868 = (arg0, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
    const var1 = arg0.method_1157(arg1);
    var1.packet.method_178(arg4);
    var1.packet.method_684(arg3);
    var1.packet.method_188(arg2);
    arg0.method_1156(var1);
};

// 855 obf: bootstrap.ca.aM
method_4869 = (arg0, arg1: number, arg2: unknown, arg3: unknown, arg4, arg5: unknown): void => {
    const var1 = arg0.method_1157(ClientProt.field_1538);
    var1.packet.method_179(7 + arg4.length + 1 + 1);
    var1.packet.method_685(arg3);
    var1.packet.method_701(arg2);
    var1.packet.method_676(arg1);
    var1.packet.method_675(arg5);
    var1.packet.method_643(arg4);
    arg0.method_1156(var1);
};

// 855 obf: bootstrap.ca.aX
method_4870 = (): void => {
    const var1 = field_6050.field_1579.method_1256();
    const var2 = var1.method_1157(ClientProt.field_1499);
    const var3 = field_6077.pack();
    (var2 as { packet: { method_701: (arg0: unknown) => void } }).packet.method_701(var3);
    var1.method_1156(var2 as { packet: unknown });
};

// 855 obf: bootstrap.ca._oxe
InterfaceManager.method_3345 = (arg0, arg1: number, arg2: number, arg3: { method_3264: () => unknown } | null) => {
    if (ComponentDrag.method_1247() !== null || field_6050.field_1582.isOpen()) {
        return;
    }
    if (arg0 === null) {
        return;
    }
    const var1 = method_4883(arg0);
    if ((var1 as { method_2102: () => number }).method_2102() === 0 && !(var1 as { method_2104: () => unknown }).method_2104() && arg0.method_2149() === null) {
        return;
    }
    ComponentDrag.method_1261(arg0, arg3);
    let var2 = method_4874();
    if (var2 === null) {
        var2 = arg0.method_2149();
    }
    ComponentDrag.method_1262(var2);
    ComponentDrag.method_1267(arg1, arg2);
    ComponentDrag.method_1271(0);
    ComponentDrag.method_1274(false);
};
// 855 obf: bootstrap.ca.bA
method_4871 = InterfaceManager.method_3345;

// 855 obf: bootstrap.ca.aA
method_4872 = () => {
    const var1 = ComponentDrag.method_1247();
    ComponentDrag.method_1272();
    if (!ComponentDrag.method_1275() || !ComponentDrag.method_1277()) {
        if (ComponentDrag.method_1270() > 1) {
            ComponentDrag.method_1261(null, null);
            ComponentDrag.method_1262(null);
        }
        return;
    }
    const var2 = method_4873();
    let var3: number;
    let var4: number;
    if (ComponentDrag.method_1283()) {
        var3 = var2[0];
        var4 = var2[1];
    } else {
        const var5 = (ComponentDrag.getBounds() as { method_923: () => unknown }).method_923();
        var3 = var2[0] - (var5 as number[])[0] + (ComponentDrag.getLayer() as { method_2173: () => number }).method_2173();
        var4 = var2[1] - (var5 as number[])[1] + (ComponentDrag.getLayer() as { method_2174: () => number }).method_2174();
    }
    if (!Mouse.method_221()) {
        if (ComponentDrag.method_1273()) {
            method_4861();
            const var6: HookProperties = (var1 as { method_1257: () => HookProperties }).method_1257();
            let var7 = null;
            if (var6 !== undefined) {
                var7 = var6.getOnDragComplete();
            }
            if (var7 !== null) {
                let var8 = ComponentDrag.method_1263();
                const var9 = method_4874();
                let var10 = var8;
                let var11 = false;
                while (
                    var10 !== undefined &&
                    var10 !== null &&
                    var9 != null &&
                    (var10 as { method_2109: () => number }).method_2109() !== -1 &&
                    var9 !== ComponentDrag.method_1284()
                ) {
                    if ((var10 as { method_1293: () => unknown }).method_1293() === (var9 as typeof var9 & { method_1293: () => unknown }).method_1293()) {
                        var11 = true;
                        break;
                    }
                    var10 = (
                        field_6054.getStaticComponent as ((
                            arg0: unknown,
                            arg1: unknown
                        ) => ReturnType<typeof field_6054.getStaticComponent>) &
                            typeof field_6054.getStaticComponent
                    )((var10 as { method_2109: () => unknown }).method_2109(), (var10 as { getLayerID: () => unknown }).getLayerID());
                }
                if (var10 !== undefined && var9 !== undefined && var9 !== ComponentDrag.method_1284() && !var11) {
                    var8 = undefined;
                }
                const var12: HookRequest = HookRequest(
                    var7,
                    (var1 as { method_1245: () => number }).method_1245(),
                    var1,
                    var8,
                    var3,
                    var4,
                    true
                );
                field_6050.field_1584.method_1255(var12);
            }
            if (ComponentDrag.method_1263() !== null && method_4874() !== null) {
                method_4875();
            }
        } else {
            const var13 = ComponentDrag.method_1266();
            const var14: number[] = ComponentDrag.method_1268();
            field_6050.field_1582.method_1370({
                x: (var13[0] as number) + var14[0],
                y: (var13[1] as number) + var14[1]
            });
        }
        ComponentDrag.method_1261(null, null);
        ComponentDrag.method_1262(null);
    } else {
        if (ComponentDrag.method_1270() > (var1 as { method_2153: () => number }).method_2153()) {
            const var15: number[] = ComponentDrag.method_1268();
            const var16 = var2[0] - var15[0];
            const var17 = var2[1] - var15[1];
            const var18 = (var1 as { method_2151: () => unknown }).method_2151();
            if (var16 > (var18 as number) || var16 < -(var18 as number) || var17 > (var18 as number) || var17 < -(var18 as number)) {
                ComponentDrag.method_1274(true);
            }
        }
        const var19: HookProperties = (var1 as { method_1257: () => HookProperties }).method_1257();
        let var20 = null;
        if (var19 !== undefined) {
            var20 = var19.getOnDrag();
        }
        if (var20 !== null && ComponentDrag.method_1273()) {
            const var21: HookRequest = HookRequest(
                var20,
                (var1 as { method_1245: () => number }).method_1245(),
                var1,
                undefined,
                var3,
                var4,
                true
            );
            field_6050.field_1584.method_1255(var21);
        }
    }
};

// 855 obf: bootstrap.ca.aE
method_4873 = () => {
    const var1 = ComponentDrag.method_1247();
    const var2 = Mouse.method_222();
    const var3 = ComponentDrag.method_1266();
    const var4 = [var2.x - (var3[0] as number), var2.y - (var3[1] as number)];
    const var5 = ComponentDrag.getBounds();
    const var6 = (var5 as { method_923: () => unknown }).method_923();
    const var7 = (var5 as { method_924: () => unknown }).method_924();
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

// 855 obf: bootstrap.ca.bf
method_4874 = () => {
    let var1 = ComponentDrag.method_1247();
    const var2 = (method_4883 as ((arg0: typeof var1) => ReturnType<typeof method_4883>) & typeof method_4883)(var1);
    if ((var2 as { method_2104: () => unknown }).method_2104()) {
        return ComponentDrag.method_1284();
    }
    const var3 = (var2 as { method_2102: () => unknown }).method_2102();
    if (var3 === 0) {
        return null;
    }
    for (let var4 = 0; var4 < (var3 as number); var4++) {
        var1 = (
            method_4881 as ((arg0: typeof var1, arg1: null) => ReturnType<typeof method_4881>) & typeof method_4881 as ((
                arg0: typeof var1,
                arg1: unknown
            ) => unknown) &
                (((arg0: typeof var1, arg1: null) => ReturnType<typeof method_4881>) & typeof method_4881)
        )(var1, ComponentDrag.method_1260());
        if (var1 === null || var1 === undefined) {
            return ComponentDrag.method_1284();
        }
    }
    return var1;
};

// 855 obf: bootstrap.ca._oxf
Object.defineProperty(InterfaceManager, 'method_1253', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        if (field_6076 === null) {
            return;
        }
        const var1 = field_6050.field_1579.method_1256();
        const var2 = var1.method_1157(ClientProt.field_1491);
        (var2 as { packet: { method_683: (arg0: unknown) => void } }).packet.method_683(field_6076.getStaticID());
        (var2 as { packet: { method_701: (arg0: unknown) => void } }).packet.method_701(field_6076.method_1293());
        var1.method_1156(var2 as { packet: unknown });
    }
});

// 855 obf: bootstrap.ca._oxh
InterfaceManager.method_3346 = (): void => {
    const var1 = ComponentDrag.method_1247();
    const var2 = ComponentDrag.method_1263();
    if (var1 === null || var2 === null) {
        throw new Error('1465 ');
    }
    const var3 = field_6050.field_1579.method_1256();
    const var4 = var3.method_1157(ClientProt.field_1448);
    (var4 as { packet: { method_178: (arg0: unknown) => void } }).packet.method_178((var1 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { method_188: (arg0: unknown) => void } }).packet.method_188((var2 as { method_1293: () => unknown }).method_1293());
    (var4 as { packet: { method_683: (arg0: unknown) => void } }).packet.method_683((var1 as { method_1259: () => unknown }).method_1259());
    (var4 as { packet: { method_702: (arg0: unknown) => void } }).packet.method_702((var1 as { method_1293: () => unknown }).method_1293());
    (var4 as { packet: { method_683: (arg0: unknown) => void } }).packet.method_683((var2 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { method_683: (arg0: unknown) => void } }).packet.method_683((var2 as { method_1259: () => unknown }).method_1259());
    var3.method_1156(var4 as { packet: unknown });
};
// 855 obf: bootstrap.ca.bo
method_4875 = InterfaceManager.method_3346;
