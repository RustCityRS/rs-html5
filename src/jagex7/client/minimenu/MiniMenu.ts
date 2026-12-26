import type { class_145 } from '../../unidentified/class_145';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import type { class_3 } from '../../unidentified/class_3';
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

// 783 obf: bootstrap.bav.ar
let method_5000: (
    arg0:
        | {
              // 783 obf: bootstrap._plr
              method_3759: () => { execute: (arg0: unknown) => void; type: number };

              // 783 obf: bootstrap._plt
              method_2605: () => number;
          }
        | undefined,
    arg1: {
        // 783 obf: bootstrap.x
        x: number;
        // 783 obf: bootstrap.y
        y: number;
    }
) => void;
// 783 obf: bootstrap.bav.B
let method_5001: (arg0: {
    // 783 obf: bootstrap.x
    x: number;
    // 783 obf: bootstrap.y
    y: number;
}) => void;
// 783 obf: bootstrap.bav.U
let method_5002: () => void;
// 783 obf: bootstrap.bav.V
let method_5003: () => void;
// 783 obf: bootstrap.bav.am
let field_6327: LRUCache;
// 783 obf: bootstrap.bav.X
let method_5004: (
    arg0: {
        // 783 obf: bootstrap._pmf
        method_3684: () => unknown[];

        // 783 obf: bootstrap._ply
        method_3685: () => unknown;

        // 783 obf: bootstrap._plp
        method_3626: () => string;

        // 783 obf: bootstrap._pln
        method_2751: () => unknown;

        // 783 obf: bootstrap._pmb
        method_3627: () => unknown;
    },
    arg1: unknown
) => number;
// 783 obf: bootstrap.bav.P
let method_5005: () => boolean;
// 783 obf: bootstrap.bav.aq
let method_5006: () => void;
// 783 obf: bootstrap.bav.ai
let method_5007: () => void;
// 783 obf: bootstrap.bav.j
let method_5008: (
    arg0: { method_258: () => { method_123: () => unknown }; method_238: (arg0: number) => string },
    arg1: number
) => string | null;
// 783 obf: bootstrap.bav.q
let method_5009: (
    arg0: {
        // 783 obf: bootstrap._fqd
        method_1337: () => { method_1442: () => number };
    },
    arg1: {
        // 783 obf: bootstrap._fqd
        method_1337: () => { method_1442: () => number };
    }
) => number;
// 783 obf: bootstrap.bav.F
let method_5010: (arg0: number, arg1: number, arg2: number) => void;
// 783 obf: bootstrap.bav.al
let method_5011: (
    arg0: {
        method_1669: () => { method_1670: (arg0: number, arg1: number) => unknown };
        method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number
) => number;
// 783 obf: bootstrap.bav.aA
let method_5012: (
    arg0:
        | {
              // 783 obf: bootstrap._fqd
              method_1337: () => { method_1438: () => { method_1253: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 783 obf: bootstrap._uxp
              method_2381: (arg0: boolean) => string;

              // 783 obf: bootstrap._uah
              method_2481: () => number;

              // 783 obf: bootstrap._uai
              method_2482: () => number;

              // 783 obf: bootstrap._iep
              method_2373: () => number | boolean;

              // 783 obf: bootstrap._uam
              method_2484: () => unknown;

              // 783 obf: bootstrap._uak
              method_2483: () => number;

              // 783 obf: bootstrap._kpx
              method_2480: () => number;

              // 783 obf: bootstrap._uae
              method_2387: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 783 obf: bootstrap.bav.s
let method_5013: (
    arg0:
        | {
              // 783 obf: bootstrap._nnh
              method_2283: () =>
                  | { method_1864: () => unknown; method_1845: () => string[]; method_1846: (arg0: number) => number }
                  | { method_1847: () => number };

              // 783 obf: bootstrap._ifb
              getDisplayName: () => string;

              // 783 obf: bootstrap._nno
              method_1848: () => unknown;

              // 783 obf: bootstrap._fqd
              method_1337: () => { method_1438: () => { method_1253: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 783 obf: bootstrap._iep
              method_2373: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => void;
// 783 obf: bootstrap.bav.K
let method_5014: (
    arg0:
        | {
              // 783 obf: bootstrap._dtj
              method_1955: () => { getName: () => string; method_1845: () => string[]; method_1846: (arg0: number) => number };

              // 783 obf: bootstrap._dtl
              method_1956: () => { method_1154: () => number };

              // 783 obf: bootstrap._fqd
              method_1337: () => { method_1438: () => { method_1253: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 783 obf: bootstrap._dtn
              method_1957: () => { x: number; field_1784: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 783 obf: bootstrap.bav.Q
let method_5015: (
    arg0:
        | {
              // 783 obf: bootstrap._fqd
              method_1337: () => { method_1438: () => { method_1253: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 783 obf: bootstrap._bkz
              method_429: () => number;

              // 783 obf: bootstrap._hqb
              method_2580: (arg0: number) => { field_3925: number };

              // 783 obf: bootstrap._hqa
              method_3768: () => { field_1452: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 783 obf: bootstrap.bav.o
let method_5016: (
    arg0: string | null,
    arg1: string,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number | boolean,
    arg8: boolean,
    arg9: boolean,
    arg10: number | boolean,
    arg11: boolean | null,
    arg12?: unknown[] | null,
    arg13?: boolean
) => void;
// 783 obf: bootstrap.bav.aW
let method_5017: (
    arg0: {
        method_3762: () => unknown;
        method_2751: () => unknown;
        method_3761: () => number;
        method_3566: () => number;
        method_3759: () => number;
        method_3763: (arg0: string) => void;
        method_199: () => unknown;
        method_2604: () => number;
        method_2609: () => unknown;
    },
    arg1?: boolean
) => void;

// 783 obf: bootstrap.bav.av
let field_6329: {
    // 783 obf: bootstrap.clientParameters
    clientParameters: { field_2271: { value: { id: number } } };
    // 783 obf: bootstrap._ckj
    field_1694: {
        method_2244: () => unknown;
        method_2245: () => unknown;
        method_2601: () => unknown;
        method_2747: () => void;
        method_3572: () => unknown;
        method_3574: () => unknown;
        method_3571: () => number;
        method_233: (
            arg0:
                | {
                      method_270: () => unknown;
                      getParam: (arg0: number, arg1: unknown) => unknown;
                      method_236: () => unknown;
                      getStaticID: () => number;
                      method_196: () => unknown;
                      method_245: () => number;
                      method_241: () => unknown;
                      method_258: () => { method_123: unknown };
                      method_238: (arg0: number) => string;
                  }
                | { method_258: () => { method_123: unknown }; method_238: (arg0: number) => string }
        ) => { method_63: () => boolean } | { method_57: () => unknown } | { method_58: (arg0: number) => unknown };
        method_2602: () => number;
        method_3576: () => number;
        method_3595: (
            arg0: {
                method_270: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_236: () => unknown;
                getStaticID: () => number;
                method_196: () => unknown;
                method_245: () => number;
                method_241: () => unknown;
                method_258: () => { method_123: unknown };
                method_238: (arg0: number) => string;
            },
            arg1: number
        ) => number;
        method_3596: (arg0: {
            method_270: () => unknown;
            getParam: (arg0: number, arg1: unknown) => unknown;
            method_236: () => unknown;
            getStaticID: () => number;
            method_196: () => unknown;
            method_245: () => number;
            method_241: () => unknown;
            method_258: () => { method_123: unknown };
            method_238: (arg0: number) => string;
        }) => string;
        method_3584: () => number;
        method_3583: () => number;
        method_2435: () => {
            method_2523: (arg0: unknown, arg1: number) => { method_199: unknown; getParentLayerID: unknown };
            getStaticComponent: (arg0: unknown) => unknown;
            method_2439: (arg0: unknown, arg1: boolean) => unknown;
        };
        method_2527: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
        method_2600: () => unknown;
        method_2598: () => unknown;
        getTargetParam: () => unknown;
    };
    // 783 obf: bootstrap._bwm
    field_1693: {
        method_2560: () => class_145;
        getGraphicsDefaults: () => { method_2643: () => unknown };
    };
    // 783 obf: bootstrap._bh
    field_159: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_215: unknown };

    // 783 obf: bootstrap._cjm
    method_2116: () => { method_1585: () => boolean };
    // 783 obf: bootstrap._cjb
    getMainState: number;
    // 783 obf: bootstrap._bi
    js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
    // 783 obf: bootstrap._ie
    field_2052: typeof ConfigProvider;

    // 783 obf: bootstrap._cjd
    method_1744: () =>
        | { method_1748: () => { method_1628: () => unknown } }
        | { method_1748: () => { method_1862: () => unknown } }
        | { method_1748: () => PlayerEntity }
        | { method_2801: () => boolean }
        | { method_1748: () => { method_2481: () => unknown } };
    // 783 obf: bootstrap._cjz
    sceneManager: {
        method_1745: () => {
            method_2441: () => unknown;
            method_2273: () => unknown;
            method_3651: () => unknown;
            method_3666: (arg0: number, arg1: number, arg2: unknown[]) => void;
            method_1669: () => { method_1670: unknown };
            method_1671: () => { method_1672: unknown };
        };
    };
    // 783 obf: bootstrap._cnr
    field_3075: { method_3767: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
};
// 783 obf: bootstrap.bav.n
const field_6330 = 500;
// 783 obf: bootstrap.bav.aw
const field_6331 = 400;
// 783 obf: bootstrap.bav.aO
let field_6332: string | undefined;

// 783 obf: bootstrap.bav.aM
let field_6333: string;

// 783 obf: bootstrap.bav.aK
let field_6334: unknown;

// 783 obf: bootstrap.bav.aJ
let field_6335: string;

// 783 obf: bootstrap.bav.aI
let field_6336: string | undefined;

// 783 obf: bootstrap.bav.aH
let field_6337: string;

// 783 obf: bootstrap.bav.aE
let field_6338: string;

// 783 obf: bootstrap.bav.aD
let field_6339: string | undefined;

// 783 obf: bootstrap.bav.aC
let field_6340: string;

// 783 obf: bootstrap.bav.aa
let field_6341 = false;

// 783 obf: bootstrap.bav.ay
let field_6342 = false;
// 783 obf: bootstrap.bav.W
let field_6343:
    | {
          // 783 obf: bootstrap._mvo
          field_3773: LinkedList;

          // 783 obf: bootstrap._mvt
          method_3704: () => number;
      }
    | undefined = undefined;
// 783 obf: bootstrap.bav.d
let field_6344: MiniMenuEntry;
// 783 obf: bootstrap.bav.aL
let field_6345 = 0;

// Candidate method: _bg = init
// Candidate method: _bki = reset

// 783 obf: bootstrap.bav.a4
// 783 obf: bootstrap.bav
export class MiniMenu {
    private constructor() {}

    // 783 obf: bootstrap.bav._ccm
    static field_2007: string = field_6332!;

    // 783 obf: bootstrap.bav._cco
    static field_1883: string = field_6333;

    // 783 obf: bootstrap.bav._ccp
    static field_3926: unknown = field_6334;

    // 783 obf: bootstrap.bav._ccr
    static field_2008: string = field_6335;

    // 783 obf: bootstrap.bav._ccs
    static field_1893: string = field_6336!;

    // 783 obf: bootstrap.bav._cct
    static field_2011: string = field_6337;

    // 783 obf: bootstrap.bav._ccu
    static field_2022: string = field_6338;

    // 783 obf: bootstrap.bav._ccv
    static field_2006: string = field_6339!;

    // 783 obf: bootstrap.bav._ccw
    static field_2012: string = field_6340;

    // 783 obf: bootstrap.bav.isOpen
    static isOpen(): boolean {
        return field_6341;
    }

    // 783 obf: bootstrap.bav._pu
    static method_1892(): number {
        return field_6345;
    }

    // 783 obf: bootstrap.bav._ccy
    static method_3609(): number {
        return field_6353;
    }

    // 783 obf: bootstrap.bav._ccz
    static method_3769(): number {
        return field_6356;
    }

    // 783 obf: bootstrap.bav._cda
    static method_3628(arg0: number): void {
        field_6356 = arg0;
    }

    // 783 obf: bootstrap.bav._cdc
    static method_3607(): { method_3684: () => unknown; method_1151: () => string; method_3566: () => number } | undefined {
        return field_6365;
    }

    // 783 obf: bootstrap.bav._cde
    static method_3608():
        | {
              method_3566: () => number;
              method_3759: () => number;
              method_3763: (arg0: string) => void;
              method_199: () => unknown;
              method_2604: () => number;
              method_2609: () => unknown;
          }
        | undefined {
        return field_6367;
    }

    // 783 obf: bootstrap.bav._cdg
    static method_3380(): unknown[] {
        return field_6368;
    }

    // 783 obf: bootstrap.bav._cdi
    static method_3612(): unknown {
        return field_6375;
    }

    // 783 obf: bootstrap.bav._cdk
    static method_3625(arg0: boolean): void {
        if (arg0) {
            field_6377 = field_6375 as
                | {
                      // 783 obf: bootstrap._yx
                      method_3695: () => number;

                      // 783 obf: bootstrap._yl
                      method_3687: () => number;

                      // 783 obf: bootstrap._yo
                      method_3689: () => number;

                      // 783 obf: bootstrap._yk
                      method_3686: () => number;

                      // 783 obf: bootstrap._zb
                      method_1144: () => unknown;

                      // 783 obf: bootstrap._yv
                      method_3693: () => number;

                      // 783 obf: bootstrap._zf
                      method_3699: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3566: () => number;
                                    method_3759: () => number;
                                    method_3763: (arg0: string) => void;
                                    method_199: () => unknown;
                                    method_2604: () => number;
                                    method_2609: () => unknown;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3704: () => number;
                                    field_3773: { method_429: () => number; method_386: () => unknown; method_387: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        } else {
            field_6377 = field_6376 as
                | {
                      // 783 obf: bootstrap._yx
                      method_3695: () => number;

                      // 783 obf: bootstrap._yl
                      method_3687: () => number;

                      // 783 obf: bootstrap._yo
                      method_3689: () => number;

                      // 783 obf: bootstrap._yk
                      method_3686: () => number;

                      // 783 obf: bootstrap._zb
                      method_1144: () => unknown;

                      // 783 obf: bootstrap._yv
                      method_3693: () => number;

                      // 783 obf: bootstrap._zf
                      method_3699: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3566: () => number;
                                    method_3759: () => number;
                                    method_3763: (arg0: string) => void;
                                    method_199: () => unknown;
                                    method_2604: () => number;
                                    method_2609: () => unknown;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3704: () => number;
                                    field_3773: { method_429: () => number; method_386: () => unknown; method_387: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 783 obf: bootstrap.bav._cdl
    static method_3611(): void {
        const var1 = field_6377 === field_6375;
        field_6375 = (
            MiniMenuGroupRenderer as ((arg0: typeof field_6329) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
        )(field_6329);
        if (var1) {
            field_6377 = field_6375 as
                | {
                      // 783 obf: bootstrap._yx
                      method_3695: () => number;

                      // 783 obf: bootstrap._yl
                      method_3687: () => number;

                      // 783 obf: bootstrap._yo
                      method_3689: () => number;

                      // 783 obf: bootstrap._yk
                      method_3686: () => number;

                      // 783 obf: bootstrap._zb
                      method_1144: () => unknown;

                      // 783 obf: bootstrap._yv
                      method_3693: () => number;

                      // 783 obf: bootstrap._zf
                      method_3699: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3566: () => number;
                                    method_3759: () => number;
                                    method_3763: (arg0: string) => void;
                                    method_199: () => unknown;
                                    method_2604: () => number;
                                    method_2609: () => unknown;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3704: () => number;
                                    field_3773: { method_429: () => number; method_386: () => unknown; method_387: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 783 obf: bootstrap.bav._cdn
    static field_3280: number;

    // 783 obf: bootstrap.bav._cdp
    static method_2949: (arg0: number, arg1: string, arg2: number, arg3: unknown) => void;

    // 783 obf: bootstrap.bav._cdq
    static method_3770: (arg0: string, arg1: number) => void;

    // 783 obf: bootstrap.bav._bg
    static method_1: (arg0: {
        // 783 obf: bootstrap.clientParameters
        clientParameters: { field_2271: { value: { id: number } } };
        // 783 obf: bootstrap._ckj
        field_1694: {
            method_2244: () => unknown;
            method_2245: () => unknown;
            method_2601: () => unknown;
            method_2747: () => void;
            method_3572: () => unknown;
            method_3574: () => unknown;
            method_3571: () => number;
            method_233: (
                arg0:
                    | {
                          method_270: () => unknown;
                          getParam: (arg0: number, arg1: unknown) => unknown;
                          method_236: () => unknown;
                          getStaticID: () => number;
                          method_196: () => unknown;
                          method_245: () => number;
                          method_241: () => unknown;
                          method_258: () => { method_123: unknown };
                          method_238: (arg0: number) => string;
                      }
                    | { method_258: () => { method_123: unknown }; method_238: (arg0: number) => string }
            ) => { method_63: () => boolean } | { method_57: () => unknown } | { method_58: (arg0: number) => unknown };
            method_2602: () => number;
            method_3576: () => number;
            method_3595: (
                arg0: {
                    method_270: () => unknown;
                    getParam: (arg0: number, arg1: unknown) => unknown;
                    method_236: () => unknown;
                    getStaticID: () => number;
                    method_196: () => unknown;
                    method_245: () => number;
                    method_241: () => unknown;
                    method_258: () => { method_123: unknown };
                    method_238: (arg0: number) => string;
                },
                arg1: number
            ) => number;
            method_3596: (arg0: {
                method_270: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_236: () => unknown;
                getStaticID: () => number;
                method_196: () => unknown;
                method_245: () => number;
                method_241: () => unknown;
                method_258: () => { method_123: unknown };
                method_238: (arg0: number) => string;
            }) => string;
            method_3584: () => number;
            method_3583: () => number;
            method_2435: () => {
                method_2523: (arg0: unknown, arg1: number) => { method_199: unknown; getParentLayerID: unknown };
                getStaticComponent: (arg0: unknown) => unknown;
                method_2439: (arg0: unknown, arg1: boolean) => unknown;
            };
            method_2527: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
            method_2600: () => unknown;
            method_2598: () => unknown;
            getTargetParam: () => unknown;
        };
        // 783 obf: bootstrap._bwm
        field_1693: {
            method_2560: () => class_145;
            getGraphicsDefaults: () => { method_2643: () => unknown };
        };
        // 783 obf: bootstrap._bh
        field_159: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_215: unknown };

        // 783 obf: bootstrap._cjm
        method_2116: () => { method_1585: () => boolean };
        // 783 obf: bootstrap._cjb
        getMainState: number;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;

        // 783 obf: bootstrap._cjd
        method_1744: () =>
            | { method_1748: () => { method_1628: () => unknown } }
            | { method_1748: () => { method_1862: () => unknown } }
            | { method_1748: () => PlayerEntity }
            | { method_2801: () => boolean }
            | { method_1748: () => { method_2481: () => unknown } };
        // 783 obf: bootstrap._cjz
        sceneManager: {
            method_1745: () => {
                method_2441: () => unknown;
                method_2273: () => unknown;
                method_3651: () => unknown;
                method_3666: (arg0: number, arg1: number, arg2: unknown[]) => void;
                method_1669: () => { method_1670: unknown };
                method_1671: () => { method_1672: unknown };
            };
        };
        // 783 obf: bootstrap._cnr
        field_3075: { method_3767: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
    }) => void;

    // 783 obf: bootstrap.bav._cag
    static method_2501: (arg0?: unknown, arg1?: unknown) => void;

    // 783 obf: bootstrap.bav._cel
    static method_3703: (
        arg0: {
            // 783 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number
    ) => number;

    // 783 obf: bootstrap.bav._ceo
    static method_3771: (
        arg0: {
            // 783 obf: bootstrap._mvo
            field_3773: LinkedList;

            // 783 obf: bootstrap._mvt
            method_3704: () => number;
        },
        arg1: number
    ) => undefined;

    // 783 obf: bootstrap.bav._rq
    static method_698: () => void;

    // 783 obf: bootstrap.bav._cem
    static method_3602: (arg0: {
        // 783 obf: bootstrap.x
        x: number;
        // 783 obf: bootstrap.y
        y: number;
    }) => void;

    // 783 obf: bootstrap.bav._ceq
    static method_3610: () => void;

    // 783 obf: bootstrap.bav._cer
    static method_3681: (arg0: {
        // 783 obf: bootstrap._plp
        method_3626: () => string;

        // 783 obf: bootstrap._pln
        method_2751: () => unknown;

        // 783 obf: bootstrap._pmb
        method_3627: () => unknown;
    }) => string;

    // 783 obf: bootstrap.bav._cev
    static method_3682: (arg0: unknown) => {} | null;

    // 783 obf: bootstrap.bav._cey
    static method_3772: () => boolean;

    // 783 obf: bootstrap.bav._cez
    static method_3379: () => string;

    // 783 obf: bootstrap.bav._cfa
    static method_3566: () => number;

    // 783 obf: bootstrap.bav._bki
    static method_388: () => void;

    // 783 obf: bootstrap.bav._cfd
    static method_3567: (arg0: {
        // 783 obf: bootstrap._hia
        method_270: () => unknown;

        // 783 obf: bootstrap.getParam
        getParam: (arg0: number, arg1: unknown) => unknown;

        // 783 obf: bootstrap._hfw
        method_236: () => unknown;

        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => unknown;

        // 783 obf: bootstrap._hgj
        method_245: () => number;

        // 783 obf: bootstrap._hgc
        method_241: () => unknown;

        // 783 obf: bootstrap._hhe
        method_258: () => { method_123: () => unknown };

        // 783 obf: bootstrap._hfy
        method_238: (arg0: number) => string;
    }) => void;

    // 783 obf: bootstrap.bav._cff
    static method_2290: (arg0: {
        method_1628: () => unknown;
        method_2283: () =>
            | { method_1864: () => unknown; method_1845: () => string[]; method_1846: (arg0: number) => number }
            | { method_1847: () => number };
        getDisplayName: () => string;
        method_1848: () => unknown;
        method_1337: () => { method_1438: () => { method_1253: (arg0: unknown, arg1: unknown) => unknown } };
        method_2373: () => unknown;
    }) => void;

    // 783 obf: bootstrap.bav._cfh
    static method_3773: (
        arg0: { method_3300: () => string[]; method_1154: () => number; method_3301: () => string; method_2573: () => number } | undefined
    ) => void;

    // 783 obf: bootstrap.bav._cfi
    static method_3504: (arg0: number, arg1: number, arg2: number, arg3: number) => undefined;

    // 783 obf: bootstrap.bav._cfk
    static method_3563: (arg0: number, arg1: number, arg2: number) => void;

    // 783 obf: bootstrap.bav._cgs
    static method_3774: (arg0: number) => boolean;

    // 783 obf: bootstrap.bav._io
    static mainDraw: () => undefined;

    // 783 obf: bootstrap.bav._cgt
    static method_3702: () => undefined;

    // 783 obf: bootstrap.bav._cgv
    static method_3606: (arg0: unknown, arg1: number) => boolean;
}

// 783 obf: bootstrap.bav.a2
let field_6346 = new Array<{
    method_3566: () => number;
    method_3759: () => number;
    method_3763: (arg0: string) => void;
    method_199: () => unknown;
    method_2604: () => number;
    method_2609: () => unknown;
}>(field_6330);
// 783 obf: bootstrap.bav.aR
let field_6347 = 0;
// 783 obf: bootstrap.bav.a
const field_6348 = new Array<unknown>(field_6330);
// 783 obf: bootstrap.bav.f
let field_6349 = 0;
// 783 obf: bootstrap.bav.an
const field_6350 = new Array<unknown>(field_6330);
// 783 obf: bootstrap.bav.c
let field_6351 = 0;
// 783 obf: bootstrap.bav.J
const field_6352 = new Array<unknown>(field_6330);
// 783 obf: bootstrap.bav.ag
let field_6353 = 0;

// 783 obf: bootstrap.bav.y
let field_6354: Record<number, (MiniMenuGroup | undefined)[]> = {};
// 783 obf: bootstrap.bav.r
const field_6355 = new LinkedList();
// 783 obf: bootstrap.bav.t
let field_6356 = -1;

// 783 obf: bootstrap.bav.x
let field_6357: number;
let field_6358: number;
let field_6359: number;
let field_6360: number;
// 783 obf: bootstrap.bav.D
let field_6361: number;
let field_6362: number;
let field_6363: number;
let field_6364: number;
// 783 obf: bootstrap.bav.aU
let field_6365:
    | {
          // 783 obf: bootstrap._pmf
          method_3684: () => unknown;

          // 783 obf: bootstrap._erk
          method_1151: () => string;

          // 783 obf: bootstrap._cfa
          method_3566: () => number;
      }
    | undefined = undefined;

// 783 obf: bootstrap.bav.aZ
let field_6366:
    | {
          // 783 obf: bootstrap._plr
          method_3759: () => number;
      }
    | undefined = undefined;
// 783 obf: bootstrap.bav.g
let field_6367:
    | {
          method_3566: () => number;
          method_3759: () => number;
          method_3763: (arg0: string) => void;
          method_199: () => unknown;
          method_2604: () => number;
          method_2609: () => unknown;
      }
    | undefined = undefined;

// 783 obf: bootstrap.bav.aG
let field_6368 = new Array<null>(0);

// 783 obf: bootstrap.bav.Y
const field_6369 = 0;
// 783 obf: bootstrap.bav.aV
const field_6370 = 1;
// 783 obf: bootstrap.bav.aT
const field_6371 = 2;
// 783 obf: bootstrap.bav.k
let field_6372 = field_6369;
// 783 obf: bootstrap.bav.aN
let field_6373:
    | {
          // 783 obf: bootstrap._pmf
          method_3684: () => unknown;

          // 783 obf: bootstrap._erk
          method_1151: () => string;

          // 783 obf: bootstrap._cfa
          method_3566: () => number;
      }
    | undefined = undefined;
// 783 obf: bootstrap.bav.b
let field_6374: Cross;
// 783 obf: bootstrap.bav.ap
let field_6375: unknown;

// 783 obf: bootstrap.bav.aY
let field_6376: MiniMenuRenderer;
// 783 obf: bootstrap.bav.ae
let field_6377:
    | {
          // 783 obf: bootstrap._yx
          method_3695: () => number;

          // 783 obf: bootstrap._yl
          method_3687: () => number;

          // 783 obf: bootstrap._yo
          method_3689: () => number;

          // 783 obf: bootstrap._yk
          method_3686: () => number;

          // 783 obf: bootstrap._zb
          method_1144: () => unknown;

          // 783 obf: bootstrap._yv
          method_3693: () => number;

          // 783 obf: bootstrap._zf
          method_3699: (
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4:
                  | unknown[]
                  | {
                        method_3566: () => number;
                        method_3759: () => number;
                        method_3763: (arg0: string) => void;
                        method_199: () => unknown;
                        method_2604: () => number;
                        method_2609: () => unknown;
                    }[],
              arg5: number,
              arg6: boolean,
              arg7?: number,
              arg8?: number,
              arg9?: number,
              arg10?: number,
              arg11?:
                  | {
                        method_3704: () => number;
                        field_3773: LinkedList;
                    }
                  | undefined,
              arg12?: LinkedList,
              arg13?: number
          ) => void;
      }
    | undefined = undefined;

// 783 obf: bootstrap.bav.ax
const method_5018 = MiniMenu.method_3625;

// 783 obf: bootstrap.bav.z
const field_6378 = 0;
// 783 obf: bootstrap.bav.au
const field_6379 = 8;
// 783 obf: bootstrap.bav._cdn
MiniMenu.field_3280 = field_6379;
// 783 obf: bootstrap.bav.ad
const field_6380 = [
    MiniMenuAction.field_2772,
    MiniMenuAction.field_2773,
    MiniMenuAction.field_2774,
    MiniMenuAction.field_2775,
    MiniMenuAction.field_2776,
    MiniMenuAction.field_2777,
    MiniMenuAction.field_2778,
    MiniMenuAction.field_2779,
    MiniMenuAction.field_2780,
    MiniMenuAction.field_2781,
    MiniMenuAction.field_2800,
    MiniMenuAction.field_2801,
    MiniMenuAction.field_2802,
    MiniMenuAction.field_2803,
    MiniMenuAction.field_2804,
    MiniMenuAction.field_2805,
    MiniMenuAction.field_2806,
    MiniMenuAction.field_2807,
    MiniMenuAction.field_2808,
    MiniMenuAction.field_2809
];
// 783 obf: bootstrap.bav.ac
const field_6381 = new Array<string>(field_6379);
// 783 obf: bootstrap.bav.aX
const field_6382 = new Array<number>(field_6379);
// 783 obf: bootstrap.bav.N
const field_6383 = new Array<unknown>(field_6379);

// 783 obf: bootstrap.bav._cdp
MiniMenu.method_2949 = (arg0: number, arg1: string, arg2: number, arg3: unknown): void => {
    field_6381[arg0 - 1] = arg1;
    field_6382[arg0 - 1] = arg2;
    field_6383[arg0 - 1] = arg3;
};
// 783 obf: bootstrap.bav.A
let field_6384: string;
// 783 obf: bootstrap.bav.h
let field_6385 = -1;

// 783 obf: bootstrap.bav._cdq
MiniMenu.method_3770 = (arg0: string, arg1: number): void => {
    field_6384 = arg0;
    field_6385 = arg1;
};
// 783 obf: bootstrap.bav.aP
const field_6386 = mat4.create();
// 783 obf: bootstrap.bav.a0
const field_6387 = new Float32Array(4);
// 783 obf: bootstrap.bav.af
const field_6388 = new Float32Array(4);
// 783 obf: bootstrap.bav.aS
const field_6389 = vec3.create();
// 783 obf: bootstrap.bav.M
const field_6390: unknown[] = [];

// 783 obf: bootstrap.bav._bg
MiniMenu.method_1 = (arg0): void => {
    field_6329 = arg0;
    (MiniMenuInterfaceActions.method_1 as ((arg0: typeof field_6329) => void) & typeof MiniMenuInterfaceActions.method_1)(field_6329);
    (MiniMenuActionsThreeDView.method_1 as ((arg0: typeof field_6329) => void) & typeof MiniMenuActionsThreeDView.method_1)(field_6329);
    field_6374 = new Cross();
    field_6376 = (MiniMenuRenderer as ((arg0: typeof field_6329) => MiniMenuRenderer) & typeof MiniMenuRenderer)(field_6329);
    field_6375 = (
        MiniMenuGroupRenderer as ((arg0: typeof field_6329) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
    )(field_6329);
    method_5018(false);
    const var1 = field_6329.clientParameters.field_2271.value.id;
    MiniMenu.field_2007 = field_6332 = LocalisedText.field_2007[var1];
    MiniMenu.field_1883 = field_6333 = LocalisedText.field_1883[var1];
    MiniMenu.field_3926 = field_6334 = LocalisedText.field_2016[var1];
    MiniMenu.field_2008 = field_6335 = LocalisedText.field_2008[var1];
    MiniMenu.field_1893 = field_6336 = LocalisedText.field_1893[var1];
    MiniMenu.field_2011 = field_6337 = LocalisedText.field_2011[var1];
    MiniMenu.field_2022 = field_6338 = LocalisedText.field_2022[var1];
    MiniMenu.field_2006 = field_6339 = LocalisedText.field_2006[var1];
    MiniMenu.field_2012 = field_6340 = LocalisedText.field_2012[var1];
    field_6384 = LocalisedText.field_2009[var1];
    field_6344 = MiniMenuEntry({
        field_3913: '',
        field_3914: field_6333,
        field_3915: MiniMenuAction.field_1883,
        field_3916: -1,
        field_3917: -1,
        field_3918: -1,
        field_3919: 0,
        field_3920: 0,
        field_3921: true,
        otherLevel: false,
        field_3922: -1,
        field_3923: false,
        field_3924: null
    });
};
// 783 obf: bootstrap.bav.at
const method_5019 = MiniMenu.method_1;

// 783 obf: bootstrap.bav._cag
MiniMenu.method_2501 = (arg0?: unknown, arg1?: unknown): void => {
    method_5007();
};
// 783 obf: bootstrap.bav.m
const method_5020 = MiniMenu.method_2501;

// 783 obf: bootstrap.bav.ah
const method_5021 = (
    arg0: {
        // 783 obf: bootstrap.x
        x: number;
        // 783 obf: bootstrap.y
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

// 783 obf: bootstrap.bav.ak
const method_5022 = (
    arg0: {
        // 783 obf: bootstrap.eventOccurred
        eventOccurred: (
            arg0: {
                // 783 obf: bootstrap.position
                position: unknown;
            },
            arg1: unknown,
            arg2: unknown
        ) => boolean;
    },
    arg1: {
        // 783 obf: bootstrap.position
        position: unknown;
    }
): boolean => arg0 !== undefined && arg0.eventOccurred(arg1, field_6329.field_1694.method_2244(), field_6329.field_1694.method_2245());

// 783 obf: bootstrap.bav._cel
MiniMenu.method_3703 = (arg0, arg1: number, arg2: number): number => {
    arg2 += field_6377!.method_3695();
    for (let var1 = 0; var1 < arg1; var1++) {
        if (arg0.y > arg2 - field_6377!.method_3687() && arg0.y < arg2 + field_6377!.method_3689()) {
            return arg1 - 1 - var1;
        }
        arg2 += field_6377!.method_3686();
    }
    return -1;
};
// 783 obf: bootstrap.bav.ab
const method_5023 = MiniMenu.method_3703;

// 783 obf: bootstrap.bav._rq
MiniMenu.method_698 = () => {
    field_6327.method_434(200);
    const var1 = field_6329.field_1693.method_2560();
    field_6374.method_698();
    field_6349 = 0;
    field_6351 = 0;
    field_6346.length = field_6345;
    let var2 = field_6345;
    for (let var3 = 0; var3 < var2; var3++) {
        const var4 = field_6346[var3];
        const var5 = var4.method_3759();
        if ((var5 as typeof var5 & { id: number }).id < 1e3) {
            field_6346.splice(var3, 1);
            var3--;
            var2--;
            if ((var5 as number | typeof MiniMenuAction.field_2783) === MiniMenuAction.field_2783 || (var5 as number | typeof MiniMenuAction.field_2751) === MiniMenuAction.field_2751 || (var5 as number | typeof MiniMenuAction.field_2756) === MiniMenuAction.field_2756 || (var5 as number | typeof MiniMenuAction.field_2764) === MiniMenuAction.field_2764 || (var5 as number | typeof MiniMenuAction.field_2762) === MiniMenuAction.field_2762 || (var5 as number | typeof MiniMenuAction.field_2763) === MiniMenuAction.field_2763 || (var5 as number | typeof MiniMenuAction.field_2383) === MiniMenuAction.field_2383) {
                field_6352[field_6351++] = var4;
            } else {
                field_6350[field_6349++] = var4;
            }
        }
    }
    field_6346.length = var2;
    field_6350.length = field_6349;
    field_6346.push.apply(
        field_6346,
        field_6350 as {
            method_3566: () => number;
            method_3759: () => number;
            method_3763: (arg0: string) => void;
            method_199: () => unknown;
            method_2604: () => number;
            method_2609: () => unknown;
        }[]
    );
    field_6352.length = field_6351;
    field_6346.push.apply(
        field_6346,
        field_6352 as {
            method_3566: () => number;
            method_3759: () => number;
            method_3763: (arg0: string) => void;
            method_199: () => unknown;
            method_2604: () => number;
            method_2609: () => unknown;
        }[]
    );
    const var6 = field_6346;
    if (field_6347 > 0) {
        field_6346 = field_6348 as {
            method_3566: () => number;
            method_3759: () => number;
            method_3763: (arg0: string) => void;
            method_199: () => unknown;
            method_2604: () => number;
            method_2609: () => unknown;
        }[];
        field_6345 = field_6347;
    }
    if (field_6345 > 1) {
        const var7 = field_6365;
        (field_6365 as
            | {
                  // 783 obf: bootstrap._pmf
                  method_3684: () => unknown;

                  // 783 obf: bootstrap._erk
                  method_1151: () => string;

                  // 783 obf: bootstrap._cfa
                  method_3566: () => number;
              }
            | {
                  method_3566: () => number;
                  method_3759: () => number;
                  method_3763: (arg0: string) => void;
                  method_199: () => unknown;
                  method_2604: () => number;
                  method_2609: () => unknown;
              }
            | undefined) = field_6346[field_6345 - 1];
        if (field_6368.length === 0 || (var7 !== undefined && !(var7 as typeof var7 & { method_3765: (arg0: unknown) => unknown }).method_3765(field_6365!.method_3684()))) {
            method_5006();
        }
        field_6366 = field_6346[field_6345 - 1];
        if (field_6345 > 2) {
            field_6367 = field_6346[field_6345 - 2];
        } else {
            field_6367 = undefined;
        }
    } else {
        field_6365 = undefined;
        field_6366 = undefined;
        field_6367 = undefined;
    }
    const var8 = field_6377!.method_1144();
    if (var8 === null) {
        return;
    }
    const var9 = (var8 as typeof var8 & { method_772: () => unknown }).method_772();
    if (!field_6341) {
        field_6342 =
            (field_6356 !== -1 && field_6345 >= field_6356) ||
            field_6377!.method_3686() * field_6345 + field_6377!.method_3693() > field_6329.field_159.getCanvasHeight();
    }
    let var10: unknown;
    const var11 = Mouse.method_333();
    if (var11 !== undefined) {
        var10 = var11.position;
    } else {
        var10 = Mouse.method_332();
    }
    if (field_6341) {
        if ((method_5022 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5022)(var1.method_2618(), var11)) {
            if (
                field_6343 !== undefined &&
                method_5021(
                    var10 as {
                        // 783 obf: bootstrap.x
                        x: number;
                        // 783 obf: bootstrap.y
                        y: number;
                    },
                    field_6361,
                    field_6362,
                    field_6363,
                    field_6364
                )
            ) {
                const var12 = method_5023(var10 as { y: number }, field_6343.method_3704(), field_6362);
                if (var12 !== -1) {
                    let var13 = field_6343.field_3773.method_429();
                    for (let var14 = field_6343.field_3773.method_386(); var14 !== null; var14 = field_6343.field_3773.method_387()) {
                        if (var12 === --var13) {
                            (
                                method_5000 as ((
                                    arg0:
                                        | {
                                              // 783 obf: bootstrap._plr
                                              method_3759: () => { execute: (arg0: unknown) => void; type: number };

                                              // 783 obf: bootstrap._plt
                                              method_2605: () => number;
                                          }
                                        | undefined,
                                    arg1: typeof var10
                                ) => void) &
                                    typeof method_5000
                            )(
                                var14 as
                                    | {
                                          // 783 obf: bootstrap._plr
                                          method_3759: () => { execute: (arg0: unknown) => void; type: number };

                                          // 783 obf: bootstrap._plt
                                          method_2605: () => number;
                                      }
                                    | undefined,
                                var10
                            );
                        }
                    }
                }
                method_5002();
            } else if (
                method_5021(
                    var10 as {
                        // 783 obf: bootstrap.x
                        x: number;
                        // 783 obf: bootstrap.y
                        y: number;
                    },
                    field_6357,
                    field_6358,
                    field_6359,
                    field_6360
                )
            ) {
                if (!field_6342) {
                    const var15 = method_5023(var10 as { y: number }, field_6345, field_6358);
                    if (var15 !== -1) {
                        (
                            method_5000 as ((
                                arg0: {
                                    method_3566: () => number;
                                    method_3759: () => number;
                                    method_3763: (arg0: string) => void;
                                    method_199: () => unknown;
                                    method_2604: () => number;
                                    method_2609: () => unknown;
                                },
                                arg1: typeof var10
                            ) => void) &
                                typeof method_5000
                        )(field_6346[var15], var10);
                    }
                    method_5002();
                } else {
                    const var16 = method_5023(var10 as { y: number }, field_6353, field_6358);
                    if (var16 !== -1) {
                        let var17 = field_6355.method_429();
                        for (
                            let var18 = field_6355.method_386() as {
                                // 783 obf: bootstrap._mvo
                                field_3773: LinkedList;

                                // 783 obf: bootstrap._mvt
                                method_3704: () => number;
                            };
                            var18 !== null;
                            var18 = field_6355.method_387() as {
                                // 783 obf: bootstrap._mvo
                                field_3773: LinkedList;

                                // 783 obf: bootstrap._mvt
                                method_3704: () => number;
                            }
                        ) {
                            if (var16 === --var17) {
                                (
                                    method_5000 as ((
                                        arg0:
                                            | {
                                                  // 783 obf: bootstrap._plr
                                                  method_3759: () => { execute: (arg0: unknown) => void; type: number };

                                                  // 783 obf: bootstrap._plt
                                                  method_2605: () => number;
                                              }
                                            | undefined,
                                        arg1: typeof var10
                                    ) => void) &
                                        typeof method_5000
                                )(
                                    var18.field_3773.method_386() as
                                        | {
                                              // 783 obf: bootstrap._plr
                                              method_3759: () => { execute: (arg0: unknown) => void; type: number };

                                              // 783 obf: bootstrap._plt
                                              method_2605: () => number;
                                          }
                                        | undefined,
                                    var10
                                );
                                method_5002();
                            }
                        }
                    }
                }
            }
        } else {
            let var19 = false;
            if (field_6343 !== undefined) {
                if (
                    !method_5021(
                        var10 as {
                            // 783 obf: bootstrap.x
                            x: number;
                            // 783 obf: bootstrap.y
                            y: number;
                        },
                        field_6361,
                        field_6362,
                        field_6363,
                        field_6364,
                        10
                    )
                ) {
                    method_5003();
                } else {
                    var19 = true;
                }
            }
            if (!var19) {
                if (
                    !method_5021(
                        var10 as {
                            // 783 obf: bootstrap.x
                            x: number;
                            // 783 obf: bootstrap.y
                            y: number;
                        },
                        field_6357,
                        field_6358,
                        field_6359,
                        field_6360,
                        10
                    )
                ) {
                    method_5002();
                } else if (field_6342) {
                    const var20 = method_5023(var10 as { y: number }, field_6353, field_6358);
                    const var21 = field_6358 + field_6377!.method_3695() + (field_6353 - var20) * field_6377!.method_3686();
                    let var22 = field_6355.method_429();
                    if (var20 !== -1) {
                        for (
                            let var23 = field_6355.method_386() as {
                                // 783 obf: bootstrap._mvo
                                field_3773: LinkedList;

                                // 783 obf: bootstrap._mvt
                                method_3704: () => number;
                            };
                            var23 !== null;
                            var23 = field_6355.method_387() as {
                                // 783 obf: bootstrap._mvo
                                field_3773: LinkedList;

                                // 783 obf: bootstrap._mvt
                                method_3704: () => number;
                            }
                        ) {
                            if (var20 === --var22 && var23.method_3704() > 1) {
                                MiniMenu.method_3771(var23, var21);
                            }
                        }
                    }
                }
            }
        }
    } else {
        const var24 = (method_5022 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5022)(var1.method_2615(), var11);
        const var25 = (method_5022 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5022)(var1.method_2616(), var11);
        let var26 = (method_5022 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5022)(var1.method_2617(), var11);
        if (var24 || var25) {
            if ((field_6329.method_2116().method_1585() && field_6345 > 2) || method_5005()) {
                var26 = true;
            }
        }
        const var27 = ComponentDrag.method_2523() !== null;
        if (var26 && field_6345 > 0) {
            if (!var27) {
                method_5001(
                    var10 as {
                        // 783 obf: bootstrap.x
                        x: number;
                        // 783 obf: bootstrap.y
                        y: number;
                    }
                );
            } else {
                field_6372 = field_6371;
            }
        } else if (var25) {
            if (field_6367 !== undefined) {
                (method_5000 as ((arg0: typeof field_6367, arg1: typeof var10) => void) & typeof method_5000)(field_6367, var10);
            }
        } else if (var24) {
            if (field_6365 != undefined) {
                if (var27) {
                    field_6372 = field_6370;
                    field_6373 = field_6365;
                } else {
                    (method_5000 as ((arg0: typeof field_6365, arg1: typeof var10) => void) & typeof method_5000)(field_6365, var10);
                }
            } else if (field_6329.field_1694.method_2601()) {
                field_6329.field_1694.method_2747();
            }
        }

        if (!var27) {
            field_6372 = field_6369;
            field_6373 = undefined;
        }
    }
    field_6347 = 0;
    field_6346 = var6;
};

// 783 obf: bootstrap.bav._cem
MiniMenu.method_3602 = (arg0: {
    // 783 obf: bootstrap.x
    x: number;
    // 783 obf: bootstrap.y
    y: number;
}): void => {
    if (field_6372 === field_6370) {
        (method_5000 as ((arg0_2: typeof field_6373, arg1: typeof arg0) => void) & typeof method_5000)(field_6373, arg0);
    } else if (field_6372 === field_6371) {
        method_5001(arg0);
    }

    field_6372 = field_6369;
    field_6373 = undefined;
};
// 783 obf: bootstrap.bav.Z
const method_5024 = MiniMenu.method_3602;

// 783 obf: bootstrap.bav.ar
method_5000 = (
    arg0:
        | {
              // 783 obf: bootstrap._plr
              method_3759: () => { execute: (arg0: unknown) => void; type: number };

              // 783 obf: bootstrap._plt
              method_2605: () => number;
          }
        | undefined,
    arg1
) => {
    if (field_6329.getMainState === ClientState.field_519) {
        return;
    }
    const var1 = arg0!.method_3759();
    if (var1.execute !== undefined) {
        var1.execute(arg0);
        if (((var1 as typeof var1 | typeof MiniMenuAction.field_1740) === MiniMenuAction.field_1740 && arg0!.method_2605() !== MiniMenuActionType.field_2746) || (var1 as typeof var1 | typeof MiniMenuAction.field_2434) === MiniMenuAction.field_2434 || (var1 as typeof var1 | typeof MiniMenuAction.field_2783) === MiniMenuAction.field_2783) {
            field_6374.method_3766(arg1.x, arg1.y, CrossType.field_3911);
        } else if ((var1 as typeof var1 | typeof MiniMenuAction.field_1883) !== MiniMenuAction.field_1883 && var1.type !== MiniMenuActionType.field_2746 && var1.type !== MiniMenuActionType.field_2750 && arg0!.method_2605() !== MiniMenuActionType.field_2746) {
            field_6374.method_3766(arg1.x, arg1.y, CrossType.field_3912);
        }
    }
    if ((var1 as typeof var1 | typeof MiniMenuAction.field_2770) === MiniMenuAction.field_2770) {
        return;
    }
    if (field_6329.field_1694.method_2601()) {
        field_6329.field_1694.method_2747();
    }
};

// 783 obf: bootstrap.bav.B
method_5001 = (arg0) => {
    if (!field_6329.field_1693.getGraphicsDefaults().method_2643()) {
        if (field_6345 === 1) {
            return;
        }
    }
    const var1 = field_6377!.method_1144();
    if (var1 === null) {
        return;
    }
    let var2 = (
        FontRenderer.method_787 as ((
            arg0: typeof field_6332,
            arg1: { method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_787
    )(
        field_6332,
        var1 as { method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown } }
    );
    let var3: number;
    if (!field_6342) {
        for (let var4 = 0; var4 < field_6345; var4++) {
            const var5 = (
                method_5004 as ((
                    arg0: {
                        method_3566: () => number;
                        method_3759: () => number;
                        method_3763: (arg0: string) => void;
                        method_199: () => unknown;
                        method_2604: () => number;
                        method_2609: () => unknown;
                    },
                    arg1: typeof var1
                ) => number) &
                    typeof method_5004
            )(field_6346[var4], var1);
            if (var5 > var2) {
                var2 = var5;
            }
        }
        var2 += 8;
        var3 = field_6377!.method_3686() * field_6345 + 21;
        field_6360 = field_6377!.method_3686() * field_6345 + field_6377!.method_3693();
    } else {
        for (let var6 = field_6355.method_386(); var6 !== null; var6 = field_6355.method_387()) {
            const var7 = (var6 as typeof var6 & { field_3773: { method_386: () => unknown } }).field_3773.method_386();
            let var8 = (var7 as { method_2751: () => string }).method_2751();
            if (var8 === '') {
                var8 += (var6 as typeof var6 & { field_3773: { method_386: () => { method_1151: () => string } } }).field_3773
                    .method_386()
                    .method_1151();
            } else {
                var8 += '  >';
            }
            const var9 = (
                FontRenderer.method_787 as ((
                    arg0: unknown,
                    arg1: {
                        method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    typeof FontRenderer.method_787
            )(
                var8,
                var1 as {
                    method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown };
                }
            );
            if (var9 > var2) {
                var2 = var9;
            }
        }
        var2 += 8;
        var3 = field_6377!.method_3686() * field_6353 + 21;
        field_6360 = field_6377!.method_3686() * field_6353 + field_6377!.method_3693();
    }
    var2 += 10;
    let var10 = Math.floor(arg0.x - var2 / 2);
    if (var10 + var2 > field_6329.field_159.getCanvasWidth()) {
        var10 = field_6329.field_159.getCanvasWidth() - var2;
    }
    if (var10 < 0) {
        var10 = 0;
    }
    let var11 = arg0.y;
    if (var11 + var3 > field_6329.field_159.getCanvasHeight()) {
        var11 = field_6329.field_159.getCanvasHeight() - var3;
    }
    if (var11 < 0) {
        var11 = 0;
    }
    field_6357 = var10;
    field_6358 = var11;
    field_6359 = var2;
    field_6341 = true;
};

// 783 obf: bootstrap.bav._ceo
Object.defineProperty(MiniMenu, 'method_3771', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 783 obf: bootstrap._mvo
            field_3773: LinkedList;

            // 783 obf: bootstrap._mvt
            method_3704: () => number;
        },
        arg1: number
    ) => {
        if (!field_6341) {
            return;
        }
        const var1 = field_6377!.method_1144();
        if (var1 === null) {
            return;
        }
        let var2 = (
            FontRenderer.method_787 as ((
                arg0: typeof field_6332,
                arg1: {
                    method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown };
                }
            ) => number) &
                typeof FontRenderer.method_787
        )(
            field_6332,
            var1 as { method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown } }
        );
        for (let var3 = arg0.field_3773.method_386(); var3 !== null; var3 = arg0.field_3773.method_387()) {
            const var4 = method_5004(
                var3 as {
                    // 783 obf: bootstrap._pmf
                    method_3684: () => unknown[];

                    // 783 obf: bootstrap._ply
                    method_3685: () => unknown;

                    // 783 obf: bootstrap._plp
                    method_3626: () => string;

                    // 783 obf: bootstrap._pln
                    method_2751: () => unknown;

                    // 783 obf: bootstrap._pmb
                    method_3627: () => unknown;
                },
                var1
            );
            if (var4 > var2) {
                var2 = var4;
            }
        }
        var2 += 8;
        const var5 = field_6377!.method_3686() * arg0.method_3704() + 21;
        field_6364 = field_6377!.method_3686() * arg0.method_3704() + field_6377!.method_3693();
        let var6 = field_6357 + field_6359;
        if (var6 + var2 > field_6329.field_159.getCanvasWidth()) {
            var6 = field_6357 - var2;
        }
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg1 - field_6377!.method_3693();
        if (var7 + var5 > field_6329.field_159.getCanvasHeight()) {
            var7 = field_6329.field_159.getCanvasHeight() - var5;
        }
        if (var7 < 0) {
            var7 = 0;
        }
        field_6361 = var6;
        field_6362 = var7;
        field_6363 = var2;
        field_6343 = arg0;
    }
});

// 783 obf: bootstrap.bav._ceq
MiniMenu.method_3610 = (): void => {
    method_5003();
    field_6341 = false;
    field_6365 = undefined;
    field_6367 = undefined;
};
// 783 obf: bootstrap.bav.U
method_5002 = MiniMenu.method_3610;

// 783 obf: bootstrap.bav.V
method_5003 = () => {
    if (field_6343 === undefined) {
        return;
    }
    field_6343 = undefined;
};

// 783 obf: bootstrap.bav._cer
MiniMenu.method_3681 = (arg0): string => {
    let var1 = arg0.method_3626();
    if (arg0.method_2751() !== null && (arg0.method_2751() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_6334 as string, arg0.method_2751());
    }
    if (arg0.method_3627() !== null && (arg0.method_3627() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_6334 as string, arg0.method_3627());
    }
    return var1;
};
// 783 obf: bootstrap.bav.S
const method_5025 = MiniMenu.method_3681;
// 783 obf: bootstrap.bav.am
field_6327 = new LRUCache<{
    // 783 obf: bootstrap._cet
    field_970: class_3 | undefined;
}>({
    // 783 obf: bootstrap.bav._qb
    cacheSize: 10,

    // 783 obf: bootstrap.bav._qc
    method_432(arg0: { field_970: class_3 | undefined }): void {},

    // 783 obf: bootstrap.bav._qd
    method_431(arg0: { field_970: class_3 | undefined }): void {
        arg0.field_970!.method_68();
        arg0.field_970 = undefined;
    }
});

// 783 obf: bootstrap.bav._cev
MiniMenu.method_3682 = (arg0: unknown) => {
    let var1 = field_6327.find(arg0 as number);
    if (var1 === null) {
        const var2 = field_6329.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.field_393, Priority.HIGH);
        if (var2 === null || var2 === undefined) {
            return null;
        }
        const var3 = RAWDecoder.loadSprite(var2 as Packet);
        const var4 = RGBAImage.method_914(var3.getRGBA() as ArrayBuffer, var3.getWidth(), var3.getHeight(), 0);
        var1 = {
            field_3927: true,
            field_970: var4,
            width: var3.getWidth(),
            height: var3.getHeight(),
            field_941: var3.method_39()
        };
        (field_6327.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_6327.put)(var1, 1, arg0);
    }
    return var1;
};
// 783 obf: bootstrap.bav.R
const method_5026 = MiniMenu.method_3682;

// 783 obf: bootstrap.bav.X
method_5004 = (arg0, arg1: unknown): number => {
    const var1 = method_5025(arg0);
    let var2 = (
        FontRenderer.method_787 as ((
            arg0: string,
            arg1: { method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_787
    )(
        var1,
        arg1 as { method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown } }
    );
    const var3 = arg0.method_3684();
    if (var3 !== null) {
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = method_5026(var3[var4]) as {
                // 783 obf: bootstrap._brx
                field_941: { left: number; field_56: number };
                // 783 obf: bootstrap.width
                width: number;
            } | null;
            if (var5 !== null) {
                var2 += var5.field_941.left + var5.width + var5.field_941.field_56;
            }
        }
    }
    if (arg0.method_3685()) {
        const var6 = HardCodedSprites.method_2169(
            HardCodedSprites.field_2635.otherLevel as {
                field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                field_634: unknown;
            }
        );
        if (var6 !== null && var6[0] !== undefined && var6[0] !== null) {
            var2 += (var6[0].width as number) + 4;
        }
    }
    return var2;
};

// 783 obf: bootstrap.bav._cey
MiniMenu.method_3772 = (): boolean => {
    if (field_6366 === undefined) {
        return false;
    }
    if ((field_6366.method_3759() as number | typeof MiniMenuAction.field_2788) === MiniMenuAction.field_2788) {
        return true;
    }
    return false;
};
// 783 obf: bootstrap.bav.P
method_5005 = MiniMenu.method_3772;

// 783 obf: bootstrap.bav._cez
MiniMenu.method_3379 = (): string => {
    let var1 = '';
    let var2 = 0;
    if (HardCodedSprites.method_2169(HardCodedSprites.field_2635.field_2642 as { field_948: { field_970: unknown; width: unknown; height: unknown }[] | null; field_634: unknown; }) !== null) {
        var2 = HardCodedSprites.method_2169(
            HardCodedSprites.field_2635.field_2642 as {
                field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                field_634: unknown;
            }
        )!.length;
    }
    if (field_6329.field_1694.method_2601() && field_6345 < 2) {
        var1 =
            (field_6329.field_1694.method_3572() as number) +
            (field_6334 as number) +
            (field_6329.field_1694.method_3574() as number) +
            ' -> ';
    } else if (field_6365 !== undefined) {
        var1 = field_6365.method_1151();
        const var3 = field_6365.method_3684();
        if (var3 !== null) {
            for (let var4 = 0; var4 < (var3 as typeof var3 & { length: number }).length; var4++) {
                var1 = (var1.concat as ((arg0: string, arg1: string, arg2: number, arg3: string) => string) & typeof var1.concat)(
                    field_6334 as string,
                    '<img=',
                    var2 + var4,
                    '>'
                );
            }
        }
    }

    if (field_6345 > 2) {
        var1 = var1 + '<col=ffffff> / ' + (field_6345 - 2) + field_6335;
    }
    return var1;
};
// 783 obf: bootstrap.bav.O
const method_5027 = MiniMenu.method_3379;

// 783 obf: bootstrap.bav.aq
method_5006 = (): void => {
    field_6368.length = 0;
    if (field_6365 !== undefined && field_6365.method_3684() !== null) {
        const var1 = HardCodedSprites.method_2169(
            HardCodedSprites.field_2635.field_2642 as {
                field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                field_634: unknown;
            }
        );
        if (var1 !== null) {
            field_6368 = (field_6368.concat as ((arg0: typeof var1) => null[]) & typeof field_6368.concat)(var1);
        }
        const var2 = field_6365.method_3684();
        let var3: {} | null;
        for (let var4 = 0; var4 < (var2 as { length: number }).length; var4++) {
            var3 = method_5026((var2 as unknown[])[var4]);
            if (var3 !== null) {
                (field_6368.push as ((arg0: typeof var3) => number) & typeof field_6368.push)(var3);
            }
        }
    }
};

// 783 obf: bootstrap.bav._cfa
MiniMenu.method_3566 = () => {
    if (ComponentDrag.method_2523() !== null) {
        return -1;
    }
    if (!field_6341) {
        if (field_6365 === undefined) {
            return -1;
        } else {
            return field_6365.method_3566();
        }
    } else {
        const var1 = Mouse.method_332();
        if (!field_6342) {
            const var2 = method_5023(var1, field_6345, field_6358);
            if (var2 !== -1) {
                return field_6346[var2].method_3566();
            }
        } else if (field_6343 !== undefined && method_5021(var1, field_6361, field_6362, field_6363, field_6364)) {
            const var3 = method_5023(var1, field_6343.method_3704(), field_6362);
            if (var3 !== -1) {
                let var4 = field_6343.method_3704();
                for (let var5 = field_6343.field_3773.method_386(); var5 !== null; var5 = field_6343.field_3773.method_387()) {
                    if (var3 === --var4) {
                        return (var5 as typeof var5 & { method_3566: () => number }).method_3566();
                    }
                }
            }
        } else {
            const var6 = method_5023(var1, field_6353, field_6358);
            if (var6 !== -1 && method_5021(var1, field_6357, field_6358, field_6359, field_6360)) {
                let var7 = field_6355.method_429();
                for (let var8 = field_6355.method_386(); var8 !== null; var8 = field_6355.method_387()) {
                    if (var6 === --var7) {
                        return (var8 as typeof var8 & { field_3773: { method_386: () => { method_3566: () => number } } }).field_3773
                            .method_386()
                            .method_3566();
                    }
                }
            }
        }

        return -1;
    }
};

// 783 obf: bootstrap.bav._bki
MiniMenu.method_388 = (): void => {
    field_6341 = false;
    field_6354 = {};
    field_6355.method_388();
    field_6353 = 0;
    field_6345 = 0;
    (field_6344 as typeof field_6344 & { field_574: unknown }).field_574 = undefined;
    (field_6344 as typeof field_6344 & { next: unknown }).next = undefined;
    (method_5017 as ((arg0: typeof field_6344) => void) & typeof method_5017)(field_6344);
    for (let var1 = 0; var1 < field_6390.length; var1++) {
        field_6390[var1] = undefined;
    }
};
// 783 obf: bootstrap.bav.ai
method_5007 = MiniMenu.method_388;

// 783 obf: bootstrap.bav.a3
const method_5028 = (arg0: {
    // 783 obf: bootstrap._kpr
    method_1849: () => unknown[];
}) => {
    let var1: unknown[] | null = null;
    const var2 = arg0.method_1849();
    if (var2 !== null && var2.length > 0) {
        var1 = new Array<unknown>(0);

        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = field_6329.field_2052.method_2019(Js5ConfigGroup_.field_1141.field_634, var2[var3]) as {
                // 783 obf: bootstrap._bgo
                method_1850: () => unknown;
            };
            if (var4 === null) {
                continue;
            }
            var1.push(var4.method_1850());
        }
    }
    return var1;
};

// 783 obf: bootstrap.bav._cfd
MiniMenu.method_3567 = (arg0): void => {
    let var1: unknown[] | null = null;
    if ((arg0.method_270() as number) > 0) {
        const var2 = field_6329.field_2052.method_2019(Js5ConfigGroup_.field_1126.field_634, arg0.method_270());
        if (var2 !== null) {
            var1 = method_5028(
                var2 as {
                    // 783 obf: bootstrap._kpr
                    method_1849: () => unknown[];
                }
            );
        }
    }
    if (field_6329.field_1694.method_2601()) {
        const var3 = field_6329.field_1694.method_3571();
        const var4 = var3 !== -1 ? field_6329.field_2052.method_2019(Js5ConfigGroup_.field_1127.field_634, var3) : null;
        if ((field_6329.field_1694.method_233(arg0) as ({ method_63: () => boolean } | { method_57: () => unknown } | { method_58: (arg0: number) => unknown }) & { method_63: () => unknown }).method_63() && (field_6329.field_1694.method_2602() & TargetMask.field_1795) !== 0 && (var4 === null || arg0.getParam(var3, (var4 as typeof var4 & { method_2265: () => unknown }).method_2265()) !== (var4 as typeof var4 & { method_2265: () => unknown }).method_2265())) {
            (
                method_5016 as ((
                    arg0: string | null,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 1 },
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: unknown,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var1
                ) => void) &
                    typeof method_5016
            )(
                field_6329.field_1694.method_3572() as string | null,
                field_6329.field_1694.method_3574() + ' -> ' + arg0.method_236(),
                field_6329.field_1694.method_3576(),
                MiniMenuAction.field_2383,
                arg0.method_270(),
                0,
                arg0.getStaticID(),
                arg0.method_196(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_196() as number),
                false,
                var1
            );
        }
    }
    for (let var5 = 9; var5 >= 5; var5--) {
        const var6: string | null = method_5008(arg0, var5);
        if (var6 !== null) {
            (
                method_5016 as ((
                    arg0: string,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 1 },
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: unknown,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var1
                ) => void) &
                    typeof method_5016
            )(
                var6,
                arg0.method_236() as string,
                field_6329.field_1694.method_3595(arg0, var5),
                MiniMenuAction.field_2788,
                arg0.method_270(),
                var5 + 1,
                arg0.getStaticID(),
                arg0.method_196(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_196() as number),
                false,
                var1
            );
        }
    }
    const var7 = field_6329.field_1694.method_3596(arg0);
    if (var7 !== null) {
        (
            method_5016 as ((
                arg0: string,
                arg1: string,
                arg2: number,
                arg3: { id: number; type: 1 },
                arg4: unknown,
                arg5: number,
                arg6: number,
                arg7: unknown,
                arg8: boolean,
                arg9: boolean,
                arg10: number,
                arg11: boolean,
                arg12: typeof var1
            ) => void) &
                typeof method_5016
        )(
            var7,
            arg0.method_236() as string,
            arg0.method_245(),
            MiniMenuAction.field_2770,
            arg0.method_270(),
            0,
            arg0.getStaticID(),
            arg0.method_196(),
            true,
            false,
            arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_196() as number),
            false,
            var1
        );
    }
    for (let var8 = 4; var8 >= 0; var8--) {
        const var9: string | null = method_5008(arg0, var8);
        if (var9 !== null) {
            (
                method_5016 as ((
                    arg0: string,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 1 },
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: unknown,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var1
                ) => void) &
                    typeof method_5016
            )(
                var9,
                arg0.method_236() as string,
                field_6329.field_1694.method_3595(arg0, var8),
                MiniMenuAction.field_2782,
                arg0.method_270(),
                var8 + 1,
                arg0.getStaticID(),
                arg0.method_196(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_196() as number),
                false,
                var1
            );
        }
    }
    if ((field_6329.field_1694.method_233(arg0) as ({ method_63: () => boolean } | { method_57: () => unknown } | { method_58: (arg0: number) => unknown }) & { method_57: () => unknown }).method_57()) {
        if (arg0.method_241() !== null) {
            (
                method_5016 as ((
                    arg0: string | null,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 1 },
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: unknown,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var1
                ) => void) &
                    typeof method_5016
            )(
                arg0.method_241() as string | null,
                '',
                -1,
                MiniMenuAction.field_2771,
                arg0.method_270(),
                0,
                arg0.getStaticID(),
                arg0.method_196(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_196() as number),
                false,
                var1
            );
        } else {
            (
                method_5016 as ((
                    arg0: typeof field_6336,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 1 },
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: unknown,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var1
                ) => void) &
                    typeof method_5016
            )(
                field_6336,
                '',
                -1,
                MiniMenuAction.field_2771,
                arg0.method_270(),
                0,
                arg0.getStaticID(),
                arg0.method_196(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_196() as number),
                false,
                var1
            );
        }
    }
};
// 783 obf: bootstrap.bav.L
const method_5029 = MiniMenu.method_3567;

// 783 obf: bootstrap.bav.j
method_5008 = (arg0, arg1: number) => {
    const var1 = arg0.method_258();
    if (!(field_6329.field_1694.method_233(arg0) as ({ method_63: () => boolean } | { method_57: () => unknown } | { method_58: (arg0: number) => unknown }) & { method_58: (arg0: number) => unknown }).method_58(arg1) && var1 !== undefined && var1.method_123() === null) {
        return null;
    } else {
        return arg0.method_238(arg1);
    }
};

// 783 obf: bootstrap.bav._cff
MiniMenu.method_2290 = (arg0): void => {
    const var1 = (
        (
            field_6329.method_1744() as (
                | { method_1748: () => { method_1628: () => unknown } }
                | { method_1748: () => { method_1862: () => unknown } }
                | { method_1748: () => { method_2481: () => unknown; method_2483: () => unknown; method_2480: () => unknown } }
                | { method_2801: () => boolean }
                | { method_1748: () => { method_2481: () => unknown } }
            ) & { method_1748: () => { method_1628: () => unknown } }
        ).method_1748() as ({ method_1628: () => unknown } | { method_1862: () => unknown } | { method_2481: () => unknown }) & {
            method_1628: () => unknown;
        }
    ).method_1628();
    const var2 = arg0.method_1628();
    method_5013(arg0, var2, var1, true);
};
// 783 obf: bootstrap.bav.I
const method_5030 = MiniMenu.method_2290;

// 783 obf: bootstrap.bav._cfh
MiniMenu.method_3773 = (
    arg0: { method_3300: () => string[]; method_1154: () => number; method_3301: () => string; method_2573: () => number } | undefined
): void => {
    const var1 = arg0!.method_3300();
    const var2 = arg0!.method_1154();
    if (var1 !== undefined) {
        if (var1[4] !== undefined) {
            (
                method_5016 as ((
                    arg0: string,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 9 },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: null
                ) => void) &
                    typeof method_5016
            )(
                var1[4],
                arg0!.method_3301(),
                -1,
                MiniMenuAction.field_2793,
                -1,
                var2,
                arg0!.method_2573(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[3] !== undefined) {
            (
                method_5016 as ((
                    arg0: string,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 9 },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: null
                ) => void) &
                    typeof method_5016
            )(
                var1[3],
                arg0!.method_3301(),
                -1,
                MiniMenuAction.field_2792,
                -1,
                var2,
                arg0!.method_2573(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[2] !== undefined) {
            (
                method_5016 as ((
                    arg0: string,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 9 },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: null
                ) => void) &
                    typeof method_5016
            )(
                var1[2],
                arg0!.method_3301(),
                -1,
                MiniMenuAction.field_2791,
                -1,
                var2,
                arg0!.method_2573(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[1] !== undefined) {
            (
                method_5016 as ((
                    arg0: string,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 9 },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: null
                ) => void) &
                    typeof method_5016
            )(
                var1[1],
                arg0!.method_3301(),
                -1,
                MiniMenuAction.field_2790,
                -1,
                var2,
                arg0!.method_2573(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[0] !== undefined) {
            (
                method_5016 as ((
                    arg0: string,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 9 },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: null
                ) => void) &
                    typeof method_5016
            )(
                var1[0],
                arg0!.method_3301(),
                -1,
                MiniMenuAction.field_2789,
                -1,
                var2,
                arg0!.method_2573(),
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
// 783 obf: bootstrap.bav.H
const method_5031 = MiniMenu.method_3773;

// 783 obf: bootstrap.bav._cfi
MiniMenu.method_3504 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
    const var1 = field_6329.sceneManager.method_1745();
    if (var1 === null) {
        return;
    }
    if (var1.method_2441()) {
        field_6390.length = 0;
        if (field_6329.field_3075.method_3767(arg0, arg1, field_6390)) {
            for (let var2 = 0; var2 < field_6390.length; var2++) {
                method_5031(
                    field_6390[var2] as
                        | { method_3300: () => string[]; method_1154: () => number; method_3301: () => string; method_2573: () => number }
                        | undefined
                );
            }
        }
        return;
    }
    mat4.set(var1.method_2273() as number[] | Float32Array<ArrayBufferLike>, field_6386);
    mat4.method_598(var1.method_3651() as number[] | Float32Array<ArrayBufferLike>, field_6386, field_6386);
    const var3 = mat4.inverse(field_6386);
    if (var3 !== null) {
        field_6387[0] = (2 * arg0) / arg2 - 1;
        field_6387[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_6387[2] = -1;
        field_6387[3] = 1;
        mat4.method_608(field_6386, field_6387);
        field_6387[0] /= field_6387[3];
        field_6387[1] /= field_6387[3];
        field_6387[2] /= field_6387[3];
        field_6388[0] = (2 * arg0) / arg2 - 1;
        field_6388[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_6388[2] = 1;
        field_6388[3] = 1;
        mat4.method_608(field_6386, field_6388);
        field_6388[0] /= field_6388[3];
        field_6388[1] /= field_6388[3];
        field_6388[2] /= field_6388[3];
    } else {
        return;
    }
    if (!field_6329.field_1694.method_2601() || (field_6329.field_1694.method_2602() & TargetMask.field_3049) !== 0) {
        const var4 = (
            method_5011 as ((arg0: typeof var1, arg1: typeof field_6387, arg2: typeof field_6388, arg3: number) => number) &
                typeof method_5011
        )(var1, field_6387, field_6388, 4);
        let var5 = -1;
        let var6 = -1;
        if (var4 > 0) {
            const var7 = field_6387[0] + (field_6388[0] - field_6387[0]) * var4;
            const var8 = field_6387[2] + (field_6388[2] - field_6387[2]) * var4;
            const var9 = (
                field_6329.method_1744() as (
                    | { method_1748: () => { method_1628: () => unknown } }
                    | { method_1748: () => { method_1862: () => unknown } }
                    | { method_1748: () => { method_2481: () => unknown; method_2483: () => unknown; method_2480: () => unknown } }
                    | { method_2801: () => boolean }
                    | { method_1748: () => { method_2481: () => unknown } }
                ) & { method_1748: () => unknown }
            ).method_1748();
            var5 = Math.floor(
                (var7 + (((var9 as { method_1862: () => number }).method_1862() - 1) * MapConstants.field_1586) / 2) /
                    MapConstants.field_1586
            );
            var6 = Math.floor(
                (var8 + (((var9 as { method_1862: () => number }).method_1862() - 1) * MapConstants.field_1586) / 2) /
                    MapConstants.field_1586
            );
        }
        if (var5 !== -1 && var6 !== -1) {
            if (field_6329.field_1694.method_2601() && (field_6329.field_1694.method_2602() & TargetMask.field_3049) !== 0) {
                const var10 = field_6329.field_1694;
                const var11 = var10.method_2435().method_2523(var10.method_2600(), var10.method_2598() as number);
                if (var11 === null) {
                    var10.method_2747();
                } else {
                    (
                        method_5016 as ((
                            arg0: string | null,
                            arg1: string,
                            arg2: number,
                            arg3: { id: number },
                            arg4: number,
                            arg5: number,
                            arg6: number,
                            arg7: number,
                            arg8: boolean,
                            arg9: boolean,
                            arg10: number,
                            arg11: boolean,
                            arg12: null
                        ) => void) &
                            typeof method_5016
                    )(
                        var10.method_3572() as string | null,
                        ' -> ',
                        var10.method_3576(),
                        MiniMenuAction.field_2783,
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
                method_5010(var5, var6, MiniMenuActionType.field_1522);
            }
        }
    }
    field_6390.length = 0;
    var1.method_3666(arg0, arg3 - arg1, field_6390);
    if (field_6390.length > 0) {
        (field_6390.sort as ((arg0: typeof method_5009) => unknown[]) & typeof field_6390.sort)(method_5009);
    }
    const var12 = (
        (
            field_6329.method_1744() as (
                | { method_1748: () => { method_1628: () => unknown } }
                | { method_1748: () => { method_1862: () => unknown } }
                | { method_1748: () => { method_2481: () => unknown; method_2483: () => unknown; method_2480: () => unknown } }
                | { method_2801: () => boolean }
                | { method_1748: () => { method_2481: () => unknown } }
            ) & { method_1748: () => { method_1628: () => unknown } }
        ).method_1748() as ({ method_1628: () => unknown } | { method_1862: () => unknown } | { method_2481: () => unknown }) & {
            method_1628: () => unknown;
        }
    ).method_1628();
    for (let var13 = 0; var13 < field_6390.length; var13++) {
        const var14 = field_6390[var13];
        const var15 = (var14 as { method_53: () => number }).method_53();
        const var16 = (var14 as { method_1628: () => unknown }).method_1628();
        if (var15 === EntityType.field_1804) {
            method_5013(
                var14 as
                    | {
                          // 783 obf: bootstrap._nnh
                          method_2283: () =>
                              | { method_1864: () => unknown; method_1845: () => string[]; method_1846: (arg0: number) => number }
                              | { method_1847: () => number };

                          // 783 obf: bootstrap._ifb
                          getDisplayName: () => string;

                          // 783 obf: bootstrap._nno
                          method_1848: () => unknown;

                          // 783 obf: bootstrap._fqd
                          method_1337: () => { method_1438: () => { method_1253: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 783 obf: bootstrap._iep
                          method_2373: () => unknown;
                      }
                    | undefined,
                var16,
                var12,
                false
            );
        } else if (var15 === EntityType.field_1812) {
            method_5012(
                var14 as
                    | {
                          // 783 obf: bootstrap._fqd
                          method_1337: () => { method_1438: () => { method_1253: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 783 obf: bootstrap._uxp
                          method_2381: (arg0: boolean) => string;

                          // 783 obf: bootstrap._uah
                          method_2481: () => number;

                          // 783 obf: bootstrap._uai
                          method_2482: () => number;

                          // 783 obf: bootstrap._iep
                          method_2373: () => number | boolean;

                          // 783 obf: bootstrap._uam
                          method_2484: () => unknown;

                          // 783 obf: bootstrap._uak
                          method_2483: () => number;

                          // 783 obf: bootstrap._kpx
                          method_2480: () => number;

                          // 783 obf: bootstrap._uae
                          method_2387: () => unknown;
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_2294) {
            method_5015(
                var14 as
                    | {
                          // 783 obf: bootstrap._fqd
                          method_1337: () => { method_1438: () => { method_1253: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 783 obf: bootstrap._bkz
                          method_429: () => number;

                          // 783 obf: bootstrap._hqb
                          method_2580: (arg0: number) => { field_3925: number };

                          // 783 obf: bootstrap._hqa
                          method_3768: () => { field_1452: number[] };
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_2293 || var15 === EntityType.field_2301) {
            method_5014(
                var14 as
                    | {
                          // 783 obf: bootstrap._dtj
                          method_1955: () => { getName: () => string; method_1845: () => string[]; method_1846: (arg0: number) => number };

                          // 783 obf: bootstrap._dtl
                          method_1956: () => { method_1154: () => number };

                          // 783 obf: bootstrap._fqd
                          method_1337: () => { method_1438: () => { method_1253: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 783 obf: bootstrap._dtn
                          method_1957: () => { x: number; field_1784: number };
                      }
                    | undefined,
                var16,
                var12
            );
        }
    }
};
// 783 obf: bootstrap.bav.G
const method_5032 = MiniMenu.method_3504;

// 783 obf: bootstrap.bav.q
method_5009 = (arg0, arg1): number => {
    return arg0.method_1337().method_1442() - arg1.method_1337().method_1442();
};

// 783 obf: bootstrap.bav._cfk
MiniMenu.method_3563 = (arg0: number, arg1: number, arg2: number): void => {
    (
        method_5016 as ((
            arg0: string,
            arg1: string,
            arg2: number,
            arg3: { id: number },
            arg4: number,
            arg5: number,
            arg6: number,
            arg7: number,
            arg8: boolean,
            arg9: boolean,
            arg10: number,
            arg11: boolean,
            arg12: null
        ) => void) &
            typeof method_5016
    )(field_6384, '', field_6385, MiniMenuAction.field_1740, -1, arg2, arg0, arg1, true, false, (arg0 << 16) | arg1, false, null);
};
// 783 obf: bootstrap.bav.F
method_5010 = MiniMenu.method_3563;
// 783 obf: bootstrap.bav.az
const field_6391 = 0.001;
// 783 obf: bootstrap.bav.ao
const field_6392 = new Float32Array(3);
const field_6393 = new Float32Array(3);

// 783 obf: bootstrap.bav.al
method_5011 = (arg0, arg1: Float32Array, arg2: Float32Array, arg3: number): number => {
    const var1 = (
        vec3.method_597 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof field_6389) => number[]) & typeof vec3.method_597
    )(arg2, arg1, field_6389);
    const var2 = (
        (
            field_6329.method_1744() as (
                | { method_1748: () => { method_1628: () => unknown } }
                | { method_1748: () => { method_1862: () => unknown } }
                | { method_1748: () => { method_2481: () => unknown; method_2483: () => unknown; method_2480: () => unknown } }
                | { method_2801: () => boolean }
                | { method_1748: () => { method_2481: () => unknown } }
            ) & { method_1748: () => { method_1628: () => unknown } }
        ).method_1748() as ({ method_1628: () => unknown } | { method_1862: () => unknown } | { method_2481: () => unknown }) & {
            method_1628: () => number;
        }
    ).method_1628();
    const var3 = arg0.method_1669();
    const var4 = arg0.method_1671();
    for (let var5 = 0; var5 < 1 + field_6391 * arg3; var5 += field_6391 * arg3) {
        (vec3.scale as ((arg0: typeof var1, arg1: number, arg2: typeof field_6392) => number[]) & typeof vec3.scale)(
            var1,
            var5,
            field_6392
        );
        (vec3.add as ((arg0: typeof field_6392, arg1_2: typeof arg1, arg2: typeof field_6392) => unknown[]) & typeof vec3.add)(
            field_6392,
            arg1,
            field_6392
        );
        let var6 = var2;
        if ((var6 as number) < 3) {
            if (var3.method_1670(Math.floor(field_6392[0] / MapConstants.field_1586), Math.floor(field_6392[2] / MapConstants.field_1586))) {
                (var6 as number)++;
            }
        }
        const var7 = (
            var4.method_1672 as ((arg0: typeof var6, arg1: number, arg2: number, arg3: boolean) => number) & typeof var4.method_1672
        )(var6, field_6392[0], field_6392[2], true);
        if (var7 > field_6392[1]) {
            if (arg3 === 1) {
                return var5;
            } else {
                if (var5 > 0) {
                    var5 -= field_6391 * arg3;
                }
                return var5 + method_5011(arg0, field_6393, field_6392, arg3 - 1) * field_6391 * arg3;
            }
        }
        vec3.set(field_6392, field_6393);
    }
    return -1;
};

// 783 obf: bootstrap.bav.aA
method_5012 = (
    arg0:
        | {
              // 783 obf: bootstrap._fqd
              method_1337: () => { method_1438: () => { method_1253: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 783 obf: bootstrap._uxp
              method_2381: (arg0: boolean) => string;

              // 783 obf: bootstrap._uah
              method_2481: () => number;

              // 783 obf: bootstrap._uai
              method_2482: () => number;

              // 783 obf: bootstrap._iep
              method_2373: () => number | boolean;

              // 783 obf: bootstrap._uam
              method_2484: () => unknown;

              // 783 obf: bootstrap._uak
              method_2483: () => number;

              // 783 obf: bootstrap._kpx
              method_2480: () => number;

              // 783 obf: bootstrap._uae
              method_2387: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    if (field_6345 >= field_6331) {
        return;
    }
    const var1 = arg0!.method_1337().method_1438();
    if (var1 !== undefined && !var1.method_1253(field_6387, field_6388)) {
        return;
    }
    const var2 = (
        field_6329.method_1744() as (
            | { method_1748: () => { method_1628: () => unknown } }
            | { method_1748: () => { method_1862: () => unknown } }
            | { method_1748: () => { method_2481: () => unknown; method_2483: () => unknown; method_2480: () => unknown } }
            | { method_2801: () => boolean }
            | { method_1748: () => { method_2481: () => unknown } }
        ) & { method_1748: () => unknown }
    ).method_1748();
    const var3 = (var2 as { method_2481: () => number }).method_2481();
    let var4 = arg0!.method_2381(true);
    const var5 = arg0!.method_2481();
    const var6 = arg0!.method_2482();
    if (arg0 === var2) {
        if (field_6329.field_1694.method_2601()) {
            if ((field_6329.field_1694.method_2602() & TargetMask.field_2022) !== 0) {
                (
                    method_5016 as ((
                        arg0: string | null,
                        arg1: string,
                        arg2: number,
                        arg3: { id: number; type: 8 },
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: boolean,
                        arg9: boolean,
                        arg10: number | boolean,
                        arg11: boolean,
                        arg12: null
                    ) => void) &
                        typeof method_5016
                )(
                    field_6329.field_1694.method_3572() as string | null,
                    field_6329.field_1694.method_3574() + ' -> <col=ffffff>' + field_6338,
                    field_6329.field_1694.method_3576(),
                    MiniMenuAction.field_2763,
                    -1,
                    0,
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_2373(),
                    false,
                    null
                );
            }
        }
        return;
    }
    if (arg0!.method_2484() === 0) {
        let var7 = true;
        if ((var2 as { method_2483: () => number }).method_2483() !== -1 && arg0!.method_2483() !== -1) {
            if (Math.abs((var2 as { method_2483: () => number }).method_2483() - arg0!.method_2483()) > Math.min((var2 as { method_2483: () => number }).method_2483(), arg0!.method_2483())) {
                var7 = false;
            }
        }
        if (var5 >= var6) {
            var4 += (var7 ? method_5033(var5, var3) : '') + ' (' + field_6337 + var5 + ')';
        } else {
            var4 += (var7 ? method_5033(var5, var3) : '') + ' (' + field_6337 + var5 + '+' + (var6 - var5) + ')';
        }
    } else if (arg0!.method_2484() !== -1) {
        var4 += ' (' + field_6340 + arg0!.method_2484() + ')';
    }

    if (arg1 !== arg2) {
        return;
    }
    if (field_6329.field_1694.method_2601()) {
        const var8 = field_6329.field_1694.method_3571();
        const var9 = var8 !== -1 ? field_6329.field_2052.method_2019(Js5ConfigGroup_.field_1127.field_634, var8) : null;
        if ((field_6329.field_1694.method_2602() & TargetMask.field_1812) !== 0 && (var9 === null || (globalThis as typeof globalThis & { field_3928: { getParam: (arg0: number, arg1: unknown) => unknown } }).field_3928.getParam(var8, (var9 as typeof var9 & { method_2265: () => unknown }).method_2265()) !== (var9 as typeof var9 & { method_2265: () => unknown }).method_2265())) {
            (
                method_5016 as ((
                    arg0: string | null,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 7 },
                    arg4: number,
                    arg5: number | boolean,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number | boolean,
                    arg11: boolean,
                    arg12: null
                ) => void) &
                    typeof method_5016
            )(
                field_6329.field_1694.method_3572() as string | null,
                field_6329.field_1694.method_3574() + ' -> <col=ffffff>' + var4,
                field_6329.field_1694.method_3576(),
                MiniMenuAction.field_2762,
                -1,
                arg0!.method_2373(),
                0,
                0,
                true,
                false,
                arg0!.method_2373(),
                false,
                null
            );
        }
    }
    const var10 = (
        field_6329.method_1744() as (
            | { method_1748: () => { method_1628: () => unknown } }
            | { method_1748: () => { method_1862: () => unknown } }
            | { method_1748: () => { method_2481: () => unknown; method_2483: () => unknown; method_2480: () => unknown } }
            | { method_2801: () => boolean }
            | { method_1748: () => { method_2481: () => unknown } }
        ) & { method_2801: () => unknown }
    ).method_2801();
    if (arg1 === arg2) {
        for (let var11 = field_6379 - 1; var11 >= 0; var11--) {
            if (field_6381[var11] !== undefined && field_6381[var11] !== null) {
                let var12 = 0;
                if (field_6381[var11] === field_6339) {
                    if (var10 && var5 > var3) {
                        var12 = 10;
                    }
                    if ((var2 as { method_2480: () => number }).method_2480() !== 0 && arg0!.method_2480() !== 0) {
                        if ((var2 as { method_2480: () => unknown }).method_2480() === arg0!.method_2480()) {
                            var12 = 10;
                        } else {
                            var12 = 0;
                        }
                    } else if (arg0!.method_2387()) {
                        var12 = 10;
                    }
                } else if (field_6383[var11]) {
                    var12 = 10;
                }

                (
                    method_5016 as ((
                        arg0: string,
                        arg1: string,
                        arg2: number,
                        arg3: { id: number; type: 7 },
                        arg4: number,
                        arg5: number | boolean,
                        arg6: number,
                        arg7: number,
                        arg8: boolean,
                        arg9: boolean,
                        arg10: number | boolean,
                        arg11: boolean,
                        arg12: null
                    ) => void) &
                        typeof method_5016
                )(
                    field_6381[var11],
                    '<col=ffffff>' + var4,
                    field_6382[var11],
                    field_6380[var11 + var12],
                    -1,
                    arg0!.method_2373(),
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_2373(),
                    false,
                    null
                );
            }
        }
    } else {
        (
            method_5016 as ((
                arg0: string,
                arg1: string,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: boolean,
                arg8: boolean,
                arg9: number | boolean,
                arg10: boolean,
                arg11: null
            ) => void) &
                typeof method_5016
        )('<col=cccccc>' + var4, '', -2, -1, arg0!.method_2373() as number, 0, 0, true, false, arg0!.method_2373(), false, null);
    }
    if (arg1 === arg2) {
        for (let var13 = 0; var13 < field_6345; var13++) {
            if ((field_6346[var13].method_3759() as number | typeof MiniMenuAction.field_1740) === MiniMenuAction.field_1740) {
                field_6346[var13].method_3763('<col=ffffff>' + var4);
                break;
            }
        }
    }
};

// 783 obf: bootstrap.bav.E
const method_5033 = (arg0: number, arg1: number): string => {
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

// 783 obf: bootstrap.bav.s
method_5013 = (
    arg0:
        | {
              // 783 obf: bootstrap._nnh
              method_2283: () =>
                  | { method_1864: () => unknown; method_1845: () => string[]; method_1846: (arg0: number) => number }
                  | { method_1847: () => number };

              // 783 obf: bootstrap._ifb
              getDisplayName: () => string;

              // 783 obf: bootstrap._nno
              method_1848: () => unknown;

              // 783 obf: bootstrap._fqd
              method_1337: () => { method_1438: () => { method_1253: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 783 obf: bootstrap._iep
              method_2373: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => {
    let var1: typeof MiniMenuAction.field_2757 | undefined;

    if (field_6345 >= field_6331) {
        return;
    }
    const var2 = arg0!.method_2283();
    if (var2 === null || var2 === undefined) {
        return;
    }
    let var3 = arg0!.getDisplayName();
    if (!(var2 as typeof var2 & { method_1864: () => unknown }).method_1864()) {
        return;
    }
    const var4 = arg0!.method_1848();
    if (var4 !== 0) {
        const var5 = (
            (
                field_6329.method_1744() as (
                    | { method_1748: () => { method_1628: () => unknown } }
                    | { method_1748: () => { method_1862: () => unknown } }
                    | { method_1748: () => { method_2481: () => unknown; method_2483: () => unknown; method_2480: () => unknown } }
                    | { method_2801: () => boolean }
                    | { method_1748: () => { method_2481: () => unknown } }
                ) & { method_1748: () => { method_2481: () => unknown } }
            ).method_1748() as ({ method_1628: () => unknown } | { method_1862: () => unknown } | { method_2481: () => unknown }) & {
                method_2481: () => unknown;
            }
        ).method_2481();
        var3 +=
            (method_5033 as ((arg0: number, arg1: typeof var5) => string) & typeof method_5033)(var4 as number, var5) +
            ' (' +
            field_6337 +
            var4 +
            ')';
    }
    const var6 = (method_5028 as ((arg0: typeof var2) => unknown[] | null) & typeof method_5028)(var2);
    if (arg1 !== arg2) {
        return;
    }
    const var7 = arg0!.method_1337().method_1438();
    if (var7 !== undefined && !var7.method_1253(field_6387, field_6388)) {
        return;
    }
    if (field_6329.field_1694.method_2601()) {
        const var8 = field_6329.field_1694.method_3571();
        const var9 = var8 !== -1 ? field_6329.field_2052.method_2019(Js5ConfigGroup_.field_1127.field_634, var8) : null;
        if ((field_6329.field_1694.method_2602() & TargetMask.field_1804) !== 0 && (var9 === null || (globalThis as typeof globalThis & { field_3928: { getParam: (arg0: number, arg1: unknown) => unknown } }).field_3928.getParam(var8, (var9 as typeof var9 & { method_2265: () => unknown }).method_2265()) !== (var9 as typeof var9 & { method_2265: () => unknown }).method_2265())) {
            (
                method_5016 as ((
                    arg0: string | null,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 4 },
                    arg4: number,
                    arg5: unknown,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: unknown,
                    arg11: boolean,
                    arg12: typeof var6,
                    arg13: boolean
                ) => void) &
                    typeof method_5016
            )(
                field_6329.field_1694.method_3572() as string | null,
                field_6329.field_1694.method_3574() + ' -> <col=ffff00>' + var3,
                field_6329.field_1694.method_3576(),
                MiniMenuAction.field_2756,
                -1,
                arg0!.method_2373(),
                0,
                0,
                true,
                false,
                arg0!.method_2373(),
                false,
                var6,
                arg3
            );
        }
    } else {
        const var10 = (var2 as typeof var2 & { method_1845: () => unknown }).method_1845();
        if (var10 === null) {
            return;
        }
        for (let var11 = (var10 as typeof var10 & { length: number }).length - 1; var11 >= 0; var11--) {
            if ((var10 as typeof var10 & unknown[])[var11] === undefined || (var10 as typeof var10 & unknown[])[var11] === null) {
                continue;
            }

            if (var11 === 0) {
                var1 = MiniMenuAction.field_2757;
            } else if (var11 === 1) {
                var1 = MiniMenuAction.field_2758;
            } else if (var11 === 2) {
                var1 = MiniMenuAction.field_2759;
            } else if (var11 === 3) {
                var1 = MiniMenuAction.field_2760;
            } else if (var11 === 4) {
                var1 = MiniMenuAction.field_2761;
            } else if (var11 === 5) {
                var1 = MiniMenuAction.field_2786;
            }

            if ((arg0!.method_2283() as (| { method_1864: () => unknown; method_1845: () => string[]; method_1846: (arg0: number) => number } | { method_1847: () => number }) & { method_1847: () => number }).method_1847() === 1 && ((var10 as typeof var10 & string[])[var11] === LocalisedText.field_2006[field_6329.clientParameters.field_2271.value.id] || (var10 as typeof var10 & string[])[var11] === LocalisedText.field_2005[field_6329.clientParameters.field_2271.value.id]) && (arg0!.method_1848() as number) > (((field_6329.method_1744() as (| { method_1748: () => { method_1628: () => unknown } } | { method_1748: () => { method_1862: () => unknown } } | { method_1748: () => { method_2481: () => unknown; method_2483: () => unknown; method_2480: () => unknown; }; } | { method_2801: () => boolean } | { method_1748: () => { method_2481: () => unknown } }) & { method_1748: () => { method_2481: () => unknown } }).method_1748() as ({ method_1628: () => unknown } | { method_1862: () => unknown } | { method_2481: () => unknown }) & { method_2481: () => number }).method_2481() as number)) {
                var1 = (var1 as { id: number; type: 4 } & { field_2810: { id: number; type: 4 } }).field_2810;
            }
            let var12 = (var2 as typeof var2 & { method_1846: (arg0: number) => number }).method_1846(var11);
            if (var12 === -1) {
                var12 = field_6329.field_1694.method_3584();
            }
            (
                method_5016 as ((
                    arg0: string | null,
                    arg1: string,
                    arg2: typeof var12,
                    arg3: typeof var1,
                    arg4: number,
                    arg5: unknown,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: unknown,
                    arg11: boolean,
                    arg12: typeof var6,
                    arg13: boolean
                ) => void) &
                    typeof method_5016
            )(
                (var10 as typeof var10 & (string | null)[])[var11],
                '<col=ffff00>' + var3,
                var12,
                var1,
                -1,
                arg0!.method_2373(),
                0,
                0,
                true,
                false,
                arg0!.method_2373(),
                false,
                var6,
                arg3
            );
        }
    }
};

// 783 obf: bootstrap.bav.K
method_5014 = (
    arg0:
        | {
              // 783 obf: bootstrap._dtj
              method_1955: () => { getName: () => string; method_1845: () => string[]; method_1846: (arg0: number) => number };

              // 783 obf: bootstrap._dtl
              method_1956: () => { method_1154: () => number };

              // 783 obf: bootstrap._fqd
              method_1337: () => { method_1438: () => { method_1253: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 783 obf: bootstrap._dtn
              method_1957: () => { x: number; field_1784: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: typeof MiniMenuAction.field_2752 | undefined;

    const var2 = arg0!.method_1955();
    const var3 = arg0!.method_1956();
    if (arg1 !== arg2) {
        return;
    }
    const var4 = arg0!.method_1337().method_1438();
    if (var4 !== undefined && !var4.method_1253(field_6387, field_6388)) {
        return;
    }
    const var5 = arg0!.method_1957();
    const var6 = (method_5028 as ((arg0: typeof var2) => unknown[] | null) & typeof method_5028)(var2);
    if (field_6329.field_1694.method_2601()) {
        const var7 = field_6329.field_1694.method_3571();
        const var8 = var7 !== -1 ? field_6329.field_2052.method_2019(Js5ConfigGroup_.field_1127.field_634, var7) : null;
        if ((field_6329.field_1694.method_2602() & TargetMask.field_2293) !== 0 && (var8 === null || (globalThis as typeof globalThis & { field_3928: { getParam: (arg0: number, arg1: unknown) => unknown } }).field_3928.getParam(var7, (var8 as typeof var8 & { method_2265: () => unknown }).method_2265()) !== (var8 as typeof var8 & { method_2265: () => unknown }).method_2265())) {
            (
                method_5016 as ((
                    arg0: string | null,
                    arg1: string,
                    arg2: number,
                    arg3: { id: number; type: 3 },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var6
                ) => void) &
                    typeof method_5016
            )(
                field_6329.field_1694.method_3572() as string | null,
                field_6329.field_1694.method_3574() + ' -> <col=00ffff>' + var2.getName(),
                field_6329.field_1694.method_3576(),
                MiniMenuAction.field_2751,
                -1,
                var3.method_1154(),
                var5.x,
                var5.field_1784,
                true,
                false,
                (var5.x << 16) | var5.field_1784,
                false,
                var6
            );
        }
    } else {
        const var9 = var2.method_1845();
        if (var9 === null) {
            return;
        }
        for (let var10 = var9.length - 1; var10 >= 0; var10--) {
            if (var9[var10] === undefined || var9[var10] === null) {
                continue;
            }

            if (var10 === 0) {
                var1 = MiniMenuAction.field_2752;
            } else if (var10 === 1) {
                var1 = MiniMenuAction.field_2753;
            } else if (var10 === 2) {
                var1 = MiniMenuAction.field_2754;
            } else if (var10 === 3) {
                var1 = MiniMenuAction.field_2755;
            } else if (var10 === 4) {
                var1 = MiniMenuAction.field_2784;
            } else if (var10 === 5) {
                var1 = MiniMenuAction.field_2785;
            }

            let var11 = var2.method_1846(var10);
            if (var11 === -1) {
                var11 = field_6329.field_1694.method_3584();
            }
            (
                method_5016 as ((
                    arg0: string,
                    arg1: string,
                    arg2: number,
                    arg3: typeof var1,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var6
                ) => void) &
                    typeof method_5016
            )(
                var9[var10],
                '<col=00ffff>' + var2.getName(),
                var11,
                var1,
                -1,
                var3.method_1154(),
                var5.x,
                var5.field_1784,
                true,
                false,
                (var5.x << 16) | var5.field_1784,
                false,
                var6
            );
        }
    }
};

// 783 obf: bootstrap.bav.Q
method_5015 = (
    arg0:
        | {
              // 783 obf: bootstrap._fqd
              method_1337: () => { method_1438: () => { method_1253: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 783 obf: bootstrap._bkz
              method_429: () => number;

              // 783 obf: bootstrap._hqb
              method_2580: (arg0: number) => { field_3925: number };

              // 783 obf: bootstrap._hqa
              method_3768: () => { field_1452: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: {
        // 783 obf: bootstrap.toString
        toString: (arg0: number) => string;
    };
    let var2: typeof MiniMenuAction.field_2765 | undefined;

    if (arg1 !== arg2) {
        return;
    }
    const var3 = arg0!.method_1337().method_1438();
    if (var3 !== undefined && !var3.method_1253(field_6387, field_6388)) {
        return;
    }
    for (let var4 = arg0!.method_429() - 1; var4 >= 0; var4--) {
        const var5 = arg0!.method_2580(var4);
        const var6 = field_6329.field_2052.method_2019(Js5ConfigGroup_.field_1126.field_634, var5.field_3925);
        if (var6 === null) {
            return;
        }
        const var7 = field_6329.field_1693.method_2560();

        if ((var6 as typeof var6 & { method_2571: () => unknown }).method_2571()) {
            var1 = (
                var6 as typeof var6 & {
                    method_2572: () => {
                        // 783 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_2572();
        } else if ((var6 as typeof var6 & { isMembers: () => unknown }).isMembers()) {
            var1 = var7.method_2561()!;
        } else {
            var1 = var7.method_2562()!;
        }

        const var8 = method_5028(
            var6 as {
                // 783 obf: bootstrap._kpr
                method_1849: () => unknown[];
            }
        );
        const var9 = field_6329.field_1694;
        if (arg1 == arg2) {
            const var10 = Math.floor(arg0!.method_3768().field_1452[0] / MapConstants.field_1586);
            const var11 = Math.floor(arg0!.method_3768().field_1452[2] / MapConstants.field_1586);
            if (var9.method_2601()) {
                let var12: {
                    // 783 obf: bootstrap._xr
                    method_2265: () => unknown;

                    // 783 obf: bootstrap.getDefaultInt
                    getDefaultInt: () => unknown;
                } | null = null;
                if (var9.method_3571() !== -1) {
                    var12 = field_6329.field_2052.method_2019(Js5ConfigGroup_.field_1127.field_634, var9.getTargetParam()) as {
                        // 783 obf: bootstrap._xr
                        method_2265: () => unknown;

                        // 783 obf: bootstrap.getDefaultInt
                        getDefaultInt: () => unknown;
                    } | null;
                }
                if ((var9.method_2602() & TargetMask.field_2294) !== 0 && (var12 === null || (var6 as typeof var6 & { getParam: (arg0: unknown, arg1: unknown) => unknown }).getParam(var9.getTargetParam(), var12.method_2265()) !== var12.getDefaultInt())) {
                    (
                        method_5016 as ((
                            arg0: string | null,
                            arg1: string,
                            arg2: number,
                            arg3: { id: number; type: 2 },
                            arg4: number,
                            arg5: number,
                            arg6: number,
                            arg7: number,
                            arg8: boolean,
                            arg9: boolean,
                            arg10: number,
                            arg11: boolean,
                            arg12: typeof var8
                        ) => void) &
                            typeof method_5016
                    )(
                        var9.method_3572() as string | null,
                        var9.method_3574() +
                            ' -> <col=' +
                            var1.toString(16) +
                            '> ' +
                            (var6 as typeof var6 & { getName: () => string }).getName(),
                        var9.method_3576(),
                        MiniMenuAction.field_2764,
                        -1,
                        var5.field_3925,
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
            const var13 = (var6 as typeof var6 & { method_2574: () => unknown }).method_2574();
            for (let var14 = (var13 as { length: number }).length - 1; var14 >= 0; var14--) {
                if ((var13 as unknown[])[var14] !== null) {
                    let var15 = var9.method_3584();
                    if (var14 == 0) {
                        var2 = MiniMenuAction.field_2765;
                    } else if (var14 == 1) {
                        var2 = MiniMenuAction.field_2766;
                    } else if (var14 == 2) {
                        var2 = MiniMenuAction.field_2767;
                    } else if (var14 == 3) {
                        var2 = MiniMenuAction.field_2768;
                    } else if (var14 == 4) {
                        var2 = MiniMenuAction.field_2769;
                    } else if (var14 == 5) {
                        var2 = MiniMenuAction.field_2787;
                    }

                    const var16 = (var6 as typeof var6 & { method_1846: (arg0: number) => number }).method_1846(var14);
                    if (var16 !== -1) {
                        var15 = var16;
                    }
                    (
                        method_5016 as ((
                            arg0: string | null,
                            arg1: string,
                            arg2: number,
                            arg3: typeof var2,
                            arg4: number,
                            arg5: number,
                            arg6: number,
                            arg7: number,
                            arg8: boolean,
                            arg9: boolean,
                            arg10: number,
                            arg11: boolean,
                            arg12: typeof var8
                        ) => void) &
                            typeof method_5016
                    )(
                        (var13 as (string | null)[])[var14],
                        '<col=' + var1.toString(16) + '>' + (var6 as typeof var6 & { getName: () => string }).getName(),
                        var15,
                        var2,
                        -1,
                        var5.field_3925,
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

// 783 obf: bootstrap.bav.o
method_5016 = (
    arg0: string | null,
    arg1: string,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number | boolean,
    arg8: boolean,
    arg9: boolean,
    arg10: number | boolean,
    arg11: boolean | null,
    arg12?: unknown[] | null,
    arg13?: boolean
) => {
    if (field_6341 || field_6345 >= field_6330) {
        return;
    }
    if (arg2 === -1) {
        arg2 = field_6329.field_1694.method_3583();
    }
    if (arg12 !== null && arg12 !== undefined) {
        for (let var1 = 0; var1 < arg12.length; var1++) {
            method_5026(arg12[var1]);
        }
    }
    const var2 = (
        MiniMenuEntry as ((arg0: {
            field_3914: string | null;
            field_3913: string;
            field_3915: number;
            field_3916: number;
            field_3929: number;
            field_3917: number;
            field_3918: number;
            field_3919: number;
            field_3920: number | boolean;
            field_3921: boolean;
            otherLevel: boolean;
            field_3922: number | boolean;
            field_3923: boolean | null;
            field_3924: unknown[] | null | undefined;
        }) => MiniMenuEntry) &
            typeof MiniMenuEntry
    )({
        field_3914: arg0,
        field_3913: arg1,
        field_3915: arg3,
        field_3916: arg2,
        field_3929: arg3,
        field_3917: arg4,
        field_3918: arg5,
        field_3919: arg6,
        field_3920: arg7,
        field_3921: arg8,
        otherLevel: arg9,
        field_3922: arg10,
        field_3923: arg11,
        field_3924: arg12
    });
    (method_5017 as ((arg0: typeof var2, arg1: typeof arg13) => void) & typeof method_5017)(var2, arg13);
};

// 783 obf: bootstrap.bav.aW
method_5017 = (arg0, arg1?: boolean): void => {
    if (arg1) {
        field_6348[field_6347++] = arg0;
    } else {
        field_6346[field_6345++] = arg0;
    }
    let var1: MiniMenuGroup | undefined = undefined;
    if (!arg0.method_3762() && arg0.method_2751() !== '') {
        const var2 = arg0.method_3761();
        const var3 = field_6354[var2];
        if (var3 !== undefined) {
            var1 = var3[arg0.method_2751() as number];
            if (var1 === undefined) {
                var3[arg0.method_2751() as number] = new MiniMenuGroup(arg0.method_2751());
                var1 = field_6354[var2][arg0.method_2751() as number];
            }
        } else {
            var1 = new MiniMenuGroup(arg0.method_2751());
            (field_6354[var2] as (MiniMenuGroup | undefined)[] | Record<number, MiniMenuGroup | undefined>) = {};
            field_6354[var2][arg0.method_2751() as number] = var1;
        }
    } else {
        var1 = new MiniMenuGroup(arg0.method_2751());
    }
    if ((var1!.method_384 as ((arg0_2: typeof arg0) => boolean) & typeof MiniMenuGroup.prototype.method_384)(arg0)) {
        method_5034(var1);
    }
};

// 783 obf: bootstrap.bav.aQ
const method_5034 = (arg0: MiniMenuGroup | undefined): void => {
    let var1 = false;
    if ((arg0 as typeof arg0 & { field_574: unknown }).field_574 !== undefined) {
        (field_6355.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6355.unlink)(arg0);
    }
    for (let var2 = field_6355.method_386(); var2 !== null; var2 = field_6355.method_387()) {
        if (MiniMenuPriority.method_3724((arg0!.method_1353() as number & { id: number }).id, (var2 as typeof var2 & { method_1353: () => { id: number } }).method_1353().id)) {
            (field_6355.method_427 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof field_6355.method_427)(arg0, var2);
            var1 = true;
            break;
        }
    }
    if (!var1) {
        (field_6355.method_426 as ((arg0_2: typeof arg0) => void) & typeof field_6355.method_426)(arg0);
    }
    field_6353 = field_6355.method_429();
};

// 783 obf: bootstrap.bav._cgs
MiniMenu.method_3774 = (arg0: number): boolean => {
    for (let var1 = 0; var1 < field_6345; var1++) {
        const var2 = field_6346[var1];
        if ((var2.method_3759() as number & { type: number }).type === MiniMenuActionType.field_1804 && var2.method_199() === arg0) {
            return true;
        }
    }
    return false;
};

// 783 obf: bootstrap.bav._io
Object.defineProperty(MiniMenu, 'mainDraw', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        (field_6374.mainDraw as ((arg0: unknown) => ReturnType<typeof field_6374.mainDraw>) & typeof field_6374.mainDraw)(
            field_6329.field_159.field_215
        );
        if (!field_6341) {
            return;
        }
        if (field_6347 > 0) {
            field_6377!.method_3699(field_6357, field_6358, field_6359, field_6360, field_6348, field_6347, false);
        } else {
            field_6377!.method_3699(
                field_6357,
                field_6358,
                field_6359,
                field_6360,
                field_6346,
                field_6345,
                field_6342,
                field_6361,
                field_6362,
                field_6363,
                field_6364,
                field_6343,
                field_6355,
                field_6353
            );
        }
    }
});
// 783 obf: bootstrap.bav.T
const method_5035 = MiniMenu.mainDraw;

// 783 obf: bootstrap.bav._cgt
MiniMenu.method_3702 = () => {
    if (!field_6341) {
        return;
    }
    method_5002();
    let var1 = field_6357 + field_6359 / 2;
    if (field_6357 + field_6359 > field_6329.field_159.getCanvasWidth()) {
        var1 = field_6329.field_159.getCanvasWidth() - field_6359;
    }
    if (var1 < 0) {
        var1 = 0;
    }
    method_5001({ x: var1, y: field_6358 });
};
// 783 obf: bootstrap.bav.i
const method_5036 = MiniMenu.method_3702;

// 783 obf: bootstrap.bav._cgv
MiniMenu.method_3606 = (arg0: unknown, arg1: number): boolean => {
    const var1 = field_6329.field_1694.method_2435();
    if (!field_6341 || var1 === undefined) {
        return false;
    }
    const var2 = var1.method_2523(arg0, arg1);
    if (var2 === null) {
        return false;
    }
    if (arg1 !== -1 || (var2.method_199 as () => number)() !== ComponentType.field_72) {
        for (let var3 = 0; var3 < field_6345; var3++) {
            const var4:
                | {
                      // 783 obf: bootstrap._plu
                      method_2604: () => number;

                      // 783 obf: bootstrap._plv
                      method_2609: () => unknown;

                      // 783 obf: bootstrap._plr
                      method_3759: () => { type: number };
                  }
                | {
                      method_3566: () => number;
                      method_3759: () => number;
                      method_3763: (arg0: string) => void;
                      method_199: () => unknown;
                      method_2604: () => number;
                      method_2609: () => unknown;
                  } = field_6346[var3];
            if (var4.method_2604() === arg1 && var4.method_2609() === (var2.getParentLayerID as () => unknown)() && (var4.method_3759() as number & { type: number }).type === MiniMenuActionType.field_2746) {
                return true;
            }
        }
    } else {
        for (let var5 = 0; var5 < field_6345; var5++) {
            const var6:
                | {
                      // 783 obf: bootstrap._plu
                      method_2604: () => number;

                      // 783 obf: bootstrap._plv
                      method_2609: () => unknown;

                      // 783 obf: bootstrap._plr
                      method_3759: () => { type: number };
                  }
                | {
                      method_3566: () => number;
                      method_3759: () => number;
                      method_3763: (arg0: string) => void;
                      method_199: () => unknown;
                      method_2604: () => number;
                      method_2609: () => unknown;
                  } = field_6346[var5];
            if ((var6.method_3759() as number & { type: number }).type === MiniMenuActionType.field_2746) {
                let var7 = var1.getStaticComponent(var6.method_2609());
                while (var7 !== null && var7 !== undefined) {
                    if ((var7 as typeof var7 & { getParentLayerID: () => unknown }).getParentLayerID() === (var2.getParentLayerID as () => unknown)()) {
                        return true;
                    }
                    const var8 = var1.method_2439((var7 as typeof var7 & { getInterfaceID: () => unknown }).getInterfaceID(), false);
                    var7 = field_6329.field_1694.method_2527(
                        var7 as { getParentLayerID: () => unknown; getInterfaceID: () => unknown },
                        var8
                    );
                }
            }
        }
    }
    return false;
};
