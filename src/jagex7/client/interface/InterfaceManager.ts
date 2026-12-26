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
import type { CoordGrid } from '../../game/shared/movement/CoordGrid';
import type { Packet } from '../../bytepacking/Packet';
import type { MiniMap } from '../../game/runetek5/scene/minimap/MiniMap';
import type { Framebuffer } from '../../hal/render/rendertargets/Framebuffer';
import type { HookProperties } from '../../game/runetek5/config/iftype/componentproperties/HookProperties';
import type { SubInterface } from './SubInterface';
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
import { ServerActiveProperties } from '../../game/runetek5/config/iftype/componentproperties/ServerActiveProperties';
import { MessageBox } from '../../game/runetek5/load/MessageBox';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { GamepadInput } from '../../game/shared/framework/input/GamepadInput';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { EffectManager } from '../../graphics/runetek7/effects/EffectManager';
import { RAWDecoder } from '../../image/RAWDecoder';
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
import { ClientDebugOverlay_Layer } from './components/ClientDebugOverlay_Layer';
import { ClientLayer } from './components/ClientLayer';
import { ClientLine } from './components/ClientLine';
import { ClientModel } from './components/ClientModel';
import { ClientRectangle } from './components/ClientRectangle';
import { ClientSprite } from './components/ClientSprite';
import { ClientText } from './components/ClientText';

// 858 obf: bootstrap.bwq.aq
let method_3785: (arg0: number) => void;
// 858 obf: bootstrap.bwq.a1
let method_3786: () => void;
// 858 obf: bootstrap.bwq.a4
let method_3787: (arg0: number, arg1: unknown) => unknown;
// 858 obf: bootstrap.bwq.X
let method_3788: (arg0: unknown, arg1: unknown) => unknown;
// 858 obf: bootstrap.bwq.al
let method_3789: () => void;
// 858 obf: bootstrap.bwq.aU
let method_3790: () => void;
// 858 obf: bootstrap.bwq.aR
let method_3791: (arg0: boolean) => void;
// 858 obf: bootstrap.bwq.aS
let method_3792: () => void;
// 858 obf: bootstrap.bwq.aj
let method_3793: (arg0: number) => undefined;
// 858 obf: bootstrap.bwq.ag
let method_3794: (
    arg0:
        | {
              // 858 obf: bootstrap._hja
              getInterfaceID: () => number;

              // 858 obf: bootstrap._hjg
              getCombinedID: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
) => void;
// 858 obf: bootstrap.bwq.aV
let method_3795: (arg0: number) => void;
// 858 obf: bootstrap.bwq.aw
let method_3796: (arg0: boolean) => void;
// 858 obf: bootstrap.bwq.C
let method_3797: (
    arg0: {
        // 858 obf: bootstrap._lin
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 858 obf: bootstrap.bwq.bt
let method_3798: (
    arg0: {
        method_33: () => number;
        getCurrentWidth: () => number;
        getScrollWidth: () => number;
        getCurrentHeight: () => number;
        getScrollHeight: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        getDynamicChildrenWithOptionalRenderOrder: () => unknown;
        getParentLayer$0: () => number;
    }[],
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 858 obf: bootstrap.bwq.S
let method_3799: (
    arg0: {
        getCurrentWidth: () => unknown;
        getCurrentHeight: () => unknown;
        getModeWidth: () => number;
        setCurrentWidth: (arg0: unknown) => void;
        getDataWidth: () => unknown;
        getModeHeight: () => number;
        setCurrentHeight: (arg0: unknown) => void;
        getDataHeight: () => unknown;
        method_1501: () => number;
        method_1503: () => number;
        getAspectRatioheight: () => number;
        getHooks: () => { getOnResize: () => unknown };
        method_1499: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: boolean
) => void;
// 858 obf: bootstrap.bwq.b
let method_3800: (
    arg0: {
        getModeX: () => number;
        setCurrentX: (arg0: number) => void;
        getDataX: () => number;
        getCurrentWidth: () => number;
        getModeY: () => number;
        setCurrentY: (arg0: number) => void;
        getDataY: () => number;
        getCurrentHeight: () => number;
    },
    arg1: number,
    arg2: number
) => void;
// 858 obf: bootstrap.bwq.h
let method_3801: () => void;
// 858 obf: bootstrap.bwq.bq
let method_3802: (arg0: number, arg1: number) => boolean;
// 858 obf: bootstrap.bwq.au
let method_3803: (
    arg0: {
        method_33: () => number;
        getDynamicChildrenWithOptionalRenderOrder: () => unknown;
        getParentLayer$0: () => number;
        getHooks: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
        method_1499: () => unknown;
        getStaticID: () => number;
        getParentLayerID: () => unknown;
    }[],
    arg1: number
) => void;
// 858 obf: bootstrap.bwq.O
let method_3804: () => undefined;
// 858 obf: bootstrap.bwq.u
let method_3805: () => void;
// 858 obf: bootstrap.bwq.N
let method_3806: (
    arg0: {
        // 858 obf: bootstrap._lis
        getDisableClientPredictionsRollback: () => unknown;
    } | null,
    arg1: {
        method_33: () => number;
        getClientCode: () => unknown;
        method_1539: () => unknown;
        method_1463: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        getCurrentWidth: () => number;
        getCurrentHeight: () => number;
        opKeyEnabled: () => unknown;
        method_1570: () => boolean;
        getAlpha: () => number;
        method_1579: () => number;
        method_1550: () => number;
        method_1559: () => unknown;
        method_1557: () => number;
        method_1512: () => unknown;
        method_1506: () => number;
        updateContent: (
            arg0: {
                getInterfaceDrawCycle: () => unknown;
                method_1925: () => InterfaceList;
                method_1681: () => typeof ComponentPool;
                method_2444: () => number;
                method_2445: () => unknown[];
                method_666: () => number;
                method_2446: () => unknown[];
                method_2447: () => number;
                method_2448: () => void;
                method_849: () => number;
                method_2449: () => unknown[];
                method_2435: (arg0: boolean) => void;
                method_2433: () => boolean;
                method_2431: (arg0: boolean) => void;
                method_2434: () => boolean;
                method_1792: () => number;
                method_2450: () => boolean;
                method_1793: () => unknown;
                method_2210: (arg0: number) => undefined;
                method_1683: () => unknown;
                method_1684: (arg0: { getStaticID: unknown; getParentLayer$0: unknown }) => void;
                method_2429: (arg0: { pack: unknown }) => void;
                method_2432: () => unknown;
                method_2430: (arg0: boolean) => void;
                method_2451: () => void;
                method_2409: () => boolean;
                method_2415: () => boolean;
                method_2452: (arg0: boolean) => void;
                method_1789: () => unknown;
                method_2423: (arg0: unknown) => void;
                method_2424: () => { x: unknown; y: unknown; w: unknown; h: unknown };
                method_2422: () => boolean;
                method_1790: (arg0: boolean) => void;
                method_2212: (arg0: unknown) => void;
                method_2213: () => boolean;
                method_2410: () => number;
                method_2453: () => number;
                method_2454: () => string | null;
                method_2455: (arg0: string | null) => void;
                method_2456: () => null;
                method_2457: (arg0: unknown) => void;
                method_2458: () => number;
                method_2459: () => unknown;
                method_2460: () => unknown;
                method_2461: () => number;
                method_2462: (arg0: number) => void;
                method_2463: (arg0: number) => void;
                method_2464: (arg0: number) => void;
                method_2465: () => number;
                method_2466: () => number;
                method_2467: (arg0: number) => void;
                method_2211: () => number;
                method_2468: (arg0: { method_2358: unknown; method_2360: unknown }) => void;
                method_2469: () => undefined;
                method_2470: () => undefined;
                method_2471: (arg0: boolean) => void;
                method_2472: () => boolean;
                method_7: (arg0: {
                    getOptions: unknown;
                    method_2437: unknown;
                    configProvider: unknown;
                    js5ResourceProvider: unknown;
                    field_33: unknown;
                    transmissionManager: unknown;
                    field_1434: unknown;
                    clientParameters: unknown;
                    console: unknown;
                    debugOverlay: unknown;
                    getMainState: unknown;
                    field_2011: unknown;
                    npcList: unknown;
                    scriptRunner: unknown;
                    miniMenu: unknown;
                    clientScriptHelpers: unknown;
                    mainLogicManager: unknown;
                    connectionManager: unknown;
                    playerList: unknown;
                }) => void;
                changeMainState: (arg0: number, arg1: number) => void;
                mainLogic: () => undefined;
                mainDraw: (arg0: unknown) => void;
                openTopLevelInterface: (arg0: number) => void;
                method_2473: () => void;
                method_1682: (arg0: unknown) => void;
                method_2474: () => void;
                resetInterfaceAnimations: (arg0: number) => undefined;
                openSubInterface: (arg0: { getCombinedID: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                closeSubInterface: (
                    arg0: { getInterfaceID: unknown; getCombinedID: unknown } | undefined,
                    arg1: boolean,
                    arg2: boolean
                ) => void;
                method_2475: (arg0: { getCombinedID: unknown; method_2192: unknown }, arg1: number) => void;
                closeModalInterfaces: () => undefined;
                getParentLayer$1: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; getDisableClientPredictionsRollback: unknown }
                ) => undefined;
                method_2476: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1515: (
                    arg0: { getParentLayer$0: unknown; getStaticID: unknown; method_1515: unknown } | undefined
                ) => ServerActiveProperties;
                method_2477: (
                    arg0: {
                        getHooks: unknown;
                        method_1525: unknown;
                        getParentLayer$0: unknown;
                        getStaticID: unknown;
                        method_1515: unknown;
                    },
                    arg1: unknown
                ) => number;
                method_2478: (arg0: {
                    method_1537: unknown;
                    getParentLayer$0: unknown;
                    getStaticID: unknown;
                    method_1515: unknown;
                }) => string | null;
                calculateLayerDimensions: (
                    arg0: {
                        getCurrentWidth: unknown;
                        getScrollWidth: unknown;
                        getCurrentHeight: unknown;
                        getScrollHeight: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        getDynamicChildrenWithOptionalRenderOrder: unknown;
                        getParentLayer$0: unknown;
                    },
                    arg1: boolean
                ) => void;
                updateComponentDimensions: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        getModeWidth: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        getModeHeight: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_1501: unknown;
                        method_1503: unknown;
                        getAspectRatioheight: unknown;
                        getHooks: unknown;
                        method_1499: unknown;
                        getModeX: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        getModeY: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; getDisableClientPredictionsRollback: unknown }
                ) => void;
                method_2479: (arg0: number) => void;
                method_1795: (
                    arg0: {
                        getHooks: unknown;
                        method_1499: unknown;
                        getParentLayer$0: unknown;
                        getStaticID: unknown;
                        method_1550: unknown;
                        method_1508: unknown;
                        method_1510: unknown;
                        method_1515: unknown;
                        method_1537: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_1794: () => undefined;
                isHidden: (arg0: { getClientCode: unknown; isHidden: unknown }) => boolean;
                updateInterface: (
                    arg0: { getDisableClientPredictionsRollback: unknown } | null,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_2480: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                drawSubInterface: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                drawComponentList: (
                    arg0: unknown[],
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2481: () => unknown;
                method_2482: () => number;
                method_2483: () => number;
                method_2419: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2420: () => { texture: unknown; width: unknown; height: unknown; field_316: unknown; field_317: unknown };
                method_1811: (
                    arg0: {
                        getHooks: unknown;
                        method_1499: unknown;
                        method_1541: unknown;
                        method_1542: unknown;
                        method_1550: unknown;
                        getParentLayer$0: unknown;
                        getStaticID: unknown;
                        method_1515: unknown;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_1791: (
                    arg0: { method_1529: unknown; getParentLayer$0: unknown; getStaticID: unknown; method_1515: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                resumePauseButton: () => undefined;
                method_2484: () => void;
            },
            arg1: {
                getOptions: () => { field_1061: unknown };
                method_2437: () => unknown;
                configProvider: { getConfigType: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_33: {
                    field_930: { method_486: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    enableDepth: () => unknown;
                    pushClipping: () => unknown;
                    setSubClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    clipRectWidth: number;
                    clipRectHeight: number;
                    popClipping: () => unknown;
                    pushViewportClipping: () => unknown;
                    method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    popViewportClipping: () => unknown;
                };
                transmissionManager: typeof TransmissionManager;
                field_1434: typeof GameStateManager;
                clientParameters: { LANG: { value: unknown } };
                console: { mainLogic: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                debugOverlay: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_2011: { mainLogic: (arg0: unknown) => unknown };
                npcList: { getFirst: () => unknown; getNext: () => unknown };
                scriptRunner: {
                    method_2439: () => number;
                    method_1928: (arg0: unknown) => unknown;
                    method_2440: (arg0: unknown) => unknown;
                };
                miniMenu: {
                    mainDraw: () => unknown;
                    method_2441: () => number;
                    method_2442: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    reset: () => unknown;
                    method_2443: (arg0: unknown) => unknown;
                    method_2426: (arg0: unknown) => unknown;
                };
                clientScriptHelpers: { method_1680: (arg0: unknown) => unknown };
                mainLogicManager: { method_2337: () => unknown };
                connectionManager: { getConnection: () => unknown };
                playerList: { getFirst: () => unknown; getNext: () => unknown };
            },
            arg2: number,
            arg3: number,
            arg4: boolean,
            arg5: {
                // 858 obf: bootstrap.x
                x: number;
                // 858 obf: bootstrap.y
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
        method_1552: () => number;
        method_1553: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        getDynamicChildrenWithOptionalRenderOrder: () => unknown;
        getParentLayer$0: () => number;
        method_1516: () => {
            getOpKey: () => unknown[];
            getOpKeyRepeatCycle: () => unknown;
            getOpKeyDelay: () => Int32Array<ArrayBufferLike>;
            getOpKeyChar: () => unknown[];
            getOpKeyModifiers: () => unknown[];
            getOpKeyRate: () => unknown[];
            setOpKeyRepeatCycle: (arg0: Int32Array) => void;
        };
        getStaticID: () => number;
        method_1518: () => unknown;
        getHooks: () => { getOnTargetEnter: () => unknown };
        method_1499: () => unknown;
        method_1508: () => number;
        method_1510: () => number;
        method_1515: () => unknown;
        method_1537: () => string;
        method_1529: () => unknown;
        method_1541: () => unknown;
        method_1542: () => number;
    }[],
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap.y
        y: number;
    }
) => void;
// 858 obf: bootstrap.bwq.aN
let method_3807: (arg0: {
    method_1516: () => {
        getOpKey: () => unknown[][];
        getOpKeyRepeatCycle: () => unknown;
        getOpKeyDelay: () => unknown;
        getOpKeyChar: () => number[];
        getOpKeyModifiers: () => unknown[][];
        getOpKeyRate: () => number[];
        setOpKeyRepeatCycle: (arg0: Int32Array) => void;
    };
    getParentLayer$0: () => number;
    getStaticID: () => number;
    method_1518: () => string;
    getHooks: () => { getOnTargetEnter: () => unknown };
    method_1499: () => number;
    method_1550: () => number;
    method_1508: () => number;
    method_1510: () => number;
    method_1515: () => ServerActiveProperties | undefined;
    method_1537: () => string;
    method_1541: () => unknown;
    method_1542: () => number;
}) => void;
// 858 obf: bootstrap.bwq.n
let method_3808: (
    arg0: {
        getHooks: () => {
            getOnScrollWheel: () => unknown;
            method_1465: () => boolean;
            method_1469: () => boolean;
            method_1470: (arg0: boolean) => void;
            getOnClick: () => unknown;
            getOnClickRepeat: () => unknown;
            getOnRelease: () => unknown;
            getOnHold: () => unknown;
            method_1467: () => boolean;
            method_1468: (arg0: boolean) => void;
            getOnMouseOver: () => unknown;
            getOnMouseRepeat: () => unknown;
            getOnMouseLeave: () => unknown;
            getOnTimer: () => unknown;
            method_1471: () => number;
            method_1466: () => boolean;
            getOnVarcTransmit: () => unknown;
            method_1479: () => number;
            getOnVarcTransmitList: () => unknown[];
            method_1480: (arg0: number) => void;
            getOnVarcStrTransmit: () => unknown;
            method_1481: () => number;
            getVarcStrTransmitList: () => unknown[];
            method_1482: (arg0: number) => void;
            getOnVarClanTransmit: () => unknown;
            method_1483: () => number;
            getOnVarClanTransmitList: () => unknown[];
            method_1484: (arg0: number) => void;
            getOnVarTransmit: () => unknown;
            method_1473: () => number;
            getOnVarTransmitList: () => unknown[];
            method_1474: (arg0: number) => void;
            getOnInvTransmit: () => unknown;
            method_1475: () => number;
            getOnInvTransmitList: () => unknown;
            method_1476: (arg0: number) => void;
            getOnStatTransmit: () => unknown;
            method_1477: () => number;
            getOnStatTransmitList: () => unknown;
            method_1478: (arg0: number) => void;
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
            method_1472: (arg0: number) => void;
            getOnKey: () => unknown;
            getOnGamepadButton: () => unknown;
            getOnGamepadButtonHeld: () => unknown;
            getOnGamepadTrigger: () => unknown;
            getOnGamepadAxis: () => unknown;
        };
        method_1499: () => number;
    },
    arg1: number,
    arg2: number,
    arg3: boolean,
    arg4: boolean,
    arg5: boolean,
    arg6: {
        // 858 obf: bootstrap.position
        position: { x: number; y: number };
    }
) => void;
// 858 obf: bootstrap.bwq.E
let method_3809: (
    arg0: {
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_1535: () => number;
        isClipped: (
            arg0: {
                getOptions: () => { field_1061: unknown };
                method_2437: () => unknown;
                configProvider: { getConfigType: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_33: {
                    field_930: { method_486: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    enableDepth: () => unknown;
                    pushClipping: () => unknown;
                    setSubClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    clipRectWidth: number;
                    clipRectHeight: number;
                    popClipping: () => unknown;
                    pushViewportClipping: () => unknown;
                    method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    popViewportClipping: () => unknown;
                };
                transmissionManager: typeof TransmissionManager;
                field_1434: typeof GameStateManager;
                clientParameters: { LANG: { value: unknown } };
                console: { mainLogic: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                debugOverlay: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_2011: { mainLogic: (arg0: unknown) => unknown };
                npcList: { getFirst: () => unknown; getNext: () => unknown };
                scriptRunner: {
                    method_2439: () => number;
                    method_1928: (arg0: unknown) => unknown;
                    method_2440: (arg0: unknown) => unknown;
                };
                miniMenu: {
                    mainDraw: () => unknown;
                    method_2441: () => number;
                    method_2442: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    reset: () => unknown;
                    method_2443: (arg0: unknown) => unknown;
                    method_2426: (arg0: unknown) => unknown;
                };
                clientScriptHelpers: { method_1680: (arg0: unknown) => unknown };
                mainLogicManager: { method_2337: () => unknown };
                connectionManager: { getConnection: () => unknown };
                playerList: { getFirst: () => unknown; getNext: () => unknown };
            },
            arg1: number,
            arg2: number
        ) => unknown;
        drawComponent: (
            arg0: {
                getInterfaceDrawCycle: () => unknown;
                method_1925: () => InterfaceList;
                method_1681: () => typeof ComponentPool;
                method_2444: () => number;
                method_2445: () => unknown[];
                method_666: () => number;
                method_2446: () => unknown[];
                method_2447: () => number;
                method_2448: () => void;
                method_849: () => number;
                method_2449: () => unknown[];
                method_2435: (arg0: boolean) => void;
                method_2433: () => boolean;
                method_2431: (arg0: boolean) => void;
                method_2434: () => boolean;
                method_1792: () => number;
                method_2450: () => boolean;
                method_1793: () => unknown;
                method_2210: (arg0: number) => undefined;
                method_1683: () => unknown;
                method_1684: (arg0: { getStaticID: unknown; getParentLayer$0: unknown }) => void;
                method_2429: (arg0: { pack: unknown }) => void;
                method_2432: () => unknown;
                method_2430: (arg0: boolean) => void;
                method_2451: () => void;
                method_2409: () => boolean;
                method_2415: () => boolean;
                method_2452: (arg0: boolean) => void;
                method_1789: () => unknown;
                method_2423: (arg0: unknown) => void;
                method_2424: () => { x: unknown; y: unknown; w: unknown; h: unknown };
                method_2422: () => boolean;
                method_1790: (arg0: boolean) => void;
                method_2212: (arg0: unknown) => void;
                method_2213: () => boolean;
                method_2410: () => number;
                method_2453: () => number;
                method_2454: () => string | null;
                method_2455: (arg0: string | null) => void;
                method_2456: () => null;
                method_2457: (arg0: unknown) => void;
                method_2458: () => number;
                method_2459: () => unknown;
                method_2460: () => unknown;
                method_2461: () => number;
                method_2462: (arg0: number) => void;
                method_2463: (arg0: number) => void;
                method_2464: (arg0: number) => void;
                method_2465: () => number;
                method_2466: () => number;
                method_2467: (arg0: number) => void;
                method_2211: () => number;
                method_2468: (arg0: { method_2358: unknown; method_2360: unknown }) => void;
                method_2469: () => undefined;
                method_2470: () => undefined;
                method_2471: (arg0: boolean) => void;
                method_2472: () => boolean;
                method_7: (arg0: {
                    getOptions: unknown;
                    method_2437: unknown;
                    configProvider: unknown;
                    js5ResourceProvider: unknown;
                    field_33: unknown;
                    transmissionManager: unknown;
                    field_1434: unknown;
                    clientParameters: unknown;
                    console: unknown;
                    debugOverlay: unknown;
                    getMainState: unknown;
                    field_2011: unknown;
                    npcList: unknown;
                    scriptRunner: unknown;
                    miniMenu: unknown;
                    clientScriptHelpers: unknown;
                    mainLogicManager: unknown;
                    connectionManager: unknown;
                    playerList: unknown;
                }) => void;
                changeMainState: (arg0: number, arg1: number) => void;
                mainLogic: () => undefined;
                mainDraw: (arg0: unknown) => void;
                openTopLevelInterface: (arg0: number) => void;
                method_2473: () => void;
                method_1682: (arg0: unknown) => void;
                method_2474: () => void;
                resetInterfaceAnimations: (arg0: number) => undefined;
                openSubInterface: (arg0: { getCombinedID: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                closeSubInterface: (
                    arg0: { getInterfaceID: unknown; getCombinedID: unknown } | undefined,
                    arg1: boolean,
                    arg2: boolean
                ) => void;
                method_2475: (arg0: { getCombinedID: unknown; method_2192: unknown }, arg1: number) => void;
                closeModalInterfaces: () => undefined;
                getParentLayer$1: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; getDisableClientPredictionsRollback: unknown }
                ) => undefined;
                method_2476: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1515: (
                    arg0: { getParentLayer$0: unknown; getStaticID: unknown; method_1515: unknown } | undefined
                ) => ServerActiveProperties;
                method_2477: (
                    arg0: {
                        getHooks: unknown;
                        method_1525: unknown;
                        getParentLayer$0: unknown;
                        getStaticID: unknown;
                        method_1515: unknown;
                    },
                    arg1: unknown
                ) => number;
                method_2478: (arg0: {
                    method_1537: unknown;
                    getParentLayer$0: unknown;
                    getStaticID: unknown;
                    method_1515: unknown;
                }) => string | null;
                calculateLayerDimensions: (
                    arg0: {
                        getCurrentWidth: unknown;
                        getScrollWidth: unknown;
                        getCurrentHeight: unknown;
                        getScrollHeight: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        getDynamicChildrenWithOptionalRenderOrder: unknown;
                        getParentLayer$0: unknown;
                    },
                    arg1: boolean
                ) => void;
                updateComponentDimensions: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        getModeWidth: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        getModeHeight: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_1501: unknown;
                        method_1503: unknown;
                        getAspectRatioheight: unknown;
                        getHooks: unknown;
                        method_1499: unknown;
                        getModeX: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        getModeY: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; getDisableClientPredictionsRollback: unknown }
                ) => void;
                method_2479: (arg0: number) => void;
                method_1795: (
                    arg0: {
                        getHooks: unknown;
                        method_1499: unknown;
                        getParentLayer$0: unknown;
                        getStaticID: unknown;
                        method_1550: unknown;
                        method_1508: unknown;
                        method_1510: unknown;
                        method_1515: unknown;
                        method_1537: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_1794: () => undefined;
                isHidden: (arg0: { getClientCode: unknown; isHidden: unknown }) => boolean;
                updateInterface: (
                    arg0: { getDisableClientPredictionsRollback: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_2480: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                drawSubInterface: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                drawComponentList: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2481: () => unknown;
                method_2482: () => number;
                method_2483: () => number;
                method_2419: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2420: () => { texture: unknown; width: unknown; height: unknown; field_316: unknown; field_317: unknown };
                method_1811: (
                    arg0: {
                        getHooks: unknown;
                        method_1499: unknown;
                        method_1541: unknown;
                        method_1542: unknown;
                        method_1550: unknown;
                        getParentLayer$0: unknown;
                        getStaticID: unknown;
                        method_1515: unknown;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_1791: (
                    arg0: { method_1529: unknown; getParentLayer$0: unknown; getStaticID: unknown; method_1515: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                resumePauseButton: () => undefined;
                method_2484: () => void;
            },
            arg1: {
                getOptions: () => { field_1061: unknown };
                method_2437: () => unknown;
                configProvider: { getConfigType: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown };
                field_33: {
                    field_930: { method_486: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    enableDepth: () => unknown;
                    pushClipping: () => unknown;
                    setSubClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    clipRectWidth: number;
                    clipRectHeight: number;
                    popClipping: () => unknown;
                    pushViewportClipping: () => unknown;
                    method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    popViewportClipping: () => unknown;
                };
                transmissionManager: typeof TransmissionManager;
                field_1434: typeof GameStateManager;
                clientParameters: { LANG: { value: unknown } };
                console: { mainLogic: () => unknown; mainDraw: () => unknown; isOpen: () => boolean };
                debugOverlay: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_2011: { mainLogic: (arg0: unknown) => unknown };
                npcList: { getFirst: () => unknown; getNext: () => unknown };
                scriptRunner: {
                    method_2439: () => number;
                    method_1928: (arg0: unknown) => unknown;
                    method_2440: (arg0: unknown) => unknown;
                };
                miniMenu: {
                    mainDraw: () => unknown;
                    method_2441: () => number;
                    method_2442: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    reset: () => unknown;
                    method_2443: (arg0: unknown) => unknown;
                    method_2426: (arg0: unknown) => unknown;
                };
                clientScriptHelpers: { method_1680: (arg0: unknown) => unknown };
                mainLogicManager: { method_2337: () => unknown };
                connectionManager: { getConnection: () => unknown };
                playerList: { getFirst: () => unknown; getNext: () => unknown };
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
// 858 obf: bootstrap.bwq.x
let method_3810: (
    arg0: {
        // 858 obf: bootstrap._hnl
        getHooks: () => { getOnOp: () => unknown };

        // 858 obf: bootstrap._gek
        method_1499: () => number;

        // 858 obf: bootstrap._hnn
        method_1541: () => unknown;

        // 858 obf: bootstrap._hnp
        method_1542: () => number;

        // 858 obf: bootstrap._hog
        method_1550: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => number;

        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hlw
        method_1515: () => ServerActiveProperties | undefined;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: string
) => undefined;
// 858 obf: bootstrap.bwq.aQ
let method_3811: (
    arg0: {
        createGameMessage: (arg0: unknown) => {
            packet: Packet;
        };
        sendClientMessage: (arg0: { packet: Packet }) => void;
    },
    arg1: unknown,
    arg2: number,
    arg3: number,
    arg4: number
) => void;
// 858 obf: bootstrap.bwq.aM
let method_3812: (
    arg0: {
        createGameMessage: (arg0: unknown) => {
            packet: {
                p1: (arg0: number) => void;
                p1_alt2: (arg0: number) => void;
                p4: (arg0: number) => void;
                p2_alt1: (arg0: number) => void;
                p1_alt1: (arg0: number) => void;
                pjstr: (arg0: { length: unknown }) => void;
            };
        };
        sendClientMessage: (arg0: {
            packet: {
                p1: (arg0: number) => void;
                p1_alt2: (arg0: number) => void;
                p4: (arg0: number) => void;
                p2_alt1: (arg0: number) => void;
                p1_alt1: (arg0: number) => void;
                pjstr: (arg0: { length: unknown }) => void;
            };
        }) => void;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: {
        // 858 obf: bootstrap.length
        length: number;
    },
    arg5: number
) => void;
// 858 obf: bootstrap.bwq.aY
let method_3813: () => void;
// 858 obf: bootstrap.bwq.v
let method_3814: (
    arg0: {
        // 858 obf: bootstrap._hmt
        method_1529: () => unknown;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => number;

        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hlw
        method_1515: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: { getDisableClientPredictionsRollback: () => unknown } | null
) => undefined;
// 858 obf: bootstrap.bwq.aA
let method_3815: () => void;
// 858 obf: bootstrap.bwq.aE
let method_3816: () => number[];
// 858 obf: bootstrap.bwq.bl
let method_3817: () => unknown;
// 858 obf: bootstrap.bwq.t
let method_3818: () => void;

// 858 obf: bootstrap.bwq.aG
let field_4361: {
    // 858 obf: bootstrap._clx
    getOptions: () => { field_1061: { getValue: () => unknown } };

    // 858 obf: bootstrap._cma
    method_2437: () => unknown;
    // 858 obf: bootstrap._ib
    configProvider: typeof ConfigProvider;
    // 858 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 858 obf: bootstrap._bg
    field_33: {
        field_930: { method_486: () => void };
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        setClipping: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        enableDepth: () => void;
        pushClipping: () => void;
        setSubClipping: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        clipRectWidth: number;
        clipRectHeight: number;
        popClipping: () => void;
        pushViewportClipping: () => void;
        method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        popViewportClipping: () => void;
    };
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
    // 858 obf: bootstrap.clientParameters
    clientParameters: { LANG: { value: { id: number } } };
    // 858 obf: bootstrap._cpg
    console: typeof RS2ClientConsole;
    // 858 obf: bootstrap._cpk
    debugOverlay: typeof ClientDebugOverlay;

    // 858 obf: bootstrap._cli
    getMainState: () => number;
    // 858 obf: bootstrap._cmj
    field_2011: typeof EntityOverlay;
    // 858 obf: bootstrap._od
    npcList: typeof NPCList;
    // 858 obf: bootstrap._of
    scriptRunner: {
        method_2439: () => number;
        method_1928: (arg0: unknown) => void;
        method_2440: (
            arg0: { method_2198: () => unknown; method_2199: () => { getStaticID: unknown; getCombinedID: unknown } } | HookRequest
        ) => void;
    };
    // 858 obf: bootstrap._cof
    miniMenu: typeof MiniMenu;
    // 858 obf: bootstrap._cmt
    clientScriptHelpers: { method_1680: (arg0: unknown) => void };
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getConnection: () =>
            | { createGameMessage: (arg0: unknown) => unknown; sendClientMessage: (arg0: unknown) => void }
            | { createGameMessage: (arg0: unknown) => { packet: unknown }; sendClientMessage: (arg0: { packet: unknown }) => void };
    };
    // 858 obf: bootstrap._cod
    playerList: typeof PlayerList;
};
// 858 obf: bootstrap.bwq.aO
let field_4362: {
    // 858 obf: bootstrap._bsi
    method_486: () => void;
};
// 858 obf: bootstrap.bwq.a8
let field_4363: typeof TransmissionManager;
// 858 obf: bootstrap.bwq.m
let field_4364: unknown;

// 858 obf: bootstrap.bwq.bj
let field_4365: InterfaceList;

// 858 obf: bootstrap.bwq.ak
const field_4366 = ComponentPool;

// 858 obf: bootstrap.bwq.a6
let field_4367 = 0;

// 858 obf: bootstrap.bwq.ar
const field_4368 = new Array<unknown>(10);

// 858 obf: bootstrap.bwq.aT
let field_4369 = 0;

// 858 obf: bootstrap.bwq.ax
const field_4370 = new Array<{ keyChar: number; keyCode: unknown }>(10);

// 858 obf: bootstrap.bwq.L
let field_4371 = 0;

// 858 obf: bootstrap.bwq.bh
let field_4372 = 0;

// 858 obf: bootstrap.bwq.a2
const field_4373 = new Array<unknown>(GamepadInput.field_889);

// 858 obf: bootstrap.bwq.aJ
const field_4374 = new Array<{ value: unknown; field_905: unknown }>(GamepadInput.field_889);
// 858 obf: bootstrap.bwq.aW
const field_4375 = 1;
// 858 obf: bootstrap.bwq.a0
const field_4376 = 2;
// 858 obf: bootstrap.bwq.ae
const field_4377 = 4;
// 858 obf: bootstrap.bwq.a
const field_4378 = 8;
// 858 obf: bootstrap.bwq.az
let field_4379 = false;
// 858 obf: bootstrap.bwq.j
let field_4380 = false;

// 858 obf: bootstrap.bwq.d
let field_4381 = -1;
let field_4382 = -1;
// 858 obf: bootstrap.bwq.s
let field_4383 = -1;

// 858 obf: bootstrap.bwq.H
let field_4384: {
    // 858 obf: bootstrap._lin
    getTopLevelComponents: () => unknown;

    // 858 obf: bootstrap._hja
    getInterfaceID: () => unknown;
} | null = null;

// 858 obf: bootstrap.bwq.at
const field_4385: Record<number, undefined> = {};

// 858 obf: bootstrap.bwq.B
const field_4386: Record<number, ServerActiveProperties[] | undefined> = {};
// 858 obf: bootstrap.bwq.aK
let field_4387: {
    // 858 obf: bootstrap._hje
    getStaticID: () => number;

    // 858 obf: bootstrap._hjd
    getParentLayer$0: () => number;
} | null = null;

// 858 obf: bootstrap.bwq.aC
let field_4388: CoordGrid;

// 858 obf: bootstrap.bwq.aF
let field_4389 = false;

// 858 obf: bootstrap.bwq.k
let field_4390 = false;

// 858 obf: bootstrap.bwq.af
let field_4391 = true;

// 858 obf: bootstrap.bwq.be
let field_4392: unknown;

// 858 obf: bootstrap.bwq.aI
const field_4393 = {
    // 858 obf: bootstrap.bwq.x
    x: 0,
    // 858 obf: bootstrap.bwq.y
    y: 0,
    // 858 obf: bootstrap.bwq.w
    w: 0,
    // 858 obf: bootstrap.bwq._bxp
    h: 0
};

// 858 obf: bootstrap.bwq.av
let field_4394 = true;

// 858 obf: bootstrap.bwq.aD
const field_4395 = new ArrayQueue(false);

// 858 obf: bootstrap.bwq.an
const field_4396 = new ArrayQueue(false);
// 858 obf: bootstrap.bwq.ay
const field_4397 = new ArrayQueue(false);
// 858 obf: bootstrap.bwq.D
let field_4398 = false;

// 858 obf: bootstrap.bwq.a3
let field_4399 = 0;

// 858 obf: bootstrap.bwq.aa
let field_4400 = -1;

// 858 obf: bootstrap.bwq.i
let field_4401: string | null = null;

// 858 obf: bootstrap.bwq.r
let field_4402: {} | null = null;

// 858 obf: bootstrap.bwq.y
let field_4403 = -1;

// 858 obf: bootstrap.bwq.ah
let field_4404: unknown;

// 858 obf: bootstrap.bwq.bm
let field_4405: unknown;

// 858 obf: bootstrap.bwq.Q
let field_4406: number;

// 858 obf: bootstrap.bwq.aP
let field_4407 = -1;
let field_4408 = -1;

// 858 obf: bootstrap.bwq.aZ
let field_4409 = -1;

// 858 obf: bootstrap.bwq.a7
let field_4410 = -1;

// 858 obf: bootstrap.bwq.G
let field_4411 = -1;

// 858 obf: bootstrap.bwq.ac
let field_4412 = -1;

// 858 mapped synthetic binding
const cursorRenderer = new GameCursor();

// 858 obf: bootstrap.bwq.am
const method_3819 = (arg0: number): void => {
    const enabled = field_4361.getOptions().field_1061.getValue() === CustomCursorsOption.field_957;
    (
        cursorRenderer.update as ((arg0: unknown, arg1: number, arg2: (id: unknown) => unknown, arg3: unknown) => void) &
            typeof cursorRenderer.update
    )(
        field_4361.method_2437(),
        enabled ? arg0 : -1,
        (id: unknown) => field_4361.configProvider.getConfigType(Js5ConfigGroup_.CURSORTYPE.groupId, id),
        (spriteId: number) => {
            const file = field_4361.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, spriteId, 0, Js5FetchPriority.COPY, Priority.HIGH);
            return file == null ? file : RAWDecoder.loadSprite(file);
        }
    );
    field_4412 = arg0;
};
// 858 obf: bootstrap.bwq.aH
let field_4413: MiniMap | undefined = undefined;

// 858 obf: bootstrap.bwq.o
let field_4414 = false;

// 858 obf: bootstrap.bwq.aq
method_3785 = (arg0: number): void => {
    field_4383 = arg0;
    field_4384 = null;
};

// 858 obf: bootstrap.bwq.a1
method_3786 = (): void => {
    if (field_4383 !== -1) {
        field_4365.method_1933(field_4383, field_4366);
        field_4383 = -1;
        field_4384 = null;
    }
    for (const var1 in field_4385) {
        const var2 = field_4385[var1];
        if (var2 !== undefined) {
            method_3794(var2, true, false);
        }
    }
    field_4387 = null;
};

// 858 obf: bootstrap.bwq.ao
const method_3821 = (arg0: unknown): void => {
    field_4361.clientScriptHelpers.method_1680(arg0);
};

// 858 obf: bootstrap.bwq.aX
let field_4416: typeof field_4365.constructGameComponent | undefined = undefined;
// 858 obf: bootstrap.bwq.a5
let field_4417: typeof field_4365.method_2190 | undefined = undefined;

// 858 obf: bootstrap.bwq.a4
method_3787 = (arg0: number, arg1: unknown) => {
    let var1 = undefined;
    const selector = arg0;
    if (selector === ComponentType.LAYER) {
        var1 = ClientLayer;
    } else if (selector === ComponentType.RECTANGLE) {
        var1 = ClientRectangle;
    } else if (selector === ComponentType.TEXT) {
        var1 = ClientText;
    } else if (selector === ComponentType.SPRITE) {
        var1 = ClientSprite;
    } else if (selector === ComponentType.MODEL) {
        var1 = ClientModel;
    } else if (selector === ComponentType.LINE) {
        var1 = ClientLine;
    }
    const selector2 = arg1;
    if (selector2 === ComponentClientCode.CLIENTCODE_MINIMAP) {
        if (arg0 !== ComponentType.LAYER) {
            throw new Error('1531 ' + arg0);
        }
        var1 = ClientComponentMinimap;
    } else if (selector2 === ComponentClientCode.CLIENTCODE_COMPASS) {
        if (arg0 !== ComponentType.SPRITE) {
            throw new Error('1532 ' + arg0);
        }
        var1 = ClientComponentCompass;
    } else if (selector2 === ComponentClientCode.CLIENTCODE_WORLDMAP_OVERVIEW) {
        if (arg0 !== ComponentType.LAYER) {
            throw new Error('1533 ' + arg0);
        }
        var1 = ClientComponentWorldMapOverview;
    } else if (selector2 === ComponentClientCode.CLIENTCODE_COLOUR_CHOOSER_HUE) {
        if (arg0 !== ComponentType.LAYER) {
            throw new Error('1534 ' + arg0);
        }
        var1 = ClientComponentColourChooserHue;
    } else if (selector2 === ComponentClientCode.CLIENTCODE_COLOUR_CHOOSER_SATURATION) {
        if (arg0 !== ComponentType.LAYER) {
            throw new Error('1535 ' + arg0);
        }
        var1 = ClientComponentColourChooserSaturationValue;
    }
    return var1 ?? (field_4416 as ((arg0: number, arg1_2: typeof arg1) => unknown) & typeof field_4416)(arg0, arg1);
};

// 858 obf: bootstrap.bwq.X
method_3788 = (arg0: unknown, arg1: unknown) => {
    let var1 = undefined;
    const selector3 = arg1;
    if (selector3 === ComponentClientCode.CLIENTCODE_WORLDMAP_3DVIEW || selector3 === ComponentClientCode.CLIENTCODE_3DVIEW) {
        var1 = ClientComponentScene;
    } else if (selector3 === ComponentClientCode.CLIENTCODE_DEBUG) {
        var1 = ClientDebugOverlay_Layer;
    } else if (selector3 === ComponentClientCode.CLIENTCODE_MOUSE_OVER_TEXT) {
        var1 = ClientComponentMouseOverText;
    }
    return var1 ?? (field_4417 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => unknown) & typeof field_4417)(arg0, arg1);
};

// 858 obf: bootstrap.bwq.al
method_3789 = (): void => {
    if (field_4416 === undefined) {
        field_4416 = field_4365.constructGameComponent;
        field_4365.constructGameComponent = method_3787 as (arg0: number, arg1: unknown) => undefined;
    }
    if (field_4417 === undefined) {
        field_4417 = field_4365.method_2190;
        field_4365.method_2190 = method_3788 as (arg0: unknown, arg1: unknown) => undefined;
    }
};

// 858 obf: bootstrap.bwq.aU
method_3790 = (): void => {
    field_4367 = Mouse.method_860() / -120;
    field_4369 = 0;
    while (Keyboard.method_663() !== null) {
        field_4368[field_4369++] = Keyboard.method_663();
        Keyboard.method_664();
    }
    field_4371 = 0;
    while (Keyboard.peekKeyPress() !== null) {
        field_4370[field_4371++] = Keyboard.peekKeyPress()!;
        Keyboard.method_665();
    }
    field_4372 = 0;
    while (GamepadInput.method_851() !== undefined) {
        if (!field_4361.mainLogicManager.method_2337()) {
            field_4374[field_4372++] = GamepadInput.method_851()!;
        }
        GamepadInput.method_852();
    }
};

// 858 obf: bootstrap.bwq.aR
method_3791 = (arg0: boolean) => {
    if (field_4383 === -1 || field_4366.method_2411() !== 0) {
        if (field_4366.method_2411() !== 0) {
            field_4366.service();
        }
        return;
    }
    field_4384 = field_4365.getInterface(field_4383, false, method_3821) as {
        // 858 obf: bootstrap._lin
        getTopLevelComponents: () => unknown;

        // 858 obf: bootstrap._hja
        getInterfaceID: () => unknown;
    } | null;
    if (field_4384 !== null) {
        method_3796(arg0);
        field_4361.scriptRunner.method_1928(field_4383);
    }
};

// 858 obf: bootstrap.bwq.aS
method_3792 = () => {
    for (const var1 in field_4385) {
        const var2 = field_4385[var1];
        if (var2 !== undefined && !(var2 as { method_699: () => unknown }).method_699()) {
            const var3 = (
                field_4365.getInterface as ((arg0: unknown, arg1: boolean) => { destroy: (arg0: unknown) => void } | null) &
                    typeof field_4365.getInterface
            )((var2 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
            if (var3 === null) {
                return;
            } else {
                const var4 = (
                    field_4365.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_4365.getStaticComponent>) &
                        typeof field_4365.getStaticComponent
                )((var2 as { getCombinedID: () => unknown }).getCombinedID());
                if (var4 === null) {
                    return;
                }
                (var2 as { method_2191: (arg0: boolean) => void }).method_2191(true);
                const var5 = (var2 as { method_2194: () => unknown }).method_2194();
                method_3793((var2 as { getInterfaceID: () => number }).getInterfaceID());
                field_4387 = null;
                (method_3797 as ((arg0: typeof var3, arg1: unknown, arg2: unknown, arg3: typeof var5) => void) & typeof method_3797)(
                    var3,
                    (var4 as typeof var4 & { getCurrentWidth: () => number }).getCurrentWidth(),
                    (var4 as typeof var4 & { getCurrentHeight: () => number }).getCurrentHeight(),
                    var5
                );
                if (!var5) {
                    field_4361.scriptRunner.method_1928((var2 as { getInterfaceID: () => unknown }).getInterfaceID());
                }
                if (!var5 && field_4384 !== null) {
                    method_3802(field_4383, 1);
                }
            }
        }
    }
};

// 858 obf: bootstrap.bwq.br
// 858 obf: bootstrap.bwq
export class InterfaceManager {
    private constructor() {}

    // 858 obf: bootstrap.bwq._oqx
    static getInterfaceDrawCycle(): unknown {
        return field_4364;
    }

    // 858 obf: bootstrap.bwq._oqy
    static method_1925(): InterfaceList {
        return field_4365;
    }

    // 858 obf: bootstrap.bwq._oqz
    static method_1681(): typeof ComponentPool {
        return field_4366;
    }

    // 858 obf: bootstrap.bwq._orb
    static method_2444(): number {
        return field_4367;
    }

    // 858 obf: bootstrap.bwq._orc
    static method_2445(): unknown[] {
        return field_4368;
    }

    // 858 obf: bootstrap.bwq._esy
    static method_666(): number {
        return field_4369;
    }

    // 858 obf: bootstrap.bwq._ord
    static method_2446(): { keyChar: number; keyCode: unknown }[] {
        return field_4370;
    }

    // 858 obf: bootstrap.bwq._orf
    static method_2447(): number {
        return field_4371;
    }

    // 858 obf: bootstrap.bwq._orh
    static method_2448(): void {
        field_4369 = 0;
        field_4371 = 0;
    }

    // 858 obf: bootstrap.bwq._orj
    static method_849(): number {
        return field_4372;
    }

    // 858 obf: bootstrap.bwq._orl
    static method_2449(): unknown[] {
        return field_4373;
    }

    // 858 obf: bootstrap.bwq._orn
    static method_2435(arg0: boolean): void {
        field_4380 = arg0;
    }

    // 858 obf: bootstrap.bwq._oro
    static method_2433(): boolean {
        return field_4380;
    }

    // 858 obf: bootstrap.bwq._orp
    static method_2431(arg0: boolean): void {
        field_4379 = arg0;
    }

    // 858 obf: bootstrap.bwq._orr
    static method_2434(): boolean {
        return field_4379;
    }

    // 858 obf: bootstrap.bwq._ort
    static method_1792(): number {
        return field_4383;
    }

    // 858 obf: bootstrap.bwq._oru
    static method_2450(): boolean {
        return field_4384 !== null;
    }

    // 858 obf: bootstrap.bwq._orw
    static method_1793(): unknown {
        return field_4385;
    }

    // 858 obf: bootstrap.bwq._ory
    static method_2210(arg0: number): undefined {
        return field_4385[arg0];
    }

    // 858 obf: bootstrap.bwq._orz
    static method_1683(): { getStaticID: () => number; getParentLayer$0: () => number } | null {
        return field_4387;
    }

    // 858 obf: bootstrap.bwq._osa
    static method_1684(arg0: {
        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => number;
    }): void {
        field_4387 = arg0;
    }

    // 858 obf: bootstrap.bwq._osb
    static method_2429(arg0: CoordGrid): void {
        field_4388 = arg0;
    }

    // 858 obf: bootstrap.bwq._osd
    static method_2432(): { pack: () => number } {
        return field_4388;
    }

    // 858 obf: bootstrap.bwq._osf
    static method_2430(arg0: boolean): void {
        field_4389 = arg0;
    }

    // 858 obf: bootstrap.bwq._osg
    static method_2451(): void {
        field_4390 = true;
    }

    // 858 obf: bootstrap.bwq._osh
    static method_2409(): boolean {
        const var1 = field_4390;
        field_4390 = false;
        return var1;
    }

    // 858 obf: bootstrap.bwq._osi
    static method_2415(): boolean {
        return field_4391;
    }

    // 858 obf: bootstrap.bwq._osj
    static method_2452(arg0: boolean): void {
        field_4391 = arg0;
    }

    // 858 obf: bootstrap.bwq._osk
    static method_1789(): unknown {
        return field_4392;
    }

    // 858 obf: bootstrap.bwq._osm
    static method_2423(arg0: unknown): void {
        field_4392 = arg0;
    }

    // 858 obf: bootstrap.bwq._oso
    static method_2424(): { x: number; y: number; w: number; h: number } {
        return field_4393;
    }

    // 858 obf: bootstrap.bwq._osq
    static method_2422(): boolean {
        return field_4394;
    }

    // 858 obf: bootstrap.bwq._osr
    static method_1790(arg0: boolean): void {
        field_4394 = arg0;
    }

    // 858 obf: bootstrap.bwq._oss
    static method_2212(arg0: unknown): void {
        field_4395.method_975(arg0);
    }

    // 858 obf: bootstrap.bwq._osu
    static method_2213(): boolean {
        return field_4398;
    }

    // 858 obf: bootstrap.bwq._osv
    static method_2410(): number {
        return field_4399;
    }

    // 858 obf: bootstrap.bwq._osz
    static method_2453(): number {
        return field_4400;
    }

    // 858 obf: bootstrap.bwq._otb
    static method_2454(): string | null {
        return field_4401;
    }

    // 858 obf: bootstrap.bwq._otd
    static method_2455(arg0: string | null): void {
        field_4401 = arg0;
    }

    // 858 obf: bootstrap.bwq._otf
    static method_2456(): {} | null {
        return field_4402;
    }

    // 858 obf: bootstrap.bwq._otg
    static method_2457(arg0: unknown): void {
        field_4402 = arg0!;
    }

    // 858 obf: bootstrap.bwq._oth
    static method_2458(): number {
        return field_4403;
    }

    // 858 obf: bootstrap.bwq._oti
    static method_2459(): unknown {
        return field_4404;
    }

    // 858 obf: bootstrap.bwq._otk
    static method_2460(): unknown {
        return field_4405;
    }

    // 858 obf: bootstrap.bwq._otm
    static method_2461(): number {
        return field_4406;
    }

    // 858 obf: bootstrap.bwq._otn
    static method_2462(arg0: number): void {
        field_4407 = arg0;
    }

    // 858 obf: bootstrap.bwq._oto
    static method_2463(arg0: number): void {
        field_4408 = arg0;
    }

    // 858 obf: bootstrap.bwq._otq
    static method_2464(arg0: number): void {
        field_4409 = arg0;
    }

    // 858 obf: bootstrap.bwq._otr
    static method_2465(): number {
        return field_4410;
    }

    // 858 obf: bootstrap.bwq._ott
    static method_2466(): number {
        return field_4411;
    }

    // 858 obf: bootstrap.bwq._otu
    static method_2467(arg0: number): void {
        field_4411 = arg0;
    }

    // 858 obf: bootstrap.bwq._otw
    static method_2211(): number {
        return field_4412;
    }

    // 858 obf: bootstrap.bwq._otx
    static method_2468(arg0: MiniMap): void {
        field_4413 = arg0;
    }

    // 858 obf: bootstrap.bwq._otz
    static method_2469(): unknown {
        return field_4413?.method_2358();
    }

    // 858 obf: bootstrap.bwq._oub
    static method_2470(): unknown {
        return field_4413?.method_2360();
    }

    // 858 obf: bootstrap.bwq._oud
    static method_2471(arg0: boolean): void {
        field_4414 = arg0;
    }

    // 858 obf: bootstrap.bwq._oue
    static method_2472(): boolean {
        return field_4414;
    }

    // 858 obf: bootstrap.bwq._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._clx
        getOptions: () => { field_1061: { getValue: () => unknown } };

        // 858 obf: bootstrap._cma
        method_2437: () => unknown;
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._bg
        field_33: {
            field_930: { method_486: () => void };
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            setClipping: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            enableDepth: () => void;
            pushClipping: () => void;
            setSubClipping: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            clipRectWidth: number;
            clipRectHeight: number;
            popClipping: () => void;
            pushViewportClipping: () => void;
            method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (
                arg0: {
                    getWidth: () => number;
                    getHeight: () => number;
                    decRefCount: () => void;
                    incRefCount: () => void;
                    getColorTexture: () => unknown;
                } | null
            ) => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            popViewportClipping: () => void;
        };
        // 858 obf: bootstrap._cob
        transmissionManager: typeof TransmissionManager;
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap.clientParameters
        clientParameters: { LANG: { value: { id: number } } };
        // 858 obf: bootstrap._cpg
        console: typeof RS2ClientConsole;
        // 858 obf: bootstrap._cpk
        debugOverlay: typeof ClientDebugOverlay;

        // 858 obf: bootstrap._cli
        getMainState: () => number;
        // 858 obf: bootstrap._cmj
        field_2011: typeof EntityOverlay;
        // 858 obf: bootstrap._od
        npcList: typeof NPCList;
        // 858 obf: bootstrap._of
        scriptRunner: {
            method_2439: () => number;
            method_1928: (arg0: unknown) => void;
            method_2440: (
                arg0: { method_2198: () => unknown; method_2199: () => { getStaticID: unknown; getCombinedID: unknown } } | HookRequest
            ) => void;
        };
        // 858 obf: bootstrap._cof
        miniMenu: typeof MiniMenu;
        // 858 obf: bootstrap._cmt
        clientScriptHelpers: { method_1680: (arg0: unknown) => void };
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getConnection: () =>
                | { createGameMessage: (arg0: unknown) => unknown; sendClientMessage: (arg0: unknown) => void }
                | { createGameMessage: (arg0: unknown) => { packet: unknown }; sendClientMessage: (arg0: { packet: unknown }) => void };
        };
        // 858 obf: bootstrap._cod
        playerList: typeof PlayerList;
    }): void {
        cursorRenderer.destroy();
        field_4412 = -1;
        field_4361 = arg0;
        field_4362 = field_4361.field_33.field_930;
        field_4363 = field_4361.transmissionManager;
        field_4365 = new InterfaceList({
            js5ResourceProvider: field_4361.js5ResourceProvider,
            configProvider: field_4361.configProvider
        });
        method_3789();
        field_4366.method_7(method_3787, method_3788);
    }

    // 858 obf: bootstrap.bwq._cbq
    static changeMainState(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            method_3786();
            const var1 = (
                field_4361.field_1434.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { getLobbyInterface: () => number } | { getLoginInterface: () => unknown }
                ) & { getLoginInterface: () => unknown }
            ).getLoginInterface();
            (method_3785 as ((arg0: typeof var1) => void) & typeof method_3785)(var1);
        } else if (arg1 === ClientState.LOBBY) {
            method_3786();
            const var2 = (
                field_4361.field_1434.getGraphicsDefaults() as (
                    { getLoginInterface: () => number } | { getLobbyInterface: () => number } | { getLoginInterface: () => unknown }
                ) & { getLobbyInterface: () => unknown }
            ).getLobbyInterface();
            (method_3785 as ((arg0: typeof var2) => void) & typeof method_3785)(var2);
        } else if (arg1 === ClientState.GAME) {
            if (arg0 !== ClientState.field_1585) {
                method_3786();
            }
        } else if (arg1 === ClientState.field_909) {
            MessageBox.method_907(MessageBox.field_931, LocalisedText.field_909[field_4361.clientParameters.LANG.value.id]);
        } else if (arg1 === ClientState.field_1585) {
            MessageBox.method_907(
                MessageBox.field_931,
                LocalisedText.CONNECTION_LOST[field_4361.clientParameters.LANG.value.id] +
                    StringTools.field_944 +
                    LocalisedText._ATTEMPT_TO_REESTABLISH[field_4361.clientParameters.LANG.value.id]
            );
        } else if (arg1 === ClientState.SWITCHWORLD) {
            MessageBox.method_907(MessageBox.field_931, LocalisedText.PLEASEWAIT[field_4361.clientParameters.LANG.value.id]);
        }

        if (arg0 === ClientState.field_909 || arg0 === ClientState.field_1585 || arg0 === ClientState.SWITCHWORLD) {
            MessageBox.method_908(MessageBox.field_931);
        }
        field_4413 = undefined;
        method_3804();
    }

    // 858 obf: bootstrap.bwq._rv
    static mainLogic(): void {
        if (field_4384 === null) {
            method_3791(true);
        }
        if (field_4384 === null) {
            return;
        }
        if (field_4361.field_33.getCanvasWidth() !== field_4381 || field_4361.field_33.getCanvasHeight() !== field_4382) {
            method_3796(true);
        }
        if (!field_4398) {
            field_4410 = -1;
        }
        method_3790();
        field_4361.console.mainLogic();
        field_4361.debugOverlay.mainLogic();
        if (field_4361.getMainState() === ClientState.field_909) {
            return;
        }
        method_3792();
        method_3805();
        if (field_4389 && field_4388 !== undefined) {
            method_3813();
        }
        method_3801();
        if (ComponentDrag.method_1606() !== null) {
            method_3815();
        }
        {
            field_4361.field_2011.mainLogic(field_4361.npcList);
        }
        if (field_4361.scriptRunner.method_2439() === 0) {
            field_4366.service();
        }
    }

    // 858 obf: bootstrap.bwq._il
    static mainDraw(arg0: unknown): void {
        field_4364 = arg0;
        (
            EffectManager.method_449 as ((arg0: null) => void) & typeof EffectManager.method_449 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_449)
        )(EffectManager.method_448());
        const var1 = field_4361.field_33.getCanvasWidth();
        const var2 = field_4361.field_33.getCanvasHeight();
        if (field_4384 !== null) {
            field_4361.field_33.setClipping(0, 0, var1, var2);
            field_4361.field_33.enableDepth();
            (
                method_3809 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_3809
            )(field_4384.getTopLevelComponents(), 0, 0, 0, 0, var1, var2);
        }
        if (ComponentDrag.method_1626()) {
            field_4361.field_33.setClipping(0, 0, var1, var2);
            const var3 = ComponentDrag.method_1628();
            (
                method_3809 as ((
                    arg0: null[],
                    arg1: unknown,
                    arg2: unknown,
                    arg3: number,
                    arg4: number,
                    arg5: typeof var1,
                    arg6: typeof var2
                ) => void) &
                    typeof method_3809 as ((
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
                        typeof method_3809)
            )([ComponentDrag.method_1606()], var3[0], var3[1], 0, 0, var1, var2);
            ComponentDrag.method_1627(false);
        }
        field_4361.debugOverlay.mainDraw();
        field_4361.miniMenu.mainDraw();
        field_4361.field_33.field_930.method_486();
        let var4 = field_4361.miniMenu.method_2441();
        if (var4 === -1) {
            var4 = field_4410;
        }
        if (var4 === -1) {
            var4 = field_4409;
        }
        method_3819(var4);
        field_4361.console.mainDraw();
    }

    // 858 obf: bootstrap.bwq._ouf
    static openTopLevelInterface: (arg0: number) => void = method_3785;

    // 858 obf: bootstrap.bwq._oug
    // 858 obf: bootstrap.bwq.ap
    static method_2473(): void {
        method_3793(field_4383);
        field_4384 = null;
    }

    // 858 obf: bootstrap.bwq._ouh
    static method_1682: (arg0: unknown) => void = method_3821;

    // 858 obf: bootstrap.bwq._oui
    static method_2474: () => void = method_3789;

    // 858 obf: bootstrap.bwq._ouj
    static resetInterfaceAnimations(arg0: number): undefined {
        const var1 = field_4365.getInterface(arg0, false);
        if (var1 === null) {
            return;
        }
        const var2 = (var1 as typeof var1 & { method_1685: () => unknown }).method_1685();
        for (let var3 = 0; var3 < (var2 as { length: number }).length; var3++) {
            const var4 = (var2 as unknown[])[var3];
            if ((var4 as { method_33: () => number }).method_33() === ComponentType.MODEL) {
                (var4 as { method_1757: (arg0: unknown) => void }).method_1757(field_4361.field_1434.method_1634());
            }
        }
    }

    // 858 obf: bootstrap.bwq._ouk
    // 858 obf: bootstrap.bwq.ai
    static openSubInterface(
        arg0: {
            // 858 obf: bootstrap._hjg
            getCombinedID: () => number;

            // 858 obf: bootstrap._hja
            getInterfaceID: () => number;
        },
        arg1: boolean
    ): void {
        const var1 = field_4385[arg0.getCombinedID()];
        if (var1 !== undefined) {
            if (arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID() || (var1 as { method_699: () => boolean }).method_699()) {
                method_3794(var1, arg0.getInterfaceID() !== (var1 as { getInterfaceID: () => unknown }).getInterfaceID(), arg1);
            } else {
                return;
            }
        }
        (field_4385[arg0.getCombinedID()] as
            | {
                  // 858 obf: bootstrap._hjg
                  getCombinedID: () => unknown;

                  // 858 obf: bootstrap._hja
                  getInterfaceID: () => unknown;
              }
            | undefined) = arg0;
        const var2 = field_4365.getInterface(arg0.getInterfaceID(), false);
        if (var2 === null) {
            return;
        }
        const var3 = field_4365.getStaticComponent(arg0.getCombinedID());
        if (var3 === null) {
            return;
        }
        (method_3797 as ((arg0: typeof var2, arg1: unknown, arg2: unknown, arg3: boolean) => void) & typeof method_3797)(
            var2,
            (var3 as typeof var3 & { getCurrentWidth: () => number }).getCurrentWidth(),
            (var3 as typeof var3 & { getCurrentHeight: () => number }).getCurrentHeight(),
            arg1
        );
    }

    // 858 obf: bootstrap.bwq._oum
    static closeSubInterface: (
        arg0: { getInterfaceID: () => number; getCombinedID: () => number } | undefined,
        arg1: boolean,
        arg2: boolean
    ) => void;

    // 858 obf: bootstrap.bwq._oun
    static method_2475: (arg0: SubInterface, arg1: number) => void;

    // 858 obf: bootstrap.bwq._oup
    static closeModalInterfaces: () => void;

    // 858 obf: bootstrap.bwq._our
    static getParentLayer$1: (
        arg0:
            | {
                  // 858 obf: bootstrap._hjf
                  getLayerID: () => unknown;

                  // 858 obf: bootstrap._hja
                  getInterfaceID: () => unknown;
              }
            | undefined,
        arg1: {
            // 858 obf: bootstrap._lij
            getStaticComponent: (arg0: unknown) => unknown;

            // 858 obf: bootstrap._lis
            getDisableClientPredictionsRollback: () => unknown;
        }
    ) => unknown;

    // 858 obf: bootstrap.bwq._ous
    static method_2476: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 858 obf: bootstrap.bwq._hlw
    static method_1515: (
        arg0:
            | {
                  // 858 obf: bootstrap._hjd
                  getParentLayer$0: () => number;

                  // 858 obf: bootstrap._hje
                  getStaticID: () => number;

                  // 858 obf: bootstrap._hlw
                  method_1515: () => ServerActiveProperties | undefined;
              }
            | undefined
    ) => unknown;

    // 858 obf: bootstrap.bwq._ouv
    static method_2477: (
        arg0: {
            // 858 obf: bootstrap._hnl
            getHooks: () => { getOnOp: () => unknown };

            // 858 obf: bootstrap._hmm
            method_1525: (arg0: unknown) => number;

            // 858 obf: bootstrap._hjd
            getParentLayer$0: () => number;

            // 858 obf: bootstrap._hje
            getStaticID: () => number;

            // 858 obf: bootstrap._hlw
            method_1515: () => unknown;
        },
        arg1: unknown
    ) => number;

    // 858 obf: bootstrap.bwq._ouw
    static method_2478: (arg0: {
        // 858 obf: bootstrap._hnh
        method_1537: () => string;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => number;

        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hlw
        method_1515: () => ServerActiveProperties | undefined;
    }) => string | null;

    // 858 obf: bootstrap.bwq._oux
    static calculateLayerDimensions: (
        arg0: {
            // 858 obf: bootstrap._hku
            getCurrentWidth: () => number;

            // 858 obf: bootstrap._kmf
            getScrollWidth: () => number;

            // 858 obf: bootstrap._hky
            getCurrentHeight: () => number;

            // 858 obf: bootstrap._kmh
            getScrollHeight: () => number;

            // 858 obf: bootstrap._kmo
            getStaticChildrenWithOptionalRenderOrder: () => unknown;

            // 858 obf: bootstrap._kmv
            getDynamicChildrenWithOptionalRenderOrder: () => unknown;

            // 858 obf: bootstrap._hjd
            getParentLayer$0: () => number;
        },
        arg1: boolean
    ) => void;

    // 858 obf: bootstrap.bwq._ouz
    static updateComponentDimensions: (
        arg0: {
            // 858 obf: bootstrap._hjf
            getLayerID: () => unknown;

            // 858 obf: bootstrap._hja
            getInterfaceID: () => unknown;

            // 858 obf: bootstrap._hku
            getCurrentWidth: () => unknown;

            // 858 obf: bootstrap._hky
            getCurrentHeight: () => unknown;

            // 858 obf: bootstrap._hjp
            getModeWidth: () => number;

            // 858 obf: bootstrap._hkw
            setCurrentWidth: (arg0: unknown) => void;

            // 858 obf: bootstrap._hkb
            getDataWidth: () => unknown;

            // 858 obf: bootstrap._hjs
            getModeHeight: () => number;

            // 858 obf: bootstrap._hla
            setCurrentHeight: (arg0: unknown) => void;

            // 858 obf: bootstrap._hkf
            getDataHeight: () => unknown;

            // 858 obf: bootstrap._hki
            method_1501: () => number;

            // 858 obf: bootstrap._hkl
            method_1503: () => number;

            // 858 obf: bootstrap.getAspectRatioheight
            getAspectRatioheight: () => number;

            // 858 obf: bootstrap._hnl
            getHooks: () => { getOnResize: () => unknown };

            // 858 obf: bootstrap._gek
            method_1499: () => unknown;

            // 858 obf: bootstrap._hjj
            getModeX: () => number;

            // 858 obf: bootstrap._hkp
            setCurrentX: (arg0: unknown) => void;

            // 858 obf: bootstrap._hju
            getDataX: () => unknown;

            // 858 obf: bootstrap._hjm
            getModeY: () => number;

            // 858 obf: bootstrap._hkt
            setCurrentY: (arg0: unknown) => void;

            // 858 obf: bootstrap._hjy
            getDataY: () => unknown;
        },
        arg1: {
            // 858 obf: bootstrap._lij
            getStaticComponent: (arg0: unknown) => unknown;

            // 858 obf: bootstrap._lis
            getDisableClientPredictionsRollback: () => unknown;
        }
    ) => void;

    // 858 obf: bootstrap.bwq._ovb
    static method_2479: (arg0: number) => void;

    // 858 obf: bootstrap.bwq._ovd
    static method_1795: (
        arg0: {
            // 858 obf: bootstrap._hnl
            getHooks: () => { getOnTargetEnter: () => unknown };

            // 858 obf: bootstrap._gek
            method_1499: () => number;

            // 858 obf: bootstrap._hjd
            getParentLayer$0: () => number;

            // 858 obf: bootstrap._hje
            getStaticID: () => number;

            // 858 obf: bootstrap._hog
            method_1550: () => number;

            // 858 obf: bootstrap._hle
            method_1508: () => number;

            // 858 obf: bootstrap._hli
            method_1510: () => number;

            // 858 obf: bootstrap._hlw
            method_1515: () => ServerActiveProperties | undefined;

            // 858 obf: bootstrap._hnh
            method_1537: () => string;
        },
        arg1?: unknown
    ) => undefined;

    // 858 obf: bootstrap.bwq._ove
    static method_1794: () => undefined;

    // 858 obf: bootstrap.bwq._cal
    static isHidden: (arg0: {
        // 858 obf: bootstrap._hjh
        getClientCode: () => number;

        // 858 obf: bootstrap._cal
        isHidden: () => boolean;
    }) => boolean;

    // 858 obf: bootstrap.bwq._ovg
    static updateInterface: (
        arg0: { getDisableClientPredictionsRollback: () => unknown } | null,
        arg1: {
            method_33: () => number;
            getClientCode: () => unknown;
            method_1539: () => unknown;
            method_1463: () => boolean;
            getCurrentX: () => number;
            getCurrentY: () => number;
            getCurrentWidth: () => number;
            getCurrentHeight: () => number;
            opKeyEnabled: () => unknown;
            method_1570: () => boolean;
            getAlpha: () => number;
            method_1579: () => number;
            method_1550: () => number;
            method_1559: () => unknown;
            method_1557: () => number;
            method_1512: () => unknown;
            method_1506: () => number;
            updateContent: (
                arg0: unknown,
                arg1: {
                    getOptions: unknown;
                    method_2437: unknown;
                    configProvider: unknown;
                    js5ResourceProvider: unknown;
                    field_33: unknown;
                    transmissionManager: unknown;
                    field_1434: unknown;
                    clientParameters: unknown;
                    console: unknown;
                    debugOverlay: unknown;
                    getMainState: unknown;
                    field_2011: unknown;
                    npcList: unknown;
                    scriptRunner: unknown;
                    miniMenu: unknown;
                    clientScriptHelpers: unknown;
                    mainLogicManager: unknown;
                    connectionManager: unknown;
                    playerList: unknown;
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
            method_1552: () => number;
            method_1553: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            getDynamicChildrenWithOptionalRenderOrder: () => unknown;
            getParentLayer$0: () => number;
            method_1516: () => {
                getOpKey: unknown;
                getOpKeyRepeatCycle: unknown;
                getOpKeyDelay: unknown;
                getOpKeyChar: unknown;
                getOpKeyModifiers: unknown;
                getOpKeyRate: unknown;
                setOpKeyRepeatCycle: unknown;
            };
            getStaticID: () => number;
            method_1518: () => unknown;
            getHooks: () => { getOnTargetEnter: unknown };
            method_1499: () => unknown;
            method_1508: () => number;
            method_1510: () => number;
            method_1515: () => unknown;
            method_1537: () => string;
            method_1529: () => unknown;
            method_1541: () => unknown;
            method_1542: () => number;
        }[],
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
        }
    ) => void;

    // 858 obf: bootstrap.bwq._ovi
    static method_2480: (
        arg0: { getInterfaceID: () => unknown } | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown
    ) => void;

    // 858 obf: bootstrap.bwq._ovk
    static drawSubInterface: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => void;

    // 858 obf: bootstrap.bwq._ovl
    static drawComponentList: (
        arg0: {
            getCurrentX: () => number;
            getCurrentY: () => number;
            method_1535: () => number;
            isClipped: (
                arg0: {
                    getOptions: unknown;
                    method_2437: unknown;
                    configProvider: unknown;
                    js5ResourceProvider: unknown;
                    field_33: unknown;
                    transmissionManager: unknown;
                    field_1434: unknown;
                    clientParameters: unknown;
                    console: unknown;
                    debugOverlay: unknown;
                    getMainState: unknown;
                    field_2011: unknown;
                    npcList: unknown;
                    scriptRunner: unknown;
                    miniMenu: unknown;
                    clientScriptHelpers: unknown;
                    mainLogicManager: unknown;
                    connectionManager: unknown;
                    playerList: unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
            drawComponent: (
                arg0: unknown,
                arg1: {
                    getOptions: unknown;
                    method_2437: unknown;
                    configProvider: unknown;
                    js5ResourceProvider: unknown;
                    field_33: unknown;
                    transmissionManager: unknown;
                    field_1434: unknown;
                    clientParameters: unknown;
                    console: unknown;
                    debugOverlay: unknown;
                    getMainState: unknown;
                    field_2011: unknown;
                    npcList: unknown;
                    scriptRunner: unknown;
                    miniMenu: unknown;
                    clientScriptHelpers: unknown;
                    mainLogicManager: unknown;
                    connectionManager: unknown;
                    playerList: unknown;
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

    // 858 obf: bootstrap.bwq._ovm
    static method_2481: () => {
        getWidth: () => number;
        getHeight: () => number;
        decRefCount: () => void;
        incRefCount: () => void;
        getColorTexture: () => Texture2D | undefined;
    };

    // 858 obf: bootstrap.bwq._ovn
    static method_2482: () => number;

    // 858 obf: bootstrap.bwq._ovo
    static method_2483: () => number;

    // 858 obf: bootstrap.bwq._ovq
    static method_2419: (arg0: number, arg1: number, arg2: unknown) => void;

    // 858 obf: bootstrap.bwq._ovr
    static method_2420: () => { texture: unknown; width: unknown; height: unknown; field_316: unknown; field_317: unknown };

    // 858 obf: bootstrap.bwq._ovt
    static method_1811: (
        arg0: {
            // 858 obf: bootstrap._hnl
            getHooks: () => { getOnOp: () => unknown };

            // 858 obf: bootstrap._gek
            method_1499: () => number;

            // 858 obf: bootstrap._hnn
            method_1541: () => unknown;

            // 858 obf: bootstrap._hnp
            method_1542: () => number;

            // 858 obf: bootstrap._hog
            method_1550: () => number;

            // 858 obf: bootstrap._hjd
            getParentLayer$0: () => number;

            // 858 obf: bootstrap._hje
            getStaticID: () => number;

            // 858 obf: bootstrap._hlw
            method_1515: () => ServerActiveProperties | undefined;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: string
    ) => undefined;

    // 858 obf: bootstrap.bwq._ovv
    static method_1791: (
        arg0: {
            // 858 obf: bootstrap._hmt
            method_1529: () => unknown;

            // 858 obf: bootstrap._hjd
            getParentLayer$0: () => number;

            // 858 obf: bootstrap._hje
            getStaticID: () => number;

            // 858 obf: bootstrap._hlw
            method_1515: () => unknown;
        },
        arg1: number,
        arg2: number,
        arg3: { getDisableClientPredictionsRollback: () => unknown } | null
    ) => undefined;

    // 858 obf: bootstrap.bwq._ovw
    static resumePauseButton: () => undefined;

    // 858 obf: bootstrap.bwq._ovy
    static method_2484: () => void;
}

// 858 obf: bootstrap.bwq.aj
method_3793 = InterfaceManager.resetInterfaceAnimations;

// 858 obf: bootstrap.bwq.ag
method_3794 = (
    arg0:
        | {
              // 858 obf: bootstrap._hja
              getInterfaceID: () => number;

              // 858 obf: bootstrap._hjg
              getCombinedID: () => number;
          }
        | undefined,
    arg1: boolean,
    arg2: boolean
): void => {
    const var1 = arg0!.getInterfaceID();
    const var2 = arg0!.getCombinedID();
    field_4385[var2] = undefined;
    if (arg1) {
        field_4365.method_1933(var1, field_4366);
    }
    method_3795(var1);
    field_4361.miniMenu.method_2442(var1);
    if (!arg2 && field_4383 !== -1) {
        method_3802(field_4383, 1);
    }
    for (const var3 in field_4385) {
        const var4 = field_4385[var3];
        if (var4 !== undefined && (var4 as { method_2193: () => number }).method_2193() === 3) {
            const var5 = (var4 as { getCombinedID: () => unknown }).getCombinedID();
            if ((var5 as number) >>> 16 === var1) {
                method_3794(var4, true, arg2);
            }
        }
    }
};
// 858 obf: bootstrap.bwq._oum
InterfaceManager.closeSubInterface = method_3794;

// 858 obf: bootstrap.bwq._oun
InterfaceManager.method_2475 = (arg0: SubInterface, arg1: number): void => {
    delete field_4385[arg0.getCombinedID()];
    (field_4385[arg1] as SubInterface | undefined) = arg0;
    arg0.method_2192(arg1);
    if (field_4383 !== -1) {
        method_3802(field_4383, 1);
    }
};

// 858 obf: bootstrap.bwq.ad
const method_3823 = () => {
    const var1 = field_4361.connectionManager.getConnection();
    if (var1 === undefined) {
        return;
    }
    const var2 = var1.createGameMessage(ClientProt.CLOSE_MODAL);
    (var1.sendClientMessage as ((arg0: typeof var2) => void) & typeof var1.sendClientMessage)(var2);
    for (const var3 in field_4385) {
        const var4 = field_4385[var3];
        if (var4 !== undefined && (var4 as { method_2193: () => number }).method_2193() === 0) {
            method_3794(var4, true, true);
        }
    }
    field_4387 = null;
};
// 858 obf: bootstrap.bwq._oup
InterfaceManager.closeModalInterfaces = method_3823;

// 858 obf: bootstrap.bwq.ab
const method_3824 = (
    arg0:
        | {
              // 858 obf: bootstrap._hjf
              getLayerID: () => unknown;

              // 858 obf: bootstrap._hja
              getInterfaceID: () => unknown;
          }
        | undefined,
    arg1: {
        // 858 obf: bootstrap._lij
        getStaticComponent: (arg0: unknown) => unknown;

        // 858 obf: bootstrap._lis
        getDisableClientPredictionsRollback: () => unknown;
    }
) => {
    if (arg0!.getLayerID() !== -1) {
        return arg1.getStaticComponent(arg0!.getLayerID());
    }
    if (!arg1.getDisableClientPredictionsRollback()) {
        for (const var1 in field_4385) {
            const var2 = field_4385[var1];
            if (var2 !== undefined && (var2 as { getInterfaceID: () => unknown }).getInterfaceID() === arg0!.getInterfaceID()) {
                return (
                    field_4365.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_4365.getStaticComponent>) &
                        typeof field_4365.getStaticComponent
                )((var2 as { getCombinedID: () => unknown }).getCombinedID());
            }
        }
    }
    return undefined;
};
// 858 obf: bootstrap.bwq._our
InterfaceManager.getParentLayer$1 = method_3824;

// 858 obf: bootstrap.bwq.Y
const method_3825 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
    let var1: ServerActiveProperties | undefined;

    for (let var2 = arg1; var2 <= arg2; var2++) {
        let var3 = arg3;
        let var4 = arg4;
        const var5 = field_4386[arg0];

        if (var5 !== undefined) {
            var1 = var5[var2];
        }
        if (var1 === undefined) {
            if (var2 === -1) {
                const var6 = field_4365.getStaticComponent(arg0);
                if (var6 === null) {
                    throw new Error('1536 ');
                }
                if (var3 === undefined) {
                    var3 = (var6 as typeof var6 & { method_1515: () => { getEventField: () => number } }).method_1515().getEventField();
                }
                if (var4 === undefined) {
                    var4 = (var6 as typeof var6 & { method_1515: () => { method_1485: () => number } }).method_1515().method_1485();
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
                var4 = var1.method_1485();
            }
        }
        if (field_4386[arg0] === undefined) {
            (field_4386[arg0] as ServerActiveProperties[] | Record<number, ServerActiveProperties> | undefined) = {};
        }
        field_4386[arg0]![var2] = new ServerActiveProperties({
            eventField: var3,
            field_1526: var4
        });
    }
};
// 858 obf: bootstrap.bwq._ous
InterfaceManager.method_2476 = method_3825;

// 858 obf: bootstrap.bwq.g
const method_3826 = (
    arg0:
        | {
              // 858 obf: bootstrap._hjd
              getParentLayer$0: () => number;

              // 858 obf: bootstrap._hje
              getStaticID: () => number;

              // 858 obf: bootstrap._hlw
              method_1515: () => unknown;
          }
        | undefined
) => {
    const var1 = field_4386[arg0!.getParentLayer$0()];
    if (var1 !== undefined && var1[arg0!.getStaticID()] !== undefined) {
        return var1[arg0!.getStaticID()];
    } else {
        return arg0!.method_1515();
    }
};
// 858 obf: bootstrap.bwq._hlw
InterfaceManager.method_1515 = method_3826;

// 858 obf: bootstrap.bwq.aV
method_3795 = (arg0: number): void => {
    for (const var1 in field_4386) {
        if (((+var1 >> 16) & 65535) === arg0) {
            field_4386[var1] = undefined;
        }
    }
};

// 858 obf: bootstrap.bwq._ouv
InterfaceManager.method_2477 = (
    arg0: {
        // 858 obf: bootstrap._hnl
        getHooks: () => { getOnOp: () => unknown };

        // 858 obf: bootstrap._hmm
        method_1525: (arg0: unknown) => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => number;

        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hlw
        method_1515: () => unknown;
    },
    arg1: unknown
) => {
    const var1 = arg0.getHooks();
    if (!(method_3826(arg0) as { method_1488: (arg0: unknown) => unknown }).method_1488(arg1) && var1 !== undefined && var1.getOnOp() === null) {
        return -1;
    } else {
        return arg0.method_1525(arg1);
    }
};

// 858 obf: bootstrap.bwq._ouw
InterfaceManager.method_2478 = (arg0: {
    // 858 obf: bootstrap._hnh
    method_1537: () => string;

    // 858 obf: bootstrap._hjd
    getParentLayer$0: () => number;

    // 858 obf: bootstrap._hje
    getStaticID: () => number;

    // 858 obf: bootstrap._hlw
    method_1515: () => ServerActiveProperties | undefined;
}) => {
    const var1 = method_3826(arg0);
    if ((var1 as { method_1490: () => number }).method_1490() === 0) {
        return null;
    }
    const var2 = arg0.method_1537();
    if (var2 === null || var2.trim().length === 0) {
        return null;
    }
    return var2;
};
// 858 obf: bootstrap.bwq.V
const method_3827 = InterfaceManager.method_2478;

// 858 obf: bootstrap.bwq.aw
method_3796 = (arg0: boolean): void => {
    field_4381 = field_4361.field_33.getCanvasWidth() as number;
    field_4382 = field_4361.field_33.getCanvasHeight() as number;
    method_3797(field_4384, field_4381, field_4382, arg0);
    if (field_4384!.getInterfaceID() === (field_4361.field_1434.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { getLobbyInterface: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => unknown }).getLoginInterface()) {
        (fitLoginBackground as ((arg0: typeof field_4384, arg1: number, arg2: number) => void) & typeof fitLoginBackground)(
            field_4384,
            field_4381,
            field_4382
        );
    }
};

// 858 obf: bootstrap.bwq.C
method_3797 = (
    arg0: {
        // 858 obf: bootstrap._lin
        getTopLevelComponents: () => unknown;
    } | null,
    arg1: number,
    arg2: number,
    arg3: boolean
): void => {
    method_3798(
        arg0!.getTopLevelComponents() as {
            method_33: () => number;
            getCurrentWidth: () => number;
            getScrollWidth: () => number;
            getCurrentHeight: () => number;
            getScrollHeight: () => number;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            getDynamicChildrenWithOptionalRenderOrder: () => unknown;
            getParentLayer$0: () => number;
        }[],
        arg1,
        arg2,
        arg3
    );
};

// 858 obf: bootstrap.bwq.U
const method_3828 = (
    arg0: {
        // 858 obf: bootstrap._hku
        getCurrentWidth: () => number;

        // 858 obf: bootstrap._kmf
        getScrollWidth: () => number;

        // 858 obf: bootstrap._hky
        getCurrentHeight: () => number;

        // 858 obf: bootstrap._kmh
        getScrollHeight: () => number;

        // 858 obf: bootstrap._kmo
        getStaticChildrenWithOptionalRenderOrder: () => unknown;

        // 858 obf: bootstrap._kmv
        getDynamicChildrenWithOptionalRenderOrder: () => unknown;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => number;
    },
    arg1: boolean
): void => {
    let var1 = arg0.getCurrentWidth();
    const var2 = arg0.getScrollWidth();
    if (var2 !== 0) {
        var1 = var2;
    }
    let var3 = arg0.getCurrentHeight();
    const var4 = arg0.getScrollHeight();
    if (var4 !== 0) {
        var3 = var4;
    }
    const var5 = arg0.getStaticChildrenWithOptionalRenderOrder();
    if (var5 !== null) {
        method_3798(
            var5 as {
                method_33: () => number;
                getCurrentWidth: () => number;
                getScrollWidth: () => number;
                getCurrentHeight: () => number;
                getScrollHeight: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                getDynamicChildrenWithOptionalRenderOrder: () => unknown;
                getParentLayer$0: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var6 = arg0.getDynamicChildrenWithOptionalRenderOrder();
    if (var6 !== null) {
        method_3798(
            var6 as {
                method_33: () => number;
                getCurrentWidth: () => number;
                getScrollWidth: () => number;
                getCurrentHeight: () => number;
                getScrollHeight: () => number;
                getStaticChildrenWithOptionalRenderOrder: () => unknown;
                getDynamicChildrenWithOptionalRenderOrder: () => unknown;
                getParentLayer$0: () => number;
            }[],
            var1,
            var3,
            arg1
        );
    }
    const var7 = field_4385[arg0.getParentLayer$0()];
    if (var7 !== undefined) {
        const var8 = (
            field_4365.getInterface as ((arg0: unknown, arg1: boolean) => { destroy: (arg0: unknown) => void } | null) &
                typeof field_4365.getInterface
        )((var7 as { getInterfaceID: () => unknown }).getInterfaceID(), false);
        if (var8 !== null) {
            (method_3797 as ((arg0: typeof var8, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_3797)(
                var8,
                var1,
                var3,
                arg1
            );
        }
    }
    if (arg0 === field_4392) {
        for (let var9 = field_4361.playerList.getFirst(); var9 !== undefined; var9 = field_4361.playerList.getNext()) {
            if ((var9 as typeof var9 & { method_1922: () => unknown }).method_1922()) {
                const var10: unknown = (var9 as typeof var9 & { method_1923: () => unknown }).method_1923();
                method_3797(
                    var10 as {
                        // 858 obf: bootstrap._lin
                        getTopLevelComponents: () => unknown;
                    } | null,
                    var1,
                    var3,
                    arg1
                );
            }
        }
        for (let var11 = field_4361.npcList.getFirst(); var11 !== undefined; var11 = field_4361.npcList.getNext()) {
            if ((var11 as typeof var11 & { method_1922: () => unknown }).method_1922()) {
                const var12: unknown = (var11 as typeof var11 & { method_1923: () => unknown }).method_1923();
                method_3797(
                    var12 as {
                        // 858 obf: bootstrap._lin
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
// 858 obf: bootstrap.bwq._oux
InterfaceManager.calculateLayerDimensions = method_3828;

// 858 obf: bootstrap.bwq.bt
method_3798 = (
    arg0: {
        method_33: () => number;
        getCurrentWidth: () => number;
        getScrollWidth: () => number;
        getCurrentHeight: () => number;
        getScrollHeight: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        getDynamicChildrenWithOptionalRenderOrder: () => unknown;
        getParentLayer$0: () => number;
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
        (method_3799 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: boolean) => void) & typeof method_3799)(
            var2,
            arg1,
            arg2,
            arg3
        );
        (method_3800 as ((arg0: typeof var2, arg1: number, arg2: number) => void) & typeof method_3800)(var2, arg1, arg2);
        if (var2.method_33() === ComponentType.LAYER) {
            method_3828(var2, arg3);
        }
    }
};

// 858 obf: bootstrap.bwq.T
const method_3829 = (
    arg0: {
        // 858 obf: bootstrap._hjf
        getLayerID: () => unknown;

        // 858 obf: bootstrap._hja
        getInterfaceID: () => unknown;

        // 858 obf: bootstrap._hku
        getCurrentWidth: () => unknown;

        // 858 obf: bootstrap._hky
        getCurrentHeight: () => unknown;

        // 858 obf: bootstrap._hjp
        getModeWidth: () => number;

        // 858 obf: bootstrap._hkw
        setCurrentWidth: (arg0: unknown) => void;

        // 858 obf: bootstrap._hkb
        getDataWidth: () => unknown;

        // 858 obf: bootstrap._hjs
        getModeHeight: () => number;

        // 858 obf: bootstrap._hla
        setCurrentHeight: (arg0: unknown) => void;

        // 858 obf: bootstrap._hkf
        getDataHeight: () => unknown;

        // 858 obf: bootstrap._hki
        method_1501: () => number;

        // 858 obf: bootstrap._hkl
        method_1503: () => number;

        // 858 obf: bootstrap.getAspectRatioheight
        getAspectRatioheight: () => number;

        // 858 obf: bootstrap._hnl
        getHooks: () => { getOnResize: () => unknown };

        // 858 obf: bootstrap._gek
        method_1499: () => unknown;

        // 858 obf: bootstrap._hjj
        getModeX: () => number;

        // 858 obf: bootstrap._hkp
        setCurrentX: (arg0: unknown) => void;

        // 858 obf: bootstrap._hju
        getDataX: () => unknown;

        // 858 obf: bootstrap._hjm
        getModeY: () => number;

        // 858 obf: bootstrap._hkt
        setCurrentY: (arg0: unknown) => void;

        // 858 obf: bootstrap._hjy
        getDataY: () => unknown;
    },
    arg1: {
        // 858 obf: bootstrap._lij
        getStaticComponent: (arg0: unknown) => unknown;

        // 858 obf: bootstrap._lis
        getDisableClientPredictionsRollback: () => unknown;
    }
): void => {
    const var1 = method_3824(arg0, arg1);
    let var2: number;
    let var3: number;
    if (var1 === null || var1 === undefined) {
        var2 = field_4361.field_33.getCanvasWidth() as number;
        var3 = field_4361.field_33.getCanvasHeight() as number;
    } else {
        var2 = (var1 as typeof var1 & { getCurrentWidth: () => number }).getCurrentWidth();
        var3 = (var1 as typeof var1 & { getCurrentHeight: () => number }).getCurrentHeight();
    }
    method_3799(arg0, var2, var3, false);
    (method_3800 as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof method_3800)(arg0, var2, var3);
};
// 858 obf: bootstrap.bwq._ouz
InterfaceManager.updateComponentDimensions = method_3829;

// 858 obf: bootstrap.bwq.S
method_3799 = (arg0, arg1: number, arg2: number, arg3: boolean): void => {
    const var1 = arg0.getCurrentWidth();
    const var2 = arg0.getCurrentHeight();
    const var3 = arg0.getModeWidth();
    if (var3 === ComponentSizeMode.ABSOLUTE) {
        arg0.setCurrentWidth(arg0.getDataWidth());
    } else if (var3 === ComponentSizeMode.MINUS) {
        arg0.setCurrentWidth(arg1 - (arg0.getDataWidth() as number));
    } else if (var3 === ComponentSizeMode.PROPORTION) {
        arg0.setCurrentWidth((arg1 * (arg0.getDataWidth() as number)) >> 14);
    }

    const var4 = arg0.getModeHeight();
    if (var4 === ComponentSizeMode.ABSOLUTE) {
        arg0.setCurrentHeight(arg0.getDataHeight());
    } else if (var4 === ComponentSizeMode.MINUS) {
        arg0.setCurrentHeight(arg2 - (arg0.getDataHeight() as number));
    } else if (var4 === ComponentSizeMode.PROPORTION) {
        arg0.setCurrentHeight((arg2 * (arg0.getDataHeight() as number)) >> 14);
    }

    if (var3 === ComponentSizeMode.ASPECTRATIO) {
        arg0.setCurrentWidth(((arg0.getCurrentHeight() as number) * arg0.method_1501()) / arg0.method_1503());
    }
    if (var4 === ComponentSizeMode.ASPECTRATIO) {
        arg0.setCurrentHeight(((arg0.getCurrentWidth() as number) * arg0.getAspectRatioheight()) / arg0.method_1501());
    }
    const var5 = arg0.getHooks();
    if (arg3 && var5 !== undefined && var5.getOnResize() !== null && (var1 !== arg0.getCurrentWidth() || var2 !== arg0.getCurrentHeight())) {
        const var6 = HookRequest(var5.getOnResize(), arg0.method_1499() as number, arg0);
        field_4395.method_975(var6);
    }
};

// 858 obf: bootstrap.bwq.b
method_3800 = (arg0, arg1: number, arg2: number): void => {
    const var1 = arg0.getModeX();
    if (var1 === ComponentPositionMode.field_2005) {
        arg0.setCurrentX(arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_2006) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_2007) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - arg0.getDataX());
    } else if (var1 === ComponentPositionMode.field_2008) {
        arg0.setCurrentX((arg1 * arg0.getDataX()) >> 14);
    } else if (var1 === ComponentPositionMode.field_2009) {
        arg0.setCurrentX((arg1 - arg0.getCurrentWidth()) / 2 + ((arg1 * arg0.getDataX()) >> 14));
    } else if (var1 === ComponentPositionMode.field_2010) {
        arg0.setCurrentX(arg1 - arg0.getCurrentWidth() - ((arg1 * arg0.getDataX()) >> 14));
    }

    const var2 = arg0.getModeY();
    if (var2 === ComponentPositionMode.field_2005) {
        arg0.setCurrentY(arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_2006) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_2007) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - arg0.getDataY());
    } else if (var2 === ComponentPositionMode.field_2008) {
        arg0.setCurrentY((arg2 * arg0.getDataY()) >> 14);
    } else if (var2 === ComponentPositionMode.field_2009) {
        arg0.setCurrentY((arg2 - arg0.getCurrentHeight()) / 2 + ((arg2 * arg0.getDataY()) >> 14));
    } else if (var2 === ComponentPositionMode.field_2010) {
        arg0.setCurrentY(arg2 - arg0.getCurrentHeight() - ((arg2 * arg0.getDataY()) >> 14));
    }
};

// 858 obf: bootstrap.bwq.h
method_3801 = (): void => {
    while (true) {
        const var1 = field_4396.method_976() as {
            // 858 obf: bootstrap._khc
            method_2198: () => unknown;

            // 858 obf: bootstrap._khe
            method_2199: () => { getStaticID: () => number; getCombinedID: () => unknown };
        };
        if (var1 === undefined) {
            break;
        } else {
            method_3830(var1);
        }
    }
    while (true) {
        const var2 = field_4397.method_976() as {
            // 858 obf: bootstrap._khc
            method_2198: () => unknown;

            // 858 obf: bootstrap._khe
            method_2199: () => { getStaticID: () => number; getCombinedID: () => unknown };
        };
        if (var2 === undefined) {
            break;
        } else {
            method_3830(var2);
        }
    }
    while (true) {
        const var3 = field_4395.method_976() as {
            // 858 obf: bootstrap._khc
            method_2198: () => unknown;

            // 858 obf: bootstrap._khe
            method_2199: () => { getStaticID: () => number; getCombinedID: () => unknown };
        };
        if (var3 === undefined) {
            break;
        } else {
            method_3830(var3);
        }
    }
};

// 858 obf: bootstrap.bwq.R
const method_3830 = (arg0: {
    // 858 obf: bootstrap._khc
    method_2198: () => unknown;

    // 858 obf: bootstrap._khe
    method_2199: () => { getStaticID: () => number; getCombinedID: () => unknown };
}) => {
    if (arg0.method_2198()) {
        return;
    }
    const var1 = arg0.method_2199();
    const var2 = var1.getStaticID();
    if (var2 >= 0) {
        const var3 = (
            field_4365.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_4365.getStaticComponent>) &
                typeof field_4365.getStaticComponent
        )(var1.getCombinedID());
        let var4: unknown[] | null = null;
        if (var3 !== null) {
            var4 = (var3 as typeof var3 & { method_1686: () => unknown[] | null }).method_1686();
        }
        if (var3 === null || var4 === null || var2 >= var4.length || var4[var2] !== var1) {
            return;
        }
    }
    field_4361.scriptRunner.method_2440(arg0);
};

// 858 obf: bootstrap.bwq.bq
method_3802 = (arg0: number, arg1: number) => {
    const var1 = field_4365.getInterface(arg0, false, method_3821);
    if (var1 === null) {
        throw new Error('1537 ' + arg0);
    } else {
        method_3803(
            (
                var1 as typeof var1 & {
                    method_1685: () => {
                        method_33: () => number;
                        getDynamicChildrenWithOptionalRenderOrder: () => unknown;
                        getParentLayer$0: () => number;
                        getHooks: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
                        method_1499: () => unknown;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[];
                }
            ).method_1685(),
            arg1
        );
        return true;
    }
};

// 858 obf: bootstrap.bwq._ovb
InterfaceManager.method_2479 = (arg0: number): void => {
    if (field_4383 !== -1) {
        method_3802(field_4383, arg0);
    }
};

// 858 obf: bootstrap.bwq.au
method_3803 = (
    arg0: {
        method_33: () => number;
        getDynamicChildrenWithOptionalRenderOrder: () => unknown;
        getParentLayer$0: () => number;
        getHooks: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
        method_1499: () => unknown;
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
        if (var2.method_33() === ComponentType.LAYER) {
            if (var2.getDynamicChildrenWithOptionalRenderOrder() !== null) {
                method_3803(
                    var2.getDynamicChildrenWithOptionalRenderOrder() as {
                        method_33: () => number;
                        getDynamicChildrenWithOptionalRenderOrder: () => unknown;
                        getParentLayer$0: () => number;
                        getHooks: () => { getOnDialogAbort: () => unknown; getOnSubChange: () => unknown };
                        method_1499: () => unknown;
                        getStaticID: () => number;
                        getParentLayerID: () => unknown;
                    }[],
                    arg1
                );
            }
            const var3 = field_4385[var2.getParentLayer$0()];
            if (var3 !== undefined && (var3 as { method_699: () => unknown }).method_699()) {
                method_3802((var3 as { getInterfaceID: () => number }).getInterfaceID(), arg1);
            }
        }
        const var4 = var2.getHooks();
        if (arg1 === 0 && var4 !== undefined && var4.getOnDialogAbort() !== null) {
            const var5: HookRequest = new (
                HookRequest as typeof HookRequest & (new (arg0: unknown, arg1: unknown, arg2: unknown) => HookRequest)
            )(var4.getOnDialogAbort(), var2.method_1499(), var2);
            field_4361.scriptRunner.method_2440(var5);
        }
        if (arg1 === 1 && var4 !== undefined && var4.getOnSubChange() !== null) {
            const var6 = var2.getStaticID();
            if (var6 >= 0) {
                const var7 = (
                    field_4365.getStaticComponent as ((arg0: unknown) => ReturnType<typeof field_4365.getStaticComponent>) &
                        typeof field_4365.getStaticComponent
                )(var2.getParentLayerID());
                if (var7 === null || (var7 as typeof var7 & { method_1686: () => unknown }).method_1686() === null || var6 >= (var7 as typeof var7 & { method_1686: () => { length: number } }).method_1686().length || (var7 as typeof var7 & { method_1686: () => unknown[] }).method_1686()[var6] !== var2) {
                    continue;
                }
            }
            const var8: HookRequest = new (
                HookRequest as typeof HookRequest & (new (arg0: unknown, arg1: unknown, arg2: unknown) => HookRequest)
            )(var4.getOnSubChange(), var2.method_1499(), var2);
            field_4361.scriptRunner.method_2440(var8);
        }
    }
};

// 858 obf: bootstrap.bwq._ovd
InterfaceManager.method_1795 = (arg0, arg1?: unknown) => {
    if (arg0 === null) {
        return;
    }
    const var1 = arg0.getHooks();
    if (var1 !== undefined && var1.getOnTargetEnter() !== null) {
        const var2 = HookRequest(var1.getOnTargetEnter(), arg0.method_1499(), arg0);
        field_4395.method_975(var2);
    }
    const var3 = method_3826(arg0);
    field_4398 = true;
    field_4404 = arg0.getParentLayer$0();
    field_4405 = arg0.getStaticID();
    field_4399 = (var3 as { method_1490: () => number }).method_1490();
    field_4400 = (var3 as { method_1485: () => number }).method_1485();
    field_4406 = arg0.method_1550();
    field_4403 = arg0.method_1508();
    field_4401 = method_3827(arg0);
    if (field_4401 === null) {
        field_4401 = 'Null';
    }
    if (arg1 !== undefined) {
        field_4402 = arg1;
    }
    field_4410 = arg0.method_1510();
};
// 858 obf: bootstrap.bwq.P
const method_3831 = InterfaceManager.method_1795;

// 858 obf: bootstrap.bwq._ove
InterfaceManager.method_1794 = () => {
    if (!field_4398) {
        return;
    }
    const var1 = (
        field_4365.method_1606 as ((arg0: typeof field_4404, arg1: typeof field_4405) => null | undefined) & typeof field_4365.method_1606
    )(field_4404, field_4405);
    if (var1 !== null) {
        const var2 = (var1! as { getHooks: () => unknown }).getHooks();
        if (var2 !== undefined && (var2 as typeof var2 & { getOnTargetLeave: () => unknown }).getOnTargetLeave() !== null) {
            const var3 = HookRequest(
                (var2 as typeof var2 & { getOnTargetLeave: () => unknown }).getOnTargetLeave(),
                (var1! as { method_1499: () => number }).method_1499(),
                var1
            );
            field_4395.method_975(var3);
        }
    }
    field_4406 = -1;
    field_4410 = -1;
    field_4398 = false;
};
// 858 obf: bootstrap.bwq.O
method_3804 = InterfaceManager.method_1794;

// 858 obf: bootstrap.bwq.u
method_3805 = () => {
    if (field_4384 === null) {
        return;
    }
    let var1 = Mouse.method_856();
    const var2 = Mouse.method_857();
    if (var2 !== undefined) {
        var1 = (var2 as { position: { x: number; y: number } }).position;
    }
    if (ComponentDrag.method_1606() !== null && ComponentDrag.method_1630()) {
        ComponentDrag.method_1612([0, 0], [field_4361.field_33.getCanvasWidth(), field_4361.field_33.getCanvasHeight()]);
    }
    ComponentDrag.method_1611(null);
    ComponentDrag.method_1623(false);
    if (ComponentDrag.method_1630()) {
        ComponentDrag.method_1625(true);
    } else {
        ComponentDrag.method_1625(false);
    }
    (
        method_3806 as ((
            arg0: typeof field_4384,
            arg1: unknown,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: unknown,
            arg7: unknown,
            arg8: typeof var1
        ) => void) &
            typeof method_3806
    )(
        field_4384,
        field_4384.getTopLevelComponents(),
        0,
        0,
        0,
        0,
        field_4361.field_33.getCanvasWidth(),
        field_4361.field_33.getCanvasHeight(),
        var1
    );
};

// 858 obf: bootstrap.bwq.I
const method_3832 = (
    arg0: {
        // 858 obf: bootstrap._lis
        getDisableClientPredictionsRollback: () => unknown;
    } | null,
    arg1: {
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        getDynamicChildrenWithOptionalRenderOrder: () => unknown;
        getParentLayer$0: () => number;
    },
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap.y
        y: number;
    },
    arg9?: boolean
): void => {
    const var1 = arg1.getStaticChildrenWithOptionalRenderOrder();
    if (var1 !== null) {
        (
            method_3806 as ((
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
                typeof method_3806
        )(arg0, var1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var2 = arg1.getDynamicChildrenWithOptionalRenderOrder();
    if (var2 !== null) {
        (
            method_3806 as ((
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
                typeof method_3806
        )(arg0, var2, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
    }
    const var3 = field_4385[arg1.getParentLayer$0()];
    if (var3 !== undefined && (var3 as { method_699: () => unknown }).method_699()) {
        const var4 = (
            field_4365.getInterface as ((arg0: unknown) => { destroy: (arg0: unknown) => void } | null) & typeof field_4365.getInterface
        )((var3 as { getInterfaceID: () => unknown }).getInterfaceID());
        (var3 as { method_2195: () => void }).method_2195();
        (
            method_3806 as ((
                arg0: {
                    // 858 obf: bootstrap._lis
                    getDisableClientPredictionsRollback: () => unknown;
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
                typeof method_3806
        )(
            var4 as {
                // 858 obf: bootstrap._lis
                getDisableClientPredictionsRollback: () => unknown;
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

// 858 obf: bootstrap.bwq.e
const method_3833 = (arg0: {
    // 858 obf: bootstrap._hjh
    getClientCode: () => number;

    // 858 obf: bootstrap._cal
    isHidden: () => boolean;
}): boolean => {
    if (arg0.getClientCode() === ComponentClientCode.CLIENTCODE_DEBUG) {
        return arg0.isHidden() || !field_4361.debugOverlay.method_2438();
    }
    return arg0.isHidden();
};
// 858 obf: bootstrap.bwq._cal
InterfaceManager.isHidden = method_3833;

// 858 obf: bootstrap.bwq.N
method_3806 = (
    arg0: {
        // 858 obf: bootstrap._lis
        getDisableClientPredictionsRollback: () => unknown;
    } | null,
    arg1: {
        method_33: () => number;
        getClientCode: () => unknown;
        method_1539: () => unknown;
        method_1463: () => boolean;
        getCurrentX: () => number;
        getCurrentY: () => number;
        getCurrentWidth: () => number;
        getCurrentHeight: () => number;
        opKeyEnabled: () => unknown;
        method_1570: () => boolean;
        getAlpha: () => number;
        method_1579: () => number;
        method_1550: () => number;
        method_1559: () => unknown;
        method_1557: () => number;
        method_1512: () => unknown;
        method_1506: () => number;
        updateContent: (
            arg0: {
                getInterfaceDrawCycle: () => unknown;
                method_1925: () => InterfaceList;
                method_1681: () => typeof ComponentPool;
                method_2444: () => number;
                method_2445: () => unknown[];
                method_666: () => number;
                method_2446: () => unknown[];
                method_2447: () => number;
                method_2448: () => void;
                method_849: () => number;
                method_2449: () => unknown[];
                method_2435: (arg0: boolean) => void;
                method_2433: () => boolean;
                method_2431: (arg0: boolean) => void;
                method_2434: () => boolean;
                method_1792: () => number;
                method_2450: () => boolean;
                method_1793: () => unknown;
                method_2210: (arg0: number) => undefined;
                method_1683: () => unknown;
                method_1684: (arg0: { getStaticID: unknown; getParentLayer$0: unknown }) => void;
                method_2429: (arg0: { pack: unknown }) => void;
                method_2432: () => unknown;
                method_2430: (arg0: boolean) => void;
                method_2451: () => void;
                method_2409: () => boolean;
                method_2415: () => boolean;
                method_2452: (arg0: boolean) => void;
                method_1789: () => unknown;
                method_2423: (arg0: unknown) => void;
                method_2424: () => { x: unknown; y: unknown; w: unknown; h: unknown };
                method_2422: () => boolean;
                method_1790: (arg0: boolean) => void;
                method_2212: (arg0: unknown) => void;
                method_2213: () => boolean;
                method_2410: () => number;
                method_2453: () => number;
                method_2454: () => string | null;
                method_2455: (arg0: string | null) => void;
                method_2456: () => null;
                method_2457: (arg0: unknown) => void;
                method_2458: () => number;
                method_2459: () => unknown;
                method_2460: () => unknown;
                method_2461: () => number;
                method_2462: (arg0: number) => void;
                method_2463: (arg0: number) => void;
                method_2464: (arg0: number) => void;
                method_2465: () => number;
                method_2466: () => number;
                method_2467: (arg0: number) => void;
                method_2211: () => number;
                method_2468: (arg0: { method_2358: unknown; method_2360: unknown }) => void;
                method_2469: () => undefined;
                method_2470: () => undefined;
                method_2471: (arg0: boolean) => void;
                method_2472: () => boolean;
                method_7: (arg0: {
                    getOptions: unknown;
                    method_2437: unknown;
                    configProvider: unknown;
                    js5ResourceProvider: unknown;
                    field_33: unknown;
                    transmissionManager: unknown;
                    field_1434: unknown;
                    clientParameters: unknown;
                    console: unknown;
                    debugOverlay: unknown;
                    getMainState: unknown;
                    field_2011: unknown;
                    npcList: unknown;
                    scriptRunner: unknown;
                    miniMenu: unknown;
                    clientScriptHelpers: unknown;
                    mainLogicManager: unknown;
                    connectionManager: unknown;
                    playerList: unknown;
                }) => void;
                changeMainState: (arg0: number, arg1: number) => void;
                mainLogic: () => undefined;
                mainDraw: (arg0: unknown) => void;
                openTopLevelInterface: (arg0: number) => void;
                method_2473: () => void;
                method_1682: (arg0: unknown) => void;
                method_2474: () => void;
                resetInterfaceAnimations: (arg0: number) => undefined;
                openSubInterface: (arg0: { getCombinedID: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                closeSubInterface: (
                    arg0: { getInterfaceID: unknown; getCombinedID: unknown } | undefined,
                    arg1: boolean,
                    arg2: boolean
                ) => void;
                method_2475: (arg0: { getCombinedID: unknown; method_2192: unknown }, arg1: number) => void;
                closeModalInterfaces: () => undefined;
                getParentLayer$1: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; getDisableClientPredictionsRollback: unknown }
                ) => undefined;
                method_2476: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1515: (
                    arg0: { getParentLayer$0: unknown; getStaticID: unknown; method_1515: unknown } | undefined
                ) => ServerActiveProperties;
                method_2477: (
                    arg0: {
                        getHooks: unknown;
                        method_1525: unknown;
                        getParentLayer$0: unknown;
                        getStaticID: unknown;
                        method_1515: unknown;
                    },
                    arg1: unknown
                ) => number;
                method_2478: (arg0: {
                    method_1537: unknown;
                    getParentLayer$0: unknown;
                    getStaticID: unknown;
                    method_1515: unknown;
                }) => string | null;
                calculateLayerDimensions: (
                    arg0: {
                        getCurrentWidth: unknown;
                        getScrollWidth: unknown;
                        getCurrentHeight: unknown;
                        getScrollHeight: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        getDynamicChildrenWithOptionalRenderOrder: unknown;
                        getParentLayer$0: unknown;
                    },
                    arg1: boolean
                ) => void;
                updateComponentDimensions: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        getModeWidth: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        getModeHeight: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_1501: unknown;
                        method_1503: unknown;
                        getAspectRatioheight: unknown;
                        getHooks: unknown;
                        method_1499: unknown;
                        getModeX: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        getModeY: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; getDisableClientPredictionsRollback: unknown }
                ) => void;
                method_2479: (arg0: number) => void;
                method_1795: (
                    arg0: {
                        getHooks: unknown;
                        method_1499: unknown;
                        getParentLayer$0: unknown;
                        getStaticID: unknown;
                        method_1550: unknown;
                        method_1508: unknown;
                        method_1510: unknown;
                        method_1515: unknown;
                        method_1537: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_1794: () => undefined;
                isHidden: (arg0: { getClientCode: unknown; isHidden: unknown }) => boolean;
                updateInterface: (
                    arg0: { getDisableClientPredictionsRollback: unknown } | null,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_2480: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                drawSubInterface: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                drawComponentList: (
                    arg0: unknown[],
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2481: () => unknown;
                method_2482: () => number;
                method_2483: () => number;
                method_2419: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2420: () => { texture: unknown; width: unknown; height: unknown; field_316: unknown; field_317: unknown };
                method_1811: (
                    arg0: {
                        getHooks: unknown;
                        method_1499: unknown;
                        method_1541: unknown;
                        method_1542: unknown;
                        method_1550: unknown;
                        getParentLayer$0: unknown;
                        getStaticID: unknown;
                        method_1515: unknown;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_1791: (
                    arg0: { method_1529: unknown; getParentLayer$0: unknown; getStaticID: unknown; method_1515: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                resumePauseButton: () => undefined;
                method_2484: () => void;
            },
            arg1: {
                getOptions: () => { field_1061: unknown };
                method_2437: () => unknown;
                configProvider: { getConfigType: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_33: {
                    field_930: { method_486: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    enableDepth: () => unknown;
                    pushClipping: () => unknown;
                    setSubClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    clipRectWidth: number;
                    clipRectHeight: number;
                    popClipping: () => unknown;
                    pushViewportClipping: () => unknown;
                    method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    popViewportClipping: () => unknown;
                };
                transmissionManager: typeof TransmissionManager;
                field_1434: typeof GameStateManager;
                clientParameters: { LANG: { value: unknown } };
                console: typeof RS2ClientConsole;
                debugOverlay: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_2011: typeof EntityOverlay;
                npcList: typeof NPCList;
                scriptRunner: {
                    method_2439: () => number;
                    method_1928: (arg0: unknown) => unknown;
                    method_2440: (arg0: unknown) => unknown;
                };
                miniMenu: {
                    mainDraw: () => unknown;
                    method_2441: () => number;
                    method_2442: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    reset: () => unknown;
                    method_2443: (arg0: unknown) => unknown;
                    method_2426: (arg0: unknown) => unknown;
                };
                clientScriptHelpers: { method_1680: (arg0: unknown) => unknown };
                mainLogicManager: typeof MainLogicManager;
                connectionManager: { getConnection: () => unknown };
                playerList: typeof PlayerList;
            },
            arg2: number,
            arg3: number,
            arg4: boolean,
            arg5: {
                // 858 obf: bootstrap.x
                x: number;
                // 858 obf: bootstrap.y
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
        method_1552: () => number;
        method_1553: () => number;
        getStaticChildrenWithOptionalRenderOrder: () => unknown;
        getDynamicChildrenWithOptionalRenderOrder: () => unknown;
        getParentLayer$0: () => number;
        method_1516: () => {
            getOpKey: () => unknown[];
            getOpKeyRepeatCycle: () => unknown;
            getOpKeyDelay: () => Int32Array<ArrayBufferLike>;
            getOpKeyChar: () => unknown[];
            getOpKeyModifiers: () => unknown[];
            getOpKeyRate: () => unknown[];
            setOpKeyRepeatCycle: (arg0: Int32Array) => void;
        };
        getStaticID: () => number;
        method_1518: () => unknown;
        getHooks: () => { getOnTargetEnter: () => unknown };
        method_1499: () => unknown;
        method_1508: () => number;
        method_1510: () => number;
        method_1515: () => unknown;
        method_1537: () => string;
        method_1529: () => unknown;
        method_1541: () => unknown;
        method_1542: () => number;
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
        if ((method_3833 as ((arg0: typeof var2) => boolean) & typeof method_3833)(var2)) {
            continue;
        }
        const var3 = var2.method_33();
        const var4 = var2.getClientCode();
        const var5 =
            var2 === ComponentDrag.getLayer() ||
            var3 === ComponentType.LAYER ||
            var2.method_1539() ||
            var2.method_1463() ||
            (method_3826(var2) as { method_1486: () => unknown }).method_1486();
        if (!var5) {
            continue;
        }
        const var6 = arg2 + var2.getCurrentX();
        const var7 = arg3 + var2.getCurrentY();
        let var8 = var6 + var2.getCurrentWidth();
        let var9 = var7 + var2.getCurrentHeight();
        if (var3 === ComponentType.LINE) {
            var8++;
            var9++;
        }
        const var10 = var6 > arg4 ? var6 : arg4;
        const var11 = var7 > arg5 ? var7 : arg5;
        const var12 = var8 < arg6 ? var8 : arg6;
        const var13 = var9 < arg7 ? var9 : arg7;
        const var14 = !(var10 >= var12 || var11 >= var13);
        if (var2 === ComponentDrag.method_1606()) {
            ComponentDrag.method_1623(true);
            ComponentDrag.method_1616(var6, var7);
        }
        if (!var2.opKeyEnabled() && !var14) {
            continue;
        }
        let var15 = false;
        if (var3 === ComponentType.SPRITE) {
            var15 =
                var2.method_1570() &&
                var2.getAlpha() === 255 &&
                var2.method_1579() < 0 &&
                var2.method_1550() === -1 &&
                !var2.method_1559() &&
                var2.method_1557() === 0;
        }
        const var16 = arg8.x >= var10 && arg8.y >= var11 && arg8.x < var12 && arg8.y < var13;
        let var17 = false;
        if (var16) {
            if (var2.method_1512()) {
                for (let var18 = 0; var18 < field_4395.getLength(); var18++) {
                    const var19 = field_4395.getItem(var18);
                    if ((var19 as { method_2197: () => unknown }).method_2197()) {
                        (var19 as { cancel: () => void }).cancel();
                        (var19 as { method_2199: () => { getHooks: () => { method_1468: (arg0: boolean) => void } } })
                            .method_2199()
                            .getHooks()
                            .method_1468(false);
                    }
                }
                if (ComponentDrag.method_1606() !== null && ComponentDrag.method_1617() === 0) {
                    ComponentDrag.method_1608(null, null);
                    ComponentDrag.method_1609(null);
                }
                if (!field_4361.miniMenu.isOpen()) {
                    field_4361.miniMenu.reset();
                }
                field_4389 = false;
            }
            if (var15) {
            }
            if (!field_4398) {
                if (var2.method_1506() >= 0) {
                    field_4410 = var2.method_1506();
                } else if (var2.method_1512()) {
                    field_4410 = -1;
                }
            }
            if (!field_4361.miniMenu.isOpen() && !arg0!.getDisableClientPredictionsRollback()) {
                (field_4361.miniMenu.method_2443 as ((arg0: typeof var2) => void) & typeof field_4361.miniMenu.method_2443)(var2);
            }
            if (Mouse.method_854(Mouse.field_911)) {
                var17 = true;
            }
        }
        let var20 = false;
        const var21 = Mouse.method_857();
        if (var21 !== undefined) {
            if (var21.button === Mouse.field_911 && (var21 as { position: { x: number } }).position.x >= var10 && (var21 as { position: { y: number } }).position.y >= var11 && (var21 as { position: { x: number } }).position.x < var12 && (var21 as { position: { y: number } }).position.y < var13) {
                if (var15) {
                    var20 = true;
                } else {
                    var20 = true;
                }
            }
        }
        if (var2.opKeyEnabled() && !field_4361.console.isOpen()) {
            (method_3807 as ((arg0: typeof var2) => void) & typeof method_3807)(var2);
        }
        if (var20) {
            method_3814(var2, var21!.position.x - var6, var21!.position.y - var7, arg0);
        }
        if (var16 && ComponentDrag.method_1606() !== null && ComponentDrag.method_1606() !== var2) {
            if (var2.method_1512()) {
                ComponentDrag.method_1611(null);
            }
            if ((method_3826(var2) as { method_1492: () => unknown }).method_1492()) {
                ComponentDrag.method_1611(var2);
            }
        }
        if (var2 === ComponentDrag.getLayer()) {
            ComponentDrag.method_1625(true);
            ComponentDrag.method_1612([var6, var7], [var8, var9]);
        }
        (
            var2.updateContent as ((
                arg0: typeof InterfaceManager,
                arg1: typeof field_4361,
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
                typeof var2.updateContent
        )(InterfaceManager, field_4361, var6, var7, var16, arg8, var20, var17, arg2, arg3, arg4, arg5, arg6, arg7);
        if (var2.method_1539()) {
            (
                method_3808 as ((
                    arg0: typeof var2,
                    arg1: number,
                    arg2: number,
                    arg3: boolean,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: typeof var21
                ) => void) &
                    typeof method_3808
            )(var2, var6, var7, var20, var17, var16, var21);
        }
        if (var3 === ComponentType.LAYER) {
            const var22 = var6 - var2.method_1552();
            const var23 = var7 - var2.method_1553();
            method_3832(arg0, var2, var22, var23, var10, var11, var12, var13, arg8, var16);
        }
    }
};
// 858 obf: bootstrap.bwq._ovg
(InterfaceManager.updateInterface as typeof InterfaceManager.updateInterface | typeof method_3806) = method_3806;

// 858 obf: bootstrap.bwq.aN
method_3807 = (arg0) => {
    const var1 = arg0.method_1516();
    const var2 = var1.getOpKey();
    if (var2 === null) {
        return;
    }
    let var3 = var1.getOpKeyRepeatCycle();
    let var4 = var1.getOpKeyDelay();
    if (field_4371 > 0 || Keyboard.method_666() > 0) {
        const var5 = field_4361.field_1434.method_1634();
        const var6 = var1.getOpKeyChar();
        const var7 = var1.getOpKeyModifiers();
        const var8 = var1.getOpKeyRate();
        for (let var9 = 0; var9 < var2.length; var9++) {
            let var10 = false;
            let var11 = false;
            if (var6[var9] > 0) {
                for (let var12 = 0; var12 < field_4371; var12++) {
                    if (var6[var9] == field_4370[var12].keyChar) {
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
                                if (((var14 as number) & field_4378) !== 0 && (Keyboard.method_660() || Keyboard.method_661() || Keyboard.isLeftControlDown())) {
                                    continue _ivc;
                                }
                                if (((var14 as number) & field_4376) !== 0 && !Keyboard.method_661()) {
                                    continue _ivc;
                                }
                                if (((var14 as number) & field_4375) !== 0 && !Keyboard.isLeftControlDown()) {
                                    continue _ivc;
                                }
                                if (((var14 as number) & field_4377) !== 0 && !Keyboard.method_660()) {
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
                        method_3810 as ((
                            arg0_2: typeof arg0,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: string
                        ) => ReturnType<typeof method_3810>) &
                            typeof method_3810
                    )(arg0, arg0.getParentLayer$0(), arg0.getStaticID(), var9 + 1, '');
                } else if (var9 === 10) {
                    method_3804();
                    method_3831(arg0, arg0.method_1518());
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

// 858 obf: bootstrap.bwq.n
method_3808 = (arg0, arg1: number, arg2: number, arg3: boolean, arg4: boolean, arg5: boolean, arg6): void => {
    let var1: number | string;

    const var2 = arg0.getHooks();
    if (arg5 && field_4367 !== 0 && var2.getOnScrollWheel() !== null) {
        const var3: HookRequest = HookRequest(var2.getOnScrollWheel(), arg0.method_1499(), arg0, undefined, 0, field_4367, true);
        field_4395.method_975(var3);
    }
    if (ComponentDrag.method_1606() !== null) {
        arg3 = false;
        arg4 = false;
    } else if (field_4361.miniMenu.isOpen()) {
        arg3 = false;
        arg4 = false;
        arg5 = false;
    }

    if (var2.method_1465()) {
        if (!var2.method_1469() && arg3) {
            var2.method_1470(true);
            if (var2.getOnClick() !== null) {
                const var4: HookRequest = HookRequest(
                    var2.getOnClick(),
                    arg0.method_1499(),
                    arg0,
                    undefined,
                    arg6.position.x - arg1,
                    arg6.position.y - arg2,
                    true
                );
                field_4395.method_975(var4);
            }
        }
        if (var2.method_1469() && arg4) {
            if (var2.getOnClickRepeat() !== null) {
                const var5: HookRequest = HookRequest(
                    var2.getOnClickRepeat(),
                    arg0.method_1499(),
                    arg0,
                    undefined,
                    Mouse.method_856().x - arg1,
                    Mouse.method_856().y - arg2,
                    true
                );
                field_4395.method_975(var5);
            }
        }
        if (var2.method_1469() && !arg4) {
            var2.method_1470(false);
            if (var2.getOnRelease() !== null) {
                const var6: HookRequest = HookRequest(
                    var2.getOnRelease(),
                    arg0.method_1499(),
                    arg0,
                    undefined,
                    Mouse.method_856().x - arg1,
                    Mouse.method_856().y - arg2,
                    true
                );
                field_4397.method_975(var6);
            }
        }
        if (arg4) {
            if (var2.getOnHold() !== null) {
                const var7: HookRequest = HookRequest(
                    var2.getOnHold(),
                    arg0.method_1499(),
                    arg0,
                    undefined,
                    Mouse.method_856().x - arg1,
                    Mouse.method_856().y - arg2,
                    true
                );
                field_4395.method_975(var7);
            }
        }
        if (!var2.method_1467() && arg5) {
            var2.method_1468(true);
            if (var2.getOnMouseOver() !== null) {
                const var8: HookRequest = HookRequest(
                    var2.getOnMouseOver(),
                    arg0.method_1499(),
                    arg0,
                    undefined,
                    Mouse.method_856().x - arg1,
                    Mouse.method_856().y - arg2,
                    true
                );
                field_4395.method_975(var8);
            }
        }
        if (var2.method_1467() && arg5) {
            if (var2.getOnMouseRepeat() !== null) {
                const var9: HookRequest = HookRequest(
                    var2.getOnMouseRepeat(),
                    arg0.method_1499(),
                    arg0,
                    undefined,
                    Mouse.method_856().x - arg1,
                    Mouse.method_856().y - arg2,
                    true
                );
                field_4395.method_975(var9);
            }
        }
        if (var2.method_1467() && !arg5) {
            var2.method_1468(false);
            if (var2.getOnMouseLeave() !== null) {
                const var10: HookRequest = HookRequest(
                    var2.getOnMouseLeave(),
                    arg0.method_1499(),
                    arg0,
                    undefined,
                    Mouse.method_856().x - arg1,
                    Mouse.method_856().y - arg2,
                    true
                );
                field_4397.method_975(var10);
            }
        }
    }
    if (var2.getOnTimer() !== null) {
        const var11: HookRequest = HookRequest(var2.getOnTimer(), arg0.method_1499(), arg0);
        field_4396.method_975(var11);
    }
    const var12 = var2.method_1471();
    if (var2.method_1466()) {
        const var13 = field_4363.method_1479();
        if (var2.getOnVarcTransmit() !== null && var13 > var2.method_1479()) {
            const var14 = var2.getOnVarcTransmitList();
            if (var14 === null || var13 - var2.method_1479() > field_4363.method_2376()) {
                const var15: HookRequest = HookRequest(var2.getOnVarcTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var15);
            } else {
                _ivc: for (let var16 = var2.method_1479(); var16 < var13; var16++) {
                    const var17: unknown = field_4363.method_2381(var16);
                    for (let var18 = 0; var18 < var14.length; var18++) {
                        if (var14[var18] === var17) {
                            const var19: HookRequest = HookRequest(var2.getOnVarcTransmit(), arg0.method_1499(), arg0);
                            field_4395.method_975(var19);
                            break _ivc;
                        }
                    }
                }
            }
            var2.method_1480(var13);
        }
        const var20 = field_4363.method_1481();
        if (var2.getOnVarcStrTransmit() !== null && var20 > var2.method_1481()) {
            const var21 = var2.getVarcStrTransmitList();
            if (var21 === null || var20 - var2.method_1481() > field_4363.method_2376()) {
                const var22: HookRequest = HookRequest(var2.getOnVarcStrTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var22);
            } else {
                _ivc: for (let var23 = var2.method_1481(); var23 < var20; var23++) {
                    const var24: unknown = field_4363.method_2383(var23);
                    for (let var25 = 0; var25 < var21.length; var25++) {
                        if (var21[var25] === var24) {
                            const var26: HookRequest = HookRequest(var2.getOnVarcStrTransmit(), arg0.method_1499(), arg0);
                            field_4395.method_975(var26);
                            break _ivc;
                        }
                    }
                }
            }
            var2.method_1482(var20);
        }
        const var27 = field_4363.method_1483();
        if (var2.getOnVarClanTransmit() !== null && var27 > var2.method_1483()) {
            const var28 = var2.getOnVarClanTransmitList();
            if (var28 === null || var27 - var2.method_1483() > field_4363.method_2376()) {
                const var29: HookRequest = HookRequest(var2.getOnVarClanTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var29);
            } else {
                _ivc: for (let var30 = var2.method_1483(); var30 < var27; var30++) {
                    const var31: unknown = field_4363.method_2384(var30);
                    for (let var32 = 0; var32 < var28.length; var32++) {
                        if (var28[var32] === var31) {
                            const var33: HookRequest = HookRequest(var2.getOnVarClanTransmit(), arg0.method_1499(), arg0);
                            field_4395.method_975(var33);
                            break _ivc;
                        }
                    }
                }
            }
            var2.method_1484(var27);
        }
        const var34 = field_4363.method_1473();
        if (var2.getOnVarTransmit() !== null && var34 > var2.method_1473()) {
            const var35 = var2.getOnVarTransmitList();
            if (var35 === null || var34 - var2.method_1473() > field_4363.method_2376()) {
                const var36: HookRequest = HookRequest(var2.getOnVarTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var36);
            } else {
                _ivc: for (let var37 = var2.method_1473(); var37 < var34; var37++) {
                    const var38: unknown = field_4363.method_2378(var37);
                    for (let var39 = 0; var39 < var35.length; var39++) {
                        if (var35[var39] === var38) {
                            const var40: HookRequest = HookRequest(var2.getOnVarTransmit(), arg0.method_1499(), arg0);
                            field_4395.method_975(var40);
                            break _ivc;
                        }
                    }
                }
            }
            var2.method_1474(var34);
        }
        if (var2.getOnInvTransmit() !== null) {
            const var41 = field_4363.method_1475();
            const var42 = var2.method_1475();
            if (var41 > var42) {
                if (var2.getOnInvTransmitList() === null || var41 - var42 > field_4363.method_2376()) {
                    const var43: HookRequest = HookRequest(var2.getOnInvTransmit(), arg0.method_1499(), arg0);
                    field_4395.method_975(var43);
                } else {
                    const var44 = var2.getOnInvTransmitList();
                    _ivc: for (let var45 = var42; var45 < var41; var45++) {
                        const var46 = field_4363.method_2385(var45);
                        for (let var47 = 0; var47 < (var44 as { length: number }).length; var47++) {
                            if ((var44 as unknown[])[var47] === var46) {
                                const var48: HookRequest = HookRequest(var2.getOnInvTransmit(), arg0.method_1499(), arg0);
                                field_4395.method_975(var48);
                                break _ivc;
                            }
                        }
                    }
                }
                var2.method_1476(var41);
            }
        }
        if (var2.getOnStatTransmit() !== null) {
            const var49 = field_4363.method_1477();
            const var50 = var2.method_1477();
            if (var49 > var50) {
                if (var2.getOnStatTransmitList() === null || var49 - var50 > field_4363.method_2376()) {
                    const var51: HookRequest = HookRequest(var2.getOnStatTransmit(), arg0.method_1499(), arg0);
                    field_4395.method_975(var51);
                } else {
                    const var52 = var2.getOnStatTransmitList();
                    _ivc: for (let var53 = var50; var53 < var49; var53++) {
                        const var54 = field_4363.method_2387(var53);
                        for (let var55 = 0; var55 < (var52 as { length: number }).length; var55++) {
                            if ((var52 as unknown[])[var55] === var54) {
                                const var56: HookRequest = HookRequest(var2.getOnStatTransmit(), arg0.method_1499(), arg0);
                                field_4395.method_975(var56);
                                break _ivc;
                            }
                        }
                    }
                }
                var2.method_1478(var49);
            }
        }
        if (var2.getOnChatTransmit() !== null) {
            if (field_4363.method_2388() >= var12) {
                const var57: HookRequest = HookRequest(var2.getOnChatTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var57);
            }
        }
        if (var2.getOnFriendTransmit() !== null) {
            if (field_4363.method_2389() >= var12) {
                const var58: HookRequest = HookRequest(var2.getOnFriendTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var58);
            }
        }
        if (var2.getOnClanTransmit() !== null) {
            if (field_4363.method_2393() >= var12) {
                const var59: HookRequest = HookRequest(var2.getOnClanTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var59);
            }
        }
        if (var2.getOnClanSettingsTransmit() !== null) {
            if (field_4363.method_2395() >= var12) {
                const var60: HookRequest = HookRequest(var2.getOnClanSettingsTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var60);
            }
        }
        if (var2.getOnClanChannelTransmit() !== null) {
            if (field_4363.method_2397() >= var12) {
                const var61: HookRequest = HookRequest(var2.getOnClanChannelTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var61);
            }
        }
        if (var2.getOnStockTransmit() !== null) {
            if (field_4363.method_2399() >= var12) {
                const var62: HookRequest = HookRequest(var2.getOnStockTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var62);
            }
        }
        if (var2.getOnMiscTransmit() !== null) {
            if (field_4363.method_2391() >= var12) {
                const var63: HookRequest = HookRequest(var2.getOnMiscTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var63);
            }
        }
        if (var2.getOnPlayerGroupTransmit() !== null) {
            if (field_4363.method_2400() >= var12) {
                const var64: HookRequest = HookRequest(var2.getOnPlayerGroupTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var64);
            }
        }
        if (var2.getOnPlayerGroupVarpTransmit() !== null) {
            if (field_4363.method_2401() >= var12) {
                const var65: HookRequest = HookRequest(var2.getOnPlayerGroupVarpTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var65);
            }
        }
        if (var2.getOnCameraUpdateTransmit() !== null) {
            if (field_4363.method_2403() >= var12) {
                const var66: HookRequest = HookRequest(var2.getOnCameraUpdateTransmit(), arg0.method_1499(), arg0);
                field_4395.method_975(var66);
            }
        }
    }
    if (var2.getOnCamFinished() !== null) {
        if (field_4363.method_2404() >= var12) {
            const var67: HookRequest = HookRequest(var2.getOnCamFinished(), arg0.method_1499(), arg0);
            field_4395.method_975(var67);
        }
    }
    var2.method_1472(field_4363.method_2375());
    if (var2.getOnKey() !== null) {
        for (let var68 = 0; var68 < field_4371; var68++) {
            const var69: HookRequest = HookRequest(
                var2.getOnKey(),
                arg0.method_1499(),
                arg0,
                undefined,
                undefined,
                undefined,
                undefined,
                field_4370[var68].keyCode,
                field_4370[var68].keyChar
            );
            field_4395.method_975(var69);
        }
    }
    if (var2.getOnGamepadButton() !== null && field_4372 > 0) {
        for (var1 = 0; var1 < field_4372; var1++) {
            const var70 = field_4374[var1];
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
                arg0.method_1499(),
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
                var70.field_905
            );
            field_4395.method_975(var71);
        }
    }
    if (var2.getOnGamepadButtonHeld() !== null) {
        const var72 = GamepadInput.method_850();
        if (GamepadInput.method_849() !== 0) {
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
                        arg0.method_1499(),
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
                    field_4395.method_975(var73);
                }
            }
        }
    }
    if (!field_4361.mainLogicManager.method_2337()) {
        if (var2.getOnGamepadTrigger() !== null) {
            const var74 = GamepadInput.method_848();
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
                        arg0.method_1499(),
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
                    field_4395.method_975(var76);
                }
            }
        }
        if (var2.getOnGamepadAxis() !== null) {
            const var77 = GamepadInput.method_847();
            for (const var78 in var77 as typeof var77 & Record<string, unknown>) {
                if (Math.abs((var77 as typeof var77 & Record<string, number>)[var78]) > GamepadInput.field_868) {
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
                        arg0.method_1499(),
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
                    field_4395.method_975(var79);
                }
            }
        }
    }
};

// 858 obf: bootstrap.bwq.J
const method_3834 = (
    arg0: { getInterfaceID: () => unknown } | undefined,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: unknown
): void => {
    const var1 = (
        field_4365.getInterface as ((arg0: unknown) => { destroy: (arg0: unknown) => void } | null) & typeof field_4365.getInterface
    )(arg0!.getInterfaceID());
    (
        method_3809 as ((
            arg0: unknown,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5_2: typeof arg5,
            arg6_2: typeof arg6
        ) => void) &
            typeof method_3809
    )((var1 as typeof var1 & { getTopLevelComponents: () => unknown }).getTopLevelComponents(), arg1, arg2, arg3, arg4, arg5, arg6);
};
// 858 obf: bootstrap.bwq._ovi
InterfaceManager.method_2480 = method_3834;

// 858 obf: bootstrap.bwq.F
const method_3835 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: unknown) => {
    const var1 = field_4385[arg0];
    if (var1 === undefined || !(var1 as { method_699: () => unknown }).method_699()) {
        return;
    }
    method_3834(var1, arg1, arg2, arg3, arg4, arg5, arg6);
};
// 858 obf: bootstrap.bwq._ovk
InterfaceManager.drawSubInterface = method_3835;

// 858 obf: bootstrap.bwq.E
method_3809 = (
    arg0: {
        getCurrentX: () => number;
        getCurrentY: () => number;
        method_1535: () => number;
        isClipped: (
            arg0: {
                getOptions: () => { field_1061: unknown };
                method_2437: () => unknown;
                configProvider: { getConfigType: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_33: {
                    field_930: { method_486: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    enableDepth: () => unknown;
                    pushClipping: () => unknown;
                    setSubClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    clipRectWidth: number;
                    clipRectHeight: number;
                    popClipping: () => unknown;
                    pushViewportClipping: () => unknown;
                    method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    popViewportClipping: () => unknown;
                };
                transmissionManager: typeof TransmissionManager;
                field_1434: typeof GameStateManager;
                clientParameters: { LANG: { value: unknown } };
                console: typeof RS2ClientConsole;
                debugOverlay: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_2011: typeof EntityOverlay;
                npcList: typeof NPCList;
                scriptRunner: {
                    method_2439: () => number;
                    method_1928: (arg0: unknown) => unknown;
                    method_2440: (arg0: unknown) => unknown;
                };
                miniMenu: {
                    mainDraw: () => unknown;
                    method_2441: () => number;
                    method_2442: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    reset: () => unknown;
                    method_2443: (arg0: unknown) => unknown;
                    method_2426: (arg0: unknown) => unknown;
                };
                clientScriptHelpers: { method_1680: (arg0: unknown) => unknown };
                mainLogicManager: typeof MainLogicManager;
                connectionManager: { getConnection: () => unknown };
                playerList: typeof PlayerList;
            },
            arg1: number,
            arg2: number
        ) => unknown;
        drawComponent: (
            arg0: {
                getInterfaceDrawCycle: () => unknown;
                method_1925: () => InterfaceList;
                method_1681: () => typeof ComponentPool;
                method_2444: () => number;
                method_2445: () => unknown[];
                method_666: () => number;
                method_2446: () => unknown[];
                method_2447: () => number;
                method_2448: () => void;
                method_849: () => number;
                method_2449: () => unknown[];
                method_2435: (arg0: boolean) => void;
                method_2433: () => boolean;
                method_2431: (arg0: boolean) => void;
                method_2434: () => boolean;
                method_1792: () => number;
                method_2450: () => boolean;
                method_1793: () => unknown;
                method_2210: (arg0: number) => undefined;
                method_1683: () => unknown;
                method_1684: (arg0: { getStaticID: unknown; getParentLayer$0: unknown }) => void;
                method_2429: (arg0: { pack: unknown }) => void;
                method_2432: () => unknown;
                method_2430: (arg0: boolean) => void;
                method_2451: () => void;
                method_2409: () => boolean;
                method_2415: () => boolean;
                method_2452: (arg0: boolean) => void;
                method_1789: () => unknown;
                method_2423: (arg0: unknown) => void;
                method_2424: () => { x: unknown; y: unknown; w: unknown; h: unknown };
                method_2422: () => boolean;
                method_1790: (arg0: boolean) => void;
                method_2212: (arg0: unknown) => void;
                method_2213: () => boolean;
                method_2410: () => number;
                method_2453: () => number;
                method_2454: () => string | null;
                method_2455: (arg0: string | null) => void;
                method_2456: () => null;
                method_2457: (arg0: unknown) => void;
                method_2458: () => number;
                method_2459: () => unknown;
                method_2460: () => unknown;
                method_2461: () => number;
                method_2462: (arg0: number) => void;
                method_2463: (arg0: number) => void;
                method_2464: (arg0: number) => void;
                method_2465: () => number;
                method_2466: () => number;
                method_2467: (arg0: number) => void;
                method_2211: () => number;
                method_2468: (arg0: { method_2358: unknown; method_2360: unknown }) => void;
                method_2469: () => undefined;
                method_2470: () => undefined;
                method_2471: (arg0: boolean) => void;
                method_2472: () => boolean;
                method_7: (arg0: {
                    getOptions: unknown;
                    method_2437: unknown;
                    configProvider: unknown;
                    js5ResourceProvider: unknown;
                    field_33: unknown;
                    transmissionManager: unknown;
                    field_1434: unknown;
                    clientParameters: unknown;
                    console: unknown;
                    debugOverlay: unknown;
                    getMainState: unknown;
                    field_2011: unknown;
                    npcList: unknown;
                    scriptRunner: unknown;
                    miniMenu: unknown;
                    clientScriptHelpers: unknown;
                    mainLogicManager: unknown;
                    connectionManager: unknown;
                    playerList: unknown;
                }) => void;
                changeMainState: (arg0: number, arg1: number) => void;
                mainLogic: () => undefined;
                mainDraw: (arg0: unknown) => void;
                openTopLevelInterface: (arg0: number) => void;
                method_2473: () => void;
                method_1682: (arg0: unknown) => void;
                method_2474: () => void;
                resetInterfaceAnimations: (arg0: number) => undefined;
                openSubInterface: (arg0: { getCombinedID: unknown; getInterfaceID: unknown }, arg1: boolean) => undefined;
                closeSubInterface: (
                    arg0: { getInterfaceID: unknown; getCombinedID: unknown } | undefined,
                    arg1: boolean,
                    arg2: boolean
                ) => void;
                method_2475: (arg0: { getCombinedID: unknown; method_2192: unknown }, arg1: number) => void;
                closeModalInterfaces: () => undefined;
                getParentLayer$1: (
                    arg0: { getLayerID: unknown; getInterfaceID: unknown } | undefined,
                    arg1: { getStaticComponent: unknown; getDisableClientPredictionsRollback: unknown }
                ) => undefined;
                method_2476: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1515: (
                    arg0: { getParentLayer$0: unknown; getStaticID: unknown; method_1515: unknown } | undefined
                ) => ServerActiveProperties;
                method_2477: (
                    arg0: {
                        getHooks: unknown;
                        method_1525: unknown;
                        getParentLayer$0: unknown;
                        getStaticID: unknown;
                        method_1515: unknown;
                    },
                    arg1: unknown
                ) => number;
                method_2478: (arg0: {
                    method_1537: unknown;
                    getParentLayer$0: unknown;
                    getStaticID: unknown;
                    method_1515: unknown;
                }) => string | null;
                calculateLayerDimensions: (
                    arg0: {
                        getCurrentWidth: unknown;
                        getScrollWidth: unknown;
                        getCurrentHeight: unknown;
                        getScrollHeight: unknown;
                        getStaticChildrenWithOptionalRenderOrder: unknown;
                        getDynamicChildrenWithOptionalRenderOrder: unknown;
                        getParentLayer$0: unknown;
                    },
                    arg1: boolean
                ) => void;
                updateComponentDimensions: (
                    arg0: {
                        getLayerID: unknown;
                        getInterfaceID: unknown;
                        getCurrentWidth: unknown;
                        getCurrentHeight: unknown;
                        getModeWidth: unknown;
                        setCurrentWidth: unknown;
                        getDataWidth: unknown;
                        getModeHeight: unknown;
                        setCurrentHeight: unknown;
                        getDataHeight: unknown;
                        method_1501: unknown;
                        method_1503: unknown;
                        getAspectRatioheight: unknown;
                        getHooks: unknown;
                        method_1499: unknown;
                        getModeX: unknown;
                        setCurrentX: unknown;
                        getDataX: unknown;
                        getModeY: unknown;
                        setCurrentY: unknown;
                        getDataY: unknown;
                    },
                    arg1: { getStaticComponent: unknown; getDisableClientPredictionsRollback: unknown }
                ) => void;
                method_2479: (arg0: number) => void;
                method_1795: (
                    arg0: {
                        getHooks: unknown;
                        method_1499: unknown;
                        getParentLayer$0: unknown;
                        getStaticID: unknown;
                        method_1550: unknown;
                        method_1508: unknown;
                        method_1510: unknown;
                        method_1515: unknown;
                        method_1537: unknown;
                    },
                    arg1?: unknown
                ) => undefined;
                method_1794: () => undefined;
                isHidden: (arg0: { getClientCode: unknown; isHidden: unknown }) => boolean;
                updateInterface: (
                    arg0: { getDisableClientPredictionsRollback: unknown } | null,
                    arg1: unknown[],
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: { x: unknown; y: unknown }
                ) => void;
                method_2480: (
                    arg0: { getInterfaceID: unknown } | undefined,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => void;
                drawSubInterface: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                drawComponentList: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown
                ) => undefined;
                method_2481: () => unknown;
                method_2482: () => number;
                method_2483: () => number;
                method_2419: (arg0: number, arg1: number, arg2: unknown) => void;
                method_2420: () => { texture: unknown; width: unknown; height: unknown; field_316: unknown; field_317: unknown };
                method_1811: (
                    arg0: {
                        getHooks: unknown;
                        method_1499: unknown;
                        method_1541: unknown;
                        method_1542: unknown;
                        method_1550: unknown;
                        getParentLayer$0: unknown;
                        getStaticID: unknown;
                        method_1515: unknown;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: string
                ) => undefined;
                method_1791: (
                    arg0: { method_1529: unknown; getParentLayer$0: unknown; getStaticID: unknown; method_1515: unknown },
                    arg1: number,
                    arg2: number,
                    arg3: unknown
                ) => undefined;
                resumePauseButton: () => undefined;
                method_2484: () => void;
            },
            arg1: {
                getOptions: () => { field_1061: unknown };
                method_2437: () => unknown;
                configProvider: { getConfigType: (arg0: unknown, arg1: unknown) => unknown };
                js5ResourceProvider: {
                    getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                };
                field_33: {
                    field_930: { method_486: unknown };
                    getCanvasWidth: () => number;
                    getCanvasHeight: () => number;
                    setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    enableDepth: () => unknown;
                    pushClipping: () => unknown;
                    setSubClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    clipRectWidth: number;
                    clipRectHeight: number;
                    popClipping: () => unknown;
                    pushViewportClipping: () => unknown;
                    method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => unknown;
                    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                    gl: WebGLRenderingContext;
                    popViewportClipping: () => unknown;
                };
                transmissionManager: typeof TransmissionManager;
                field_1434: typeof GameStateManager;
                clientParameters: { LANG: { value: unknown } };
                console: typeof RS2ClientConsole;
                debugOverlay: typeof ClientDebugOverlay;
                getMainState: () => number;
                field_2011: typeof EntityOverlay;
                npcList: typeof NPCList;
                scriptRunner: {
                    method_2439: () => number;
                    method_1928: (arg0: unknown) => unknown;
                    method_2440: (arg0: unknown) => unknown;
                };
                miniMenu: {
                    mainDraw: () => unknown;
                    method_2441: () => number;
                    method_2442: (arg0: number) => unknown;
                    isOpen: () => boolean;
                    reset: () => unknown;
                    method_2443: (arg0: unknown) => unknown;
                    method_2426: (arg0: unknown) => unknown;
                };
                clientScriptHelpers: { method_1680: (arg0: unknown) => unknown };
                mainLogicManager: typeof MainLogicManager;
                connectionManager: { getConnection: () => unknown };
                playerList: typeof PlayerList;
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
    field_4361.field_33.pushClipping();
    field_4361.field_33.setSubClipping(arg3, arg4, arg5, arg6);
    if (field_4361.field_33.clipRectWidth <= 0 || field_4361.field_33.clipRectHeight <= 0) {
        field_4361.field_33.popClipping();
        return;
    }
    const var1 = ComponentDrag.method_1606();
    for (let var2 = 0; var2 < arg0.length; var2++) {
        const var3 = arg0[var2];
        if (var3 === undefined || var3 === null) {
            continue;
        }
        if ((method_3833 as ((arg0: typeof var3) => boolean) & typeof method_3833)(var3) && !(isWideLoginFooter as ((arg0: typeof var3, arg1: unknown) => boolean) & typeof isWideLoginFooter)(var3, (field_4361.field_1434.getGraphicsDefaults() as ({ getLoginInterface: () => number } | { getLobbyInterface: () => number } | { getLoginInterface: () => unknown }) & { getLoginInterface: () => number }).getLoginInterface())) {
            continue;
        }
        let var4 = arg1 + var3.getCurrentX();
        let var5 = arg2 + var3.getCurrentY();
        if (var1 === var3) {
            const var6 = var3.method_1535();
            if (var6 === DragRenderBehaviour.field_1522 || var6 === DragRenderBehaviour.field_1524 || (((method_3826 as ((arg0: typeof var1) => ReturnType<typeof method_3826>) & typeof method_3826)(var1) as { method_1494: () => unknown; }).method_1494() && var6 !== DragRenderBehaviour.field_1525)) {
                if (!ComponentDrag.method_1626()) {
                    ComponentDrag.method_1627(true);
                    ComponentDrag.method_1629(arg1, arg2);
                    continue;
                }
            }
            if (ComponentDrag.method_1620() && ComponentDrag.method_1624() && var6 !== DragRenderBehaviour.field_1525) {
                const var7 = method_3816();
                var4 = var7[0];
                var5 = var7[1];
            }
        }
        if ((var3.isClipped as ((arg0: typeof field_4361, arg1: number, arg2: number) => ReturnType<typeof var3.isClipped>) & typeof var3.isClipped)(field_4361, var4, var5)) {
            (
                var3.drawComponent as ((arg0: typeof InterfaceManager, arg1: typeof field_4361, arg2: number, arg3: number) => void) &
                    typeof var3.drawComponent
            )(InterfaceManager, field_4361, var4, var5);
        }
    }
    field_4361.field_33.popClipping();
};
// 858 obf: bootstrap.bwq._ovl
(InterfaceManager.drawComponentList as typeof InterfaceManager.drawComponentList | typeof method_3809) = method_3809;
// 858 obf: bootstrap.bwq.M
let field_4418: Framebuffer;

// 858 obf: bootstrap.bwq._ovm
InterfaceManager.method_2481 = () => {
    return field_4418;
};
// 858 obf: bootstrap.bwq.K
let field_4419: number;

// 858 obf: bootstrap.bwq._ovn
InterfaceManager.method_2482 = (): number => {
    return field_4419;
};
// 858 obf: bootstrap.bwq.bo
let field_4420: number;

// 858 obf: bootstrap.bwq._ovo
InterfaceManager.method_2483 = (): number => {
    return field_4420;
};

// 858 obf: bootstrap.bwq.A
const method_3836 = (arg0: number, arg1: number, arg2: unknown): void => {
    field_4361.field_33.field_930.method_486();
    field_4361.field_33.pushViewportClipping();
    field_4419 = arg0;
    field_4420 = arg1;
    if (field_4418 === undefined || field_4418.getWidth() < field_4419 || field_4418.getHeight() < field_4420) {
        if (field_4418 !== undefined) {
            field_4418.decRefCount();
        }
        field_4418 = field_4361.field_33.method_193(
            Math.max(field_4418 === undefined ? 0 : field_4418.getWidth(), field_4419),
            Math.max(field_4418 === undefined ? 0 : field_4418.getHeight(), field_4420),
            true,
            false,
            false
        );
        field_4418.incRefCount();
    }
    field_4361.field_33.bindOnscreenFramebuffer(field_4418);
    EffectManager.method_449(arg2 as EffectState);
    field_4361.field_33.setViewport(0, 0, field_4419, field_4420);
    field_4361.field_33.setClipping(0, 0, field_4419, field_4420);
    field_4361.field_33.gl.clear(field_4361.field_33.gl.DEPTH_BUFFER_BIT | field_4361.field_33.gl.COLOR_BUFFER_BIT);
};
// 858 obf: bootstrap.bwq._ovq
InterfaceManager.method_2419 = method_3836;
// 858 obf: bootstrap.bwq.c
const field_4421 = {
    // 858 obf: bootstrap.bwq.texture
    texture: undefined,
    // 858 obf: bootstrap.bwq.width
    width: undefined as number | undefined,
    // 858 obf: bootstrap.bwq.height
    height: undefined as number | undefined,
    // 858 obf: bootstrap.bwq._ghj
    field_316: undefined as number | undefined,
    // 858 obf: bootstrap.bwq._ghl
    field_317: undefined as number | undefined
} as { texture: Texture2D | undefined; width: number; height: number; field_316: number; field_317: number };

// 858 obf: bootstrap.bwq._ovr
InterfaceManager.method_2420 = () => {
    field_4361.field_33.bindOnscreenFramebuffer(null);
    field_4361.field_33.popViewportClipping();
    (
        EffectManager.method_449 as ((arg0: null) => void) & typeof EffectManager.method_449 as ((arg0: unknown) => void) &
            (((arg0: null) => void) & typeof EffectManager.method_449)
    )(EffectManager.method_448());
    field_4421.texture = field_4418.getColorTexture();
    field_4421.width = field_4419;
    field_4421.height = field_4420;
    field_4421.field_316 = field_4419 / field_4418.getWidth();
    field_4421.field_317 = field_4420 / field_4418.getHeight();
    return field_4421;
};

// 858 obf: bootstrap.bwq._ovt
Object.defineProperty(InterfaceManager, 'method_1811', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 858 obf: bootstrap._hnl
            getHooks: () => { getOnOp: () => unknown };

            // 858 obf: bootstrap._gek
            method_1499: () => number;

            // 858 obf: bootstrap._hnn
            method_1541: () => unknown;

            // 858 obf: bootstrap._hnp
            method_1542: () => number;

            // 858 obf: bootstrap._hog
            method_1550: () => number;

            // 858 obf: bootstrap._hjd
            getParentLayer$0: () => number;

            // 858 obf: bootstrap._hje
            getStaticID: () => number;

            // 858 obf: bootstrap._hlw
            method_1515: () => ServerActiveProperties | undefined;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: string
    ) => {
        if (arg0 === null) {
            return;
        }
        const var1 = arg0.getHooks();
        if (var1 !== undefined && var1.getOnOp() !== null) {
            const var2 = HookRequest(
                var1.getOnOp(),
                arg0.method_1499(),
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
            field_4361.scriptRunner.method_2440(var2);
        }
        if (!(method_3826(arg0) as { method_1488: (arg0: number) => unknown }).method_1488(arg3 - 1)) {
            return;
        }
        const var3 = field_4361.connectionManager.getConnection();
        if (var3 === undefined) {
            return;
        }
        if (arg0.method_1541() !== undefined) {
            (
                method_3812 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: {
                        // 858 obf: bootstrap.length
                        length: number;
                    },
                    arg5: number
                ) => void) &
                    typeof method_3812
            )(
                var3,
                arg3,
                arg1,
                arg2,
                arg0.method_1541() as {
                    // 858 obf: bootstrap.length
                    length: number;
                },
                arg0.method_1542()
            );
        } else if (arg3 === 1) {
            (
                method_3811 as ((
                    arg0: typeof var3,
                    arg1: { protID: number; protSize: number },
                    arg2: number,
                    arg3: number,
                    arg4: number
                ) => void) &
                    typeof method_3811
            )(var3, ClientProt.IF_BUTTON1, arg1, arg2, arg0.method_1550());
        } else if (arg3 === 2) {
            (
                method_3811 as ((
                    arg0: typeof var3,
                    arg1: { protID: number; protSize: number },
                    arg2: number,
                    arg3: number,
                    arg4: number
                ) => void) &
                    typeof method_3811
            )(var3, ClientProt.IF_BUTTON2, arg1, arg2, arg0.method_1550());
        } else if (arg3 === 3) {
            (
                method_3811 as ((
                    arg0: typeof var3,
                    arg1: { protID: number; protSize: number },
                    arg2: number,
                    arg3: number,
                    arg4: number
                ) => void) &
                    typeof method_3811
            )(var3, ClientProt.IF_BUTTON3, arg1, arg2, arg0.method_1550());
        } else if (arg3 === 4) {
            (
                method_3811 as ((
                    arg0: typeof var3,
                    arg1: { protID: number; protSize: number },
                    arg2: number,
                    arg3: number,
                    arg4: number
                ) => void) &
                    typeof method_3811
            )(var3, ClientProt.IF_BUTTON4, arg1, arg2, arg0.method_1550());
        } else if (arg3 === 5) {
            (
                method_3811 as ((
                    arg0: typeof var3,
                    arg1: { protID: number; protSize: number },
                    arg2: number,
                    arg3: number,
                    arg4: number
                ) => void) &
                    typeof method_3811
            )(var3, ClientProt.IF_BUTTON5, arg1, arg2, arg0.method_1550());
        } else if (arg3 === 6) {
            (
                method_3811 as ((
                    arg0: typeof var3,
                    arg1: { protID: number; protSize: number },
                    arg2: number,
                    arg3: number,
                    arg4: number
                ) => void) &
                    typeof method_3811
            )(var3, ClientProt.IF_BUTTON6, arg1, arg2, arg0.method_1550());
        } else if (arg3 === 7) {
            (
                method_3811 as ((
                    arg0: typeof var3,
                    arg1: { protID: number; protSize: number },
                    arg2: number,
                    arg3: number,
                    arg4: number
                ) => void) &
                    typeof method_3811
            )(var3, ClientProt.IF_BUTTON7, arg1, arg2, arg0.method_1550());
        } else if (arg3 === 8) {
            (
                method_3811 as ((
                    arg0: typeof var3,
                    arg1: { protID: number; protSize: number },
                    arg2: number,
                    arg3: number,
                    arg4: number
                ) => void) &
                    typeof method_3811
            )(var3, ClientProt.IF_BUTTON8, arg1, arg2, arg0.method_1550());
        } else if (arg3 === 9) {
            (
                method_3811 as ((
                    arg0: typeof var3,
                    arg1: { protID: number; protSize: number },
                    arg2: number,
                    arg3: number,
                    arg4: number
                ) => void) &
                    typeof method_3811
            )(var3, ClientProt.IF_BUTTON9, arg1, arg2, arg0.method_1550());
        } else if (arg3 === 10) {
            (
                method_3811 as ((
                    arg0: typeof var3,
                    arg1: { protID: number; protSize: number },
                    arg2: number,
                    arg3: number,
                    arg4: number
                ) => void) &
                    typeof method_3811
            )(var3, ClientProt.IF_BUTTON10, arg1, arg2, arg0.method_1550());
        }
    }
});
// 858 obf: bootstrap.bwq.x
method_3810 = InterfaceManager.method_1811;

// 858 obf: bootstrap.bwq.aQ
method_3811 = (arg0, arg1: unknown, arg2: number, arg3: number, arg4: number): void => {
    const var1 = arg0.createGameMessage(arg1);
    var1.packet.p4_alt3(arg2);
    var1.packet.p2_alt1(arg4);
    var1.packet.p2_alt3(arg3);
    arg0.sendClientMessage(var1);
};

// 858 obf: bootstrap.bwq.aM
method_3812 = (arg0, arg1: number, arg2: number, arg3: number, arg4, arg5: number): void => {
    const var1 = arg0.createGameMessage(ClientProt.IF_PLAYER);
    var1.packet.p1(7 + arg4.length + 1 + 1);
    var1.packet.p1_alt2(arg1);
    var1.packet.p4(arg2);
    var1.packet.p2_alt1(arg3);
    var1.packet.p1_alt1(arg5);
    var1.packet.pjstr(arg4);
    arg0.sendClientMessage(var1);
};

// 858 obf: bootstrap.bwq.aY
method_3813 = (): void => {
    const var1 = field_4361.connectionManager.getConnection();
    const var2 = var1.createGameMessage(ClientProt.CLICKWORLDMAP);
    const var3 = field_4388.pack();
    (var2 as { packet: { p4_alt3: (arg0: number) => void } }).packet.p4_alt3(var3);
    (var1.sendClientMessage as ((arg0: typeof var2) => void) & typeof var1.sendClientMessage)(var2);
};

// 858 obf: bootstrap.bwq._ovv
InterfaceManager.method_1791 = (arg0, arg1: number, arg2: number, arg3: { getDisableClientPredictionsRollback: () => unknown } | null) => {
    if (ComponentDrag.method_1606() !== null || field_4361.miniMenu.isOpen()) {
        return;
    }
    if (arg0 === null) {
        return;
    }
    const var1 = method_3826(arg0);
    if ((var1 as { method_1491: () => number }).method_1491() === 0 && !(var1 as { method_1494: () => unknown }).method_1494() && arg0.method_1529() === null) {
        return;
    }
    ComponentDrag.method_1608(arg0, arg3);
    let var2 = method_3817();
    if (var2 === null) {
        var2 = arg0.method_1529();
    }
    ComponentDrag.method_1609(var2);
    ComponentDrag.method_1614(arg1, arg2);
    ComponentDrag.method_1618(0);
    ComponentDrag.method_1621(false);
};
// 858 obf: bootstrap.bwq.v
method_3814 = InterfaceManager.method_1791;

// 858 obf: bootstrap.bwq.aA
method_3815 = () => {
    const var1 = ComponentDrag.method_1606();
    ComponentDrag.method_1619();
    if (!ComponentDrag.method_1622() || !ComponentDrag.method_1624()) {
        if (ComponentDrag.method_1617() > 1) {
            ComponentDrag.method_1608(null, null);
            ComponentDrag.method_1609(null);
        }
        return;
    }
    const var2 = method_3816();
    let var3: number;
    let var4: number;
    if (ComponentDrag.method_1630()) {
        var3 = var2[0];
        var4 = var2[1];
    } else {
        const var5 = (ComponentDrag.getBounds() as { getMinPoint: () => unknown }).getMinPoint();
        var3 = var2[0] - (var5 as number[])[0] + (ComponentDrag.getLayer() as { method_1552: () => number }).method_1552();
        var4 = var2[1] - (var5 as number[])[1] + (ComponentDrag.getLayer() as { method_1553: () => number }).method_1553();
    }
    if (!Mouse.method_855()) {
        if (ComponentDrag.method_1620()) {
            method_3804();
            const var6: HookProperties = (var1 as { getHooks: () => HookProperties }).getHooks();
            let var7 = null;
            if (var6 !== undefined) {
                var7 = var6.getOnDragComplete();
            }
            if (var7 !== null) {
                let var8 = ComponentDrag.method_1610();
                const var9 = method_3817();
                let var10 = var8;
                let var11 = false;
                while (
                    var10 !== undefined &&
                    var10 !== null &&
                    var9 != null &&
                    (var10 as { getCombinedID: () => number }).getCombinedID() !== -1 &&
                    var9 !== ComponentDrag.method_1631()
                ) {
                    if ((var10 as { getParentLayer$0: () => unknown }).getParentLayer$0() === (var9 as typeof var9 & { getParentLayer$0: () => unknown }).getParentLayer$0()) {
                        var11 = true;
                        break;
                    }
                    var10 = (
                        field_4365.getStaticComponent as ((
                            arg0: unknown,
                            arg1: unknown
                        ) => ReturnType<typeof field_4365.getStaticComponent>) &
                            typeof field_4365.getStaticComponent
                    )((var10 as { getCombinedID: () => unknown }).getCombinedID(), (var10 as { getLayerID: () => unknown }).getLayerID());
                }
                if (var10 !== undefined && var9 !== undefined && var9 !== ComponentDrag.method_1631() && !var11) {
                    var8 = undefined;
                }
                const var12: HookRequest = HookRequest(
                    var7,
                    (var1 as { method_1499: () => number }).method_1499(),
                    var1,
                    var8,
                    var3,
                    var4,
                    true
                );
                field_4361.scriptRunner.method_2440(var12);
            }
            if (ComponentDrag.method_1610() !== null && method_3817() !== null) {
                method_3818();
            }
        } else {
            const var13 = ComponentDrag.method_1613();
            const var14: number[] = ComponentDrag.method_1615();
            field_4361.miniMenu.method_2426({
                x: (var13[0] as number) + var14[0],
                y: (var13[1] as number) + var14[1]
            });
        }
        ComponentDrag.method_1608(null, null);
        ComponentDrag.method_1609(null);
    } else {
        if (ComponentDrag.method_1617() > (var1 as { method_1533: () => number }).method_1533()) {
            const var15: number[] = ComponentDrag.method_1615();
            const var16 = var2[0] - var15[0];
            const var17 = var2[1] - var15[1];
            const var18 = (var1 as { method_1531: () => unknown }).method_1531();
            if (var16 > (var18 as number) || var16 < -(var18 as number) || var17 > (var18 as number) || var17 < -(var18 as number)) {
                ComponentDrag.method_1621(true);
            }
        }
        const var19: HookProperties = (var1 as { getHooks: () => HookProperties }).getHooks();
        let var20 = null;
        if (var19 !== undefined) {
            var20 = var19.getOnDrag();
        }
        if (var20 !== null && ComponentDrag.method_1620()) {
            const var21: HookRequest = HookRequest(
                var20,
                (var1 as { method_1499: () => number }).method_1499(),
                var1,
                undefined,
                var3,
                var4,
                true
            );
            field_4361.scriptRunner.method_2440(var21);
        }
    }
};

// 858 obf: bootstrap.bwq.aE
method_3816 = () => {
    const var1 = ComponentDrag.method_1606();
    const var2 = Mouse.method_856();
    const var3 = ComponentDrag.method_1613();
    const var4 = [var2.x - (var3[0] as number), var2.y - (var3[1] as number)];
    const var5 = ComponentDrag.getBounds();
    const var6 = (var5 as { getMinPoint: () => unknown }).getMinPoint();
    const var7 = (var5 as { getMaxPoint: () => unknown }).getMaxPoint();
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

// 858 obf: bootstrap.bwq.bl
method_3817 = () => {
    let var1 = ComponentDrag.method_1606();
    const var2 = (method_3826 as ((arg0: typeof var1) => ReturnType<typeof method_3826>) & typeof method_3826)(var1);
    if ((var2 as { method_1494: () => unknown }).method_1494()) {
        return ComponentDrag.method_1631();
    }
    const var3 = (var2 as { method_1491: () => unknown }).method_1491();
    if (var3 === 0) {
        return null;
    }
    for (let var4 = 0; var4 < (var3 as number); var4++) {
        var1 = (
            method_3824 as ((arg0: typeof var1, arg1: null) => ReturnType<typeof method_3824>) & typeof method_3824 as ((
                arg0: typeof var1,
                arg1: unknown
            ) => unknown) &
                (((arg0: typeof var1, arg1: null) => ReturnType<typeof method_3824>) & typeof method_3824)
        )(var1, ComponentDrag.method_1607());
        if (var1 === null || var1 === undefined) {
            return ComponentDrag.method_1631();
        }
    }
    return var1;
};

// 858 obf: bootstrap.bwq._ovw
Object.defineProperty(InterfaceManager, 'resumePauseButton', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        if (field_4387 === null) {
            return;
        }
        const var1 = field_4361.connectionManager.getConnection();
        const var2 = var1.createGameMessage(ClientProt.RESUME_PAUSEBUTTON);
        (var2 as { packet: { p2_alt1: (arg0: number) => void } }).packet.p2_alt1(field_4387.getStaticID());
        (var2 as { packet: { p4: (arg0: number) => void } }).packet.p4(field_4387.getParentLayer$0());
        (var1.sendClientMessage as ((arg0: typeof var2) => void) & typeof var1.sendClientMessage)(var2);
    }
});

// 858 obf: bootstrap.bwq._ovy
InterfaceManager.method_2484 = (): void => {
    const var1 = ComponentDrag.method_1606();
    const var2 = ComponentDrag.method_1610();
    if (var1 === null || var2 === null) {
        throw new Error('1538 ');
    }
    const var3 = field_4361.connectionManager.getConnection();
    const var4 = var3.createGameMessage(ClientProt.IF_BUTTOND);
    (var4 as { packet: { p2_alt3: (arg0: unknown) => void } }).packet.p2_alt3((var2 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { p4_alt1: (arg0: unknown) => void } }).packet.p4_alt1(
        (var1 as { getParentLayer$0: () => unknown }).getParentLayer$0()
    );
    (var4 as { packet: { p4_alt2: (arg0: unknown) => void } }).packet.p4_alt2(
        (var2 as { getParentLayer$0: () => unknown }).getParentLayer$0()
    );
    (var4 as { packet: { p2_alt2: (arg0: unknown) => void } }).packet.p2_alt2((var2 as { method_1550: () => unknown }).method_1550());
    (var4 as { packet: { p2: (arg0: unknown) => void } }).packet.p2((var1 as { getStaticID: () => unknown }).getStaticID());
    (var4 as { packet: { p2: (arg0: unknown) => void } }).packet.p2((var1 as { method_1550: () => unknown }).method_1550());
    (var3.sendClientMessage as ((arg0: typeof var4) => void) & typeof var3.sendClientMessage)(var4);
};
// 858 obf: bootstrap.bwq.t
method_3818 = InterfaceManager.method_2484;
