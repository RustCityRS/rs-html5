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
import type { class_74 } from '../../unidentified/class_74';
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
import { class_72 } from '../../unidentified/class_72';
import { class_16 } from '../../unidentified/class_16';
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

// 854 obf: bootstrap.bwg.ao
let method_5058: (arg0: number) => void;
// 854 obf: bootstrap.bwg.a2
let method_5059: () => void;
// 854 obf: bootstrap.bwg.a5
let method_5060: (arg0: number, arg1: unknown) => unknown;
// 854 obf: bootstrap.bwg.ab
let method_5061: (arg0: unknown, arg1: unknown) => unknown;
// 854 obf: bootstrap.bwg.aj
let method_5062: () => void;
// 854 obf: bootstrap.bwg.aU
let method_5063: () => void;
// 854 obf: bootstrap.bwg.aR
let method_5064: (arg0: boolean) => void;
// 854 obf: bootstrap.bwg.aS
let method_5065: () => void;
// 854 obf: bootstrap.bwg.ag
let method_5066: (arg0: number) => undefined;
// 854 obf: bootstrap.bwg.ad
let method_5067: (
    arg0:
        | {
              // 854 obf: bootstrap._hjm
              getInterfaceID: () => number;

              // 854 obf: bootstrap._hjt
              method_2625: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
) => void;
// 854 obf: bootstrap.bwg.aV
let method_5068: (arg0: number) => void;
// 854 obf: bootstrap.bwg.aw
let method_5069: (arg0: boolean) => void;
// 854 obf: bootstrap.bwg.D
let method_5070: (
    arg0: {
        // 854 obf: bootstrap._lim
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 854 obf: bootstrap.bwg.br
let method_5071: (
    arg0: {
        method_353: () => number;
        getCurrentWidth: () => number;
        method_2702: () => number;
        getCurrentHeight: () => number;
        method_2704: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2711: () => unknown;
        method_2624: () => number;
    }[],
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 854 obf: bootstrap.bwg.X
let method_5072: (
    arg0: {
        getCurrentWidth: () => unknown;
        getCurrentHeight: () => unknown;
        method_2632: () => number;
        setCurrentWidth: (arg0: unknown) => void;
        getDataWidth: () => unknown;
        method_2634: () => number;
        setCurrentHeight: (arg0: unknown) => void;
        getDataHeight: () => unknown;
        method_2640: () => number;
        method_2642: () => number;
        getAspectRatioheight: () => number;
        method_2680: () => { getOnResize: () => unknown };
        method_2016: () => number;
    },
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 854 obf: bootstrap.bwg.d
let method_5073: (
    arg0: {
        method_2628: () => number;
        setCurrentX: (arg0: number) => void;
        getDataX: () => number;
        getCurrentWidth: () => number;
        method_2630: () => number;
        setCurrentY: (arg0: number) => void;
        getDataY: () => number;
        getCurrentHeight: () => number;
    },
    arg1: number,
    arg2: number
) => void;
// 854 obf: bootstrap.bwg.h
let method_5074: () => void;
// 854 obf: bootstrap.bwg.bm
let method_5075: (arg0: number, arg1: number) => boolean;
// 854 obf: bootstrap.bwg.au
let method_5076: (
    arg0: {
        method_353: () => number;
        method_2711: () => unknown;
        method_2624: () => number;
        method_2680: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
        method_2016: () => number;
        getStaticID: () => number;
        getParentLayerID: () => unknown;
    }[],
    arg1: number
) => void;
// 854 obf: bootstrap.bwg.M
let method_5077: () => undefined;
// 854 obf: bootstrap.bwg.y
let method_5078: () => void;
// 854 obf: bootstrap.bwg.I
let method_5079: (
    arg0: {
        // 854 obf: bootstrap._liq
        method_3176: () => unknown;
    } | null,
    arg1: {
        method_353: () => number;
        method_2626: () => unknown;
        method_2679: () => unknown;
        method_2697: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        getCurrentWidth: () => number;
        getCurrentHeight: () => number;
        opKeyEnabled: () => unknown;
        method_3030: () => boolean;
        method_2653: () => number;
        method_3039: () => number;
        method_2693: () => number;
        method_3019: () => unknown;
        method_3017: () => number;
        method_2651: () => unknown;
        method_2645: () => number;
        method_2698: (
            arg0: {
                method_3511: () => unknown;
                method_3192: () => InterfaceList;
                method_2732: () => typeof ComponentPool;
                method_2908: () => number;
                method_3532: () => unknown[];
                method_1170: () => number;
                method_2906: () => unknown[];
                method_2907: () => number;
                method_2905: () => void;
                method_1180: () => number;
                method_3533: () => unknown[];
                method_3522: (arg0: boolean) => void;
                method_3520: () => boolean;
                method_3518: (arg0: boolean) => void;
                method_3521: () => boolean;
                method_3155: () => number;
                method_3191: () => boolean;
                method_3156: () => unknown;
                method_2775: (arg0: number) => undefined;
                method_2735: () => unknown;
                method_2736: (arg0: { getStaticID: unknown; method_2624: unknown }) => void;
                method_3516: (arg0: { pack: unknown }) => void;
                method_3519: () => unknown;
                method_3517: (arg0: boolean) => void;
                method_2309: () => void;
                method_3336: () => boolean;
                method_3439: () => boolean;
                method_3534: (arg0: boolean) => void;
                method_2430: () => unknown;
                method_3512: (arg0: unknown) => void;
                method_2752: () => { x: unknown; y: unknown; w: unknown; field_686: unknown };
                method_3510: () => boolean;
                method_3151: (arg0: boolean) => void;
                method_2778: (arg0: unknown) => void;
                method_2779: () => boolean;
                method_3262: () => number;
                method_3535: () => number;
                method_3536: () => string | null;
                method_3537: (arg0: string | null) => void;
                method_3538: () => null;
                method_3539: (arg0: unknown) => void;
                method_3540: () => number;
                method_3261: () => unknown;
                method_3260: () => unknown;
                method_3259: () => number;
                method_2350: (arg0: number) => void;
                method_2351: (arg0: number) => void;
                method_2348: (arg0: number) => void;
                method_3541: () => number;
                method_3542: () => number;
                method_2349: (arg0: number) => void;
                method_2777: () => number;
                method_3543: (arg0: { method_3326: unknown; method_3328: unknown }) => void;
                method_3544: () => undefined;
                method_3545: () => undefined;
                method_3546: (arg0: boolean) => void;
                method_3547: () => boolean;
                method_1: (arg0: {
                    method_1704: unknown;
                    method_3526: unknown;
                    field_1662: unknown;
                    js5ResourceProvider: unknown;
                    field_261: unknown;
                    field_3351: unknown;
                    field_2329: unknown;
                    clientParameters: unknown;
                    field_2901: unknown;
                    field_3394: unknown;
                    getMainState: unknown;
                    field_3822: unknown;
                    field_2341: unknown;
                    field_3123: unknown;
                    field_2344: unknown;
                    field_3823: unknown;
                    field_2582: unknown;
                    field_3052: unknown;
                    field_2342: unknown;
                }) => void;
                changeMainState: (arg0: number, arg1: number) => void;
                method_291: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3190: (arg0: number) => void;
                method_3548: () => void;
                method_2734: (arg0: unknown) => void;
                method_3549: () => void;
                method_3189: (arg0: number) => undefined;
                method_2774: (arg0: { method_2625: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_2776: (arg0: { getInterfaceID: unknown; method_2625: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3193: (arg0: { method_2625: unknown; method_2769: unknown }, arg1: number) => void;
                method_2773: () => undefined;
                method_2738: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3176: unknown }
                ) => undefined;
                method_3194: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2655: (arg0: { method_2624: unknown; getStaticID: unknown; method_2655: unknown } | undefined) => class_72;
                method_3550: (
                    arg0: { method_2680: unknown; method_2665: unknown; method_2624: unknown; getStaticID: unknown; method_2655: unknown },
                    arg1: unknown
                ) => number;
                method_3551: (arg0: {
                    method_2677: unknown;
                    method_2624: unknown;
                    getStaticID: unknown;
                    method_2655: unknown;
                }) => string | null;
                method_3153: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2702: unknown;
                        getCurrentHeight: unknown;
                        method_2704: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2711: unknown;
                        method_2624: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3152: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2632: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2634: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2640: unknown;
                        method_2642: unknown;
                        getAspectRatioheight: unknown;
                        method_2680: unknown;
                        method_2016: unknown;
                        method_2628: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2630: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3176: unknown }
                ) => void;
                method_3195: (arg0: number) => void;
                method_3157: (
                    arg0: {
                        method_2680: unknown;
                        method_2016: unknown;
                        method_2624: unknown;
                        getStaticID: unknown;
                        method_2693: unknown;
                        method_2647: unknown;
                        method_2649: unknown;
                        method_2655: unknown;
                        method_2677: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2780: () => undefined;
                method_1551: (arg0: { method_2626: unknown; method_1551: unknown }) => boolean;
                method_3513: (
                    arg0: { method_3176: unknown } | null,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3552: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2718: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2717: (
                    arg0: unknown[],
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3553: () => unknown;
                method_3554: () => number;
                method_3555: () => number;
                method_3507: (arg0: number, arg1: number, arg2: unknown) => void;
                method_3508: () => { texture: unknown; width: unknown; height: unknown; field_572: unknown; field_573: unknown };
                method_3175: (
                    arg0: {
                        method_2680: unknown;
                        method_2016: unknown;
                        method_2682: unknown;
                        method_2683: unknown;
                        method_2693: unknown;
                        method_2624: unknown;
                        getStaticID: unknown;
                        method_2655: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3154: (
                    arg0: { method_2669: unknown; method_2624: unknown; getStaticID: unknown; method_2655: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2737: () => undefined;
                method_3556: () => void;
            },
            arg1: {
                method_1704: () => { field_1427: unknown };
                method_3526: () => unknown;
                field_1662: { method_1522: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_261: {
                    field_1369: { method_755: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_324: () => unknown;
                    method_430: () => unknown;
                    method_1296: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1366: number;
                    field_1367: number;
                    method_431: () => unknown;
                    method_1291: () => unknown;
                    method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1293: () => unknown;
                };
                field_3351: typeof TransmissionManager;
                field_2329: typeof GameStateManager;
                clientParameters: { field_2597: { value: unknown } };
                field_2901: { method_291: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_3394: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3822: { method_291: (arg0: unknown) => unknown };
                field_2341: { method_517: () => unknown; method_518: () => unknown };
                field_3123: {
                    method_3527: () => number;
                    method_3528: (arg0: unknown) => unknown;
                    method_3458: (arg0: unknown) => unknown;
                };
                field_2344: {
                    mainDraw: () => unknown;
                    method_3529: () => number;
                    method_3530: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_64: () => unknown;
                    method_3531: (arg0: unknown) => unknown;
                    method_3515: (arg0: unknown) => unknown;
                };
                field_3823: { method_2730: (arg0: unknown) => unknown };
                field_2582: { method_2983: () => unknown };
                field_3052: { getConnection: () => unknown };
                field_2342: { method_517: () => unknown; method_518: () => unknown };
            },
            arg2: number,
            arg3: number,
            arg4: boolean,
            arg5: {
                // 854 obf: bootstrap.x
                x: number;
                // 854 obf: bootstrap.y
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
        method_2695: () => number;
        method_2696: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2711: () => unknown;
        method_2624: () => number;
        method_2656: () => {
            getOpKey: () => unknown[];
            getOpKeyRepeatCycle: () => unknown;
            getOpKeyDelay: () => Int32Array<ArrayBufferLike>;
            getOpKeyChar: () => unknown[];
            getOpKeyModifiers: () => unknown[];
            getOpKeyRate: () => unknown[];
            setOpKeyRepeatCycle: (arg0: Int32Array) => void;
        };
        getStaticID: () => unknown;
        method_2658: () => unknown;
        method_2680: () => { getOnTargetEnter: () => unknown };
        method_2016: () => number;
        method_2647: () => number;
        method_2649: () => number;
        method_2655: () => unknown;
        method_2677: () => string;
        method_2669: () => unknown;
        method_2682: () => unknown;
        method_2683: () => unknown;
    }[],
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap.y
        y: number;
    }
) => void;
// 854 obf: bootstrap.bwg.aO
let method_5080: (arg0: {
    method_2656: () => {
        getOpKey: () => unknown[][];
        getOpKeyRepeatCycle: () => unknown;
        getOpKeyDelay: () => unknown;
        getOpKeyChar: () => number[];
        getOpKeyModifiers: () => unknown[][];
        getOpKeyRate: () => number[];
        setOpKeyRepeatCycle: (arg0: Int32Array) => void;
    };
    method_2624: () => number;
    getStaticID: () => number;
    method_2658: () => string;
    method_2680: () => { getOnTargetEnter: () => unknown };
    method_2016: () => number;
    method_2693: () => number;
    method_2647: () => number;
    method_2649: () => number;
    method_2655: () => class_72 | undefined;
    method_2677: () => string;
    method_2682: () => unknown;
    method_2683: () => unknown;
}) => void;
// 854 obf: bootstrap.bwg.n
let method_5081: (
    arg0: {
        method_2680: () => {
            getOnScrollWheel: () => unknown;
            method_2566: () => boolean;
            method_2591: () => boolean;
            method_2592: (arg0: boolean) => void;
            getOnClick: () => unknown;
            getOnClickRepeat: () => unknown;
            getOnRelease: () => unknown;
            getOnHold: () => unknown;
            method_2589: () => boolean;
            method_2590: (arg0: boolean) => void;
            getOnMouseOver: () => unknown;
            getOnMouseRepeat: () => unknown;
            getOnMouseLeave: () => unknown;
            getOnTimer: () => unknown;
            method_2593: () => number;
            method_2567: () => boolean;
            getOnVarcTransmit: () => unknown;
            method_2601: () => number;
            getOnVarcTransmitList: () => unknown[];
            method_2602: (arg0: number) => void;
            getOnVarcStrTransmit: () => unknown;
            method_2603: () => number;
            getVarcStrTransmitList: () => unknown[];
            method_2604: (arg0: number) => void;
            getOnVarClanTransmit: () => unknown;
            method_2605: () => number;
            getOnVarClanTransmitList: () => unknown[];
            method_2606: (arg0: number) => void;
            getOnVarTransmit: () => unknown;
            method_2595: () => number;
            getOnVarTransmitList: () => unknown[];
            method_2596: (arg0: number) => void;
            getOnInvTransmit: () => unknown;
            method_2597: () => number;
            getOnInvTransmitList: () => unknown;
            method_2598: (arg0: number) => void;
            getOnStatTransmit: () => unknown;
            method_2599: () => number;
            getOnStatTransmitList: () => unknown;
            method_2600: (arg0: number) => void;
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
            method_2594: (arg0: number) => void;
            getOnKey: () => unknown;
            getOnGamepadButton: () => unknown;
            getOnGamepadButtonHeld: () => unknown;
            getOnGamepadTrigger: () => unknown;
            getOnGamepadAxis: () => unknown;
        };
        method_2016: () => number;
    },
    arg1: number,
    arg2: number,
    arg3: boolean,
    arg4: boolean,
    arg5: boolean,
    arg6: {
        // 854 obf: bootstrap.position
        position: { x: number; y: number };
    }
) => void;
// 854 obf: bootstrap.bwg.C
let method_5082: (
    arg0: {
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_2675: () => number;
        method_1267: (
            arg0: {
                method_1704: () => { field_1427: unknown };
                method_3526: () => unknown;
                field_1662: { method_1522: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_261: {
                    field_1369: { method_755: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_324: () => unknown;
                    method_430: () => unknown;
                    method_1296: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1366: number;
                    field_1367: number;
                    method_431: () => unknown;
                    method_1291: () => unknown;
                    method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1293: () => unknown;
                };
                field_3351: typeof TransmissionManager;
                field_2329: typeof GameStateManager;
                clientParameters: { field_2597: { value: unknown } };
                field_2901: { method_291: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_3394: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3822: { method_291: (arg0: unknown) => unknown };
                field_2341: { method_517: () => unknown; method_518: () => unknown };
                field_3123: {
                    method_3527: () => number;
                    method_3528: (arg0: unknown) => unknown;
                    method_3458: (arg0: unknown) => unknown;
                };
                field_2344: {
                    mainDraw: () => unknown;
                    method_3529: () => number;
                    method_3530: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_64: () => unknown;
                    method_3531: (arg0: unknown) => unknown;
                    method_3515: (arg0: unknown) => unknown;
                };
                field_3823: { method_2730: (arg0: unknown) => unknown };
                field_2582: { method_2983: () => unknown };
                field_3052: { getConnection: () => unknown };
                field_2342: { method_517: () => unknown; method_518: () => unknown };
            },
            arg1: number,
            arg2: number
        ) => unknown;
        drawComponent: (
            arg0: {
                method_3511: () => unknown;
                method_3192: () => InterfaceList;
                method_2732: () => typeof ComponentPool;
                method_2908: () => number;
                method_3532: () => unknown[];
                method_1170: () => number;
                method_2906: () => unknown[];
                method_2907: () => number;
                method_2905: () => void;
                method_1180: () => number;
                method_3533: () => unknown[];
                method_3522: (arg0: boolean) => void;
                method_3520: () => boolean;
                method_3518: (arg0: boolean) => void;
                method_3521: () => boolean;
                method_3155: () => number;
                method_3191: () => boolean;
                method_3156: () => unknown;
                method_2775: (arg0: number) => undefined;
                method_2735: () => unknown;
                method_2736: (arg0: { getStaticID: unknown; method_2624: unknown }) => void;
                method_3516: (arg0: { pack: unknown }) => void;
                method_3519: () => unknown;
                method_3517: (arg0: boolean) => void;
                method_2309: () => void;
                method_3336: () => boolean;
                method_3439: () => boolean;
                method_3534: (arg0: boolean) => void;
                method_2430: () => unknown;
                method_3512: (arg0: unknown) => void;
                method_2752: () => { x: unknown; y: unknown; w: unknown; field_686: unknown };
                method_3510: () => boolean;
                method_3151: (arg0: boolean) => void;
                method_2778: (arg0: unknown) => void;
                method_2779: () => boolean;
                method_3262: () => number;
                method_3535: () => number;
                method_3536: () => string | null;
                method_3537: (arg0: string | null) => void;
                method_3538: () => null;
                method_3539: (arg0: unknown) => void;
                method_3540: () => number;
                method_3261: () => unknown;
                method_3260: () => unknown;
                method_3259: () => number;
                method_2350: (arg0: number) => void;
                method_2351: (arg0: number) => void;
                method_2348: (arg0: number) => void;
                method_3541: () => number;
                method_3542: () => number;
                method_2349: (arg0: number) => void;
                method_2777: () => number;
                method_3543: (arg0: { method_3326: unknown; method_3328: unknown }) => void;
                method_3544: () => undefined;
                method_3545: () => undefined;
                method_3546: (arg0: boolean) => void;
                method_3547: () => boolean;
                method_1: (arg0: {
                    method_1704: unknown;
                    method_3526: unknown;
                    field_1662: unknown;
                    js5ResourceProvider: unknown;
                    field_261: unknown;
                    field_3351: unknown;
                    field_2329: unknown;
                    clientParameters: unknown;
                    field_2901: unknown;
                    field_3394: unknown;
                    getMainState: unknown;
                    field_3822: unknown;
                    field_2341: unknown;
                    field_3123: unknown;
                    field_2344: unknown;
                    field_3823: unknown;
                    field_2582: unknown;
                    field_3052: unknown;
                    field_2342: unknown;
                }) => void;
                changeMainState: (arg0: number, arg1: number) => void;
                method_291: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3190: (arg0: number) => void;
                method_3548: () => void;
                method_2734: (arg0: unknown) => void;
                method_3549: () => void;
                method_3189: (arg0: number) => undefined;
                method_2774: (arg0: { method_2625: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_2776: (arg0: { getInterfaceID: unknown; method_2625: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3193: (arg0: { method_2625: unknown; method_2769: unknown }, arg1: number) => void;
                method_2773: () => undefined;
                method_2738: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3176: unknown }
                ) => undefined;
                method_3194: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2655: (arg0: { method_2624: unknown; getStaticID: unknown; method_2655: unknown } | undefined) => class_72;
                method_3550: (
                    arg0: { method_2680: unknown; method_2665: unknown; method_2624: unknown; getStaticID: unknown; method_2655: unknown },
                    arg1: unknown
                ) => number;
                method_3551: (arg0: {
                    method_2677: unknown;
                    method_2624: unknown;
                    getStaticID: unknown;
                    method_2655: unknown;
                }) => string | null;
                method_3153: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2702: unknown;
                        getCurrentHeight: unknown;
                        method_2704: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2711: unknown;
                        method_2624: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3152: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2632: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2634: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2640: unknown;
                        method_2642: unknown;
                        getAspectRatioheight: unknown;
                        method_2680: unknown;
                        method_2016: unknown;
                        method_2628: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2630: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3176: unknown }
                ) => void;
                method_3195: (arg0: number) => void;
                method_3157: (
                    arg0: {
                        method_2680: unknown;
                        method_2016: unknown;
                        method_2624: unknown;
                        getStaticID: unknown;
                        method_2693: unknown;
                        method_2647: unknown;
                        method_2649: unknown;
                        method_2655: unknown;
                        method_2677: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2780: () => undefined;
                method_1551: (arg0: { method_2626: unknown; method_1551: unknown }) => boolean;
                method_3513: (
                    arg0: { method_3176: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3552: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2718: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2717: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3553: () => unknown;
                method_3554: () => number;
                method_3555: () => number;
                method_3507: (arg0: number, arg1: number, arg2: unknown) => void;
                method_3508: () => { texture: unknown; width: unknown; height: unknown; field_572: unknown; field_573: unknown };
                method_3175: (
                    arg0: {
                        method_2680: unknown;
                        method_2016: unknown;
                        method_2682: unknown;
                        method_2683: unknown;
                        method_2693: unknown;
                        method_2624: unknown;
                        getStaticID: unknown;
                        method_2655: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3154: (
                    arg0: { method_2669: unknown; method_2624: unknown; getStaticID: unknown; method_2655: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2737: () => undefined;
                method_3556: () => void;
            },
            arg1: {
                method_1704: () => { field_1427: unknown };
                method_3526: () => unknown;
                field_1662: { method_1522: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_261: {
                    field_1369: { method_755: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_324: () => unknown;
                    method_430: () => unknown;
                    method_1296: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1366: number;
                    field_1367: number;
                    method_431: () => unknown;
                    method_1291: () => unknown;
                    method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1293: () => unknown;
                };
                field_3351: typeof TransmissionManager;
                field_2329: typeof GameStateManager;
                clientParameters: { field_2597: { value: unknown } };
                field_2901: { method_291: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                field_3394: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3822: { method_291: (arg0: unknown) => unknown };
                field_2341: { method_517: () => unknown; method_518: () => unknown };
                field_3123: {
                    method_3527: () => number;
                    method_3528: (arg0: unknown) => unknown;
                    method_3458: (arg0: unknown) => unknown;
                };
                field_2344: {
                    mainDraw: () => unknown;
                    method_3529: () => number;
                    method_3530: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_64: () => unknown;
                    method_3531: (arg0: unknown) => unknown;
                    method_3515: (arg0: unknown) => unknown;
                };
                field_3823: { method_2730: (arg0: unknown) => unknown };
                field_2582: { method_2983: () => unknown };
                field_3052: { getConnection: () => unknown };
                field_2342: { method_517: () => unknown; method_518: () => unknown };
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
// 854 obf: bootstrap.bwg.v
let method_5083: (
    arg0: {
        // 854 obf: bootstrap._hnu
        method_2680: () => { getOnOp: () => unknown };

        // 854 obf: bootstrap._gfq
        method_2016: () => number;

        // 854 obf: bootstrap._hnw
        method_2682: () => unknown;

        // 854 obf: bootstrap._hnx
        method_2683: () => unknown;

        // 854 obf: bootstrap._hol
        method_2693: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => number;

        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hmf
        method_2655: () => class_72 | undefined;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: number,
    arg4: string
) => undefined;
// 854 obf: bootstrap.bwg.aQ
let method_5084: (
    arg0: {
        method_2435: (arg0: unknown) => { packet: { method_215: (arg0: unknown) => void; method_197: (arg0: unknown) => void } };
        method_2436: (arg0: { packet: { method_215: (arg0: number) => void; method_197: (arg0: number) => void } }) => void;
    },
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
) => void;
// 854 obf: bootstrap.bwg.aN
let method_5085: (
    arg0: {
        method_2435: (arg0: unknown) => {
            packet: {
                method_149: (arg0: number) => void;
                method_159: (arg0: { length: unknown }) => void;
                method_189: (arg0: unknown) => void;
                method_198: (arg0: unknown) => void;
                method_216: (arg0: unknown) => void;
            };
        };
        method_2436: (arg0: {
            packet: {
                method_149: (arg0: number) => void;
                method_159: (arg0: { length: unknown }) => void;
                method_189: (arg0: number) => void;
                method_198: (arg0: number) => void;
                method_216: (arg0: number) => void;
            };
        }) => void;
    },
    arg1: number,
    arg2: unknown,
    arg3: unknown,
    arg4: {
        // 854 obf: bootstrap.length
        length: number;
    },
    arg5: unknown
) => void;
// 854 obf: bootstrap.bwg.aZ
let method_5086: () => void;
// 854 obf: bootstrap.bwg.u
let method_5087: (
    arg0: {
        // 854 obf: bootstrap._hnc
        method_2669: () => unknown;

        // 854 obf: bootstrap._hjo
        method_2624: () => number;

        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hmf
        method_2655: () => class_72 | undefined;
    },
    arg1: number,
    arg2: number,
    arg3: { method_3176: () => unknown } | null
) => undefined;
// 854 obf: bootstrap.bwg.aB
let method_5088: () => void;
// 854 obf: bootstrap.bwg.aF
let method_5089: () => number[];
// 854 obf: bootstrap.bwg.bf
let method_5090: () => unknown;
// 854 obf: bootstrap.bwg.r
let method_5091: () => void;

// Candidate method: _ouo = resetInterfaceAnimations
// Candidate method: _ovz = resumePauseButton

// 854 obf: bootstrap.bwg.ay
let field_6383: {
    // 854 obf: bootstrap._cld
    method_1704: () => { field_1427: { getValue: () => unknown } };

    // 854 obf: bootstrap._clg
    method_3526: () => unknown;
    // 854 obf: bootstrap._iv
    field_1662: typeof ConfigProvider;
    // 854 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 854 obf: bootstrap._bi
    field_261: {
        field_1369: { method_755: () => void };
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_432: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_324: () => void;
        method_430: () => void;
        method_1296: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        field_1366: number;
        field_1367: number;
        method_431: () => void;
        method_1291: () => void;
        method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_1293: () => void;
    };
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2597: { value: { id: number } } };
    // 854 obf: bootstrap._cow
    field_2901: typeof RS2ClientConsole;
    // 854 obf: bootstrap._coz
    field_3394: typeof ClientDebugOverlay;

    // 854 obf: bootstrap._ckn
    getMainState: () => number;
    // 854 obf: bootstrap._clq
    field_3822: typeof EntityOverlay;
    // 854 obf: bootstrap._oi
    field_2341: typeof NPCList;
    // 854 obf: bootstrap._om
    field_3123: {
        method_3527: () => number;
        method_3528: (arg0: unknown) => void;
        method_3458: (
            arg0: { method_2756: () => unknown; method_2757: () => { getStaticID: unknown; method_2625: unknown } } | HookRequest
        ) => void;
    };
    // 854 obf: bootstrap._cnw
    field_2344: typeof MiniMenu;
    // 854 obf: bootstrap._cma
    field_3823: { method_2730: (arg0: unknown) => void };
    // 854 obf: bootstrap._coq
    field_2582: typeof MainLogicManager;
    // 854 obf: bootstrap._cmn
    field_3052: {
        getConnection: () =>
            | { method_2435: (arg0: unknown) => unknown; method_2436: (arg0: unknown) => void }
            | { method_2435: (arg0: unknown) => { packet: unknown }; method_2436: (arg0: { packet: unknown }) => void };
    };
    // 854 obf: bootstrap._cns
    field_2342: typeof PlayerList;
};
// 854 obf: bootstrap.bwg.aM
let field_6384: {
    // 854 obf: bootstrap._bry
    method_755: () => void;
};
// 854 obf: bootstrap.bwg.bi
let field_6385: typeof TransmissionManager;
// 854 obf: bootstrap.bwg.m
let field_6386: unknown;

// 854 obf: bootstrap.bwg.aY
let field_6387: InterfaceList;

// 854 obf: bootstrap.bwg.an
const field_6388 = ComponentPool;

// 854 obf: bootstrap.bwg.a7
let field_6389 = 0;

// 854 obf: bootstrap.bwg.ar
const field_6390 = new Array<unknown>(10);

// 854 obf: bootstrap.bwg.aT
let field_6391 = 0;

// 854 obf: bootstrap.bwg.ax
const field_6392 = new Array<{ keyChar: number; keyCode: unknown }>(10);

// 854 obf: bootstrap.bwg.P
let field_6393 = 0;

// 854 obf: bootstrap.bwg.bd
let field_6394 = 0;

// 854 obf: bootstrap.bwg.a3
const field_6395 = new Array<unknown>(GamepadInput.field_1311);

// 854 obf: bootstrap.bwg.aJ
const field_6396 = new Array<{ value: unknown; field_1327: unknown }>(GamepadInput.field_1311);
// 854 obf: bootstrap.bwg.aW
const field_6397 = 1;
// 854 obf: bootstrap.bwg.a1
const field_6398 = 2;
// 854 obf: bootstrap.bwg.ah
const field_6399 = 4;
// 854 obf: bootstrap.bwg.b
const field_6400 = 8;
// 854 obf: bootstrap.bwg.aA
let field_6401 = false;
// 854 obf: bootstrap.bwg.j
let field_6402 = false;

// 854 obf: bootstrap.bwg.g
let field_6403 = -1;
let field_6404 = -1;
// 854 obf: bootstrap.bwg.t
let field_6405 = -1;

// 854 obf: bootstrap.bwg.K
let field_6406: {
    // 854 obf: bootstrap._lim
    getTopLevelComponents: () => unknown;

    // 854 obf: bootstrap._hjm
    getInterfaceID: () => unknown;
} | null = null;

// 854 obf: bootstrap.bwg.at
const field_6407: Record<number, undefined> = {};

// 854 obf: bootstrap.bwg.B
const field_6408: Record<number, class_72[] | undefined> = {};
// 854 obf: bootstrap.bwg.aK
let field_6409: {
    // 854 obf: bootstrap._hjp
    getStaticID: () => number;

    // 854 obf: bootstrap._hjo
    method_2624: () => number;
} | null = null;

// 854 obf: bootstrap.bwg.aD
let field_6410: CoordGrid;

// 854 obf: bootstrap.bwg.aG
let field_6411 = false;

// 854 obf: bootstrap.bwg.k
let field_6412 = false;

// 854 obf: bootstrap.bwg.ai
let field_6413 = true;

// 854 obf: bootstrap.bwg.bb
let field_6414: unknown;

// 854 obf: bootstrap.bwg.aI
const field_6415 = {
    // 854 obf: bootstrap.bwg.x
    x: 0,
    // 854 obf: bootstrap.bwg.y
    y: 0,
    // 854 obf: bootstrap.bwg.w
    w: 0,
    // 854 obf: bootstrap.bwg._bwu
    field_686: 0
};

// 854 obf: bootstrap.bwg.av
let field_6416 = true;

// 854 obf: bootstrap.bwg.aE
const field_6417 = new ArrayQueue(false);

// 854 obf: bootstrap.bwg.aq
const field_6418 = new ArrayQueue(false);
// 854 obf: bootstrap.bwg.az
const field_6419 = new ArrayQueue(false);
// 854 obf: bootstrap.bwg.E
let field_6420 = false;

// 854 obf: bootstrap.bwg.a4
let field_6421 = 0;

// 854 obf: bootstrap.bwg.ac
let field_6422 = -1;

// 854 obf: bootstrap.bwg.i
let field_6423: string | null = null;

// 854 obf: bootstrap.bwg.s
let field_6424: {} | null = null;

// 854 obf: bootstrap.bwg.A
let field_6425 = -1;

// 854 obf: bootstrap.bwg.al
let field_6426: unknown;

// 854 obf: bootstrap.bwg.bk
let field_6427: unknown;

// 854 obf: bootstrap.bwg.V
let field_6428: number;

// 854 obf: bootstrap.bwg.aP
let field_6429 = -1;
let field_6430 = -1;

// 854 obf: bootstrap.bwg.a0
let field_6431 = -1;

// 854 obf: bootstrap.bwg.a8
let field_6432 = -1;

// 854 obf: bootstrap.bwg.J
let field_6433 = -1;

// 854 obf: bootstrap.bwg.af
let field_6434 = -1;

// 854 mapped synthetic binding
const cursorRenderer = new GameCursor();

// 854 obf: bootstrap.bwg.ap
const method_5092 = (arg0: number): void => {
    const enabled = field_6383.method_1704().field_1427.getValue() === CustomCursorsOption.field_1143;
    (
        cursorRenderer.update as ((arg0: HTMLCanvasElement, arg1: number, arg2: (id: unknown) => unknown, arg3: unknown) => void) &
            typeof cursorRenderer.update
    )(
        field_6383.method_3526() as HTMLCanvasElement,
        enabled ? arg0 : -1,
        (id: unknown) => field_6383.field_1662.method_1522(Js5ConfigGroup_.field_610.field_587, id),
        (spriteId: number) => {
            const file = field_6383.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, spriteId, 0, Js5FetchPriority.COPY, Priority.HIGH);
            return file == null ? file : RAWDecoder.loadSprite(file);
        }
    );
    field_6434 = arg0;
};
// 854 obf: bootstrap.bwg.aH
let field_6435: MiniMap | undefined = undefined;

// 854 obf: bootstrap.bwg.o
let field_6436 = false;

// 854 obf: bootstrap.bwg.ao
method_5058 = (arg0: number): void => {
    field_6405 = arg0;
    field_6406 = null;
};

// 854 obf: bootstrap.bwg.a2
method_5059 = (): void => {
    if (field_6405 !== -1) {
        field_6387.method_3483(field_6405, field_6388);
        field_6405 = -1;
        field_6406 = null;
    }
    for (const var1 in field_6407) {
        const var2 = field_6407[var1];
        if (var2 !== undefined) {
            method_5067(var2, true, false);
        }
    }
    field_6409 = null;
};

// 854 obf: bootstrap.bwg.ak
const method_5094 = (arg0: unknown): void => {
    field_6383.field_3823.method_2730(arg0);
};

// 854 obf: bootstrap.bwg.aX
let field_6438: typeof field_6387.method_3481 | undefined = undefined;
// 854 obf: bootstrap.bwg.a6
let field_6439: typeof field_6387.method_3482 | undefined = undefined;

// 854 obf: bootstrap.bwg.a5
method_5060 = (arg0: number, arg1: unknown) => {
    let var1 = undefined;
    const selector = arg0;
    if (selector === ComponentType.field_3217) {
        var1 = ClientLayer;
    } else if (selector === ComponentType.field_3218) {
        var1 = ClientRectangle;
    } else if (selector === ComponentType.field_3219) {
        var1 = ClientText;
    } else if (selector === ComponentType.field_3220) {
        var1 = ClientSprite;
    } else if (selector === ComponentType.field_1895) {
        var1 = ClientModel;
    } else if (selector === ComponentType.field_387) {
        var1 = ClientLine;
    }
    const selector2 = arg1;
    if (selector2 === ComponentClientCode.field_3284) {
        if (arg0 !== ComponentType.field_3217) {
            throw new Error('1667 ' + arg0);
        }
        var1 = ClientComponentMinimap;
    } else if (selector2 === ComponentClientCode.field_3285) {
        if (arg0 !== ComponentType.field_3220) {
            throw new Error('1668 ' + arg0);
        }
        var1 = ClientComponentCompass;
    } else if (selector2 === ComponentClientCode.field_3287) {
        if (arg0 !== ComponentType.field_3217) {
            throw new Error('1669 ' + arg0);
        }
        var1 = ClientComponentWorldMapOverview;
    } else if (selector2 === ComponentClientCode.field_3292) {
        if (arg0 !== ComponentType.field_3217) {
            throw new Error('1670 ' + arg0);
        }
        var1 = ClientComponentColourChooserHue;
    } else if (selector2 === ComponentClientCode.field_3293) {
        if (arg0 !== ComponentType.field_3217) {
            throw new Error('1671 ' + arg0);
        }
        var1 = ClientComponentColourChooserSaturationValue;
    }
    return var1 ?? field_6438!(arg0, arg1);
};

// 854 obf: bootstrap.bwg.ab
method_5061 = (arg0: unknown, arg1: unknown) => {
    let var1 = undefined;
    const selector3 = arg1;
    if (selector3 === ComponentClientCode.field_3288 || selector3 === ComponentClientCode.field_3283) {
        var1 = ClientComponentScene;
    } else if (selector3 === ComponentClientCode.field_3289) {
        var1 = class_16;
    } else if (selector3 === ComponentClientCode.field_3290) {
        var1 = ClientComponentMouseOverText;
    }
    return var1 ?? (field_6439 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => unknown) & typeof field_6439)(arg0, arg1);
};

// 854 obf: bootstrap.bwg.aj
method_5062 = (): void => {
    if (field_6438 === undefined) {
        field_6438 = field_6387.method_3481;
        field_6387.method_3481 = method_5060 as (arg0: number, arg1: unknown) => undefined;
    }
    if (field_6439 === undefined) {
        field_6439 = field_6387.method_3482;
        field_6387.method_3482 = method_5061 as (arg0: unknown, arg1: unknown) => undefined;
    }
};

// 854 obf: bootstrap.bwg.aU
method_5063 = (): void => {
    field_6389 = Mouse.method_1111() / -120;
    field_6391 = 0;
    while (Keyboard.method_1167() !== null) {
        field_6390[field_6391++] = Keyboard.method_1167();
        Keyboard.method_1168();
    }
    field_6393 = 0;
    while (Keyboard.peekKeyPress() !== null) {
        field_6392[field_6393++] = Keyboard.peekKeyPress()!;
        Keyboard.method_1169();
    }
    field_6394 = 0;
    while (GamepadInput.method_1182() !== undefined) {
        if (!field_6383.field_2582.method_2983()) {
            field_6396[field_6394++] = GamepadInput.method_1182()!;
        }
        GamepadInput.method_1183();
    }
};

// 854 obf: bootstrap.bwg.aR
method_5064 = (arg0: boolean) => {
    if (field_6405 === -1 || field_6388.method_3010() !== 0) {
        if (field_6388.method_3010() !== 0) {
            field_6388.service();
        }
        return;
    }
    field_6406 = field_6387.method_2733(field_6405, false, method_5094) as {
        // 854 obf: bootstrap._lim
        getTopLevelComponents: () => unknown;

        // 854 obf: bootstrap._hjm
        getInterfaceID: () => unknown;
    } | null;
    if (field_6406 !== null) {
        method_5069(arg0);
        field_6383.field_3123.method_3528(field_6405);
    }
};

// 854 obf: bootstrap.bwg.aS
method_5065 = () => {
    for (const var1 in field_6407) {
        const var2 = field_6407[var1];
        if (var2 !== undefined && !(var2 as { method_1528: () => unknown }).method_1528()) {
            const var3 = (
                field_6387.method_2733 as ((arg0: unknown, arg1: boolean) => { method_302: (arg0: unknown) => void } | null) &
                    typeof field_6387.method_2733
            )((var2 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
            if (var3 === null) {
                return;
            } else {
                const var4 = (
                    field_6387.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6387.getStaticComponent>) &
                        typeof field_6387.getStaticComponent
                )((var2 as { method_2625: () => unknown }).method_2625());
                if (var4 === null) {
                    return;
                }
                (var2 as { method_2768: (arg0: boolean) => void }).method_2768(true);
                const var5 = (var2 as { method_2771: () => unknown }).method_2771();
                method_5066((var2 as { getInterfaceID: () => number }).getInterfaceID());
                field_6409 = null;
                (method_5070 as ((arg0: typeof var3, arg1: unknown, arg2: unknown, arg3: typeof var5) => void) & typeof method_5070)(
                    var3,
                    (var4 as typeof var4 & { getCurrentWidth: () => number }).getCurrentWidth(),
                    (var4 as typeof var4 & { getCurrentHeight: () => number }).getCurrentHeight(),
                    var5
                );
                if (!var5) {
                    field_6383.field_3123.method_3528((var2 as { getInterfaceID: () => unknown }).getInterfaceID());
                }
                if (!var5 && field_6406 !== null) {
                    method_5075(field_6405, 1);
                }
            }
        }
    }
};

// 854 obf: bootstrap.bwg.bo
// 854 obf: bootstrap.bwg
export class InterfaceManager {
    private constructor() {}

    // 854 obf: bootstrap.bwg._oqx
    static method_3511(): unknown {
        return field_6386;
    }

    // 854 obf: bootstrap.bwg._oqy
    static method_3192(): InterfaceList {
        return field_6387;
    }

    // 854 obf: bootstrap.bwg._oqz
    static method_2732(): typeof ComponentPool {
        return field_6388;
    }

    // 854 obf: bootstrap.bwg._orb
    static method_2908(): number {
        return field_6389;
    }

    // 854 obf: bootstrap.bwg._orc
    static method_3532(): unknown[] {
        return field_6390;
    }

    // 854 obf: bootstrap.bwg._etp
    static method_1170(): number {
        return field_6391;
    }

    // 854 obf: bootstrap.bwg._ore
    static method_2906(): { keyChar: number; keyCode: unknown }[] {
        return field_6392;
    }

    // 854 obf: bootstrap.bwg._org
    static method_2907(): number {
        return field_6393;
    }

    // 854 obf: bootstrap.bwg._ori
    static method_2905(): void {
        field_6391 = 0;
        field_6393 = 0;
    }

    // 854 obf: bootstrap.bwg._ork
    static method_1180(): number {
        return field_6394;
    }

    // 854 obf: bootstrap.bwg._orm
    static method_3533(): unknown[] {
        return field_6395;
    }

    // 854 obf: bootstrap.bwg._oro
    static method_3522(arg0: boolean): void {
        field_6402 = arg0;
    }

    // 854 obf: bootstrap.bwg._orq
    static method_3520(): boolean {
        return field_6402;
    }

    // 854 obf: bootstrap.bwg._orr
    static method_3518(arg0: boolean): void {
        field_6401 = arg0;
    }

    // 854 obf: bootstrap.bwg._ort
    static method_3521(): boolean {
        return field_6401;
    }

    // 854 obf: bootstrap.bwg._orv
    static method_3155(): number {
        return field_6405;
    }

    // 854 obf: bootstrap.bwg._orw
    static method_3191(): boolean {
        return field_6406 !== null;
    }

    // 854 obf: bootstrap.bwg._ory
    static method_3156(): unknown {
        return field_6407;
    }

    // 854 obf: bootstrap.bwg._osa
    static method_2775(arg0: number): undefined {
        return field_6407[arg0];
    }

    // 854 obf: bootstrap.bwg._osb
    static method_2735(): { getStaticID: () => number; method_2624: () => number } | null {
        return field_6409;
    }

    // 854 obf: bootstrap.bwg._osd
    static method_2736(arg0: {
        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => number;
    }): void {
        field_6409 = arg0;
    }

    // 854 obf: bootstrap.bwg._osf
    static method_3516(arg0: CoordGrid): void {
        field_6410 = arg0;
    }

    // 854 obf: bootstrap.bwg._osh
    static method_3519(): { pack: () => unknown } {
        return field_6410;
    }

    // 854 obf: bootstrap.bwg._osi
    static method_3517(arg0: boolean): void {
        field_6411 = arg0;
    }

    // 854 obf: bootstrap.bwg._osk
    static method_2309(): void {
        field_6412 = true;
    }

    // 854 obf: bootstrap.bwg._osl
    static method_3336(): boolean {
        const var1 = field_6412;
        field_6412 = false;
        return var1;
    }

    // 854 obf: bootstrap.bwg._osn
    static method_3439(): boolean {
        return field_6413;
    }

    // 854 obf: bootstrap.bwg._osp
    static method_3534(arg0: boolean): void {
        field_6413 = arg0;
    }

    // 854 obf: bootstrap.bwg._osr
    static method_2430(): unknown {
        return field_6414;
    }

    // 854 obf: bootstrap.bwg._oss
    static method_3512(arg0: unknown): void {
        field_6414 = arg0;
    }

    // 854 obf: bootstrap.bwg._osu
    static method_2752(): { x: number; y: number; w: number; field_686: number } {
        return field_6415;
    }

    // 854 obf: bootstrap.bwg._osv
    static method_3510(): boolean {
        return field_6416;
    }

    // 854 obf: bootstrap.bwg._osw
    static method_3151(arg0: boolean): void {
        field_6416 = arg0;
    }

    // 854 obf: bootstrap.bwg._osy
    static method_2778(arg0: unknown): void {
        field_6417.method_1069(arg0);
    }

    // 854 obf: bootstrap.bwg._osz
    static method_2779(): boolean {
        return field_6420;
    }

    // 854 obf: bootstrap.bwg._ota
    static method_3262(): number {
        return field_6421;
    }

    // 854 obf: bootstrap.bwg._otc
    static method_3535(): number {
        return field_6422;
    }

    // 854 obf: bootstrap.bwg._ote
    static method_3536(): string | null {
        return field_6423;
    }

    // 854 obf: bootstrap.bwg._otf
    static method_3537(arg0: string | null): void {
        field_6423 = arg0;
    }

    // 854 obf: bootstrap.bwg._oth
    static method_3538(): {} | null {
        return field_6424;
    }

    // 854 obf: bootstrap.bwg._otj
    static method_3539(arg0: unknown): void {
        field_6424 = arg0!;
    }

    // 854 obf: bootstrap.bwg._otk
    static method_3540(): number {
        return field_6425;
    }

    // 854 obf: bootstrap.bwg._otl
    static method_3261(): unknown {
        return field_6426;
    }

    // 854 obf: bootstrap.bwg._otm
    static method_3260(): unknown {
        return field_6427;
    }

    // 854 obf: bootstrap.bwg._otn
    static method_3259(): number {
        return field_6428;
    }

    // 854 obf: bootstrap.bwg._otp
    static method_2350(arg0: number): void {
        field_6429 = arg0;
    }

    // 854 obf: bootstrap.bwg._otr
    static method_2351(arg0: number): void {
        field_6430 = arg0;
    }

    // 854 obf: bootstrap.bwg._ots
    static method_2348(arg0: number): void {
        field_6431 = arg0;
    }

    // 854 obf: bootstrap.bwg._ott
    static method_3541(): number {
        return field_6432;
    }

    // 854 obf: bootstrap.bwg._otv
    static method_3542(): number {
        return field_6433;
    }

    // 854 obf: bootstrap.bwg._otw
    static method_2349(arg0: number): void {
        field_6433 = arg0;
    }

    // 854 obf: bootstrap.bwg._otx
    static method_2777(): number {
        return field_6434;
    }

    // 854 obf: bootstrap.bwg._otz
    static method_3543(arg0: MiniMap): void {
        field_6435 = arg0;
    }

    // 854 obf: bootstrap.bwg._oub
    static method_3544(): unknown {
        return field_6435?.method_3326();
    }

    // 854 obf: bootstrap.bwg._oud
    static method_3545(): unknown {
        return field_6435?.method_3328();
    }

    // 854 obf: bootstrap.bwg._oue
    static method_3546(arg0: boolean): void {
        field_6436 = arg0;
    }

    // 854 obf: bootstrap.bwg._oug
    static method_3547(): boolean {
        return field_6436;
    }

    // 854 obf: bootstrap.bwg._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cld
        method_1704: () => { field_1427: { getValue: () => unknown } };

        // 854 obf: bootstrap._clg
        method_3526: () => unknown;
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._bi
        field_261: {
            field_1369: { method_755: () => void };
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_432: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_324: () => void;
            method_430: () => void;
            method_1296: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            field_1366: number;
            field_1367: number;
            method_431: () => void;
            method_1291: () => void;
            method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (
                arg0: {
                    getWidth: () => number;
                    getHeight: () => number;
                    method_128: () => void;
                    method_129: () => void;
                    method_322: () => unknown;
                } | null
            ) => void;
            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_1293: () => void;
        };
        // 854 obf: bootstrap._cno
        field_3351: typeof TransmissionManager;
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2597: { value: { id: number } } };
        // 854 obf: bootstrap._cow
        field_2901: typeof RS2ClientConsole;
        // 854 obf: bootstrap._coz
        field_3394: typeof ClientDebugOverlay;

        // 854 obf: bootstrap._ckn
        getMainState: () => number;
        // 854 obf: bootstrap._clq
        field_3822: typeof EntityOverlay;
        // 854 obf: bootstrap._oi
        field_2341: typeof NPCList;
        // 854 obf: bootstrap._om
        field_3123: {
            method_3527: () => number;
            method_3528: (arg0: unknown) => void;
            method_3458: (
                arg0: { method_2756: () => unknown; method_2757: () => { getStaticID: unknown; method_2625: unknown } } | HookRequest
            ) => void;
        };
        // 854 obf: bootstrap._cnw
        field_2344: typeof MiniMenu;
        // 854 obf: bootstrap._cma
        field_3823: { method_2730: (arg0: unknown) => void };
        // 854 obf: bootstrap._coq
        field_2582: typeof MainLogicManager;
        // 854 obf: bootstrap._cmn
        field_3052: {
            getConnection: () =>
                | { method_2435: (arg0: unknown) => unknown; method_2436: (arg0: unknown) => void }
                | { method_2435: (arg0: unknown) => { packet: unknown }; method_2436: (arg0: { packet: unknown }) => void };
        };
        // 854 obf: bootstrap._cns
        field_2342: typeof PlayerList;
    }): void {
        cursorRenderer.destroy();
        field_6434 = -1;
        field_6383 = arg0;
        field_6384 = field_6383.field_261.field_1369;
        field_6385 = field_6383.field_3351;
        field_6387 = new InterfaceList({
            js5ResourceProvider: field_6383.js5ResourceProvider,
            field_1662: field_6383.field_1662
        });
        method_5062();
        field_6388.method_1(method_5060, method_5061);
    }

    // 854 obf: bootstrap.bwg._cau
    static changeMainState(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            method_5059();
            const var1 = (
                field_6383.field_2329.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_2937: () => number } | { getLoginInterface: () => unknown }
                ) & { getLoginInterface: () => unknown }
            ).getLoginInterface();
            (method_5058 as ((arg0: typeof var1) => void) & typeof method_5058)(var1);
        } else if (arg1 === ClientState.field_3397) {
            method_5059();
            const var2 = (
                field_6383.field_2329.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { method_2937: () => number } | { getLoginInterface: () => unknown }
                ) & { method_2937: () => unknown }
            ).method_2937();
            (method_5058 as ((arg0: typeof var2) => void) & typeof method_5058)(var2);
        } else if (arg1 === ClientState.field_3411) {
            if (arg0 !== ClientState.field_3412) {
                method_5059();
            }
        } else if (arg1 === ClientState.field_944) {
            MessageBox.method_1337(MessageBox.field_1385, LocalisedText.field_944[field_6383.clientParameters.field_2597.value.id]);
        } else if (arg1 === ClientState.field_3412) {
            MessageBox.method_1337(
                MessageBox.field_1385,
                LocalisedText.field_2115[field_6383.clientParameters.field_2597.value.id] +
                    StringTools.field_1079 +
                    LocalisedText.field_2116[field_6383.clientParameters.field_2597.value.id]
            );
        } else if (arg1 === ClientState.field_3414) {
            MessageBox.method_1337(MessageBox.field_1385, LocalisedText.field_2153[field_6383.clientParameters.field_2597.value.id]);
        }

        if (arg0 === ClientState.field_944 || arg0 === ClientState.field_3412 || arg0 === ClientState.field_3414) {
            MessageBox.method_1338(MessageBox.field_1385);
        }
        field_6435 = undefined;
        method_5077();
    }

    // 854 obf: bootstrap.bwg._rz
    static method_291(): void {
        if (field_6406 === null) {
            method_5064(true);
        }
        if (field_6406 === null) {
            return;
        }
        if (field_6383.field_261.getCanvasWidth() !== field_6403 || field_6383.field_261.getCanvasHeight() !== field_6404) {
            method_5069(true);
        }
        if (!field_6420) {
            field_6432 = -1;
        }
        method_5063();
        field_6383.field_2901.method_291();
        field_6383.field_3394.method_291();
        if (field_6383.getMainState() === ClientState.field_944) {
            return;
        }
        method_5065();
        method_5078();
        if (field_6411 && field_6410 !== undefined) {
            method_5086();
        }
        method_5074();
        if (ComponentDrag.method_2520() !== null) {
            method_5088();
        }
        {
            field_6383.field_3822.method_291(field_6383.field_2341);
        }
        if (field_6383.field_3123.method_3527() === 0) {
            field_6388.service();
        }
    }

    // 854 obf: bootstrap.bwg._jg
    static mainDraw(arg0: unknown): void {
        field_6386 = arg0;
        (
            EffectManager.method_704 as ((arg0: null) => void) & typeof EffectManager.method_704 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_704)
        )(EffectManager.method_702());
        const var1 = field_6383.field_261.getCanvasWidth();
        const var2 = field_6383.field_261.getCanvasHeight();
        if (field_6406 !== null) {
            field_6383.field_261.method_432(0, 0, var1, var2);
            field_6383.field_261.method_324();
            (
                method_5082 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_5082
            )(field_6406.getTopLevelComponents(), 0, 0, 0, 0, var1, var2);
        }
        if (ComponentDrag.method_2540()) {
            field_6383.field_261.method_432(0, 0, var1, var2);
            const var3 = ComponentDrag.method_2542();
            (
                method_5082 as ((
                    arg0: null[],
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_5082 as ((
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
                        typeof method_5082)
            )([ComponentDrag.method_2520()], var3[0], var3[1], 0, 0, var1, var2);
            ComponentDrag.method_2541(false);
        }
        field_6383.field_3394.mainDraw();
        field_6383.field_2344.mainDraw();
        field_6383.field_261.field_1369.method_755();
        let var4 = field_6383.field_2344.method_3529();
        if (var4 === -1) {
            var4 = field_6432;
        }
        if (var4 === -1) {
            var4 = field_6431;
        }
        method_5092(var4);
        field_6383.field_2901.mainDraw();
    }

    // 854 obf: bootstrap.bwg._oui
    static method_3190: (arg0: number) => void = method_5058;

    // 854 obf: bootstrap.bwg._ouk
    // 854 obf: bootstrap.bwg.am
    static method_3548(): void {
        method_5066(field_6405);
        field_6406 = null;
    }

    // 854 obf: bootstrap.bwg._oul
    static method_2734: (arg0: unknown) => void = method_5094;

    // 854 obf: bootstrap.bwg._oum
    static method_3549: () => void = method_5062;

    // 854 obf: bootstrap.bwg._ouo
    static method_3189(arg0: number): undefined {
        const var1 = field_6387.method_2733(arg0, false);
        if (var1 === null) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_2739: () => unknown }).method_2739();
        for (let var3 = 0; var3 < (var2 as { length: number }).length; var3++) {
            const var4 = (var2 as unknown[])[var3];
            if ((var4 as { method_353: () => number }).method_353() === ComponentType.field_1895) {
                (var4 as { method_3148: (arg0: unknown) => void }).method_3148(field_6383.field_2329.method_2107());
            }
        }
    }

    // 854 obf: bootstrap.bwg._ouq
    // 854 obf: bootstrap.bwg.ae
    static method_2774(
        arg0: {
            // 854 obf: bootstrap._hjt
            method_2625: () => number;

            // 854 obf: bootstrap._hjm
            getInterfaceID: () => number;
        },
        arg1: boolean
    ): void {
        const var1 = field_6407[arg0.method_2625()];
        if (var1 !== undefined) {
            if (arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID() || (var1 as { method_1528: () => boolean }).method_1528()) {
                method_5067(var1, arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID(), arg1);
            } else {
                return;
            }
        }
        (field_6407[arg0.method_2625()] as
            | {
                  // 854 obf: bootstrap._hjt
                  method_2625: () => unknown;

                  // 854 obf: bootstrap._hjm
                  getInterfaceID: () => unknown;
              }
            | undefined) = arg0;
        const var2 = field_6387.method_2733(arg0.getInterfaceID(), false);
        if (var2 === null) {
            return;
        }
        const var3 = field_6387.getStaticComponent(arg0.method_2625());
        if (var3 === null) {
            return;
        }
        (method_5070 as ((arg0: typeof var2, arg1: unknown, arg2: unknown, arg3: boolean) => void) & typeof method_5070)(
            var2,
            (var3 as typeof var3 & { getCurrentWidth: () => number }).getCurrentWidth(),
            (var3 as typeof var3 & { getCurrentHeight: () => number }).getCurrentHeight(),
            arg1
        );
    }

    // 854 obf: bootstrap.bwg._our
    static method_2776: (
        arg0: { getInterfaceID: () => number; method_2625: () => number } | undefined,
        arg1: boolean,
        arg2: boolean
    ) => void;

    // 854 obf: bootstrap.bwg._ouv
    static method_3193: (arg0: class_74, arg1: number) => void;

    // 854 obf: bootstrap.bwg._ouw
    static method_2773: () => void;

    // 854 obf: bootstrap.bwg._ouy
    static method_2738: (
        arg0:
            | {
                  // 854 obf: bootstrap._hjr
                  getLayerID: () => unknown;

                  // 854 obf: bootstrap._hjm
                  getInterfaceID: () => unknown;
              }
            | undefined,
        arg1: {
            // 854 obf: bootstrap._lij
            getStaticComponent: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._liq
            method_3176: () => unknown;
        }
    ) => unknown;

    // 854 obf: bootstrap.bwg._ouz
    static method_3194: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 854 obf: bootstrap.bwg._hmf
    static method_2655: (
        arg0:
            | {
                  // 854 obf: bootstrap._hjo
                  method_2624: () => number;

                  // 854 obf: bootstrap._hjp
                  getStaticID: () => number;

                  // 854 obf: bootstrap._hmf
                  method_2655: () => class_72 | undefined;
              }
            | undefined
    ) => unknown;

    // 854 obf: bootstrap.bwg._ovb
    static method_3550: (
        arg0: {
            // 854 obf: bootstrap._hnu
            method_2680: () => { getOnOp: () => unknown };

            // 854 obf: bootstrap._hmw
            method_2665: (arg0: unknown) => number;

            // 854 obf: bootstrap._hjo
            method_2624: () => number;

            // 854 obf: bootstrap._hjp
            getStaticID: () => number;

            // 854 obf: bootstrap._hmf
            method_2655: () => unknown;
        },
        arg1: unknown
    ) => number;

    // 854 obf: bootstrap.bwg._ovc
    static method_3551: (arg0: {
        // 854 obf: bootstrap._hnp
        method_2677: () => string;

        // 854 obf: bootstrap._hjo
        method_2624: () => number;

        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hmf
        method_2655: () => class_72 | undefined;
    }) => string | null;

    // 854 obf: bootstrap.bwg._ove
    static method_3153: (
        arg0: {
            // 854 obf: bootstrap._hlk
            getCurrentWidth: () => number;

            // 854 obf: bootstrap._klv
            method_2702: () => number;

            // 854 obf: bootstrap._hlm
            getCurrentHeight: () => number;

            // 854 obf: bootstrap._klx
            method_2704: () => number;

            // 854 obf: bootstrap._kmc
            getStaticChildrenWithOptionalRenderOrder: () => unknown;

            // 854 obf: bootstrap._kmj
            method_2711: () => unknown;

            // 854 obf: bootstrap._hjo
            method_2624: () => number;
        },
        arg1: boolean
    ) => void;

    // 854 obf: bootstrap.bwg._ovf
    static method_3152: (
        arg0: {
            // 854 obf: bootstrap._hjr
            getLayerID: () => unknown;

            // 854 obf: bootstrap._hjm
            getInterfaceID: () => unknown;

            // 854 obf: bootstrap._hlk
            getCurrentWidth: () => unknown;

            // 854 obf: bootstrap._hlm
            getCurrentHeight: () => unknown;

            // 854 obf: bootstrap._hkg
            method_2632: () => number;

            // 854 obf: bootstrap._hll
            setCurrentWidth: (arg0: unknown) => void;

            // 854 obf: bootstrap._hks
            getDataWidth: () => unknown;

            // 854 obf: bootstrap._hkj
            method_2634: () => number;

            // 854 obf: bootstrap._hln
            setCurrentHeight: (arg0: unknown) => void;

            // 854 obf: bootstrap._hkv
            getDataHeight: () => unknown;

            // 854 obf: bootstrap._hkx
            method_2640: () => number;

            // 854 obf: bootstrap._hla
            method_2642: () => number;

            // 854 obf: bootstrap.getAspectRatioheight
            getAspectRatioheight: () => number;

            // 854 obf: bootstrap._hnu
            method_2680: () => { getOnResize: () => unknown };

            // 854 obf: bootstrap._gfq
            method_2016: () => number;

            // 854 obf: bootstrap._hjy
            method_2628: () => number;

            // 854 obf: bootstrap._hle
            setCurrentX: (arg0: unknown) => void;

            // 854 obf: bootstrap._hkm
            getDataX: () => unknown;

            // 854 obf: bootstrap._hkc
            method_2630: () => number;

            // 854 obf: bootstrap._hli
            setCurrentY: (arg0: unknown) => void;

            // 854 obf: bootstrap._hkp
            getDataY: () => unknown;
        },
        arg1: {
            // 854 obf: bootstrap._lij
            getStaticComponent: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._liq
            method_3176: () => unknown;
        }
    ) => void;

    // 854 obf: bootstrap.bwg._ovg
    static method_3195: (arg0: number) => void;

    // 854 obf: bootstrap.bwg._ovi
    static method_3157: (
        arg0: {
            // 854 obf: bootstrap._hnu
            method_2680: () => { getOnTargetEnter: () => unknown };

            // 854 obf: bootstrap._gfq
            method_2016: () => number;

            // 854 obf: bootstrap._hjo
            method_2624: () => number;

            // 854 obf: bootstrap._hjp
            getStaticID: () => number;

            // 854 obf: bootstrap._hol
            method_2693: () => number;

            // 854 obf: bootstrap._hlt
            method_2647: () => number;

            // 854 obf: bootstrap._hlw
            method_2649: () => number;

            // 854 obf: bootstrap._hmf
            method_2655: () => class_72 | undefined;

            // 854 obf: bootstrap._hnp
            method_2677: () => string;
        },
        arg1?: unknown
    ) => undefined;

    // 854 obf: bootstrap.bwg._ovj
    static method_2780: () => undefined;

    // 854 obf: bootstrap.bwg._bzp
    static method_1551: (arg0: {
        // 854 obf: bootstrap._hjv
        method_2626: () => number;

        // 854 obf: bootstrap._bzp
        method_1551: () => boolean;
    }) => boolean;

    // 854 obf: bootstrap.bwg._ovl
    static method_3513: (
        arg0: { method_3176: () => unknown } | null,
        arg1: {
            method_353: () => number;
            method_2626: () => unknown;
            method_2679: () => unknown;
            method_2697: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            getCurrentWidth: () => number;
            getCurrentHeight: () => number;
            opKeyEnabled: () => unknown;
            method_3030: () => boolean;
            method_2653: () => number;
            method_3039: () => number;
            method_2693: () => number;
            method_3019: () => unknown;
            method_3017: () => number;
            method_2651: () => unknown;
            method_2645: () => number;
            method_2698: (
                arg0: unknown,
                arg1: {
                    method_1704: unknown;
                    method_3526: unknown;
                    field_1662: unknown;
                    js5ResourceProvider: unknown;
                    field_261: unknown;
                    field_3351: unknown;
                    field_2329: unknown;
                    clientParameters: unknown;
                    field_2901: unknown;
                    field_3394: unknown;
                    getMainState: unknown;
                    field_3822: unknown;
                    field_2341: unknown;
                    field_3123: unknown;
                    field_2344: unknown;
                    field_3823: unknown;
                    field_2582: unknown;
                    field_3052: unknown;
                    field_2342: unknown;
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
            method_2695: () => number;
            method_2696: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2711: () => unknown;
            method_2624: () => number;
            method_2656: () => {
                getOpKey: unknown;
                getOpKeyRepeatCycle: unknown;
                getOpKeyDelay: unknown;
                getOpKeyChar: unknown;
                getOpKeyModifiers: unknown;
                getOpKeyRate: unknown;
                setOpKeyRepeatCycle: unknown;
            };
            getStaticID: () => unknown;
            method_2658: () => unknown;
            method_2680: () => { getOnTargetEnter: unknown };
            method_2016: () => number;
            method_2647: () => number;
            method_2649: () => number;
            method_2655: () => unknown;
            method_2677: () => string;
            method_2669: () => unknown;
            method_2682: () => unknown;
            method_2683: () => unknown;
        }[],
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
        }
    ) => void;

    // 854 obf: bootstrap.bwg._ovm
    static method_3552: (
        arg0: { getInterfaceID: () => unknown } | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown
    ) => void;

    // 854 obf: bootstrap.bwg._ovn
    static method_2718: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => void;

    // 854 obf: bootstrap.bwg._ovo
    static method_2717: (
        arg0: {
            getCurrentX: () => number;
            getCurrentY: () => number;
            method_2675: () => number;
            method_1267: (
                arg0: {
                    method_1704: unknown;
                    method_3526: unknown;
                    field_1662: unknown;
                    js5ResourceProvider: unknown;
                    field_261: unknown;
                    field_3351: unknown;
                    field_2329: unknown;
                    clientParameters: unknown;
                    field_2901: unknown;
                    field_3394: unknown;
                    getMainState: unknown;
                    field_3822: unknown;
                    field_2341: unknown;
                    field_3123: unknown;
                    field_2344: unknown;
                    field_3823: unknown;
                    field_2582: unknown;
                    field_3052: unknown;
                    field_2342: unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
            drawComponent: (
                arg0: unknown,
                arg1: {
                    method_1704: unknown;
                    method_3526: unknown;
                    field_1662: unknown;
                    js5ResourceProvider: unknown;
                    field_261: unknown;
                    field_3351: unknown;
                    field_2329: unknown;
                    clientParameters: unknown;
                    field_2901: unknown;
                    field_3394: unknown;
                    getMainState: unknown;
                    field_3822: unknown;
                    field_2341: unknown;
                    field_3123: unknown;
                    field_2344: unknown;
                    field_3823: unknown;
                    field_2582: unknown;
                    field_3052: unknown;
                    field_2342: unknown;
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

    // 854 obf: bootstrap.bwg._ovq
    static method_3553: () => {
        getWidth: () => number;
        getHeight: () => number;
        method_128: () => void;
        method_129: () => void;
        method_322: () => Texture2D | undefined;
    };

    // 854 obf: bootstrap.bwg._ovs
    static method_3554: () => number;

    // 854 obf: bootstrap.bwg._ovu
    static method_3555: () => number;

    // 854 obf: bootstrap.bwg._ovv
    static method_3507: (arg0: number, arg1: number, arg2: unknown) => void;

    // 854 obf: bootstrap.bwg._ovw
    static method_3508: () => { texture: unknown; width: unknown; height: unknown; field_572: unknown; field_573: unknown };

    // 854 obf: bootstrap.bwg._ovx
    static method_3175: (
        arg0: {
            // 854 obf: bootstrap._hnu
            method_2680: () => { getOnOp: () => unknown };

            // 854 obf: bootstrap._gfq
            method_2016: () => number;

            // 854 obf: bootstrap._hnw
            method_2682: () => unknown;

            // 854 obf: bootstrap._hnx
            method_2683: () => unknown;

            // 854 obf: bootstrap._hol
            method_2693: () => number;

            // 854 obf: bootstrap._hjo
            method_2624: () => number;

            // 854 obf: bootstrap._hjp
            getStaticID: () => number;

            // 854 obf: bootstrap._hmf
            method_2655: () => class_72 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => undefined;

    // 854 obf: bootstrap.bwg._ovy
    static method_3154: (
        arg0: {
            // 854 obf: bootstrap._hnc
            method_2669: () => unknown;

            // 854 obf: bootstrap._hjo
            method_2624: () => number;

            // 854 obf: bootstrap._hjp
            getStaticID: () => number;

            // 854 obf: bootstrap._hmf
            method_2655: () => class_72 | undefined;
        },
        arg1: number,
        arg2: number,
        arg3: { method_3176: () => unknown } | null
    ) => undefined;

    // 854 obf: bootstrap.bwg._ovz
    static method_2737: () => undefined;

    // 854 obf: bootstrap.bwg._owb
    static method_3556: () => void;
}

// 854 obf: bootstrap.bwg.ag
method_5066 = InterfaceManager.method_3189;

// 854 obf: bootstrap.bwg.ad
method_5067 = (
    arg0:
        | {
              // 854 obf: bootstrap._hjm
              getInterfaceID: () => number;

              // 854 obf: bootstrap._hjt
              method_2625: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
): void => {
    const var1 = arg0!.getInterfaceID();
    const var2 = arg0!.method_2625();
    field_6407[var2] = undefined;
    if (arg1) {
        field_6387.method_3483(var1, field_6388);
    }
    method_5068(var1);
    field_6383.field_2344.method_3530(var1);
    if (!arg2 && field_6405 !== -1) {
        method_5075(field_6405, 1);
    }
    for (const var3 in field_6407) {
        const var4 = field_6407[var3];
        if (var4 !== undefined && (var4 as { method_2770: () => number }).method_2770() === 3) {
            const var5 = (var4 as { method_2625: () => unknown }).method_2625();
            if ((var5 as number) >>> 16 === var1) {
                method_5067(var4, true, arg2);
            }
        }
    }
};
// 854 obf: bootstrap.bwg._our
InterfaceManager.method_2776 = method_5067;

// 854 obf: bootstrap.bwg._ouv
InterfaceManager.method_3193 = (arg0: class_74, arg1: number): void => {
    delete field_6407[arg0.method_2625()];
    (field_6407[arg1] as class_74 | undefined) = arg0;
    arg0.method_2769(arg1);
    if (field_6405 !== -1) {
        method_5075(field_6405, 1);
    }
};

// 854 obf: bootstrap.bwg.aa
const method_5096 = () => {
    const var1 = field_6383.field_3052.getConnection();
    if (var1 === undefined) {
        return;
    }
    const var2 = var1.method_2435(ClientProt.field_2991);
    var1.method_2436(var2 as { packet: unknown });
    for (const var3 in field_6407) {
        const var4 = field_6407[var3];
        if (var4 !== undefined && (var4 as { method_2770: () => number }).method_2770() === 0) {
            method_5067(var4, true, true);
        }
    }
    field_6409 = null;
};
// 854 obf: bootstrap.bwg._ouw
InterfaceManager.method_2773 = method_5096;

// 854 obf: bootstrap.bwg.Z
const method_5097 = (
    arg0:
        | {
              // 854 obf: bootstrap._hjr
              getLayerID: () => unknown;

              // 854 obf: bootstrap._hjm
              getInterfaceID: () => unknown;
          }
        | undefined,
    arg1: {
        // 854 obf: bootstrap._lij
        getStaticComponent: (arg0: unknown) => unknown;

        // 854 obf: bootstrap._liq
        method_3176: () => unknown;
    }
) => {
    if (arg0!.getLayerID() !== -1) {
        return arg1.getStaticComponent(arg0!.getLayerID());
    }
    if (!arg1.method_3176()) {
        for (const var1 in field_6407) {
            const var2 = field_6407[var1];
            if (var2 !== undefined && (var2 as { getInterfaceID: () => unknown }).getInterfaceID() === arg0!.getInterfaceID()) {
                return (
                    field_6387.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6387.getStaticComponent>) &
                        typeof field_6387.getStaticComponent
                )((var2 as { method_2625: () => unknown }).method_2625());
            }
        }
    }
    return undefined;
};
// 854 obf: bootstrap.bwg._ouy
InterfaceManager.method_2738 = method_5097;

// 854 obf: bootstrap.bwg.Y
const method_5098 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    let var1: class_72 | undefined;

    for (let var2 = arg1; var2 <= arg2; var2++) {
        let var3 = arg3;
        let var4 = arg4;
        const var5 = field_6408[arg0];

        if (var5 !== undefined) {
            var1 = var5[var2];
        }
        if (var1 === undefined) {
            if (var2 === -1) {
                const var6 = field_6387.getStaticComponent(arg0);
                if (var6 === null) {
                    throw new Error('1672 ');
                }
                if (var3 === undefined) {
                    var3 = (var6 as typeof var6 & { method_2655: () => { getEventField: () => number } }).method_2655().getEventField();
                }
                if (var4 === undefined) {
                    var4 = (var6 as typeof var6 & { method_2655: () => { method_2610: () => number } }).method_2655().method_2610();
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
                var4 = var1.method_2610();
            }
        }
        if (field_6408[arg0] === undefined) {
            (field_6408[arg0] as class_72[] | Record<number, class_72> | undefined) = {};
        }
        field_6408[arg0]![var2] = new class_72({
            field_3238: var3,
            field_3239: var4
        });
    }
};
// 854 obf: bootstrap.bwg._ouz
InterfaceManager.method_3194 = method_5098;

// 854 obf: bootstrap.bwg.bq
const method_5099 = (
    arg0:
        | {
              // 854 obf: bootstrap._hjo
              method_2624: () => number;

              // 854 obf: bootstrap._hjp
              getStaticID: () => number;

              // 854 obf: bootstrap._hmf
              method_2655: () => unknown;
          }
        | undefined
) => {
    const var1 = field_6408[arg0!.method_2624()];
    if (var1 !== undefined && var1[arg0!.getStaticID()] !== undefined) {
        return var1[arg0!.getStaticID()];
    } else {
        return arg0!.method_2655();
    }
};
// 854 obf: bootstrap.bwg._hmf
InterfaceManager.method_2655 = method_5099;

// 854 obf: bootstrap.bwg.aV
method_5068 = (arg0: number): void => {
    for (const var1 in field_6408) {
        if (((+var1 >> 16) & 65535) === arg0) {
            field_6408[var1] = undefined;
        }
    }
};

// 854 obf: bootstrap.bwg._ovb
InterfaceManager.method_3550 = (
    arg0: {
        // 854 obf: bootstrap._hnu
        method_2680: () => { getOnOp: () => unknown };

        // 854 obf: bootstrap._hmw
        method_2665: (arg0: unknown) => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => number;

        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hmf
        method_2655: () => unknown;
    },
    arg1: unknown
) => {
    const var1 = arg0.method_2680();
    if (!(method_5099(arg0) as { method_2613: (arg0: unknown) => unknown }).method_2613(arg1) && var1 !== undefined && var1.getOnOp() === null) {
        return -1;
    } else {
        return arg0.method_2665(arg1);
    }
};

// 854 obf: bootstrap.bwg._ovc
InterfaceManager.method_3551 = (arg0: {
    // 854 obf: bootstrap._hnp
    method_2677: () => string;

    // 854 obf: bootstrap._hjo
    method_2624: () => number;

    // 854 obf: bootstrap._hjp
    getStaticID: () => number;

    // 854 obf: bootstrap._hmf
    method_2655: () => class_72 | undefined;
}) => {
    const var1 = method_5099(arg0);
    if ((var1 as { method_2615: () => number }).method_2615() === 0) {
        return null;
    }
    const var2 = arg0.method_2677();
    if (var2 === null || var2.trim().length === 0) {
        return null;
    }
    return var2;
};
// 854 obf: bootstrap.bwg.T
const method_5100 = InterfaceManager.method_3551;

// 854 obf: bootstrap.bwg.aw
method_5069 = (arg0: boolean): void => {
    field_6403 = field_6383.field_261.getCanvasWidth() as number;
    field_6404 = field_6383.field_261.getCanvasHeight() as number;
    method_5070(field_6406, field_6403, field_6404, arg0);
    if (field_6406!.getInterfaceID() === (field_6383.field_2329.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_2937: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => unknown }).getLoginInterface()) {
        (fitLoginBackground as ((arg0: typeof field_6406, arg1: number, arg2: number) => void) & typeof fitLoginBackground)(
            field_6406,
            field_6403,
            field_6404
        );
    }
};

// 854 obf: bootstrap.bwg.D
method_5070 = (
    arg0: {
        // 854 obf: bootstrap._lim
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
): void => {
    method_5071(
        arg0!.getTopLevelComponents() as {
            method_353: () => number;
            getCurrentWidth: () => number;
            method_2702: () => number;
            getCurrentHeight: () => number;
            method_2704: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2711: () => unknown;
            method_2624: () => number;
        }[],
        arg1,
        arg2,
        arg3
    );
};

// 854 obf: bootstrap.bwg.S
const method_5101 = (
    arg0: {
        // 854 obf: bootstrap._hlk
        getCurrentWidth: () => number;

        // 854 obf: bootstrap._klv
        method_2702: () => number;

        // 854 obf: bootstrap._hlm
        getCurrentHeight: () => number;

        // 854 obf: bootstrap._klx
        method_2704: () => number;

        // 854 obf: bootstrap._kmc
        getStaticChildrenWithOptionalRenderOrder: () => unknown;

        // 854 obf: bootstrap._kmj
        method_2711: () => unknown;

        // 854 obf: bootstrap._hjo
        method_2624: () => number;
    },
    arg1: boolean
): void => {
    let var1 = arg0.getCurrentWidth();
    const var2 = arg0.method_2702();
    if (var2 !== 0) {
        var1 = var2;
    }
    let var3 = arg0.getCurrentHeight();
    const var4 = arg0.method_2704();
    if (var4 !== 0) {
        var3 = var4;
    }
    const var5 = arg0.getStaticChildrenWithOptionalRenderOrder();
    if (var5 !== null) {
        method_5071(
            var5 as {
                method_353: () => number;
                getCurrentWidth: () => number;
                method_2702: () => number;
                getCurrentHeight: () => number;
                method_2704: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_2711: () => unknown;
                method_2624: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var6 = arg0.method_2711();
    if (var6 !== null) {
        method_5071(
            var6 as {
                method_353: () => number;
                getCurrentWidth: () => number;
                method_2702: () => number;
                getCurrentHeight: () => number;
                method_2704: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                method_2711: () => unknown;
                method_2624: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var7 = field_6407[arg0.method_2624()];
    if (var7 !== undefined) {
        const var8 = (
            field_6387.method_2733 as ((arg0: unknown, arg1: boolean) => { method_302: (arg0: unknown) => void } | null) &
                typeof field_6387.method_2733
        )((var7 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
        if (var8 !== null) {
            (method_5070 as ((arg0: typeof var8, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_5070)(
                var8,
                var1,
                var3,
                arg1
            );
        }
    }
    if (arg0 === field_6414) {
        for (let var9 = field_6383.field_2342.method_517(); var9 !== undefined; var9 = field_6383.field_2342.method_518()) {
            if ((var9 as typeof var9 & { method_3523: () => unknown }).method_3523()) {
                const var10: unknown = (var9 as typeof var9 & { method_3524: () => unknown }).method_3524();
                method_5070(
                    var10 as {
                        // 854 obf: bootstrap._lim
                        getTopLevelComponents: () => unknown;
                    } | null,
                    var1,
                    var3,
                    arg1
                );
            }
        }
        for (let var11 = field_6383.field_2341.method_517(); var11 !== undefined; var11 = field_6383.field_2341.method_518()) {
            if ((var11 as typeof var11 & { method_3523: () => unknown }).method_3523()) {
                const var12: unknown = (var11 as typeof var11 & { method_3524: () => unknown }).method_3524();
                method_5070(
                    var12 as {
                        // 854 obf: bootstrap._lim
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
// 854 obf: bootstrap.bwg._ove
InterfaceManager.method_3153 = method_5101;

// 854 obf: bootstrap.bwg.br
method_5071 = (
    arg0: {
        method_353: () => number;
        getCurrentWidth: () => number;
        method_2702: () => number;
        getCurrentHeight: () => number;
        method_2704: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2711: () => unknown;
        method_2624: () => number;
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
        (method_5072 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_5072)(
            var2,
            arg1,
            arg2,
            arg3
        );
        (method_5073 as ((arg0: typeof var2, arg1: number, arg2: number) => void) & typeof method_5073)(var2, arg1, arg2);
        if (var2.method_353() === ComponentType.field_3217) {
            method_5101(var2, arg3);
        }
    }
};

// 854 obf: bootstrap.bwg.R
const method_5102 = (
    arg0: {
        // 854 obf: bootstrap._hjr
        getLayerID: () => unknown;

        // 854 obf: bootstrap._hjm
        getInterfaceID: () => unknown;

        // 854 obf: bootstrap._hlk
        getCurrentWidth: () => unknown;

        // 854 obf: bootstrap._hlm
        getCurrentHeight: () => unknown;

        // 854 obf: bootstrap._hkg
        method_2632: () => number;

        // 854 obf: bootstrap._hll
        setCurrentWidth: (arg0: unknown) => void;

        // 854 obf: bootstrap._hks
        getDataWidth: () => unknown;

        // 854 obf: bootstrap._hkj
        method_2634: () => number;

        // 854 obf: bootstrap._hln
        setCurrentHeight: (arg0: unknown) => void;

        // 854 obf: bootstrap._hkv
        getDataHeight: () => unknown;

        // 854 obf: bootstrap._hkx
        method_2640: () => number;

        // 854 obf: bootstrap._hla
        method_2642: () => number;

        // 854 obf: bootstrap.getAspectRatioheight
        getAspectRatioheight: () => number;

        // 854 obf: bootstrap._hnu
        method_2680: () => { getOnResize: () => unknown };

        // 854 obf: bootstrap._gfq
        method_2016: () => number;

        // 854 obf: bootstrap._hjy
        method_2628: () => number;

        // 854 obf: bootstrap._hle
        setCurrentX: (arg0: unknown) => void;

        // 854 obf: bootstrap._hkm
        getDataX: () => unknown;

        // 854 obf: bootstrap._hkc
        method_2630: () => number;

        // 854 obf: bootstrap._hli
        setCurrentY: (arg0: unknown) => void;

        // 854 obf: bootstrap._hkp
        getDataY: () => unknown;
    },
    arg1: {
        // 854 obf: bootstrap._lij
        getStaticComponent: (arg0: unknown) => unknown;

        // 854 obf: bootstrap._liq
        method_3176: () => unknown;
    }
): void => {
    const var1 = method_5097(arg0, arg1);
    let var2: number;
    let var3: number;
    if (var1 === null || var1 === undefined) {
        var2 = field_6383.field_261.getCanvasWidth() as number;
        var3 = field_6383.field_261.getCanvasHeight() as number;
    } else {
        var2 = (var1 as typeof var1 & { getCurrentWidth: () => number }).getCurrentWidth();
        var3 = (var1 as typeof var1 & { getCurrentHeight: () => number }).getCurrentHeight();
    }
    method_5072(arg0, var2, var3, false);
    (method_5073 as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof method_5073)(arg0, var2, var3);
};
// 854 obf: bootstrap.bwg._ovf
InterfaceManager.method_3152 = method_5102;

// 854 obf: bootstrap.bwg.X
method_5072 = (arg0, arg1: number, arg2: number, arg3: boolean): void => {
    const var1 = arg0.getCurrentWidth();
    const var2 = arg0.getCurrentHeight();
    const var3 = arg0.method_2632();
    if (var3 === ComponentSizeMode.field_3812) {
        arg0.setCurrentWidth(arg0.getDataWidth());
    } else if (var3 === ComponentSizeMode.field_3813) {
        arg0.setCurrentWidth(arg1 - (arg0.getDataWidth() as number));
    } else if (var3 === ComponentSizeMode.field_3814) {
        arg0.setCurrentWidth((arg1 * (arg0.getDataWidth() as number)) >> 14);
    }

    const var4 = arg0.method_2634();
    if (var4 === ComponentSizeMode.field_3812) {
        arg0.setCurrentHeight(arg0.getDataHeight());
    } else if (var4 === ComponentSizeMode.field_3813) {
        arg0.setCurrentHeight(arg2 - (arg0.getDataHeight() as number));
    } else if (var4 === ComponentSizeMode.field_3814) {
        arg0.setCurrentHeight((arg2 * (arg0.getDataHeight() as number)) >> 14);
    }

    if (var3 === ComponentSizeMode.field_3815) {
        arg0.setCurrentWidth(((arg0.getCurrentHeight() as number) * arg0.method_2640()) / arg0.method_2642());
    }
    if (var4 === ComponentSizeMode.field_3815) {
        arg0.setCurrentHeight(((arg0.getCurrentWidth() as number) * arg0.getAspectRatioheight()) / arg0.method_2640());
    }
    const var5 = arg0.method_2680();
    if (arg3 && var5 !== undefined && var5.getOnResize() !== null && (var1 !== arg0.getCurrentWidth() || var2 !== arg0.getCurrentHeight())) {
        const var6 = HookRequest(var5.getOnResize(), arg0.method_2016(), arg0);
        field_6417.method_1069(var6);
    }
};

// 854 obf: bootstrap.bwg.d
method_5073 = (arg0, arg1: number, arg2: number): void => {
    const var1 = arg0.method_2628();
    if (var1 === ComponentPositionMode.field_3816) {
        arg0.setCurrentX(arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3817) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3818) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_3819) {
        arg0.setCurrentX((arg1 * arg0.getDataX()) >> 14);
    } else if (var1 === ComponentPositionMode.field_3820) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + ((arg1 * arg0.getDataX()) >> 14));
    } else if (var1 === ComponentPositionMode.field_3821) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - ((arg1 * arg0.getDataX()) >> 14));
    }

    const var2 = arg0.method_2630();
    if (var2 === ComponentPositionMode.field_3816) {
        arg0.setCurrentY(arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3817) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3818) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_3819) {
        arg0.setCurrentY((arg2 * arg0.getDataY()) >> 14);
    } else if (var2 === ComponentPositionMode.field_3820) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + ((arg2 * arg0.getDataY()) >> 14));
    } else if (var2 === ComponentPositionMode.field_3821) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - ((arg2 * arg0.getDataY()) >> 14));
    }
};

// 854 obf: bootstrap.bwg.h
method_5074 = (): void => {
    while (true) {
        const var1 = field_6418.method_1070() as {
            // 854 obf: bootstrap._kgn
            method_2756: () => unknown;

            // 854 obf: bootstrap._kgo
            method_2757: () => { getStaticID: () => number; method_2625: () => unknown };
        };
        if (var1 === undefined) {
            break;
        } else {
            method_5103(var1);
        }
    }
    while (true) {
        const var2 = field_6419.method_1070() as {
            // 854 obf: bootstrap._kgn
            method_2756: () => unknown;

            // 854 obf: bootstrap._kgo
            method_2757: () => { getStaticID: () => number; method_2625: () => unknown };
        };
        if (var2 === undefined) {
            break;
        } else {
            method_5103(var2);
        }
    }
    while (true) {
        const var3 = field_6417.method_1070() as {
            // 854 obf: bootstrap._kgn
            method_2756: () => unknown;

            // 854 obf: bootstrap._kgo
            method_2757: () => { getStaticID: () => number; method_2625: () => unknown };
        };
        if (var3 === undefined) {
            break;
        } else {
            method_5103(var3);
        }
    }
};

// 854 obf: bootstrap.bwg.W
const method_5103 = (arg0: {
    // 854 obf: bootstrap._kgn
    method_2756: () => unknown;

    // 854 obf: bootstrap._kgo
    method_2757: () => { getStaticID: () => number; method_2625: () => unknown };
}) => {
    if (arg0.method_2756()) {
        return;
    }
    const var1 = arg0.method_2757();
    const var2 = var1.getStaticID();
    if (var2 >= 0) {
        const var3 = (
            field_6387.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6387.getStaticComponent>) &
                typeof field_6387.getStaticComponent
        )(var1.method_2625());
        let var4: unknown[] | null = null;
        if (var3 !== null) {
            var4 = (var3 as typeof var3 & { method_2709: () => unknown[] | null }).method_2709();
        }
        if (var3 === null || var4 === null || var2 >= var4.length || var4[var2] !== var1) {
            return;
        }
    }
    field_6383.field_3123.method_3458(arg0);
};

// 854 obf: bootstrap.bwg.bm
method_5075 = (arg0: number, arg1: number) => {
    const var1 = field_6387.method_2733(arg0, false, method_5094);
    if (var1 === null) {
        throw new Error('1673 ' + arg0);
    } else {
        method_5076(
            (
                var1 as typeof var1 & {
                    method_2739: () => {
                        method_353: () => number;
                        method_2711: () => unknown;
                        method_2624: () => number;
                        method_2680: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
                        method_2016: () => number;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[];
                }
            ).method_2739(),
            arg1
        );
        return true;
    }
};

// 854 obf: bootstrap.bwg._ovg
InterfaceManager.method_3195 = (arg0: number): void => {
    if (field_6405 !== -1) {
        method_5075(field_6405, arg0);
    }
};

// 854 obf: bootstrap.bwg.au
method_5076 = (
    arg0: {
        method_353: () => number;
        method_2711: () => unknown;
        method_2624: () => number;
        method_2680: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
        method_2016: () => number;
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
        if (var2.method_353() === ComponentType.field_3217) {
            if (var2.method_2711() !== null) {
                method_5076(
                    var2.method_2711() as {
                        method_353: () => number;
                        method_2711: () => unknown;
                        method_2624: () => number;
                        method_2680: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
                        method_2016: () => number;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[],
                    arg1
                );
            }
            const var3 = field_6407[var2.method_2624()];
            if (var3 !== undefined && (var3 as { method_1528: () => unknown }).method_1528()) {
                method_5075((var3 as { getInterfaceID: () => number }).getInterfaceID(), arg1);
            }
        }
        const var4 = var2.method_2680();
        if (arg1 === 0 && var4 !== undefined && var4.getOnDialogAbort() !== null) {
            const var5: HookRequest = new (
                HookRequest as typeof HookRequest & (new (arg0: unknown, arg1: number, arg2: unknown) => HookRequest)
            )(var4.getOnDialogAbort(), var2.method_2016(), var2);
            field_6383.field_3123.method_3458(var5);
        }
        if (arg1 === 1 && var4 !== undefined && var4.getOnSubChange() !== null) {
            const var6 = var2.getStaticID();
            if (var6 >= 0) {
                const var7 = (
                    field_6387.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_6387.getStaticComponent>) &
                        typeof field_6387.getStaticComponent
                )(var2.getParentLayerID());
                if (var7 === null || (var7 as typeof var7 & { method_2709: () => unknown }).method_2709() === null || var6 >= (var7 as typeof var7 & { method_2709: () => { length: number } }).method_2709().length || (var7 as typeof var7 & { method_2709: () => unknown[] }).method_2709()[var6] !== var2) {
                    continue;
                }
            }
            const var8: HookRequest = new (
                HookRequest as typeof HookRequest & (new (arg0: unknown, arg1: number, arg2: unknown) => HookRequest)
            )(var4.getOnSubChange(), var2.method_2016(), var2);
            field_6383.field_3123.method_3458(var8);
        }
    }
};

// 854 obf: bootstrap.bwg._ovi
InterfaceManager.method_3157 = (arg0, arg1?: unknown) => {
    if (arg0 === null) {
        return;
    }
    const var1 = arg0.method_2680();
    if (var1 !== undefined && var1.getOnTargetEnter() !== null) {
        const var2 = HookRequest(var1.getOnTargetEnter(), arg0.method_2016(), arg0);
        field_6417.method_1069(var2);
    }
    const var3 = method_5099(arg0);
    field_6420 = true;
    field_6426 = arg0.method_2624();
    field_6427 = arg0.getStaticID();
    field_6421 = (var3 as { method_2615: () => number }).method_2615();
    field_6422 = (var3 as { method_2610: () => number }).method_2610();
    field_6428 = arg0.method_2693();
    field_6425 = arg0.method_2647();
    field_6423 = method_5100(arg0);
    if (field_6423 === null) {
        field_6423 = 'Null';
    }
    if (arg1 !== undefined) {
        field_6424 = arg1;
    }
    field_6432 = arg0.method_2649();
};
// 854 obf: bootstrap.bwg.N
const method_5104 = InterfaceManager.method_3157;

// 854 obf: bootstrap.bwg._ovj
InterfaceManager.method_2780 = () => {
    if (!field_6420) {
        return;
    }
    const var1 = (
        field_6387.method_2520 as ((arg0: typeof field_6426, arg1: typeof field_6427) => null | undefined) & typeof field_6387.method_2520
    )(field_6426, field_6427);
    if (var1 !== null) {
        const var2 = (var1! as { method_2680: () => unknown }).method_2680();
        if (var2 !== undefined && (var2 as typeof var2 & { getOnTargetLeave: () => unknown }).getOnTargetLeave() !== null) {
            const var3 = HookRequest(
                (var2 as typeof var2 & { getOnTargetLeave: () => unknown }).getOnTargetLeave(),
                (var1! as { method_2016: () => number }).method_2016(),
                var1
            );
            field_6417.method_1069(var3);
        }
    }
    field_6428 = -1;
    field_6432 = -1;
    field_6420 = false;
};
// 854 obf: bootstrap.bwg.M
method_5077 = InterfaceManager.method_2780;

// 854 obf: bootstrap.bwg.y
method_5078 = () => {
    if (field_6406 === null) {
        return;
    }
    let var1 = Mouse.method_1107();
    const var2 = Mouse.method_1108();
    if (var2 !== undefined) {
        var1 = (var2 as { position: { x: number; y: number } }).position;
    }
    if (ComponentDrag.method_2520() !== null && ComponentDrag.method_2544()) {
        ComponentDrag.method_2526([0, 0], [field_6383.field_261.getCanvasWidth(), field_6383.field_261.getCanvasHeight()]);
    }
    ComponentDrag.method_2525(null);
    ComponentDrag.method_2537(false);
    if (ComponentDrag.method_2544()) {
        ComponentDrag.method_2539(true);
    } else {
        ComponentDrag.method_2539(false);
    }
    (
        method_5079 as ((
            arg0: typeof field_6406,
            arg1: unknown,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: unknown,
            arg7: unknown,
            arg8: typeof var1
        ) => void) &
            typeof method_5079
    )(
        field_6406,
        field_6406.getTopLevelComponents(),
        0,
        0,
        0,
        0,
        field_6383.field_261.getCanvasWidth(),
        field_6383.field_261.getCanvasHeight(),
        var1
    );
};

// 854 obf: bootstrap.bwg.L
const method_5105 = (
    arg0: {
        // 854 obf: bootstrap._liq
        method_3176: () => unknown;
    } | null,
    arg1: { getStaticChildrenWithOptionalRenderOrder: () => unknown; method_2711: () => unknown; method_2624: () => number },
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap.y
        y: number;
    },
    arg9?: boolean
): void => {
    const var1 = arg1.getStaticChildrenWithOptionalRenderOrder();
    if (var1 !== null) {
        (
            method_5079 as ((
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
                typeof method_5079
        )(arg0, var1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var2 = arg1.method_2711();
    if (var2 !== null) {
        (
            method_5079 as ((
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
                typeof method_5079
        )(arg0, var2, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var3 = field_6407[arg1.method_2624()];
    if (var3 !== undefined && (var3 as { method_1528: () => unknown }).method_1528()) {
        const var4 = (
            field_6387.method_2733 as ((arg0: unknown) => { method_302: (arg0: unknown) => void } | null) & typeof field_6387.method_2733
        )((var3 as { getInterfaceID: () => unknown }).getInterfaceID());
        (var3 as { method_2772: () => void }).method_2772();
        (
            method_5079 as ((
                arg0: {
                    // 854 obf: bootstrap._liq
                    method_3176: () => unknown;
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
                typeof method_5079
        )(
            var4 as {
                // 854 obf: bootstrap._liq
                method_3176: () => unknown;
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

// 854 obf: bootstrap.bwg.a
const method_5106 = (arg0: {
    // 854 obf: bootstrap._hjv
    method_2626: () => number;

    // 854 obf: bootstrap._bzp
    method_1551: () => boolean;
}): boolean => {
    if (arg0.method_2626() === ComponentClientCode.field_3289) {
        return arg0.method_1551() || !field_6383.field_3394.method_2915();
    }
    return arg0.method_1551();
};
// 854 obf: bootstrap.bwg._bzp
InterfaceManager.method_1551 = method_5106;

// 854 obf: bootstrap.bwg.I
method_5079 = (
    arg0: {
        // 854 obf: bootstrap._liq
        method_3176: () => unknown;
    } | null,
    arg1: {
        method_353: () => number;
        method_2626: () => unknown;
        method_2679: () => unknown;
        method_2697: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        getCurrentWidth: () => number;
        getCurrentHeight: () => number;
        opKeyEnabled: () => unknown;
        method_3030: () => boolean;
        method_2653: () => number;
        method_3039: () => number;
        method_2693: () => number;
        method_3019: () => unknown;
        method_3017: () => number;
        method_2651: () => unknown;
        method_2645: () => number;
        method_2698: (
            arg0: {
                method_3511: () => unknown;
                method_3192: () => InterfaceList;
                method_2732: () => typeof ComponentPool;
                method_2908: () => number;
                method_3532: () => unknown[];
                method_1170: () => number;
                method_2906: () => unknown[];
                method_2907: () => number;
                method_2905: () => void;
                method_1180: () => number;
                method_3533: () => unknown[];
                method_3522: (arg0: boolean) => void;
                method_3520: () => boolean;
                method_3518: (arg0: boolean) => void;
                method_3521: () => boolean;
                method_3155: () => number;
                method_3191: () => boolean;
                method_3156: () => unknown;
                method_2775: (arg0: number) => undefined;
                method_2735: () => unknown;
                method_2736: (arg0: { getStaticID: unknown; method_2624: unknown }) => void;
                method_3516: (arg0: { pack: unknown }) => void;
                method_3519: () => unknown;
                method_3517: (arg0: boolean) => void;
                method_2309: () => void;
                method_3336: () => boolean;
                method_3439: () => boolean;
                method_3534: (arg0: boolean) => void;
                method_2430: () => unknown;
                method_3512: (arg0: unknown) => void;
                method_2752: () => { x: unknown; y: unknown; w: unknown; field_686: unknown };
                method_3510: () => boolean;
                method_3151: (arg0: boolean) => void;
                method_2778: (arg0: unknown) => void;
                method_2779: () => boolean;
                method_3262: () => number;
                method_3535: () => number;
                method_3536: () => string | null;
                method_3537: (arg0: string | null) => void;
                method_3538: () => null;
                method_3539: (arg0: unknown) => void;
                method_3540: () => number;
                method_3261: () => unknown;
                method_3260: () => unknown;
                method_3259: () => number;
                method_2350: (arg0: number) => void;
                method_2351: (arg0: number) => void;
                method_2348: (arg0: number) => void;
                method_3541: () => number;
                method_3542: () => number;
                method_2349: (arg0: number) => void;
                method_2777: () => number;
                method_3543: (arg0: { method_3326: unknown; method_3328: unknown }) => void;
                method_3544: () => undefined;
                method_3545: () => undefined;
                method_3546: (arg0: boolean) => void;
                method_3547: () => boolean;
                method_1: (arg0: {
                    method_1704: unknown;
                    method_3526: unknown;
                    field_1662: unknown;
                    js5ResourceProvider: unknown;
                    field_261: unknown;
                    field_3351: unknown;
                    field_2329: unknown;
                    clientParameters: unknown;
                    field_2901: unknown;
                    field_3394: unknown;
                    getMainState: unknown;
                    field_3822: unknown;
                    field_2341: unknown;
                    field_3123: unknown;
                    field_2344: unknown;
                    field_3823: unknown;
                    field_2582: unknown;
                    field_3052: unknown;
                    field_2342: unknown;
                }) => void;
                changeMainState: (arg0: number, arg1: number) => void;
                method_291: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3190: (arg0: number) => void;
                method_3548: () => void;
                method_2734: (arg0: unknown) => void;
                method_3549: () => void;
                method_3189: (arg0: number) => undefined;
                method_2774: (arg0: { method_2625: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_2776: (arg0: { getInterfaceID: unknown; method_2625: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3193: (arg0: { method_2625: unknown; method_2769: unknown }, arg1: number) => void;
                method_2773: () => undefined;
                method_2738: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3176: unknown }
                ) => undefined;
                method_3194: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2655: (arg0: { method_2624: unknown; getStaticID: unknown; method_2655: unknown } | undefined) => class_72;
                method_3550: (
                    arg0: { method_2680: unknown; method_2665: unknown; method_2624: unknown; getStaticID: unknown; method_2655: unknown },
                    arg1: unknown
                ) => number;
                method_3551: (arg0: {
                    method_2677: unknown;
                    method_2624: unknown;
                    getStaticID: unknown;
                    method_2655: unknown;
                }) => string | null;
                method_3153: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2702: unknown;
                        getCurrentHeight: unknown;
                        method_2704: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2711: unknown;
                        method_2624: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3152: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2632: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2634: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2640: unknown;
                        method_2642: unknown;
                        getAspectRatioheight: unknown;
                        method_2680: unknown;
                        method_2016: unknown;
                        method_2628: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2630: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3176: unknown }
                ) => void;
                method_3195: (arg0: number) => void;
                method_3157: (
                    arg0: {
                        method_2680: unknown;
                        method_2016: unknown;
                        method_2624: unknown;
                        getStaticID: unknown;
                        method_2693: unknown;
                        method_2647: unknown;
                        method_2649: unknown;
                        method_2655: unknown;
                        method_2677: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2780: () => undefined;
                method_1551: (arg0: { method_2626: unknown; method_1551: unknown }) => boolean;
                method_3513: (
                    arg0: { method_3176: unknown } | null,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3552: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2718: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2717: (
                    arg0: unknown[],
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3553: () => unknown;
                method_3554: () => number;
                method_3555: () => number;
                method_3507: (arg0: number, arg1: number, arg2: unknown) => void;
                method_3508: () => { texture: unknown; width: unknown; height: unknown; field_572: unknown; field_573: unknown };
                method_3175: (
                    arg0: {
                        method_2680: unknown;
                        method_2016: unknown;
                        method_2682: unknown;
                        method_2683: unknown;
                        method_2693: unknown;
                        method_2624: unknown;
                        getStaticID: unknown;
                        method_2655: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3154: (
                    arg0: { method_2669: unknown; method_2624: unknown; getStaticID: unknown; method_2655: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2737: () => undefined;
                method_3556: () => void;
            },
            arg1: {
                method_1704: () => { field_1427: unknown };
                method_3526: () => unknown;
                field_1662: { method_1522: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_261: {
                    field_1369: { method_755: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_324: () => unknown;
                    method_430: () => unknown;
                    method_1296: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1366: number;
                    field_1367: number;
                    method_431: () => unknown;
                    method_1291: () => unknown;
                    method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1293: () => unknown;
                };
                field_3351: typeof TransmissionManager;
                field_2329: typeof GameStateManager;
                clientParameters: { field_2597: { value: unknown } };
                field_2901: typeof RS2ClientConsole;
                field_3394: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3822: typeof EntityOverlay;
                field_2341: typeof NPCList;
                field_3123: {
                    method_3527: () => number;
                    method_3528: (arg0: unknown) => unknown;
                    method_3458: (arg0: unknown) => unknown;
                };
                field_2344: {
                    mainDraw: () => unknown;
                    method_3529: () => number;
                    method_3530: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_64: () => unknown;
                    method_3531: (arg0: unknown) => unknown;
                    method_3515: (arg0: unknown) => unknown;
                };
                field_3823: { method_2730: (arg0: unknown) => unknown };
                field_2582: typeof MainLogicManager;
                field_3052: { getConnection: () => unknown };
                field_2342: typeof PlayerList;
            },
            arg2: number,
            arg3: number,
            arg4: boolean,
            arg5: {
                // 854 obf: bootstrap.x
                x: number;
                // 854 obf: bootstrap.y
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
        method_2695: () => number;
        method_2696: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        method_2711: () => unknown;
        method_2624: () => number;
        method_2656: () => {
            getOpKey: () => unknown[];
            getOpKeyRepeatCycle: () => unknown;
            getOpKeyDelay: () => Int32Array<ArrayBufferLike>;
            getOpKeyChar: () => unknown[];
            getOpKeyModifiers: () => unknown[];
            getOpKeyRate: () => unknown[];
            setOpKeyRepeatCycle: (arg0: Int32Array) => void;
        };
        getStaticID: () => unknown;
        method_2658: () => unknown;
        method_2680: () => { getOnTargetEnter: () => unknown };
        method_2016: () => number;
        method_2647: () => number;
        method_2649: () => number;
        method_2655: () => unknown;
        method_2677: () => string;
        method_2669: () => unknown;
        method_2682: () => unknown;
        method_2683: () => unknown;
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
        if ((method_5106 as ((arg0: typeof var2) => boolean) & typeof method_5106)(var2)) {
            continue;
        }
        const var3 = var2.method_353();
        const var4 = var2.method_2626();
        const var5 =
            var2 === ComponentDrag.getLayer() ||
            var3 === ComponentType.field_3217 ||
            var2.method_2679() ||
            var2.method_2697() ||
            (
                (method_5099 as ((arg0: typeof var2) => ReturnType<typeof method_5099>) & typeof method_5099)(var2) as {
                    method_2611: () => unknown;
                }
            ).method_2611();
        if (!var5) {
            continue;
        }
        const var6 = arg2 + var2.getCurrentX();
        const var7 = arg3 + var2.getCurrentY();
        let var8 = var6 + var2.getCurrentWidth();
        let var9 = var7 + var2.getCurrentHeight();
        if (var3 === ComponentType.field_387) {
            var8++;
            var9++;
        }
        const var10 = var6 > arg4 ? var6 : arg4;
        const var11 = var7 > arg5 ? var7 : arg5;
        const var12 = var8 < arg6 ? var8 : arg6;
        const var13 = var9 < arg7 ? var9 : arg7;
        const var14 = !(var10 >= var12 || var11 >= var13);
        if (var2 === ComponentDrag.method_2520()) {
            ComponentDrag.method_2537(true);
            ComponentDrag.method_2530(var6, var7);
        }
        if (!var2.opKeyEnabled() && !var14) {
            continue;
        }
        let var15 = false;
        if (var3 === ComponentType.field_3220) {
            var15 =
                var2.method_3030() &&
                var2.method_2653() === 255 &&
                var2.method_3039() < 0 &&
                var2.method_2693() === -1 &&
                !var2.method_3019() &&
                var2.method_3017() === 0;
        }
        const var16 = arg8.x >= var10 && arg8.y >= var11 && arg8.x < var12 && arg8.y < var13;
        let var17 = false;
        if (var16) {
            if (var2.method_2651()) {
                for (let var18 = 0; var18 < field_6417.method_68(); var18++) {
                    const var19 = field_6417.getItem(var18);
                    if ((var19 as { method_2755: () => unknown }).method_2755()) {
                        (var19 as { cancel: () => void }).cancel();
                        (var19 as { method_2757: () => { method_2680: () => { method_2590: (arg0: boolean) => void } } })
                            .method_2757()
                            .method_2680()
                            .method_2590(false);
                    }
                }
                if (ComponentDrag.method_2520() !== null && ComponentDrag.method_2531() === 0) {
                    ComponentDrag.method_2522(null, null);
                    ComponentDrag.method_2523(null);
                }
                if (!field_6383.field_2344.isOpen()) {
                    field_6383.field_2344.method_64();
                }
                field_6411 = false;
            }
            if (var15) {
            }
            if (!field_6420) {
                if (var2.method_2645() >= 0) {
                    field_6432 = var2.method_2645();
                } else if (var2.method_2651()) {
                    field_6432 = -1;
                }
            }
            if (!field_6383.field_2344.isOpen() && !arg0!.method_3176()) {
                (field_6383.field_2344.method_3531 as ((arg0: typeof var2) => void) & typeof field_6383.field_2344.method_3531)(var2);
            }
            if (Mouse.method_1105(Mouse.field_1130)) {
                var17 = true;
            }
        }
        let var20 = false;
        const var21 = Mouse.method_1108();
        if (var21 !== undefined) {
            if (var21.button === Mouse.field_1130 && (var21 as { position: { x: number } }).position.x >= var10 && (var21 as { position: { y: number } }).position.y >= var11 && (var21 as { position: { x: number } }).position.x < var12 && (var21 as { position: { y: number } }).position.y < var13) {
                if (var15) {
                    var20 = true;
                } else {
                    var20 = true;
                }
            }
        }
        if (var2.opKeyEnabled() && !field_6383.field_2901.isOpen()) {
            (method_5080 as ((arg0: typeof var2) => void) & typeof method_5080)(var2);
        }
        if (var20) {
            (
                method_5087 as ((arg0_2: typeof var2, arg1: number, arg2: number, arg3: typeof arg0) => ReturnType<typeof method_5087>) &
                    typeof method_5087
            )(var2, var21!.position.x - var6, var21!.position.y - var7, arg0);
        }
        if (var16 && ComponentDrag.method_2520() !== null && ComponentDrag.method_2520() !== var2) {
            if (var2.method_2651()) {
                ComponentDrag.method_2525(null);
            }
            if (((method_5099 as ((arg0: typeof var2) => ReturnType<typeof method_5099>) & typeof method_5099)(var2) as { method_2617: () => unknown; }).method_2617()) {
                ComponentDrag.method_2525(var2);
            }
        }
        if (var2 === ComponentDrag.getLayer()) {
            ComponentDrag.method_2539(true);
            ComponentDrag.method_2526([var6, var7], [var8, var9]);
        }
        (
            var2.method_2698 as ((
                arg0: typeof InterfaceManager,
                arg1: typeof field_6383,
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
                typeof var2.method_2698
        )(InterfaceManager, field_6383, var6, var7, var16, arg8, var20, var17, arg2, arg3, arg4, arg5, arg6, arg7);
        if (var2.method_2679()) {
            (
                method_5081 as ((
                    arg0: typeof var2,
                    arg1: number,
                    arg2: number,
                    arg3: boolean,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: typeof var21
                ) => void) &
                    typeof method_5081
            )(var2, var6, var7, var20, var17, var16, var21);
        }
        if (var3 === ComponentType.field_3217) {
            const var22 = var6 - var2.method_2695();
            const var23 = var7 - var2.method_2696();
            method_5105(arg0, var2, var22, var23, var10, var11, var12, var13, arg8, var16);
        }
    }
};
// 854 obf: bootstrap.bwg._ovl
(InterfaceManager.method_3513 as typeof InterfaceManager.method_3513 | typeof method_5079) = method_5079;

// 854 obf: bootstrap.bwg.aO
method_5080 = (arg0) => {
    const var1 = arg0.method_2656();
    const var2 = var1.getOpKey();
    if (var2 === null) {
        return;
    }
    let var3 = var1.getOpKeyRepeatCycle();
    let var4 = var1.getOpKeyDelay();
    if (field_6393 > 0 || Keyboard.method_1170() > 0) {
        const var5 = field_6383.field_2329.method_2107();
        const var6 = var1.getOpKeyChar();
        const var7 = var1.getOpKeyModifiers();
        const var8 = var1.getOpKeyRate();
        for (let var9 = 0; var9 < var2.length; var9++) {
            let var10 = false;
            let var11 = false;
            if (var6[var9] > 0) {
                for (let var12 = 0; var12 < field_6393; var12++) {
                    if (var6[var9] == field_6392[var12].keyChar) {
                        var10 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var9] as number) <= var5) {
                            var11 = true;
                        }
                        break;
                    }
                }
            }
            if (!var10 && var2[var9] !== undefined) {
                _ivc: for (let var13 = 0; var13 < var2[var9].length; var13++) {
                    if (Keyboard.isKeyHeld(var2[var9][var13] as number)) {
                        var10 = true;
                        if (var3 === null || ((var3 as typeof var3 & unknown[])[var9] as number) <= var5) {
                            const var14 = var7[var9][var13];
                            if (var14 != 0) {
                                if (((var14 as number) & field_6400) !== 0 && (Keyboard.method_1163() || Keyboard.method_1164() || Keyboard.method_1165())) {
                                    continue _ivc;
                                }
                                if (((var14 as number) & field_6398) !== 0 && !Keyboard.method_1164()) {
                                    continue _ivc;
                                }
                                if (((var14 as number) & field_6397) !== 0 && !Keyboard.method_1165()) {
                                    continue _ivc;
                                }
                                if (((var14 as number) & field_6399) !== 0 && !Keyboard.method_1163()) {
                                    continue _ivc;
                                }
                            }
                            var11 = true;
                        }
                        break _ivc;
                    }
                }
            }
            if (var11) {
                if (var9 < 10) {
                    (
                        method_5083 as ((
                            arg0_2: typeof arg0,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: number,
                            arg4: string
                        ) => ReturnType<typeof method_5083>) &
                            typeof method_5083
                    )(arg0, arg0.method_2624(), arg0.getStaticID(), var9 + 1, '');
                } else if (var9 === 10) {
                    method_5077();
                    method_5104(arg0, arg0.method_2658());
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

// 854 obf: bootstrap.bwg.n
method_5081 = (arg0, arg1: number, arg2: number, arg3: boolean, arg4: boolean, arg5: boolean, arg6): void => {
    let var1: number | string;

    const var2 = arg0.method_2680();
    if (arg5 && field_6389 !== 0 && var2.getOnScrollWheel() !== null) {
        const var3: HookRequest = HookRequest(var2.getOnScrollWheel(), arg0.method_2016(), arg0, undefined, 0, field_6389, true);
        field_6417.method_1069(var3);
    }
    if (ComponentDrag.method_2520() !== null) {
        arg3 = false;
        arg4 = false;
    } else if (field_6383.field_2344.isOpen()) {
        arg3 = false;
        arg4 = false;
        arg5 = false;
    }

    if (var2.method_2566()) {
        if (!var2.method_2591() && arg3) {
            var2.method_2592(true);
            if (var2.getOnClick() !== null) {
                const var4: HookRequest = HookRequest(
                    var2.getOnClick(),
                    arg0.method_2016(),
                    arg0,
                    undefined,
                    arg6.position.x - arg1,
                    arg6.position.y - arg2,
                    true
                );
                field_6417.method_1069(var4);
            }
        }
        if (var2.method_2591() && arg4) {
            if (var2.getOnClickRepeat() !== null) {
                const var5: HookRequest = HookRequest(
                    var2.getOnClickRepeat(),
                    arg0.method_2016(),
                    arg0,
                    undefined,
                    Mouse.method_1107().x - arg1,
                    Mouse.method_1107().y - arg2,
                    true
                );
                field_6417.method_1069(var5);
            }
        }
        if (var2.method_2591() && !arg4) {
            var2.method_2592(false);
            if (var2.getOnRelease() !== null) {
                const var6: HookRequest = HookRequest(
                    var2.getOnRelease(),
                    arg0.method_2016(),
                    arg0,
                    undefined,
                    Mouse.method_1107().x - arg1,
                    Mouse.method_1107().y - arg2,
                    true
                );
                field_6419.method_1069(var6);
            }
        }
        if (arg4) {
            if (var2.getOnHold() !== null) {
                const var7: HookRequest = HookRequest(
                    var2.getOnHold(),
                    arg0.method_2016(),
                    arg0,
                    undefined,
                    Mouse.method_1107().x - arg1,
                    Mouse.method_1107().y - arg2,
                    true
                );
                field_6417.method_1069(var7);
            }
        }
        if (!var2.method_2589() && arg5) {
            var2.method_2590(true);
            if (var2.getOnMouseOver() !== null) {
                const var8: HookRequest = HookRequest(
                    var2.getOnMouseOver(),
                    arg0.method_2016(),
                    arg0,
                    undefined,
                    Mouse.method_1107().x - arg1,
                    Mouse.method_1107().y - arg2,
                    true
                );
                field_6417.method_1069(var8);
            }
        }
        if (var2.method_2589() && arg5) {
            if (var2.getOnMouseRepeat() !== null) {
                const var9: HookRequest = HookRequest(
                    var2.getOnMouseRepeat(),
                    arg0.method_2016(),
                    arg0,
                    undefined,
                    Mouse.method_1107().x - arg1,
                    Mouse.method_1107().y - arg2,
                    true
                );
                field_6417.method_1069(var9);
            }
        }
        if (var2.method_2589() && !arg5) {
            var2.method_2590(false);
            if (var2.getOnMouseLeave() !== null) {
                const var10: HookRequest = HookRequest(
                    var2.getOnMouseLeave(),
                    arg0.method_2016(),
                    arg0,
                    undefined,
                    Mouse.method_1107().x - arg1,
                    Mouse.method_1107().y - arg2,
                    true
                );
                field_6419.method_1069(var10);
            }
        }
    }
    if (var2.getOnTimer() !== null) {
        const var11: HookRequest = HookRequest(var2.getOnTimer(), arg0.method_2016(), arg0);
        field_6418.method_1069(var11);
    }
    const var12 = var2.method_2593();
    if (var2.method_2567()) {
        const var13 = field_6385.method_2601();
        if (var2.getOnVarcTransmit() !== null && var13 > var2.method_2601()) {
            const var14 = var2.getOnVarcTransmitList();
            if (var14 === null || var13 - var2.method_2601() > field_6385.method_3338()) {
                const var15: HookRequest = HookRequest(var2.getOnVarcTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var15);
            } else {
                _ivc: for (let var16 = var2.method_2601(); var16 < var13; var16++) {
                    const var17: unknown = field_6385.method_3342(var16);
                    for (let var18 = 0; var18 < var14.length; var18++) {
                        if (var14[var18] === var17) {
                            const var19: HookRequest = HookRequest(var2.getOnVarcTransmit(), arg0.method_2016(), arg0);
                            field_6417.method_1069(var19);
                            break _ivc;
                        }
                    }
                }
            }
            var2.method_2602(var13);
        }
        const var20 = field_6385.method_2603();
        if (var2.getOnVarcStrTransmit() !== null && var20 > var2.method_2603()) {
            const var21 = var2.getVarcStrTransmitList();
            if (var21 === null || var20 - var2.method_2603() > field_6385.method_3338()) {
                const var22: HookRequest = HookRequest(var2.getOnVarcStrTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var22);
            } else {
                _ivc: for (let var23 = var2.method_2603(); var23 < var20; var23++) {
                    const var24: unknown = field_6385.method_3344(var23);
                    for (let var25 = 0; var25 < var21.length; var25++) {
                        if (var21[var25] === var24) {
                            const var26: HookRequest = HookRequest(var2.getOnVarcStrTransmit(), arg0.method_2016(), arg0);
                            field_6417.method_1069(var26);
                            break _ivc;
                        }
                    }
                }
            }
            var2.method_2604(var20);
        }
        const var27 = field_6385.method_2605();
        if (var2.getOnVarClanTransmit() !== null && var27 > var2.method_2605()) {
            const var28 = var2.getOnVarClanTransmitList();
            if (var28 === null || var27 - var2.method_2605() > field_6385.method_3338()) {
                const var29: HookRequest = HookRequest(var2.getOnVarClanTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var29);
            } else {
                _ivc: for (let var30 = var2.method_2605(); var30 < var27; var30++) {
                    const var31: unknown = field_6385.method_3345(var30);
                    for (let var32 = 0; var32 < var28.length; var32++) {
                        if (var28[var32] === var31) {
                            const var33: HookRequest = HookRequest(var2.getOnVarClanTransmit(), arg0.method_2016(), arg0);
                            field_6417.method_1069(var33);
                            break _ivc;
                        }
                    }
                }
            }
            var2.method_2606(var27);
        }
        const var34 = field_6385.method_2595();
        if (var2.getOnVarTransmit() !== null && var34 > var2.method_2595()) {
            const var35 = var2.getOnVarTransmitList();
            if (var35 === null || var34 - var2.method_2595() > field_6385.method_3338()) {
                const var36: HookRequest = HookRequest(var2.getOnVarTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var36);
            } else {
                _ivc: for (let var37 = var2.method_2595(); var37 < var34; var37++) {
                    const var38: unknown = field_6385.method_3339(var37);
                    for (let var39 = 0; var39 < var35.length; var39++) {
                        if (var35[var39] === var38) {
                            const var40: HookRequest = HookRequest(var2.getOnVarTransmit(), arg0.method_2016(), arg0);
                            field_6417.method_1069(var40);
                            break _ivc;
                        }
                    }
                }
            }
            var2.method_2596(var34);
        }
        if (var2.getOnInvTransmit() !== null) {
            const var41 = field_6385.method_2597();
            const var42 = var2.method_2597();
            if (var41 > var42) {
                if (var2.getOnInvTransmitList() === null || var41 - var42 > field_6385.method_3338()) {
                    const var43: HookRequest = HookRequest(var2.getOnInvTransmit(), arg0.method_2016(), arg0);
                    field_6417.method_1069(var43);
                } else {
                    const var44 = var2.getOnInvTransmitList();
                    _ivc: for (let var45 = var42; var45 < var41; var45++) {
                        const var46 = field_6385.method_3346(var45);
                        for (let var47 = 0; var47 < (var44 as { length: number }).length; var47++) {
                            if ((var44 as unknown[])[var47] === var46) {
                                const var48: HookRequest = HookRequest(var2.getOnInvTransmit(), arg0.method_2016(), arg0);
                                field_6417.method_1069(var48);
                                break _ivc;
                            }
                        }
                    }
                }
                var2.method_2598(var41);
            }
        }
        if (var2.getOnStatTransmit() !== null) {
            const var49 = field_6385.method_2599();
            const var50 = var2.method_2599();
            if (var49 > var50) {
                if (var2.getOnStatTransmitList() === null || var49 - var50 > field_6385.method_3338()) {
                    const var51: HookRequest = HookRequest(var2.getOnStatTransmit(), arg0.method_2016(), arg0);
                    field_6417.method_1069(var51);
                } else {
                    const var52 = var2.getOnStatTransmitList();
                    _ivc: for (let var53 = var50; var53 < var49; var53++) {
                        const var54 = field_6385.method_3348(var53);
                        for (let var55 = 0; var55 < (var52 as { length: number }).length; var55++) {
                            if ((var52 as unknown[])[var55] === var54) {
                                const var56: HookRequest = HookRequest(var2.getOnStatTransmit(), arg0.method_2016(), arg0);
                                field_6417.method_1069(var56);
                                break _ivc;
                            }
                        }
                    }
                }
                var2.method_2600(var49);
            }
        }
        if (var2.getOnChatTransmit() !== null) {
            if (field_6385.method_3350() >= var12) {
                const var57: HookRequest = HookRequest(var2.getOnChatTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var57);
            }
        }
        if (var2.getOnFriendTransmit() !== null) {
            if (field_6385.method_3351() >= var12) {
                const var58: HookRequest = HookRequest(var2.getOnFriendTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var58);
            }
        }
        if (var2.getOnClanTransmit() !== null) {
            if (field_6385.method_3355() >= var12) {
                const var59: HookRequest = HookRequest(var2.getOnClanTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var59);
            }
        }
        if (var2.getOnClanSettingsTransmit() !== null) {
            if (field_6385.method_3357() >= var12) {
                const var60: HookRequest = HookRequest(var2.getOnClanSettingsTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var60);
            }
        }
        if (var2.getOnClanChannelTransmit() !== null) {
            if (field_6385.method_3359() >= var12) {
                const var61: HookRequest = HookRequest(var2.getOnClanChannelTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var61);
            }
        }
        if (var2.getOnStockTransmit() !== null) {
            if (field_6385.method_3361() >= var12) {
                const var62: HookRequest = HookRequest(var2.getOnStockTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var62);
            }
        }
        if (var2.getOnMiscTransmit() !== null) {
            if (field_6385.method_3353() >= var12) {
                const var63: HookRequest = HookRequest(var2.getOnMiscTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var63);
            }
        }
        if (var2.getOnPlayerGroupTransmit() !== null) {
            if (field_6385.method_3362() >= var12) {
                const var64: HookRequest = HookRequest(var2.getOnPlayerGroupTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var64);
            }
        }
        if (var2.getOnPlayerGroupVarpTransmit() !== null) {
            if (field_6385.method_3363() >= var12) {
                const var65: HookRequest = HookRequest(var2.getOnPlayerGroupVarpTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var65);
            }
        }
        if (var2.getOnCameraUpdateTransmit() !== null) {
            if (field_6385.method_3365() >= var12) {
                const var66: HookRequest = HookRequest(var2.getOnCameraUpdateTransmit(), arg0.method_2016(), arg0);
                field_6417.method_1069(var66);
            }
        }
    }
    if (var2.getOnCamFinished() !== null) {
        if (field_6385.method_3367() >= var12) {
            const var67: HookRequest = HookRequest(var2.getOnCamFinished(), arg0.method_2016(), arg0);
            field_6417.method_1069(var67);
        }
    }
    var2.method_2594(field_6385.method_3337());
    if (var2.getOnKey() !== null) {
        for (let var68 = 0; var68 < field_6393; var68++) {
            const var69: HookRequest = HookRequest(
                var2.getOnKey(),
                arg0.method_2016(),
                arg0,
                undefined,
                undefined,
                undefined,
                undefined,
                field_6392[var68].keyCode,
                field_6392[var68].keyChar
            );
            field_6417.method_1069(var69);
        }
    }
    if (var2.getOnGamepadButton() !== null && field_6394 > 0) {
        for (var1 = 0; var1 < field_6394; var1++) {
            const var70 = field_6396[var1];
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
                arg0.method_2016(),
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
                var70.field_1327
            );
            field_6417.method_1069(var71);
        }
    }
    if (var2.getOnGamepadButtonHeld() !== null) {
        const var72 = GamepadInput.method_1181();
        if (GamepadInput.method_1180() !== 0) {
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
                        arg0.method_2016(),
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
                    field_6417.method_1069(var73);
                }
            }
        }
    }
    if (!field_6383.field_2582.method_2983()) {
        if (var2.getOnGamepadTrigger() !== null) {
            const var74 = GamepadInput.method_1179();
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
                        arg0.method_2016(),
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
                    field_6417.method_1069(var76);
                }
            }
        }
        if (var2.getOnGamepadAxis() !== null) {
            const var77 = GamepadInput.method_1178();
            for (const var78 in var77 as typeof var77 & Record<string, unknown>) {
                if (Math.abs((var77 as typeof var77 & Record<string, number>)[var78]) > GamepadInput.field_1290) {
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
                        arg0.method_2016(),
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
                    field_6417.method_1069(var79);
                }
            }
        }
    }
};

// 854 obf: bootstrap.bwg.H
const method_5107 = (
    arg0: { getInterfaceID: () => unknown } | undefined,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown
): void => {
    const var1 = (
        field_6387.method_2733 as ((arg0: unknown) => { method_302: (arg0: unknown) => void } | null) & typeof field_6387.method_2733
    )(arg0!.getInterfaceID());
    (
        method_5082 as ((
            arg0: unknown,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5_2: typeof arg5,
            arg6_2: typeof arg6
        ) => void) &
            typeof method_5082
    )((var1 as typeof var1 & { getTopLevelComponents: () => unknown }).getTopLevelComponents(), arg1, arg2, arg3, arg4, arg5, arg6);
};
// 854 obf: bootstrap.bwg._ovm
InterfaceManager.method_3552 = method_5107;

// 854 obf: bootstrap.bwg.F
const method_5108 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => {
    const var1 = field_6407[arg0];
    if (var1 === undefined || !(var1 as { method_1528: () => unknown }).method_1528()) {
        return;
    }
    method_5107(var1, arg1, arg2, arg3, arg4, arg5, arg6);
};
// 854 obf: bootstrap.bwg._ovn
InterfaceManager.method_2718 = method_5108;

// 854 obf: bootstrap.bwg.C
method_5082 = (
    arg0: {
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_2675: () => number;
        method_1267: (
            arg0: {
                method_1704: () => { field_1427: unknown };
                method_3526: () => unknown;
                field_1662: { method_1522: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_261: {
                    field_1369: { method_755: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_324: () => unknown;
                    method_430: () => unknown;
                    method_1296: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1366: number;
                    field_1367: number;
                    method_431: () => unknown;
                    method_1291: () => unknown;
                    method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1293: () => unknown;
                };
                field_3351: typeof TransmissionManager;
                field_2329: typeof GameStateManager;
                clientParameters: { field_2597: { value: unknown } };
                field_2901: typeof RS2ClientConsole;
                field_3394: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3822: typeof EntityOverlay;
                field_2341: typeof NPCList;
                field_3123: {
                    method_3527: () => number;
                    method_3528: (arg0: unknown) => unknown;
                    method_3458: (arg0: unknown) => unknown;
                };
                field_2344: {
                    mainDraw: () => unknown;
                    method_3529: () => number;
                    method_3530: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_64: () => unknown;
                    method_3531: (arg0: unknown) => unknown;
                    method_3515: (arg0: unknown) => unknown;
                };
                field_3823: { method_2730: (arg0: unknown) => unknown };
                field_2582: typeof MainLogicManager;
                field_3052: { getConnection: () => unknown };
                field_2342: typeof PlayerList;
            },
            arg1: number,
            arg2: number
        ) => unknown;
        drawComponent: (
            arg0: {
                method_3511: () => unknown;
                method_3192: () => InterfaceList;
                method_2732: () => typeof ComponentPool;
                method_2908: () => number;
                method_3532: () => unknown[];
                method_1170: () => number;
                method_2906: () => unknown[];
                method_2907: () => number;
                method_2905: () => void;
                method_1180: () => number;
                method_3533: () => unknown[];
                method_3522: (arg0: boolean) => void;
                method_3520: () => boolean;
                method_3518: (arg0: boolean) => void;
                method_3521: () => boolean;
                method_3155: () => number;
                method_3191: () => boolean;
                method_3156: () => unknown;
                method_2775: (arg0: number) => undefined;
                method_2735: () => unknown;
                method_2736: (arg0: { getStaticID: unknown; method_2624: unknown }) => void;
                method_3516: (arg0: { pack: unknown }) => void;
                method_3519: () => unknown;
                method_3517: (arg0: boolean) => void;
                method_2309: () => void;
                method_3336: () => boolean;
                method_3439: () => boolean;
                method_3534: (arg0: boolean) => void;
                method_2430: () => unknown;
                method_3512: (arg0: unknown) => void;
                method_2752: () => { x: unknown; y: unknown; w: unknown; field_686: unknown };
                method_3510: () => boolean;
                method_3151: (arg0: boolean) => void;
                method_2778: (arg0: unknown) => void;
                method_2779: () => boolean;
                method_3262: () => number;
                method_3535: () => number;
                method_3536: () => string | null;
                method_3537: (arg0: string | null) => void;
                method_3538: () => null;
                method_3539: (arg0: unknown) => void;
                method_3540: () => number;
                method_3261: () => unknown;
                method_3260: () => unknown;
                method_3259: () => number;
                method_2350: (arg0: number) => void;
                method_2351: (arg0: number) => void;
                method_2348: (arg0: number) => void;
                method_3541: () => number;
                method_3542: () => number;
                method_2349: (arg0: number) => void;
                method_2777: () => number;
                method_3543: (arg0: { method_3326: unknown; method_3328: unknown }) => void;
                method_3544: () => undefined;
                method_3545: () => undefined;
                method_3546: (arg0: boolean) => void;
                method_3547: () => boolean;
                method_1: (arg0: {
                    method_1704: unknown;
                    method_3526: unknown;
                    field_1662: unknown;
                    js5ResourceProvider: unknown;
                    field_261: unknown;
                    field_3351: unknown;
                    field_2329: unknown;
                    clientParameters: unknown;
                    field_2901: unknown;
                    field_3394: unknown;
                    getMainState: unknown;
                    field_3822: unknown;
                    field_2341: unknown;
                    field_3123: unknown;
                    field_2344: unknown;
                    field_3823: unknown;
                    field_2582: unknown;
                    field_3052: unknown;
                    field_2342: unknown;
                }) => void;
                changeMainState: (arg0: number, arg1: number) => void;
                method_291: () => undefined;
                mainDraw: (arg0: unknown) => void;
                method_3190: (arg0: number) => void;
                method_3548: () => void;
                method_2734: (arg0: unknown) => void;
                method_3549: () => void;
                method_3189: (arg0: number) => undefined;
                method_2774: (arg0: { method_2625: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                method_2776: (arg0: { getInterfaceID: unknown; method_2625: unknown } | undefined, arg1: boolean, arg2: boolean) => void;
                method_3193: (arg0: { method_2625: unknown; method_2769: unknown }, arg1: number) => void;
                method_2773: () => undefined;
                method_2738: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; method_3176: unknown }
                ) => undefined;
                method_3194: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_2655: (arg0: { method_2624: unknown; getStaticID: unknown; method_2655: unknown } | undefined) => class_72;
                method_3550: (
                    arg0: { method_2680: unknown; method_2665: unknown; method_2624: unknown; getStaticID: unknown; method_2655: unknown },
                    arg1: unknown
                ) => number;
                method_3551: (arg0: {
                    method_2677: unknown;
                    method_2624: unknown;
                    getStaticID: unknown;
                    method_2655: unknown;
                }) => string | null;
                method_3153: (
                    arg0: {
                        getCurrentWidth: unknown;
                        method_2702: unknown;
                        getCurrentHeight: unknown;
                        method_2704: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        method_2711: unknown;
                        method_2624: unknown;
                    },
                    arg1: boolean
                ) => void;
                method_3152: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        method_2632: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        method_2634: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_2640: unknown;
                        method_2642: unknown;
                        getAspectRatioheight: unknown;
                        method_2680: unknown;
                        method_2016: unknown;
                        method_2628: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        method_2630: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; method_3176: unknown }
                ) => void;
                method_3195: (arg0: number) => void;
                method_3157: (
                    arg0: {
                        method_2680: unknown;
                        method_2016: unknown;
                        method_2624: unknown;
                        getStaticID: unknown;
                        method_2693: unknown;
                        method_2647: unknown;
                        method_2649: unknown;
                        method_2655: unknown;
                        method_2677: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_2780: () => undefined;
                method_1551: (arg0: { method_2626: unknown; method_1551: unknown }) => boolean;
                method_3513: (
                    arg0: { method_3176: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_3552: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                method_2718: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2717: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_3553: () => unknown;
                method_3554: () => number;
                method_3555: () => number;
                method_3507: (arg0: number, arg1: number, arg2: unknown) => void;
                method_3508: () => { texture: unknown; width: unknown; height: unknown; field_572: unknown; field_573: unknown };
                method_3175: (
                    arg0: {
                        method_2680: unknown;
                        method_2016: unknown;
                        method_2682: unknown;
                        method_2683: unknown;
                        method_2693: unknown;
                        method_2624: unknown;
                        getStaticID: unknown;
                        method_2655: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_3154: (
                    arg0: { method_2669: unknown; method_2624: unknown; getStaticID: unknown; method_2655: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                method_2737: () => undefined;
                method_3556: () => void;
            },
            arg1: {
                method_1704: () => { field_1427: unknown };
                method_3526: () => unknown;
                field_1662: { method_1522: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_261: {
                    field_1369: { method_755: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    method_324: () => unknown;
                    method_430: () => unknown;
                    method_1296: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    field_1366: number;
                    field_1367: number;
                    method_431: () => unknown;
                    method_1291: () => unknown;
                    method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    method_1293: () => unknown;
                };
                field_3351: typeof TransmissionManager;
                field_2329: typeof GameStateManager;
                clientParameters: { field_2597: { value: unknown } };
                field_2901: typeof RS2ClientConsole;
                field_3394: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_3822: typeof EntityOverlay;
                field_2341: typeof NPCList;
                field_3123: {
                    method_3527: () => number;
                    method_3528: (arg0: unknown) => unknown;
                    method_3458: (arg0: unknown) => unknown;
                };
                field_2344: {
                    mainDraw: () => unknown;
                    method_3529: () => number;
                    method_3530: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    method_64: () => unknown;
                    method_3531: (arg0: unknown) => unknown;
                    method_3515: (arg0: unknown) => unknown;
                };
                field_3823: { method_2730: (arg0: unknown) => unknown };
                field_2582: typeof MainLogicManager;
                field_3052: { getConnection: () => unknown };
                field_2342: typeof PlayerList;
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
    field_6383.field_261.method_430();
    field_6383.field_261.method_1296(arg3, arg4, arg5, arg6);
    if (field_6383.field_261.field_1366 <= 0 || field_6383.field_261.field_1367 <= 0) {
        field_6383.field_261.method_431();
        return;
    }
    const var1 = ComponentDrag.method_2520();
    for (let var2 = 0; var2 < arg0.length; var2++) {
        const var3 = arg0[var2];
        if (var3 === undefined || var3 === null) {
            continue;
        }
        if ((method_5106 as ((arg0: typeof var3) => boolean) & typeof method_5106)(var3) && !(isWideLoginFooter as ((arg0: typeof var3, arg1: unknown) => boolean) & typeof isWideLoginFooter)(var3, (field_6383.field_2329.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { method_2937: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => number }).getLoginInterface())) {
            continue;
        }
        let var4 = arg1 + var3.getCurrentX();
        let var5 = arg2 + var3.getCurrentY();
        if (var1 === var3) {
            const var6 = var3.method_2675();
            if (var6 === DragRenderBehaviour.field_3234 || var6 === DragRenderBehaviour.field_3236 || (((method_5099 as ((arg0: typeof var1) => ReturnType<typeof method_5099>) & typeof method_5099)(var1) as { method_2619: () => unknown; }).method_2619() && var6 !== DragRenderBehaviour.field_3237)) {
                if (!ComponentDrag.method_2540()) {
                    ComponentDrag.method_2541(true);
                    ComponentDrag.method_2543(arg1, arg2);
                    continue;
                }
            }
            if (ComponentDrag.method_2534() && ComponentDrag.method_2538() && var6 !== DragRenderBehaviour.field_3237) {
                const var7 = method_5089();
                var4 = var7[0];
                var5 = var7[1];
            }
        }
        if ((var3.method_1267 as ((arg0: typeof field_6383, arg1: number, arg2: number) => ReturnType<typeof var3.method_1267>) & typeof var3.method_1267)(field_6383, var4, var5)) {
            (
                var3.drawComponent as ((arg0: typeof InterfaceManager, arg1: typeof field_6383, arg2: number, arg3: number) => void) &
                    typeof var3.drawComponent
            )(InterfaceManager, field_6383, var4, var5);
        }
    }
    field_6383.field_261.method_431();
};
// 854 obf: bootstrap.bwg._ovo
(InterfaceManager.method_2717 as typeof InterfaceManager.method_2717 | typeof method_5082) = method_5082;
// 854 obf: bootstrap.bwg.Q
let field_6440: Framebuffer;

// 854 obf: bootstrap.bwg._ovq
InterfaceManager.method_3553 = () => {
    return field_6440;
};
// 854 obf: bootstrap.bwg.O
let field_6441: number;

// 854 obf: bootstrap.bwg._ovs
InterfaceManager.method_3554 = (): number => {
    return field_6441;
};
// 854 obf: bootstrap.bwg.bl
let field_6442: number;

// 854 obf: bootstrap.bwg._ovu
InterfaceManager.method_3555 = (): number => {
    return field_6442;
};

// 854 obf: bootstrap.bwg.z
const method_5109 = (arg0: number, arg1: number, arg2: unknown): void => {
    field_6383.field_261.field_1369.method_755();
    field_6383.field_261.method_1291();
    field_6441 = arg0;
    field_6442 = arg1;
    if (field_6440 === undefined || field_6440.getWidth() < field_6441 || field_6440.getHeight() < field_6442) {
        if (field_6440 !== undefined) {
            field_6440.method_128();
        }
        field_6440 = field_6383.field_261.method_320(
            Math.max(field_6440 === undefined ? 0 : field_6440.getWidth(), field_6441),
            Math.max(field_6440 === undefined ? 0 : field_6440.getHeight(), field_6442),
            true,
            false,
            false
        );
        field_6440.method_129();
    }
    field_6383.field_261.bindOnscreenFramebuffer(field_6440);
    EffectManager.method_704(arg2 as EffectState);
    field_6383.field_261.method_323(0, 0, field_6441, field_6442);
    field_6383.field_261.method_432(0, 0, field_6441, field_6442);
    field_6383.field_261.gl.clear(field_6383.field_261.gl.DEPTH_BUFFER_BIT | field_6383.field_261.gl.COLOR_BUFFER_BIT);
};
// 854 obf: bootstrap.bwg._ovv
InterfaceManager.method_3507 = method_5109;
// 854 obf: bootstrap.bwg.e
const field_6443 = {
    // 854 obf: bootstrap.bwg.texture
    texture: undefined,
    // 854 obf: bootstrap.bwg.width
    width: undefined as number | undefined,
    // 854 obf: bootstrap.bwg.height
    height: undefined as number | undefined,
    // 854 obf: bootstrap.bwg._gir
    field_572: undefined as number | undefined,
    // 854 obf: bootstrap.bwg._gis
    field_573: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_572: number; field_573: number };

// 854 obf: bootstrap.bwg._ovw
InterfaceManager.method_3508 = () => {
    field_6383.field_261.bindOnscreenFramebuffer(null);
    field_6383.field_261.method_1293();
    (
        EffectManager.method_704 as ((arg0: null) => void) & typeof EffectManager.method_704 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_704)
    )(EffectManager.method_702());
    field_6443.texture = field_6440.method_322();
    field_6443.width = field_6441;
    field_6443.height = field_6442;
    field_6443.field_572 = field_6441 / field_6440.getWidth();
    field_6443.field_573 = field_6442 / field_6440.getHeight();
    return field_6443;
};

// 854 obf: bootstrap.bwg._ovx
Object.defineProperty(InterfaceManager, 'method_3175', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 854 obf: bootstrap._hnu
            method_2680: () => { getOnOp: () => unknown };

            // 854 obf: bootstrap._gfq
            method_2016: () => number;

            // 854 obf: bootstrap._hnw
            method_2682: () => unknown;

            // 854 obf: bootstrap._hnx
            method_2683: () => unknown;

            // 854 obf: bootstrap._hol
            method_2693: () => number;

            // 854 obf: bootstrap._hjo
            method_2624: () => number;

            // 854 obf: bootstrap._hjp
            getStaticID: () => number;

            // 854 obf: bootstrap._hmf
            method_2655: () => class_72 | undefined;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: string
    ) => {
        if (arg0 === null) {
            return;
        }
        const var1 = arg0.method_2680();
        if (var1 !== undefined && var1.getOnOp() !== null) {
            const var2 = HookRequest(
                var1.getOnOp(),
                arg0.method_2016(),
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
            field_6383.field_3123.method_3458(var2);
        }
        if (!(method_5099(arg0) as { method_2613: (arg0: number) => unknown }).method_2613(arg3 - 1)) {
            return;
        }
        const var3 = field_6383.field_3052.getConnection();
        if (var3 === undefined) {
            return;
        }
        if (arg0.method_2682() !== undefined) {
            (
                method_5085 as ((
                    arg0: typeof var3,
                    arg1_2: number,
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown,
                    arg5: unknown
                ) => void) &
                    typeof method_5085
            )(var3, arg3, arg1, arg2, arg0.method_2682(), arg0.method_2683());
        } else if (arg3 === 1) {
            (
                method_5084 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2390: number; field_2391: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5084
            )(var3, ClientProt.field_2948, arg1, arg2, arg0.method_2693());
        } else if (arg3 === 2) {
            (
                method_5084 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2390: number; field_2391: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5084
            )(var3, ClientProt.field_2949, arg1, arg2, arg0.method_2693());
        } else if (arg3 === 3) {
            (
                method_5084 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2390: number; field_2391: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5084
            )(var3, ClientProt.field_2950, arg1, arg2, arg0.method_2693());
        } else if (arg3 === 4) {
            (
                method_5084 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2390: number; field_2391: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5084
            )(var3, ClientProt.field_2951, arg1, arg2, arg0.method_2693());
        } else if (arg3 === 5) {
            (
                method_5084 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2390: number; field_2391: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5084
            )(var3, ClientProt.field_2952, arg1, arg2, arg0.method_2693());
        } else if (arg3 === 6) {
            (
                method_5084 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2390: number; field_2391: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5084
            )(var3, ClientProt.field_2953, arg1, arg2, arg0.method_2693());
        } else if (arg3 === 7) {
            (
                method_5084 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2390: number; field_2391: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5084
            )(var3, ClientProt.field_2954, arg1, arg2, arg0.method_2693());
        } else if (arg3 === 8) {
            (
                method_5084 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2390: number; field_2391: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5084
            )(var3, ClientProt.field_2955, arg1, arg2, arg0.method_2693());
        } else if (arg3 === 9) {
            (
                method_5084 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2390: number; field_2391: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5084
            )(var3, ClientProt.field_2956, arg1, arg2, arg0.method_2693());
        } else if (arg3 === 10) {
            (
                method_5084 as ((
                    arg0: typeof var3,
                    arg1_2: { field_2390: number; field_2391: number },
                    arg2_2: typeof arg1,
                    arg3: typeof arg2,
                    arg4: unknown
                ) => void) &
                    typeof method_5084
            )(var3, ClientProt.field_2957, arg1, arg2, arg0.method_2693());
        }
    }
});
// 854 obf: bootstrap.bwg.v
method_5083 = InterfaceManager.method_3175;

// 854 obf: bootstrap.bwg.aQ
method_5084 = (arg0, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
    const var1 = arg0.method_2435(arg1);
    var1.packet.method_215(arg2);
    var1.packet.method_197(arg3);
    var1.packet.method_197(arg4);
    arg0.method_2436(var1);
};

// 854 obf: bootstrap.bwg.aN
method_5085 = (arg0, arg1: number, arg2: unknown, arg3: unknown, arg4, arg5: unknown): void => {
    const var1 = arg0.method_2435(ClientProt.field_3034);
    var1.packet.method_149(7 + arg4.length + 1 + 1);
    var1.packet.method_159(arg4);
    var1.packet.method_189(arg5);
    var1.packet.method_198(arg3);
    var1.packet.method_149(arg1);
    var1.packet.method_216(arg2);
    arg0.method_2436(var1);
};

// 854 obf: bootstrap.bwg.aZ
method_5086 = (): void => {
    const var1 = field_6383.field_3052.getConnection();
    const var2 = var1.method_2435(ClientProt.field_2998);
    const var3 = field_6410.pack();
    (var2 as { packet: { method_153: (arg0: unknown) => void } }).packet.method_153(var3);
    var1.method_2436(var2 as { packet: unknown });
};

// 854 obf: bootstrap.bwg._ovy
InterfaceManager.method_3154 = (arg0, arg1: number, arg2: number, arg3: { method_3176: () => unknown } | null) => {
    if (ComponentDrag.method_2520() !== null || field_6383.field_2344.isOpen()) {
        return;
    }
    if (arg0 === null) {
        return;
    }
    const var1 = method_5099(arg0);
    if ((var1 as { method_2616: () => number }).method_2616() === 0 && !(var1 as { method_2619: () => unknown }).method_2619() && arg0.method_2669() === null) {
        return;
    }
    ComponentDrag.method_2522(arg0, arg3);
    let var2 = method_5090();
    if (var2 === null) {
        var2 = arg0.method_2669();
    }
    ComponentDrag.method_2523(var2);
    ComponentDrag.method_2528(arg1, arg2);
    ComponentDrag.method_2532(0);
    ComponentDrag.method_2535(false);
};
// 854 obf: bootstrap.bwg.u
method_5087 = InterfaceManager.method_3154;

// 854 obf: bootstrap.bwg.aB
method_5088 = () => {
    const var1 = ComponentDrag.method_2520();
    ComponentDrag.method_2533();
    if (!ComponentDrag.method_2536() || !ComponentDrag.method_2538()) {
        if (ComponentDrag.method_2531() > 1) {
            ComponentDrag.method_2522(null, null);
            ComponentDrag.method_2523(null);
        }
        return;
    }
    const var2 = method_5089();
    let var3: number;
    let var4: number;
    if (ComponentDrag.method_2544()) {
        var3 = var2[0];
        var4 = var2[1];
    } else {
        const var5 = (ComponentDrag.getBounds() as { method_59: () => unknown }).method_59();
        var3 = var2[0] - (var5 as number[])[0] + (ComponentDrag.getLayer() as { method_2695: () => number }).method_2695();
        var4 = var2[1] - (var5 as number[])[1] + (ComponentDrag.getLayer() as { method_2696: () => number }).method_2696();
    }
    if (!Mouse.method_1106()) {
        if (ComponentDrag.method_2534()) {
            method_5077();
            const var6: HookProperties = (var1 as { method_2680: () => HookProperties }).method_2680();
            let var7 = null;
            if (var6 !== undefined) {
                var7 = var6.getOnDragComplete();
            }
            if (var7 !== null) {
                let var8 = ComponentDrag.method_2524();
                const var9 = method_5090();
                let var10 = var8;
                let var11 = false;
                while (
                    var10 !== undefined &&
                    var10 !== null &&
                    var9 != null &&
                    (var10 as { method_2625: () => number }).method_2625() !== -1 &&
                    var9 !== ComponentDrag.method_2545()
                ) {
                    if ((var10 as { method_2624: () => unknown }).method_2624() === (var9 as typeof var9 & { method_2624: () => unknown }).method_2624()) {
                        var11 = true;
                        break;
                    }
                    var10 = (
                        field_6387.getStaticComponent as ((
                            arg0: unknown,
                            arg1: unknown
                        ) => ReturnType<typeof field_6387.getStaticComponent>) &
                            typeof field_6387.getStaticComponent
                    )((var10 as { method_2625: () => unknown }).method_2625(), (var10 as { getLayerID: () => unknown }).getLayerID());
                }
                if (var10 !== undefined && var9 !== undefined && var9 !== ComponentDrag.method_2545() && !var11) {
                    var8 = undefined;
                }
                const var12: HookRequest = HookRequest(
                    var7,
                    (var1 as { method_2016: () => number }).method_2016(),
                    var1,
                    var8,
                    var3,
                    var4,
                    true
                );
                field_6383.field_3123.method_3458(var12);
            }
            if (ComponentDrag.method_2524() !== null && method_5090() !== null) {
                method_5091();
            }
        } else {
            const var13 = ComponentDrag.method_2527();
            const var14: number[] = ComponentDrag.method_2529();
            field_6383.field_2344.method_3515({
                x: (var13[0] as number) + var14[0],
                y: (var13[1] as number) + var14[1]
            });
        }
        ComponentDrag.method_2522(null, null);
        ComponentDrag.method_2523(null);
    } else {
        if (ComponentDrag.method_2531() > (var1 as { method_2673: () => number }).method_2673()) {
            const var15: number[] = ComponentDrag.method_2529();
            const var16 = var2[0] - var15[0];
            const var17 = var2[1] - var15[1];
            const var18 = (var1 as { method_2671: () => unknown }).method_2671();
            if (var16 > (var18 as number) || var16 < -(var18 as number) || var17 > (var18 as number) || var17 < -(var18 as number)) {
                ComponentDrag.method_2535(true);
            }
        }
        const var19: HookProperties = (var1 as { method_2680: () => HookProperties }).method_2680();
        let var20 = null;
        if (var19 !== undefined) {
            var20 = var19.getOnDrag();
        }
        if (var20 !== null && ComponentDrag.method_2534()) {
            const var21: HookRequest = HookRequest(
                var20,
                (var1 as { method_2016: () => number }).method_2016(),
                var1,
                undefined,
                var3,
                var4,
                true
            );
            field_6383.field_3123.method_3458(var21);
        }
    }
};

// 854 obf: bootstrap.bwg.aF
method_5089 = () => {
    const var1 = ComponentDrag.method_2520();
    const var2 = Mouse.method_1107();
    const var3 = ComponentDrag.method_2527();
    const var4 = [var2.x - (var3[0] as number), var2.y - (var3[1] as number)];
    const var5 = ComponentDrag.getBounds();
    const var6 = (var5 as { method_59: () => unknown }).method_59();
    const var7 = (var5 as { method_60: () => unknown }).method_60();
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

// 854 obf: bootstrap.bwg.bf
method_5090 = () => {
    let var1 = ComponentDrag.method_2520();
    const var2 = (method_5099 as ((arg0: typeof var1) => ReturnType<typeof method_5099>) & typeof method_5099)(var1);
    if ((var2 as { method_2619: () => unknown }).method_2619()) {
        return ComponentDrag.method_2545();
    }
    const var3 = (var2 as { method_2616: () => unknown }).method_2616();
    if (var3 === 0) {
        return null;
    }
    for (let var4 = 0; var4 < (var3 as number); var4++) {
        var1 = (
            method_5097 as ((arg0: typeof var1, arg1: null) => ReturnType<typeof method_5097>) & typeof method_5097 as ((
                arg0: typeof var1,
                arg1: unknown
            ) => unknown) &
                (((arg0: typeof var1, arg1: null) => ReturnType<typeof method_5097>) & typeof method_5097)
        )(var1, ComponentDrag.method_2521());
        if (var1 === null || var1 === undefined) {
            return ComponentDrag.method_2545();
        }
    }
    return var1;
};

// 854 obf: bootstrap.bwg._ovz
Object.defineProperty(InterfaceManager, 'method_2737', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        if (field_6409 === null) {
            return;
        }
        const var1 = field_6383.field_3052.getConnection();
        const var2 = var1.method_2435(ClientProt.field_2990);
        (var2 as { packet: { method_198: (arg0: unknown) => void } }).packet.method_198(field_6409.getStaticID());
        (var2 as { packet: { method_215: (arg0: unknown) => void } }).packet.method_215(field_6409.method_2624());
        var1.method_2436(var2 as { packet: unknown });
    }
});

// 854 obf: bootstrap.bwg._owb
InterfaceManager.method_3556 = (): void => {
    const var1 = ComponentDrag.method_2520();
    const var2 = ComponentDrag.method_2524();
    if (var1 === null || var2 === null) {
        throw new Error('1674 ');
    }
    const var3 = field_6383.field_3052.getConnection();
    const var4 = var3.method_2435(ClientProt.field_2947);
    (var4 as { packet: { method_214: (arg0: unknown) => void } }).packet.method_214((var1 as { method_2624: () => unknown }).method_2624());
    (var4 as { packet: { method_215: (arg0: unknown) => void } }).packet.method_215((var2 as { method_2624: () => unknown }).method_2624());
    (var4 as { packet: { method_198: (arg0: unknown) => void } }).packet.method_198((var1 as { method_2693: () => unknown }).method_2693());
    (var4 as { packet: { method_197: (arg0: unknown) => void } }).packet.method_197((var2 as { method_2693: () => unknown }).method_2693());
    (var4 as { packet: { method_197: (arg0: unknown) => void } }).packet.method_197((var2 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { method_198: (arg0: unknown) => void } }).packet.method_198((var1 as { getStaticID: () => unknown }).getStaticID());
    var3.method_2436(var4 as { packet: unknown });
};
// 854 obf: bootstrap.bwg.r
method_5091 = InterfaceManager.method_3556;
