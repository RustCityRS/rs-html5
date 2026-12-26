import type { Component } from '../../game/runetek5/config/iftype/Component';
import type { SpriteAtlasReference } from '../../graphics/runetek7/materials/sprites/SpriteAtlasReference';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MapConstants } from '../../constants/MapConstants';
import { Priority } from '../../constants/Priority';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { LRUCache } from '../../datastructure/LRUCache';
import { LinkedList } from '../../datastructure/LinkedList';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';
import { TargetMask } from '../../game/runetek5/config/iftype/componentproperties/TargetMask';
import { EntityType } from '../../game/runetek5/scene/EntityType';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { RAWDecoder } from '../../image/RAWDecoder';
import { RGBAImage } from '../../image/RGBAImage';
import { ClientState } from '../ClientState';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { ComponentDrag } from '../interface/ComponentDrag';
import { AttackOption } from './AttackOption';
import { Cross } from './Cross';
import { CrossType } from './CrossType';
import { MiniMenuAction } from './MiniMenuAction';
import { MiniMenuActionType } from './MiniMenuActionType';
import { MiniMenuActionsThreeDView } from './MiniMenuActionsThreeDView';
import { MiniMenuEntry } from './MiniMenuEntry';
import { MiniMenuGroup } from './MiniMenuGroup';
import { MiniMenuGroupRenderer } from './MiniMenuGroupRenderer';
import { MiniMenuInterfaceActions } from './MiniMenuInterfaceActions';
import { MiniMenuPriority } from './MiniMenuPriority';
import { MiniMenuRenderer } from './MiniMenuRenderer';

// 858 obf: bootstrap.dw.aB
let method_3989: (
    arg0:
        | {
              // 858 obf: bootstrap._qkt
              method_2644: () => { execute: (arg0: unknown) => void; type: number };

              // 858 obf: bootstrap._qkx
              method_2540: () => number;
          }
        | undefined,
    arg1: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap.y
        y: number;
    }
) => void;
// 858 obf: bootstrap.dw.M
let method_3990: (arg0: {
    // 858 obf: bootstrap.x
    x: number;
    // 858 obf: bootstrap.y
    y: number;
}) => void;
// 858 obf: bootstrap.dw.A
let method_3991: () => void;
// 858 obf: bootstrap.dw.Y
let method_3992: () => void;
// 858 obf: bootstrap.dw.aw
let field_4662: LRUCache;
// 858 obf: bootstrap.dw.ab
let method_3993: (
    arg0: {
        // 858 obf: bootstrap._qlk
        method_2624: () => unknown[];

        // 858 obf: bootstrap._qlc
        method_2625: () => unknown;

        // 858 obf: bootstrap._qkr
        method_2565: () => string;

        // 858 obf: bootstrap._qkq
        method_2566: () => unknown;

        // 858 obf: bootstrap._qlf
        method_2567: () => unknown;
    },
    arg1: unknown
) => number;
// 858 obf: bootstrap.dw.t
let method_3994: () => boolean;
// 858 obf: bootstrap.dw.aA
let method_3995: () => void;
// 858 obf: bootstrap.dw.U
let method_3996: () => void;
// 858 obf: bootstrap.dw.o
let method_3997: (arg0: Component, arg1: number) => string | null;
// 858 obf: bootstrap.dw.x
let method_3998: (
    arg0: {
        // 858 obf: bootstrap._wnh
        method_1883: () => number;
        // 858 obf: bootstrap.node
        node: { getWorldTranslation: () => number[] };

        // 858 obf: bootstrap._fts
        getNode: () => { getEyeDepth: () => number };
    },
    arg1: {
        // 858 obf: bootstrap._wnh
        method_1883: () => number;
        // 858 obf: bootstrap.node
        node: { getWorldTranslation: () => number[] };

        // 858 obf: bootstrap._fts
        getNode: () => { getEyeDepth: () => number };
    }
) => number;
// 858 obf: bootstrap.dw.a5
let method_3999: (arg0: number, arg1: number, arg2: number) => void;
// 858 obf: bootstrap.dw.av
let method_4000: (
    arg0: {
        method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => unknown };
        getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number
) => number;
// 858 obf: bootstrap.dw.aH
let method_4001: (
    arg0:
        | {
              // 858 obf: bootstrap._fts
              getNode: () => { getWorldBoundingBox: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 858 obf: bootstrap._wmg
              method_1864: (arg0: boolean) => string;

              // 858 obf: bootstrap._vmm
              method_1958: () => number;

              // 858 obf: bootstrap._vmo
              method_1959: () => number;

              // 858 obf: bootstrap._ipl
              getSlotID: () => number;

              // 858 obf: bootstrap._vms
              method_1961: () => unknown;

              // 858 obf: bootstrap._vmq
              method_1960: () => number;

              // 858 obf: bootstrap._vmu
              method_1962: () => { method_2150: () => boolean; getVisLevel: () => number; getName: () => string };

              // 858 obf: bootstrap._lcq
              getTeam: () => number;

              // 858 obf: bootstrap._vmj
              isFriendChatMember: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 858 obf: bootstrap.dw.B
let method_4002: (
    arg0:
        | {
              // 858 obf: bootstrap._ohn
              method_2581: () =>
                  | { getActive: () => unknown; getOps: () => string[]; getCursor: (arg0: number) => number }
                  | { getReprioritiseAttackOp: () => number };

              // 858 obf: bootstrap._fey
              getDisplayName: () => string;

              // 858 obf: bootstrap._oht
              getVisLevel: () => unknown;

              // 858 obf: bootstrap._fts
              getNode: () => { getWorldBoundingBox: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 858 obf: bootstrap._ipl
              getSlotID: () => number;

              // 858 obf: bootstrap._oik
              method_2658: () => number;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => void;
// 858 obf: bootstrap.dw.R
let method_4003: (
    arg0:
        | {
              // 858 obf: bootstrap._duc
              getConfig: () => { getName: () => string; getOps: () => string[]; getCursor: (arg0: number) => number };

              // 858 obf: bootstrap._dud
              method_1129: () => { method_87: () => number };

              // 858 obf: bootstrap._fts
              getNode: () => { getWorldBoundingBox: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 858 obf: bootstrap._due
              getCoord: () => { x: number; z: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 858 obf: bootstrap.dw.X
let method_4004: (
    arg0:
        | {
              // 858 obf: bootstrap._fts
              getNode: () => { getWorldBoundingBox: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 858 obf: bootstrap._bme
              getLength: () => number;

              // 858 obf: bootstrap._iar
              method_2573: (arg0: number) => { objTypeID: number };

              // 858 obf: bootstrap._iap
              method_2111: () => { field_851: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 858 obf: bootstrap.dw.v
let method_4005: (
    arg0: string | null,
    arg1: string,
    arg2: number,
    arg3: MiniMenuAction | -1 | undefined,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: boolean,
    arg9: boolean,
    arg10: number,
    arg11: boolean,
    arg12?: unknown[] | null,
    arg13?: boolean
) => void;
// 858 obf: bootstrap.dw.aV
let method_4006: (
    arg0: {
        method_2650: () => unknown;
        method_2566: () => unknown;
        method_2649: () => number;
        method_2441: () => number;
        method_2644: () => number;
        method_2651: (arg0: string) => void;
        method_2543: () => number;
        method_33: () => unknown;
        method_2539: () => number;
    },
    arg1?: boolean
) => void;
// 858 obf: bootstrap.dw.aO
let method_4007: (arg0: MiniMenuGroup | undefined) => void;

// 858 obf: bootstrap.dw.aF
let field_4664: {
    // 858 obf: bootstrap.clientParameters
    clientParameters: { LANG: { value: { id: number } } };
    // 858 obf: bootstrap._cpt
    interfaceManager: {
        method_2446: () => unknown;
        method_2447: () => unknown;
        method_2434: () => boolean;
        method_2213: () => unknown;
        method_1794: () => void;
        method_2454: () => unknown;
        method_2456: () => unknown;
        method_2453: () => number;
        method_1515: (
            arg0: Component
        ) => { method_1493: () => boolean } | { method_1487: () => unknown } | { method_1488: (arg0: number) => unknown };
        method_2410: () => number;
        method_2458: () => number;
        method_2477: (arg0: Component, arg1: number) => number;
        method_2478: (arg0: Component) => string;
        method_2466: () => number;
        method_2465: () => number;
        method_1925: () => {
            method_1606: (arg0: unknown, arg1: number) => { method_33: unknown; getParentLayerID: unknown };
            getStaticComponent: (arg0: unknown) => unknown;
            getInterface: (arg0: unknown, arg1: boolean) => unknown;
        };
        getParentLayer$1: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
        method_2459: () => unknown;
        method_2460: () => unknown;
        getTargetParam: () => unknown;
    };
    // 858 obf: bootstrap._bxu
    field_1434: {
        getMiniMenuDefaults: () =>
            | { method_2654: () => unknown; method_2655: () => unknown; method_2656: () => unknown; method_2657: () => unknown }
            | { method_2569: () => unknown; method_2570: () => unknown };
        getGraphicsDefaults: () => { method_2182: () => unknown };
    };
    // 858 obf: bootstrap._bg
    field_33: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_930: unknown };

    // 858 obf: bootstrap._clx
    getOptions: () => { method_1032: () => boolean };

    // 858 obf: bootstrap._cli
    getMainState: () => number;
    // 858 obf: bootstrap._bi
    js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
    // 858 obf: bootstrap._ib
    configProvider: typeof ConfigProvider;

    // 858 obf: bootstrap._cll
    getUserDetails: () =>
        | { getPlayer: () => { getLevel: () => unknown } }
        | { getPlayer: () => { method_1868: () => unknown } }
        | { getPlayer: () => { method_1958: () => unknown; method_1960: () => unknown; getTeam: () => unknown } }
        | { getPlayer: () => { method_1958: () => unknown } }
        | { method_2001: () => unknown };
    // 858 obf: bootstrap._cmi
    sceneManager: {
        getActiveWorld: () => {
            method_1421: () => unknown;
            method_2034: () => unknown;
            method_2044: () => unknown;
            method_2061: (arg0: number, arg1: number, arg2: unknown[]) => void;
            method_1125: () => { isLinkBelow: unknown };
            getHeightMap: () => { method_1126: unknown };
        };
    };
    // 858 obf: bootstrap._cpr
    mapOverlayManager: { method_2518: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
};
// 858 obf: bootstrap.dw.s
const field_4665 = 500;
// 858 obf: bootstrap.dw.aD
const field_4666 = 400;
// 858 obf: bootstrap.dw.ao
let field_4667: string | undefined;

// 858 obf: bootstrap.dw.an
let field_4668: string;

// 858 obf: bootstrap.dw.al
let field_4669: unknown;

// 858 obf: bootstrap.dw.aj
let field_4670: unknown;

// 858 obf: bootstrap.dw.ai
let field_4671: string | undefined;

// 858 obf: bootstrap.dw.ag
let field_4672: unknown;

// 858 obf: bootstrap.dw.af
let field_4673: unknown;

// 858 obf: bootstrap.dw.ad
let field_4674: string | undefined;

// 858 obf: bootstrap.dw.Z
let field_4675: unknown;

// 858 obf: bootstrap.dw.ae
let field_4676 = false;

// 858 obf: bootstrap.dw.aE
let field_4677 = false;
// 858 obf: bootstrap.dw.C
let field_4678:
    | {
          // 858 obf: bootstrap._nps
          field_2154: LinkedList;

          // 858 obf: bootstrap._npx
          method_2645: () => number;
      }
    | undefined = undefined;
// 858 obf: bootstrap.dw.g
let field_4679: MiniMenuEntry;
// 858 obf: bootstrap.dw.aL
let field_4680 = 0;

// Candidate method: _bf = init

// 858 obf: bootstrap.dw.a4
// 858 obf: bootstrap.dw
export class MiniMenu {
    private constructor() {}

    // 858 obf: bootstrap.dw._cec
    static _CHOOSE_OPTION: string = field_4667!;

    // 858 obf: bootstrap.dw._ced
    static CANCEL: unknown = field_4668;

    // 858 obf: bootstrap.dw._cef
    static field_2164: unknown = field_4669;

    // 858 obf: bootstrap.dw._ceh
    static _MOREOPTIONS_TEXT: unknown = field_4670;

    // 858 obf: bootstrap.dw._cei
    static _CONTINUE: string = field_4671!;

    // 858 obf: bootstrap.dw._cej
    static _LEVEL: unknown = field_4672;

    // 858 obf: bootstrap.dw._cel
    static SELF: unknown = field_4673;

    // 858 obf: bootstrap.dw._cem
    static _ATTACK: string = field_4674!;

    // 858 obf: bootstrap.dw._ceo
    static SKILL: unknown = field_4675;

    // 858 obf: bootstrap.dw.isOpen
    static isOpen(): boolean {
        return field_4676;
    }

    // 858 obf: bootstrap.dw._qb
    static method_642(): number {
        return field_4680;
    }

    // 858 obf: bootstrap.dw._cep
    static method_2547(): number {
        return field_4688;
    }

    // 858 obf: bootstrap.dw._ceq
    static method_2659(): number {
        return field_4691;
    }

    // 858 obf: bootstrap.dw._ces
    static method_2564(arg0: number): void {
        field_4691 = arg0;
    }

    // 858 obf: bootstrap.dw._cet
    static method_2545(): { method_2624: () => unknown; method_909: () => string; method_2441: () => number } | undefined {
        return field_4700;
    }

    // 858 obf: bootstrap.dw._ceu
    static method_2546():
        | {
              method_2441: () => number;
              method_2644: () => number;
              method_2651: (arg0: string) => void;
              method_2543: () => number;
              method_33: () => unknown;
              method_2539: () => number;
          }
        | undefined {
        return field_4702;
    }

    // 858 obf: bootstrap.dw._cev
    static method_2417(): unknown[] {
        return field_4703;
    }

    // 858 obf: bootstrap.dw._cex
    static method_2550(): unknown {
        return field_4710;
    }

    // 858 obf: bootstrap.dw._cez
    static method_2563(arg0: boolean): void {
        if (arg0) {
            field_4712 = field_4710 as
                | {
                      // 858 obf: bootstrap._zi
                      method_2635: () => number;

                      // 858 obf: bootstrap._yr
                      method_2627: () => number;

                      // 858 obf: bootstrap._yu
                      method_2629: () => number;

                      // 858 obf: bootstrap._yq
                      method_2626: () => number;

                      // 858 obf: bootstrap._zm
                      method_904: () => unknown;

                      // 858 obf: bootstrap._ze
                      method_2633: () => number;

                      // 858 obf: bootstrap._zs
                      method_2639: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_2441: () => number;
                                    method_2644: () => number;
                                    method_2651: (arg0: string) => void;
                                    method_2543: () => number;
                                    method_33: () => unknown;
                                    method_2539: () => number;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_2645: () => number;
                                    field_2154: { getLength: () => number; getFirst: () => unknown; getNext: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        } else {
            field_4712 = field_4711 as
                | {
                      // 858 obf: bootstrap._zi
                      method_2635: () => number;

                      // 858 obf: bootstrap._yr
                      method_2627: () => number;

                      // 858 obf: bootstrap._yu
                      method_2629: () => number;

                      // 858 obf: bootstrap._yq
                      method_2626: () => number;

                      // 858 obf: bootstrap._zm
                      method_904: () => unknown;

                      // 858 obf: bootstrap._ze
                      method_2633: () => number;

                      // 858 obf: bootstrap._zs
                      method_2639: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_2441: () => number;
                                    method_2644: () => number;
                                    method_2651: (arg0: string) => void;
                                    method_2543: () => number;
                                    method_33: () => unknown;
                                    method_2539: () => number;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_2645: () => number;
                                    field_2154: { getLength: () => number; getFirst: () => unknown; getNext: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 858 obf: bootstrap.dw._cfb
    static method_2549(): void {
        const var1 = field_4712 === field_4710;
        field_4710 = (
            MiniMenuGroupRenderer as ((arg0: typeof field_4664) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
        )(field_4664);
        if (var1) {
            field_4712 = field_4710 as
                | {
                      // 858 obf: bootstrap._zi
                      method_2635: () => number;

                      // 858 obf: bootstrap._yr
                      method_2627: () => number;

                      // 858 obf: bootstrap._yu
                      method_2629: () => number;

                      // 858 obf: bootstrap._yq
                      method_2626: () => number;

                      // 858 obf: bootstrap._zm
                      method_904: () => unknown;

                      // 858 obf: bootstrap._ze
                      method_2633: () => number;

                      // 858 obf: bootstrap._zs
                      method_2639: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_2441: () => number;
                                    method_2644: () => number;
                                    method_2651: (arg0: string) => void;
                                    method_2543: () => number;
                                    method_33: () => unknown;
                                    method_2539: () => number;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_2645: () => number;
                                    field_2154: { getLength: () => number; getFirst: () => unknown; getNext: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 858 obf: bootstrap.dw._cfc
    static field_2165: number;

    // 858 obf: bootstrap.dw._cfe
    static method_2660: (arg0: number, arg1: string, arg2: number, arg3: unknown) => void;

    // 858 obf: bootstrap.dw._cfg
    static method_2661: (arg0: string, arg1: number) => void;

    // 858 obf: bootstrap.dw._bf
    static method_7: (arg0: {
        // 858 obf: bootstrap.clientParameters
        clientParameters: { LANG: { value: { id: number } } };
        // 858 obf: bootstrap._cpt
        interfaceManager: {
            method_2446: () => unknown;
            method_2447: () => unknown;
            method_2434: () => boolean;
            method_2213: () => unknown;
            method_1794: () => void;
            method_2454: () => unknown;
            method_2456: () => unknown;
            method_2453: () => number;
            method_1515: (
                arg0: Component
            ) => { method_1493: () => boolean } | { method_1487: () => unknown } | { method_1488: (arg0: number) => unknown };
            method_2410: () => number;
            method_2458: () => number;
            method_2477: (arg0: Component, arg1: number) => number;
            method_2478: (arg0: Component) => string;
            method_2466: () => number;
            method_2465: () => number;
            method_1925: () => {
                method_1606: (arg0: unknown, arg1: number) => { method_33: unknown; getParentLayerID: unknown };
                getStaticComponent: (arg0: unknown) => unknown;
                getInterface: (arg0: unknown, arg1: boolean) => unknown;
            };
            getParentLayer$1: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
            method_2459: () => unknown;
            method_2460: () => unknown;
            getTargetParam: () => unknown;
        };
        // 858 obf: bootstrap._bxu
        field_1434: {
            getMiniMenuDefaults: () =>
                | { method_2654: () => unknown; method_2655: () => unknown; method_2656: () => unknown; method_2657: () => unknown }
                | { method_2569: () => unknown; method_2570: () => unknown };
            getGraphicsDefaults: () => { method_2182: () => unknown };
        };
        // 858 obf: bootstrap._bg
        field_33: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_930: unknown };

        // 858 obf: bootstrap._clx
        getOptions: () => { method_1032: () => boolean };

        // 858 obf: bootstrap._cli
        getMainState: () => number;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;

        // 858 obf: bootstrap._cll
        getUserDetails: () =>
            | { getPlayer: () => { getLevel: () => unknown } }
            | { getPlayer: () => { method_1868: () => unknown } }
            | { getPlayer: () => { method_1958: () => unknown; method_1960: () => unknown; getTeam: () => unknown } }
            | { getPlayer: () => { method_1958: () => unknown } }
            | { method_2001: () => unknown };
        // 858 obf: bootstrap._cmi
        sceneManager: {
            getActiveWorld: () => {
                method_1421: () => unknown;
                method_2034: () => unknown;
                method_2044: () => unknown;
                method_2061: (arg0: number, arg1: number, arg2: unknown[]) => void;
                method_1125: () => { isLinkBelow: unknown };
                getHeightMap: () => { method_1126: unknown };
            };
        };
        // 858 obf: bootstrap._cpr
        mapOverlayManager: { method_2518: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
    }) => void;

    // 858 obf: bootstrap.dw._cbq
    static changeMainState: (arg0?: unknown, arg1?: unknown) => void;

    // 858 obf: bootstrap.dw._cfx
    static method_2647: (
        arg0: {
            // 858 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number
    ) => number;

    // 858 obf: bootstrap.dw._cga
    static method_2662: (
        arg0: {
            // 858 obf: bootstrap._nps
            field_2154: LinkedList;

            // 858 obf: bootstrap._npx
            method_2645: () => number;
        },
        arg1: number
    ) => undefined;

    // 858 obf: bootstrap.dw._rv
    static mainLogic: () => void;

    // 858 obf: bootstrap.dw._cfz
    static method_2426: (arg0: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap.y
        y: number;
    }) => void;

    // 858 obf: bootstrap.dw._cgc
    static method_2548: () => void;

    // 858 obf: bootstrap.dw._cge
    static method_2621: (arg0: {
        // 858 obf: bootstrap._qkr
        method_2565: () => string;

        // 858 obf: bootstrap._qkq
        method_2566: () => unknown;

        // 858 obf: bootstrap._qlf
        method_2567: () => unknown;
    }) => string;

    // 858 obf: bootstrap.dw._cgi
    static method_2622: (arg0: unknown) => {} | null;

    // 858 obf: bootstrap.dw._cgk
    static method_2663: () => boolean;

    // 858 obf: bootstrap.dw._cgm
    static method_2416: () => string;

    // 858 obf: bootstrap.dw._cgo
    static method_2441: () => number;

    // 858 obf: bootstrap.dw._bff
    static reset: () => void;

    // 858 obf: bootstrap.dw._cgs
    static method_2443: (arg0: Component) => void;

    // 858 obf: bootstrap.dw._cgu
    static method_2664: (arg0: {
        getLevel: () => unknown;
        method_2581: () =>
            | { getActive: () => unknown; getOps: () => string[]; getCursor: (arg0: number) => number }
            | { getReprioritiseAttackOp: () => number };
        getDisplayName: () => string;
        getVisLevel: () => unknown;
        getNode: () => { getWorldBoundingBox: () => { intersectLine: (arg0: unknown, arg1: unknown) => unknown } };
        getSlotID: () => number;
        method_2658: () => number;
    }) => void;

    // 858 obf: bootstrap.dw._cgw
    static method_2665: (
        arg0: { method_2510: () => string[]; method_87: () => number; method_2511: () => string; getCategory: () => number } | undefined
    ) => void;

    // 858 obf: bootstrap.dw._cgy
    static method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => undefined;

    // 858 obf: bootstrap.dw._cha
    static method_2408: (arg0: number, arg1: number, arg2: number) => void;

    // 858 obf: bootstrap.dw._cif
    static method_2442: (arg0: number) => void;

    // 858 obf: bootstrap.dw._cig
    static method_2666: (arg0: unknown) => boolean;

    // 858 obf: bootstrap.dw._il
    static mainDraw: () => undefined;

    // 858 obf: bootstrap.dw._cih
    static method_2646: () => undefined;

    // 858 obf: bootstrap.dw._cij
    static method_2544: (arg0: unknown, arg1: number) => boolean;
}

// 858 obf: bootstrap.dw.a2
let field_4681 = new Array<{
    method_2441: () => number;
    method_2644: () => number;
    method_2651: (arg0: string) => void;
    method_2543: () => number;
    method_33: () => unknown;
    method_2539: () => number;
}>(field_4665);
// 858 obf: bootstrap.dw.aQ
let field_4682 = 0;
// 858 obf: bootstrap.dw.a
const field_4683 = new Array<unknown>(field_4665);
// 858 obf: bootstrap.dw.i
let field_4684 = 0;
// 858 obf: bootstrap.dw.ax
const field_4685 = new Array<unknown>(field_4665);
// 858 obf: bootstrap.dw.d
let field_4686 = 0;
// 858 obf: bootstrap.dw.Q
const field_4687 = new Array<unknown>(field_4665);
// 858 obf: bootstrap.dw.aq
let field_4688 = 0;

// 858 obf: bootstrap.dw.J
let field_4689: Record<number, (MiniMenuGroup | undefined)[]> = {};
// 858 obf: bootstrap.dw.y
const field_4690 = new LinkedList();
// 858 obf: bootstrap.dw.D
let field_4691 = -1;

// 858 obf: bootstrap.dw.I
let field_4692: number;
let field_4693: number;
let field_4694: number;
let field_4695: number;
// 858 obf: bootstrap.dw.O
let field_4696: number;
let field_4697: number;
let field_4698: number;
let field_4699: number;
// 858 obf: bootstrap.dw.aT
let field_4700:
    | {
          // 858 obf: bootstrap._qlk
          method_2624: () => unknown;

          // 858 obf: bootstrap._ets
          method_909: () => string;

          // 858 obf: bootstrap._cgo
          method_2441: () => number;
      }
    | undefined = undefined;

// 858 obf: bootstrap.dw.a0
let field_4701:
    | {
          // 858 obf: bootstrap._qkt
          method_2644: () => number;
      }
    | undefined = undefined;
// 858 obf: bootstrap.dw.k
let field_4702:
    | {
          method_2441: () => number;
          method_2644: () => number;
          method_2651: (arg0: string) => void;
          method_2543: () => number;
          method_33: () => unknown;
          method_2539: () => number;
      }
    | undefined = undefined;

// 858 obf: bootstrap.dw.aK
let field_4703 = new Array<null>(0);

// 858 obf: bootstrap.dw.ac
const field_4704 = 0;
// 858 obf: bootstrap.dw.aU
const field_4705 = 1;
// 858 obf: bootstrap.dw.aS
const field_4706 = 2;
// 858 obf: bootstrap.dw.q
let field_4707 = field_4704;
// 858 obf: bootstrap.dw.aM
let field_4708:
    | {
          // 858 obf: bootstrap._qlk
          method_2624: () => unknown;

          // 858 obf: bootstrap._ets
          method_909: () => string;

          // 858 obf: bootstrap._cgo
          method_2441: () => number;
      }
    | undefined = undefined;
// 858 obf: bootstrap.dw.b
let field_4709: Cross;
// 858 obf: bootstrap.dw.az
let field_4710: unknown;

// 858 obf: bootstrap.dw.aY
let field_4711: unknown;
// 858 obf: bootstrap.dw.am
let field_4712:
    | {
          // 858 obf: bootstrap._zi
          method_2635: () => number;

          // 858 obf: bootstrap._yr
          method_2627: () => number;

          // 858 obf: bootstrap._yu
          method_2629: () => number;

          // 858 obf: bootstrap._yq
          method_2626: () => number;

          // 858 obf: bootstrap._zm
          method_904: () => unknown;

          // 858 obf: bootstrap._ze
          method_2633: () => number;

          // 858 obf: bootstrap._zs
          method_2639: (
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4:
                  | unknown[]
                  | {
                        method_2441: () => number;
                        method_2644: () => number;
                        method_2651: (arg0: string) => void;
                        method_2543: () => number;
                        method_33: () => unknown;
                        method_2539: () => number;
                    }[],
              arg5: number,
              arg6: boolean,
              arg7?: number,
              arg8?: number,
              arg9?: number,
              arg10?: number,
              arg11?: { method_2645: () => number; field_2154: LinkedList } | undefined,
              arg12?: LinkedList,
              arg13?: number
          ) => void;
      }
    | undefined = undefined;

// 858 obf: bootstrap.dw.W
const method_4008 = MiniMenu.method_2563;

// 858 obf: bootstrap.dw.K
const field_4713 = 0;
// 858 obf: bootstrap.dw.S
const field_4714 = 8;
// 858 obf: bootstrap.dw._cfc
MiniMenu.field_2165 = field_4714;
// 858 obf: bootstrap.dw.ak
const field_4715 = [
    MiniMenuAction.OP_PLAYER1,
    MiniMenuAction.OP_PLAYER2,
    MiniMenuAction.OP_PLAYER3,
    MiniMenuAction.OP_PLAYER4,
    MiniMenuAction.OP_PLAYER5,
    MiniMenuAction.OP_PLAYER6,
    MiniMenuAction.OP_PLAYER7,
    MiniMenuAction.OP_PLAYER8,
    MiniMenuAction.OP_PLAYER9,
    MiniMenuAction.OP_PLAYER10,
    MiniMenuAction.OP_PLAYER1_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER2_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER3_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER4_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER5_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER6_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER7_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER8_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER9_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER10_LOWPRIORITY
];
// 858 obf: bootstrap.dw.ah
const field_4716 = new Array<string>(field_4714);
// 858 obf: bootstrap.dw.aX
const field_4717 = new Array<number>(field_4714);
// 858 obf: bootstrap.dw.V
const field_4718 = new Array<unknown>(field_4714);

// 858 obf: bootstrap.dw._cfe
MiniMenu.method_2660 = (arg0: number, arg1: string, arg2: number, arg3: unknown): void => {
    field_4716[arg0 - 1] = arg1;
    field_4717[arg0 - 1] = arg2;
    field_4718[arg0 - 1] = arg3;
};
// 858 obf: bootstrap.dw.L
let field_4719: string;
// 858 obf: bootstrap.dw.m
let field_4720 = -1;

// 858 obf: bootstrap.dw._cfg
MiniMenu.method_2661 = (arg0: string, arg1: number): void => {
    field_4719 = arg0;
    field_4720 = arg1;
};
// 858 obf: bootstrap.dw.aN
const field_4721 = mat4.create();
// 858 obf: bootstrap.dw.a1
const field_4722 = new Float32Array(4);
// 858 obf: bootstrap.dw.ap
const field_4723 = new Float32Array(4);
// 858 obf: bootstrap.dw.aR
const field_4724 = vec3.create();
// 858 obf: bootstrap.dw.T
const field_4725: unknown[] = [];

// 858 obf: bootstrap.dw._bf
MiniMenu.method_7 = (arg0): void => {
    field_4664 = arg0;
    (MiniMenuInterfaceActions.method_7 as ((arg0: typeof field_4664) => void) & typeof MiniMenuInterfaceActions.method_7)(field_4664);
    (MiniMenuActionsThreeDView.method_7 as ((arg0: typeof field_4664) => void) & typeof MiniMenuActionsThreeDView.method_7)(field_4664);
    field_4709 = new Cross();
    field_4711 = (MiniMenuRenderer as ((arg0: typeof field_4664) => MiniMenuRenderer) & typeof MiniMenuRenderer)(field_4664);
    field_4710 = (
        MiniMenuGroupRenderer as ((arg0: typeof field_4664) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
    )(field_4664);
    method_4008(false);
    const var1 = field_4664.clientParameters.LANG.value.id;
    MiniMenu._CHOOSE_OPTION = field_4667 = LocalisedText._CHOOSE_OPTION[var1];
    MiniMenu.CANCEL = field_4668 = LocalisedText.CANCEL[var1];
    MiniMenu.field_2164 = field_4669 = LocalisedText._MINISEPERATOR_TEXT[var1];
    MiniMenu._MOREOPTIONS_TEXT = field_4670 = LocalisedText._MOREOPTIONS_TEXT[var1];
    MiniMenu._CONTINUE = field_4671 = LocalisedText._CONTINUE[var1];
    MiniMenu._LEVEL = field_4672 = LocalisedText._LEVEL[var1];
    MiniMenu.SELF = field_4673 = LocalisedText.SELF[var1];
    MiniMenu._ATTACK = field_4674 = LocalisedText._ATTACK[var1];
    MiniMenu.SKILL = field_4675 = LocalisedText.SKILL[var1];
    field_4719 = LocalisedText.WALK_HERE[var1];
    field_4679 = MiniMenuEntry({
        opbase: '',
        option: field_4668,
        optype: MiniMenuAction.CANCEL,
        opcursor: -1,
        field_2156: -1,
        field_2157: -1,
        field_2158: 0,
        field_2159: 0,
        field_2160: true,
        otherLevel: false,
        field_2161: -1,
        field_2162: false,
        field_2163: null
    });
};
// 858 obf: bootstrap.dw.aC
const method_4009 = MiniMenu.method_7;

// 858 obf: bootstrap.dw._cbq
MiniMenu.changeMainState = (arg0?: unknown, arg1?: unknown): void => {
    method_3996();
};
// 858 obf: bootstrap.dw.aW
const method_4010 = MiniMenu.changeMainState;

// 858 obf: bootstrap.dw.ar
const method_4011 = (
    arg0: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap.y
        y: number;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5?: number
): boolean => {
    let var1 = 0;
    if (arg5 !== undefined) {
        var1 = arg5;
    }
    return arg0.x >= arg1 - var1 && arg0.x <= arg1 + arg3 + var1 && arg0.y >= arg2 - var1 && arg0.y <= arg2 + arg4 + var1;
};

// 858 obf: bootstrap.dw.au
const method_4012 = (
    arg0: {
        // 858 obf: bootstrap.eventOccurred
        eventOccurred: (
            arg0: {
                // 858 obf: bootstrap.position
                position: unknown;
            },
            arg1: unknown,
            arg2: unknown
        ) => boolean;
    },
    arg1: {
        // 858 obf: bootstrap.position
        position: unknown;
    }
): boolean =>
    arg0 !== undefined && arg0.eventOccurred(arg1, field_4664.interfaceManager.method_2446(), field_4664.interfaceManager.method_2447());

// 858 obf: bootstrap.dw._cfx
MiniMenu.method_2647 = (arg0, arg1: number, arg2: number): number => {
    arg2 += field_4712!.method_2635();
    for (let var1 = 0; var1 < arg1; var1++) {
        if (arg0.y > arg2 - field_4712!.method_2627() && arg0.y < arg2 + field_4712!.method_2629()) {
            return arg1 - 1 - var1;
        }
        arg2 += field_4712!.method_2626();
    }
    return -1;
};
// 858 obf: bootstrap.dw.H
const method_4013 = MiniMenu.method_2647;

// 858 obf: bootstrap.dw._rv
MiniMenu.mainLogic = () => {
    field_4662.clean(200);
    const var1 = field_4664.field_1434.getMiniMenuDefaults();
    field_4709.mainLogic();
    field_4684 = 0;
    field_4686 = 0;
    field_4681.length = field_4680;
    let var2 = field_4680;
    for (let var3 = 0; var3 < var2; var3++) {
        const var4 = field_4681[var3];
        const var5 = var4.method_2644();
        if ((var5 as typeof var5 & { id: number }).id < 1e3) {
            field_4681.splice(var3, 1);
            var3--;
            var2--;
            if ((var5 as number | typeof MiniMenuAction.TGT_GROUND) === MiniMenuAction.TGT_GROUND || (var5 as number | typeof MiniMenuAction.TGT_LOC) === MiniMenuAction.TGT_LOC || (var5 as number | typeof MiniMenuAction.TGT_NPC) === MiniMenuAction.TGT_NPC || (var5 as number | typeof MiniMenuAction.TGT_OBJ) === MiniMenuAction.TGT_OBJ || (var5 as number | typeof MiniMenuAction.TGT_PLAYER) === MiniMenuAction.TGT_PLAYER || (var5 as number | typeof MiniMenuAction.TGT_SELF) === MiniMenuAction.TGT_SELF || (var5 as number | typeof MiniMenuAction.IF_BUTTONT) === MiniMenuAction.IF_BUTTONT) {
                field_4687[field_4686++] = var4;
            } else {
                field_4685[field_4684++] = var4;
            }
        }
    }
    field_4681.length = var2;
    field_4685.length = field_4684;
    field_4681.push.apply(
        field_4681,
        field_4685 as {
            method_2441: () => number;
            method_2644: () => number;
            method_2651: (arg0: string) => void;
            method_2543: () => number;
            method_33: () => unknown;
            method_2539: () => number;
        }[]
    );
    field_4687.length = field_4686;
    field_4681.push.apply(
        field_4681,
        field_4687 as {
            method_2441: () => number;
            method_2644: () => number;
            method_2651: (arg0: string) => void;
            method_2543: () => number;
            method_33: () => unknown;
            method_2539: () => number;
        }[]
    );
    const var6 = field_4681;
    if (field_4682 > 0) {
        field_4681 = field_4683 as {
            method_2441: () => number;
            method_2644: () => number;
            method_2651: (arg0: string) => void;
            method_2543: () => number;
            method_33: () => unknown;
            method_2539: () => number;
        }[];
        field_4680 = field_4682;
    }
    if (field_4680 > 1) {
        const var7 = field_4700;
        (field_4700 as
            | {
                  // 858 obf: bootstrap._qlk
                  method_2624: () => unknown;

                  // 858 obf: bootstrap._ets
                  method_909: () => string;

                  // 858 obf: bootstrap._cgo
                  method_2441: () => number;
              }
            | {
                  method_2441: () => number;
                  method_2644: () => number;
                  method_2651: (arg0: string) => void;
                  method_2543: () => number;
                  method_33: () => unknown;
                  method_2539: () => number;
              }
            | undefined) = field_4681[field_4680 - 1];
        if (field_4703.length === 0 || (var7 !== undefined && !(var7 as typeof var7 & { method_2653: (arg0: unknown) => unknown }).method_2653(field_4700!.method_2624()))) {
            method_3995();
        }
        field_4701 = field_4681[field_4680 - 1];
        if (field_4680 > 2) {
            field_4702 = field_4681[field_4680 - 2];
        } else {
            field_4702 = undefined;
        }
    } else {
        field_4700 = undefined;
        field_4701 = undefined;
        field_4702 = undefined;
    }
    const var8 = field_4712!.method_904();
    if (var8 === null) {
        return;
    }
    const var9 = (var8 as typeof var8 & { method_883: () => unknown }).method_883();
    if (!field_4676) {
        field_4677 =
            (field_4691 !== -1 && field_4680 >= field_4691) ||
            field_4712!.method_2626() * field_4680 + field_4712!.method_2633() > field_4664.field_33.getCanvasHeight();
    }
    let var10: unknown;
    const var11 = Mouse.method_857();
    if (var11 !== undefined) {
        var10 = var11.position;
    } else {
        var10 = Mouse.method_856();
    }
    if (field_4676) {
        if (
            (method_4012 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_4012)(
                (
                    var1 as typeof var1 & {
                        method_2654: () => {
                            // 858 obf: bootstrap.eventOccurred
                            eventOccurred: (
                                arg0: {
                                    // 858 obf: bootstrap.position
                                    position: unknown;
                                },
                                arg1: unknown,
                                arg2: unknown
                            ) => boolean;
                        };
                    }
                ).method_2654(),
                var11
            )
        ) {
            if (
                field_4678 !== undefined &&
                method_4011(
                    var10 as {
                        // 858 obf: bootstrap.x
                        x: number;
                        // 858 obf: bootstrap.y
                        y: number;
                    },
                    field_4696,
                    field_4697,
                    field_4698,
                    field_4699
                )
            ) {
                const var12 = method_4013(var10 as { y: number }, field_4678.method_2645(), field_4697);
                if (var12 !== -1) {
                    let var13 = field_4678.field_2154.getLength();
                    for (let var14 = field_4678.field_2154.getFirst(); var14 !== null; var14 = field_4678.field_2154.getNext()) {
                        if (var12 === --var13) {
                            (
                                method_3989 as ((
                                    arg0:
                                        | {
                                              // 858 obf: bootstrap._qkt
                                              method_2644: () => { execute: (arg0: unknown) => void; type: number };

                                              // 858 obf: bootstrap._qkx
                                              method_2540: () => number;
                                          }
                                        | undefined,
                                    arg1: typeof var10
                                ) => void) &
                                    typeof method_3989
                            )(
                                var14 as
                                    | {
                                          // 858 obf: bootstrap._qkt
                                          method_2644: () => { execute: (arg0: unknown) => void; type: number };

                                          // 858 obf: bootstrap._qkx
                                          method_2540: () => number;
                                      }
                                    | undefined,
                                var10
                            );
                        }
                    }
                }
                method_3991();
            } else if (
                method_4011(
                    var10 as {
                        // 858 obf: bootstrap.x
                        x: number;
                        // 858 obf: bootstrap.y
                        y: number;
                    },
                    field_4692,
                    field_4693,
                    field_4694,
                    field_4695
                )
            ) {
                if (!field_4677) {
                    const var15 = method_4013(var10 as { y: number }, field_4680, field_4693);
                    if (var15 !== -1) {
                        (
                            method_3989 as ((
                                arg0: {
                                    method_2441: () => number;
                                    method_2644: () => number;
                                    method_2651: (arg0: string) => void;
                                    method_2543: () => number;
                                    method_33: () => unknown;
                                    method_2539: () => number;
                                },
                                arg1: typeof var10
                            ) => void) &
                                typeof method_3989
                        )(field_4681[var15], var10);
                    }
                    method_3991();
                } else {
                    const var16 = method_4013(var10 as { y: number }, field_4688, field_4693);
                    if (var16 !== -1) {
                        let var17 = field_4690.getLength();
                        for (
                            let var18 = field_4690.getFirst() as {
                                // 858 obf: bootstrap._nps
                                field_2154: LinkedList;

                                // 858 obf: bootstrap._npx
                                method_2645: () => number;
                            };
                            var18 !== null;
                            var18 = field_4690.getNext() as {
                                // 858 obf: bootstrap._nps
                                field_2154: LinkedList;

                                // 858 obf: bootstrap._npx
                                method_2645: () => number;
                            }
                        ) {
                            if (var16 === --var17) {
                                (
                                    method_3989 as ((
                                        arg0:
                                            | {
                                                  // 858 obf: bootstrap._qkt
                                                  method_2644: () => { execute: (arg0: unknown) => void; type: number };

                                                  // 858 obf: bootstrap._qkx
                                                  method_2540: () => number;
                                              }
                                            | undefined,
                                        arg1: typeof var10
                                    ) => void) &
                                        typeof method_3989
                                )(
                                    var18.field_2154.getFirst() as
                                        | {
                                              // 858 obf: bootstrap._qkt
                                              method_2644: () => { execute: (arg0: unknown) => void; type: number };

                                              // 858 obf: bootstrap._qkx
                                              method_2540: () => number;
                                          }
                                        | undefined,
                                    var10
                                );
                                method_3991();
                            }
                        }
                    }
                }
            }
        } else {
            let var19 = false;
            if (field_4678 !== undefined) {
                if (
                    !method_4011(
                        var10 as {
                            // 858 obf: bootstrap.x
                            x: number;
                            // 858 obf: bootstrap.y
                            y: number;
                        },
                        field_4696,
                        field_4697,
                        field_4698,
                        field_4699,
                        10
                    )
                ) {
                    method_3992();
                } else {
                    var19 = true;
                }
            }
            if (!var19) {
                if (
                    !method_4011(
                        var10 as {
                            // 858 obf: bootstrap.x
                            x: number;
                            // 858 obf: bootstrap.y
                            y: number;
                        },
                        field_4692,
                        field_4693,
                        field_4694,
                        field_4695,
                        10
                    )
                ) {
                    method_3991();
                } else if (field_4677) {
                    const var20 = method_4013(var10 as { y: number }, field_4688, field_4693);
                    const var21 = field_4693 + field_4712!.method_2635() + (field_4688 - var20) * field_4712!.method_2626();
                    let var22 = field_4690.getLength();
                    if (var20 !== -1) {
                        for (
                            let var23 = field_4690.getFirst() as {
                                // 858 obf: bootstrap._nps
                                field_2154: LinkedList;

                                // 858 obf: bootstrap._npx
                                method_2645: () => number;
                            };
                            var23 !== null;
                            var23 = field_4690.getNext() as {
                                // 858 obf: bootstrap._nps
                                field_2154: LinkedList;

                                // 858 obf: bootstrap._npx
                                method_2645: () => number;
                            }
                        ) {
                            if (var20 === --var22 && var23.method_2645() > 1) {
                                MiniMenu.method_2662(var23, var21);
                            }
                        }
                    }
                }
            }
        }
    } else {
        const var24 = (method_4012 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_4012)(
            (
                var1 as typeof var1 & {
                    method_2655: () => {
                        // 858 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 858 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_2655(),
            var11
        );
        const var25 = (method_4012 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_4012)(
            (
                var1 as typeof var1 & {
                    method_2656: () => {
                        // 858 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 858 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_2656(),
            var11
        );
        let var26 = (method_4012 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_4012)(
            (
                var1 as typeof var1 & {
                    method_2657: () => {
                        // 858 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 858 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_2657(),
            var11
        );
        if (var24 || var25) {
            if ((field_4664.getOptions().method_1032() && field_4680 > 2) || method_3994()) {
                var26 = true;
            }
        }
        const var27 = ComponentDrag.method_1606() !== null || field_4664.interfaceManager.method_2434();
        if (var26 && field_4680 > 0) {
            if (!var27) {
                method_3990(
                    var10 as {
                        // 858 obf: bootstrap.x
                        x: number;
                        // 858 obf: bootstrap.y
                        y: number;
                    }
                );
            } else {
                field_4707 = field_4706;
            }
        } else if (var25) {
            if (field_4702 !== undefined) {
                (method_3989 as ((arg0: typeof field_4702, arg1: typeof var10) => void) & typeof method_3989)(field_4702, var10);
            }
        } else if (var24) {
            if (field_4700 != undefined) {
                if (var27) {
                    field_4707 = field_4705;
                    field_4708 = field_4700;
                } else {
                    (method_3989 as ((arg0: typeof field_4700, arg1: typeof var10) => void) & typeof method_3989)(field_4700, var10);
                }
            } else if (field_4664.interfaceManager.method_2213()) {
                field_4664.interfaceManager.method_1794();
            }
        }

        if (!var27) {
            field_4707 = field_4704;
            field_4708 = undefined;
        }
    }
    field_4682 = 0;
    field_4681 = var6;
};

// 858 obf: bootstrap.dw._cfz
MiniMenu.method_2426 = (arg0: {
    // 858 obf: bootstrap.x
    x: number;
    // 858 obf: bootstrap.y
    y: number;
}): void => {
    if (field_4707 === field_4705) {
        (method_3989 as ((arg0_2: typeof field_4708, arg1: typeof arg0) => void) & typeof method_3989)(field_4708, arg0);
    } else if (field_4707 === field_4706) {
        method_3990(arg0);
    }

    field_4707 = field_4704;
    field_4708 = undefined;
};
// 858 obf: bootstrap.dw.F
const method_4014 = MiniMenu.method_2426;

// 858 obf: bootstrap.dw.aB
method_3989 = (
    arg0:
        | {
              // 858 obf: bootstrap._qkt
              method_2644: () => { execute: (arg0: unknown) => void; type: number };

              // 858 obf: bootstrap._qkx
              method_2540: () => number;
          }
        | undefined,
    arg1
) => {
    if (field_4664.getMainState() === ClientState.field_909) {
        return;
    }
    const var1 = arg0!.method_2644();
    if (var1.execute !== undefined) {
        var1.execute(arg0);
        if ((var1 === MiniMenuAction.WALK && arg0!.method_2540() !== MiniMenuActionType.INTERFACE) || var1 === MiniMenuAction.FACE_SQUARE || var1 === MiniMenuAction.TGT_GROUND) {
            field_4709.method_2153(arg1.x, arg1.y, CrossType.field_1862);
        } else if (var1 !== MiniMenuAction.CANCEL && var1.type !== MiniMenuActionType.INTERFACE && var1.type !== MiniMenuActionType.MAP && arg0!.method_2540() !== MiniMenuActionType.INTERFACE) {
            field_4709.method_2153(arg1.x, arg1.y, CrossType.field_1863);
        }
    }
    if (var1 === MiniMenuAction.TGT_BUTTON) {
        return;
    }
    if (field_4664.interfaceManager.method_2213()) {
        field_4664.interfaceManager.method_1794();
    }
};

// 858 obf: bootstrap.dw.M
method_3990 = (arg0) => {
    if (!field_4664.field_1434.getGraphicsDefaults().method_2182()) {
        if (field_4680 === 1) {
            return;
        }
    }
    const var1 = field_4712!.method_904();
    if (var1 === null) {
        return;
    }
    let var2 = (
        FontRenderer.method_896 as ((
            arg0: typeof field_4667,
            arg1: { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_896
    )(
        field_4667,
        var1 as { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } }
    );
    let var3: number;
    if (!field_4677) {
        for (let var4 = 0; var4 < field_4680; var4++) {
            const var5 = (
                method_3993 as ((
                    arg0: {
                        method_2441: () => number;
                        method_2644: () => number;
                        method_2651: (arg0: string) => void;
                        method_2543: () => number;
                        method_33: () => unknown;
                        method_2539: () => number;
                    },
                    arg1: typeof var1
                ) => number) &
                    typeof method_3993
            )(field_4681[var4], var1);
            if (var5 > var2) {
                var2 = var5;
            }
        }
        var2 += 8;
        var3 = field_4712!.method_2626() * field_4680 + 21;
        field_4695 = field_4712!.method_2626() * field_4680 + field_4712!.method_2633();
    } else {
        for (let var6 = field_4690.getFirst(); var6 !== null; var6 = field_4690.getNext()) {
            const var7 = (var6 as typeof var6 & { field_2154: { getFirst: () => unknown } }).field_2154.getFirst();
            let var8 = (var7 as { method_2566: () => string }).method_2566();
            if (var8 === '') {
                var8 += (var6 as typeof var6 & { field_2154: { getFirst: () => { method_909: () => string } } }).field_2154
                    .getFirst()
                    .method_909();
            } else {
                var8 += '  >';
            }
            const var9 = (
                FontRenderer.method_896 as ((
                    arg0: unknown,
                    arg1: {
                        method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    typeof FontRenderer.method_896
            )(
                var8,
                var1 as {
                    method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown };
                }
            );
            if (var9 > var2) {
                var2 = var9;
            }
        }
        var2 += 8;
        var3 = field_4712!.method_2626() * field_4688 + 21;
        field_4695 = field_4712!.method_2626() * field_4688 + field_4712!.method_2633();
    }
    var2 += 10;
    let var10 = Math.floor(arg0.x - var2 / 2);
    if (var10 + var2 > field_4664.field_33.getCanvasWidth()) {
        var10 = field_4664.field_33.getCanvasWidth() - var2;
    }
    if (var10 < 0) {
        var10 = 0;
    }
    let var11 = arg0.y;
    if (var11 + var3 > field_4664.field_33.getCanvasHeight()) {
        var11 = field_4664.field_33.getCanvasHeight() - var3;
    }
    if (var11 < 0) {
        var11 = 0;
    }
    field_4692 = var10;
    field_4693 = var11;
    field_4694 = var2;
    field_4676 = true;
};

// 858 obf: bootstrap.dw._cga
Object.defineProperty(MiniMenu, 'method_2662', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 858 obf: bootstrap._nps
            field_2154: LinkedList;

            // 858 obf: bootstrap._npx
            method_2645: () => number;
        },
        arg1: number
    ) => {
        if (!field_4676) {
            return;
        }
        const var1 = field_4712!.method_904();
        if (var1 === null) {
            return;
        }
        let var2 = (
            FontRenderer.method_896 as ((
                arg0: typeof field_4667,
                arg1: {
                    method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown };
                }
            ) => number) &
                typeof FontRenderer.method_896
        )(
            field_4667,
            var1 as { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } }
        );
        for (let var3 = arg0.field_2154.getFirst(); var3 !== null; var3 = arg0.field_2154.getNext()) {
            const var4 = method_3993(
                var3 as {
                    // 858 obf: bootstrap._qlk
                    method_2624: () => unknown[];

                    // 858 obf: bootstrap._qlc
                    method_2625: () => unknown;

                    // 858 obf: bootstrap._qkr
                    method_2565: () => string;

                    // 858 obf: bootstrap._qkq
                    method_2566: () => unknown;

                    // 858 obf: bootstrap._qlf
                    method_2567: () => unknown;
                },
                var1
            );
            if (var4 > var2) {
                var2 = var4;
            }
        }
        var2 += 8;
        const var5 = field_4712!.method_2626() * arg0.method_2645() + 21;
        field_4699 = field_4712!.method_2626() * arg0.method_2645() + field_4712!.method_2633();
        let var6 = field_4692 + field_4694;
        if (var6 + var2 > field_4664.field_33.getCanvasWidth()) {
            var6 = field_4692 - var2;
        }
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg1 - field_4712!.method_2633();
        if (var7 + var5 > field_4664.field_33.getCanvasHeight()) {
            var7 = field_4664.field_33.getCanvasHeight() - var5;
        }
        if (var7 < 0) {
            var7 = 0;
        }
        field_4696 = var6;
        field_4697 = var7;
        field_4698 = var2;
        field_4678 = arg0;
    }
});

// 858 obf: bootstrap.dw._cgc
MiniMenu.method_2548 = (): void => {
    method_3992();
    field_4676 = false;
    field_4700 = undefined;
    field_4702 = undefined;
};
// 858 obf: bootstrap.dw.A
method_3991 = MiniMenu.method_2548;

// 858 obf: bootstrap.dw.Y
method_3992 = () => {
    if (field_4678 === undefined) {
        return;
    }
    field_4678 = undefined;
};

// 858 obf: bootstrap.dw._cge
MiniMenu.method_2621 = (arg0): string => {
    let var1 = arg0.method_2565();
    if (arg0.method_2566() !== null && (arg0.method_2566() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_4669 as string, arg0.method_2566());
    }
    if (arg0.method_2567() !== null && (arg0.method_2567() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_4669 as string, arg0.method_2567());
    }
    return var1;
};
// 858 obf: bootstrap.dw.z
const method_4015 = MiniMenu.method_2621;
// 858 obf: bootstrap.dw.aw
field_4662 = new LRUCache<{
    // 858 obf: bootstrap._cgg
    field_923: SpriteAtlasReference | undefined;
}>({
    // 858 obf: bootstrap.dw._qf
    cacheSize: 10,

    // 858 obf: bootstrap.dw._qg
    cacheAddListener(arg0: { field_923: SpriteAtlasReference | undefined }): void {},

    // 858 obf: bootstrap.dw._qh
    cacheRemoveListener(arg0: { field_923: SpriteAtlasReference | undefined }): void {
        arg0.field_923!.destroy();
        arg0.field_923 = undefined;
    }
});

// 858 obf: bootstrap.dw._cgi
MiniMenu.method_2622 = (arg0: unknown) => {
    let var1 = field_4662.find(arg0 as number);
    if (var1 === null) {
        const var2 = field_4664.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.SHARED, Priority.HIGH);
        if (var2 === null || var2 === undefined) {
            return null;
        }
        const var3 = RAWDecoder.loadSprite(var2 as Packet);
        const var4 = RGBAImage.method_403(var3.getRGBA() as ArrayBuffer, var3.getWidth(), var3.getHeight(), 0);
        var1 = {
            field_2166: true,
            field_923: var4,
            width: var3.getWidth(),
            height: var3.getHeight(),
            field_402: var3.method_287()
        };
        (field_4662.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_4662.put)(var1, 1, arg0);
    }
    return var1;
};
// 858 obf: bootstrap.dw.u
const method_4016 = MiniMenu.method_2622;

// 858 obf: bootstrap.dw.ab
method_3993 = (arg0, arg1: unknown): number => {
    const var1 = method_4015(arg0);
    let var2 = (
        FontRenderer.method_896 as ((
            arg0: string,
            arg1: { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_896
    )(
        var1,
        arg1 as { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } }
    );
    const var3 = arg0.method_2624();
    if (var3 !== null) {
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = method_4016(var3[var4]) as {
                // 858 obf: bootstrap._btd
                field_402: { left: number; right: number };
                // 858 obf: bootstrap.width
                width: number;
            } | null;
            if (var5 !== null) {
                var2 += var5.field_402.left + var5.width + var5.field_402.right;
            }
        }
    }
    if (arg0.method_2625()) {
        const var6 = HardCodedSprites.method_1434(
            HardCodedSprites.field_1435.otherLevel as {
                field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                groupId: number;
            }
        );
        if (var6 !== null && var6[0] !== undefined && var6[0] !== null) {
            var2 += (var6[0].width as number) + 4;
        }
    }
    return var2;
};

// 858 obf: bootstrap.dw._cgk
MiniMenu.method_2663 = (): boolean => {
    if (field_4701 === undefined) {
        return false;
    }
    if ((field_4701.method_2644() as number | typeof MiniMenuAction.IF_BUTTONX2) === MiniMenuAction.IF_BUTTONX2) {
        return true;
    }
    return false;
};
// 858 obf: bootstrap.dw.t
method_3994 = MiniMenu.method_2663;

// 858 obf: bootstrap.dw._cgm
MiniMenu.method_2416 = (): string => {
    let var1 = '';
    let var2 = 0;
    if (HardCodedSprites.method_1434(HardCodedSprites.field_1435.field_1442 as { field_409: { field_923: unknown; width: unknown; height: unknown }[] | null; groupId: number; }) !== null) {
        var2 = HardCodedSprites.method_1434(
            HardCodedSprites.field_1435.field_1442 as {
                field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                groupId: number;
            }
        )!.length;
    }
    if (field_4664.interfaceManager.method_2213() && field_4680 < 2) {
        var1 =
            (field_4664.interfaceManager.method_2454() as number) +
            (field_4669 as number) +
            (field_4664.interfaceManager.method_2456() as number) +
            ' -> ';
    } else if (field_4700 !== undefined) {
        var1 = field_4700.method_909();
        const var3 = field_4700.method_2624();
        if (var3 !== null) {
            for (let var4 = 0; var4 < (var3 as typeof var3 & { length: number }).length; var4++) {
                var1 = (var1.concat as ((arg0: string, arg1: string, arg2: number, arg3: string) => string) & typeof var1.concat)(
                    field_4669 as string,
                    '<img=',
                    var2 + var4,
                    '>'
                );
            }
        }
    }

    if (field_4680 > 2) {
        var1 = var1 + '<col=ffffff> / ' + (field_4680 - 2) + field_4670;
    }
    return var1;
};
// 858 obf: bootstrap.dw.r
const method_4017 = MiniMenu.method_2416;

// 858 obf: bootstrap.dw.aA
method_3995 = (): void => {
    field_4703.length = 0;
    if (field_4700 !== undefined && field_4700.method_2624() !== null) {
        const var1 = HardCodedSprites.method_1434(
            HardCodedSprites.field_1435.field_1442 as {
                field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                groupId: number;
            }
        );
        if (var1 !== null) {
            field_4703 = (field_4703.concat as ((arg0: typeof var1) => null[]) & typeof field_4703.concat)(var1);
        }
        const var2 = field_4700.method_2624();
        let var3: {} | null;
        for (let var4 = 0; var4 < (var2 as { length: number }).length; var4++) {
            var3 = method_4016((var2 as unknown[])[var4]);
            if (var3 !== null) {
                (field_4703.push as ((arg0: typeof var3) => number) & typeof field_4703.push)(var3);
            }
        }
    }
};

// 858 obf: bootstrap.dw._cgo
MiniMenu.method_2441 = () => {
    if (ComponentDrag.method_1606() !== null) {
        return -1;
    }
    if (!field_4676) {
        if (field_4700 === undefined) {
            return -1;
        } else {
            return field_4700.method_2441();
        }
    } else {
        const var1 = Mouse.method_856();
        if (!field_4677) {
            const var2 = method_4013(var1, field_4680, field_4693);
            if (var2 !== -1) {
                return field_4681[var2].method_2441();
            }
        } else if (field_4678 !== undefined && method_4011(var1, field_4696, field_4697, field_4698, field_4699)) {
            const var3 = method_4013(var1, field_4678.method_2645(), field_4697);
            if (var3 !== -1) {
                let var4 = field_4678.method_2645();
                for (let var5 = field_4678.field_2154.getFirst(); var5 !== null; var5 = field_4678.field_2154.getNext()) {
                    if (var3 === --var4) {
                        return (var5 as typeof var5 & { method_2441: () => number }).method_2441();
                    }
                }
            }
        } else {
            const var6 = method_4013(var1, field_4688, field_4693);
            if (var6 !== -1 && method_4011(var1, field_4692, field_4693, field_4694, field_4695)) {
                let var7 = field_4690.getLength();
                for (let var8 = field_4690.getFirst(); var8 !== null; var8 = field_4690.getNext()) {
                    if (var6 === --var7) {
                        return (var8 as typeof var8 & { field_2154: { getFirst: () => { method_2441: () => number } } }).field_2154
                            .getFirst()
                            .method_2441();
                    }
                }
            }
        }

        return -1;
    }
};

// 858 obf: bootstrap.dw._bff
MiniMenu.reset = (): void => {
    field_4676 = false;
    field_4689 = {};
    field_4690.reset();
    field_4688 = 0;
    field_4680 = 0;
    (field_4679 as typeof field_4679 & { prev: unknown }).prev = undefined;
    (field_4679 as typeof field_4679 & { next: unknown }).next = undefined;
    (method_4006 as ((arg0: typeof field_4679) => void) & typeof method_4006)(field_4679);
    for (let var1 = 0; var1 < field_4725.length; var1++) {
        field_4725[var1] = undefined;
    }
};
// 858 obf: bootstrap.dw.U
method_3996 = MiniMenu.reset;

// 858 obf: bootstrap.dw.a3
const method_4018 = (arg0: {
    // 858 obf: bootstrap._lck
    getQuests: () => unknown[];
}) => {
    let var1: unknown[] | null = null;
    const var2 = arg0.getQuests();
    if (var2 !== null && var2.length > 0) {
        var1 = new Array<unknown>(0);

        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = field_4664.configProvider.getConfigType(Js5ConfigGroup_.QUESTTYPE.groupId, var2[var3]) as {
                // 858 obf: bootstrap._bhk
                getIcon: () => unknown;
            };
            if (var4 === null) {
                continue;
            }
            var1.push(var4.getIcon());
        }
    }
    return var1;
};

// 858 obf: bootstrap.dw._cgs
MiniMenu.method_2443 = (arg0): void => {
    let var1: unknown[] | null = null;
    if (arg0.method_1550() > 0) {
        const var2 = field_4664.configProvider.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, arg0.method_1550());
        if (var2 !== null) {
            var1 = method_4018(
                var2 as {
                    // 858 obf: bootstrap._lck
                    getQuests: () => unknown[];
                }
            );
        }
    }
    if (field_4664.interfaceManager.method_2213()) {
        const var3 = field_4664.interfaceManager.method_2453();
        const var4 = var3 !== -1 ? field_4664.configProvider.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var3) : null;
        if ((field_4664.interfaceManager.method_1515(arg0) as ({ method_1493: () => boolean } | { method_1487: () => unknown } | { method_1488: (arg0: number) => unknown }) & { method_1493: () => unknown }).method_1493() && (field_4664.interfaceManager.method_2410() & TargetMask.COMPONENT) !== 0 && (var4 === null || arg0.getParam(var3, var4.method_1436()) !== var4.method_1436())) {
            method_4005(
                field_4664.interfaceManager.method_2454() as string | null,
                field_4664.interfaceManager.method_2456() + ' -> ' + arg0.method_1518(),
                field_4664.interfaceManager.method_2458(),
                MiniMenuAction.IF_BUTTONT,
                arg0.method_1550(),
                0,
                arg0.getStaticID(),
                arg0.getParentLayer$0(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.getParentLayer$0(),
                false,
                var1
            );
        }
    }
    for (let var5 = 9; var5 >= 5; var5--) {
        const var6: string | null = method_3997(arg0, var5);
        if (var6 !== null) {
            method_4005(
                var6,
                arg0.method_1518(),
                field_4664.interfaceManager.method_2477(arg0, var5),
                MiniMenuAction.IF_BUTTONX2,
                arg0.method_1550(),
                var5 + 1,
                arg0.getStaticID(),
                arg0.getParentLayer$0(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.getParentLayer$0(),
                false,
                var1
            );
        }
    }
    const var7 = field_4664.interfaceManager.method_2478(arg0);
    if (var7 !== null) {
        method_4005(
            var7,
            arg0.method_1518(),
            arg0.method_1527(),
            MiniMenuAction.TGT_BUTTON,
            arg0.method_1550(),
            0,
            arg0.getStaticID(),
            arg0.getParentLayer$0(),
            true,
            false,
            arg0.getStaticID() * Math.pow(2, 32) + arg0.getParentLayer$0(),
            false,
            var1
        );
    }
    for (let var8 = 4; var8 >= 0; var8--) {
        const var9: string | null = method_3997(arg0, var8);
        if (var9 !== null) {
            method_4005(
                var9,
                arg0.method_1518(),
                field_4664.interfaceManager.method_2477(arg0, var8),
                MiniMenuAction.IF_BUTTONX1,
                arg0.method_1550(),
                var8 + 1,
                arg0.getStaticID(),
                arg0.getParentLayer$0(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.getParentLayer$0(),
                false,
                var1
            );
        }
    }
    if ((field_4664.interfaceManager.method_1515(arg0) as ({ method_1493: () => boolean } | { method_1487: () => unknown } | { method_1488: (arg0: number) => unknown }) & { method_1487: () => unknown }).method_1487()) {
        if (arg0.method_1523() !== null) {
            method_4005(
                arg0.method_1523(),
                '',
                -1,
                MiniMenuAction.PAUSE_BUTTON,
                arg0.method_1550(),
                0,
                arg0.getStaticID(),
                arg0.getParentLayer$0(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.getParentLayer$0(),
                false,
                var1
            );
        } else {
            (
                method_4005 as ((
                    arg0: typeof field_4671,
                    arg1: string,
                    arg2: number,
                    arg3: MiniMenuAction,
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var1
                ) => void) &
                    typeof method_4005
            )(
                field_4671,
                '',
                -1,
                MiniMenuAction.PAUSE_BUTTON,
                arg0.method_1550(),
                0,
                arg0.getStaticID(),
                arg0.getParentLayer$0(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.getParentLayer$0(),
                false,
                var1
            );
        }
    }
};
// 858 obf: bootstrap.dw.n
const method_4019 = MiniMenu.method_2443;

// 858 obf: bootstrap.dw.o
method_3997 = (arg0, arg1: number) => {
    const var1 = arg0.getHooks();
    if (!(field_4664.interfaceManager.method_1515(arg0) as ({ method_1493: () => boolean } | { method_1487: () => unknown } | { method_1488: (arg0: number) => unknown }) & { method_1488: (arg0: number) => unknown }).method_1488(arg1) && var1 !== undefined && var1.getOnOp() === null) {
        return null;
    } else {
        return arg0.method_1520(arg1);
    }
};

// 858 obf: bootstrap.dw._cgu
MiniMenu.method_2664 = (arg0): void => {
    const var1 = (
        (
            field_4664.getUserDetails() as (
                | { getPlayer: () => { getLevel: () => unknown } }
                | { getPlayer: () => { method_1868: () => unknown } }
                | { getPlayer: () => { method_1958: () => unknown; method_1960: () => unknown; getTeam: () => unknown } }
                | { getPlayer: () => { method_1958: () => unknown } }
                | { method_2001: () => unknown }
            ) & { getPlayer: () => { getLevel: () => unknown } }
        ).getPlayer() as ({ getLevel: () => unknown } | { method_1868: () => unknown } | { method_1958: () => unknown }) & {
            getLevel: () => unknown;
        }
    ).getLevel();
    const var2 = arg0.getLevel();
    method_4002(arg0, var2, var1, true);
};
// 858 obf: bootstrap.dw.j
const method_4020 = MiniMenu.method_2664;

// 858 obf: bootstrap.dw._cgw
MiniMenu.method_2665 = (
    arg0: { method_2510: () => string[]; method_87: () => number; method_2511: () => string; getCategory: () => number } | undefined
): void => {
    const var1 = arg0!.method_2510();
    const var2 = arg0!.method_87();
    if (var1 !== undefined) {
        if (var1[4] !== undefined) {
            method_4005(
                var1[4],
                arg0!.method_2511(),
                -1,
                MiniMenuAction.OP_MAPELEMENT5,
                -1,
                var2,
                arg0!.getCategory(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[3] !== undefined) {
            method_4005(
                var1[3],
                arg0!.method_2511(),
                -1,
                MiniMenuAction.OP_MAPELEMENT4,
                -1,
                var2,
                arg0!.getCategory(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[2] !== undefined) {
            method_4005(
                var1[2],
                arg0!.method_2511(),
                -1,
                MiniMenuAction.OP_MAPELEMENT3,
                -1,
                var2,
                arg0!.getCategory(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[1] !== undefined) {
            method_4005(
                var1[1],
                arg0!.method_2511(),
                -1,
                MiniMenuAction.OP_MAPELEMENT2,
                -1,
                var2,
                arg0!.getCategory(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[0] !== undefined) {
            method_4005(
                var1[0],
                arg0!.method_2511(),
                -1,
                MiniMenuAction.OP_MAPELEMENT1,
                -1,
                var2,
                arg0!.getCategory(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
    }
};
// 858 obf: bootstrap.dw.e
const method_4021 = MiniMenu.method_2665;

// 858 obf: bootstrap.dw._cgy
MiniMenu.method_2425 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
    const var1 = field_4664.sceneManager.getActiveWorld();
    if (var1 === null) {
        return;
    }
    if (var1.method_1421()) {
        field_4725.length = 0;
        if (field_4664.mapOverlayManager.method_2518(arg0, arg1, field_4725)) {
            for (let var2 = 0; var2 < field_4725.length; var2++) {
                method_4021(
                    field_4725[var2] as
                        | { method_2510: () => string[]; method_87: () => number; method_2511: () => string; getCategory: () => number }
                        | undefined
                );
            }
        }
        return;
    }
    mat4.set(var1.method_2034() as number[] | Float32Array<ArrayBufferLike>, field_4721);
    mat4.multiply(var1.method_2044() as number[] | Float32Array<ArrayBufferLike>, field_4721, field_4721);
    const var3 = mat4.inverse(field_4721);
    if (var3 !== null) {
        field_4722[0] = (2 * arg0) / arg2 - 1;
        field_4722[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_4722[2] = -1;
        field_4722[3] = 1;
        mat4.multiplyVec4(field_4721, field_4722);
        field_4722[0] /= field_4722[3];
        field_4722[1] /= field_4722[3];
        field_4722[2] /= field_4722[3];
        field_4723[0] = (2 * arg0) / arg2 - 1;
        field_4723[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_4723[2] = 1;
        field_4723[3] = 1;
        mat4.multiplyVec4(field_4721, field_4723);
        field_4723[0] /= field_4723[3];
        field_4723[1] /= field_4723[3];
        field_4723[2] /= field_4723[3];
    } else {
        return;
    }
    if (!field_4664.interfaceManager.method_2213() || (field_4664.interfaceManager.method_2410() & TargetMask.GROUND) !== 0) {
        const var4 = (
            method_4000 as ((arg0: typeof var1, arg1: typeof field_4722, arg2: typeof field_4723, arg3: number) => number) &
                typeof method_4000
        )(var1, field_4722, field_4723, 4);
        let var5 = -1;
        let var6 = -1;
        if (var4 > 0) {
            const var7 = field_4722[0] + (field_4723[0] - field_4722[0]) * var4;
            const var8 = field_4722[2] + (field_4723[2] - field_4722[2]) * var4;
            const var9 = (
                field_4664.getUserDetails() as (
                    | { getPlayer: () => { getLevel: () => unknown } }
                    | { getPlayer: () => { method_1868: () => unknown } }
                    | { getPlayer: () => { method_1958: () => unknown; method_1960: () => unknown; getTeam: () => unknown } }
                    | { getPlayer: () => { method_1958: () => unknown } }
                    | { method_2001: () => unknown }
                ) & { getPlayer: () => unknown }
            ).getPlayer();
            var5 = Math.floor(
                (var7 + (((var9 as { method_1868: () => number }).method_1868() - 1) * MapConstants.FINE_PER_TILE) / 2) /
                    MapConstants.FINE_PER_TILE
            );
            var6 = Math.floor(
                (var8 + (((var9 as { method_1868: () => number }).method_1868() - 1) * MapConstants.FINE_PER_TILE) / 2) /
                    MapConstants.FINE_PER_TILE
            );
        }
        if (var5 !== -1 && var6 !== -1) {
            if (field_4664.interfaceManager.method_2213() && (field_4664.interfaceManager.method_2410() & TargetMask.GROUND) !== 0) {
                const var10 = field_4664.interfaceManager;
                const var11 = var10.method_1925().method_1606(var10.method_2459(), var10.method_2460() as number);
                if (var11 === null) {
                    var10.method_1794();
                } else {
                    method_4005(
                        var10.method_2454() as string | null,
                        ' -> ',
                        var10.method_2458(),
                        MiniMenuAction.TGT_GROUND,
                        -1,
                        0,
                        var5,
                        var6,
                        true,
                        false,
                        (var5 << 16) | var6,
                        false,
                        null
                    );
                }
            } else {
                method_3999(var5, var6, MiniMenuActionType.NONE);
            }
        }
    }
    field_4725.length = 0;
    var1.method_2061(arg0, arg3 - arg1, field_4725);
    if (field_4725.length > 0) {
        (field_4725.sort as ((arg0: typeof method_3998) => unknown[]) & typeof field_4725.sort)(method_3998);
    }
    const var12 = (
        (
            field_4664.getUserDetails() as (
                | { getPlayer: () => { getLevel: () => unknown } }
                | { getPlayer: () => { method_1868: () => unknown } }
                | { getPlayer: () => { method_1958: () => unknown; method_1960: () => unknown; getTeam: () => unknown } }
                | { getPlayer: () => { method_1958: () => unknown } }
                | { method_2001: () => unknown }
            ) & { getPlayer: () => { getLevel: () => unknown } }
        ).getPlayer() as ({ getLevel: () => unknown } | { method_1868: () => unknown } | { method_1958: () => unknown }) & {
            getLevel: () => unknown;
        }
    ).getLevel();
    for (let var13 = 0; var13 < field_4725.length; var13++) {
        const var14 = field_4725[var13];
        const var15 = (var14 as { getEntityType: () => number }).getEntityType();
        const var16 = (var14 as { getLevel: () => unknown }).getLevel();
        if (var15 === EntityType.NPC) {
            method_4002(
                var14 as
                    | {
                          // 858 obf: bootstrap._ohn
                          method_2581: () =>
                              | { getActive: () => unknown; getOps: () => string[]; getCursor: (arg0: number) => number }
                              | { getReprioritiseAttackOp: () => number };

                          // 858 obf: bootstrap._fey
                          getDisplayName: () => string;

                          // 858 obf: bootstrap._oht
                          getVisLevel: () => unknown;

                          // 858 obf: bootstrap._fts
                          getNode: () => {
                              getWorldBoundingBox: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown };
                          };

                          // 858 obf: bootstrap._ipl
                          getSlotID: () => number;

                          // 858 obf: bootstrap._oik
                          method_2658: () => number;
                      }
                    | undefined,
                var16,
                var12,
                false
            );
        } else if (var15 === EntityType.PLAYER) {
            method_4001(
                var14 as
                    | {
                          // 858 obf: bootstrap._fts
                          getNode: () => {
                              getWorldBoundingBox: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown };
                          };

                          // 858 obf: bootstrap._wmg
                          method_1864: (arg0: boolean) => string;

                          // 858 obf: bootstrap._vmm
                          method_1958: () => number;

                          // 858 obf: bootstrap._vmo
                          method_1959: () => number;

                          // 858 obf: bootstrap._ipl
                          getSlotID: () => number;

                          // 858 obf: bootstrap._vms
                          method_1961: () => unknown;

                          // 858 obf: bootstrap._vmq
                          method_1960: () => number;

                          // 858 obf: bootstrap._vmu
                          method_1962: () => { method_2150: () => boolean; getVisLevel: () => number; getName: () => string };

                          // 858 obf: bootstrap._lcq
                          getTeam: () => number;

                          // 858 obf: bootstrap._vmj
                          isFriendChatMember: () => unknown;
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.OBJECT) {
            method_4004(
                var14 as
                    | {
                          // 858 obf: bootstrap._fts
                          getNode: () => {
                              getWorldBoundingBox: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown };
                          };

                          // 858 obf: bootstrap._bme
                          getLength: () => number;

                          // 858 obf: bootstrap._iar
                          method_2573: (arg0: number) => { objTypeID: number };

                          // 858 obf: bootstrap._iap
                          method_2111: () => { field_851: number[] };
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.LOCATION || var15 === EntityType.COMBINEDLOCATIONSECTION) {
            method_4003(
                var14 as
                    | {
                          // 858 obf: bootstrap._duc
                          getConfig: () => { getName: () => string; getOps: () => string[]; getCursor: (arg0: number) => number };

                          // 858 obf: bootstrap._dud
                          method_1129: () => { method_87: () => number };

                          // 858 obf: bootstrap._fts
                          getNode: () => {
                              getWorldBoundingBox: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown };
                          };

                          // 858 obf: bootstrap._due
                          getCoord: () => { x: number; z: number };
                      }
                    | undefined,
                var16,
                var12
            );
        }
    }
};
// 858 obf: bootstrap.dw.c
const method_4022 = MiniMenu.method_2425;

// 858 obf: bootstrap.dw.x
method_3998 = (arg0, arg1): number => {
    if (arg0.method_1883 !== undefined || arg1.method_1883 !== undefined) {
        const var1 = arg0.node.getWorldTranslation();
        const var2 = arg1.node.getWorldTranslation();
        if (Math.floor(var1[0] / MapConstants.FINE_PER_TILE) === Math.floor(var2[0] / MapConstants.FINE_PER_TILE) && Math.floor(var1[2] / MapConstants.FINE_PER_TILE) === Math.floor(var2[2] / MapConstants.FINE_PER_TILE)) {
            if (arg0.method_1883 === undefined) {
                return -1;
            }
            if (arg1.method_1883 === undefined) {
                return 1;
            }
            return arg0.method_1883() - arg1.method_1883();
        }
    }
    return arg0.getNode().getEyeDepth() - arg1.getNode().getEyeDepth();
};

// 858 obf: bootstrap.dw._cha
MiniMenu.method_2408 = (arg0: number, arg1: number, arg2: number): void => {
    method_4005(field_4719, '', field_4720, MiniMenuAction.WALK, -1, arg2, arg0, arg1, true, false, (arg0 << 16) | arg1, false, null);
};
// 858 obf: bootstrap.dw.a5
method_3999 = MiniMenu.method_2408;
// 858 obf: bootstrap.dw.aG
const field_4726 = 0.001;
// 858 obf: bootstrap.dw.ay
const field_4727 = new Float32Array(3);
const field_4728 = new Float32Array(3);

// 858 obf: bootstrap.dw.av
method_4000 = (arg0, arg1: Float32Array, arg2: Float32Array, arg3: number): number => {
    const var1 = vec3.subtract(arg2, arg1, field_4724);
    const var2 = (
        (
            field_4664.getUserDetails() as (
                | { getPlayer: () => { getLevel: () => unknown } }
                | { getPlayer: () => { method_1868: () => unknown } }
                | { getPlayer: () => { method_1958: () => unknown; method_1960: () => unknown; getTeam: () => unknown } }
                | { getPlayer: () => { method_1958: () => unknown } }
                | { method_2001: () => unknown }
            ) & { getPlayer: () => { getLevel: () => unknown } }
        ).getPlayer() as ({ getLevel: () => unknown } | { method_1868: () => unknown } | { method_1958: () => unknown }) & {
            getLevel: () => number;
        }
    ).getLevel();
    const var3 = arg0.method_1125();
    const var4 = arg0.getHeightMap();
    for (let var5 = 0; var5 < 1 + field_4726 * arg3; var5 += field_4726 * arg3) {
        vec3.scale(var1, var5, field_4727);
        vec3.add(field_4727, arg1, field_4727);
        let var6 = var2;
        if ((var6 as number) < 3) {
            if (var3.isLinkBelow(Math.floor(field_4727[0] / MapConstants.FINE_PER_TILE), Math.floor(field_4727[2] / MapConstants.FINE_PER_TILE))) {
                (var6 as number)++;
            }
        }
        const var7 = (
            var4.method_1126 as ((arg0: typeof var6, arg1: number, arg2: number, arg3: boolean) => number) & typeof var4.method_1126
        )(var6, field_4727[0], field_4727[2], true);
        if (var7 > field_4727[1]) {
            if (arg3 === 1) {
                return var5;
            } else {
                if (var5 > 0) {
                    var5 -= field_4726 * arg3;
                }
                return var5 + method_4000(arg0, field_4728, field_4727, arg3 - 1) * field_4726 * arg3;
            }
        }
        vec3.set(field_4727, field_4728);
    }
    return -1;
};

// 858 obf: bootstrap.dw.aH
method_4001 = (
    arg0:
        | {
              // 858 obf: bootstrap._fts
              getNode: () => { getWorldBoundingBox: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 858 obf: bootstrap._wmg
              method_1864: (arg0: boolean) => string;

              // 858 obf: bootstrap._vmm
              method_1958: () => number;

              // 858 obf: bootstrap._vmo
              method_1959: () => number;

              // 858 obf: bootstrap._ipl
              getSlotID: () => number;

              // 858 obf: bootstrap._vms
              method_1961: () => unknown;

              // 858 obf: bootstrap._vmq
              method_1960: () => number;

              // 858 obf: bootstrap._vmu
              method_1962: () => { method_2150: () => boolean; getVisLevel: () => number; getName: () => string };

              // 858 obf: bootstrap._lcq
              getTeam: () => number;

              // 858 obf: bootstrap._vmj
              isFriendChatMember: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    if (field_4680 >= field_4666) {
        return;
    }
    const var1 = arg0!.getNode().getWorldBoundingBox();
    if (var1 !== undefined && !var1.intersectLine(field_4722, field_4723)) {
        return;
    }
    const var2 = (
        field_4664.getUserDetails() as (
            | { getPlayer: () => { getLevel: () => unknown } }
            | { getPlayer: () => { method_1868: () => unknown } }
            | { getPlayer: () => { method_1958: () => unknown; method_1960: () => unknown; getTeam: () => unknown } }
            | { getPlayer: () => { method_1958: () => unknown } }
            | { method_2001: () => unknown }
        ) & { getPlayer: () => unknown }
    ).getPlayer();
    const var3 = (var2 as { method_1958: () => number }).method_1958();
    let var4 = arg0!.method_1864(true);
    const var5 = arg0!.method_1958();
    const var6 = arg0!.method_1959();
    if (arg0 === var2) {
        if (field_4664.interfaceManager.method_2213()) {
            if ((field_4664.interfaceManager.method_2410() & TargetMask.SELF) !== 0) {
                method_4005(
                    field_4664.interfaceManager.method_2454() as string | null,
                    field_4664.interfaceManager.method_2456() + ' -> <col=ffffff>' + field_4673,
                    field_4664.interfaceManager.method_2458(),
                    MiniMenuAction.TGT_SELF,
                    -1,
                    0,
                    0,
                    0,
                    true,
                    false,
                    arg0!.getSlotID(),
                    false,
                    null
                );
            }
        }
        return;
    }
    if (arg0!.method_1961() === 0) {
        let var7 = true;
        if ((var2 as { method_1960: () => number }).method_1960() !== -1 && arg0!.method_1960() !== -1) {
            if (Math.abs((var2 as { method_1960: () => number }).method_1960() - arg0!.method_1960()) > Math.min((var2 as { method_1960: () => number }).method_1960(), arg0!.method_1960())) {
                var7 = false;
            }
        }
        if (var5 >= var6) {
            var4 += (var7 ? method_4023(var5, var3) : '') + ' (' + field_4672 + var5 + ')';
        } else {
            var4 += (var7 ? method_4023(var5, var3) : '') + ' (' + field_4672 + var5 + '+' + (var6 - var5) + ')';
        }
    } else if (arg0!.method_1961() !== -1) {
        var4 += ' (' + field_4675 + arg0!.method_1961() + ')';
    }

    const var8 = arg0!.method_1962();
    let var9 = false;
    let var10 = 'ffffff';
    if (var8 !== undefined && var8 !== null && var8.method_2150()) {
        var9 = true;
        const var11 = var8.getVisLevel();
        var4 = var8.getName();
        var10 = 'ffff00';
        if (var11 !== 0) {
            const var12 = (
                (
                    field_4664.getUserDetails() as (
                        | { getPlayer: () => { getLevel: () => unknown } }
                        | { getPlayer: () => { method_1868: () => unknown } }
                        | { getPlayer: () => { method_1958: () => unknown; method_1960: () => unknown; getTeam: () => unknown } }
                        | { getPlayer: () => { method_1958: () => unknown } }
                        | { method_2001: () => unknown }
                    ) & { getPlayer: () => { method_1958: () => unknown } }
                ).getPlayer() as ({ getLevel: () => unknown } | { method_1868: () => unknown } | { method_1958: () => unknown }) & {
                    method_1958: () => unknown;
                }
            ).method_1958();
            var4 +=
                (method_4023 as ((arg0: number, arg1: typeof var12) => string) & typeof method_4023)(var11, var12) +
                ' (' +
                field_4672 +
                var11 +
                ')';
        }
    }
    if (arg1 !== arg2) {
        return;
    }
    if (field_4664.interfaceManager.method_2213()) {
        const var13 = field_4664.interfaceManager.method_2453();
        const var14 = var13 !== -1 ? field_4664.configProvider.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var13) : null;
        if ((field_4664.interfaceManager.method_2410() & TargetMask.PLAYER) !== 0 && (var14 === null || (var14 as typeof var14 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var13, var14.method_1436()) !== var14.method_1436())) {
            method_4005(
                field_4664.interfaceManager.method_2454() as string | null,
                field_4664.interfaceManager.method_2456() + ' -> <col=' + var10 + '>' + var4,
                field_4664.interfaceManager.method_2458(),
                MiniMenuAction.TGT_PLAYER,
                -1,
                arg0!.getSlotID(),
                0,
                0,
                true,
                false,
                arg0!.getSlotID(),
                false,
                null
            );
        }
    }
    const var15 = (
        field_4664.getUserDetails() as (
            | { getPlayer: () => { getLevel: () => unknown } }
            | { getPlayer: () => { method_1868: () => unknown } }
            | { getPlayer: () => { method_1958: () => unknown; method_1960: () => unknown; getTeam: () => unknown } }
            | { getPlayer: () => { method_1958: () => unknown } }
            | { method_2001: () => unknown }
        ) & { method_2001: () => unknown }
    ).method_2001();
    if (arg1 === arg2) {
        for (let var16 = field_4714 - 1; var16 >= 0; var16--) {
            if (field_4716[var16] !== undefined && field_4716[var16] !== null) {
                let var17 = 0;
                if (field_4716[var16] === field_4674) {
                    if (var15 === AttackOption.field_1851) {
                        var17 = 10;
                    } else if (var15 === AttackOption.field_1850 && var5 > var3) {
                        var17 = 10;
                    }

                    if ((var2 as { getTeam: () => number }).getTeam() !== 0 && arg0!.getTeam() !== 0) {
                        if ((var2 as { getTeam: () => unknown }).getTeam() === arg0!.getTeam()) {
                            var17 = 10;
                        } else {
                            var17 = 0;
                        }
                    } else if (arg0!.isFriendChatMember()) {
                        var17 = 10;
                    }
                } else if (field_4718[var16]) {
                    var17 = 10;
                }

                method_4005(
                    field_4716[var16],
                    '<col=' + var10 + '>' + var4,
                    field_4717[var16],
                    field_4715[var16 + var17],
                    -1,
                    arg0!.getSlotID(),
                    0,
                    0,
                    true,
                    false,
                    arg0!.getSlotID(),
                    false,
                    null
                );
            }
        }
    } else if (!var9) {
        method_4005('<col=cccccc>' + var4, '', -1, -1, -1, arg0!.getSlotID(), 0, 0, true, false, arg0!.getSlotID(), false, null);
    }

    if (arg1 === arg2 && !var9) {
        for (let var18 = 0; var18 < field_4680; var18++) {
            if ((field_4681[var18].method_2644() as number | typeof MiniMenuAction.WALK) === MiniMenuAction.WALK) {
                field_4681[var18].method_2651('<col=ffffff>' + var4);
                break;
            }
        }
    }
};

// 858 obf: bootstrap.dw.P
const method_4023 = (arg0: number, arg1: number): string => {
    const var1 = arg1 - arg0;
    if (var1 < -9) {
        return '<col=0xff0000>';
    }
    if (var1 < -6) {
        return '<col=0xff3000>';
    }
    if (var1 < -3) {
        return '<col=0xff7000>';
    }
    if (var1 < 0) {
        return '<col=0xffb000>';
    }
    if (var1 > 9) {
        return '<col=0x00ff00>';
    }
    if (var1 > 6) {
        return '<col=0x40ff00>';
    }
    if (var1 > 3) {
        return '<col=0x80ff00>';
    }
    if (var1 > 0) {
        return '<col=0xc0ff00>';
    }
    return '<col=0xffff00>';
};

// 858 obf: bootstrap.dw.B
method_4002 = (
    arg0:
        | {
              // 858 obf: bootstrap._ohn
              method_2581: () =>
                  | { getActive: () => unknown; getOps: () => string[]; getCursor: (arg0: number) => number }
                  | { getReprioritiseAttackOp: () => number };

              // 858 obf: bootstrap._fey
              getDisplayName: () => string;

              // 858 obf: bootstrap._oht
              getVisLevel: () => unknown;

              // 858 obf: bootstrap._fts
              getNode: () => { getWorldBoundingBox: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 858 obf: bootstrap._ipl
              getSlotID: () => number;

              // 858 obf: bootstrap._oik
              method_2658: () => number;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => {
    let var1: typeof MiniMenuAction.OP_NPC1 | undefined;

    if (field_4680 >= field_4666) {
        return;
    }
    const var2 = arg0!.method_2581();
    if (var2 === null || var2 === undefined) {
        return;
    }
    let var3 = arg0!.getDisplayName();
    if (!(var2 as typeof var2 & { getActive: () => unknown }).getActive()) {
        return;
    }
    const var4 = arg0!.getVisLevel();
    if (var4 !== 0) {
        const var5 = (
            (
                field_4664.getUserDetails() as (
                    | { getPlayer: () => { getLevel: () => unknown } }
                    | { getPlayer: () => { method_1868: () => unknown } }
                    | { getPlayer: () => { method_1958: () => unknown; method_1960: () => unknown; getTeam: () => unknown } }
                    | { getPlayer: () => { method_1958: () => unknown } }
                    | { method_2001: () => unknown }
                ) & { getPlayer: () => { method_1958: () => unknown } }
            ).getPlayer() as ({ getLevel: () => unknown } | { method_1868: () => unknown } | { method_1958: () => unknown }) & {
                method_1958: () => unknown;
            }
        ).method_1958();
        var3 +=
            (method_4023 as ((arg0: number, arg1: typeof var5) => string) & typeof method_4023)(var4 as number, var5) +
            ' (' +
            field_4672 +
            var4 +
            ')';
    }
    const var6 = (method_4018 as ((arg0: typeof var2) => unknown[] | null) & typeof method_4018)(var2);
    if (arg1 !== arg2) {
        return;
    }
    const var7 = arg0!.getNode().getWorldBoundingBox();
    if (var7 !== undefined && !var7.intersectLine(field_4722, field_4723)) {
        return;
    }
    if (field_4664.interfaceManager.method_2213()) {
        const var8 = field_4664.interfaceManager.method_2453();
        const var9 = var8 !== -1 ? field_4664.configProvider.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var8) : null;
        if ((field_4664.interfaceManager.method_2410() & TargetMask.NPC) !== 0 && (var9 === null || (var9 as typeof var9 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var8, var9.method_1436()) !== var9.method_1436())) {
            method_4005(
                field_4664.interfaceManager.method_2454() as string | null,
                field_4664.interfaceManager.method_2456() + ' -> <col=ffff00>' + var3,
                field_4664.interfaceManager.method_2458(),
                MiniMenuAction.TGT_NPC,
                -1,
                arg0!.getSlotID(),
                0,
                0,
                true,
                false,
                arg0!.getSlotID(),
                false,
                var6,
                arg3
            );
        }
    } else {
        const var10 = (var2 as typeof var2 & { getOps: () => unknown }).getOps();
        if (var10 === null) {
            return;
        }
        const var11 = arg0!.method_2658();
        for (let var12 = (var10 as typeof var10 & { length: number }).length - 1; var12 >= 0; var12--) {
            if ((var10 as typeof var10 & unknown[])[var12] === undefined || (var10 as typeof var10 & unknown[])[var12] === null || (var11 & (1 << var12)) !== 0) {
                continue;
            }

            if (var12 === 0) {
                var1 = MiniMenuAction.OP_NPC1;
            } else if (var12 === 1) {
                var1 = MiniMenuAction.OP_NPC2;
            } else if (var12 === 2) {
                var1 = MiniMenuAction.OP_NPC3;
            } else if (var12 === 3) {
                var1 = MiniMenuAction.OP_NPC4;
            } else if (var12 === 4) {
                var1 = MiniMenuAction.OP_NPC5;
            } else if (var12 === 5) {
                var1 = MiniMenuAction.OP_NPC6;
            }

            if ((arg0!.method_2581() as (| { getActive: () => unknown; getOps: () => string[]; getCursor: (arg0: number) => number } | { getReprioritiseAttackOp: () => number }) & { getReprioritiseAttackOp: () => number }).getReprioritiseAttackOp() === 1 && ((var10 as typeof var10 & string[])[var12] === LocalisedText._ATTACK[field_4664.clientParameters.LANG.value.id] || (var10 as typeof var10 & string[])[var12] === LocalisedText.EXAMINE[field_4664.clientParameters.LANG.value.id]) && (arg0!.getVisLevel() as number) > (((field_4664.getUserDetails() as (| { getPlayer: () => { getLevel: () => unknown } } | { getPlayer: () => { method_1868: () => unknown } } | { getPlayer: () => { method_1958: () => unknown; method_1960: () => unknown; getTeam: () => unknown } } | { getPlayer: () => { method_1958: () => unknown } } | { method_2001: () => unknown }) & { getPlayer: () => { method_1958: () => unknown } }).getPlayer() as ({ getLevel: () => unknown } | { method_1868: () => unknown } | { method_1958: () => unknown }) & { method_1958: () => number; }).method_1958() as number)) {
                var1 = (var1 as { id: number; type: 4 } & { field_2114: { id: number; type: 4 } }).field_2114;
            }
            let var13 = (var2 as typeof var2 & { getCursor: (arg0: number) => number }).getCursor(var12);
            if (var13 === -1) {
                var13 = field_4664.interfaceManager.method_2466();
            }
            method_4005(
                (var10 as typeof var10 & (string | null)[])[var12],
                '<col=ffff00>' + var3,
                var13,
                var1,
                -1,
                arg0!.getSlotID(),
                0,
                0,
                true,
                false,
                arg0!.getSlotID(),
                false,
                var6,
                arg3
            );
        }
    }
};

// 858 obf: bootstrap.dw.R
method_4003 = (
    arg0:
        | {
              // 858 obf: bootstrap._duc
              getConfig: () => { getName: () => string; getOps: () => string[]; getCursor: (arg0: number) => number };

              // 858 obf: bootstrap._dud
              method_1129: () => { method_87: () => number };

              // 858 obf: bootstrap._fts
              getNode: () => { getWorldBoundingBox: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 858 obf: bootstrap._due
              getCoord: () => { x: number; z: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: typeof MiniMenuAction.OP_LOC1 | undefined;

    const var2 = arg0!.getConfig();
    const var3 = arg0!.method_1129();
    if (arg1 !== arg2) {
        return;
    }
    const var4 = arg0!.getNode().getWorldBoundingBox();
    if (var4 !== undefined && !var4.intersectLine(field_4722, field_4723)) {
        return;
    }
    const var5 = arg0!.getCoord();
    const var6 = (method_4018 as ((arg0: typeof var2) => unknown[] | null) & typeof method_4018)(var2);
    if (field_4664.interfaceManager.method_2213()) {
        const var7 = field_4664.interfaceManager.method_2453();
        const var8 = var7 !== -1 ? field_4664.configProvider.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var7) : null;
        if ((field_4664.interfaceManager.method_2410() & TargetMask.LOCATION) !== 0 && (var8 === null || (var8 as typeof var8 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var7, var8.method_1436()) !== var8.method_1436())) {
            method_4005(
                field_4664.interfaceManager.method_2454() as string | null,
                field_4664.interfaceManager.method_2456() + ' -> <col=00ffff>' + var2.getName(),
                field_4664.interfaceManager.method_2458(),
                MiniMenuAction.TGT_LOC,
                -1,
                var3.method_87(),
                var5.x,
                var5.z,
                true,
                false,
                (var5.x << 16) | var5.z,
                false,
                var6
            );
        }
    } else {
        const var9 = var2.getOps();
        if (var9 === null) {
            return;
        }
        for (let var10 = var9.length - 1; var10 >= 0; var10--) {
            if (var9[var10] === undefined || var9[var10] === null) {
                continue;
            }

            if (var10 === 0) {
                var1 = MiniMenuAction.OP_LOC1;
            } else if (var10 === 1) {
                var1 = MiniMenuAction.OP_LOC2;
            } else if (var10 === 2) {
                var1 = MiniMenuAction.OP_LOC3;
            } else if (var10 === 3) {
                var1 = MiniMenuAction.OP_LOC4;
            } else if (var10 === 4) {
                var1 = MiniMenuAction.OP_LOC5;
            } else if (var10 === 5) {
                var1 = MiniMenuAction.OP_LOC6;
            }

            let var11 = var2.getCursor(var10);
            if (var11 === -1) {
                var11 = field_4664.interfaceManager.method_2466();
            }
            method_4005(
                var9[var10],
                '<col=00ffff>' + var2.getName(),
                var11,
                var1,
                -1,
                var3.method_87(),
                var5.x,
                var5.z,
                true,
                false,
                (var5.x << 16) | var5.z,
                false,
                var6
            );
        }
    }
};

// 858 obf: bootstrap.dw.X
method_4004 = (
    arg0:
        | {
              // 858 obf: bootstrap._fts
              getNode: () => { getWorldBoundingBox: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 858 obf: bootstrap._bme
              getLength: () => number;

              // 858 obf: bootstrap._iar
              method_2573: (arg0: number) => { objTypeID: number };

              // 858 obf: bootstrap._iap
              method_2111: () => { field_851: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: {
        // 858 obf: bootstrap.toString
        toString: (arg0: number) => string;
    };
    let var2: typeof MiniMenuAction.OP_OBJ1 | undefined;

    if (arg1 !== arg2) {
        return;
    }
    const var3 = arg0!.getNode().getWorldBoundingBox();
    if (var3 !== undefined && !var3.intersectLine(field_4722, field_4723)) {
        return;
    }
    for (let var4 = arg0!.getLength() - 1; var4 >= 0; var4--) {
        const var5 = arg0!.method_2573(var4);
        const var6 = field_4664.configProvider.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var5.objTypeID);
        if (var6 === null) {
            return;
        }
        const var7 = field_4664.field_1434.getMiniMenuDefaults();

        if ((var6 as typeof var6 & { hasMinimenuColourOverride: () => unknown }).hasMinimenuColourOverride()) {
            var1 = (
                var6 as typeof var6 & {
                    getMinimenuColour: () => {
                        // 858 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).getMinimenuColour();
        } else if ((var6 as typeof var6 & { isMembers: () => unknown }).isMembers()) {
            var1 = (
                var7 as typeof var7 & {
                    method_2569: () => {
                        // 858 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_2569()!;
        } else {
            var1 = (
                var7 as typeof var7 & {
                    method_2570: () => {
                        // 858 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_2570()!;
        }

        const var8 = method_4018(
            var6 as {
                // 858 obf: bootstrap._lck
                getQuests: () => unknown[];
            }
        );
        const var9 = field_4664.interfaceManager;
        if (arg1 === arg2) {
            const var10 = Math.floor(arg0!.method_2111().field_851[0] / MapConstants.FINE_PER_TILE);
            const var11 = Math.floor(arg0!.method_2111().field_851[2] / MapConstants.FINE_PER_TILE);
            if (var9.method_2213()) {
                let var12: {
                    // 858 obf: bootstrap._yb
                    method_1436: () => unknown;

                    // 858 obf: bootstrap.getDefaultInt
                    getDefaultInt: () => unknown;
                } | null = null;
                if (var9.method_2453() !== -1) {
                    var12 = field_4664.configProvider.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var9.getTargetParam()) as {
                        // 858 obf: bootstrap._yb
                        method_1436: () => unknown;

                        // 858 obf: bootstrap.getDefaultInt
                        getDefaultInt: () => unknown;
                    } | null;
                }
                if ((var9.method_2410() & TargetMask.OBJECT) !== 0 && (var12 === null || (var6 as typeof var6 & { getParam: (arg0: unknown, arg1: unknown) => unknown }).getParam(var9.getTargetParam(), var12.method_1436()) !== var12.getDefaultInt())) {
                    method_4005(
                        var9.method_2454() as string | null,
                        var9.method_2456() +
                            ' -> <col=' +
                            var1.toString(16) +
                            '> ' +
                            (var6 as typeof var6 & { getName: () => string }).getName(),
                        var9.method_2458(),
                        MiniMenuAction.TGT_OBJ,
                        -1,
                        var5.objTypeID,
                        var10,
                        var11,
                        true,
                        false,
                        var4,
                        false,
                        var8
                    );
                }
            }
            const var13 = (var6 as typeof var6 & { getGroundOps: () => unknown }).getGroundOps();
            for (let var14 = (var13 as { length: number }).length - 1; var14 >= 0; var14--) {
                if ((var13 as unknown[])[var14] !== null) {
                    let var15 = var9.method_2466();
                    if (var14 == 0) {
                        var2 = MiniMenuAction.OP_OBJ1;
                    } else if (var14 == 1) {
                        var2 = MiniMenuAction.OP_OBJ2;
                    } else if (var14 == 2) {
                        var2 = MiniMenuAction.OP_OBJ3;
                    } else if (var14 == 3) {
                        var2 = MiniMenuAction.OP_OBJ4;
                    } else if (var14 == 4) {
                        var2 = MiniMenuAction.OP_OBJ5;
                    } else if (var14 == 5) {
                        var2 = MiniMenuAction.OP_OBJ6;
                    }

                    const var16 = (var6 as typeof var6 & { getCursor: (arg0: number) => number }).getCursor(var14);
                    if (var16 !== -1) {
                        var15 = var16;
                    }
                    method_4005(
                        (var13 as (string | null)[])[var14],
                        '<col=' + var1.toString(16) + '>' + (var6 as typeof var6 & { getName: () => string }).getName(),
                        var15,
                        var2,
                        -1,
                        var5.objTypeID,
                        var10,
                        var11,
                        true,
                        false,
                        var4,
                        false,
                        var8
                    );
                }
            }
        }
    }
};

// 858 obf: bootstrap.dw.v
method_4005 = (
    arg0: string | null,
    arg1: string,
    arg2: number,
    arg3: MiniMenuAction | -1 | undefined,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: boolean,
    arg9: boolean,
    arg10: number,
    arg11: boolean,
    arg12?: unknown[] | null,
    arg13?: boolean
) => {
    if (field_4676 || field_4680 >= field_4665) {
        return;
    }
    if (arg2 === -1) {
        arg2 = field_4664.interfaceManager.method_2465();
    }
    if (arg12 !== null && arg12 !== undefined) {
        for (let var1 = 0; var1 < arg12.length; var1++) {
            method_4016(arg12[var1]);
        }
    }
    const var2 = (
        MiniMenuEntry as ((arg0: {
            option: string | null;
            opbase: string;
            optype: MiniMenuAction | -1 | undefined;
            opcursor: number;
            field_2167: MiniMenuAction | -1 | undefined;
            field_2156: number;
            field_2157: number;
            field_2158: number;
            field_2159: number;
            field_2160: boolean;
            otherLevel: boolean;
            field_2161: number;
            field_2162: boolean;
            field_2163: unknown[] | null | undefined;
        }) => MiniMenuEntry) &
            typeof MiniMenuEntry
    )({
        option: arg0,
        opbase: arg1,
        optype: arg3,
        opcursor: arg2,
        field_2167: arg3,
        field_2156: arg4,
        field_2157: arg5,
        field_2158: arg6,
        field_2159: arg7,
        field_2160: arg8,
        otherLevel: arg9,
        field_2161: arg10,
        field_2162: arg11,
        field_2163: arg12
    });
    (method_4006 as ((arg0: typeof var2, arg1: typeof arg13) => void) & typeof method_4006)(var2, arg13);
};

// 858 obf: bootstrap.dw.aV
method_4006 = (arg0, arg1?: boolean): void => {
    if (arg1) {
        field_4683[field_4682++] = arg0;
    } else {
        field_4681[field_4680++] = arg0;
    }
    let var1: MiniMenuGroup | undefined = undefined;
    if (!arg0.method_2650() && arg0.method_2566() !== '') {
        const var2 = arg0.method_2649();
        const var3 = field_4689[var2];
        if (var3 !== undefined) {
            var1 = var3[arg0.method_2566() as number];
            if (var1 === undefined) {
                var3[arg0.method_2566() as number] = new MiniMenuGroup(arg0.method_2566());
                var1 = field_4689[var2][arg0.method_2566() as number];
            }
        } else {
            var1 = new MiniMenuGroup(arg0.method_2566());
            (field_4689[var2] as (MiniMenuGroup | undefined)[] | Record<number, MiniMenuGroup | undefined>) = {};
            field_4689[var2][arg0.method_2566() as number] = var1;
        }
    } else {
        var1 = new MiniMenuGroup(arg0.method_2566());
    }
    if ((var1!.method_499 as ((arg0_2: typeof arg0) => boolean) & typeof MiniMenuGroup.prototype.method_499)(arg0)) {
        method_4007(var1);
    }
};

// 858 obf: bootstrap.dw._cif
MiniMenu.method_2442 = (arg0: number): void => {
    for (const var1 in field_4681) {
        const var2 = field_4681[var1];
        if ((var2.method_2644() as number & { type: number }).type === MiniMenuActionType.INTERFACE && var2.method_2543() >> 16 === arg0) {
            (
                field_4681.splice as ((
                    arg0: string,
                    arg1: number
                ) => {
                    method_2441: () => number;
                    method_2644: () => number;
                    method_2651: (arg0: string) => void;
                    method_2543: () => number;
                    method_33: () => unknown;
                    method_2539: () => number;
                }[]) &
                    typeof field_4681.splice
            )(var1, 1);
            field_4680--;
        }
    }
};

// 858 obf: bootstrap.dw.aO
method_4007 = (arg0: MiniMenuGroup | undefined): void => {
    let var1 = false;
    if ((arg0 as typeof arg0 & { prev: unknown }).prev !== undefined) {
        (field_4690.unlink as ((arg0_2: typeof arg0) => void) & typeof field_4690.unlink)(arg0);
    }
    for (let var2 = field_4690.getFirst(); var2 !== null; var2 = field_4690.getNext()) {
        if (MiniMenuPriority.method_2642((arg0!.getPriority() as number & { id: number }).id, (var2 as typeof var2 & { getPriority: () => { id: number } }).getPriority().id)) {
            (field_4690.addBefore as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof field_4690.addBefore)(arg0, var2);
            var1 = true;
            break;
        }
    }
    if (!var1) {
        (field_4690.addLast as ((arg0_2: typeof arg0) => void) & typeof field_4690.addLast)(arg0);
    }
    field_4688 = field_4690.getLength();
};

// 858 obf: bootstrap.dw._cig
MiniMenu.method_2666 = (arg0: unknown): boolean => {
    for (let var1 = 0; var1 < field_4680; var1++) {
        const var2 = field_4681[var1];
        if ((var2.method_2644() as number & { type: number }).type === MiniMenuActionType.NPC && var2.method_33() === arg0) {
            return true;
        }
    }
    return false;
};

// 858 obf: bootstrap.dw._il
Object.defineProperty(MiniMenu, 'mainDraw', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        (field_4709.mainDraw as ((arg0: unknown) => ReturnType<typeof field_4709.mainDraw>) & typeof field_4709.mainDraw)(
            field_4664.field_33.field_930
        );
        if (!field_4676) {
            return;
        }
        if (field_4682 > 0) {
            field_4712!.method_2639(field_4692, field_4693, field_4694, field_4695, field_4683, field_4682, false);
        } else {
            field_4712!.method_2639(
                field_4692,
                field_4693,
                field_4694,
                field_4695,
                field_4681,
                field_4680,
                field_4677,
                field_4696,
                field_4697,
                field_4698,
                field_4699,
                field_4678,
                field_4690,
                field_4688
            );
        }
    }
});
// 858 obf: bootstrap.dw.aa
const method_4024 = MiniMenu.mainDraw;

// 858 obf: bootstrap.dw._cih
MiniMenu.method_2646 = () => {
    if (!field_4676) {
        return;
    }
    method_3991();
    let var1 = field_4692 + field_4694 / 2;
    if (field_4692 + field_4694 > field_4664.field_33.getCanvasWidth()) {
        var1 = field_4664.field_33.getCanvasWidth() - field_4694;
    }
    if (var1 < 0) {
        var1 = 0;
    }
    method_3990({ x: var1, y: field_4693 });
};
// 858 obf: bootstrap.dw.aP
const method_4025 = MiniMenu.method_2646;

// 858 obf: bootstrap.dw._cij
MiniMenu.method_2544 = (arg0: unknown, arg1: number): boolean => {
    const var1 = field_4664.interfaceManager.method_1925();
    if (!field_4676 || var1 === undefined) {
        return false;
    }
    const var2 = var1.method_1606(arg0, arg1);
    if (var2 === null) {
        return false;
    }
    if (arg1 !== -1 || (var2.method_33 as () => number)() !== ComponentType.LAYER) {
        for (let var3 = 0; var3 < field_4680; var3++) {
            const var4:
                | {
                      // 858 obf: bootstrap._qky
                      method_2539: () => number;

                      // 858 obf: bootstrap._qla
                      method_2543: () => unknown;

                      // 858 obf: bootstrap._qkt
                      method_2644: () => { type: number };
                  }
                | {
                      method_2441: () => number;
                      method_2644: () => number;
                      method_2651: (arg0: string) => void;
                      method_2543: () => number;
                      method_33: () => unknown;
                      method_2539: () => number;
                  } = field_4681[var3];
            if (var4.method_2539() === arg1 && var4.method_2543() === (var2.getParentLayerID as () => number)() && (var4.method_2644() as number & { type: number }).type === MiniMenuActionType.INTERFACE) {
                return true;
            }
        }
    } else {
        for (let var5 = 0; var5 < field_4680; var5++) {
            const var6:
                | {
                      // 858 obf: bootstrap._qky
                      method_2539: () => number;

                      // 858 obf: bootstrap._qla
                      method_2543: () => unknown;

                      // 858 obf: bootstrap._qkt
                      method_2644: () => { type: number };
                  }
                | {
                      method_2441: () => number;
                      method_2644: () => number;
                      method_2651: (arg0: string) => void;
                      method_2543: () => number;
                      method_33: () => unknown;
                      method_2539: () => number;
                  } = field_4681[var5];
            if ((var6.method_2644() as number & { type: number }).type === MiniMenuActionType.INTERFACE) {
                let var7 = var1.getStaticComponent(var6.method_2543());
                while (var7 !== null && var7 !== undefined) {
                    if ((var7 as typeof var7 & { getParentLayerID: () => unknown }).getParentLayerID() === (var2.getParentLayerID as () => unknown)()) {
                        return true;
                    }
                    const var8 = var1.getInterface((var7 as typeof var7 & { getInterfaceID: () => unknown }).getInterfaceID(), false);
                    var7 = field_4664.interfaceManager.getParentLayer$1(
                        var7 as { getParentLayerID: () => unknown; getInterfaceID: () => unknown },
                        var8
                    );
                }
            }
        }
    }
    return false;
};
