import type { class_14 } from '../../unidentified/class_14';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import type { class_73 } from '../../unidentified/class_73';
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

// 789 obf: bootstrap.buf.au
let method_5235: (
    arg0:
        | {
              // 789 obf: bootstrap._ptt
              method_3576: () => { execute: (arg0: unknown) => void; type: number };

              // 789 obf: bootstrap._ptw
              method_2800: () => number;
          }
        | undefined,
    arg1: {
        // 789 obf: bootstrap.x
        x: number;
        // 789 obf: bootstrap.y
        y: number;
    }
) => void;
// 789 obf: bootstrap.buf.G
let method_5236: (arg0: {
    // 789 obf: bootstrap.x
    x: number;
    // 789 obf: bootstrap.y
    y: number;
}) => void;
// 789 obf: bootstrap.buf.P
let method_5237: () => void;
// 789 obf: bootstrap.buf.X
let method_5238: () => void;
// 789 obf: bootstrap.buf.an
let field_6777: LRUCache;
// 789 obf: bootstrap.buf.Y
let method_5239: (
    arg0: {
        // 789 obf: bootstrap._pul
        method_3665: () => unknown[];

        // 789 obf: bootstrap._pue
        method_3660: () => unknown;

        // 789 obf: bootstrap._ptr
        method_3564: () => string;

        // 789 obf: bootstrap._ptq
        method_3195: () => unknown;

        // 789 obf: bootstrap._pui
        method_3565: () => unknown;
    },
    arg1: unknown
) => number;
// 789 obf: bootstrap.buf.I
let method_5240: () => boolean;
// 789 obf: bootstrap.buf.at
let method_5241: () => void;
// 789 obf: bootstrap.buf.ak
let method_5242: () => void;
// 789 obf: bootstrap.buf.j
let method_5243: (
    arg0: { method_2614: () => { method_2502: () => unknown }; method_2594: (arg0: number) => string },
    arg1: number
) => string | null;
// 789 obf: bootstrap.buf.o
let method_5244: (
    arg0: {
        // 789 obf: bootstrap._fsp
        method_1266: () => { method_1953: () => number };
    },
    arg1: {
        // 789 obf: bootstrap._fsp
        method_1266: () => { method_1953: () => number };
    }
) => number;
// 789 obf: bootstrap.buf.u
let method_5245: (arg0: number, arg1: number, arg2: number) => void;
// 789 obf: bootstrap.buf.am
let method_5246: (
    arg0: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => unknown };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number
) => number;
// 789 obf: bootstrap.buf.aI
let method_5247: (
    arg0:
        | {
              // 789 obf: bootstrap._fsp
              method_1266: () => { method_1795: () => { method_533: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 789 obf: bootstrap._vkc
              method_1720: (arg0: boolean) => string;

              // 789 obf: bootstrap._ulj
              method_1811: () => number;

              // 789 obf: bootstrap._ull
              method_1812: () => number;

              // 789 obf: bootstrap._igq
              method_1712: () => number | boolean;

              // 789 obf: bootstrap._ulp
              method_1814: () => unknown;

              // 789 obf: bootstrap._uln
              method_1813: () => number;

              // 789 obf: bootstrap._ktu
              method_1810: () => number;

              // 789 obf: bootstrap._ulf
              method_1728: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 789 obf: bootstrap.buf.r
let method_5248: (
    arg0:
        | {
              // 789 obf: bootstrap._nuo
              method_3610: () =>
                  | { method_1942: () => unknown; method_2697: () => string[]; method_2699: (arg0: number) => number }
                  | { method_3642: () => number };

              // 789 obf: bootstrap._ihc
              getDisplayName: () => string;

              // 789 obf: bootstrap._nut
              method_3611: () => unknown;

              // 789 obf: bootstrap._fsp
              method_1266: () => { method_1795: () => { method_533: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 789 obf: bootstrap._igq
              method_1712: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => void;
// 789 obf: bootstrap.buf.O
let method_5249: (
    arg0:
        | {
              // 789 obf: bootstrap._duu
              method_2878: () => { getName: () => string; method_2697: () => string[]; method_2699: (arg0: number) => number };

              // 789 obf: bootstrap._duw
              method_2063: () => { method_741: () => number };

              // 789 obf: bootstrap._fsp
              method_1266: () => { method_1795: () => { method_533: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 789 obf: bootstrap._dux
              method_2879: () => { x: number; field_118: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 789 obf: bootstrap.buf.W
let method_5250: (
    arg0:
        | {
              // 789 obf: bootstrap._fsp
              method_1266: () => { method_1795: () => { method_533: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 789 obf: bootstrap._blb
              method_527: () => number;

              // 789 obf: bootstrap._hsp
              method_2398: (arg0: number) => { field_3712: number };

              // 789 obf: bootstrap._hso
              method_3369: () => { field_117: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 789 obf: bootstrap.buf.n
let method_5251: (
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
// 789 obf: bootstrap.buf.aV
let method_5252: (
    arg0: {
        method_3662: () => unknown;
        method_3195: () => unknown;
        method_3661: () => number;
        method_3500: () => number;
        method_3576: () => number;
        method_3663: (arg0: string) => void;
        method_1072: () => unknown;
        method_2799: () => number;
        method_2804: () => unknown;
    },
    arg1?: boolean
) => void;

// 789 obf: bootstrap.buf.ay
let field_6779: {
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2498: { value: { id: number } } };
    // 789 obf: bootstrap._coj
    interfaceManager: {
        method_3504: () => unknown;
        method_3505: () => unknown;
        method_2656: () => unknown;
        method_3188: () => void;
        method_3513: () => unknown;
        method_3515: () => unknown;
        method_3512: () => number;
        method_2589: (
            arg0:
                | {
                      method_2123: () => unknown;
                      getParam: (arg0: number, arg1: unknown) => unknown;
                      method_2592: () => unknown;
                      getStaticID: () => number;
                      method_1713: () => unknown;
                      method_2601: () => number;
                      method_2597: () => unknown;
                      method_2614: () => { method_2502: unknown };
                      method_2594: (arg0: number) => string;
                  }
                | { method_2614: () => { method_2502: unknown }; method_2594: (arg0: number) => string }
        ) => { method_2558: () => boolean } | { method_2552: () => unknown } | { method_2553: (arg0: number) => unknown };
        method_2657: () => number;
        method_3517: () => number;
        method_3530: (
            arg0: {
                method_2123: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_2592: () => unknown;
                getStaticID: () => number;
                method_1713: () => unknown;
                method_2601: () => number;
                method_2597: () => unknown;
                method_2614: () => { method_2502: unknown };
                method_2594: (arg0: number) => string;
            },
            arg1: number
        ) => number;
        method_3531: (arg0: {
            method_2123: () => unknown;
            getParam: (arg0: number, arg1: unknown) => unknown;
            method_2592: () => unknown;
            getStaticID: () => number;
            method_1713: () => unknown;
            method_2601: () => number;
            method_2597: () => unknown;
            method_2614: () => { method_2502: unknown };
            method_2594: (arg0: number) => string;
        }) => string;
        method_3519: () => number;
        method_3518: () => number;
        method_1781: () => {
            method_2902: (arg0: unknown, arg1: number) => { method_1072: unknown; getParentLayerID: unknown };
            getStaticComponent: (arg0: unknown) => unknown;
            method_1789: (arg0: unknown, arg1: boolean) => unknown;
        };
        method_3529: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
        method_2796: () => unknown;
        method_2797: () => unknown;
        getTargetParam: () => unknown;
    };
    // 789 obf: bootstrap._bxb
    field_1482: {
        method_2372: () => class_14;
        getGraphicsDefaults: () => { method_2784: () => unknown };
    };
    // 789 obf: bootstrap._bj
    field_259: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_928: unknown };

    // 789 obf: bootstrap._cki
    method_2233: () => { method_1052: () => boolean };
    // 789 obf: bootstrap._cjz
    getMainState: number;
    // 789 obf: bootstrap._bk
    js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
    // 789 obf: bootstrap._ih
    field_1523: typeof ConfigProvider;

    // 789 obf: bootstrap._ckb
    method_1784: () =>
        | { method_1629: () => { method_1393: () => unknown } }
        | { method_1629: () => { method_1724: () => unknown } }
        | { method_1629: () => PlayerEntity }
        | { method_2196: () => boolean }
        | { method_1629: () => { method_1811: () => unknown } };
    // 789 obf: bootstrap._ckr
    sceneManager: {
        method_1785: () => {
            method_1793: () => unknown;
            method_1837: () => unknown;
            method_3701: () => unknown;
            method_3715: (arg0: number, arg1: number, arg2: unknown[]) => void;
            method_1436: () => { method_1437: unknown };
            method_1438: () => { method_1439: unknown };
        };
    };
    // 789 obf: bootstrap._cog
    field_2172: { method_1928: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
};
// 789 obf: bootstrap.buf.m
const field_6780 = 500;
// 789 obf: bootstrap.buf.aA
const field_6781 = 400;
// 789 obf: bootstrap.buf.aG
let field_6782: string | undefined;

// 789 obf: bootstrap.buf.aF
let field_6783: string;

// 789 obf: bootstrap.buf.aD
let field_6784: unknown;

// 789 obf: bootstrap.buf.aC
let field_6785: string;

// 789 obf: bootstrap.buf.aB
let field_6786: string | undefined;

// 789 obf: bootstrap.buf.az
let field_6787: string;

// 789 obf: bootstrap.buf.ax
let field_6788: string;

// 789 obf: bootstrap.buf.aw
let field_6789: string | undefined;

// 789 obf: bootstrap.buf.aq
let field_6790: string;

// 789 obf: bootstrap.buf.aa
let field_6791 = false;

// 789 obf: bootstrap.buf.aE
let field_6792 = false;
// 789 obf: bootstrap.buf.Q
let field_6793:
    | {
          // 789 obf: bootstrap._ndk
          field_3820: LinkedList;

          // 789 obf: bootstrap._ndn
          method_3578: () => number;
      }
    | undefined = undefined;
// 789 obf: bootstrap.buf.e
let field_6794: MiniMenuEntry;
// 789 obf: bootstrap.buf.aM
let field_6795 = 0;

// Candidate method: _bi = init
// Candidate method: _bkh = reset

// 789 obf: bootstrap.buf.a4
// 789 obf: bootstrap.buf
export class MiniMenu {
    private constructor() {}

    // 789 obf: bootstrap.buf._cdf
    static field_2893: string = field_6782!;

    // 789 obf: bootstrap.buf._cdh
    static field_2763: string = field_6783;

    // 789 obf: bootstrap.buf._cdi
    static field_4213: unknown = field_6784;

    // 789 obf: bootstrap.buf._cdk
    static field_2894: string = field_6785;

    // 789 obf: bootstrap.buf._cdl
    static field_2776: string = field_6786!;

    // 789 obf: bootstrap.buf._cdm
    static field_2897: string = field_6787;

    // 789 obf: bootstrap.buf._cdn
    static field_2908: string = field_6788;

    // 789 obf: bootstrap.buf._cdp
    static field_2892: string = field_6789!;

    // 789 obf: bootstrap.buf._cdr
    static field_2898: string = field_6790;

    // 789 obf: bootstrap.buf.isOpen
    static isOpen(): boolean {
        return field_6791;
    }

    // 789 obf: bootstrap.buf._pu
    static method_2435(): number {
        return field_6795;
    }

    // 789 obf: bootstrap.buf._cdt
    static method_3547(): number {
        return field_6803;
    }

    // 789 obf: bootstrap.buf._cdv
    static method_3962(): number {
        return field_6806;
    }

    // 789 obf: bootstrap.buf._cdw
    static method_3566(arg0: number): void {
        field_6806 = arg0;
    }

    // 789 obf: bootstrap.buf._cdy
    static method_3545(): { method_3665: () => unknown; method_931: () => string; method_3500: () => number } | undefined {
        return field_6815;
    }

    // 789 obf: bootstrap.buf._cea
    static method_3546():
        | {
              method_3500: () => number;
              method_3576: () => number;
              method_3663: (arg0: string) => void;
              method_1072: () => unknown;
              method_2799: () => number;
              method_2804: () => unknown;
          }
        | undefined {
        return field_6817;
    }

    // 789 obf: bootstrap.buf._ceb
    static method_3474(): unknown[] {
        return field_6818;
    }

    // 789 obf: bootstrap.buf._cec
    static method_3550(): unknown {
        return field_6825;
    }

    // 789 obf: bootstrap.buf._ced
    static method_3563(arg0: boolean): void {
        if (arg0) {
            field_6827 = field_6825 as
                | {
                      // 789 obf: bootstrap._yt
                      method_3828: () => number;

                      // 789 obf: bootstrap._yd
                      method_3820: () => number;

                      // 789 obf: bootstrap._yg
                      method_3822: () => number;

                      // 789 obf: bootstrap._yb
                      method_3819: () => number;

                      // 789 obf: bootstrap._yw
                      method_924: () => unknown;

                      // 789 obf: bootstrap._yo
                      method_3826: () => number;

                      // 789 obf: bootstrap._zc
                      method_3832: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3500: () => number;
                                    method_3576: () => number;
                                    method_3663: (arg0: string) => void;
                                    method_1072: () => unknown;
                                    method_2799: () => number;
                                    method_2804: () => unknown;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3578: () => number;
                                    field_3820: { method_527: () => number; method_150: () => unknown; method_151: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        } else {
            field_6827 = field_6826 as
                | {
                      // 789 obf: bootstrap._yt
                      method_3828: () => number;

                      // 789 obf: bootstrap._yd
                      method_3820: () => number;

                      // 789 obf: bootstrap._yg
                      method_3822: () => number;

                      // 789 obf: bootstrap._yb
                      method_3819: () => number;

                      // 789 obf: bootstrap._yw
                      method_924: () => unknown;

                      // 789 obf: bootstrap._yo
                      method_3826: () => number;

                      // 789 obf: bootstrap._zc
                      method_3832: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3500: () => number;
                                    method_3576: () => number;
                                    method_3663: (arg0: string) => void;
                                    method_1072: () => unknown;
                                    method_2799: () => number;
                                    method_2804: () => unknown;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3578: () => number;
                                    field_3820: { method_527: () => number; method_150: () => unknown; method_151: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 789 obf: bootstrap.buf._cee
    static method_3549(): void {
        const var1 = field_6827 === field_6825;
        field_6825 = (
            MiniMenuGroupRenderer as ((arg0: typeof field_6779) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
        )(field_6779);
        if (var1) {
            field_6827 = field_6825 as
                | {
                      // 789 obf: bootstrap._yt
                      method_3828: () => number;

                      // 789 obf: bootstrap._yd
                      method_3820: () => number;

                      // 789 obf: bootstrap._yg
                      method_3822: () => number;

                      // 789 obf: bootstrap._yb
                      method_3819: () => number;

                      // 789 obf: bootstrap._yw
                      method_924: () => unknown;

                      // 789 obf: bootstrap._yo
                      method_3826: () => number;

                      // 789 obf: bootstrap._zc
                      method_3832: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3500: () => number;
                                    method_3576: () => number;
                                    method_3663: (arg0: string) => void;
                                    method_1072: () => unknown;
                                    method_2799: () => number;
                                    method_2804: () => unknown;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3578: () => number;
                                    field_3820: { method_527: () => number; method_150: () => unknown; method_151: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 789 obf: bootstrap.buf._ceg
    static field_4171: number;

    // 789 obf: bootstrap.buf._ceh
    static method_3935: (arg0: number, arg1: string, arg2: number, arg3: unknown) => void;

    // 789 obf: bootstrap.buf._cei
    static method_3940: (arg0: string, arg1: number) => void;

    // 789 obf: bootstrap.buf._bi
    static method_27: (arg0: {
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_2498: { value: { id: number } } };
        // 789 obf: bootstrap._coj
        interfaceManager: {
            method_3504: () => unknown;
            method_3505: () => unknown;
            method_2656: () => unknown;
            method_3188: () => void;
            method_3513: () => unknown;
            method_3515: () => unknown;
            method_3512: () => number;
            method_2589: (
                arg0:
                    | {
                          method_2123: () => unknown;
                          getParam: (arg0: number, arg1: unknown) => unknown;
                          method_2592: () => unknown;
                          getStaticID: () => number;
                          method_1713: () => unknown;
                          method_2601: () => number;
                          method_2597: () => unknown;
                          method_2614: () => { method_2502: unknown };
                          method_2594: (arg0: number) => string;
                      }
                    | { method_2614: () => { method_2502: unknown }; method_2594: (arg0: number) => string }
            ) => { method_2558: () => boolean } | { method_2552: () => unknown } | { method_2553: (arg0: number) => unknown };
            method_2657: () => number;
            method_3517: () => number;
            method_3530: (
                arg0: {
                    method_2123: () => unknown;
                    getParam: (arg0: number, arg1: unknown) => unknown;
                    method_2592: () => unknown;
                    getStaticID: () => number;
                    method_1713: () => unknown;
                    method_2601: () => number;
                    method_2597: () => unknown;
                    method_2614: () => { method_2502: unknown };
                    method_2594: (arg0: number) => string;
                },
                arg1: number
            ) => number;
            method_3531: (arg0: {
                method_2123: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_2592: () => unknown;
                getStaticID: () => number;
                method_1713: () => unknown;
                method_2601: () => number;
                method_2597: () => unknown;
                method_2614: () => { method_2502: unknown };
                method_2594: (arg0: number) => string;
            }) => string;
            method_3519: () => number;
            method_3518: () => number;
            method_1781: () => {
                method_2902: (arg0: unknown, arg1: number) => { method_1072: unknown; getParentLayerID: unknown };
                getStaticComponent: (arg0: unknown) => unknown;
                method_1789: (arg0: unknown, arg1: boolean) => unknown;
            };
            method_3529: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
            method_2796: () => unknown;
            method_2797: () => unknown;
            getTargetParam: () => unknown;
        };
        // 789 obf: bootstrap._bxb
        field_1482: {
            method_2372: () => class_14;
            getGraphicsDefaults: () => { method_2784: () => unknown };
        };
        // 789 obf: bootstrap._bj
        field_259: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_928: unknown };

        // 789 obf: bootstrap._cki
        method_2233: () => { method_1052: () => boolean };
        // 789 obf: bootstrap._cjz
        getMainState: number;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;

        // 789 obf: bootstrap._ckb
        method_1784: () =>
            | { method_1629: () => { method_1393: () => unknown } }
            | { method_1629: () => { method_1724: () => unknown } }
            | { method_1629: () => PlayerEntity }
            | { method_2196: () => boolean }
            | { method_1629: () => { method_1811: () => unknown } };
        // 789 obf: bootstrap._ckr
        sceneManager: {
            method_1785: () => {
                method_1793: () => unknown;
                method_1837: () => unknown;
                method_3701: () => unknown;
                method_3715: (arg0: number, arg1: number, arg2: unknown[]) => void;
                method_1436: () => { method_1437: unknown };
                method_1438: () => { method_1439: unknown };
            };
        };
        // 789 obf: bootstrap._cog
        field_2172: { method_1928: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
    }) => void;

    // 789 obf: bootstrap.buf._cav
    static method_1923: (arg0?: unknown, arg1?: unknown) => void;

    // 789 obf: bootstrap.buf._cfa
    static method_3835: (
        arg0: {
            // 789 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number
    ) => number;

    // 789 obf: bootstrap.buf._cfc
    static method_3963: (
        arg0: {
            // 789 obf: bootstrap._ndk
            field_3820: LinkedList;

            // 789 obf: bootstrap._ndn
            method_3578: () => number;
        },
        arg1: number
    ) => undefined;

    // 789 obf: bootstrap.buf._rm
    static method_142: () => void;

    // 789 obf: bootstrap.buf._cfb
    static method_3540: (arg0: {
        // 789 obf: bootstrap.x
        x: number;
        // 789 obf: bootstrap.y
        y: number;
    }) => void;

    // 789 obf: bootstrap.buf._cfe
    static method_3548: () => void;

    // 789 obf: bootstrap.buf._cfg
    static method_3817: (arg0: {
        // 789 obf: bootstrap._ptr
        method_3564: () => string;

        // 789 obf: bootstrap._ptq
        method_3195: () => unknown;

        // 789 obf: bootstrap._pui
        method_3565: () => unknown;
    }) => string;

    // 789 obf: bootstrap.buf._cfi
    static method_3818: (arg0: unknown) => {} | null;

    // 789 obf: bootstrap.buf._cfl
    static method_3964: () => boolean;

    // 789 obf: bootstrap.buf._cfn
    static method_3473: () => string;

    // 789 obf: bootstrap.buf._cfp
    static method_3500: () => number;

    // 789 obf: bootstrap.buf._bkh
    static method_444: () => void;

    // 789 obf: bootstrap.buf._cfs
    static method_3501: (arg0: {
        // 789 obf: bootstrap._hkq
        method_2123: () => unknown;

        // 789 obf: bootstrap.getParam
        getParam: (arg0: number, arg1: unknown) => unknown;

        // 789 obf: bootstrap._hin
        method_2592: () => unknown;

        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => unknown;

        // 789 obf: bootstrap._hjc
        method_2601: () => number;

        // 789 obf: bootstrap._hiw
        method_2597: () => unknown;

        // 789 obf: bootstrap._hjx
        method_2614: () => { method_2502: () => unknown };

        // 789 obf: bootstrap._hir
        method_2594: (arg0: number) => string;
    }) => void;

    // 789 obf: bootstrap.buf._cft
    static method_3805: (arg0: {
        method_1393: () => unknown;
        method_3610: () =>
            | { method_1942: () => unknown; method_2697: () => string[]; method_2699: (arg0: number) => number }
            | { method_3642: () => number };
        getDisplayName: () => string;
        method_3611: () => unknown;
        method_1266: () => { method_1795: () => { method_533: (arg0: unknown, arg1: unknown) => unknown } };
        method_1712: () => unknown;
    }) => void;

    // 789 obf: bootstrap.buf._cfv
    static method_3965: (
        arg0: { method_1885: () => string[]; method_741: () => number; method_1886: () => string; method_1882: () => number } | undefined
    ) => void;

    // 789 obf: bootstrap.buf._cfw
    static method_3411: (arg0: number, arg1: number, arg2: number, arg3: number) => undefined;

    // 789 obf: bootstrap.buf._cfy
    static method_2654: (arg0: number, arg1: number, arg2: number) => void;

    // 789 obf: bootstrap.buf._chi
    static method_3960: (arg0: number) => boolean;

    // 789 obf: bootstrap.buf._it
    static mainDraw: () => undefined;

    // 789 obf: bootstrap.buf._chj
    static method_3834: () => undefined;

    // 789 obf: bootstrap.buf._chk
    static method_3544: (arg0: unknown, arg1: number) => boolean;
}

// 789 obf: bootstrap.buf.a0
let field_6796 = new Array<{
    method_3500: () => number;
    method_3576: () => number;
    method_3663: (arg0: string) => void;
    method_1072: () => unknown;
    method_2799: () => number;
    method_2804: () => unknown;
}>(field_6780);
// 789 obf: bootstrap.buf.aQ
let field_6797 = 0;
// 789 obf: bootstrap.buf.a
const field_6798 = new Array<unknown>(field_6780);
// 789 obf: bootstrap.buf.g
let field_6799 = 0;
// 789 obf: bootstrap.buf.ao
const field_6800 = new Array<unknown>(field_6780);
// 789 obf: bootstrap.buf.d
let field_6801 = 0;
// 789 obf: bootstrap.buf.N
const field_6802 = new Array<unknown>(field_6780);
// 789 obf: bootstrap.buf.ah
let field_6803 = 0;

// 789 obf: bootstrap.buf.C
let field_6804: Record<number, (MiniMenuGroup | undefined)[]> = {};
// 789 obf: bootstrap.buf.q
const field_6805 = new LinkedList();
// 789 obf: bootstrap.buf.s
let field_6806 = -1;

// 789 obf: bootstrap.buf.x
let field_6807: number;
let field_6808: number;
let field_6809: number;
let field_6810: number;
// 789 obf: bootstrap.buf.J
let field_6811: number;
let field_6812: number;
let field_6813: number;
let field_6814: number;
// 789 obf: bootstrap.buf.aT
let field_6815:
    | {
          // 789 obf: bootstrap._pul
          method_3665: () => unknown;

          // 789 obf: bootstrap._etz
          method_931: () => string;

          // 789 obf: bootstrap._cfp
          method_3500: () => number;
      }
    | undefined = undefined;

// 789 obf: bootstrap.buf.aY
let field_6816:
    | {
          // 789 obf: bootstrap._ptt
          method_3576: () => number;
      }
    | undefined = undefined;
// 789 obf: bootstrap.buf.h
let field_6817:
    | {
          method_3500: () => number;
          method_3576: () => number;
          method_3663: (arg0: string) => void;
          method_1072: () => unknown;
          method_2799: () => number;
          method_2804: () => unknown;
      }
    | undefined = undefined;

// 789 obf: bootstrap.buf.aL
let field_6818 = new Array<null>(0);

// 789 obf: bootstrap.buf.Z
const field_6819 = 0;
// 789 obf: bootstrap.buf.aU
const field_6820 = 1;
// 789 obf: bootstrap.buf.aS
const field_6821 = 2;
// 789 obf: bootstrap.buf.k
let field_6822 = field_6819;
// 789 obf: bootstrap.buf.aN
let field_6823:
    | {
          // 789 obf: bootstrap._pul
          method_3665: () => unknown;

          // 789 obf: bootstrap._etz
          method_931: () => string;

          // 789 obf: bootstrap._cfp
          method_3500: () => number;
      }
    | undefined = undefined;
// 789 obf: bootstrap.buf.b
let field_6824: Cross;
// 789 obf: bootstrap.buf.ar
let field_6825: unknown;

// 789 obf: bootstrap.buf.aX
let field_6826: MiniMenuRenderer;
// 789 obf: bootstrap.buf.ae
let field_6827:
    | {
          // 789 obf: bootstrap._yt
          method_3828: () => number;

          // 789 obf: bootstrap._yd
          method_3820: () => number;

          // 789 obf: bootstrap._yg
          method_3822: () => number;

          // 789 obf: bootstrap._yb
          method_3819: () => number;

          // 789 obf: bootstrap._yw
          method_924: () => unknown;

          // 789 obf: bootstrap._yo
          method_3826: () => number;

          // 789 obf: bootstrap._zc
          method_3832: (
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4:
                  | unknown[]
                  | {
                        method_3500: () => number;
                        method_3576: () => number;
                        method_3663: (arg0: string) => void;
                        method_1072: () => unknown;
                        method_2799: () => number;
                        method_2804: () => unknown;
                    }[],
              arg5: number,
              arg6: boolean,
              arg7?: number,
              arg8?: number,
              arg9?: number,
              arg10?: number,
              arg11?:
                  | {
                        method_3578: () => number;
                        field_3820: LinkedList;
                    }
                  | undefined,
              arg12?: LinkedList,
              arg13?: number
          ) => void;
      }
    | undefined = undefined;

// 789 obf: bootstrap.buf.af
const method_5253 = MiniMenu.method_3563;

// 789 obf: bootstrap.buf.D
const field_6828 = 0;
// 789 obf: bootstrap.buf.ac
const field_6829 = 8;
// 789 obf: bootstrap.buf._ceg
MiniMenu.field_4171 = field_6829;
// 789 obf: bootstrap.buf.ad
const field_6830 = [
    MiniMenuAction.field_3210,
    MiniMenuAction.field_3211,
    MiniMenuAction.field_3212,
    MiniMenuAction.field_3213,
    MiniMenuAction.field_3214,
    MiniMenuAction.field_3215,
    MiniMenuAction.field_3216,
    MiniMenuAction.field_3217,
    MiniMenuAction.field_3218,
    MiniMenuAction.field_3219,
    MiniMenuAction.field_3238,
    MiniMenuAction.field_3239,
    MiniMenuAction.field_3240,
    MiniMenuAction.field_3241,
    MiniMenuAction.field_3242,
    MiniMenuAction.field_3243,
    MiniMenuAction.field_3244,
    MiniMenuAction.field_3245,
    MiniMenuAction.field_3246,
    MiniMenuAction.field_3247
];
// 789 obf: bootstrap.buf.ab
const field_6831 = new Array<string>(field_6829);
// 789 obf: bootstrap.buf.aW
const field_6832 = new Array<number>(field_6829);
// 789 obf: bootstrap.buf.U
const field_6833 = new Array<unknown>(field_6829);

// 789 obf: bootstrap.buf._ceh
MiniMenu.method_3935 = (arg0: number, arg1: string, arg2: number, arg3: unknown): void => {
    field_6831[arg0 - 1] = arg1;
    field_6832[arg0 - 1] = arg2;
    field_6833[arg0 - 1] = arg3;
};
// 789 obf: bootstrap.buf.F
let field_6834: string;
// 789 obf: bootstrap.buf.i
let field_6835 = -1;

// 789 obf: bootstrap.buf._cei
MiniMenu.method_3940 = (arg0: string, arg1: number): void => {
    field_6834 = arg0;
    field_6835 = arg1;
};
// 789 obf: bootstrap.buf.aO
const field_6836 = mat4.create();
// 789 obf: bootstrap.buf.aZ
const field_6837 = new Float32Array(4);
// 789 obf: bootstrap.buf.ag
const field_6838 = new Float32Array(4);
// 789 obf: bootstrap.buf.aR
const field_6839 = vec3.create();
// 789 obf: bootstrap.buf.R
const field_6840: unknown[] = [];

// 789 obf: bootstrap.buf._bi
MiniMenu.method_27 = (arg0): void => {
    field_6779 = arg0;
    (MiniMenuInterfaceActions.method_27 as ((arg0: typeof field_6779) => void) & typeof MiniMenuInterfaceActions.method_27)(field_6779);
    (MiniMenuActionsThreeDView.method_27 as ((arg0: typeof field_6779) => void) & typeof MiniMenuActionsThreeDView.method_27)(field_6779);
    field_6824 = new Cross();
    field_6826 = (MiniMenuRenderer as ((arg0: typeof field_6779) => MiniMenuRenderer) & typeof MiniMenuRenderer)(field_6779);
    field_6825 = (
        MiniMenuGroupRenderer as ((arg0: typeof field_6779) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
    )(field_6779);
    method_5253(false);
    const var1 = field_6779.clientParameters.field_2498.value.id;
    MiniMenu.field_2893 = field_6782 = LocalisedText.field_2893[var1];
    MiniMenu.field_2763 = field_6783 = LocalisedText.field_2763[var1];
    MiniMenu.field_4213 = field_6784 = LocalisedText.field_2902[var1];
    MiniMenu.field_2894 = field_6785 = LocalisedText.field_2894[var1];
    MiniMenu.field_2776 = field_6786 = LocalisedText.field_2776[var1];
    MiniMenu.field_2897 = field_6787 = LocalisedText.field_2897[var1];
    MiniMenu.field_2908 = field_6788 = LocalisedText.field_2908[var1];
    MiniMenu.field_2892 = field_6789 = LocalisedText.field_2892[var1];
    MiniMenu.field_2898 = field_6790 = LocalisedText.field_2898[var1];
    field_6834 = LocalisedText.field_2895[var1];
    field_6794 = MiniMenuEntry({
        field_3913: '',
        field_3914: field_6783,
        field_3915: MiniMenuAction.field_2763,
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
// 789 obf: bootstrap.buf.av
const method_5254 = MiniMenu.method_27;

// 789 obf: bootstrap.buf._cav
MiniMenu.method_1923 = (arg0?: unknown, arg1?: unknown): void => {
    method_5242();
};
// 789 obf: bootstrap.buf.c
const method_5255 = MiniMenu.method_1923;

// 789 obf: bootstrap.buf.ai
const method_5256 = (
    arg0: {
        // 789 obf: bootstrap.x
        x: number;
        // 789 obf: bootstrap.y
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

// 789 obf: bootstrap.buf.al
const method_5257 = (
    arg0: {
        // 789 obf: bootstrap.eventOccurred
        eventOccurred: (
            arg0: {
                // 789 obf: bootstrap.position
                position: unknown;
            },
            arg1: unknown,
            arg2: unknown
        ) => boolean;
    },
    arg1: {
        // 789 obf: bootstrap.position
        position: unknown;
    }
): boolean =>
    arg0 !== undefined && arg0.eventOccurred(arg1, field_6779.interfaceManager.method_3504(), field_6779.interfaceManager.method_3505());

// 789 obf: bootstrap.buf._cfa
MiniMenu.method_3835 = (arg0, arg1: number, arg2: number): number => {
    arg2 += field_6827!.method_3828();
    for (let var1 = 0; var1 < arg1; var1++) {
        if (arg0.y > arg2 - field_6827!.method_3820() && arg0.y < arg2 + field_6827!.method_3822()) {
            return arg1 - 1 - var1;
        }
        arg2 += field_6827!.method_3819();
    }
    return -1;
};
// 789 obf: bootstrap.buf.T
const method_5258 = MiniMenu.method_3835;

// 789 obf: bootstrap.buf._rm
MiniMenu.method_142 = () => {
    field_6777.method_588(200);
    const var1 = field_6779.field_1482.method_2372();
    field_6824.method_142();
    field_6799 = 0;
    field_6801 = 0;
    field_6796.length = field_6795;
    let var2 = field_6795;
    for (let var3 = 0; var3 < var2; var3++) {
        const var4 = field_6796[var3];
        const var5 = var4.method_3576();
        if ((var5 as typeof var5 & { id: number }).id < 1e3) {
            field_6796.splice(var3, 1);
            var3--;
            var2--;
            if ((var5 as number | typeof MiniMenuAction.field_3221) === MiniMenuAction.field_3221 || (var5 as number | typeof MiniMenuAction.field_3189) === MiniMenuAction.field_3189 || (var5 as number | typeof MiniMenuAction.field_3194) === MiniMenuAction.field_3194 || (var5 as number | typeof MiniMenuAction.field_3202) === MiniMenuAction.field_3202 || (var5 as number | typeof MiniMenuAction.field_3200) === MiniMenuAction.field_3200 || (var5 as number | typeof MiniMenuAction.field_3201) === MiniMenuAction.field_3201 || (var5 as number | typeof MiniMenuAction.field_2265) === MiniMenuAction.field_2265) {
                field_6802[field_6801++] = var4;
            } else {
                field_6800[field_6799++] = var4;
            }
        }
    }
    field_6796.length = var2;
    field_6800.length = field_6799;
    field_6796.push.apply(
        field_6796,
        field_6800 as {
            method_3500: () => number;
            method_3576: () => number;
            method_3663: (arg0: string) => void;
            method_1072: () => unknown;
            method_2799: () => number;
            method_2804: () => unknown;
        }[]
    );
    field_6802.length = field_6801;
    field_6796.push.apply(
        field_6796,
        field_6802 as {
            method_3500: () => number;
            method_3576: () => number;
            method_3663: (arg0: string) => void;
            method_1072: () => unknown;
            method_2799: () => number;
            method_2804: () => unknown;
        }[]
    );
    const var6 = field_6796;
    if (field_6797 > 0) {
        field_6796 = field_6798 as {
            method_3500: () => number;
            method_3576: () => number;
            method_3663: (arg0: string) => void;
            method_1072: () => unknown;
            method_2799: () => number;
            method_2804: () => unknown;
        }[];
        field_6795 = field_6797;
    }
    if (field_6795 > 1) {
        const var7 = field_6815;
        (field_6815 as
            | {
                  // 789 obf: bootstrap._pul
                  method_3665: () => unknown;

                  // 789 obf: bootstrap._etz
                  method_931: () => string;

                  // 789 obf: bootstrap._cfp
                  method_3500: () => number;
              }
            | {
                  method_3500: () => number;
                  method_3576: () => number;
                  method_3663: (arg0: string) => void;
                  method_1072: () => unknown;
                  method_2799: () => number;
                  method_2804: () => unknown;
              }
            | undefined) = field_6796[field_6795 - 1];
        if (field_6818.length === 0 || (var7 !== undefined && !(var7 as typeof var7 & { method_3666: (arg0: unknown) => unknown }).method_3666(field_6815!.method_3665()))) {
            method_5241();
        }
        field_6816 = field_6796[field_6795 - 1];
        if (field_6795 > 2) {
            field_6817 = field_6796[field_6795 - 2];
        } else {
            field_6817 = undefined;
        }
    } else {
        field_6815 = undefined;
        field_6816 = undefined;
        field_6817 = undefined;
    }
    const var8 = field_6827!.method_924();
    if (var8 === null) {
        return;
    }
    const var9 = (var8 as typeof var8 & { method_813: () => unknown }).method_813();
    if (!field_6791) {
        field_6792 =
            (field_6806 !== -1 && field_6795 >= field_6806) ||
            field_6827!.method_3819() * field_6795 + field_6827!.method_3826() > field_6779.field_259.getCanvasHeight();
    }
    let var10: unknown;
    const var11 = Mouse.method_721();
    if (var11 !== undefined) {
        var10 = var11.position;
    } else {
        var10 = Mouse.method_720();
    }
    if (field_6791) {
        if ((method_5257 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5257)(var1.method_2808(), var11)) {
            if (
                field_6793 !== undefined &&
                method_5256(
                    var10 as {
                        // 789 obf: bootstrap.x
                        x: number;
                        // 789 obf: bootstrap.y
                        y: number;
                    },
                    field_6811,
                    field_6812,
                    field_6813,
                    field_6814
                )
            ) {
                const var12 = method_5258(var10 as { y: number }, field_6793.method_3578(), field_6812);
                if (var12 !== -1) {
                    let var13 = field_6793.field_3820.method_527();
                    for (let var14 = field_6793.field_3820.method_150(); var14 !== null; var14 = field_6793.field_3820.method_151()) {
                        if (var12 === --var13) {
                            (
                                method_5235 as ((
                                    arg0:
                                        | {
                                              // 789 obf: bootstrap._ptt
                                              method_3576: () => { execute: (arg0: unknown) => void; type: number };

                                              // 789 obf: bootstrap._ptw
                                              method_2800: () => number;
                                          }
                                        | undefined,
                                    arg1: typeof var10
                                ) => void) &
                                    typeof method_5235
                            )(
                                var14 as
                                    | {
                                          // 789 obf: bootstrap._ptt
                                          method_3576: () => { execute: (arg0: unknown) => void; type: number };

                                          // 789 obf: bootstrap._ptw
                                          method_2800: () => number;
                                      }
                                    | undefined,
                                var10
                            );
                        }
                    }
                }
                method_5237();
            } else if (
                method_5256(
                    var10 as {
                        // 789 obf: bootstrap.x
                        x: number;
                        // 789 obf: bootstrap.y
                        y: number;
                    },
                    field_6807,
                    field_6808,
                    field_6809,
                    field_6810
                )
            ) {
                if (!field_6792) {
                    const var15 = method_5258(var10 as { y: number }, field_6795, field_6808);
                    if (var15 !== -1) {
                        (
                            method_5235 as ((
                                arg0: {
                                    method_3500: () => number;
                                    method_3576: () => number;
                                    method_3663: (arg0: string) => void;
                                    method_1072: () => unknown;
                                    method_2799: () => number;
                                    method_2804: () => unknown;
                                },
                                arg1: typeof var10
                            ) => void) &
                                typeof method_5235
                        )(field_6796[var15], var10);
                    }
                    method_5237();
                } else {
                    const var16 = method_5258(var10 as { y: number }, field_6803, field_6808);
                    if (var16 !== -1) {
                        let var17 = field_6805.method_527();
                        for (
                            let var18 = field_6805.method_150() as {
                                // 789 obf: bootstrap._ndk
                                field_3820: LinkedList;

                                // 789 obf: bootstrap._ndn
                                method_3578: () => number;
                            };
                            var18 !== null;
                            var18 = field_6805.method_151() as {
                                // 789 obf: bootstrap._ndk
                                field_3820: LinkedList;

                                // 789 obf: bootstrap._ndn
                                method_3578: () => number;
                            }
                        ) {
                            if (var16 === --var17) {
                                (
                                    method_5235 as ((
                                        arg0:
                                            | {
                                                  // 789 obf: bootstrap._ptt
                                                  method_3576: () => { execute: (arg0: unknown) => void; type: number };

                                                  // 789 obf: bootstrap._ptw
                                                  method_2800: () => number;
                                              }
                                            | undefined,
                                        arg1: typeof var10
                                    ) => void) &
                                        typeof method_5235
                                )(
                                    var18.field_3820.method_150() as
                                        | {
                                              // 789 obf: bootstrap._ptt
                                              method_3576: () => { execute: (arg0: unknown) => void; type: number };

                                              // 789 obf: bootstrap._ptw
                                              method_2800: () => number;
                                          }
                                        | undefined,
                                    var10
                                );
                                method_5237();
                            }
                        }
                    }
                }
            }
        } else {
            let var19 = false;
            if (field_6793 !== undefined) {
                if (
                    !method_5256(
                        var10 as {
                            // 789 obf: bootstrap.x
                            x: number;
                            // 789 obf: bootstrap.y
                            y: number;
                        },
                        field_6811,
                        field_6812,
                        field_6813,
                        field_6814,
                        10
                    )
                ) {
                    method_5238();
                } else {
                    var19 = true;
                }
            }
            if (!var19) {
                if (
                    !method_5256(
                        var10 as {
                            // 789 obf: bootstrap.x
                            x: number;
                            // 789 obf: bootstrap.y
                            y: number;
                        },
                        field_6807,
                        field_6808,
                        field_6809,
                        field_6810,
                        10
                    )
                ) {
                    method_5237();
                } else if (field_6792) {
                    const var20 = method_5258(var10 as { y: number }, field_6803, field_6808);
                    const var21 = field_6808 + field_6827!.method_3828() + (field_6803 - var20) * field_6827!.method_3819();
                    let var22 = field_6805.method_527();
                    if (var20 !== -1) {
                        for (
                            let var23 = field_6805.method_150() as {
                                // 789 obf: bootstrap._ndk
                                field_3820: LinkedList;

                                // 789 obf: bootstrap._ndn
                                method_3578: () => number;
                            };
                            var23 !== null;
                            var23 = field_6805.method_151() as {
                                // 789 obf: bootstrap._ndk
                                field_3820: LinkedList;

                                // 789 obf: bootstrap._ndn
                                method_3578: () => number;
                            }
                        ) {
                            if (var20 === --var22 && var23.method_3578() > 1) {
                                MiniMenu.method_3963(var23, var21);
                            }
                        }
                    }
                }
            }
        }
    } else {
        const var24 = (method_5257 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5257)(var1.method_2805(), var11);
        const var25 = (method_5257 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5257)(var1.method_2806(), var11);
        let var26 = (method_5257 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5257)(var1.method_2807(), var11);
        if (var24 || var25) {
            if ((field_6779.method_2233().method_1052() && field_6795 > 2) || method_5240()) {
                var26 = true;
            }
        }
        const var27 = ComponentDrag.method_2902() !== null;
        if (var26 && field_6795 > 0) {
            if (!var27) {
                method_5236(
                    var10 as {
                        // 789 obf: bootstrap.x
                        x: number;
                        // 789 obf: bootstrap.y
                        y: number;
                    }
                );
            } else {
                field_6822 = field_6821;
            }
        } else if (var25) {
            if (field_6817 !== undefined) {
                (method_5235 as ((arg0: typeof field_6817, arg1: typeof var10) => void) & typeof method_5235)(field_6817, var10);
            }
        } else if (var24) {
            if (field_6815 != undefined) {
                if (var27) {
                    field_6822 = field_6820;
                    field_6823 = field_6815;
                } else {
                    (method_5235 as ((arg0: typeof field_6815, arg1: typeof var10) => void) & typeof method_5235)(field_6815, var10);
                }
            } else if (field_6779.interfaceManager.method_2656()) {
                field_6779.interfaceManager.method_3188();
            }
        }

        if (!var27) {
            field_6822 = field_6819;
            field_6823 = undefined;
        }
    }
    field_6797 = 0;
    field_6796 = var6;
};

// 789 obf: bootstrap.buf._cfb
MiniMenu.method_3540 = (arg0: {
    // 789 obf: bootstrap.x
    x: number;
    // 789 obf: bootstrap.y
    y: number;
}): void => {
    if (field_6822 === field_6820) {
        (method_5235 as ((arg0_2: typeof field_6823, arg1: typeof arg0) => void) & typeof method_5235)(field_6823, arg0);
    } else if (field_6822 === field_6821) {
        method_5236(arg0);
    }

    field_6822 = field_6819;
    field_6823 = undefined;
};
// 789 obf: bootstrap.buf.S
const method_5259 = MiniMenu.method_3540;

// 789 obf: bootstrap.buf.au
method_5235 = (
    arg0:
        | {
              // 789 obf: bootstrap._ptt
              method_3576: () => { execute: (arg0: unknown) => void; type: number };

              // 789 obf: bootstrap._ptw
              method_2800: () => number;
          }
        | undefined,
    arg1
) => {
    if (field_6779.getMainState === ClientState.field_939) {
        return;
    }
    const var1 = arg0!.method_3576();
    if (var1.execute !== undefined) {
        var1.execute(arg0);
        if (((var1 as typeof var1 | typeof MiniMenuAction.field_1424) === MiniMenuAction.field_1424 && arg0!.method_2800() !== MiniMenuActionType.field_3070) || (var1 as typeof var1 | typeof MiniMenuAction.field_2315) === MiniMenuAction.field_2315 || (var1 as typeof var1 | typeof MiniMenuAction.field_3221) === MiniMenuAction.field_3221) {
            field_6824.method_3579(arg1.x, arg1.y, CrossType.field_3755);
        } else if ((var1 as typeof var1 | typeof MiniMenuAction.field_2763) !== MiniMenuAction.field_2763 && var1.type !== MiniMenuActionType.field_3070 && var1.type !== MiniMenuActionType.field_3074 && arg0!.method_2800() !== MiniMenuActionType.field_3070) {
            field_6824.method_3579(arg1.x, arg1.y, CrossType.field_3756);
        }
    }
    if ((var1 as typeof var1 | typeof MiniMenuAction.field_3208) === MiniMenuAction.field_3208) {
        return;
    }
    if (field_6779.interfaceManager.method_2656()) {
        field_6779.interfaceManager.method_3188();
    }
};

// 789 obf: bootstrap.buf.G
method_5236 = (arg0) => {
    if (!field_6779.field_1482.getGraphicsDefaults().method_2784()) {
        if (field_6795 === 1) {
            return;
        }
    }
    const var1 = field_6827!.method_924();
    if (var1 === null) {
        return;
    }
    let var2 = (
        FontRenderer.method_827 as ((
            arg0: typeof field_6782,
            arg1: { method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_827
    )(
        field_6782,
        var1 as { method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown } }
    );
    let var3: number;
    if (!field_6792) {
        for (let var4 = 0; var4 < field_6795; var4++) {
            const var5 = (
                method_5239 as ((
                    arg0: {
                        method_3500: () => number;
                        method_3576: () => number;
                        method_3663: (arg0: string) => void;
                        method_1072: () => unknown;
                        method_2799: () => number;
                        method_2804: () => unknown;
                    },
                    arg1: typeof var1
                ) => number) &
                    typeof method_5239
            )(field_6796[var4], var1);
            if (var5 > var2) {
                var2 = var5;
            }
        }
        var2 += 8;
        var3 = field_6827!.method_3819() * field_6795 + 21;
        field_6810 = field_6827!.method_3819() * field_6795 + field_6827!.method_3826();
    } else {
        for (let var6 = field_6805.method_150(); var6 !== null; var6 = field_6805.method_151()) {
            const var7 = (var6 as typeof var6 & { field_3820: { method_150: () => unknown } }).field_3820.method_150();
            let var8 = (var7 as { method_3195: () => string }).method_3195();
            if (var8 === '') {
                var8 += (var6 as typeof var6 & { field_3820: { method_150: () => { method_931: () => string } } }).field_3820
                    .method_150()
                    .method_931();
            } else {
                var8 += '  >';
            }
            const var9 = (
                FontRenderer.method_827 as ((
                    arg0: unknown,
                    arg1: {
                        method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    typeof FontRenderer.method_827
            )(
                var8,
                var1 as {
                    method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown };
                }
            );
            if (var9 > var2) {
                var2 = var9;
            }
        }
        var2 += 8;
        var3 = field_6827!.method_3819() * field_6803 + 21;
        field_6810 = field_6827!.method_3819() * field_6803 + field_6827!.method_3826();
    }
    var2 += 10;
    let var10 = Math.floor(arg0.x - var2 / 2);
    if (var10 + var2 > field_6779.field_259.getCanvasWidth()) {
        var10 = field_6779.field_259.getCanvasWidth() - var2;
    }
    if (var10 < 0) {
        var10 = 0;
    }
    let var11 = arg0.y;
    if (var11 + var3 > field_6779.field_259.getCanvasHeight()) {
        var11 = field_6779.field_259.getCanvasHeight() - var3;
    }
    if (var11 < 0) {
        var11 = 0;
    }
    field_6807 = var10;
    field_6808 = var11;
    field_6809 = var2;
    field_6791 = true;
};

// 789 obf: bootstrap.buf._cfc
Object.defineProperty(MiniMenu, 'method_3963', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 789 obf: bootstrap._ndk
            field_3820: LinkedList;

            // 789 obf: bootstrap._ndn
            method_3578: () => number;
        },
        arg1: number
    ) => {
        if (!field_6791) {
            return;
        }
        const var1 = field_6827!.method_924();
        if (var1 === null) {
            return;
        }
        let var2 = (
            FontRenderer.method_827 as ((
                arg0: typeof field_6782,
                arg1: {
                    method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown };
                }
            ) => number) &
                typeof FontRenderer.method_827
        )(
            field_6782,
            var1 as { method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown } }
        );
        for (let var3 = arg0.field_3820.method_150(); var3 !== null; var3 = arg0.field_3820.method_151()) {
            const var4 = method_5239(
                var3 as {
                    // 789 obf: bootstrap._pul
                    method_3665: () => unknown[];

                    // 789 obf: bootstrap._pue
                    method_3660: () => unknown;

                    // 789 obf: bootstrap._ptr
                    method_3564: () => string;

                    // 789 obf: bootstrap._ptq
                    method_3195: () => unknown;

                    // 789 obf: bootstrap._pui
                    method_3565: () => unknown;
                },
                var1
            );
            if (var4 > var2) {
                var2 = var4;
            }
        }
        var2 += 8;
        const var5 = field_6827!.method_3819() * arg0.method_3578() + 21;
        field_6814 = field_6827!.method_3819() * arg0.method_3578() + field_6827!.method_3826();
        let var6 = field_6807 + field_6809;
        if (var6 + var2 > field_6779.field_259.getCanvasWidth()) {
            var6 = field_6807 - var2;
        }
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg1 - field_6827!.method_3826();
        if (var7 + var5 > field_6779.field_259.getCanvasHeight()) {
            var7 = field_6779.field_259.getCanvasHeight() - var5;
        }
        if (var7 < 0) {
            var7 = 0;
        }
        field_6811 = var6;
        field_6812 = var7;
        field_6813 = var2;
        field_6793 = arg0;
    }
});

// 789 obf: bootstrap.buf._cfe
MiniMenu.method_3548 = (): void => {
    method_5238();
    field_6791 = false;
    field_6815 = undefined;
    field_6817 = undefined;
};
// 789 obf: bootstrap.buf.P
method_5237 = MiniMenu.method_3548;

// 789 obf: bootstrap.buf.X
method_5238 = () => {
    if (field_6793 === undefined) {
        return;
    }
    field_6793 = undefined;
};

// 789 obf: bootstrap.buf._cfg
MiniMenu.method_3817 = (arg0): string => {
    let var1 = arg0.method_3564();
    if (arg0.method_3195() !== null && (arg0.method_3195() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_6784 as string, arg0.method_3195());
    }
    if (arg0.method_3565() !== null && (arg0.method_3565() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_6784 as string, arg0.method_3565());
    }
    return var1;
};
// 789 obf: bootstrap.buf.M
const method_5260 = MiniMenu.method_3817;
// 789 obf: bootstrap.buf.an
field_6777 = new LRUCache<{
    // 789 obf: bootstrap._cfh
    field_855: class_73 | undefined;
}>({
    // 789 obf: bootstrap.buf._pz
    cacheSize: 10,

    // 789 obf: bootstrap.buf._qb
    method_586(arg0: { field_855: class_73 | undefined }): void {},

    // 789 obf: bootstrap.buf._qc
    method_585(arg0: { field_855: class_73 | undefined }): void {
        arg0.field_855!.method_135();
        arg0.field_855 = undefined;
    }
});

// 789 obf: bootstrap.buf._cfi
MiniMenu.method_3818 = (arg0: unknown) => {
    let var1 = field_6777.find(arg0 as number);
    if (var1 === null) {
        const var2 = field_6779.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.field_210, Priority.HIGH);
        if (var2 === null || var2 === undefined) {
            return null;
        }
        const var3 = RAWDecoder.loadSprite(var2 as Packet);
        const var4 = RGBAImage.method_258(var3.getRGBA() as ArrayBuffer, var3.getWidth(), var3.getHeight(), 0);
        var1 = {
            field_4214: true,
            field_855: var4,
            width: var3.getWidth(),
            height: var3.getHeight(),
            field_313: var3.method_225()
        };
        (field_6777.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_6777.put)(var1, 1, arg0);
    }
    return var1;
};
// 789 obf: bootstrap.buf.L
const method_5261 = MiniMenu.method_3818;

// 789 obf: bootstrap.buf.Y
method_5239 = (arg0, arg1: unknown): number => {
    const var1 = method_5260(arg0);
    let var2 = (
        FontRenderer.method_827 as ((
            arg0: string,
            arg1: { method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_827
    )(
        var1,
        arg1 as { method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown } }
    );
    const var3 = arg0.method_3665();
    if (var3 !== null) {
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = method_5261(var3[var4]) as {
                // 789 obf: bootstrap._bsg
                field_313: { left: number; field_308: number };
                // 789 obf: bootstrap.width
                width: number;
            } | null;
            if (var5 !== null) {
                var2 += var5.field_313.left + var5.width + var5.field_313.field_308;
            }
        }
    }
    if (arg0.method_3660()) {
        const var6 = HardCodedSprites.method_1481(
            HardCodedSprites.field_1498.otherLevel as {
                field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                field_480: number;
            }
        );
        if (var6 !== null && var6[0] !== undefined && var6[0] !== null) {
            var2 += (var6[0].width as number) + 4;
        }
    }
    return var2;
};

// 789 obf: bootstrap.buf._cfl
MiniMenu.method_3964 = (): boolean => {
    if (field_6816 === undefined) {
        return false;
    }
    if ((field_6816.method_3576() as number | typeof MiniMenuAction.field_3226) === MiniMenuAction.field_3226) {
        return true;
    }
    return false;
};
// 789 obf: bootstrap.buf.I
method_5240 = MiniMenu.method_3964;

// 789 obf: bootstrap.buf._cfn
MiniMenu.method_3473 = (): string => {
    let var1 = '';
    let var2 = 0;
    if (HardCodedSprites.method_1481(HardCodedSprites.field_1498.field_1505 as { field_324: { field_855: unknown; width: unknown; height: unknown }[] | null; field_480: number; }) !== null) {
        var2 = HardCodedSprites.method_1481(
            HardCodedSprites.field_1498.field_1505 as {
                field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                field_480: number;
            }
        )!.length;
    }
    if (field_6779.interfaceManager.method_2656() && field_6795 < 2) {
        var1 =
            (field_6779.interfaceManager.method_3513() as number) +
            (field_6784 as number) +
            (field_6779.interfaceManager.method_3515() as number) +
            ' -> ';
    } else if (field_6815 !== undefined) {
        var1 = field_6815.method_931();
        const var3 = field_6815.method_3665();
        if (var3 !== null) {
            for (let var4 = 0; var4 < (var3 as typeof var3 & { length: number }).length; var4++) {
                var1 = (var1.concat as ((arg0: string, arg1: string, arg2: number, arg3: string) => string) & typeof var1.concat)(
                    field_6784 as string,
                    '<img=',
                    var2 + var4,
                    '>'
                );
            }
        }
    }

    if (field_6795 > 2) {
        var1 = var1 + '<col=ffffff> / ' + (field_6795 - 2) + field_6785;
    }
    return var1;
};
// 789 obf: bootstrap.buf.E
const method_5262 = MiniMenu.method_3473;

// 789 obf: bootstrap.buf.at
method_5241 = (): void => {
    field_6818.length = 0;
    if (field_6815 !== undefined && field_6815.method_3665() !== null) {
        const var1 = HardCodedSprites.method_1481(
            HardCodedSprites.field_1498.field_1505 as {
                field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                field_480: number;
            }
        );
        if (var1 !== null) {
            field_6818 = (field_6818.concat as ((arg0: typeof var1) => null[]) & typeof field_6818.concat)(var1);
        }
        const var2 = field_6815.method_3665();
        let var3: {} | null;
        for (let var4 = 0; var4 < (var2 as { length: number }).length; var4++) {
            var3 = method_5261((var2 as unknown[])[var4]);
            if (var3 !== null) {
                (field_6818.push as ((arg0: typeof var3) => number) & typeof field_6818.push)(var3);
            }
        }
    }
};

// 789 obf: bootstrap.buf._cfp
MiniMenu.method_3500 = () => {
    if (ComponentDrag.method_2902() !== null) {
        return -1;
    }
    if (!field_6791) {
        if (field_6815 === undefined) {
            return -1;
        } else {
            return field_6815.method_3500();
        }
    } else {
        const var1 = Mouse.method_720();
        if (!field_6792) {
            const var2 = method_5258(var1, field_6795, field_6808);
            if (var2 !== -1) {
                return field_6796[var2].method_3500();
            }
        } else if (field_6793 !== undefined && method_5256(var1, field_6811, field_6812, field_6813, field_6814)) {
            const var3 = method_5258(var1, field_6793.method_3578(), field_6812);
            if (var3 !== -1) {
                let var4 = field_6793.method_3578();
                for (let var5 = field_6793.field_3820.method_150(); var5 !== null; var5 = field_6793.field_3820.method_151()) {
                    if (var3 === --var4) {
                        return (var5 as typeof var5 & { method_3500: () => number }).method_3500();
                    }
                }
            }
        } else {
            const var6 = method_5258(var1, field_6803, field_6808);
            if (var6 !== -1 && method_5256(var1, field_6807, field_6808, field_6809, field_6810)) {
                let var7 = field_6805.method_527();
                for (let var8 = field_6805.method_150(); var8 !== null; var8 = field_6805.method_151()) {
                    if (var6 === --var7) {
                        return (var8 as typeof var8 & { field_3820: { method_150: () => { method_3500: () => number } } }).field_3820
                            .method_150()
                            .method_3500();
                    }
                }
            }
        }

        return -1;
    }
};

// 789 obf: bootstrap.buf._bkh
MiniMenu.method_444 = (): void => {
    field_6791 = false;
    field_6804 = {};
    field_6805.method_444();
    field_6803 = 0;
    field_6795 = 0;
    (field_6794 as typeof field_6794 & { field_728: unknown }).field_728 = undefined;
    (field_6794 as typeof field_6794 & { next: unknown }).next = undefined;
    (method_5252 as ((arg0: typeof field_6794) => void) & typeof method_5252)(field_6794);
    for (let var1 = 0; var1 < field_6840.length; var1++) {
        field_6840[var1] = undefined;
    }
};
// 789 obf: bootstrap.buf.ak
method_5242 = MiniMenu.method_444;

// 789 obf: bootstrap.buf.a3
const method_5263 = (arg0: {
    // 789 obf: bootstrap._kto
    method_2700: () => unknown[];
}) => {
    let var1: unknown[] | null = null;
    const var2 = arg0.method_2700();
    if (var2 !== null && var2.length > 0) {
        var1 = new Array<unknown>(0);

        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = field_6779.field_1523.method_1493(Js5ConfigGroup_.field_505.field_480, var2[var3]) as {
                // 789 obf: bootstrap._bgm
                method_2427: () => unknown;
            };
            if (var4 === null) {
                continue;
            }
            var1.push(var4.method_2427());
        }
    }
    return var1;
};

// 789 obf: bootstrap.buf._cfs
MiniMenu.method_3501 = (arg0): void => {
    let var1: unknown[] | null = null;
    if ((arg0.method_2123() as number) > 0) {
        const var2 = field_6779.field_1523.method_1493(Js5ConfigGroup_.field_490.field_480, arg0.method_2123());
        if (var2 !== null) {
            var1 = method_5263(
                var2 as {
                    // 789 obf: bootstrap._kto
                    method_2700: () => unknown[];
                }
            );
        }
    }
    if (field_6779.interfaceManager.method_2656()) {
        const var3 = field_6779.interfaceManager.method_3512();
        const var4 = var3 !== -1 ? field_6779.field_1523.method_1493(Js5ConfigGroup_.field_491.field_480, var3) : null;
        if ((field_6779.interfaceManager.method_2589(arg0) as ({ method_2558: () => boolean } | { method_2552: () => unknown } | { method_2553: (arg0: number) => unknown }) & { method_2558: () => unknown }).method_2558() && (field_6779.interfaceManager.method_2657() & TargetMask.field_1602) !== 0 && (var4 === null || arg0.getParam(var3, (var4 as typeof var4 & { method_2393: () => unknown }).method_2393()) !== (var4 as typeof var4 & { method_2393: () => unknown }).method_2393())) {
            (
                method_5251 as ((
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
                    typeof method_5251
            )(
                field_6779.interfaceManager.method_3513() as string | null,
                field_6779.interfaceManager.method_3515() + ' -> ' + arg0.method_2592(),
                field_6779.interfaceManager.method_3517(),
                MiniMenuAction.field_2265,
                arg0.method_2123(),
                0,
                arg0.getStaticID(),
                arg0.method_1713(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_1713() as number),
                false,
                var1
            );
        }
    }
    for (let var5 = 9; var5 >= 5; var5--) {
        const var6: string | null = method_5243(arg0, var5);
        if (var6 !== null) {
            (
                method_5251 as ((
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
                    typeof method_5251
            )(
                var6,
                arg0.method_2592() as string,
                field_6779.interfaceManager.method_3530(arg0, var5),
                MiniMenuAction.field_3226,
                arg0.method_2123(),
                var5 + 1,
                arg0.getStaticID(),
                arg0.method_1713(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_1713() as number),
                false,
                var1
            );
        }
    }
    const var7 = field_6779.interfaceManager.method_3531(arg0);
    if (var7 !== null) {
        (
            method_5251 as ((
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
                typeof method_5251
        )(
            var7,
            arg0.method_2592() as string,
            arg0.method_2601(),
            MiniMenuAction.field_3208,
            arg0.method_2123(),
            0,
            arg0.getStaticID(),
            arg0.method_1713(),
            true,
            false,
            arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_1713() as number),
            false,
            var1
        );
    }
    for (let var8 = 4; var8 >= 0; var8--) {
        const var9: string | null = method_5243(arg0, var8);
        if (var9 !== null) {
            (
                method_5251 as ((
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
                    typeof method_5251
            )(
                var9,
                arg0.method_2592() as string,
                field_6779.interfaceManager.method_3530(arg0, var8),
                MiniMenuAction.field_3220,
                arg0.method_2123(),
                var8 + 1,
                arg0.getStaticID(),
                arg0.method_1713(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_1713() as number),
                false,
                var1
            );
        }
    }
    if ((field_6779.interfaceManager.method_2589(arg0) as ({ method_2558: () => boolean } | { method_2552: () => unknown } | { method_2553: (arg0: number) => unknown }) & { method_2552: () => unknown }).method_2552()) {
        if (arg0.method_2597() !== null) {
            (
                method_5251 as ((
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
                    typeof method_5251
            )(
                arg0.method_2597() as string | null,
                '',
                -1,
                MiniMenuAction.field_3209,
                arg0.method_2123(),
                0,
                arg0.getStaticID(),
                arg0.method_1713(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_1713() as number),
                false,
                var1
            );
        } else {
            (
                method_5251 as ((
                    arg0: typeof field_6786,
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
                    typeof method_5251
            )(
                field_6786,
                '',
                -1,
                MiniMenuAction.field_3209,
                arg0.method_2123(),
                0,
                arg0.getStaticID(),
                arg0.method_1713(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_1713() as number),
                false,
                var1
            );
        }
    }
};
// 789 obf: bootstrap.buf.B
const method_5264 = MiniMenu.method_3501;

// 789 obf: bootstrap.buf.j
method_5243 = (arg0, arg1: number) => {
    const var1 = arg0.method_2614();
    if (!(field_6779.interfaceManager.method_2589(arg0) as ({ method_2558: () => boolean } | { method_2552: () => unknown } | { method_2553: (arg0: number) => unknown }) & { method_2553: (arg0: number) => unknown }).method_2553(arg1) && var1 !== undefined && var1.method_2502() === null) {
        return null;
    } else {
        return arg0.method_2594(arg1);
    }
};

// 789 obf: bootstrap.buf._cft
MiniMenu.method_3805 = (arg0): void => {
    const var1 = (
        (
            field_6779.method_1784() as (
                | { method_1629: () => { method_1393: () => unknown } }
                | { method_1629: () => { method_1724: () => unknown } }
                | { method_1629: () => { method_1811: () => unknown; method_1813: () => unknown; method_1810: () => unknown } }
                | { method_2196: () => boolean }
                | { method_1629: () => { method_1811: () => unknown } }
            ) & { method_1629: () => { method_1393: () => unknown } }
        ).method_1629() as ({ method_1393: () => unknown } | { method_1724: () => unknown } | { method_1811: () => unknown }) & {
            method_1393: () => unknown;
        }
    ).method_1393();
    const var2 = arg0.method_1393();
    method_5248(arg0, var2, var1, true);
};
// 789 obf: bootstrap.buf.A
const method_5265 = MiniMenu.method_3805;

// 789 obf: bootstrap.buf._cfv
MiniMenu.method_3965 = (
    arg0: { method_1885: () => string[]; method_741: () => number; method_1886: () => string; method_1882: () => number } | undefined
): void => {
    const var1 = arg0!.method_1885();
    const var2 = arg0!.method_741();
    if (var1 !== undefined) {
        if (var1[4] !== undefined) {
            (
                method_5251 as ((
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
                    typeof method_5251
            )(
                var1[4],
                arg0!.method_1886(),
                -1,
                MiniMenuAction.field_3231,
                -1,
                var2,
                arg0!.method_1882(),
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
                method_5251 as ((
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
                    typeof method_5251
            )(
                var1[3],
                arg0!.method_1886(),
                -1,
                MiniMenuAction.field_3230,
                -1,
                var2,
                arg0!.method_1882(),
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
                method_5251 as ((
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
                    typeof method_5251
            )(
                var1[2],
                arg0!.method_1886(),
                -1,
                MiniMenuAction.field_3229,
                -1,
                var2,
                arg0!.method_1882(),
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
                method_5251 as ((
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
                    typeof method_5251
            )(
                var1[1],
                arg0!.method_1886(),
                -1,
                MiniMenuAction.field_3228,
                -1,
                var2,
                arg0!.method_1882(),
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
                method_5251 as ((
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
                    typeof method_5251
            )(
                var1[0],
                arg0!.method_1886(),
                -1,
                MiniMenuAction.field_3227,
                -1,
                var2,
                arg0!.method_1882(),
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
// 789 obf: bootstrap.buf.z
const method_5266 = MiniMenu.method_3965;

// 789 obf: bootstrap.buf._cfw
MiniMenu.method_3411 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
    const var1 = field_6779.sceneManager.method_1785();
    if (var1 === null) {
        return;
    }
    if (var1.method_1793()) {
        field_6840.length = 0;
        if (field_6779.field_2172.method_1928(arg0, arg1, field_6840)) {
            for (let var2 = 0; var2 < field_6840.length; var2++) {
                method_5266(
                    field_6840[var2] as
                        | { method_1885: () => string[]; method_741: () => number; method_1886: () => string; method_1882: () => number }
                        | undefined
                );
            }
        }
        return;
    }
    mat4.set(var1.method_1837() as number[] | Float32Array<ArrayBufferLike>, field_6836);
    mat4.method_371(var1.method_3701() as number[] | Float32Array<ArrayBufferLike>, field_6836, field_6836);
    const var3 = mat4.inverse(field_6836);
    if (var3 !== null) {
        field_6837[0] = (2 * arg0) / arg2 - 1;
        field_6837[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_6837[2] = -1;
        field_6837[3] = 1;
        mat4.method_382(field_6836, field_6837);
        field_6837[0] /= field_6837[3];
        field_6837[1] /= field_6837[3];
        field_6837[2] /= field_6837[3];
        field_6838[0] = (2 * arg0) / arg2 - 1;
        field_6838[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_6838[2] = 1;
        field_6838[3] = 1;
        mat4.method_382(field_6836, field_6838);
        field_6838[0] /= field_6838[3];
        field_6838[1] /= field_6838[3];
        field_6838[2] /= field_6838[3];
    } else {
        return;
    }
    if (!field_6779.interfaceManager.method_2656() || (field_6779.interfaceManager.method_2657() & TargetMask.field_3075) !== 0) {
        const var4 = (
            method_5246 as ((arg0: typeof var1, arg1: typeof field_6837, arg2: typeof field_6838, arg3: number) => number) &
                typeof method_5246
        )(var1, field_6837, field_6838, 4);
        let var5 = -1;
        let var6 = -1;
        if (var4 > 0) {
            const var7 = field_6837[0] + (field_6838[0] - field_6837[0]) * var4;
            const var8 = field_6837[2] + (field_6838[2] - field_6837[2]) * var4;
            const var9 = (
                field_6779.method_1784() as (
                    | { method_1629: () => { method_1393: () => unknown } }
                    | { method_1629: () => { method_1724: () => unknown } }
                    | { method_1629: () => { method_1811: () => unknown; method_1813: () => unknown; method_1810: () => unknown } }
                    | { method_2196: () => boolean }
                    | { method_1629: () => { method_1811: () => unknown } }
                ) & { method_1629: () => unknown }
            ).method_1629();
            var5 = Math.floor(
                (var7 + (((var9 as { method_1724: () => number }).method_1724() - 1) * MapConstants.field_101) / 2) / MapConstants.field_101
            );
            var6 = Math.floor(
                (var8 + (((var9 as { method_1724: () => number }).method_1724() - 1) * MapConstants.field_101) / 2) / MapConstants.field_101
            );
        }
        if (var5 !== -1 && var6 !== -1) {
            if (field_6779.interfaceManager.method_2656() && (field_6779.interfaceManager.method_2657() & TargetMask.field_3075) !== 0) {
                const var10 = field_6779.interfaceManager;
                const var11 = var10.method_1781().method_2902(var10.method_2796(), var10.method_2797() as number);
                if (var11 === null) {
                    var10.method_3188();
                } else {
                    (
                        method_5251 as ((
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
                            typeof method_5251
                    )(
                        var10.method_3513() as string | null,
                        ' -> ',
                        var10.method_3517(),
                        MiniMenuAction.field_3221,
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
                method_5245(var5, var6, MiniMenuActionType.field_1405);
            }
        }
    }
    field_6840.length = 0;
    var1.method_3715(arg0, arg3 - arg1, field_6840);
    if (field_6840.length > 0) {
        (field_6840.sort as ((arg0: typeof method_5244) => unknown[]) & typeof field_6840.sort)(method_5244);
    }
    const var12 = (
        (
            field_6779.method_1784() as (
                | { method_1629: () => { method_1393: () => unknown } }
                | { method_1629: () => { method_1724: () => unknown } }
                | { method_1629: () => { method_1811: () => unknown; method_1813: () => unknown; method_1810: () => unknown } }
                | { method_2196: () => boolean }
                | { method_1629: () => { method_1811: () => unknown } }
            ) & { method_1629: () => { method_1393: () => unknown } }
        ).method_1629() as ({ method_1393: () => unknown } | { method_1724: () => unknown } | { method_1811: () => unknown }) & {
            method_1393: () => unknown;
        }
    ).method_1393();
    for (let var13 = 0; var13 < field_6840.length; var13++) {
        const var14 = field_6840[var13];
        const var15 = (var14 as { method_165: () => number }).method_165();
        const var16 = (var14 as { method_1393: () => unknown }).method_1393();
        if (var15 === EntityType.field_1611) {
            method_5248(
                var14 as
                    | {
                          // 789 obf: bootstrap._nuo
                          method_3610: () =>
                              | { method_1942: () => unknown; method_2697: () => string[]; method_2699: (arg0: number) => number }
                              | { method_3642: () => number };

                          // 789 obf: bootstrap._ihc
                          getDisplayName: () => string;

                          // 789 obf: bootstrap._nut
                          method_3611: () => unknown;

                          // 789 obf: bootstrap._fsp
                          method_1266: () => { method_1795: () => { method_533: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 789 obf: bootstrap._igq
                          method_1712: () => unknown;
                      }
                    | undefined,
                var16,
                var12,
                false
            );
        } else if (var15 === EntityType.field_1665) {
            method_5247(
                var14 as
                    | {
                          // 789 obf: bootstrap._fsp
                          method_1266: () => { method_1795: () => { method_533: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 789 obf: bootstrap._vkc
                          method_1720: (arg0: boolean) => string;

                          // 789 obf: bootstrap._ulj
                          method_1811: () => number;

                          // 789 obf: bootstrap._ull
                          method_1812: () => number;

                          // 789 obf: bootstrap._igq
                          method_1712: () => number | boolean;

                          // 789 obf: bootstrap._ulp
                          method_1814: () => unknown;

                          // 789 obf: bootstrap._uln
                          method_1813: () => number;

                          // 789 obf: bootstrap._ktu
                          method_1810: () => number;

                          // 789 obf: bootstrap._ulf
                          method_1728: () => unknown;
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_1666) {
            method_5250(
                var14 as
                    | {
                          // 789 obf: bootstrap._fsp
                          method_1266: () => { method_1795: () => { method_533: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 789 obf: bootstrap._blb
                          method_527: () => number;

                          // 789 obf: bootstrap._hsp
                          method_2398: (arg0: number) => { field_3712: number };

                          // 789 obf: bootstrap._hso
                          method_3369: () => { field_117: number[] };
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_1664 || var15 === EntityType.field_1673) {
            method_5249(
                var14 as
                    | {
                          // 789 obf: bootstrap._duu
                          method_2878: () => { getName: () => string; method_2697: () => string[]; method_2699: (arg0: number) => number };

                          // 789 obf: bootstrap._duw
                          method_2063: () => { method_741: () => number };

                          // 789 obf: bootstrap._fsp
                          method_1266: () => { method_1795: () => { method_533: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 789 obf: bootstrap._dux
                          method_2879: () => { x: number; field_118: number };
                      }
                    | undefined,
                var16,
                var12
            );
        }
    }
};
// 789 obf: bootstrap.buf.y
const method_5267 = MiniMenu.method_3411;

// 789 obf: bootstrap.buf.o
method_5244 = (arg0, arg1): number => {
    return arg0.method_1266().method_1953() - arg1.method_1266().method_1953();
};

// 789 obf: bootstrap.buf._cfy
MiniMenu.method_2654 = (arg0: number, arg1: number, arg2: number): void => {
    (
        method_5251 as ((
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
            typeof method_5251
    )(field_6834, '', field_6835, MiniMenuAction.field_1424, -1, arg2, arg0, arg1, true, false, (arg0 << 16) | arg1, false, null);
};
// 789 obf: bootstrap.buf.u
method_5245 = MiniMenu.method_2654;
// 789 obf: bootstrap.buf.aH
const field_6841 = 0.001;
// 789 obf: bootstrap.buf.ap
const field_6842 = new Float32Array(3);
const field_6843 = new Float32Array(3);

// 789 obf: bootstrap.buf.am
method_5246 = (arg0, arg1: Float32Array, arg2: Float32Array, arg3: number): number => {
    const var1 = (
        vec3.method_370 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof field_6839) => number[]) & typeof vec3.method_370
    )(arg2, arg1, field_6839);
    const var2 = (
        (
            field_6779.method_1784() as (
                | { method_1629: () => { method_1393: () => unknown } }
                | { method_1629: () => { method_1724: () => unknown } }
                | { method_1629: () => { method_1811: () => unknown; method_1813: () => unknown; method_1810: () => unknown } }
                | { method_2196: () => boolean }
                | { method_1629: () => { method_1811: () => unknown } }
            ) & { method_1629: () => { method_1393: () => unknown } }
        ).method_1629() as ({ method_1393: () => unknown } | { method_1724: () => unknown } | { method_1811: () => unknown }) & {
            method_1393: () => number;
        }
    ).method_1393();
    const var3 = arg0.method_1436();
    const var4 = arg0.method_1438();
    for (let var5 = 0; var5 < 1 + field_6841 * arg3; var5 += field_6841 * arg3) {
        (vec3.scale as ((arg0: typeof var1, arg1: number, arg2: typeof field_6842) => number[]) & typeof vec3.scale)(
            var1,
            var5,
            field_6842
        );
        (vec3.add as ((arg0: typeof field_6842, arg1_2: typeof arg1, arg2: typeof field_6842) => unknown[]) & typeof vec3.add)(
            field_6842,
            arg1,
            field_6842
        );
        let var6 = var2;
        if ((var6 as number) < 3) {
            if (var3.method_1437(Math.floor(field_6842[0] / MapConstants.field_101), Math.floor(field_6842[2] / MapConstants.field_101))) {
                (var6 as number)++;
            }
        }
        const var7 = (
            var4.method_1439 as ((arg0: typeof var6, arg1: number, arg2: number, arg3: boolean) => number) & typeof var4.method_1439
        )(var6, field_6842[0], field_6842[2], true);
        if (var7 > field_6842[1]) {
            if (arg3 === 1) {
                return var5;
            } else {
                if (var5 > 0) {
                    var5 -= field_6841 * arg3;
                }
                return var5 + method_5246(arg0, field_6843, field_6842, arg3 - 1) * field_6841 * arg3;
            }
        }
        vec3.set(field_6842, field_6843);
    }
    return -1;
};

// 789 obf: bootstrap.buf.aI
method_5247 = (
    arg0:
        | {
              // 789 obf: bootstrap._fsp
              method_1266: () => { method_1795: () => { method_533: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 789 obf: bootstrap._vkc
              method_1720: (arg0: boolean) => string;

              // 789 obf: bootstrap._ulj
              method_1811: () => number;

              // 789 obf: bootstrap._ull
              method_1812: () => number;

              // 789 obf: bootstrap._igq
              method_1712: () => number | boolean;

              // 789 obf: bootstrap._ulp
              method_1814: () => unknown;

              // 789 obf: bootstrap._uln
              method_1813: () => number;

              // 789 obf: bootstrap._ktu
              method_1810: () => number;

              // 789 obf: bootstrap._ulf
              method_1728: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    if (field_6795 >= field_6781) {
        return;
    }
    const var1 = arg0!.method_1266().method_1795();
    if (var1 !== undefined && !var1.method_533(field_6837, field_6838)) {
        return;
    }
    const var2 = (
        field_6779.method_1784() as (
            | { method_1629: () => { method_1393: () => unknown } }
            | { method_1629: () => { method_1724: () => unknown } }
            | { method_1629: () => { method_1811: () => unknown; method_1813: () => unknown; method_1810: () => unknown } }
            | { method_2196: () => boolean }
            | { method_1629: () => { method_1811: () => unknown } }
        ) & { method_1629: () => unknown }
    ).method_1629();
    const var3 = (var2 as { method_1811: () => number }).method_1811();
    let var4 = arg0!.method_1720(true);
    const var5 = arg0!.method_1811();
    const var6 = arg0!.method_1812();
    if (arg0 === var2) {
        if (field_6779.interfaceManager.method_2656()) {
            if ((field_6779.interfaceManager.method_2657() & TargetMask.field_2908) !== 0) {
                (
                    method_5251 as ((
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
                        typeof method_5251
                )(
                    field_6779.interfaceManager.method_3513() as string | null,
                    field_6779.interfaceManager.method_3515() + ' -> <col=ffffff>' + field_6788,
                    field_6779.interfaceManager.method_3517(),
                    MiniMenuAction.field_3201,
                    -1,
                    0,
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_1712(),
                    false,
                    null
                );
            }
        }
        return;
    }
    if (arg0!.method_1814() === 0) {
        let var7 = true;
        if ((var2 as { method_1813: () => number }).method_1813() !== -1 && arg0!.method_1813() !== -1) {
            if (Math.abs((var2 as { method_1813: () => number }).method_1813() - arg0!.method_1813()) > Math.min((var2 as { method_1813: () => number }).method_1813(), arg0!.method_1813())) {
                var7 = false;
            }
        }
        if (var5 >= var6) {
            var4 += (var7 ? method_5268(var5, var3) : '') + ' (' + field_6787 + var5 + ')';
        } else {
            var4 += (var7 ? method_5268(var5, var3) : '') + ' (' + field_6787 + var5 + '+' + (var6 - var5) + ')';
        }
    } else if (arg0!.method_1814() !== -1) {
        var4 += ' (' + field_6790 + arg0!.method_1814() + ')';
    }

    if (arg1 !== arg2) {
        return;
    }
    if (field_6779.interfaceManager.method_2656()) {
        const var8 = field_6779.interfaceManager.method_3512();
        const var9 = var8 !== -1 ? field_6779.field_1523.method_1493(Js5ConfigGroup_.field_491.field_480, var8) : null;
        if ((field_6779.interfaceManager.method_2657() & TargetMask.field_1665) !== 0 && (var9 === null || (globalThis as typeof globalThis & { field_3383: { getParam: (arg0: number, arg1: unknown) => unknown } }).field_3383.getParam(var8, (var9 as typeof var9 & { method_2393: () => unknown }).method_2393()) !== (var9 as typeof var9 & { method_2393: () => unknown }).method_2393())) {
            (
                method_5251 as ((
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
                    typeof method_5251
            )(
                field_6779.interfaceManager.method_3513() as string | null,
                field_6779.interfaceManager.method_3515() + ' -> <col=ffffff>' + var4,
                field_6779.interfaceManager.method_3517(),
                MiniMenuAction.field_3200,
                -1,
                arg0!.method_1712(),
                0,
                0,
                true,
                false,
                arg0!.method_1712(),
                false,
                null
            );
        }
    }
    const var10 = (
        field_6779.method_1784() as (
            | { method_1629: () => { method_1393: () => unknown } }
            | { method_1629: () => { method_1724: () => unknown } }
            | { method_1629: () => { method_1811: () => unknown; method_1813: () => unknown; method_1810: () => unknown } }
            | { method_2196: () => boolean }
            | { method_1629: () => { method_1811: () => unknown } }
        ) & { method_2196: () => unknown }
    ).method_2196();
    if (arg1 === arg2) {
        for (let var11 = field_6829 - 1; var11 >= 0; var11--) {
            if (field_6831[var11] !== undefined && field_6831[var11] !== null) {
                let var12 = 0;
                if (field_6831[var11] === field_6789) {
                    if (var10 && var5 > var3) {
                        var12 = 10;
                    }
                    if ((var2 as { method_1810: () => number }).method_1810() !== 0 && arg0!.method_1810() !== 0) {
                        if ((var2 as { method_1810: () => unknown }).method_1810() === arg0!.method_1810()) {
                            var12 = 10;
                        } else {
                            var12 = 0;
                        }
                    } else if (arg0!.method_1728()) {
                        var12 = 10;
                    }
                } else if (field_6833[var11]) {
                    var12 = 10;
                }

                (
                    method_5251 as ((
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
                        typeof method_5251
                )(
                    field_6831[var11],
                    '<col=ffffff>' + var4,
                    field_6832[var11],
                    field_6830[var11 + var12],
                    -1,
                    arg0!.method_1712(),
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_1712(),
                    false,
                    null
                );
            }
        }
    } else {
        (
            method_5251 as ((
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
                typeof method_5251
        )('<col=cccccc>' + var4, '', -2, -1, arg0!.method_1712() as number, 0, 0, true, false, arg0!.method_1712(), false, null);
    }
    if (arg1 === arg2) {
        for (let var13 = 0; var13 < field_6795; var13++) {
            if ((field_6796[var13].method_3576() as number | typeof MiniMenuAction.field_1424) === MiniMenuAction.field_1424) {
                field_6796[var13].method_3663('<col=ffffff>' + var4);
                break;
            }
        }
    }
};

// 789 obf: bootstrap.buf.K
const method_5268 = (arg0: number, arg1: number): string => {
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

// 789 obf: bootstrap.buf.r
method_5248 = (
    arg0:
        | {
              // 789 obf: bootstrap._nuo
              method_3610: () =>
                  | { method_1942: () => unknown; method_2697: () => string[]; method_2699: (arg0: number) => number }
                  | { method_3642: () => number };

              // 789 obf: bootstrap._ihc
              getDisplayName: () => string;

              // 789 obf: bootstrap._nut
              method_3611: () => unknown;

              // 789 obf: bootstrap._fsp
              method_1266: () => { method_1795: () => { method_533: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 789 obf: bootstrap._igq
              method_1712: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => {
    let var1: typeof MiniMenuAction.field_3195 | undefined;

    if (field_6795 >= field_6781) {
        return;
    }
    const var2 = arg0!.method_3610();
    if (var2 === null || var2 === undefined) {
        return;
    }
    let var3 = arg0!.getDisplayName();
    if (!(var2 as typeof var2 & { method_1942: () => unknown }).method_1942()) {
        return;
    }
    const var4 = arg0!.method_3611();
    if (var4 !== 0) {
        const var5 = (
            (
                field_6779.method_1784() as (
                    | { method_1629: () => { method_1393: () => unknown } }
                    | { method_1629: () => { method_1724: () => unknown } }
                    | { method_1629: () => { method_1811: () => unknown; method_1813: () => unknown; method_1810: () => unknown } }
                    | { method_2196: () => boolean }
                    | { method_1629: () => { method_1811: () => unknown } }
                ) & { method_1629: () => { method_1811: () => unknown } }
            ).method_1629() as ({ method_1393: () => unknown } | { method_1724: () => unknown } | { method_1811: () => unknown }) & {
                method_1811: () => unknown;
            }
        ).method_1811();
        var3 +=
            (method_5268 as ((arg0: number, arg1: typeof var5) => string) & typeof method_5268)(var4 as number, var5) +
            ' (' +
            field_6787 +
            var4 +
            ')';
    }
    const var6 = (method_5263 as ((arg0: typeof var2) => unknown[] | null) & typeof method_5263)(var2);
    if (arg1 !== arg2) {
        return;
    }
    const var7 = arg0!.method_1266().method_1795();
    if (var7 !== undefined && !var7.method_533(field_6837, field_6838)) {
        return;
    }
    if (field_6779.interfaceManager.method_2656()) {
        const var8 = field_6779.interfaceManager.method_3512();
        const var9 = var8 !== -1 ? field_6779.field_1523.method_1493(Js5ConfigGroup_.field_491.field_480, var8) : null;
        if ((field_6779.interfaceManager.method_2657() & TargetMask.field_1611) !== 0 && (var9 === null || (globalThis as typeof globalThis & { field_3383: { getParam: (arg0: number, arg1: unknown) => unknown } }).field_3383.getParam(var8, (var9 as typeof var9 & { method_2393: () => unknown }).method_2393()) !== (var9 as typeof var9 & { method_2393: () => unknown }).method_2393())) {
            (
                method_5251 as ((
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
                    typeof method_5251
            )(
                field_6779.interfaceManager.method_3513() as string | null,
                field_6779.interfaceManager.method_3515() + ' -> <col=ffff00>' + var3,
                field_6779.interfaceManager.method_3517(),
                MiniMenuAction.field_3194,
                -1,
                arg0!.method_1712(),
                0,
                0,
                true,
                false,
                arg0!.method_1712(),
                false,
                var6,
                arg3
            );
        }
    } else {
        const var10 = (var2 as typeof var2 & { method_2697: () => unknown }).method_2697();
        if (var10 === null) {
            return;
        }
        for (let var11 = (var10 as typeof var10 & { length: number }).length - 1; var11 >= 0; var11--) {
            if ((var10 as typeof var10 & unknown[])[var11] === undefined || (var10 as typeof var10 & unknown[])[var11] === null) {
                continue;
            }

            if (var11 === 0) {
                var1 = MiniMenuAction.field_3195;
            } else if (var11 === 1) {
                var1 = MiniMenuAction.field_3196;
            } else if (var11 === 2) {
                var1 = MiniMenuAction.field_3197;
            } else if (var11 === 3) {
                var1 = MiniMenuAction.field_3198;
            } else if (var11 === 4) {
                var1 = MiniMenuAction.field_3199;
            } else if (var11 === 5) {
                var1 = MiniMenuAction.field_3224;
            }

            if ((arg0!.method_3610() as (| { method_1942: () => unknown; method_2697: () => string[]; method_2699: (arg0: number) => number } | { method_3642: () => number }) & { method_3642: () => number }).method_3642() === 1 && ((var10 as typeof var10 & string[])[var11] === LocalisedText.field_2892[field_6779.clientParameters.field_2498.value.id] || (var10 as typeof var10 & string[])[var11] === LocalisedText.field_2891[field_6779.clientParameters.field_2498.value.id]) && (arg0!.method_3611() as number) > (((field_6779.method_1784() as (| { method_1629: () => { method_1393: () => unknown } } | { method_1629: () => { method_1724: () => unknown } } | { method_1629: () => { method_1811: () => unknown; method_1813: () => unknown; method_1810: () => unknown; }; } | { method_2196: () => boolean } | { method_1629: () => { method_1811: () => unknown } }) & { method_1629: () => { method_1811: () => unknown } }).method_1629() as ({ method_1393: () => unknown } | { method_1724: () => unknown } | { method_1811: () => unknown }) & { method_1811: () => number }).method_1811() as number)) {
                var1 = (var1 as { id: number; type: 4 } & { field_3248: { id: number; type: 4 } }).field_3248;
            }
            let var12 = (var2 as typeof var2 & { method_2699: (arg0: number) => number }).method_2699(var11);
            if (var12 === -1) {
                var12 = field_6779.interfaceManager.method_3519();
            }
            (
                method_5251 as ((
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
                    typeof method_5251
            )(
                (var10 as typeof var10 & (string | null)[])[var11],
                '<col=ffff00>' + var3,
                var12,
                var1,
                -1,
                arg0!.method_1712(),
                0,
                0,
                true,
                false,
                arg0!.method_1712(),
                false,
                var6,
                arg3
            );
        }
    }
};

// 789 obf: bootstrap.buf.O
method_5249 = (
    arg0:
        | {
              // 789 obf: bootstrap._duu
              method_2878: () => { getName: () => string; method_2697: () => string[]; method_2699: (arg0: number) => number };

              // 789 obf: bootstrap._duw
              method_2063: () => { method_741: () => number };

              // 789 obf: bootstrap._fsp
              method_1266: () => { method_1795: () => { method_533: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 789 obf: bootstrap._dux
              method_2879: () => { x: number; field_118: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: typeof MiniMenuAction.field_3190 | undefined;

    const var2 = arg0!.method_2878();
    const var3 = arg0!.method_2063();
    if (arg1 !== arg2) {
        return;
    }
    const var4 = arg0!.method_1266().method_1795();
    if (var4 !== undefined && !var4.method_533(field_6837, field_6838)) {
        return;
    }
    const var5 = arg0!.method_2879();
    const var6 = (method_5263 as ((arg0: typeof var2) => unknown[] | null) & typeof method_5263)(var2);
    if (field_6779.interfaceManager.method_2656()) {
        const var7 = field_6779.interfaceManager.method_3512();
        const var8 = var7 !== -1 ? field_6779.field_1523.method_1493(Js5ConfigGroup_.field_491.field_480, var7) : null;
        if ((field_6779.interfaceManager.method_2657() & TargetMask.field_1664) !== 0 && (var8 === null || (globalThis as typeof globalThis & { field_3383: { getParam: (arg0: number, arg1: unknown) => unknown } }).field_3383.getParam(var7, (var8 as typeof var8 & { method_2393: () => unknown }).method_2393()) !== (var8 as typeof var8 & { method_2393: () => unknown }).method_2393())) {
            (
                method_5251 as ((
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
                    typeof method_5251
            )(
                field_6779.interfaceManager.method_3513() as string | null,
                field_6779.interfaceManager.method_3515() + ' -> <col=00ffff>' + var2.getName(),
                field_6779.interfaceManager.method_3517(),
                MiniMenuAction.field_3189,
                -1,
                var3.method_741(),
                var5.x,
                var5.field_118,
                true,
                false,
                (var5.x << 16) | var5.field_118,
                false,
                var6
            );
        }
    } else {
        const var9 = var2.method_2697();
        if (var9 === null) {
            return;
        }
        for (let var10 = var9.length - 1; var10 >= 0; var10--) {
            if (var9[var10] === undefined || var9[var10] === null) {
                continue;
            }

            if (var10 === 0) {
                var1 = MiniMenuAction.field_3190;
            } else if (var10 === 1) {
                var1 = MiniMenuAction.field_3191;
            } else if (var10 === 2) {
                var1 = MiniMenuAction.field_3192;
            } else if (var10 === 3) {
                var1 = MiniMenuAction.field_3193;
            } else if (var10 === 4) {
                var1 = MiniMenuAction.field_3222;
            } else if (var10 === 5) {
                var1 = MiniMenuAction.field_3223;
            }

            let var11 = var2.method_2699(var10);
            if (var11 === -1) {
                var11 = field_6779.interfaceManager.method_3519();
            }
            (
                method_5251 as ((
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
                    typeof method_5251
            )(
                var9[var10],
                '<col=00ffff>' + var2.getName(),
                var11,
                var1,
                -1,
                var3.method_741(),
                var5.x,
                var5.field_118,
                true,
                false,
                (var5.x << 16) | var5.field_118,
                false,
                var6
            );
        }
    }
};

// 789 obf: bootstrap.buf.W
method_5250 = (
    arg0:
        | {
              // 789 obf: bootstrap._fsp
              method_1266: () => { method_1795: () => { method_533: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 789 obf: bootstrap._blb
              method_527: () => number;

              // 789 obf: bootstrap._hsp
              method_2398: (arg0: number) => { field_3712: number };

              // 789 obf: bootstrap._hso
              method_3369: () => { field_117: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: {
        // 789 obf: bootstrap.toString
        toString: (arg0: number) => string;
    };
    let var2: typeof MiniMenuAction.field_3203 | undefined;

    if (arg1 !== arg2) {
        return;
    }
    const var3 = arg0!.method_1266().method_1795();
    if (var3 !== undefined && !var3.method_533(field_6837, field_6838)) {
        return;
    }
    for (let var4 = arg0!.method_527() - 1; var4 >= 0; var4--) {
        const var5 = arg0!.method_2398(var4);
        const var6 = field_6779.field_1523.method_1493(Js5ConfigGroup_.field_490.field_480, var5.field_3712);
        if (var6 === null) {
            return;
        }
        const var7 = field_6779.field_1482.method_2372();

        if ((var6 as typeof var6 & { method_2386: () => unknown }).method_2386()) {
            var1 = (
                var6 as typeof var6 & {
                    method_2387: () => {
                        // 789 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_2387();
        } else if ((var6 as typeof var6 & { isMembers: () => unknown }).isMembers()) {
            var1 = var7.method_2373()!;
        } else {
            var1 = var7.method_2374()!;
        }

        const var8 = method_5263(
            var6 as {
                // 789 obf: bootstrap._kto
                method_2700: () => unknown[];
            }
        );
        const var9 = field_6779.interfaceManager;
        if (arg1 == arg2) {
            const var10 = Math.floor(arg0!.method_3369().field_117[0] / MapConstants.field_101);
            const var11 = Math.floor(arg0!.method_3369().field_117[2] / MapConstants.field_101);
            if (var9.method_2656()) {
                let var12: {
                    // 789 obf: bootstrap._xh
                    method_2393: () => unknown;

                    // 789 obf: bootstrap.getDefaultInt
                    getDefaultInt: () => unknown;
                } | null = null;
                if (var9.method_3512() !== -1) {
                    var12 = field_6779.field_1523.method_1493(Js5ConfigGroup_.field_491.field_480, var9.getTargetParam()) as {
                        // 789 obf: bootstrap._xh
                        method_2393: () => unknown;

                        // 789 obf: bootstrap.getDefaultInt
                        getDefaultInt: () => unknown;
                    } | null;
                }
                if ((var9.method_2657() & TargetMask.field_1666) !== 0 && (var12 === null || (var6 as typeof var6 & { getParam: (arg0: unknown, arg1: unknown) => unknown }).getParam(var9.getTargetParam(), var12.method_2393()) !== var12.getDefaultInt())) {
                    (
                        method_5251 as ((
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
                            typeof method_5251
                    )(
                        var9.method_3513() as string | null,
                        var9.method_3515() +
                            ' -> <col=' +
                            var1.toString(16) +
                            '> ' +
                            (var6 as typeof var6 & { getName: () => string }).getName(),
                        var9.method_3517(),
                        MiniMenuAction.field_3202,
                        -1,
                        var5.field_3712,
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
            const var13 = (var6 as typeof var6 & { method_2388: () => unknown }).method_2388();
            for (let var14 = (var13 as { length: number }).length - 1; var14 >= 0; var14--) {
                if ((var13 as unknown[])[var14] !== null) {
                    let var15 = var9.method_3519();
                    if (var14 == 0) {
                        var2 = MiniMenuAction.field_3203;
                    } else if (var14 == 1) {
                        var2 = MiniMenuAction.field_3204;
                    } else if (var14 == 2) {
                        var2 = MiniMenuAction.field_3205;
                    } else if (var14 == 3) {
                        var2 = MiniMenuAction.field_3206;
                    } else if (var14 == 4) {
                        var2 = MiniMenuAction.field_3207;
                    } else if (var14 == 5) {
                        var2 = MiniMenuAction.field_3225;
                    }

                    const var16 = (var6 as typeof var6 & { method_2699: (arg0: number) => number }).method_2699(var14);
                    if (var16 !== -1) {
                        var15 = var16;
                    }
                    (
                        method_5251 as ((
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
                            typeof method_5251
                    )(
                        (var13 as (string | null)[])[var14],
                        '<col=' + var1.toString(16) + '>' + (var6 as typeof var6 & { getName: () => string }).getName(),
                        var15,
                        var2,
                        -1,
                        var5.field_3712,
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

// 789 obf: bootstrap.buf.n
method_5251 = (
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
    if (field_6791 || field_6795 >= field_6780) {
        return;
    }
    if (arg2 === -1) {
        arg2 = field_6779.interfaceManager.method_3518();
    }
    if (arg12 !== null && arg12 !== undefined) {
        for (let var1 = 0; var1 < arg12.length; var1++) {
            method_5261(arg12[var1]);
        }
    }
    const var2 = (
        MiniMenuEntry as ((arg0: {
            field_3914: string | null;
            field_3913: string;
            field_3915: number;
            field_3916: number;
            field_4215: number;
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
        field_4215: arg3,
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
    (method_5252 as ((arg0: typeof var2, arg1: typeof arg13) => void) & typeof method_5252)(var2, arg13);
};

// 789 obf: bootstrap.buf.aV
method_5252 = (arg0, arg1?: boolean): void => {
    if (arg1) {
        field_6798[field_6797++] = arg0;
    } else {
        field_6796[field_6795++] = arg0;
    }
    let var1: MiniMenuGroup | undefined = undefined;
    if (!arg0.method_3662() && arg0.method_3195() !== '') {
        const var2 = arg0.method_3661();
        const var3 = field_6804[var2];
        if (var3 !== undefined) {
            var1 = var3[arg0.method_3195() as number];
            if (var1 === undefined) {
                var3[arg0.method_3195() as number] = new MiniMenuGroup(arg0.method_3195());
                var1 = field_6804[var2][arg0.method_3195() as number];
            }
        } else {
            var1 = new MiniMenuGroup(arg0.method_3195());
            (field_6804[var2] as (MiniMenuGroup | undefined)[] | Record<number, MiniMenuGroup | undefined>) = {};
            field_6804[var2][arg0.method_3195() as number] = var1;
        }
    } else {
        var1 = new MiniMenuGroup(arg0.method_3195());
    }
    if ((var1!.method_519 as ((arg0_2: typeof arg0) => boolean) & typeof MiniMenuGroup.prototype.method_519)(arg0)) {
        method_5269(var1);
    }
};

// 789 obf: bootstrap.buf.aP
const method_5269 = (arg0: MiniMenuGroup | undefined): void => {
    let var1 = false;
    if ((arg0 as typeof arg0 & { field_728: unknown }).field_728 !== undefined) {
        (field_6805.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6805.unlink)(arg0);
    }
    for (let var2 = field_6805.method_150(); var2 !== null; var2 = field_6805.method_151()) {
        if (MiniMenuPriority.method_3574((arg0!.method_1223() as number & { id: number }).id, (var2 as typeof var2 & { method_1223: () => { id: number } }).method_1223().id)) {
            (field_6805.method_581 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof field_6805.method_581)(arg0, var2);
            var1 = true;
            break;
        }
    }
    if (!var1) {
        (field_6805.method_580 as ((arg0_2: typeof arg0) => void) & typeof field_6805.method_580)(arg0);
    }
    field_6803 = field_6805.method_527();
};

// 789 obf: bootstrap.buf._chi
MiniMenu.method_3960 = (arg0: number): boolean => {
    for (let var1 = 0; var1 < field_6795; var1++) {
        const var2 = field_6796[var1];
        if ((var2.method_3576() as number & { type: number }).type === MiniMenuActionType.field_1611 && var2.method_1072() === arg0) {
            return true;
        }
    }
    return false;
};

// 789 obf: bootstrap.buf._it
Object.defineProperty(MiniMenu, 'mainDraw', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        (field_6824.mainDraw as ((arg0: unknown) => ReturnType<typeof field_6824.mainDraw>) & typeof field_6824.mainDraw)(
            field_6779.field_259.field_928
        );
        if (!field_6791) {
            return;
        }
        if (field_6797 > 0) {
            field_6827!.method_3832(field_6807, field_6808, field_6809, field_6810, field_6798, field_6797, false);
        } else {
            field_6827!.method_3832(
                field_6807,
                field_6808,
                field_6809,
                field_6810,
                field_6796,
                field_6795,
                field_6792,
                field_6811,
                field_6812,
                field_6813,
                field_6814,
                field_6793,
                field_6805,
                field_6803
            );
        }
    }
});
// 789 obf: bootstrap.buf.V
const method_5270 = MiniMenu.mainDraw;

// 789 obf: bootstrap.buf._chj
MiniMenu.method_3834 = () => {
    if (!field_6791) {
        return;
    }
    method_5237();
    let var1 = field_6807 + field_6809 / 2;
    if (field_6807 + field_6809 > field_6779.field_259.getCanvasWidth()) {
        var1 = field_6779.field_259.getCanvasWidth() - field_6809;
    }
    if (var1 < 0) {
        var1 = 0;
    }
    method_5236({ x: var1, y: field_6808 });
};
// 789 obf: bootstrap.buf.a1
const method_5271 = MiniMenu.method_3834;

// 789 obf: bootstrap.buf._chk
MiniMenu.method_3544 = (arg0: unknown, arg1: number): boolean => {
    const var1 = field_6779.interfaceManager.method_1781();
    if (!field_6791 || var1 === undefined) {
        return false;
    }
    const var2 = var1.method_2902(arg0, arg1);
    if (var2 === null) {
        return false;
    }
    if (arg1 !== -1 || (var2.method_1072 as () => number)() !== ComponentType.field_2245) {
        for (let var3 = 0; var3 < field_6795; var3++) {
            const var4:
                | {
                      // 789 obf: bootstrap._pty
                      method_2799: () => number;

                      // 789 obf: bootstrap._pua
                      method_2804: () => unknown;

                      // 789 obf: bootstrap._ptt
                      method_3576: () => { type: number };
                  }
                | {
                      method_3500: () => number;
                      method_3576: () => number;
                      method_3663: (arg0: string) => void;
                      method_1072: () => unknown;
                      method_2799: () => number;
                      method_2804: () => unknown;
                  } = field_6796[var3];
            if (var4.method_2799() === arg1 && var4.method_2804() === (var2.getParentLayerID as () => unknown)() && (var4.method_3576() as number & { type: number }).type === MiniMenuActionType.field_3070) {
                return true;
            }
        }
    } else {
        for (let var5 = 0; var5 < field_6795; var5++) {
            const var6:
                | {
                      // 789 obf: bootstrap._pty
                      method_2799: () => number;

                      // 789 obf: bootstrap._pua
                      method_2804: () => unknown;

                      // 789 obf: bootstrap._ptt
                      method_3576: () => { type: number };
                  }
                | {
                      method_3500: () => number;
                      method_3576: () => number;
                      method_3663: (arg0: string) => void;
                      method_1072: () => unknown;
                      method_2799: () => number;
                      method_2804: () => unknown;
                  } = field_6796[var5];
            if ((var6.method_3576() as number & { type: number }).type === MiniMenuActionType.field_3070) {
                let var7 = var1.getStaticComponent(var6.method_2804());
                while (var7 !== null && var7 !== undefined) {
                    if ((var7 as typeof var7 & { getParentLayerID: () => unknown }).getParentLayerID() === (var2.getParentLayerID as () => unknown)()) {
                        return true;
                    }
                    const var8 = var1.method_1789((var7 as typeof var7 & { getInterfaceID: () => unknown }).getInterfaceID(), false);
                    var7 = field_6779.interfaceManager.method_3529(
                        var7 as { getParentLayerID: () => unknown; getInterfaceID: () => unknown },
                        var8
                    );
                }
            }
        }
    }
    return false;
};
