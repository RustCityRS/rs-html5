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
import type { EffectState } from '../../graphics/runetek7/effects/EffectState';
import type { MiniMap } from '../../game/runetek5/scene/minimap/MiniMap';
import type { Framebuffer } from '../../hal/render/rendertargets/Framebuffer';
import type { HookProperties } from '../../game/runetek5/config/iftype/componentproperties/HookProperties';
import type { class_35 } from '../../unidentified/class_35';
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
import { class_69 } from '../../unidentified/class_69';
import { class_76 } from '../../unidentified/class_76';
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

// 831 obf: bootstrap.bud.aj
let method_5152: (arg0: number) => void;
// 831 obf: bootstrap.bud.aY
let method_5153: () => void;
// 831 obf: bootstrap.bud.a2
let method_5154: (arg0: number, arg1: unknown) => unknown;
// 831 obf: bootstrap.bud.ad
let method_5155: (arg0: unknown, arg1: unknown) => unknown;
// 831 obf: bootstrap.bud.ac
let method_5156: () => void;
// 831 obf: bootstrap.bud.aR
let method_5157: () => void;
// 831 obf: bootstrap.bud.aO
let method_5158: (arg0: boolean) => void;
// 831 obf: bootstrap.bud.aP
let method_5159: () => void;
// 831 obf: bootstrap.bud.ab
let method_5160: (arg0: number) => undefined;
// 831 obf: bootstrap.bud.U
let method_5161: (
    arg0:
        | {
              // 831 obf: bootstrap._hlj
              getInterfaceID: () => number;

              // 831 obf: bootstrap._hls
              method_1908: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
) => void;
// 831 obf: bootstrap.bud.aS
let method_5162: (arg0: number) => void;
// 831 obf: bootstrap.bud.av
let method_5163: (arg0: boolean) => void;
// 831 obf: bootstrap.bud.G
let method_5164: (
    arg0: {
        // 831 obf: bootstrap._lkb
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 831 obf: bootstrap.bud.bm
let method_5165: (
    arg0: {
        method_1163: () => number;
        getCurrentWidth: () => number;
        method_2606: () => number;
        getCurrentHeight: () => number;
        method_2608: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2320: () => unknown;
        method_1735: () => number;
    }[],
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 831 obf: bootstrap.bud.Z
let method_5166: (
    arg0: {
        getCurrentWidth: () => unknown;
        getCurrentHeight: () => unknown;
        method_2240: () => number;
        setCurrentWidth: (arg0: unknown) => void;
        getDataWidth: () => unknown;
        method_2242: () => number;
        setCurrentHeight: (arg0: unknown) => void;
        getDataHeight: () => unknown;
        method_2248: () => number;
        method_2250: () => number;
        getAspectRatioheight: () => number;
        method_2290: () => { getOnResize: () => unknown };
        method_2233: () => number;
    },
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 831 obf: bootstrap.bud.b
let method_5167: (
    arg0: {
        method_2236: () => number;
        setCurrentX: (arg0: number) => void;
        getDataX: () => number;
        getCurrentWidth: () => number;
        method_2238: () => number;
        setCurrentY: (arg0: number) => void;
        getDataY: () => number;
        getCurrentHeight: () => number;
    },
    arg1: number,
    arg2: number
) => void;
// 831 obf: bootstrap.bud.e
let method_5168: () => void;
// 831 obf: bootstrap.bud.bj
let method_5169: (arg0: number, arg1: number) => boolean;
// 831 obf: bootstrap.bud.at
let method_5170: (
    arg0: {
        method_1163: () => number;
        method_2320: () => unknown;
        method_1735: () => number;
        method_2290: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
        method_2233: () => number;
        getStaticID: () => number;
        getParentLayerID: () => unknown;
    }[],
    arg1: number
) => void;
// 831 obf: bootstrap.bud.B
let method_5171: () => undefined;
// 831 obf: bootstrap.bud.A
let method_5172: () => void;
// 831 obf: bootstrap.bud.aK
let method_5173: (arg0: {
    method_2266: () => {
        getOpKey: () => unknown[][];
        getOpKeyRepeatCycle: () => unknown;
        getOpKeyDelay: () => unknown;
        getOpKeyChar: () => number[];
        getOpKeyModifiers: () => unknown[][];
        getOpKeyRate: () => number[];
        setOpKeyRepeatCycle: (arg0: Int32Array) => void;
    };
    method_1735: () => number;
    getStaticID: () => number;
    method_2268: () => string;
    method_2290: () => { getOnTargetEnter: () => unknown };
    method_2233: () => number;
    method_2303: () => number;
    method_2256: () => number;
    method_2258: () => number;
    method_2265: () => class_69 | undefined;
    method_2287: () => string;
    method_2292: () => unknown;
    method_2293: () => unknown;
}) => void;
// 831 obf: bootstrap.bud.q
let method_5174: (
    arg0: {
        method_2290: () => {
            getOnScrollWheel: () => unknown;
            method_2188: () => boolean;
            method_2213: () => boolean;
            method_2214: (arg0: boolean) => void;
            getOnClick: () => unknown;
            getOnClickRepeat: () => unknown;
            getOnRelease: () => unknown;
            getOnHold: () => unknown;
            method_2211: () => boolean;
            method_2212: (arg0: boolean) => void;
            getOnMouseOver: () => unknown;
            getOnMouseRepeat: () => unknown;
            getOnMouseLeave: () => unknown;
            getOnTimer: () => unknown;
            method_2215: () => number;
            method_2189: () => boolean;
            getOnVarcTransmit: () => unknown;
            method_2223: () => number;
            getOnVarcTransmitList: () => unknown[];
            method_2224: (arg0: number) => void;
            getOnVarcStrTransmit: () => unknown;
            method_2225: () => number;
            getVarcStrTransmitList: () => unknown[];
            method_2226: (arg0: number) => void;
            getOnVarClanTransmit: () => unknown;
            method_2227: () => number;
            getOnVarClanTransmitList: () => unknown[];
            method_2228: (arg0: number) => void;
            getOnVarTransmit: () => unknown;
            method_2217: () => number;
            getOnVarTransmitList: () => unknown[];
            method_2218: (arg0: number) => void;
            getOnInvTransmit: () => unknown;
            method_2219: () => number;
            getOnInvTransmitList: () => unknown;
            method_2220: (arg0: number) => void;
            getOnStatTransmit: () => unknown;
            method_2221: () => number;
            getOnStatTransmitList: () => unknown;
            method_2222: (arg0: number) => void;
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
            method_2216: (arg0: number) => void;
            getOnKey: () => unknown;
            getOnGamepadButton: () => unknown;
            getOnGamepadButtonHeld: () => unknown;
            getOnGamepadTrigger: () => unknown;
            getOnGamepadAxis: () => unknown;
        };
        method_2233: () => number;
    },
    arg1: number,
    arg2: number,
    arg3: boolean,
    arg4: boolean,
    arg5: boolean,
    arg6: {
        // 831 obf: bootstrap.position
        position: { x: number; y: number };
    }
) => void;
// 831 obf: bootstrap.bud.t
let method_5175: (
    arg0: {
        method_2252: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_2285: () => number;
        method_1080: (
            arg0: {
                method_2743: () => { field_1897: unknown };
                method_3929: () => unknown;
                field_1946: { method_1483: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_936: {
                    field_1543: { method_844: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_478: () => unknown;
                    method_764: () => unknown;
                    method_1117: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1540: number;
                    field_1541: number;
                    method_765: () => unknown;
                    method_1112: () => unknown;
                    method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1114: () => unknown;
                };
                field_2485: typeof TransmissionManager;
                field_2119: typeof GameStateManager;
                clientParameters: { field_2699: { value: unknown } };
                field_4056: { method_434: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_4062: { method_434: () => unknown; mainDraw: () => unknown };
                getMainState: () => number;
                field_4055: { method_434: (arg0: unknown) => unknown };
                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                field_2256: {
                    method_3930: () => number;
                    method_1814: (arg0: unknown) => unknown;
                    method_2947: (arg0: unknown) => unknown;
                };
                field_3685: {
                    mainDraw: () => unknown;
                    method_3715: () => number;
                    method_3760: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_154: () => unknown;
                    method_3756: (arg0: unknown) => unknown;
                    method_3752: (arg0: unknown) => unknown;
                };
                field_4236: { method_2175: (arg0: unknown) => unknown };
                field_2255: { method_3070: () => unknown };
                field_3318: { method_2754: () => unknown };
                field_2178: { getFirst: () => unknown; getNext: () => unknown };
            },
            arg1: number,
            arg2: number
        ) => unknown;
        method_2307: (
            arg0: {
                method_3637: () => unknown;
                method_1807: () => InterfaceList;
                method_2311: () => typeof ComponentPool;
                method_3694: () => number;
                method_3888: () => unknown[];
                method_69: () => number;
                method_3692: () => unknown[];
                method_3693: () => number;
                method_3691: () => void;
                method_99: () => number;
                method_3931: () => unknown[];
                method_3932: () => number;
                method_3933: () => boolean;
                method_3934: () => unknown;
                method_2355: (arg0: number) => undefined;
                method_2312: () => unknown;
                method_2313: (arg0: { method_1735: unknown; getStaticID: unknown }) => void;
                method_3642: (arg0: { pack: unknown } | undefined) => void;
                method_2777: () => void;
                method_3927: () => boolean;
                method_3082: () => boolean;
                method_3935: (arg0: boolean) => void;
                method_3067: () => unknown;
                method_3638: (arg0: unknown) => void;
                method_2807: () => { x: unknown; y: unknown; w: unknown; field_1253: unknown };
                method_3636: () => boolean;
                method_3936: (arg0: boolean) => void;
                method_2358: (arg0: unknown) => void;
                method_2359: () => boolean;
                method_3723: () => number;
                method_3729: () => number;
                method_3727: () => string | null;
                method_3937: (arg0: string | null) => void;
                method_3728: () => null;
                method_3938: (arg0: unknown) => void;
                method_3730: () => number;
                method_2944: () => unknown;
                method_2945: () => unknown;
                method_2946: () => number;
                method_2750: (arg0: number) => void;
                method_2751: (arg0: number) => void;
                method_2748: (arg0: number) => void;
                method_3734: () => number;
                method_3733: () => number;
                method_2749: (arg0: number) => void;
                method_2357: () => number;
                method_3939: (arg0: { method_2863: unknown; method_2865: unknown }) => void;
                method_3940: () => undefined;
                method_3941: () => undefined;
                method_3942: (arg0: boolean) => void;
                method_3943: () => boolean;
                method_21: (arg0: {
                    method_2743: unknown;
                    method_3929: unknown;
                    field_1946: unknown;
                    js5ResourceProvider: unknown;
                    field_936: unknown;
                    field_2485: unknown;
                    field_2119: unknown;
                    clientParameters: unknown;
                    field_4056: unknown;
                    field_4062: unknown;
                    getMainState: unknown;
                    field_4055: unknown;
                    field_2177: unknown;
                    field_2256: unknown;
                    field_3685: unknown;
                    field_4236: unknown;
                    field_2255: unknown;
                    field_3318: unknown;
                    field_2178: unknown;
                }) => void;
                method_1898: (arg0: number, arg1: number) => void;
                method_434: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3944: (arg0: number) => void;
                method_3945: () => void;
                method_1808: (arg0: unknown) => void;
                method_3946: () => void;
                method_3947: (arg0: number) => undefined;
                method_2354: (arg0: { method_1908: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_2356: (arg0: { getInterfaceID: unknown; method_1908: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3948: (arg0: { method_1908: unknown; method_1909: unknown }, arg1: number) => void;
                method_2353: () => undefined;
                method_2315: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3644: unknown }
                ) => undefined;
                method_3949: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2265: (arg0: { method_1735: unknown; getStaticID: unknown; method_2265: unknown } | undefined) => class_69;
                method_3731: (
                    arg0: { method_2290: unknown; method_2275: unknown; method_1735: unknown; getStaticID: unknown; method_2265: unknown },
                    arg1: unknown
                ) => number;
                method_3732: (arg0: {
                    method_2287: unknown;
                    method_1735: unknown;
                    getStaticID: unknown;
                    method_2265: unknown;
                }) => string | null;
                method_3950: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2606: unknown;
                        getCurrentHeight: unknown;
                        method_2608: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2320: unknown;
                        method_1735: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3951: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2240: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2242: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2248: unknown;
                        method_2250: unknown;
                        getAspectRatioheight: unknown;
                        method_2290: unknown;
                        method_2233: unknown;
                        method_2236: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2238: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3644: unknown }
                ) => void;
                method_3952: (arg0: number) => void;
                method_2942: (
                    arg0: {
                        method_2290: unknown;
                        method_2233: unknown;
                        method_1735: unknown;
                        getStaticID: unknown;
                        method_2303: unknown;
                        method_2256: unknown;
                        method_2258: unknown;
                        method_2265: unknown;
                        method_2287: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2360: () => undefined;
                method_3639: (
                    arg0: { method_3644: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3953: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_3283: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3282: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3954: () => unknown;
                method_3955: () => number;
                method_3956: () => number;
                method_2931: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2932: () => { texture: unknown; width: unknown; height: unknown; field_1096: unknown; field_1097: unknown };
                method_2943: (
                    arg0: {
                        method_2290: unknown;
                        method_2233: unknown;
                        method_2292: unknown;
                        method_2293: unknown;
                        method_2303: unknown;
                        method_1735: unknown;
                        getStaticID: unknown;
                        method_2265: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3957: (
                    arg0: { method_2279: unknown; method_1735: unknown; getStaticID: unknown; method_2265: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2314: () => undefined;
                method_3958: () => void;
            },
            arg1: {
                method_2743: () => { field_1897: unknown };
                method_3929: () => unknown;
                field_1946: { method_1483: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_936: {
                    field_1543: { method_844: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_478: () => unknown;
                    method_764: () => unknown;
                    method_1117: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1540: number;
                    field_1541: number;
                    method_765: () => unknown;
                    method_1112: () => unknown;
                    method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1114: () => unknown;
                };
                field_2485: typeof TransmissionManager;
                field_2119: typeof GameStateManager;
                clientParameters: { field_2699: { value: unknown } };
                field_4056: { method_434: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_4062: { method_434: () => unknown; mainDraw: () => unknown };
                getMainState: () => number;
                field_4055: { method_434: (arg0: unknown) => unknown };
                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                field_2256: {
                    method_3930: () => number;
                    method_1814: (arg0: unknown) => unknown;
                    method_2947: (arg0: unknown) => unknown;
                };
                field_3685: {
                    mainDraw: () => unknown;
                    method_3715: () => number;
                    method_3760: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_154: () => unknown;
                    method_3756: (arg0: unknown) => unknown;
                    method_3752: (arg0: unknown) => unknown;
                };
                field_4236: { method_2175: (arg0: unknown) => unknown };
                field_2255: { method_3070: () => unknown };
                field_3318: { method_2754: () => unknown };
                field_2178: { getFirst: () => unknown; getNext: () => unknown };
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
// 831 obf: bootstrap.bud.k
let method_5176: (
    arg0: {
        // 831 obf: bootstrap._hpo
        method_2290: () => { getOnOp: () => unknown };

        // 831 obf: bootstrap._ghq
        method_2233: () => number;

        // 831 obf: bootstrap._hpq
        method_2292: () => unknown;

        // 831 obf: bootstrap._hpr
        method_2293: () => unknown;

        // 831 obf: bootstrap._hqg
        method_2303: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => number;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hod
        method_2265: () => class_69 | undefined;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: number,
    arg4: string
) => undefined;
// 831 obf: bootstrap.bud.aM
let method_5177: (
    arg0: {
        method_2384: (arg0: unknown) => {
            packet: { method_263: (arg0: unknown) => void; method_281: (arg0: unknown) => void; method_264: (arg0: unknown) => void };
        };
        method_2385: (arg0: {
            packet: { method_263: (arg0: number) => void; method_281: (arg0: number) => void; method_264: (arg0: number) => void };
        }) => void;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
) => void;
// 831 obf: bootstrap.bud.aJ
let method_5178: (
    arg0: {
        method_2384: (arg0: unknown) => {
            packet: {
                method_210: (arg0: number) => void;
                method_255: (arg0: unknown) => void;
                method_265: (arg0: unknown) => void;
                method_221: (arg0: { length: unknown }) => void;
                method_281: (arg0: unknown) => void;
            };
        };
        method_2385: (arg0: {
            packet: {
                method_210: (arg0: number) => void;
                method_255: (arg0: number) => void;
                method_265: (arg0: number) => void;
                method_221: (arg0: { length: unknown }) => void;
                method_281: (arg0: number) => void;
            };
        }) => void;
    },
    arg1: number,
    arg2: unknown,
    arg3: unknown,
    arg4: {
        // 831 obf: bootstrap.length
        length: number;
    },
    arg5: unknown
) => void;
// 831 obf: bootstrap.bud.aV
let method_5179: () => void;
// 831 obf: bootstrap.bud.i
let method_5180: (
    arg0: {
        // 831 obf: bootstrap._hoz
        method_2279: () => unknown;

        // 831 obf: bootstrap._hlm
        method_1735: () => number;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hod
        method_2265: () => class_69 | undefined;
    },
    arg1: number,
    arg2: number,
    arg3: { method_3644: () => unknown } | null
) => undefined;
// 831 obf: bootstrap.bud.az
let method_5181: () => void;
// 831 obf: bootstrap.bud.aD
let method_5182: () => number[];
// 831 obf: bootstrap.bud.bb
let method_5183: () => unknown;
// 831 obf: bootstrap.bud.g
let method_5184: () => void;

// Candidate method: _ouw = resetInterfaceAnimations
// Candidate method: _owo = resumePauseButton

// 831 obf: bootstrap.bud.ay
let field_6819: {
    // 831 obf: bootstrap._clk
    method_2743: () => { field_1897: { getValue: () => unknown } };

    // 831 obf: bootstrap._cln
    method_3929: () => unknown;
    // 831 obf: bootstrap._il
    field_1946: typeof ConfigProvider;
    // 831 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 831 obf: bootstrap._bh
    field_936: {
        field_1543: { method_844: () => void };
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_766: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_478: () => void;
        method_764: () => void;
        method_1117: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        field_1540: number;
        field_1541: number;
        method_765: () => void;
        method_1112: () => void;
        method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_1114: () => void;
    };
    // 831 obf: bootstrap._cnt
    field_2485: typeof TransmissionManager;
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_2699: { value: { id: number } } };
    // 831 obf: bootstrap._cpe
    field_4056: typeof RS2ClientConsole;
    // 831 obf: bootstrap._cph
    field_4062: typeof ClientDebugOverlay;

    // 831 obf: bootstrap._cky
    getMainState: () => number;
    // 831 obf: bootstrap._clw
    field_4055: typeof EntityOverlay;
    // 831 obf: bootstrap._om
    field_2177: typeof NPCList;
    // 831 obf: bootstrap._on
    field_2256: {
        method_3930: () => number;
        method_1814: (arg0: unknown) => void;
        method_2947: (
            arg0: { method_2340: () => unknown; method_2341: () => { getStaticID: unknown; method_1908: unknown } } | HookRequest
        ) => void;
    };
    // 831 obf: bootstrap._cnx
    field_3685: typeof MiniMenu;
    // 831 obf: bootstrap._cmi
    field_4236: { method_2175: (arg0: unknown) => void };
    // 831 obf: bootstrap._coy
    field_2255: typeof MainLogicManager;
    // 831 obf: bootstrap._cms
    field_3318: {
        method_2754: () =>
            | { method_2384: (arg0: unknown) => unknown; method_2385: (arg0: unknown) => void }
            | { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void };
    };
    // 831 obf: bootstrap._cnv
    field_2178: typeof PlayerList;
};
// 831 obf: bootstrap.bud.af
let field_6820: {
    // 831 obf: bootstrap._bsm
    method_844: () => void;
};
// 831 obf: bootstrap.bud.a9
let field_6821: typeof TransmissionManager;
// 831 obf: bootstrap.bud.n
let field_6822: unknown;

// 831 obf: bootstrap.bud.W
let field_6823: InterfaceList;

// 831 obf: bootstrap.bud.an
const field_6824 = ComponentPool;

// 831 obf: bootstrap.bud.a4
let field_6825 = 0;

// 831 obf: bootstrap.bud.aq
const field_6826 = new Array<unknown>(10);

// 831 obf: bootstrap.bud.aQ
let field_6827 = 0;

// 831 obf: bootstrap.bud.aw
const field_6828 = new Array<{ keyChar: number; keyCode: unknown }>(10);

// 831 obf: bootstrap.bud.P
let field_6829 = 0;

// 831 obf: bootstrap.bud.a8
let field_6830 = 0;

// 831 obf: bootstrap.bud.aZ
const field_6831 = new Array<unknown>(GamepadInput.field_530);

// 831 obf: bootstrap.bud.aG
const field_6832 = new Array<{ value: unknown; field_546: unknown }>(GamepadInput.field_530);
// 831 obf: bootstrap.bud.aT
const field_6833 = 1;
// 831 obf: bootstrap.bud.aX
const field_6834 = 2;
// 831 obf: bootstrap.bud.ak
const field_6835 = 4;
// 831 obf: bootstrap.bud.a
const field_6836 = 8;
// 831 obf: bootstrap.bud.d
let field_6837 = -1;
let field_6838 = -1;
// 831 obf: bootstrap.bud.x
let field_6839 = -1;

// 831 obf: bootstrap.bud.L
let field_6840: {
    // 831 obf: bootstrap._lkb
    getTopLevelComponents: () => unknown;

    // 831 obf: bootstrap._hlj
    getInterfaceID: () => unknown;
} | null = null;

// 831 obf: bootstrap.bud.ar
const field_6841: Record<number, undefined> = {};

// 831 obf: bootstrap.bud.E
const field_6842: Record<number, class_69[] | undefined> = {};
// 831 obf: bootstrap.bud.aH
let field_6843: {
    // 831 obf: bootstrap._hlm
    method_1735: () => number;

    // 831 obf: bootstrap._hlo
    getStaticID: () => number;
} | null = null;

// 831 obf: bootstrap.bud.aB
let field_6844: CoordGrid | undefined;

// 831 obf: bootstrap.bud.j
let field_6845 = false;

// 831 obf: bootstrap.bud.al
let field_6846 = true;

// 831 obf: bootstrap.bud.a7
let field_6847: unknown;

// 831 obf: bootstrap.bud.aF
const field_6848 = {
    // 831 obf: bootstrap.bud.x
    x: 0,
    // 831 obf: bootstrap.bud.y
    y: 0,
    // 831 obf: bootstrap.bud.w
    w: 0,
    // 831 obf: bootstrap.bud._bxn
    field_1253: 0
};

// 831 obf: bootstrap.bud.au
let field_6849 = true;

// 831 obf: bootstrap.bud.aC
const field_6850 = new ArrayQueue(false);

// 831 obf: bootstrap.bud.ap
const field_6851 = new ArrayQueue(false);
// 831 obf: bootstrap.bud.ax
const field_6852 = new ArrayQueue(false);
// 831 obf: bootstrap.bud.H
let field_6853 = false;

// 831 obf: bootstrap.bud.a0
let field_6854 = 0;

// 831 obf: bootstrap.bud.ae
let field_6855 = -1;

// 831 obf: bootstrap.bud.h
let field_6856: string | null = null;

// 831 obf: bootstrap.bud.v
let field_6857: {} | null = null;

// 831 obf: bootstrap.bud.D
let field_6858 = -1;

// 831 obf: bootstrap.bud.am
let field_6859: unknown;

// 831 obf: bootstrap.bud.bd
let field_6860: unknown;

// 831 obf: bootstrap.bud.V
let field_6861: number;

// 831 obf: bootstrap.bud.aL
let field_6862 = -1;
let field_6863 = -1;

// 831 obf: bootstrap.bud.aW
let field_6864 = -1;

// 831 obf: bootstrap.bud.a5
let field_6865 = -1;

// 831 obf: bootstrap.bud.K
let field_6866 = -1;

// 831 obf: bootstrap.bud.ai
let field_6867 = -1;

// 831 mapped synthetic binding
const cursorRenderer = new GameCursor();

// 831 obf: bootstrap.bud.ao
const method_5185 = (arg0: number): void => {
    const enabled = field_6819.method_2743().field_1897.getValue() === CustomCursorsOption.field_1625;
    (
        cursorRenderer.update as ((arg0: HTMLCanvasElement, arg1: number, arg2: (id: unknown) => unknown, arg3: unknown) => void) &
            typeof cursorRenderer.update
    )(
        field_6819.method_3929() as HTMLCanvasElement,
        enabled ? arg0 : -1,
        (id: unknown) => field_6819.field_1946.method_1483(Js5ConfigGroup_.field_1290.field_1267, id),
        (spriteId: number) => {
            const file = field_6819.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, spriteId, 0, Js5FetchPriority.COPY, Priority.HIGH);
            return file == null ? file : RAWDecoder.loadSprite(file);
        }
    );
    field_6867 = arg0;
};
// 831 obf: bootstrap.bud.aE
let field_6868: MiniMap | undefined = undefined;

// 831 obf: bootstrap.bud.r
let field_6869 = false;

// 831 obf: bootstrap.bud.aj
method_5152 = (arg0: number): void => {
    field_6839 = arg0;
    field_6840 = null;
};

// 831 obf: bootstrap.bud.aY
method_5153 = (): void => {
    if (field_6839 !== -1) {
        field_6823.method_1831(field_6839, field_6824);
        field_6839 = -1;
        field_6840 = null;
    }
    for (const var1 in field_6841) {
        const var2 = field_6841[var1];
        if (var2 !== undefined) {
            method_5161(var2, true, false);
        }
    }
    field_6843 = null;
};

// 831 obf: bootstrap.bud.ag
const method_5187 = (arg0: unknown): void => {
    field_6819.field_4236.method_2175(arg0);
};

// 831 obf: bootstrap.bud.aU
let field_6871: typeof field_6823.method_3646 | undefined = undefined;
// 831 obf: bootstrap.bud.a3
let field_6872: typeof field_6823.method_3647 | undefined = undefined;

// 831 obf: bootstrap.bud.a2
method_5154 = (arg0: number, arg1: unknown) => {
    let var1 = undefined;
    const selector = arg0;
    if (selector === ComponentType.field_2744) {
        var1 = ClientLayer;
    } else if (selector === ComponentType.field_2745) {
        var1 = ClientRectangle;
    } else if (selector === ComponentType.field_2746) {
        var1 = ClientText;
    } else if (selector === ComponentType.field_2747) {
        var1 = ClientSprite;
    } else if (selector === ComponentType.field_2023) {
        var1 = ClientModel;
    } else if (selector === ComponentType.field_988) {
        var1 = ClientLine;
    }
    const selector2 = arg1;
    if (selector2 === ComponentClientCode.field_2979) {
        if (arg0 !== ComponentType.field_2744) {
            throw new Error('662 ' + arg0);
        }
        var1 = ClientComponentMinimap;
    } else if (selector2 === ComponentClientCode.field_2980) {
        if (arg0 !== ComponentType.field_2747) {
            throw new Error('663 ' + arg0);
        }
        var1 = ClientComponentCompass;
    } else if (selector2 === ComponentClientCode.field_2982) {
        if (arg0 !== ComponentType.field_2744) {
            throw new Error('664 ' + arg0);
        }
        var1 = ClientComponentWorldMapOverview;
    } else if (selector2 === ComponentClientCode.field_2987) {
        if (arg0 !== ComponentType.field_2744) {
            throw new Error('665 ' + arg0);
        }
        var1 = ClientComponentColourChooserHue;
    } else if (selector2 === ComponentClientCode.field_2988) {
        if (arg0 !== ComponentType.field_2744) {
            throw new Error('666 ' + arg0);
        }
        var1 = ClientComponentColourChooserSaturationValue;
    }
    return var1 ?? field_6871!(arg0, arg1);
};

// 831 obf: bootstrap.bud.ad
method_5155 = (arg0: unknown, arg1: unknown) => {
    let var1 = undefined;
    const selector3 = arg1;
    if (selector3 === ComponentClientCode.field_2983 || selector3 === ComponentClientCode.field_2978) {
        var1 = ClientComponentScene;
    } else if (selector3 === ComponentClientCode.field_2984) {
        var1 = class_76;
    } else if (selector3 === ComponentClientCode.field_2985) {
        var1 = ClientComponentMouseOverText;
    }
    return var1 ?? (field_6872 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => unknown) & typeof field_6872)(arg0, arg1);
};

// 831 obf: bootstrap.bud.ac
method_5156 = (): void => {
    if (field_6871 === undefined) {
        field_6871 = field_6823.method_3646;
        field_6823.method_3646 = method_5154 as (arg0: number, arg1: unknown) => undefined;
    }
    if (field_6872 === undefined) {
        field_6872 = field_6823.method_3647;
        field_6823.method_3647 = method_5155 as (arg0: unknown, arg1: unknown) => undefined;
    }
};

// 831 obf: bootstrap.bud.aR
method_5157 = (): void => {
    field_6825 = Mouse.method_113() / -120;
    field_6827 = 0;
    while (Keyboard.method_66() !== null) {
        field_6826[field_6827++] = Keyboard.method_66();
        Keyboard.method_67();
    }
    field_6829 = 0;
    while (Keyboard.peekKeyPress() !== null) {
        field_6828[field_6829++] = Keyboard.peekKeyPress()!;
        Keyboard.method_68();
    }
    field_6830 = 0;
    while (GamepadInput.method_101() !== undefined) {
        if (!field_6819.field_2255.method_3070()) {
            field_6832[field_6830++] = GamepadInput.method_101()!;
        }
        GamepadInput.method_102();
    }
};

// 831 obf: bootstrap.bud.aO
method_5158 = (arg0: boolean) => {
    if (field_6839 === -1 || field_6824.method_3633() !== 0) {
        if (field_6824.method_3633() !== 0) {
            field_6824.service();
        }
        return;
    }
    field_6840 = field_6823.method_1815(field_6839, false, method_5187) as {
        // 831 obf: bootstrap._lkb
        getTopLevelComponents: () => unknown;

        // 831 obf: bootstrap._hlj
        getInterfaceID: () => unknown;
    } | null;
    if (field_6840 !== null) {
        method_5163(arg0);
        field_6819.field_2256.method_1814(field_6839);
    }
};

// 831 obf: bootstrap.bud.aP
method_5159 = () => {
    for (const var1 in field_6841) {
        const var2 = field_6841[var1];
        if (var2 !== undefined && !(var2 as { method_1906: () => unknown }).method_1906()) {
            const var3 = (
                field_6823.method_1815 as ((arg0: unknown, arg1: boolean) => { method_420: (arg0: unknown) => void } | null) &
                    typeof field_6823.method_1815
            )((var2 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
            if (var3 === null) {
                return;
            } else {
                const var4 = (
                    field_6823.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6823.getStaticComponent>) &
                        typeof field_6823.getStaticComponent
                )((var2 as { method_1908: () => unknown }).method_1908());
                if (var4 === null) {
                    return;
                }
                (var2 as { method_1907: (arg0: boolean) => void }).method_1907(true);
                const var5 = (var2 as { method_1911: () => unknown }).method_1911();
                method_5160((var2 as { getInterfaceID: () => number }).getInterfaceID());
                field_6843 = null;
                (method_5164 as ((arg0: typeof var3, arg1: unknown, arg2: unknown, arg3: typeof var5) => void) & typeof method_5164)(
                    var3,
                    (var4 as typeof var4 & { getCurrentWidth: () => number }).getCurrentWidth(),
                    (var4 as typeof var4 & { getCurrentHeight: () => number }).getCurrentHeight(),
                    var5
                );
                if (!var5) {
                    field_6819.field_2256.method_1814((var2 as { getInterfaceID: () => unknown }).getInterfaceID());
                }
                if (!var5 && field_6840 !== null) {
                    method_5169(field_6839, 1);
                }
            }
        }
    }
};

// 831 obf: bootstrap.bud.bl
// 831 obf: bootstrap.bud
export class InterfaceManager {
    private constructor() {}

    // 831 obf: bootstrap.bud._orp
    static method_3637(): unknown {
        return field_6822;
    }

    // 831 obf: bootstrap.bud._orr
    static method_1807(): InterfaceList {
        return field_6823;
    }

    // 831 obf: bootstrap.bud._ors
    static method_2311(): typeof ComponentPool {
        return field_6824;
    }

    // 831 obf: bootstrap.bud._ort
    static method_3694(): number {
        return field_6825;
    }

    // 831 obf: bootstrap.bud._oru
    static method_3888(): unknown[] {
        return field_6826;
    }

    // 831 obf: bootstrap.bud._ewp
    static method_69(): number {
        return field_6827;
    }

    // 831 obf: bootstrap.bud._orv
    static method_3692(): { keyChar: number; keyCode: unknown }[] {
        return field_6828;
    }

    // 831 obf: bootstrap.bud._orw
    static method_3693(): number {
        return field_6829;
    }

    // 831 obf: bootstrap.bud._ory
    static method_3691(): void {
        field_6827 = 0;
        field_6829 = 0;
    }

    // 831 obf: bootstrap.bud._orz
    static method_99(): number {
        return field_6830;
    }

    // 831 obf: bootstrap.bud._osb
    static method_3931(): unknown[] {
        return field_6831;
    }

    // 831 obf: bootstrap.bud._osd
    static method_3932(): number {
        return field_6839;
    }

    // 831 obf: bootstrap.bud._ose
    static method_3933(): boolean {
        return field_6840 !== null;
    }

    // 831 obf: bootstrap.bud._osg
    static method_3934(): unknown {
        return field_6841;
    }

    // 831 obf: bootstrap.bud._osi
    static method_2355(arg0: number): undefined {
        return field_6841[arg0];
    }

    // 831 obf: bootstrap.bud._osk
    static method_2312(): { method_1735: () => number; getStaticID: () => number } | null {
        return field_6843;
    }

    // 831 obf: bootstrap.bud._osl
    static method_2313(arg0: {
        // 831 obf: bootstrap._hlm
        method_1735: () => number;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;
    }): void {
        field_6843 = arg0;
    }

    // 831 obf: bootstrap.bud._osn
    static method_3642(arg0: CoordGrid | undefined): void {
        field_6844 = arg0;
    }

    // 831 obf: bootstrap.bud._osp
    static method_2777(): void {
        field_6845 = true;
    }

    // 831 obf: bootstrap.bud._osq
    static method_3927(): boolean {
        const var1 = field_6845;
        field_6845 = false;
        return var1;
    }

    // 831 obf: bootstrap.bud._osr
    static method_3082(): boolean {
        return field_6846;
    }

    // 831 obf: bootstrap.bud._ost
    static method_3935(arg0: boolean): void {
        field_6846 = arg0;
    }

    // 831 obf: bootstrap.bud._osu
    static method_3067(): unknown {
        return field_6847;
    }

    // 831 obf: bootstrap.bud._osv
    static method_3638(arg0: unknown): void {
        field_6847 = arg0;
    }

    // 831 obf: bootstrap.bud._osz
    static method_2807(): { x: number; y: number; w: number; field_1253: number } {
        return field_6848;
    }

    // 831 obf: bootstrap.bud._ota
    static method_3636(): boolean {
        return field_6849;
    }

    // 831 obf: bootstrap.bud._otb
    static method_3936(arg0: boolean): void {
        field_6849 = arg0;
    }

    // 831 obf: bootstrap.bud._otc
    static method_2358(arg0: unknown): void {
        field_6850.method_1199(arg0);
    }

    // 831 obf: bootstrap.bud._otd
    static method_2359(): boolean {
        return field_6853;
    }

    // 831 obf: bootstrap.bud._otf
    static method_3723(): number {
        return field_6854;
    }

    // 831 obf: bootstrap.bud._oth
    static method_3729(): number {
        return field_6855;
    }

    // 831 obf: bootstrap.bud._otj
    static method_3727(): string | null {
        return field_6856;
    }

    // 831 obf: bootstrap.bud._otl
    static method_3937(arg0: string | null): void {
        field_6856 = arg0;
    }

    // 831 obf: bootstrap.bud._otn
    static method_3728(): {} | null {
        return field_6857;
    }

    // 831 obf: bootstrap.bud._otp
    static method_3938(arg0: unknown): void {
        field_6857 = arg0!;
    }

    // 831 obf: bootstrap.bud._otq
    static method_3730(): number {
        return field_6858;
    }

    // 831 obf: bootstrap.bud._otr
    static method_2944(): unknown {
        return field_6859;
    }

    // 831 obf: bootstrap.bud._ott
    static method_2945(): unknown {
        return field_6860;
    }

    // 831 obf: bootstrap.bud._otv
    static method_2946(): number {
        return field_6861;
    }

    // 831 obf: bootstrap.bud._otw
    static method_2750(arg0: number): void {
        field_6862 = arg0;
    }

    // 831 obf: bootstrap.bud._oty
    static method_2751(arg0: number): void {
        field_6863 = arg0;
    }

    // 831 obf: bootstrap.bud._oua
    static method_2748(arg0: number): void {
        field_6864 = arg0;
    }

    // 831 obf: bootstrap.bud._ouc
    static method_3734(): number {
        return field_6865;
    }

    // 831 obf: bootstrap.bud._oud
    static method_3733(): number {
        return field_6866;
    }

    // 831 obf: bootstrap.bud._ouf
    static method_2749(arg0: number): void {
        field_6866 = arg0;
    }

    // 831 obf: bootstrap.bud._ouh
    static method_2357(): number {
        return field_6867;
    }

    // 831 obf: bootstrap.bud._oui
    static method_3939(arg0: MiniMap): void {
        field_6868 = arg0;
    }

    // 831 obf: bootstrap.bud._ouj
    static method_3940(): unknown {
        return field_6868?.method_2863();
    }

    // 831 obf: bootstrap.bud._ouk
    static method_3941(): unknown {
        return field_6868?.method_2865();
    }

    // 831 obf: bootstrap.bud._oul
    static method_3942(arg0: boolean): void {
        field_6869 = arg0;
    }

    // 831 obf: bootstrap.bud._oun
    static method_3943(): boolean {
        return field_6869;
    }

    // 831 obf: bootstrap.bud._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._clk
        method_2743: () => { field_1897: { getValue: () => unknown } };

        // 831 obf: bootstrap._cln
        method_3929: () => unknown;
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 831 obf: bootstrap._bh
        field_936: {
            field_1543: { method_844: () => void };
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_766: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_478: () => void;
            method_764: () => void;
            method_1117: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            field_1540: number;
            field_1541: number;
            method_765: () => void;
            method_1112: () => void;
            method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (
                arg0: {
                    getWidth: () => number;
                    getHeight: () => number;
                    method_418: () => void;
                    method_417: () => void;
                    method_451: () => unknown;
                } | null
            ) => void;
            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_1114: () => void;
        };
        // 831 obf: bootstrap._cnt
        field_2485: typeof TransmissionManager;
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_2699: { value: { id: number } } };
        // 831 obf: bootstrap._cpe
        field_4056: typeof RS2ClientConsole;
        // 831 obf: bootstrap._cph
        field_4062: typeof ClientDebugOverlay;

        // 831 obf: bootstrap._cky
        getMainState: () => number;
        // 831 obf: bootstrap._clw
        field_4055: typeof EntityOverlay;
        // 831 obf: bootstrap._om
        field_2177: typeof NPCList;
        // 831 obf: bootstrap._on
        field_2256: {
            method_3930: () => number;
            method_1814: (arg0: unknown) => void;
            method_2947: (
                arg0: { method_2340: () => unknown; method_2341: () => { getStaticID: unknown; method_1908: unknown } } | HookRequest
            ) => void;
        };
        // 831 obf: bootstrap._cnx
        field_3685: typeof MiniMenu;
        // 831 obf: bootstrap._cmi
        field_4236: { method_2175: (arg0: unknown) => void };
        // 831 obf: bootstrap._coy
        field_2255: typeof MainLogicManager;
        // 831 obf: bootstrap._cms
        field_3318: {
            method_2754: () =>
                | { method_2384: (arg0: unknown) => unknown; method_2385: (arg0: unknown) => void }
                | { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void };
        };
        // 831 obf: bootstrap._cnv
        field_2178: typeof PlayerList;
    }): void {
        cursorRenderer.destroy();
        field_6867 = -1;
        field_6819 = arg0;
        field_6820 = field_6819.field_936.field_1543;
        field_6821 = field_6819.field_2485;
        field_6823 = new InterfaceList({
            js5ResourceProvider: field_6819.js5ResourceProvider,
            field_1946: field_6819.field_1946
        });
        method_5156();
        field_6824.method_21(method_5154, method_5155);
    }

    // 831 obf: bootstrap.bud._cbr
    static method_1898(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            method_5153();
            const var1 = (
                field_6819.field_2119.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_3855: () => number } | { getLoginInterface: () => unknown }
                ) & { getLoginInterface: () => unknown }
            ).getLoginInterface();
            (method_5152 as ((arg0: typeof var1) => void) & typeof method_5152)(var1);
        } else if (arg1 === ClientState.field_555) {
            method_5153();
            const var2 = (
                field_6819.field_2119.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_3855: () => number } | { getLoginInterface: () => unknown }
                ) & { method_3855: () => unknown }
            ).method_3855();
            (method_5152 as ((arg0: typeof var2) => void) & typeof method_5152)(var2);
        } else if (arg1 === ClientState.field_557) {
            if (arg0 !== ClientState.field_558) {
                method_5153();
            }
        } else if (arg1 === ClientState.field_391) {
            MessageBox.method_1407(MessageBox.field_1845, LocalisedText.field_391[field_6819.clientParameters.field_2699.value.id]);
        } else if (arg1 === ClientState.field_558) {
            MessageBox.method_1407(
                MessageBox.field_1845,
                LocalisedText.field_2603[field_6819.clientParameters.field_2699.value.id] +
                    StringTools.field_384 +
                    LocalisedText.field_2604[field_6819.clientParameters.field_2699.value.id]
            );
        } else if (arg1 === ClientState.field_560) {
            MessageBox.method_1407(MessageBox.field_1845, LocalisedText.field_2641[field_6819.clientParameters.field_2699.value.id]);
        }

        if (arg0 === ClientState.field_391 || arg0 === ClientState.field_558 || arg0 === ClientState.field_560) {
            MessageBox.method_1408(MessageBox.field_1845);
        }
        field_6868 = undefined;
        method_5171();
    }

    // 831 obf: bootstrap.bud._sg
    static method_434(): void {
        if (field_6840 === null) {
            method_5158(true);
        }
        if (field_6840 === null) {
            return;
        }
        if (field_6819.field_936.getCanvasWidth() !== field_6837 || field_6819.field_936.getCanvasHeight() !== field_6838) {
            method_5163(true);
        }
        if (!field_6853) {
            field_6865 = -1;
        }
        method_5157();
        field_6819.field_4056.method_434();
        field_6819.field_4062.method_434();
        if (field_6819.getMainState() === ClientState.field_391) {
            return;
        }
        method_5159();
        method_5172();
        if (field_6844 !== undefined) {
            method_5179();
        }
        method_5168();
        if (ComponentDrag.method_1917() !== null) {
            method_5181();
        }
        {
            field_6819.field_4055.method_434(field_6819.field_2177);
        }
        if (field_6819.field_2256.method_3930() === 0) {
            field_6824.service();
        }
    }

    // 831 obf: bootstrap.bud._iv
    static mainDraw(arg0: unknown): void {
        field_6822 = arg0;
        (
            EffectManager.method_759 as ((arg0: null) => void) & typeof EffectManager.method_759 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_759)
        )(EffectManager.method_757());
        const var1 = field_6819.field_936.getCanvasWidth();
        const var2 = field_6819.field_936.getCanvasHeight();
        if (field_6840 !== null) {
            field_6819.field_936.method_766(0, 0, var1, var2);
            field_6819.field_936.method_478();
            (
                method_5175 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_5175
            )(field_6840.getTopLevelComponents(), 0, 0, 0, 0, var1, var2);
        }
        if (ComponentDrag.method_1937()) {
            field_6819.field_936.method_766(0, 0, var1, var2);
            const var3 = ComponentDrag.method_1939();
            (
                method_5175 as ((
                    arg0: null[],
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_5175 as ((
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
                        typeof method_5175)
            )([ComponentDrag.method_1917()], var3[0], var3[1], 0, 0, var1, var2);
            ComponentDrag.method_1938(false);
        }
        field_6819.field_4062.mainDraw();
        field_6819.field_3685.mainDraw();
        field_6819.field_936.field_1543.method_844();
        let var4 = field_6819.field_3685.method_3715();
        if (var4 === -1) {
            var4 = field_6865;
        }
        if (var4 === -1) {
            var4 = field_6864;
        }
        method_5185(var4);
        field_6819.field_4056.mainDraw();
    }

    // 831 obf: bootstrap.bud._oup
    static method_3944: (arg0: number) => void = method_5152;

    // 831 obf: bootstrap.bud._ouq
    // 831 obf: bootstrap.bud.ah
    static method_3945(): void {
        method_5160(field_6839);
        field_6840 = null;
    }

    // 831 obf: bootstrap.bud._our
    static method_1808: (arg0: unknown) => void = method_5187;

    // 831 obf: bootstrap.bud._ouu
    static method_3946: () => void = method_5156;

    // 831 obf: bootstrap.bud._ouw
    static method_3947(arg0: number): undefined {
        const var1 = field_6823.method_1815(arg0, false);
        if (var1 === null) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_2316: () => unknown }).method_2316();
        for (let var3 = 0; var3 < (var2 as { length: number }).length; var3++) {
            const var4 = (var2 as unknown[])[var3];
            if ((var4 as { method_1163: () => number }).method_1163() === ComponentType.field_2023) {
                (var4 as { method_2929: (arg0: unknown) => void }).method_2929(field_6819.field_2119.method_1607());
            }
        }
    }

    // 831 obf: bootstrap.bud._ouy
    // 831 obf: bootstrap.bud.aa
    static method_2354(
        arg0: {
            // 831 obf: bootstrap._hls
            method_1908: () => number;

            // 831 obf: bootstrap._hlj
            getInterfaceID: () => number;
        },
        arg1: boolean
    ): void {
        const var1 = field_6841[arg0.method_1908()];
        if (var1 !== undefined) {
            if (arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID() || (var1 as { method_1906: () => boolean }).method_1906()) {
                method_5161(var1, arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID(), arg1);
            } else {
                return;
            }
        }
        (field_6841[arg0.method_1908()] as
            | {
                  // 831 obf: bootstrap._hls
                  method_1908: () => unknown;

                  // 831 obf: bootstrap._hlj
                  getInterfaceID: () => unknown;
              }
            | undefined) = arg0;
        const var2 = field_6823.method_1815(arg0.getInterfaceID(), false);
        if (var2 === null) {
            return;
        }
        const var3 = field_6823.getStaticComponent(arg0.method_1908());
        if (var3 === null) {
            return;
        }
        (method_5164 as ((arg0: typeof var2, arg1: unknown, arg2: unknown, arg3: boolean) => void) & typeof method_5164)(
            var2,
            (var3 as typeof var3 & { getCurrentWidth: () => number }).getCurrentWidth(),
            (var3 as typeof var3 & { getCurrentHeight: () => number }).getCurrentHeight(),
            arg1
        );
    }

    // 831 obf: bootstrap.bud._ova
    static method_2356: (
        arg0: { getInterfaceID: () => number; method_1908: () => number } | undefined,
        arg1: boolean,
        arg2: boolean
    ) => void;

    // 831 obf: bootstrap.bud._ovb
    static method_3948: (arg0: class_35, arg1: number) => void;

    // 831 obf: bootstrap.bud._ovc
    static method_2353: () => void;

    // 831 obf: bootstrap.bud._ove
    static method_2315: (
        arg0:
            | {
                  // 831 obf: bootstrap._hlq
                  getLayerID: () => unknown;

                  // 831 obf: bootstrap._hlj
                  getInterfaceID: () => unknown;
              }
            | undefined,
        arg1: {
            // 831 obf: bootstrap._ljx
            getStaticComponent: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._lkd
            method_3644: () => unknown;
        }
    ) => unknown;

    // 831 obf: bootstrap.bud._ovg
    static method_3949: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 831 obf: bootstrap.bud._hod
    static method_2265: (
        arg0:
            | {
                  // 831 obf: bootstrap._hlm
                  method_1735: () => number;

                  // 831 obf: bootstrap._hlo
                  getStaticID: () => number;

                  // 831 obf: bootstrap._hod
                  method_2265: () => class_69 | undefined;
              }
            | undefined
    ) => unknown;

    // 831 obf: bootstrap.bud._ovi
    static method_3731: (
        arg0: {
            // 831 obf: bootstrap._hpo
            method_2290: () => { getOnOp: () => unknown };

            // 831 obf: bootstrap._hou
            method_2275: (arg0: unknown) => number;

            // 831 obf: bootstrap._hlm
            method_1735: () => number;

            // 831 obf: bootstrap._hlo
            getStaticID: () => number;

            // 831 obf: bootstrap._hod
            method_2265: () => unknown;
        },
        arg1: unknown
    ) => number;

    // 831 obf: bootstrap.bud._ovk
    static method_3732: (arg0: {
        // 831 obf: bootstrap._hpk
        method_2287: () => string;

        // 831 obf: bootstrap._hlm
        method_1735: () => number;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hod
        method_2265: () => class_69 | undefined;
    }) => string | null;

    // 831 obf: bootstrap.bud._ovm
    static method_3950: (
        arg0: {
            // 831 obf: bootstrap._hnd
            getCurrentWidth: () => number;

            // 831 obf: bootstrap._koh
            method_2606: () => number;

            // 831 obf: bootstrap._hng
            getCurrentHeight: () => number;

            // 831 obf: bootstrap._kok
            method_2608: () => number;

            // 831 obf: bootstrap._koq
            getStaticChildrenWithOptionalRenderOrder: () => unknown;

            // 831 obf: bootstrap._kov
            method_2320: () => unknown;

            // 831 obf: bootstrap._hlm
            method_1735: () => number;
        },
        arg1: boolean
    ) => void;

    // 831 obf: bootstrap.bud._ovo
    static method_3951: (
        arg0: {
            // 831 obf: bootstrap._hlq
            getLayerID: () => unknown;

            // 831 obf: bootstrap._hlj
            getInterfaceID: () => unknown;

            // 831 obf: bootstrap._hnd
            getCurrentWidth: () => unknown;

            // 831 obf: bootstrap._hng
            getCurrentHeight: () => unknown;

            // 831 obf: bootstrap._hmb
            method_2240: () => number;

            // 831 obf: bootstrap._hnf
            setCurrentWidth: (arg0: unknown) => void;

            // 831 obf: bootstrap._hmm
            getDataWidth: () => unknown;

            // 831 obf: bootstrap._hme
            method_2242: () => number;

            // 831 obf: bootstrap._hnh
            setCurrentHeight: (arg0: unknown) => void;

            // 831 obf: bootstrap._hmq
            getDataHeight: () => unknown;

            // 831 obf: bootstrap._hmt
            method_2248: () => number;

            // 831 obf: bootstrap._hmw
            method_2250: () => number;

            // 831 obf: bootstrap.getAspectRatioheight
            getAspectRatioheight: () => number;

            // 831 obf: bootstrap._hpo
            method_2290: () => { getOnResize: () => unknown };

            // 831 obf: bootstrap._ghq
            method_2233: () => number;

            // 831 obf: bootstrap._hlv
            method_2236: () => number;

            // 831 obf: bootstrap._hmz
            setCurrentX: (arg0: unknown) => void;

            // 831 obf: bootstrap._hmh
            getDataX: () => unknown;

            // 831 obf: bootstrap._hly
            method_2238: () => number;

            // 831 obf: bootstrap._hnc
            setCurrentY: (arg0: unknown) => void;

            // 831 obf: bootstrap._hmj
            getDataY: () => unknown;
        },
        arg1: {
            // 831 obf: bootstrap._ljx
            getStaticComponent: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._lkd
            method_3644: () => unknown;
        }
    ) => void;

    // 831 obf: bootstrap.bud._ovq
    static method_3952: (arg0: number) => void;

    // 831 obf: bootstrap.bud._ovs
    static method_2942: (
        arg0: {
            // 831 obf: bootstrap._hpo
            method_2290: () => { getOnTargetEnter: () => unknown };

            // 831 obf: bootstrap._ghq
            method_2233: () => number;

            // 831 obf: bootstrap._hlm
            method_1735: () => number;

            // 831 obf: bootstrap._hlo
            getStaticID: () => number;

            // 831 obf: bootstrap._hqg
            method_2303: () => number;

            // 831 obf: bootstrap._hnn
            method_2256: () => number;

            // 831 obf: bootstrap._hnr
            method_2258: () => number;

            // 831 obf: bootstrap._hod
            method_2265: () => class_69 | undefined;

            // 831 obf: bootstrap._hpk
            method_2287: () => string;
        },
        arg1?: unknown
    ) => undefined;

    // 831 obf: bootstrap.bud._ovu
    static method_2360: () => undefined;

    // 831 obf: bootstrap.bud._ovw
    static method_3639: (
        arg0: { method_3644: () => unknown } | null,
        arg1: {
            method_2252: () => unknown;
            method_1163: () => number;
            method_2234: () => unknown;
            method_2289: () => unknown;
            method_2308: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            getCurrentWidth: () => number;
            getCurrentHeight: () => number;
            opKeyEnabled: () => unknown;
            method_2520: () => boolean;
            method_2263: () => number;
            method_2529: () => number;
            method_2303: () => number;
            method_2509: () => unknown;
            method_2507: () => number;
            method_2260: () => unknown;
            method_2254: () => number;
            method_2309: (
                arg0: unknown,
                arg1: {
                    method_2743: unknown;
                    method_3929: unknown;
                    field_1946: unknown;
                    js5ResourceProvider: unknown;
                    field_936: unknown;
                    field_2485: unknown;
                    field_2119: unknown;
                    clientParameters: unknown;
                    field_4056: unknown;
                    field_4062: unknown;
                    getMainState: unknown;
                    field_4055: unknown;
                    field_2177: unknown;
                    field_2256: unknown;
                    field_3685: unknown;
                    field_4236: unknown;
                    field_2255: unknown;
                    field_3318: unknown;
                    field_2178: unknown;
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
            method_2305: () => number;
            method_2306: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2320: () => unknown;
            method_1735: () => number;
            method_2266: () => {
                getOpKey: unknown;
                getOpKeyRepeatCycle: unknown;
                getOpKeyDelay: unknown;
                getOpKeyChar: unknown;
                getOpKeyModifiers: unknown;
                getOpKeyRate: unknown;
                setOpKeyRepeatCycle: unknown;
            };
            getStaticID: () => unknown;
            method_2268: () => unknown;
            method_2290: () => { getOnTargetEnter: unknown };
            method_2233: () => number;
            method_2256: () => number;
            method_2258: () => number;
            method_2265: () => unknown;
            method_2287: () => string;
            method_2279: () => unknown;
            method_2292: () => unknown;
            method_2293: () => unknown;
        }[],
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
        }
    ) => void;

    // 831 obf: bootstrap.bud._ovy
    static method_3953: (
        arg0: { getInterfaceID: () => unknown } | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown
    ) => void;

    // 831 obf: bootstrap.bud._owa
    static method_3283: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => void;

    // 831 obf: bootstrap.bud._owb
    static method_3282: (
        arg0: {
            method_2252: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            method_2285: () => number;
            method_1080: (
                arg0: {
                    method_2743: unknown;
                    method_3929: unknown;
                    field_1946: unknown;
                    js5ResourceProvider: unknown;
                    field_936: unknown;
                    field_2485: unknown;
                    field_2119: unknown;
                    clientParameters: unknown;
                    field_4056: unknown;
                    field_4062: unknown;
                    getMainState: unknown;
                    field_4055: unknown;
                    field_2177: unknown;
                    field_2256: unknown;
                    field_3685: unknown;
                    field_4236: unknown;
                    field_2255: unknown;
                    field_3318: unknown;
                    field_2178: unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
            method_2307: (
                arg0: unknown,
                arg1: {
                    method_2743: unknown;
                    method_3929: unknown;
                    field_1946: unknown;
                    js5ResourceProvider: unknown;
                    field_936: unknown;
                    field_2485: unknown;
                    field_2119: unknown;
                    clientParameters: unknown;
                    field_4056: unknown;
                    field_4062: unknown;
                    getMainState: unknown;
                    field_4055: unknown;
                    field_2177: unknown;
                    field_2256: unknown;
                    field_3685: unknown;
                    field_4236: unknown;
                    field_2255: unknown;
                    field_3318: unknown;
                    field_2178: unknown;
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

    // 831 obf: bootstrap.bud._owc
    static method_3954: () => {
        getWidth: () => number;
        getHeight: () => number;
        method_418: () => void;
        method_417: () => void;
        method_451: () => Texture2D | undefined;
    };

    // 831 obf: bootstrap.bud._owe
    static method_3955: () => number;

    // 831 obf: bootstrap.bud._owf
    static method_3956: () => number;

    // 831 obf: bootstrap.bud._owg
    static method_2931: (arg0: number, arg1: number, arg2: unknown) => void;

    // 831 obf: bootstrap.bud._owi
    static method_2932: () => { texture: unknown; width: unknown; height: unknown; field_1096: unknown; field_1097: unknown };

    // 831 obf: bootstrap.bud._owk
    static method_2943: (
        arg0: {
            // 831 obf: bootstrap._hpo
            method_2290: () => { getOnOp: () => unknown };

            // 831 obf: bootstrap._ghq
            method_2233: () => number;

            // 831 obf: bootstrap._hpq
            method_2292: () => unknown;

            // 831 obf: bootstrap._hpr
            method_2293: () => unknown;

            // 831 obf: bootstrap._hqg
            method_2303: () => number;

            // 831 obf: bootstrap._hlm
            method_1735: () => number;

            // 831 obf: bootstrap._hlo
            getStaticID: () => number;

            // 831 obf: bootstrap._hod
            method_2265: () => class_69 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => undefined;

    // 831 obf: bootstrap.bud._owm
    static method_3957: (
        arg0: {
            // 831 obf: bootstrap._hoz
            method_2279: () => unknown;

            // 831 obf: bootstrap._hlm
            method_1735: () => number;

            // 831 obf: bootstrap._hlo
            getStaticID: () => number;

            // 831 obf: bootstrap._hod
            method_2265: () => class_69 | undefined;
        },
        arg1: number,
        arg2: number,
        arg3: { method_3644: () => unknown } | null
    ) => undefined;

    // 831 obf: bootstrap.bud._owo
    static method_2314: () => undefined;

    // 831 obf: bootstrap.bud._owq
    static method_3958: () => void;
}

// 831 obf: bootstrap.bud.ab
method_5160 = InterfaceManager.method_3947;

// 831 obf: bootstrap.bud.U
method_5161 = (
    arg0:
        | {
              // 831 obf: bootstrap._hlj
              getInterfaceID: () => number;

              // 831 obf: bootstrap._hls
              method_1908: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
): void => {
    const var1 = arg0!.getInterfaceID();
    const var2 = arg0!.method_1908();
    field_6841[var2] = undefined;
    if (arg1) {
        field_6823.method_1831(var1, field_6824);
    }
    method_5162(var1);
    field_6819.field_3685.method_3760(var1);
    if (!arg2 && field_6839 !== -1) {
        method_5169(field_6839, 1);
    }
    for (const var3 in field_6841) {
        const var4 = field_6841[var3];
        if (var4 !== undefined && (var4 as { method_1910: () => number }).method_1910() === 3) {
            const var5 = (var4 as { method_1908: () => unknown }).method_1908();
            if ((var5 as number) >>> 16 === var1) {
                method_5161(var4, true, arg2);
            }
        }
    }
};
// 831 obf: bootstrap.bud._ova
InterfaceManager.method_2356 = method_5161;

// 831 obf: bootstrap.bud._ovb
InterfaceManager.method_3948 = (arg0: class_35, arg1: number): void => {
    delete field_6841[arg0.method_1908()];
    (field_6841[arg1] as class_35 | undefined) = arg0;
    arg0.method_1909(arg1);
    if (field_6839 !== -1) {
        method_5169(field_6839, 1);
    }
};

// 831 obf: bootstrap.bud.T
const method_5189 = () => {
    const var1 = field_6819.field_3318.method_2754();
    if (var1 === undefined) {
        return;
    }
    const var2 = var1.method_2384(ClientProt.field_3257);
    var1.method_2385(var2 as { packet: unknown });
    for (const var3 in field_6841) {
        const var4 = field_6841[var3];
        if (var4 !== undefined && (var4 as { method_1910: () => number }).method_1910() === 0) {
            method_5161(var4, true, true);
        }
    }
    field_6843 = null;
};
// 831 obf: bootstrap.bud._ovc
InterfaceManager.method_2353 = method_5189;

// 831 obf: bootstrap.bud.S
const method_5190 = (
    arg0:
        | {
              // 831 obf: bootstrap._hlq
              getLayerID: () => unknown;

              // 831 obf: bootstrap._hlj
              getInterfaceID: () => unknown;
          }
        | undefined,
    arg1: {
        // 831 obf: bootstrap._ljx
        getStaticComponent: (arg0: unknown) => unknown;

        // 831 obf: bootstrap._lkd
        method_3644: () => unknown;
    }
) => {
    if (arg0!.getLayerID() !== -1) {
        return arg1.getStaticComponent(arg0!.getLayerID());
    }
    if (!arg1.method_3644()) {
        for (const var1 in field_6841) {
            const var2 = field_6841[var1];
            if (var2 !== undefined && (var2 as { getInterfaceID: () => unknown }).getInterfaceID() === arg0!.getInterfaceID()) {
                return (
                    field_6823.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6823.getStaticComponent>) &
                        typeof field_6823.getStaticComponent
                )((var2 as { method_1908: () => unknown }).method_1908());
            }
        }
    }
    return undefined;
};
// 831 obf: bootstrap.bud._ove
InterfaceManager.method_2315 = method_5190;

// 831 obf: bootstrap.bud.R
const method_5191 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    let var1: class_69 | undefined;

    for (let var2 = arg1; var2 <= arg2; var2++) {
        let var3 = arg3;
        let var4 = arg4;
        const var5 = field_6842[arg0];

        if (var5 !== undefined) {
            var1 = var5[var2];
        }
        if (var1 === undefined) {
            if (var2 === -1) {
                const var6 = field_6823.getStaticComponent(arg0);
                if (var6 === null) {
                    throw new Error('667 ');
                }
                if (var3 === undefined) {
                    var3 = (var6 as typeof var6 & { method_2265: () => { getEventField: () => number } }).method_2265().getEventField();
                }
                if (var4 === undefined) {
                    var4 = (var6 as typeof var6 & { method_2265: () => { method_2177: () => number } }).method_2265().method_2177();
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
                var4 = var1.method_2177();
            }
        }
        if (field_6842[arg0] === undefined) {
            (field_6842[arg0] as class_69[] | Record<number, class_69> | undefined) = {};
        }
        field_6842[arg0]![var2] = new class_69({
            field_2748: var3,
            field_2749: var4
        });
    }
};
// 831 obf: bootstrap.bud._ovg
InterfaceManager.method_3949 = method_5191;

// 831 obf: bootstrap.bud.aN
const method_5192 = (
    arg0:
        | {
              // 831 obf: bootstrap._hlm
              method_1735: () => number;

              // 831 obf: bootstrap._hlo
              getStaticID: () => number;

              // 831 obf: bootstrap._hod
              method_2265: () => unknown;
          }
        | undefined
) => {
    const var1 = field_6842[arg0!.method_1735()];
    if (var1 !== undefined && var1[arg0!.getStaticID()] !== undefined) {
        return var1[arg0!.getStaticID()];
    } else {
        return arg0!.method_2265();
    }
};
// 831 obf: bootstrap.bud._hod
InterfaceManager.method_2265 = method_5192;

// 831 obf: bootstrap.bud.aS
method_5162 = (arg0: number): void => {
    for (const var1 in field_6842) {
        if (((+var1 >> 16) & 65535) === arg0) {
            field_6842[var1] = undefined;
        }
    }
};

// 831 obf: bootstrap.bud._ovi
InterfaceManager.method_3731 = (
    arg0: {
        // 831 obf: bootstrap._hpo
        method_2290: () => { getOnOp: () => unknown };

        // 831 obf: bootstrap._hou
        method_2275: (arg0: unknown) => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => number;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hod
        method_2265: () => unknown;
    },
    arg1: unknown
) => {
    const var1 = arg0.method_2290();
    if (!(method_5192(arg0) as { method_2180: (arg0: unknown) => unknown }).method_2180(arg1) && var1 !== undefined && var1.getOnOp() === null) {
        return -1;
    } else {
        return arg0.method_2275(arg1);
    }
};

// 831 obf: bootstrap.bud._ovk
InterfaceManager.method_3732 = (arg0: {
    // 831 obf: bootstrap._hpk
    method_2287: () => string;

    // 831 obf: bootstrap._hlm
    method_1735: () => number;

    // 831 obf: bootstrap._hlo
    getStaticID: () => number;

    // 831 obf: bootstrap._hod
    method_2265: () => class_69 | undefined;
}) => {
    const var1 = method_5192(arg0);
    if ((var1 as { method_2182: () => number }).method_2182() === 0) {
        return null;
    }
    const var2 = arg0.method_2287();
    if (var2 === null || var2.trim().length === 0) {
        return null;
    }
    return var2;
};
// 831 obf: bootstrap.bud.J
const method_5193 = InterfaceManager.method_3732;

// 831 obf: bootstrap.bud.av
method_5163 = (arg0: boolean): void => {
    field_6837 = field_6819.field_936.getCanvasWidth() as number;
    field_6838 = field_6819.field_936.getCanvasHeight() as number;
    method_5164(field_6840, field_6837, field_6838, arg0);
    if (field_6840!.getInterfaceID() === (field_6819.field_2119.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_3855: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => unknown }).getLoginInterface()) {
        (fitLoginBackground as ((arg0: typeof field_6840, arg1: number, arg2: number) => void) & typeof fitLoginBackground)(
            field_6840,
            field_6837,
            field_6838
        );
    }
};

// 831 obf: bootstrap.bud.G
method_5164 = (
    arg0: {
        // 831 obf: bootstrap._lkb
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
): void => {
    method_5165(
        arg0!.getTopLevelComponents() as {
            method_1163: () => number;
            getCurrentWidth: () => number;
            method_2606: () => number;
            getCurrentHeight: () => number;
            method_2608: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2320: () => unknown;
            method_1735: () => number;
        }[],
        arg1,
        arg2,
        arg3
    );
};

// 831 obf: bootstrap.bud.I
const method_5194 = (
    arg0: {
        // 831 obf: bootstrap._hnd
        getCurrentWidth: () => number;

        // 831 obf: bootstrap._koh
        method_2606: () => number;

        // 831 obf: bootstrap._hng
        getCurrentHeight: () => number;

        // 831 obf: bootstrap._kok
        method_2608: () => number;

        // 831 obf: bootstrap._koq
        getStaticChildrenWithOptionalRenderOrder: () => unknown;

        // 831 obf: bootstrap._kov
        method_2320: () => unknown;

        // 831 obf: bootstrap._hlm
        method_1735: () => number;
    },
    arg1: boolean
): void => {
    let var1 = arg0.getCurrentWidth();
    const var2 = arg0.method_2606();
    if (var2 !== 0) {
        var1 = var2;
    }
    let var3 = arg0.getCurrentHeight();
    const var4 = arg0.method_2608();
    if (var4 !== 0) {
        var3 = var4;
    }
    const var5 = arg0.getStaticChildrenWithOptionalRenderOrder();
    if (var5 !== null) {
        method_5165(
            var5 as {
                method_1163: () => number;
                getCurrentWidth: () => number;
                method_2606: () => number;
                getCurrentHeight: () => number;
                method_2608: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_2320: () => unknown;
                method_1735: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var6 = arg0.method_2320();
    if (var6 !== null) {
        method_5165(
            var6 as {
                method_1163: () => number;
                getCurrentWidth: () => number;
                method_2606: () => number;
                getCurrentHeight: () => number;
                method_2608: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_2320: () => unknown;
                method_1735: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var7 = field_6841[arg0.method_1735()];
    if (var7 !== undefined) {
        const var8 = (
            field_6823.method_1815 as ((arg0: unknown, arg1: boolean) => { method_420: (arg0: unknown) => void } | null) &
                typeof field_6823.method_1815
        )((var7 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
        if (var8 !== null) {
            (method_5164 as ((arg0: typeof var8, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_5164)(
                var8,
                var1,
                var3,
                arg1
            );
        }
    }
    if (arg0 === field_6847) {
        for (let var9 = field_6819.field_2178.getFirst(); var9 !== undefined; var9 = field_6819.field_2178.getNext()) {
            if ((var9 as typeof var9 & { method_1804: () => unknown }).method_1804()) {
                const var10: unknown = (var9 as typeof var9 & { method_1805: () => unknown }).method_1805();
                method_5164(
                    var10 as {
                        // 831 obf: bootstrap._lkb
                        getTopLevelComponents: () => unknown;
                    } | null,
                    var1,
                    var3,
                    arg1
                );
            }
        }
        for (let var11 = field_6819.field_2177.getFirst(); var11 !== undefined; var11 = field_6819.field_2177.getNext()) {
            if ((var11 as typeof var11 & { method_1804: () => unknown }).method_1804()) {
                const var12: unknown = (var11 as typeof var11 & { method_1805: () => unknown }).method_1805();
                method_5164(
                    var12 as {
                        // 831 obf: bootstrap._lkb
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
// 831 obf: bootstrap.bud._ovm
InterfaceManager.method_3950 = method_5194;

// 831 obf: bootstrap.bud.bm
method_5165 = (
    arg0: {
        method_1163: () => number;
        getCurrentWidth: () => number;
        method_2606: () => number;
        getCurrentHeight: () => number;
        method_2608: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2320: () => unknown;
        method_1735: () => number;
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
        (method_5166 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_5166)(
            var2,
            arg1,
            arg2,
            arg3
        );
        (method_5167 as ((arg0: typeof var2, arg1: number, arg2: number) => void) & typeof method_5167)(var2, arg1, arg2);
        if (var2.method_1163() === ComponentType.field_2744) {
            method_5194(var2, arg3);
        }
    }
};

// 831 obf: bootstrap.bud.F
const method_5195 = (
    arg0: {
        // 831 obf: bootstrap._hlq
        getLayerID: () => unknown;

        // 831 obf: bootstrap._hlj
        getInterfaceID: () => unknown;

        // 831 obf: bootstrap._hnd
        getCurrentWidth: () => unknown;

        // 831 obf: bootstrap._hng
        getCurrentHeight: () => unknown;

        // 831 obf: bootstrap._hmb
        method_2240: () => number;

        // 831 obf: bootstrap._hnf
        setCurrentWidth: (arg0: unknown) => void;

        // 831 obf: bootstrap._hmm
        getDataWidth: () => unknown;

        // 831 obf: bootstrap._hme
        method_2242: () => number;

        // 831 obf: bootstrap._hnh
        setCurrentHeight: (arg0: unknown) => void;

        // 831 obf: bootstrap._hmq
        getDataHeight: () => unknown;

        // 831 obf: bootstrap._hmt
        method_2248: () => number;

        // 831 obf: bootstrap._hmw
        method_2250: () => number;

        // 831 obf: bootstrap.getAspectRatioheight
        getAspectRatioheight: () => number;

        // 831 obf: bootstrap._hpo
        method_2290: () => { getOnResize: () => unknown };

        // 831 obf: bootstrap._ghq
        method_2233: () => number;

        // 831 obf: bootstrap._hlv
        method_2236: () => number;

        // 831 obf: bootstrap._hmz
        setCurrentX: (arg0: unknown) => void;

        // 831 obf: bootstrap._hmh
        getDataX: () => unknown;

        // 831 obf: bootstrap._hly
        method_2238: () => number;

        // 831 obf: bootstrap._hnc
        setCurrentY: (arg0: unknown) => void;

        // 831 obf: bootstrap._hmj
        getDataY: () => unknown;
    },
    arg1: {
        // 831 obf: bootstrap._ljx
        getStaticComponent: (arg0: unknown) => unknown;

        // 831 obf: bootstrap._lkd
        method_3644: () => unknown;
    }
): void => {
    const var1 = method_5190(arg0, arg1);
    let var2: number;
    let var3: number;
    if (var1 === null || var1 === undefined) {
        var2 = field_6819.field_936.getCanvasWidth() as number;
        var3 = field_6819.field_936.getCanvasHeight() as number;
    } else {
        var2 = (var1 as typeof var1 & { getCurrentWidth: () => number }).getCurrentWidth();
        var3 = (var1 as typeof var1 & { getCurrentHeight: () => number }).getCurrentHeight();
    }
    method_5166(arg0, var2, var3, false);
    (method_5167 as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof method_5167)(arg0, var2, var3);
};
// 831 obf: bootstrap.bud._ovo
InterfaceManager.method_3951 = method_5195;

// 831 obf: bootstrap.bud.Z
method_5166 = (arg0, arg1: number, arg2: number, arg3: boolean): void => {
    const var1 = arg0.getCurrentWidth();
    const var2 = arg0.getCurrentHeight();
    const var3 = arg0.method_2240();
    if (var3 === ComponentSizeMode.field_4232) {
        arg0.setCurrentWidth(arg0.getDataWidth());
    } else if (var3 === ComponentSizeMode.field_4233) {
        arg0.setCurrentWidth(arg1 - (arg0.getDataWidth() as number));
    } else if (var3 === ComponentSizeMode.field_4234) {
        arg0.setCurrentWidth((arg1 * (arg0.getDataWidth() as number)) >> 14);
    }

    const var4 = arg0.method_2242();
    if (var4 === ComponentSizeMode.field_4232) {
        arg0.setCurrentHeight(arg0.getDataHeight());
    } else if (var4 === ComponentSizeMode.field_4233) {
        arg0.setCurrentHeight(arg2 - (arg0.getDataHeight() as number));
    } else if (var4 === ComponentSizeMode.field_4234) {
        arg0.setCurrentHeight((arg2 * (arg0.getDataHeight() as number)) >> 14);
    }

    if (var3 === ComponentSizeMode.field_4235) {
        arg0.setCurrentWidth(((arg0.getCurrentHeight() as number) * arg0.method_2248()) / arg0.method_2250());
    }
    if (var4 === ComponentSizeMode.field_4235) {
        arg0.setCurrentHeight(((arg0.getCurrentWidth() as number) * arg0.getAspectRatioheight()) / arg0.method_2248());
    }
    const var5 = arg0.method_2290();
    if (arg3 && var5 !== undefined && var5.getOnResize() !== null && (var1 !== arg0.getCurrentWidth() || var2 !== arg0.getCurrentHeight())) {
        const var6 = HookRequest(var5.getOnResize(), arg0.method_2233(), arg0);
        field_6850.method_1199(var6);
    }
};

// 831 obf: bootstrap.bud.b
method_5167 = (arg0, arg1: number, arg2: number): void => {
    const var1 = arg0.method_2236();
    if (var1 === ComponentPositionMode.field_4178) {
        arg0.setCurrentX(arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_4179) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_4180) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_4181) {
        arg0.setCurrentX((arg1 * arg0.getDataX()) >> 14);
    } else if (var1 === ComponentPositionMode.field_4182) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + ((arg1 * arg0.getDataX()) >> 14));
    } else if (var1 === ComponentPositionMode.field_4183) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - ((arg1 * arg0.getDataX()) >> 14));
    }

    const var2 = arg0.method_2238();
    if (var2 === ComponentPositionMode.field_4178) {
        arg0.setCurrentY(arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_4179) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_4180) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_4181) {
        arg0.setCurrentY((arg2 * arg0.getDataY()) >> 14);
    } else if (var2 === ComponentPositionMode.field_4182) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + ((arg2 * arg0.getDataY()) >> 14));
    } else if (var2 === ComponentPositionMode.field_4183) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - ((arg2 * arg0.getDataY()) >> 14));
    }
};

// 831 obf: bootstrap.bud.e
method_5168 = (): void => {
    while (true) {
        const var1 = field_6851.method_1200() as {
            // 831 obf: bootstrap._kjc
            method_2340: () => unknown;

            // 831 obf: bootstrap._kjd
            method_2341: () => { getStaticID: () => number; method_1908: () => unknown };
        };
        if (var1 === undefined) {
            break;
        } else {
            method_5196(var1);
        }
    }
    while (true) {
        const var2 = field_6852.method_1200() as {
            // 831 obf: bootstrap._kjc
            method_2340: () => unknown;

            // 831 obf: bootstrap._kjd
            method_2341: () => { getStaticID: () => number; method_1908: () => unknown };
        };
        if (var2 === undefined) {
            break;
        } else {
            method_5196(var2);
        }
    }
    while (true) {
        const var3 = field_6850.method_1200() as {
            // 831 obf: bootstrap._kjc
            method_2340: () => unknown;

            // 831 obf: bootstrap._kjd
            method_2341: () => { getStaticID: () => number; method_1908: () => unknown };
        };
        if (var3 === undefined) {
            break;
        } else {
            method_5196(var3);
        }
    }
};

// 831 obf: bootstrap.bud.X
const method_5196 = (arg0: {
    // 831 obf: bootstrap._kjc
    method_2340: () => unknown;

    // 831 obf: bootstrap._kjd
    method_2341: () => { getStaticID: () => number; method_1908: () => unknown };
}) => {
    if (arg0.method_2340()) {
        return;
    }
    const var1 = arg0.method_2341();
    const var2 = var1.getStaticID();
    if (var2 >= 0) {
        const var3 = (
            field_6823.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6823.getStaticComponent>) &
                typeof field_6823.getStaticComponent
        )(var1.method_1908());
        let var4: unknown[] | null = null;
        if (var3 !== null) {
            var4 = (var3 as typeof var3 & { method_2317: () => unknown[] | null }).method_2317();
        }
        if (var3 === null || var4 === null || var2 >= var4.length || var4[var2] !== var1) {
            return;
        }
    }
    field_6819.field_2256.method_2947(arg0);
};

// 831 obf: bootstrap.bud.bj
method_5169 = (arg0: number, arg1: number) => {
    const var1 = field_6823.method_1815(arg0, false, method_5187);
    if (var1 === null) {
        throw new Error('668 ' + arg0);
    } else {
        method_5170(
            (
                var1 as typeof var1 & {
                    method_2316: () => {
                        method_1163: () => number;
                        method_2320: () => unknown;
                        method_1735: () => number;
                        method_2290: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
                        method_2233: () => number;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[];
                }
            ).method_2316(),
            arg1
        );
        return true;
    }
};

// 831 obf: bootstrap.bud._ovq
InterfaceManager.method_3952 = (arg0: number): void => {
    if (field_6839 !== -1) {
        method_5169(field_6839, arg0);
    }
};

// 831 obf: bootstrap.bud.at
method_5170 = (
    arg0: {
        method_1163: () => number;
        method_2320: () => unknown;
        method_1735: () => number;
        method_2290: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
        method_2233: () => number;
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
        if (var2.method_1163() === ComponentType.field_2744) {
            if (var2.method_2320() !== null) {
                method_5170(
                    var2.method_2320() as {
                        method_1163: () => number;
                        method_2320: () => unknown;
                        method_1735: () => number;
                        method_2290: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
                        method_2233: () => number;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[],
                    arg1
                );
            }
            const var3 = field_6841[var2.method_1735()];
            if (var3 !== undefined && (var3 as { method_1906: () => unknown }).method_1906()) {
                method_5169((var3 as { getInterfaceID: () => number }).getInterfaceID(), arg1);
            }
        }
        const var4 = var2.method_2290();
        if (arg1 === 0 && var4 !== undefined && var4.getOnDialogAbort() !== null) {
            const var5: HookRequest = new (
                HookRequest as typeof HookRequest & (new (arg0: unknown, arg1: number, arg2: unknown) => HookRequest)
            )(var4.getOnDialogAbort(), var2.method_2233(), var2);
            field_6819.field_2256.method_2947(var5);
        }
        if (arg1 === 1 && var4 !== undefined && var4.getOnSubChange() !== null) {
            const var6 = var2.getStaticID();
            if (var6 >= 0) {
                const var7 = (
                    field_6823.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6823.getStaticComponent>) &
                        typeof field_6823.getStaticComponent
                )(var2.getParentLayerID());
                if (var7 === null || (var7 as typeof var7 & { method_2317: () => unknown }).method_2317() === null || var6 >= (var7 as typeof var7 & { method_2317: () => { length: number } }).method_2317().length || (var7 as typeof var7 & { method_2317: () => unknown[] }).method_2317()[var6] !== var2) {
                    continue;
                }
            }
            const var8: HookRequest = new (
                HookRequest as typeof HookRequest & (new (arg0: unknown, arg1: number, arg2: unknown) => HookRequest)
            )(var4.getOnSubChange(), var2.method_2233(), var2);
            field_6819.field_2256.method_2947(var8);
        }
    }
};

// 831 obf: bootstrap.bud._ovs
InterfaceManager.method_2942 = (arg0, arg1?: unknown) => {
    if (arg0 === null) {
        return;
    }
    const var1 = arg0.method_2290();
    if (var1 !== undefined && var1.getOnTargetEnter() !== null) {
        const var2 = HookRequest(var1.getOnTargetEnter(), arg0.method_2233(), arg0);
        field_6850.method_1199(var2);
    }
    const var3 = method_5192(arg0);
    field_6853 = true;
    field_6859 = arg0.method_1735();
    field_6860 = arg0.getStaticID();
    field_6854 = (var3 as { method_2182: () => number }).method_2182();
    field_6855 = (var3 as { method_2177: () => number }).method_2177();
    field_6861 = arg0.method_2303();
    field_6858 = arg0.method_2256();
    field_6856 = method_5193(arg0);
    if (field_6856 === null) {
        field_6856 = 'Null';
    }
    if (arg1 !== undefined) {
        field_6857 = arg1;
    }
    field_6865 = arg0.method_2258();
};
// 831 obf: bootstrap.bud.C
const method_5197 = InterfaceManager.method_2942;

// 831 obf: bootstrap.bud._ovu
InterfaceManager.method_2360 = () => {
    if (!field_6853) {
        return;
    }
    const var1 = (
        field_6823.method_1917 as ((arg0: typeof field_6859, arg1: typeof field_6860) => null | undefined) & typeof field_6823.method_1917
    )(field_6859, field_6860);
    if (var1 !== null) {
        const var2 = (var1! as { method_2290: () => unknown }).method_2290();
        if (var2 !== undefined && (var2 as typeof var2 & { getOnTargetLeave: () => unknown }).getOnTargetLeave() !== null) {
            const var3 = HookRequest(
                (var2 as typeof var2 & { getOnTargetLeave: () => unknown }).getOnTargetLeave(),
                (var1! as { method_2233: () => number }).method_2233(),
                var1
            );
            field_6850.method_1199(var3);
        }
    }
    field_6861 = -1;
    field_6865 = -1;
    field_6853 = false;
};
// 831 obf: bootstrap.bud.B
method_5171 = InterfaceManager.method_2360;

// 831 obf: bootstrap.bud.A
method_5172 = () => {
    if (field_6840 === null) {
        return;
    }
    let var1 = Mouse.method_109();
    const var2 = Mouse.method_110();
    if (var2 !== undefined) {
        var1 = (var2 as { position: { x: number; y: number } }).position;
    }
    if (ComponentDrag.method_1917() !== null && ComponentDrag.method_1941()) {
        ComponentDrag.method_1923([0, 0], [field_6819.field_936.getCanvasWidth(), field_6819.field_936.getCanvasHeight()]);
    }
    ComponentDrag.method_1922(null);
    ComponentDrag.method_1934(false);
    if (ComponentDrag.method_1941()) {
        ComponentDrag.method_1936(true);
    } else {
        ComponentDrag.method_1936(false);
    }
    (
        method_5199 as ((
            arg0: typeof field_6840,
            arg1: unknown,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: unknown,
            arg7: unknown,
            arg8: typeof var1
        ) => void) &
            typeof method_5199
    )(
        field_6840,
        field_6840.getTopLevelComponents(),
        0,
        0,
        0,
        0,
        field_6819.field_936.getCanvasWidth(),
        field_6819.field_936.getCanvasHeight(),
        var1
    );
};

// 831 obf: bootstrap.bud.M
const method_5198 = (
    arg0: {
        // 831 obf: bootstrap._lkd
        method_3644: () => unknown;
    } | null,
    arg1: { getStaticChildrenWithOptionalRenderOrder: () => unknown; method_2320: () => unknown; method_1735: () => number },
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 831 obf: bootstrap.x
        x: number;
        // 831 obf: bootstrap.y
        y: number;
    },
    arg9?: boolean
): void => {
    const var1 = arg1.getStaticChildrenWithOptionalRenderOrder();
    if (var1 !== null) {
        (
            method_5199 as ((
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
                typeof method_5199
        )(arg0, var1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var2 = arg1.method_2320();
    if (var2 !== null) {
        (
            method_5199 as ((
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
                typeof method_5199
        )(arg0, var2, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var3 = field_6841[arg1.method_1735()];
    if (var3 !== undefined && (var3 as { method_1906: () => unknown }).method_1906()) {
        const var4 = (
            field_6823.method_1815 as ((arg0: unknown) => { method_420: (arg0: unknown) => void } | null) & typeof field_6823.method_1815
        )((var3 as { getInterfaceID: () => unknown }).getInterfaceID());
        (var3 as { _or: () => void })._or();
        (
            method_5199 as ((
                arg0: {
                    // 831 obf: bootstrap._lkd
                    method_3644: () => unknown;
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
                typeof method_5199
        )(
            var4 as {
                // 831 obf: bootstrap._lkd
                method_3644: () => unknown;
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

// 831 obf: bootstrap.bud.z
const method_5199 = (
    arg0: {
        // 831 obf: bootstrap._lkd
        method_3644: () => unknown;
    } | null,
    arg1: {
        method_2252: () => unknown;
        method_1163: () => number;
        method_2234: () => unknown;
        method_2289: () => unknown;
        method_2308: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        getCurrentWidth: () => number;
        getCurrentHeight: () => number;
        opKeyEnabled: () => unknown;
        method_2520: () => boolean;
        method_2263: () => number;
        method_2529: () => number;
        method_2303: () => number;
        method_2509: () => unknown;
        method_2507: () => number;
        method_2260: () => unknown;
        method_2254: () => number;
        method_2309: (
            arg0: {
                method_3637: () => unknown;
                method_1807: () => InterfaceList;
                method_2311: () => typeof ComponentPool;
                method_3694: () => number;
                method_3888: () => unknown[];
                method_69: () => number;
                method_3692: () => unknown[];
                method_3693: () => number;
                method_3691: () => void;
                method_99: () => number;
                method_3931: () => unknown[];
                method_3932: () => number;
                method_3933: () => boolean;
                method_3934: () => unknown;
                method_2355: (arg0: number) => undefined;
                method_2312: () => unknown;
                method_2313: (arg0: { method_1735: unknown; getStaticID: unknown }) => void;
                method_3642: (arg0: { pack: unknown } | undefined) => void;
                method_2777: () => void;
                method_3927: () => boolean;
                method_3082: () => boolean;
                method_3935: (arg0: boolean) => void;
                method_3067: () => unknown;
                method_3638: (arg0: unknown) => void;
                method_2807: () => { x: unknown; y: unknown; w: unknown; field_1253: unknown };
                method_3636: () => boolean;
                method_3936: (arg0: boolean) => void;
                method_2358: (arg0: unknown) => void;
                method_2359: () => boolean;
                method_3723: () => number;
                method_3729: () => number;
                method_3727: () => string | null;
                method_3937: (arg0: string | null) => void;
                method_3728: () => null;
                method_3938: (arg0: unknown) => void;
                method_3730: () => number;
                method_2944: () => unknown;
                method_2945: () => unknown;
                method_2946: () => number;
                method_2750: (arg0: number) => void;
                method_2751: (arg0: number) => void;
                method_2748: (arg0: number) => void;
                method_3734: () => number;
                method_3733: () => number;
                method_2749: (arg0: number) => void;
                method_2357: () => number;
                method_3939: (arg0: { method_2863: unknown; method_2865: unknown }) => void;
                method_3940: () => undefined;
                method_3941: () => undefined;
                method_3942: (arg0: boolean) => void;
                method_3943: () => boolean;
                method_21: (arg0: {
                    method_2743: unknown;
                    method_3929: unknown;
                    field_1946: unknown;
                    js5ResourceProvider: unknown;
                    field_936: unknown;
                    field_2485: unknown;
                    field_2119: unknown;
                    clientParameters: unknown;
                    field_4056: unknown;
                    field_4062: unknown;
                    getMainState: unknown;
                    field_4055: unknown;
                    field_2177: unknown;
                    field_2256: unknown;
                    field_3685: unknown;
                    field_4236: unknown;
                    field_2255: unknown;
                    field_3318: unknown;
                    field_2178: unknown;
                }) => void;
                method_1898: (arg0: number, arg1: number) => void;
                method_434: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3944: (arg0: number) => void;
                method_3945: () => void;
                method_1808: (arg0: unknown) => void;
                method_3946: () => void;
                method_3947: (arg0: number) => undefined;
                method_2354: (arg0: { method_1908: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_2356: (arg0: { getInterfaceID: unknown; method_1908: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3948: (arg0: { method_1908: unknown; method_1909: unknown }, arg1: number) => void;
                method_2353: () => undefined;
                method_2315: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3644: unknown }
                ) => undefined;
                method_3949: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2265: (arg0: { method_1735: unknown; getStaticID: unknown; method_2265: unknown } | undefined) => class_69;
                method_3731: (
                    arg0: { method_2290: unknown; method_2275: unknown; method_1735: unknown; getStaticID: unknown; method_2265: unknown },
                    arg1: unknown
                ) => number;
                method_3732: (arg0: {
                    method_2287: unknown;
                    method_1735: unknown;
                    getStaticID: unknown;
                    method_2265: unknown;
                }) => string | null;
                method_3950: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2606: unknown;
                        getCurrentHeight: unknown;
                        method_2608: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2320: unknown;
                        method_1735: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3951: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2240: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2242: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2248: unknown;
                        method_2250: unknown;
                        getAspectRatioheight: unknown;
                        method_2290: unknown;
                        method_2233: unknown;
                        method_2236: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2238: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3644: unknown }
                ) => void;
                method_3952: (arg0: number) => void;
                method_2942: (
                    arg0: {
                        method_2290: unknown;
                        method_2233: unknown;
                        method_1735: unknown;
                        getStaticID: unknown;
                        method_2303: unknown;
                        method_2256: unknown;
                        method_2258: unknown;
                        method_2265: unknown;
                        method_2287: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2360: () => undefined;
                method_3639: (
                    arg0: { method_3644: unknown } | null,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3953: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_3283: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3282: (
                    arg0: unknown[],
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3954: () => unknown;
                method_3955: () => number;
                method_3956: () => number;
                method_2931: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2932: () => { texture: unknown; width: unknown; height: unknown; field_1096: unknown; field_1097: unknown };
                method_2943: (
                    arg0: {
                        method_2290: unknown;
                        method_2233: unknown;
                        method_2292: unknown;
                        method_2293: unknown;
                        method_2303: unknown;
                        method_1735: unknown;
                        getStaticID: unknown;
                        method_2265: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3957: (
                    arg0: { method_2279: unknown; method_1735: unknown; getStaticID: unknown; method_2265: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2314: () => undefined;
                method_3958: () => void;
            },
            arg1: {
                method_2743: () => { field_1897: unknown };
                method_3929: () => unknown;
                field_1946: { method_1483: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_936: {
                    field_1543: { method_844: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_478: () => unknown;
                    method_764: () => unknown;
                    method_1117: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1540: number;
                    field_1541: number;
                    method_765: () => unknown;
                    method_1112: () => unknown;
                    method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1114: () => unknown;
                };
                field_2485: typeof TransmissionManager;
                field_2119: typeof GameStateManager;
                clientParameters: { field_2699: { value: unknown } };
                field_4056: typeof RS2ClientConsole;
                field_4062: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_4055: typeof EntityOverlay;
                field_2177: typeof NPCList;
                field_2256: {
                    method_3930: () => number;
                    method_1814: (arg0: unknown) => unknown;
                    method_2947: (arg0: unknown) => unknown;
                };
                field_3685: {
                    mainDraw: () => unknown;
                    method_3715: () => number;
                    method_3760: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_154: () => unknown;
                    method_3756: (arg0: unknown) => unknown;
                    method_3752: (arg0: unknown) => unknown;
                };
                field_4236: { method_2175: (arg0: unknown) => unknown };
                field_2255: typeof MainLogicManager;
                field_3318: { method_2754: () => unknown };
                field_2178: typeof PlayerList;
            },
            arg2: number,
            arg3: number,
            arg4: boolean,
            arg5: {
                // 831 obf: bootstrap.x
                x: number;
                // 831 obf: bootstrap.y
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
        method_2305: () => number;
        method_2306: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2320: () => unknown;
        method_1735: () => number;
        method_2266: () => {
            getOpKey: () => unknown[];
            getOpKeyRepeatCycle: () => unknown;
            getOpKeyDelay: () => Int32Array<ArrayBufferLike>;
            getOpKeyChar: () => unknown[];
            getOpKeyModifiers: () => unknown[];
            getOpKeyRate: () => unknown[];
            setOpKeyRepeatCycle: (arg0: Int32Array) => void;
        };
        getStaticID: () => unknown;
        method_2268: () => unknown;
        method_2290: () => { getOnTargetEnter: () => unknown };
        method_2233: () => number;
        method_2256: () => number;
        method_2258: () => number;
        method_2265: () => unknown;
        method_2287: () => string;
        method_2279: () => unknown;
        method_2292: () => unknown;
        method_2293: () => unknown;
    }[],
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 831 obf: bootstrap.x
        x: number;
        // 831 obf: bootstrap.y
        y: number;
    }
): void => {
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        if (var2 === undefined || var2 === null) {
            continue;
        }
        if (var2.method_2252()) {
            continue;
        }
        const var3 = var2.method_1163();
        const var4 = var2.method_2234();
        const var5 =
            var2 === ComponentDrag.getLayer() ||
            var3 === ComponentType.field_2744 ||
            var2.method_2289() ||
            var2.method_2308() ||
            (
                (method_5192 as ((arg0: typeof var2) => ReturnType<typeof method_5192>) & typeof method_5192)(var2) as {
                    method_2178: () => unknown;
                }
            ).method_2178();
        if (!var5) {
            continue;
        }
        const var6 = arg2 + var2.getCurrentX();
        const var7 = arg3 + var2.getCurrentY();
        let var8 = var6 + var2.getCurrentWidth();
        let var9 = var7 + var2.getCurrentHeight();
        if (var3 === ComponentType.field_988) {
            var8++;
            var9++;
        }
        const var10 = var6 > arg4 ? var6 : arg4;
        const var11 = var7 > arg5 ? var7 : arg5;
        const var12 = var8 < arg6 ? var8 : arg6;
        const var13 = var9 < arg7 ? var9 : arg7;
        const var14 = !(var10 >= var12 || var11 >= var13);
        if (var2 === ComponentDrag.method_1917()) {
            ComponentDrag.method_1934(true);
            ComponentDrag.method_1927(var6, var7);
        }
        if (!var2.opKeyEnabled() && !var14) {
            continue;
        }
        let var15 = false;
        if (var3 === ComponentType.field_2747) {
            var15 =
                var2.method_2520() &&
                var2.method_2263() === 255 &&
                var2.method_2529() < 0 &&
                var2.method_2303() === -1 &&
                !var2.method_2509() &&
                var2.method_2507() === 0;
        }
        const var16 = arg8.x >= var10 && arg8.y >= var11 && arg8.x < var12 && arg8.y < var13;
        let var17 = false;
        if (var16) {
            if (var2.method_2260()) {
                for (let var18 = 0; var18 < field_6850.method_155(); var18++) {
                    const var19 = field_6850.getItem(var18);
                    if ((var19 as { method_2339: () => unknown }).method_2339()) {
                        (var19 as { cancel: () => void }).cancel();
                        (var19 as { method_2341: () => { method_2290: () => { method_2212: (arg0: boolean) => void } } })
                            .method_2341()
                            .method_2290()
                            .method_2212(false);
                    }
                }
                if (ComponentDrag.method_1917() !== null && ComponentDrag.method_1928() === 0) {
                    ComponentDrag.method_1919(null, null);
                    ComponentDrag.method_1920(null);
                }
                if (!field_6819.field_3685.isOpen()) {
                    field_6819.field_3685.method_154();
                }
                InterfaceManager.method_3642(undefined);
            }
            if (var15) {
            }
            if (!field_6853) {
                if (var2.method_2254() >= 0) {
                    field_6865 = var2.method_2254();
                } else if (var2.method_2260()) {
                    field_6865 = -1;
                }
            }
            if (!field_6819.field_3685.isOpen() && !arg0!.method_3644()) {
                (field_6819.field_3685.method_3756 as ((arg0: typeof var2) => void) & typeof field_6819.field_3685.method_3756)(var2);
            }
            if (Mouse.method_107(Mouse.field_547)) {
                var17 = true;
            }
        }
        let var20 = false;
        const var21 = Mouse.method_110();
        if (var21 !== undefined) {
            if (var21.button === Mouse.field_547 && (var21 as { position: { x: number } }).position.x >= var10 && (var21 as { position: { y: number } }).position.y >= var11 && (var21 as { position: { x: number } }).position.x < var12 && (var21 as { position: { y: number } }).position.y < var13) {
                if (var15) {
                    var20 = true;
                } else {
                    var20 = true;
                }
            }
        }
        if (var2.opKeyEnabled() && !field_6819.field_4056.isOpen()) {
            (method_5173 as ((arg0: typeof var2) => void) & typeof method_5173)(var2);
        }
        if (var20) {
            (
                method_5180 as ((arg0_2: typeof var2, arg1: number, arg2: number, arg3: typeof arg0) => ReturnType<typeof method_5180>) &
                    typeof method_5180
            )(var2, var21!.position.x - var6, var21!.position.y - var7, arg0);
        }
        if (var16 && ComponentDrag.method_1917() !== null && ComponentDrag.method_1917() !== var2) {
            if (var2.method_2260()) {
                ComponentDrag.method_1922(null);
            }
            if (((method_5192 as ((arg0: typeof var2) => ReturnType<typeof method_5192>) & typeof method_5192)(var2) as { method_2184: () => unknown; }).method_2184()) {
                ComponentDrag.method_1922(var2);
            }
        }
        if (var2 === ComponentDrag.getLayer()) {
            ComponentDrag.method_1936(true);
            ComponentDrag.method_1923([var6, var7], [var8, var9]);
        }
        (
            var2.method_2309 as ((
                arg0: typeof InterfaceManager,
                arg1: typeof field_6819,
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
                typeof var2.method_2309
        )(InterfaceManager, field_6819, var6, var7, var16, arg8, var20, arg2, arg3, arg4, arg5, arg6, arg7);
        if (var2.method_2289()) {
            (
                method_5174 as ((
                    arg0: typeof var2,
                    arg1: number,
                    arg2: number,
                    arg3: boolean,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: typeof var21
                ) => void) &
                    typeof method_5174
            )(var2, var6, var7, var20, var17, var16, var21);
        }
        if (var3 === ComponentType.field_2744) {
            const var22 = var6 - var2.method_2305();
            const var23 = var7 - var2.method_2306();
            method_5198(arg0, var2, var22, var23, var10, var11, var12, var13, arg8, var16);
        }
    }
};
// 831 obf: bootstrap.bud._ovw
(InterfaceManager.method_3639 as typeof InterfaceManager.method_3639 | typeof method_5199) = method_5199;

// 831 obf: bootstrap.bud.aK
method_5173 = (arg0) => {
    const var1 = arg0.method_2266();
    const var2 = var1.getOpKey();
    if (var2 === null) {
        return;
    }
    let var3 = var1.getOpKeyRepeatCycle();
    let var4 = var1.getOpKeyDelay();
    if (field_6829 > 0 || Keyboard.method_69() > 0) {
        const var5 = field_6819.field_2119.method_1607();
        const var6 = var1.getOpKeyChar();
        const var7 = var1.getOpKeyModifiers();
        const var8 = var1.getOpKeyRate();
        for (let var9 = 0; var9 < var2.length; var9++) {
            let var10 = false;
            let var11 = false;
            if (var6[var9] > 0) {
                for (let var12 = 0; var12 < field_6829; var12++) {
                    if (var6[var9] == field_6828[var12].keyChar) {
                        var10 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var9] as number) <= var5) {
                            var11 = true;
                        }
                        break;
                    }
                }
            }
            if (!var10 && var2[var9] !== undefined) {
                _ixj: for (let var13 = 0; var13 < var2[var9].length; var13++) {
                    if (Keyboard.isKeyHeld(var2[var9][var13] as number)) {
                        var10 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var9] as number) <= var5) {
                            const var14 = var7[var9][var13];
                            if (var14 != 0) {
                                if (((var14 as number) & field_6836) !== 0 && (Keyboard.method_62() || Keyboard.method_63() || Keyboard.method_64())) {
                                    continue _ixj;
                                }
                                if (((var14 as number) & field_6834) !== 0 && !Keyboard.method_63()) {
                                    continue _ixj;
                                }
                                if (((var14 as number) & field_6833) !== 0 && !Keyboard.method_64()) {
                                    continue _ixj;
                                }
                                if (((var14 as number) & field_6835) !== 0 && !Keyboard.method_62()) {
                                    continue _ixj;
                                }
                            }
                            var11 = true;
                        }
                        break _ixj;
                    }
                }
            }
            if (var11) {
                if (var9 < 10) {
                    (
                        method_5176 as ((
                            arg0_2: typeof arg0,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: number,
                            arg4: string
                        ) => ReturnType<typeof method_5176>) &
                            typeof method_5176
                    )(arg0, arg0.method_1735(), arg0.getStaticID(), var9 + 1, '');
                } else if (var9 === 10) {
                    method_5171();
                    method_5197(arg0, arg0.method_2268());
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

// 831 obf: bootstrap.bud.q
method_5174 = (arg0, arg1: number, arg2: number, arg3: boolean, arg4: boolean, arg5: boolean, arg6): void => {
    let var1: number | string;

    const var2 = arg0.method_2290();
    if (arg5 && field_6825 !== 0 && var2.getOnScrollWheel() !== null) {
        const var3: HookRequest = HookRequest(var2.getOnScrollWheel(), arg0.method_2233(), arg0, undefined, 0, field_6825, true);
        field_6850.method_1199(var3);
    }
    if (ComponentDrag.method_1917() !== null) {
        arg3 = false;
        arg4 = false;
    } else if (field_6819.field_3685.isOpen()) {
        arg3 = false;
        arg4 = false;
        arg5 = false;
    }

    if (var2.method_2188()) {
        if (!var2.method_2213() && arg3) {
            var2.method_2214(true);
            if (var2.getOnClick() !== null) {
                const var4: HookRequest = HookRequest(
                    var2.getOnClick(),
                    arg0.method_2233(),
                    arg0,
                    undefined,
                    arg6.position.x - arg1,
                    arg6.position.y - arg2,
                    true
                );
                field_6850.method_1199(var4);
            }
        }
        if (var2.method_2213() && arg4) {
            if (var2.getOnClickRepeat() !== null) {
                const var5: HookRequest = HookRequest(
                    var2.getOnClickRepeat(),
                    arg0.method_2233(),
                    arg0,
                    undefined,
                    Mouse.method_109().x - arg1,
                    Mouse.method_109().y - arg2,
                    true
                );
                field_6850.method_1199(var5);
            }
        }
        if (var2.method_2213() && !arg4) {
            var2.method_2214(false);
            if (var2.getOnRelease() !== null) {
                const var6: HookRequest = HookRequest(
                    var2.getOnRelease(),
                    arg0.method_2233(),
                    arg0,
                    undefined,
                    Mouse.method_109().x - arg1,
                    Mouse.method_109().y - arg2,
                    true
                );
                field_6852.method_1199(var6);
            }
        }
        if (arg4) {
            if (var2.getOnHold() !== null) {
                const var7: HookRequest = HookRequest(
                    var2.getOnHold(),
                    arg0.method_2233(),
                    arg0,
                    undefined,
                    Mouse.method_109().x - arg1,
                    Mouse.method_109().y - arg2,
                    true
                );
                field_6850.method_1199(var7);
            }
        }
        if (!var2.method_2211() && arg5) {
            var2.method_2212(true);
            if (var2.getOnMouseOver() !== null) {
                const var8: HookRequest = HookRequest(
                    var2.getOnMouseOver(),
                    arg0.method_2233(),
                    arg0,
                    undefined,
                    Mouse.method_109().x - arg1,
                    Mouse.method_109().y - arg2,
                    true
                );
                field_6850.method_1199(var8);
            }
        }
        if (var2.method_2211() && arg5) {
            if (var2.getOnMouseRepeat() !== null) {
                const var9: HookRequest = HookRequest(
                    var2.getOnMouseRepeat(),
                    arg0.method_2233(),
                    arg0,
                    undefined,
                    Mouse.method_109().x - arg1,
                    Mouse.method_109().y - arg2,
                    true
                );
                field_6850.method_1199(var9);
            }
        }
        if (var2.method_2211() && !arg5) {
            var2.method_2212(false);
            if (var2.getOnMouseLeave() !== null) {
                const var10: HookRequest = HookRequest(
                    var2.getOnMouseLeave(),
                    arg0.method_2233(),
                    arg0,
                    undefined,
                    Mouse.method_109().x - arg1,
                    Mouse.method_109().y - arg2,
                    true
                );
                field_6852.method_1199(var10);
            }
        }
    }
    if (var2.getOnTimer() !== null) {
        const var11: HookRequest = HookRequest(var2.getOnTimer(), arg0.method_2233(), arg0);
        field_6851.method_1199(var11);
    }
    const var12 = var2.method_2215();
    if (var2.method_2189()) {
        const var13 = field_6821.method_2223();
        if (var2.getOnVarcTransmit() !== null && var13 > var2.method_2223()) {
            const var14 = var2.getOnVarcTransmitList();
            if (var14 === null || var13 - var2.method_2223() > field_6821.method_3818()) {
                const var15: HookRequest = HookRequest(var2.getOnVarcTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var15);
            } else {
                _ixj: for (let var16 = var2.method_2223(); var16 < var13; var16++) {
                    const var17: unknown = field_6821.method_3822(var16);
                    for (let var18 = 0; var18 < var14.length; var18++) {
                        if (var14[var18] === var17) {
                            const var19: HookRequest = HookRequest(var2.getOnVarcTransmit(), arg0.method_2233(), arg0);
                            field_6850.method_1199(var19);
                            break _ixj;
                        }
                    }
                }
            }
            var2.method_2224(var13);
        }
        const var20 = field_6821.method_2225();
        if (var2.getOnVarcStrTransmit() !== null && var20 > var2.method_2225()) {
            const var21 = var2.getVarcStrTransmitList();
            if (var21 === null || var20 - var2.method_2225() > field_6821.method_3818()) {
                const var22: HookRequest = HookRequest(var2.getOnVarcStrTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var22);
            } else {
                _ixj: for (let var23 = var2.method_2225(); var23 < var20; var23++) {
                    const var24: unknown = field_6821.method_3824(var23);
                    for (let var25 = 0; var25 < var21.length; var25++) {
                        if (var21[var25] === var24) {
                            const var26: HookRequest = HookRequest(var2.getOnVarcStrTransmit(), arg0.method_2233(), arg0);
                            field_6850.method_1199(var26);
                            break _ixj;
                        }
                    }
                }
            }
            var2.method_2226(var20);
        }
        const var27 = field_6821.method_2227();
        if (var2.getOnVarClanTransmit() !== null && var27 > var2.method_2227()) {
            const var28 = var2.getOnVarClanTransmitList();
            if (var28 === null || var27 - var2.method_2227() > field_6821.method_3818()) {
                const var29: HookRequest = HookRequest(var2.getOnVarClanTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var29);
            } else {
                _ixj: for (let var30 = var2.method_2227(); var30 < var27; var30++) {
                    const var31: unknown = field_6821.method_3825(var30);
                    for (let var32 = 0; var32 < var28.length; var32++) {
                        if (var28[var32] === var31) {
                            const var33: HookRequest = HookRequest(var2.getOnVarClanTransmit(), arg0.method_2233(), arg0);
                            field_6850.method_1199(var33);
                            break _ixj;
                        }
                    }
                }
            }
            var2.method_2228(var27);
        }
        const var34 = field_6821.method_2217();
        if (var2.getOnVarTransmit() !== null && var34 > var2.method_2217()) {
            const var35 = var2.getOnVarTransmitList();
            if (var35 === null || var34 - var2.method_2217() > field_6821.method_3818()) {
                const var36: HookRequest = HookRequest(var2.getOnVarTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var36);
            } else {
                _ixj: for (let var37 = var2.method_2217(); var37 < var34; var37++) {
                    const var38: unknown = field_6821.method_3820(var37);
                    for (let var39 = 0; var39 < var35.length; var39++) {
                        if (var35[var39] === var38) {
                            const var40: HookRequest = HookRequest(var2.getOnVarTransmit(), arg0.method_2233(), arg0);
                            field_6850.method_1199(var40);
                            break _ixj;
                        }
                    }
                }
            }
            var2.method_2218(var34);
        }
        if (var2.getOnInvTransmit() !== null) {
            const var41 = field_6821.method_2219();
            const var42 = var2.method_2219();
            if (var41 > var42) {
                if (var2.getOnInvTransmitList() === null || var41 - var42 > field_6821.method_3818()) {
                    const var43: HookRequest = HookRequest(var2.getOnInvTransmit(), arg0.method_2233(), arg0);
                    field_6850.method_1199(var43);
                } else {
                    const var44 = var2.getOnInvTransmitList();
                    _ixj: for (let var45 = var42; var45 < var41; var45++) {
                        const var46 = field_6821.method_3826(var45);
                        for (let var47 = 0; var47 < (var44 as { length: number }).length; var47++) {
                            if ((var44 as unknown[])[var47] === var46) {
                                const var48: HookRequest = HookRequest(var2.getOnInvTransmit(), arg0.method_2233(), arg0);
                                field_6850.method_1199(var48);
                                break _ixj;
                            }
                        }
                    }
                }
                var2.method_2220(var41);
            }
        }
        if (var2.getOnStatTransmit() !== null) {
            const var49 = field_6821.method_2221();
            const var50 = var2.method_2221();
            if (var49 > var50) {
                if (var2.getOnStatTransmitList() === null || var49 - var50 > field_6821.method_3818()) {
                    const var51: HookRequest = HookRequest(var2.getOnStatTransmit(), arg0.method_2233(), arg0);
                    field_6850.method_1199(var51);
                } else {
                    const var52 = var2.getOnStatTransmitList();
                    _ixj: for (let var53 = var50; var53 < var49; var53++) {
                        const var54 = field_6821.method_3827(var53);
                        for (let var55 = 0; var55 < (var52 as { length: number }).length; var55++) {
                            if ((var52 as unknown[])[var55] === var54) {
                                const var56: HookRequest = HookRequest(var2.getOnStatTransmit(), arg0.method_2233(), arg0);
                                field_6850.method_1199(var56);
                                break _ixj;
                            }
                        }
                    }
                }
                var2.method_2222(var49);
            }
        }
        if (var2.getOnChatTransmit() !== null) {
            if (field_6821.method_3828() >= var12) {
                const var57: HookRequest = HookRequest(var2.getOnChatTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var57);
            }
        }
        if (var2.getOnFriendTransmit() !== null) {
            if (field_6821.method_3829() >= var12) {
                const var58: HookRequest = HookRequest(var2.getOnFriendTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var58);
            }
        }
        if (var2.getOnClanTransmit() !== null) {
            if (field_6821.method_3832() >= var12) {
                const var59: HookRequest = HookRequest(var2.getOnClanTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var59);
            }
        }
        if (var2.getOnClanSettingsTransmit() !== null) {
            if (field_6821.method_3834() >= var12) {
                const var60: HookRequest = HookRequest(var2.getOnClanSettingsTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var60);
            }
        }
        if (var2.getOnClanChannelTransmit() !== null) {
            if (field_6821.method_3836() >= var12) {
                const var61: HookRequest = HookRequest(var2.getOnClanChannelTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var61);
            }
        }
        if (var2.getOnStockTransmit() !== null) {
            if (field_6821.method_3837() >= var12) {
                const var62: HookRequest = HookRequest(var2.getOnStockTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var62);
            }
        }
        if (var2.getOnMiscTransmit() !== null) {
            if (field_6821.method_3830() >= var12) {
                const var63: HookRequest = HookRequest(var2.getOnMiscTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var63);
            }
        }
        if (var2.getOnPlayerGroupTransmit() !== null) {
            if (field_6821.method_3838() >= var12) {
                const var64: HookRequest = HookRequest(var2.getOnPlayerGroupTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var64);
            }
        }
        if (var2.getOnPlayerGroupVarpTransmit() !== null) {
            if (field_6821.method_3839() >= var12) {
                const var65: HookRequest = HookRequest(var2.getOnPlayerGroupVarpTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var65);
            }
        }
        if (var2.getOnCameraUpdateTransmit() !== null) {
            if (field_6821.method_3840() >= var12) {
                const var66: HookRequest = HookRequest(var2.getOnCameraUpdateTransmit(), arg0.method_2233(), arg0);
                field_6850.method_1199(var66);
            }
        }
    }
    if (var2.getOnCamFinished() !== null) {
        if (field_6821.method_3841() >= var12) {
            const var67: HookRequest = HookRequest(var2.getOnCamFinished(), arg0.method_2233(), arg0);
            field_6850.method_1199(var67);
        }
    }
    var2.method_2216(field_6821.method_3817());
    if (var2.getOnKey() !== null) {
        for (let var68 = 0; var68 < field_6829; var68++) {
            const var69: HookRequest = HookRequest(
                var2.getOnKey(),
                arg0.method_2233(),
                arg0,
                undefined,
                undefined,
                undefined,
                undefined,
                field_6828[var68].keyCode,
                field_6828[var68].keyChar
            );
            field_6850.method_1199(var69);
        }
    }
    if (var2.getOnGamepadButton() !== null && field_6830 > 0) {
        for (var1 = 0; var1 < field_6830; var1++) {
            const var70 = field_6832[var1];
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
                    arg12: number | undefined,
                    arg13: unknown
                ) => HookRequest) &
                    typeof HookRequest
            )(
                var2.getOnGamepadButton(),
                arg0.method_2233(),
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
                var70.value as number | undefined,
                var70.field_546
            );
            field_6850.method_1199(var71);
        }
    }
    if (var2.getOnGamepadButtonHeld() !== null) {
        const var72 = GamepadInput.method_100();
        if (GamepadInput.method_99() !== 0) {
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
                        arg0.method_2233(),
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
                    field_6850.method_1199(var73);
                }
            }
        }
    }
    if (!field_6819.field_2255.method_3070()) {
        if (var2.getOnGamepadTrigger() !== null) {
            const var74 = GamepadInput.method_98();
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
                        arg0.method_2233(),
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
                    field_6850.method_1199(var76);
                }
            }
        }
        if (var2.getOnGamepadAxis() !== null) {
            const var77 = GamepadInput.method_97();
            for (const var78 in var77 as typeof var77 & Record<string, unknown>) {
                if (Math.abs((var77 as typeof var77 & Record<string, number>)[var78]) > GamepadInput.field_509) {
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
                        arg0.method_2233(),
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
                    field_6850.method_1199(var79);
                }
            }
        }
    }
};

// 831 obf: bootstrap.bud.y
const method_5200 = (
    arg0: { getInterfaceID: () => unknown } | undefined,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown
): void => {
    const var1 = (
        field_6823.method_1815 as ((arg0: unknown) => { method_420: (arg0: unknown) => void } | null) & typeof field_6823.method_1815
    )(arg0!.getInterfaceID());
    (
        method_5175 as ((
            arg0: unknown,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5_2: typeof arg5,
            arg6_2: typeof arg6
        ) => void) &
            typeof method_5175
    )((var1 as typeof var1 & { getTopLevelComponents: () => unknown }).getTopLevelComponents(), arg1, arg2, arg3, arg4, arg5, arg6);
};
// 831 obf: bootstrap.bud._ovy
InterfaceManager.method_3953 = method_5200;

// 831 obf: bootstrap.bud.u
const method_5201 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => {
    const var1 = field_6841[arg0];
    if (var1 === undefined || !(var1 as { method_1906: () => unknown }).method_1906()) {
        return;
    }
    method_5200(var1, arg1, arg2, arg3, arg4, arg5, arg6);
};
// 831 obf: bootstrap.bud._owa
InterfaceManager.method_3283 = method_5201;

// 831 obf: bootstrap.bud.t
method_5175 = (
    arg0: {
        method_2252: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_2285: () => number;
        method_1080: (
            arg0: {
                method_2743: () => { field_1897: unknown };
                method_3929: () => unknown;
                field_1946: { method_1483: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_936: {
                    field_1543: { method_844: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_478: () => unknown;
                    method_764: () => unknown;
                    method_1117: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1540: number;
                    field_1541: number;
                    method_765: () => unknown;
                    method_1112: () => unknown;
                    method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1114: () => unknown;
                };
                field_2485: typeof TransmissionManager;
                field_2119: typeof GameStateManager;
                clientParameters: { field_2699: { value: unknown } };
                field_4056: typeof RS2ClientConsole;
                field_4062: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_4055: typeof EntityOverlay;
                field_2177: typeof NPCList;
                field_2256: {
                    method_3930: () => number;
                    method_1814: (arg0: unknown) => unknown;
                    method_2947: (arg0: unknown) => unknown;
                };
                field_3685: {
                    mainDraw: () => unknown;
                    method_3715: () => number;
                    method_3760: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_154: () => unknown;
                    method_3756: (arg0: unknown) => unknown;
                    method_3752: (arg0: unknown) => unknown;
                };
                field_4236: { method_2175: (arg0: unknown) => unknown };
                field_2255: typeof MainLogicManager;
                field_3318: { method_2754: () => unknown };
                field_2178: typeof PlayerList;
            },
            arg1: number,
            arg2: number
        ) => unknown;
        method_2307: (
            arg0: {
                method_3637: () => unknown;
                method_1807: () => InterfaceList;
                method_2311: () => typeof ComponentPool;
                method_3694: () => number;
                method_3888: () => unknown[];
                method_69: () => number;
                method_3692: () => unknown[];
                method_3693: () => number;
                method_3691: () => void;
                method_99: () => number;
                method_3931: () => unknown[];
                method_3932: () => number;
                method_3933: () => boolean;
                method_3934: () => unknown;
                method_2355: (arg0: number) => undefined;
                method_2312: () => unknown;
                method_2313: (arg0: { method_1735: unknown; getStaticID: unknown }) => void;
                method_3642: (arg0: { pack: unknown } | undefined) => void;
                method_2777: () => void;
                method_3927: () => boolean;
                method_3082: () => boolean;
                method_3935: (arg0: boolean) => void;
                method_3067: () => unknown;
                method_3638: (arg0: unknown) => void;
                method_2807: () => { x: unknown; y: unknown; w: unknown; field_1253: unknown };
                method_3636: () => boolean;
                method_3936: (arg0: boolean) => void;
                method_2358: (arg0: unknown) => void;
                method_2359: () => boolean;
                method_3723: () => number;
                method_3729: () => number;
                method_3727: () => string | null;
                method_3937: (arg0: string | null) => void;
                method_3728: () => null;
                method_3938: (arg0: unknown) => void;
                method_3730: () => number;
                method_2944: () => unknown;
                method_2945: () => unknown;
                method_2946: () => number;
                method_2750: (arg0: number) => void;
                method_2751: (arg0: number) => void;
                method_2748: (arg0: number) => void;
                method_3734: () => number;
                method_3733: () => number;
                method_2749: (arg0: number) => void;
                method_2357: () => number;
                method_3939: (arg0: { method_2863: unknown; method_2865: unknown }) => void;
                method_3940: () => undefined;
                method_3941: () => undefined;
                method_3942: (arg0: boolean) => void;
                method_3943: () => boolean;
                method_21: (arg0: {
                    method_2743: unknown;
                    method_3929: unknown;
                    field_1946: unknown;
                    js5ResourceProvider: unknown;
                    field_936: unknown;
                    field_2485: unknown;
                    field_2119: unknown;
                    clientParameters: unknown;
                    field_4056: unknown;
                    field_4062: unknown;
                    getMainState: unknown;
                    field_4055: unknown;
                    field_2177: unknown;
                    field_2256: unknown;
                    field_3685: unknown;
                    field_4236: unknown;
                    field_2255: unknown;
                    field_3318: unknown;
                    field_2178: unknown;
                }) => void;
                method_1898: (arg0: number, arg1: number) => void;
                method_434: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3944: (arg0: number) => void;
                method_3945: () => void;
                method_1808: (arg0: unknown) => void;
                method_3946: () => void;
                method_3947: (arg0: number) => undefined;
                method_2354: (arg0: { method_1908: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_2356: (arg0: { getInterfaceID: unknown; method_1908: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3948: (arg0: { method_1908: unknown; method_1909: unknown }, arg1: number) => void;
                method_2353: () => undefined;
                method_2315: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3644: unknown }
                ) => undefined;
                method_3949: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2265: (arg0: { method_1735: unknown; getStaticID: unknown; method_2265: unknown } | undefined) => class_69;
                method_3731: (
                    arg0: { method_2290: unknown; method_2275: unknown; method_1735: unknown; getStaticID: unknown; method_2265: unknown },
                    arg1: unknown
                ) => number;
                method_3732: (arg0: {
                    method_2287: unknown;
                    method_1735: unknown;
                    getStaticID: unknown;
                    method_2265: unknown;
                }) => string | null;
                method_3950: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2606: unknown;
                        getCurrentHeight: unknown;
                        method_2608: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2320: unknown;
                        method_1735: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3951: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2240: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2242: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2248: unknown;
                        method_2250: unknown;
                        getAspectRatioheight: unknown;
                        method_2290: unknown;
                        method_2233: unknown;
                        method_2236: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2238: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3644: unknown }
                ) => void;
                method_3952: (arg0: number) => void;
                method_2942: (
                    arg0: {
                        method_2290: unknown;
                        method_2233: unknown;
                        method_1735: unknown;
                        getStaticID: unknown;
                        method_2303: unknown;
                        method_2256: unknown;
                        method_2258: unknown;
                        method_2265: unknown;
                        method_2287: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2360: () => undefined;
                method_3639: (
                    arg0: { method_3644: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3953: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_3283: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3282: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3954: () => unknown;
                method_3955: () => number;
                method_3956: () => number;
                method_2931: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2932: () => { texture: unknown; width: unknown; height: unknown; field_1096: unknown; field_1097: unknown };
                method_2943: (
                    arg0: {
                        method_2290: unknown;
                        method_2233: unknown;
                        method_2292: unknown;
                        method_2293: unknown;
                        method_2303: unknown;
                        method_1735: unknown;
                        getStaticID: unknown;
                        method_2265: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3957: (
                    arg0: { method_2279: unknown; method_1735: unknown; getStaticID: unknown; method_2265: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2314: () => undefined;
                method_3958: () => void;
            },
            arg1: {
                method_2743: () => { field_1897: unknown };
                method_3929: () => unknown;
                field_1946: { method_1483: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_936: {
                    field_1543: { method_844: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_478: () => unknown;
                    method_764: () => unknown;
                    method_1117: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1540: number;
                    field_1541: number;
                    method_765: () => unknown;
                    method_1112: () => unknown;
                    method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1114: () => unknown;
                };
                field_2485: typeof TransmissionManager;
                field_2119: typeof GameStateManager;
                clientParameters: { field_2699: { value: unknown } };
                field_4056: typeof RS2ClientConsole;
                field_4062: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_4055: typeof EntityOverlay;
                field_2177: typeof NPCList;
                field_2256: {
                    method_3930: () => number;
                    method_1814: (arg0: unknown) => unknown;
                    method_2947: (arg0: unknown) => unknown;
                };
                field_3685: {
                    mainDraw: () => unknown;
                    method_3715: () => number;
                    method_3760: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_154: () => unknown;
                    method_3756: (arg0: unknown) => unknown;
                    method_3752: (arg0: unknown) => unknown;
                };
                field_4236: { method_2175: (arg0: unknown) => unknown };
                field_2255: typeof MainLogicManager;
                field_3318: { method_2754: () => unknown };
                field_2178: typeof PlayerList;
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
    field_6819.field_936.method_764();
    field_6819.field_936.method_1117(arg3, arg4, arg5, arg6);
    if (field_6819.field_936.field_1540 <= 0 || field_6819.field_936.field_1541 <= 0) {
        field_6819.field_936.method_765();
        return;
    }
    const var1 = ComponentDrag.method_1917();
    for (let var2 = 0; var2 < arg0.length; var2++) {
        const var3 = arg0[var2];
        if (var3 === undefined || var3 === null) {
            continue;
        }
        if (var3.method_2252() && !(isWideLoginFooter as ((arg0: typeof var3, arg1: unknown) => boolean) & typeof isWideLoginFooter)(var3, (field_6819.field_2119.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_3855: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => number }).getLoginInterface())) {
            continue;
        }
        let var4 = arg1 + var3.getCurrentX();
        let var5 = arg2 + var3.getCurrentY();
        if (var1 === var3) {
            const var6 = var3.method_2285();
            if (var6 === DragRenderBehaviour.field_2750 || var6 === DragRenderBehaviour.field_2752 || (((method_5192 as ((arg0: typeof var1) => ReturnType<typeof method_5192>) & typeof method_5192)(var1) as { method_2186: () => unknown; }).method_2186() && var6 !== DragRenderBehaviour.field_2753)) {
                if (!ComponentDrag.method_1937()) {
                    ComponentDrag.method_1938(true);
                    ComponentDrag.method_1940(arg1, arg2);
                    continue;
                }
            }
            if (ComponentDrag.method_1931() && ComponentDrag.method_1935() && var6 !== DragRenderBehaviour.field_2753) {
                const var7 = method_5182();
                var4 = var7[0];
                var5 = var7[1];
            }
        }
        if ((var3.method_1080 as ((arg0: typeof field_6819, arg1: number, arg2: number) => ReturnType<typeof var3.method_1080>) & typeof var3.method_1080)(field_6819, var4, var5)) {
            (
                var3.method_2307 as ((arg0: typeof InterfaceManager, arg1: typeof field_6819, arg2: number, arg3: number) => void) &
                    typeof var3.method_2307
            )(InterfaceManager, field_6819, var4, var5);
        }
    }
    field_6819.field_936.method_765();
};
// 831 obf: bootstrap.bud._owb
(InterfaceManager.method_3282 as typeof InterfaceManager.method_3282 | typeof method_5175) = method_5175;
// 831 obf: bootstrap.bud.Q
let field_6873: Framebuffer;

// 831 obf: bootstrap.bud._owc
InterfaceManager.method_3954 = () => {
    return field_6873;
};
// 831 obf: bootstrap.bud.O
let field_6874: number;

// 831 obf: bootstrap.bud._owe
InterfaceManager.method_3955 = (): number => {
    return field_6874;
};
// 831 obf: bootstrap.bud.bg
let field_6875: number;

// 831 obf: bootstrap.bud._owf
InterfaceManager.method_3956 = (): number => {
    return field_6875;
};

// 831 obf: bootstrap.bud.o
const method_5202 = (arg0: number, arg1: number, arg2: unknown): void => {
    field_6819.field_936.field_1543.method_844();
    field_6819.field_936.method_1112();
    field_6874 = arg0;
    field_6875 = arg1;
    if (field_6873 === undefined || field_6873.getWidth() < field_6874 || field_6873.getHeight() < field_6875) {
        if (field_6873 !== undefined) {
            field_6873.method_418();
        }
        field_6873 = field_6819.field_936.method_450(
            Math.max(field_6873 === undefined ? 0 : field_6873.getWidth(), field_6874),
            Math.max(field_6873 === undefined ? 0 : field_6873.getHeight(), field_6875),
            true,
            false,
            false
        );
        field_6873.method_417();
    }
    field_6819.field_936.bindOnscreenFramebuffer(field_6873);
    EffectManager.method_759(arg2 as EffectState);
    field_6819.field_936.method_452(0, 0, field_6874, field_6875);
    field_6819.field_936.method_766(0, 0, field_6874, field_6875);
    field_6819.field_936.gl.clear(field_6819.field_936.gl.DEPTH_BUFFER_BIT | field_6819.field_936.gl.COLOR_BUFFER_BIT);
};
// 831 obf: bootstrap.bud._owg
InterfaceManager.method_2931 = method_5202;
// 831 obf: bootstrap.bud.c
const field_6876 = {
    // 831 obf: bootstrap.bud.texture
    texture: undefined,
    // 831 obf: bootstrap.bud.width
    width: undefined as number | undefined,
    // 831 obf: bootstrap.bud.height
    height: undefined as number | undefined,
    // 831 obf: bootstrap.bud._gkq
    field_1096: undefined as number | undefined,
    // 831 obf: bootstrap.bud._gkr
    field_1097: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_1096: number; field_1097: number };

// 831 obf: bootstrap.bud._owi
InterfaceManager.method_2932 = () => {
    field_6819.field_936.bindOnscreenFramebuffer(null);
    field_6819.field_936.method_1114();
    (
        EffectManager.method_759 as ((arg0: null) => void) & typeof EffectManager.method_759 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_759)
    )(EffectManager.method_757());
    field_6876.texture = field_6873.method_451();
    field_6876.width = field_6874;
    field_6876.height = field_6875;
    field_6876.field_1096 = field_6874 / field_6873.getWidth();
    field_6876.field_1097 = field_6875 / field_6873.getHeight();
    return field_6876;
};

// 831 obf: bootstrap.bud._owk
Object.defineProperty(InterfaceManager, 'method_2943', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 831 obf: bootstrap._hpo
            method_2290: () => { getOnOp: () => unknown };

            // 831 obf: bootstrap._ghq
            method_2233: () => number;

            // 831 obf: bootstrap._hpq
            method_2292: () => unknown;

            // 831 obf: bootstrap._hpr
            method_2293: () => unknown;

            // 831 obf: bootstrap._hqg
            method_2303: () => number;

            // 831 obf: bootstrap._hlm
            method_1735: () => number;

            // 831 obf: bootstrap._hlo
            getStaticID: () => number;

            // 831 obf: bootstrap._hod
            method_2265: () => class_69 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => {
        if (arg0 === null) {
            return;
        }
        const var1 = arg0.method_2290();
        if (var1 !== undefined && var1.getOnOp() !== null) {
            const var2 = HookRequest(
                var1.getOnOp(),
                arg0.method_2233(),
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
            field_6819.field_2256.method_2947(var2);
        }
        if (!(method_5192(arg0) as { method_2180: (arg0: number) => unknown }).method_2180(arg3 - 1)) {
            return;
        }
        const var3 = field_6819.field_3318.method_2754();
        if (var3 === undefined) {
            return;
        }
        if (arg0.method_2292() !== undefined) {
            (
                method_5178 as ((
                    arg0: typeof var3,
                    arg1_2: number,
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown,
                    arg5: unknown
                ) => void) &
                    typeof method_5178
            )(var3, arg3, arg1, arg2, arg0.method_2292(), arg0.method_2293());
        } else if (arg3 === 1) {
            (
                method_5177 as ((
                    arg0: typeof var3,
                    arg1_2: { field_105: number; field_106: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5177
            )(var3, ClientProt.field_3214, arg1, arg2, arg0.method_2303());
        } else if (arg3 === 2) {
            (
                method_5177 as ((
                    arg0: typeof var3,
                    arg1_2: { field_105: number; field_106: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5177
            )(var3, ClientProt.field_3215, arg1, arg2, arg0.method_2303());
        } else if (arg3 === 3) {
            (
                method_5177 as ((
                    arg0: typeof var3,
                    arg1_2: { field_105: number; field_106: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5177
            )(var3, ClientProt.field_3216, arg1, arg2, arg0.method_2303());
        } else if (arg3 === 4) {
            (
                method_5177 as ((
                    arg0: typeof var3,
                    arg1_2: { field_105: number; field_106: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5177
            )(var3, ClientProt.field_3217, arg1, arg2, arg0.method_2303());
        } else if (arg3 === 5) {
            (
                method_5177 as ((
                    arg0: typeof var3,
                    arg1_2: { field_105: number; field_106: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5177
            )(var3, ClientProt.field_3218, arg1, arg2, arg0.method_2303());
        } else if (arg3 === 6) {
            (
                method_5177 as ((
                    arg0: typeof var3,
                    arg1_2: { field_105: number; field_106: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5177
            )(var3, ClientProt.field_3219, arg1, arg2, arg0.method_2303());
        } else if (arg3 === 7) {
            (
                method_5177 as ((
                    arg0: typeof var3,
                    arg1_2: { field_105: number; field_106: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5177
            )(var3, ClientProt.field_3220, arg1, arg2, arg0.method_2303());
        } else if (arg3 === 8) {
            (
                method_5177 as ((
                    arg0: typeof var3,
                    arg1_2: { field_105: number; field_106: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5177
            )(var3, ClientProt.field_3221, arg1, arg2, arg0.method_2303());
        } else if (arg3 === 9) {
            (
                method_5177 as ((
                    arg0: typeof var3,
                    arg1_2: { field_105: number; field_106: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5177
            )(var3, ClientProt.field_3222, arg1, arg2, arg0.method_2303());
        } else if (arg3 === 10) {
            (
                method_5177 as ((
                    arg0: typeof var3,
                    arg1_2: { field_105: number; field_106: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5177
            )(var3, ClientProt.field_3223, arg1, arg2, arg0.method_2303());
        }
    }
});
// 831 obf: bootstrap.bud.k
method_5176 = InterfaceManager.method_2943;

// 831 obf: bootstrap.bud.aM
method_5177 = (arg0, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
    const var1 = arg0.method_2384(arg1);
    var1.packet.method_263(arg4);
    var1.packet.method_281(arg2);
    var1.packet.method_264(arg3);
    arg0.method_2385(var1);
};

// 831 obf: bootstrap.bud.aJ
method_5178 = (arg0, arg1: number, arg2: unknown, arg3: unknown, arg4, arg5: unknown): void => {
    const var1 = arg0.method_2384(ClientProt.field_3300);
    var1.packet.method_210(7 + arg4.length + 1 + 1);
    var1.packet.method_255(arg5);
    var1.packet.method_265(arg3);
    var1.packet.method_221(arg4);
    var1.packet.method_255(arg1);
    var1.packet.method_281(arg2);
    arg0.method_2385(var1);
};

// 831 obf: bootstrap.bud.aV
method_5179 = (): void => {
    const var1 = field_6819.field_3318.method_2754();
    const var2 = var1.method_2384(ClientProt.field_3264);
    const var3 = field_6844!.pack();
    (var2 as { packet: { method_282: (arg0: unknown) => void } }).packet.method_282(var3);
    var1.method_2385(var2 as { packet: unknown });
};

// 831 obf: bootstrap.bud._owm
InterfaceManager.method_3957 = (arg0, arg1: number, arg2: number, arg3: { method_3644: () => unknown } | null) => {
    if (ComponentDrag.method_1917() !== null || field_6819.field_3685.isOpen()) {
        return;
    }
    if (arg0 === null) {
        return;
    }
    const var1 = method_5192(arg0);
    if ((var1 as { method_2183: () => number }).method_2183() === 0 && !(var1 as { method_2186: () => unknown }).method_2186() && arg0.method_2279() === null) {
        return;
    }
    ComponentDrag.method_1919(arg0, arg3);
    let var2 = method_5183();
    if (var2 === null) {
        var2 = arg0.method_2279();
    }
    ComponentDrag.method_1920(var2);
    ComponentDrag.method_1925(arg1, arg2);
    ComponentDrag.method_1929(0);
    ComponentDrag.method_1932(false);
};
// 831 obf: bootstrap.bud.i
method_5180 = InterfaceManager.method_3957;

// 831 obf: bootstrap.bud.az
method_5181 = () => {
    const var1 = ComponentDrag.method_1917();
    ComponentDrag.method_1930();
    if (!ComponentDrag.method_1933() || !ComponentDrag.method_1935()) {
        if (ComponentDrag.method_1928() > 1) {
            ComponentDrag.method_1919(null, null);
            ComponentDrag.method_1920(null);
        }
        return;
    }
    const var2 = method_5182();
    let var3: number;
    let var4: number;
    if (ComponentDrag.method_1941()) {
        var3 = var2[0];
        var4 = var2[1];
    } else {
        const var5 = (ComponentDrag.getBounds() as { method_989: () => unknown }).method_989();
        var3 = var2[0] - (var5 as number[])[0] + (ComponentDrag.getLayer() as { method_2305: () => number }).method_2305();
        var4 = var2[1] - (var5 as number[])[1] + (ComponentDrag.getLayer() as { method_2306: () => number }).method_2306();
    }
    if (!Mouse.method_108()) {
        if (ComponentDrag.method_1931()) {
            method_5171();
            const var6: HookProperties = (var1 as { method_2290: () => HookProperties }).method_2290();
            let var7 = null;
            if (var6 !== undefined) {
                var7 = var6.getOnDragComplete();
            }
            if (var7 !== null) {
                let var8 = ComponentDrag.method_1921();
                const var9 = method_5183();
                let var10 = var8;
                let var11 = false;
                while (
                    var10 !== undefined &&
                    var10 !== null &&
                    var9 != null &&
                    (var10 as { method_1908: () => number }).method_1908() !== -1 &&
                    var9 !== ComponentDrag.method_1942()
                ) {
                    if ((var10 as { method_1735: () => unknown }).method_1735() === (var9 as typeof var9 & { method_1735: () => unknown }).method_1735()) {
                        var11 = true;
                        break;
                    }
                    var10 = (
                        field_6823.getStaticComponent as ((
                            arg0: unknown,
                            arg1: unknown
                        ) => ReturnType<typeof field_6823.getStaticComponent>) &
                            typeof field_6823.getStaticComponent
                    )((var10 as { method_1908: () => unknown }).method_1908(), (var10 as { getLayerID: () => unknown }).getLayerID());
                }
                if (var10 !== undefined && var9 !== undefined && var9 !== ComponentDrag.method_1942() && !var11) {
                    var8 = undefined;
                }
                const var12: HookRequest = HookRequest(
                    var7,
                    (var1 as { method_2233: () => number }).method_2233(),
                    var1,
                    var8,
                    var3,
                    var4,
                    true
                );
                field_6819.field_2256.method_2947(var12);
            }
            if (ComponentDrag.method_1921() !== null && method_5183() !== null) {
                method_5184();
            }
        } else {
            const var13 = ComponentDrag.method_1924();
            const var14: number[] = ComponentDrag.method_1926();
            field_6819.field_3685.method_3752({
                x: (var13[0] as number) + var14[0],
                y: (var13[1] as number) + var14[1]
            });
        }
        ComponentDrag.method_1919(null, null);
        ComponentDrag.method_1920(null);
    } else {
        if (ComponentDrag.method_1928() > (var1 as { method_2283: () => number }).method_2283()) {
            const var15: number[] = ComponentDrag.method_1926();
            const var16 = var2[0] - var15[0];
            const var17 = var2[1] - var15[1];
            const var18 = (var1 as { method_2281: () => unknown }).method_2281();
            if (var16 > (var18 as number) || var16 < -(var18 as number) || var17 > (var18 as number) || var17 < -(var18 as number)) {
                ComponentDrag.method_1932(true);
            }
        }
        const var19: HookProperties = (var1 as { method_2290: () => HookProperties }).method_2290();
        let var20 = null;
        if (var19 !== undefined) {
            var20 = var19.getOnDrag();
        }
        if (var20 !== null && ComponentDrag.method_1931()) {
            const var21: HookRequest = HookRequest(
                var20,
                (var1 as { method_2233: () => number }).method_2233(),
                var1,
                undefined,
                var3,
                var4,
                true
            );
            field_6819.field_2256.method_2947(var21);
        }
    }
};

// 831 obf: bootstrap.bud.aD
method_5182 = () => {
    const var1 = ComponentDrag.method_1917();
    const var2 = Mouse.method_109();
    const var3 = ComponentDrag.method_1924();
    const var4 = [var2.x - (var3[0] as number), var2.y - (var3[1] as number)];
    const var5 = ComponentDrag.getBounds();
    const var6 = (var5 as { method_989: () => unknown }).method_989();
    const var7 = (var5 as { method_990: () => unknown }).method_990();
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

// 831 obf: bootstrap.bud.bb
method_5183 = () => {
    let var1 = ComponentDrag.method_1917();
    const var2 = (method_5192 as ((arg0: typeof var1) => ReturnType<typeof method_5192>) & typeof method_5192)(var1);
    if ((var2 as { method_2186: () => unknown }).method_2186()) {
        return ComponentDrag.method_1942();
    }
    const var3 = (var2 as { method_2183: () => unknown }).method_2183();
    if (var3 === 0) {
        return null;
    }
    for (let var4 = 0; var4 < (var3 as number); var4++) {
        var1 = (
            method_5190 as ((arg0: typeof var1, arg1: null) => ReturnType<typeof method_5190>) & typeof method_5190 as ((
                arg0: typeof var1,
                arg1: unknown
            ) => unknown) &
                (((arg0: typeof var1, arg1: null) => ReturnType<typeof method_5190>) & typeof method_5190)
        )(var1, ComponentDrag.method_1918());
        if (var1 === null || var1 === undefined) {
            return ComponentDrag.method_1942();
        }
    }
    return var1;
};

// 831 obf: bootstrap.bud._owo
Object.defineProperty(InterfaceManager, 'method_2314', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        if (field_6843 === null) {
            return;
        }
        const var1 = field_6819.field_3318.method_2754();
        const var2 = var1.method_2384(ClientProt.field_3256);
        (var2 as { packet: { method_282: (arg0: unknown) => void } }).packet.method_282(field_6843.method_1735());
        (var2 as { packet: { method_264: (arg0: unknown) => void } }).packet.method_264(field_6843.getStaticID());
        var1.method_2385(var2 as { packet: unknown });
    }
});

// 831 obf: bootstrap.bud._owq
InterfaceManager.method_3958 = (): void => {
    const var1 = ComponentDrag.method_1917();
    const var2 = ComponentDrag.method_1921();
    if (var1 === null || var2 === null) {
        throw new Error('669 ');
    }
    const var3 = field_6819.field_3318.method_2754();
    const var4 = var3.method_2384(ClientProt.field_3213);
    (var4 as { packet: { method_263: (arg0: unknown) => void } }).packet.method_263((var2 as { method_2303: () => unknown }).method_2303());
    (var4 as { packet: { method_263: (arg0: unknown) => void } }).packet.method_263((var2 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { method_212: (arg0: unknown) => void } }).packet.method_212((var1 as { method_2303: () => unknown }).method_2303());
    (var4 as { packet: { method_283: (arg0: unknown) => void } }).packet.method_283((var2 as { method_1735: () => unknown }).method_1735());
    (var4 as { packet: { method_265: (arg0: unknown) => void } }).packet.method_265((var1 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { method_283: (arg0: unknown) => void } }).packet.method_283((var1 as { method_1735: () => unknown }).method_1735());
    var3.method_2385(var4 as { packet: unknown });
};
// 831 obf: bootstrap.bud.g
method_5184 = InterfaceManager.method_3958;
