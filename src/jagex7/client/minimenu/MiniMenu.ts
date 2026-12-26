import type { class_1 } from '../../unidentified/class_1';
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

// 822 obf: bootstrap.ts.au
let method_4974: (
    arg0:
        | {
              // 822 obf: bootstrap._qcp
              method_3683: () => { execute: (arg0: unknown) => void; type: number };

              // 822 obf: bootstrap._qcs
              method_3001: () => number;
          }
        | undefined,
    arg1: {
        // 822 obf: bootstrap.x
        x: number;
        // 822 obf: bootstrap.y
        y: number;
    }
) => void;
// 822 obf: bootstrap.ts.E
let method_4975: (arg0: {
    // 822 obf: bootstrap.x
    x: number;
    // 822 obf: bootstrap.y
    y: number;
}) => void;
// 822 obf: bootstrap.ts.T
let method_4976: () => void;
// 822 obf: bootstrap.ts.Y
let method_4977: () => void;
// 822 obf: bootstrap.ts.am
let field_6423: LRUCache;
// 822 obf: bootstrap.ts.Z
let method_4978: (
    arg0: {
        // 822 obf: bootstrap._qdj
        method_3532: () => unknown[];

        // 822 obf: bootstrap._qcy
        method_3533: () => unknown;

        // 822 obf: bootstrap._qco
        method_3647: () => string;

        // 822 obf: bootstrap._qcn
        method_3648: () => unknown;

        // 822 obf: bootstrap._qdd
        method_3649: () => unknown;
    },
    arg1: unknown
) => number;
// 822 obf: bootstrap.ts.O
let method_4979: () => boolean;
// 822 obf: bootstrap.ts.at
let method_4980: () => void;
// 822 obf: bootstrap.ts.ad
let method_4981: () => void;
// 822 obf: bootstrap.ts.k
let method_4982: (
    arg0: { method_2844: () => { method_2729: () => unknown }; method_2824: (arg0: number) => string },
    arg1: number
) => string | null;
// 822 obf: bootstrap.ts.q
let method_4983: (
    arg0: {
        // 822 obf: bootstrap._fvx
        method_1355: () => { method_1874: () => number };
    },
    arg1: {
        // 822 obf: bootstrap._fvx
        method_1355: () => { method_1874: () => number };
    }
) => number;
// 822 obf: bootstrap.ts.z
let method_4984: (arg0: number, arg1: number, arg2: number) => void;
// 822 obf: bootstrap.ts.al
let method_4985: (
    arg0: {
        method_1672: () => { method_1673: (arg0: number, arg1: number) => unknown };
        method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number
) => number;
// 822 obf: bootstrap.ts.aF
let method_4986: (
    arg0:
        | {
              // 822 obf: bootstrap._fvx
              method_1355: () => { method_1820: () => { method_631: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 822 obf: bootstrap._vzf
              method_1745: (arg0: boolean) => string;

              // 822 obf: bootstrap._vax
              method_1840: () => number;

              // 822 obf: bootstrap._vaz
              method_1841: () => number;

              // 822 obf: bootstrap._ilr
              method_1737: () => number;

              // 822 obf: bootstrap._vbd
              method_1843: () => unknown;

              // 822 obf: bootstrap._vbb
              method_1842: () => number;

              // 822 obf: bootstrap._vbe
              method_1844: () => { method_2449: () => boolean; method_2425: () => number; getName: () => string };

              // 822 obf: bootstrap._kyg
              method_1839: () => number;

              // 822 obf: bootstrap._vau
              method_1753: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 822 obf: bootstrap.ts.s
let method_4987: (
    arg0:
        | {
              // 822 obf: bootstrap._ocl
              method_2978: () =>
                  | { method_2006: () => unknown; method_2422: () => string[]; method_2423: (arg0: number) => number }
                  | { method_2424: () => number };

              // 822 obf: bootstrap._fif
              getDisplayName: () => string;

              // 822 obf: bootstrap._oct
              method_2425: () => unknown;

              // 822 obf: bootstrap._fvx
              method_1355: () => { method_1820: () => { method_631: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 822 obf: bootstrap._ilr
              method_1737: () => number;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => void;
// 822 obf: bootstrap.ts.N
let method_4988: (
    arg0:
        | {
              // 822 obf: bootstrap._dwo
              method_1959: () => { getName: () => string; method_2422: () => string[]; method_2423: (arg0: number) => number };

              // 822 obf: bootstrap._dwq
              method_1960: () => { method_681: () => number };

              // 822 obf: bootstrap._fvx
              method_1355: () => { method_1820: () => { method_631: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 822 obf: bootstrap._dwr
              method_1961: () => { x: number; field_1519: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 822 obf: bootstrap.ts.U
let method_4989: (
    arg0:
        | {
              // 822 obf: bootstrap._fvx
              method_1355: () => { method_1820: () => { method_631: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 822 obf: bootstrap._bln
              method_481: () => number;

              // 822 obf: bootstrap._hxc
              method_3697: (arg0: number) => { field_3757: number };

              // 822 obf: bootstrap._hxa
              method_2344: () => { field_1460: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 822 obf: bootstrap.ts.o
let method_4990: (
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
// 822 obf: bootstrap.ts.aW
let method_4991: (
    arg0: {
        method_3688: () => unknown;
        method_3648: () => unknown;
        method_3687: () => number;
        method_3314: () => number;
        method_3683: () => number;
        method_3689: (arg0: string) => void;
        method_24: () => unknown;
        method_3000: () => number;
        method_3005: () => unknown;
    },
    arg1?: boolean
) => void;

// 822 obf: bootstrap.ts.av
let field_6425: {
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2564: { value: { id: number } } };
    // 822 obf: bootstrap._coy
    interfaceManager: {
        method_2162: () => unknown;
        method_2163: () => unknown;
        method_2996: () => unknown;
        method_3359: () => void;
        method_3326: () => unknown;
        method_3328: () => unknown;
        method_3325: () => number;
        method_2819: (
            arg0:
                | {
                      method_2857: () => unknown;
                      getParam: (arg0: number, arg1: unknown) => unknown;
                      method_2822: () => unknown;
                      getStaticID: () => number;
                      method_1738: () => number;
                      method_2831: () => number;
                      method_2827: () => unknown;
                      method_2844: () => { method_2729: unknown };
                      method_2824: (arg0: number) => string;
                  }
                | { method_2844: () => { method_2729: unknown }; method_2824: (arg0: number) => string }
        ) => { method_2675: () => boolean } | { method_2669: () => unknown } | { method_2670: (arg0: number) => unknown };
        method_2997: () => number;
        method_3330: () => number;
        method_3353: (
            arg0: {
                method_2857: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_2822: () => unknown;
                getStaticID: () => number;
                method_1738: () => number;
                method_2831: () => number;
                method_2827: () => unknown;
                method_2844: () => { method_2729: unknown };
                method_2824: (arg0: number) => string;
            },
            arg1: number
        ) => number;
        method_3354: (arg0: {
            method_2857: () => unknown;
            getParam: (arg0: number, arg1: unknown) => unknown;
            method_2822: () => unknown;
            getStaticID: () => number;
            method_1738: () => number;
            method_2831: () => number;
            method_2827: () => unknown;
            method_2844: () => { method_2729: unknown };
            method_2824: (arg0: number) => string;
        }) => string;
        method_3335: () => number;
        method_3334: () => number;
        method_1806: () => {
            method_3218: (arg0: unknown, arg1: number) => { method_24: unknown; getParentLayerID: unknown };
            getStaticComponent: (arg0: unknown) => unknown;
            method_1814: (arg0: unknown, arg1: boolean) => unknown;
        };
        method_3351: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
        method_2994: () => unknown;
        method_2993: () => unknown;
        getTargetParam: () => unknown;
    };
    // 822 obf: bootstrap._bwx
    field_1612: {
        method_3027: () =>
            | { method_3014: () => unknown; method_3011: () => unknown; method_3012: () => unknown; method_3013: () => unknown }
            | { method_3015: () => unknown; method_3016: () => unknown };
        getGraphicsDefaults: () => { method_2330: () => unknown };
    };
    // 822 obf: bootstrap._bi
    field_236: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_844: unknown };

    // 822 obf: bootstrap._ckr
    method_2034: () => { method_1032: () => boolean };

    // 822 obf: bootstrap._ckb
    getMainState: () => number;
    // 822 obf: bootstrap._bj
    js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;

    // 822 obf: bootstrap._cke
    method_1809: () =>
        | { method_1608: () => { method_1630: () => unknown } }
        | { method_1608: () => { method_1749: () => unknown } }
        | { method_1608: () => { method_1840: () => unknown; method_1842: () => unknown; method_1839: () => unknown } }
        | { method_1608: () => { method_1840: () => unknown } }
        | { method_1933: () => boolean };
    // 822 obf: bootstrap._cla
    sceneManager: {
        method_1810: () => {
            method_1818: () => unknown;
            method_2215: () => unknown;
            method_3694: () => unknown;
            method_3695: (arg0: number, arg1: number, arg2: unknown[]) => void;
            method_1672: () => { method_1673: unknown };
            method_1674: () => { method_1675: unknown };
        };
    };
    // 822 obf: bootstrap._cov
    field_3364: { method_3696: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
};
// 822 obf: bootstrap.ts.n
const field_6426 = 500;
// 822 obf: bootstrap.ts.ax
const field_6427 = 400;
// 822 obf: bootstrap.ts.aK
let field_6428: string | undefined;

// 822 obf: bootstrap.ts.aJ
let field_6429: string;

// 822 obf: bootstrap.ts.aI
let field_6430: unknown;

// 822 obf: bootstrap.ts.aH
let field_6431: unknown;

// 822 obf: bootstrap.ts.aD
let field_6432: string | undefined;

// 822 obf: bootstrap.ts.aC
let field_6433: unknown;

// 822 obf: bootstrap.ts.aB
let field_6434: unknown;

// 822 obf: bootstrap.ts.aA
let field_6435: string | undefined;

// 822 obf: bootstrap.ts.az
let field_6436: unknown;

// 822 obf: bootstrap.ts.ab
let field_6437 = false;

// 822 obf: bootstrap.ts.ay
let field_6438 = false;
// 822 obf: bootstrap.ts.V
let field_6439:
    | {
          // 822 obf: bootstrap._nkx
          field_3741: LinkedList;

          // 822 obf: bootstrap._nlc
          method_3684: () => number;
      }
    | undefined = undefined;
// 822 obf: bootstrap.ts.e
let field_6440: MiniMenuEntry;
// 822 obf: bootstrap.ts.aN
let field_6441 = 0;

// Candidate method: _bg = init
// Candidate method: _bkr = reset

// 822 obf: bootstrap.ts.a4
// 822 obf: bootstrap.ts
export class MiniMenu {
    private constructor() {}

    // 822 obf: bootstrap.ts._ccu
    static field_2491: string = field_6428!;

    // 822 obf: bootstrap.ts._ccw
    static field_2361: unknown = field_6429;

    // 822 obf: bootstrap.ts._ccy
    static field_3758: unknown = field_6430;

    // 822 obf: bootstrap.ts._ccz
    static field_2492: unknown = field_6431;

    // 822 obf: bootstrap.ts._cdb
    static field_2374: string = field_6432!;

    // 822 obf: bootstrap.ts._cdc
    static field_2495: unknown = field_6433;

    // 822 obf: bootstrap.ts._cde
    static field_2506: unknown = field_6434;

    // 822 obf: bootstrap.ts._cdf
    static field_2490: string = field_6435!;

    // 822 obf: bootstrap.ts._cdg
    static field_2496: unknown = field_6436;

    // 822 obf: bootstrap.ts.isOpen
    static isOpen(): boolean {
        return field_6437;
    }

    // 822 obf: bootstrap.ts._pv
    static method_2454(): number {
        return field_6441;
    }

    // 822 obf: bootstrap.ts._cdh
    static method_3632(): number {
        return field_6449;
    }

    // 822 obf: bootstrap.ts._cdi
    static method_3698(): number {
        return field_6452;
    }

    // 822 obf: bootstrap.ts._cdj
    static method_3650(arg0: number): void {
        field_6452 = arg0;
    }

    // 822 obf: bootstrap.ts._cdk
    static method_3630(): { method_3532: () => unknown; method_790: () => string; method_3314: () => number } | undefined {
        return field_6461;
    }

    // 822 obf: bootstrap.ts._cdl
    static method_3631():
        | {
              method_3314: () => number;
              method_3683: () => number;
              method_3689: (arg0: string) => void;
              method_24: () => unknown;
              method_3000: () => number;
              method_3005: () => unknown;
          }
        | undefined {
        return field_6463;
    }

    // 822 obf: bootstrap.ts._cdn
    static method_3305(): unknown[] {
        return field_6464;
    }

    // 822 obf: bootstrap.ts._cdp
    static method_3634(): unknown {
        return field_6471;
    }

    // 822 obf: bootstrap.ts._cdr
    static method_3646(arg0: boolean): void {
        if (arg0) {
            field_6473 = field_6471 as
                | {
                      // 822 obf: bootstrap._zf
                      method_3545: () => number;

                      // 822 obf: bootstrap._yt
                      method_3537: () => number;

                      // 822 obf: bootstrap._yw
                      method_3539: () => number;

                      // 822 obf: bootstrap._yr
                      method_3536: () => number;

                      // 822 obf: bootstrap._zi
                      method_783: () => unknown;

                      // 822 obf: bootstrap._zc
                      method_3543: () => number;

                      // 822 obf: bootstrap._zm
                      method_3549: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3314: () => number;
                                    method_3683: () => number;
                                    method_3689: (arg0: string) => void;
                                    method_24: () => unknown;
                                    method_3000: () => number;
                                    method_3005: () => unknown;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3684: () => number;
                                    field_3741: { method_481: () => number; method_474: () => unknown; method_475: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        } else {
            field_6473 = field_6472 as
                | {
                      // 822 obf: bootstrap._zf
                      method_3545: () => number;

                      // 822 obf: bootstrap._yt
                      method_3537: () => number;

                      // 822 obf: bootstrap._yw
                      method_3539: () => number;

                      // 822 obf: bootstrap._yr
                      method_3536: () => number;

                      // 822 obf: bootstrap._zi
                      method_783: () => unknown;

                      // 822 obf: bootstrap._zc
                      method_3543: () => number;

                      // 822 obf: bootstrap._zm
                      method_3549: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3314: () => number;
                                    method_3683: () => number;
                                    method_3689: (arg0: string) => void;
                                    method_24: () => unknown;
                                    method_3000: () => number;
                                    method_3005: () => unknown;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3684: () => number;
                                    field_3741: { method_481: () => number; method_474: () => unknown; method_475: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 822 obf: bootstrap.ts._cds
    static method_3633(): void {
        const var1 = field_6473 === field_6471;
        field_6471 = (
            MiniMenuGroupRenderer as ((arg0: typeof field_6425) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
        )(field_6425);
        if (var1) {
            field_6473 = field_6471 as
                | {
                      // 822 obf: bootstrap._zf
                      method_3545: () => number;

                      // 822 obf: bootstrap._yt
                      method_3537: () => number;

                      // 822 obf: bootstrap._yw
                      method_3539: () => number;

                      // 822 obf: bootstrap._yr
                      method_3536: () => number;

                      // 822 obf: bootstrap._zi
                      method_783: () => unknown;

                      // 822 obf: bootstrap._zc
                      method_3543: () => number;

                      // 822 obf: bootstrap._zm
                      method_3549: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3314: () => number;
                                    method_3683: () => number;
                                    method_3689: (arg0: string) => void;
                                    method_24: () => unknown;
                                    method_3000: () => number;
                                    method_3005: () => unknown;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3684: () => number;
                                    field_3741: { method_481: () => number; method_474: () => unknown; method_475: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 822 obf: bootstrap.ts._cdu
    static field_3503: number;

    // 822 obf: bootstrap.ts._cdv
    static method_3404: (arg0: number, arg1: string, arg2: number, arg3: unknown) => void;

    // 822 obf: bootstrap.ts._cdw
    static method_3378: (arg0: string, arg1: number) => void;

    // 822 obf: bootstrap.ts._bg
    static method_1: (arg0: {
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_2564: { value: { id: number } } };
        // 822 obf: bootstrap._coy
        interfaceManager: {
            method_2162: () => unknown;
            method_2163: () => unknown;
            method_2996: () => unknown;
            method_3359: () => void;
            method_3326: () => unknown;
            method_3328: () => unknown;
            method_3325: () => number;
            method_2819: (
                arg0:
                    | {
                          method_2857: () => unknown;
                          getParam: (arg0: number, arg1: unknown) => unknown;
                          method_2822: () => unknown;
                          getStaticID: () => number;
                          method_1738: () => number;
                          method_2831: () => number;
                          method_2827: () => unknown;
                          method_2844: () => { method_2729: unknown };
                          method_2824: (arg0: number) => string;
                      }
                    | { method_2844: () => { method_2729: unknown }; method_2824: (arg0: number) => string }
            ) => { method_2675: () => boolean } | { method_2669: () => unknown } | { method_2670: (arg0: number) => unknown };
            method_2997: () => number;
            method_3330: () => number;
            method_3353: (
                arg0: {
                    method_2857: () => unknown;
                    getParam: (arg0: number, arg1: unknown) => unknown;
                    method_2822: () => unknown;
                    getStaticID: () => number;
                    method_1738: () => number;
                    method_2831: () => number;
                    method_2827: () => unknown;
                    method_2844: () => { method_2729: unknown };
                    method_2824: (arg0: number) => string;
                },
                arg1: number
            ) => number;
            method_3354: (arg0: {
                method_2857: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_2822: () => unknown;
                getStaticID: () => number;
                method_1738: () => number;
                method_2831: () => number;
                method_2827: () => unknown;
                method_2844: () => { method_2729: unknown };
                method_2824: (arg0: number) => string;
            }) => string;
            method_3335: () => number;
            method_3334: () => number;
            method_1806: () => {
                method_3218: (arg0: unknown, arg1: number) => { method_24: unknown; getParentLayerID: unknown };
                getStaticComponent: (arg0: unknown) => unknown;
                method_1814: (arg0: unknown, arg1: boolean) => unknown;
            };
            method_3351: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
            method_2994: () => unknown;
            method_2993: () => unknown;
            getTargetParam: () => unknown;
        };
        // 822 obf: bootstrap._bwx
        field_1612: {
            method_3027: () =>
                | { method_3014: () => unknown; method_3011: () => unknown; method_3012: () => unknown; method_3013: () => unknown }
                | { method_3015: () => unknown; method_3016: () => unknown };
            getGraphicsDefaults: () => { method_2330: () => unknown };
        };
        // 822 obf: bootstrap._bi
        field_236: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_844: unknown };

        // 822 obf: bootstrap._ckr
        method_2034: () => { method_1032: () => boolean };

        // 822 obf: bootstrap._ckb
        getMainState: () => number;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;

        // 822 obf: bootstrap._cke
        method_1809: () =>
            | { method_1608: () => { method_1630: () => unknown } }
            | { method_1608: () => { method_1749: () => unknown } }
            | { method_1608: () => { method_1840: () => unknown; method_1842: () => unknown; method_1839: () => unknown } }
            | { method_1608: () => { method_1840: () => unknown } }
            | { method_1933: () => boolean };
        // 822 obf: bootstrap._cla
        sceneManager: {
            method_1810: () => {
                method_1818: () => unknown;
                method_2215: () => unknown;
                method_3694: () => unknown;
                method_3695: (arg0: number, arg1: number, arg2: unknown[]) => void;
                method_1672: () => { method_1673: unknown };
                method_1674: () => { method_1675: unknown };
            };
        };
        // 822 obf: bootstrap._cov
        field_3364: { method_3696: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
    }) => void;

    // 822 obf: bootstrap.ts._car
    static method_2255: (arg0?: unknown, arg1?: unknown) => void;

    // 822 obf: bootstrap.ts._ces
    static method_3693: (
        arg0: {
            // 822 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number
    ) => number;

    // 822 obf: bootstrap.ts._ceu
    static method_3699: (
        arg0: {
            // 822 obf: bootstrap._nkx
            field_3741: LinkedList;

            // 822 obf: bootstrap._nlc
            method_3684: () => number;
        },
        arg1: number
    ) => undefined;

    // 822 obf: bootstrap.ts._rt
    static method_196: () => void;

    // 822 obf: bootstrap.ts._cet
    static method_3368: (arg0: {
        // 822 obf: bootstrap.x
        x: number;
        // 822 obf: bootstrap.y
        y: number;
    }) => void;

    // 822 obf: bootstrap.ts._cew
    static method_3478: () => void;

    // 822 obf: bootstrap.ts._cey
    static method_3529: (arg0: {
        // 822 obf: bootstrap._qco
        method_3647: () => string;

        // 822 obf: bootstrap._qcn
        method_3648: () => unknown;

        // 822 obf: bootstrap._qdd
        method_3649: () => unknown;
    }) => string;

    // 822 obf: bootstrap.ts._cfb
    static method_3530: (arg0: unknown) => {} | null;

    // 822 obf: bootstrap.ts._cfe
    static method_3700: () => boolean;

    // 822 obf: bootstrap.ts._cff
    static method_3304: () => string;

    // 822 obf: bootstrap.ts._cfh
    static method_3314: () => number;

    // 822 obf: bootstrap.ts._bkr
    static method_33: () => void;

    // 822 obf: bootstrap.ts._cfk
    static method_3315: (arg0: {
        // 822 obf: bootstrap._hoh
        method_2857: () => unknown;

        // 822 obf: bootstrap.getParam
        getParam: (arg0: number, arg1: unknown) => unknown;

        // 822 obf: bootstrap._hmf
        method_2822: () => unknown;

        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => number;

        // 822 obf: bootstrap._hms
        method_2831: () => number;

        // 822 obf: bootstrap._hml
        method_2827: () => unknown;

        // 822 obf: bootstrap._hnk
        method_2844: () => { method_2729: () => unknown };

        // 822 obf: bootstrap._hmi
        method_2824: (arg0: number) => string;
    }) => void;

    // 822 obf: bootstrap.ts._cfl
    static method_3701: (arg0: {
        method_1630: () => unknown;
        method_2978: () =>
            | { method_2006: () => unknown; method_2422: () => string[]; method_2423: (arg0: number) => number }
            | { method_2424: () => number };
        getDisplayName: () => string;
        method_2425: () => unknown;
        method_1355: () => { method_1820: () => { method_631: (arg0: unknown, arg1: unknown) => unknown } };
        method_1737: () => number;
    }) => void;

    // 822 obf: bootstrap.ts._cfn
    static method_3702: (
        arg0: { method_3703: () => string[]; method_681: () => number; method_3704: () => string; method_2460: () => number } | undefined
    ) => void;

    // 822 obf: bootstrap.ts._cfo
    static method_3088: (arg0: number, arg1: number, arg2: number, arg3: number) => undefined;

    // 822 obf: bootstrap.ts._cfq
    static method_3065: (arg0: number, arg1: number, arg2: number) => void;

    // 822 obf: bootstrap.ts._cgw
    static method_3477: (arg0: unknown) => boolean;

    // 822 obf: bootstrap.ts._jf
    static mainDraw: () => undefined;

    // 822 obf: bootstrap.ts._cha
    static method_3692: () => undefined;

    // 822 obf: bootstrap.ts._chb
    static method_3629: (arg0: unknown, arg1: number) => boolean;
}

// 822 obf: bootstrap.ts.a2
let field_6442 = new Array<{
    method_3314: () => number;
    method_3683: () => number;
    method_3689: (arg0: string) => void;
    method_24: () => unknown;
    method_3000: () => number;
    method_3005: () => unknown;
}>(field_6426);
// 822 obf: bootstrap.ts.aR
let field_6443 = 0;
// 822 obf: bootstrap.ts.a
const field_6444 = new Array<unknown>(field_6426);
// 822 obf: bootstrap.ts.h
let field_6445 = 0;
// 822 obf: bootstrap.ts.an
const field_6446 = new Array<unknown>(field_6426);
// 822 obf: bootstrap.ts.c
let field_6447 = 0;
// 822 obf: bootstrap.ts.M
const field_6448 = new Array<unknown>(field_6426);
// 822 obf: bootstrap.ts.ah
let field_6449 = 0;

// 822 obf: bootstrap.ts.y
let field_6450: Record<number, (MiniMenuGroup | undefined)[]> = {};
// 822 obf: bootstrap.ts.r
const field_6451 = new LinkedList();
// 822 obf: bootstrap.ts.t
let field_6452 = -1;

// 822 obf: bootstrap.ts.x
let field_6453: number;
let field_6454: number;
let field_6455: number;
let field_6456: number;
// 822 obf: bootstrap.ts.H
let field_6457: number;
let field_6458: number;
let field_6459: number;
let field_6460: number;
// 822 obf: bootstrap.ts.aU
let field_6461:
    | {
          // 822 obf: bootstrap._qdj
          method_3532: () => unknown;

          // 822 obf: bootstrap._ewx
          method_790: () => string;

          // 822 obf: bootstrap._cfh
          method_3314: () => number;
      }
    | undefined = undefined;

// 822 obf: bootstrap.ts.aZ
let field_6462:
    | {
          // 822 obf: bootstrap._qcp
          method_3683: () => number;
      }
    | undefined = undefined;
// 822 obf: bootstrap.ts.i
let field_6463:
    | {
          method_3314: () => number;
          method_3683: () => number;
          method_3689: (arg0: string) => void;
          method_24: () => unknown;
          method_3000: () => number;
          method_3005: () => unknown;
      }
    | undefined = undefined;

// 822 obf: bootstrap.ts.aM
let field_6464 = new Array<null>(0);

// 822 obf: bootstrap.ts.aa
const field_6465 = 0;
// 822 obf: bootstrap.ts.aV
const field_6466 = 1;
// 822 obf: bootstrap.ts.aT
const field_6467 = 2;
// 822 obf: bootstrap.ts.m
let field_6468 = field_6465;
// 822 obf: bootstrap.ts.aO
let field_6469:
    | {
          // 822 obf: bootstrap._qdj
          method_3532: () => unknown;

          // 822 obf: bootstrap._ewx
          method_790: () => string;

          // 822 obf: bootstrap._cfh
          method_3314: () => number;
      }
    | undefined = undefined;
// 822 obf: bootstrap.ts.b
let field_6470: Cross;
// 822 obf: bootstrap.ts.ar
let field_6471: unknown;

// 822 obf: bootstrap.ts.aY
let field_6472: unknown;
// 822 obf: bootstrap.ts.af
let field_6473:
    | {
          // 822 obf: bootstrap._zf
          method_3545: () => number;

          // 822 obf: bootstrap._yt
          method_3537: () => number;

          // 822 obf: bootstrap._yw
          method_3539: () => number;

          // 822 obf: bootstrap._yr
          method_3536: () => number;

          // 822 obf: bootstrap._zi
          method_783: () => unknown;

          // 822 obf: bootstrap._zc
          method_3543: () => number;

          // 822 obf: bootstrap._zm
          method_3549: (
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4:
                  | unknown[]
                  | {
                        method_3314: () => number;
                        method_3683: () => number;
                        method_3689: (arg0: string) => void;
                        method_24: () => unknown;
                        method_3000: () => number;
                        method_3005: () => unknown;
                    }[],
              arg5: number,
              arg6: boolean,
              arg7?: number,
              arg8?: number,
              arg9?: number,
              arg10?: number,
              arg11?:
                  | {
                        method_3684: () => number;
                        field_3741: LinkedList;
                    }
                  | undefined,
              arg12?: LinkedList,
              arg13?: number
          ) => void;
      }
    | undefined = undefined;

// 822 obf: bootstrap.ts.aq
const method_4992 = MiniMenu.method_3646;

// 822 obf: bootstrap.ts.B
const field_6474 = 0;
// 822 obf: bootstrap.ts.ap
const field_6475 = 8;
// 822 obf: bootstrap.ts._cdu
MiniMenu.field_3503 = field_6475;
// 822 obf: bootstrap.ts.ae
const field_6476 = [
    MiniMenuAction.field_3288,
    MiniMenuAction.field_3289,
    MiniMenuAction.field_3290,
    MiniMenuAction.field_3291,
    MiniMenuAction.field_3292,
    MiniMenuAction.field_3293,
    MiniMenuAction.field_3294,
    MiniMenuAction.field_3295,
    MiniMenuAction.field_3296,
    MiniMenuAction.field_3297,
    MiniMenuAction.field_3316,
    MiniMenuAction.field_3317,
    MiniMenuAction.field_3318,
    MiniMenuAction.field_3319,
    MiniMenuAction.field_3320,
    MiniMenuAction.field_3321,
    MiniMenuAction.field_3322,
    MiniMenuAction.field_3323,
    MiniMenuAction.field_3324,
    MiniMenuAction.field_3325
];
// 822 obf: bootstrap.ts.ac
const field_6477 = new Array<string>(field_6475);
// 822 obf: bootstrap.ts.aX
const field_6478 = new Array<number>(field_6475);
// 822 obf: bootstrap.ts.R
const field_6479 = new Array<unknown>(field_6475);

// 822 obf: bootstrap.ts._cdv
MiniMenu.method_3404 = (arg0: number, arg1: string, arg2: number, arg3: unknown): void => {
    field_6477[arg0 - 1] = arg1;
    field_6478[arg0 - 1] = arg2;
    field_6479[arg0 - 1] = arg3;
};
// 822 obf: bootstrap.ts.D
let field_6480: string;
// 822 obf: bootstrap.ts.j
let field_6481 = -1;

// 822 obf: bootstrap.ts._cdw
MiniMenu.method_3378 = (arg0: string, arg1: number): void => {
    field_6480 = arg0;
    field_6481 = arg1;
};
// 822 obf: bootstrap.ts.aP
const field_6482 = mat4.create();
// 822 obf: bootstrap.ts.a1
const field_6483 = new Float32Array(4);
// 822 obf: bootstrap.ts.ag
const field_6484 = new Float32Array(4);
// 822 obf: bootstrap.ts.aS
const field_6485 = vec3.create();
// 822 obf: bootstrap.ts.Q
const field_6486: unknown[] = [];

// 822 obf: bootstrap.ts._bg
MiniMenu.method_1 = (arg0): void => {
    field_6425 = arg0;
    (MiniMenuInterfaceActions.method_1 as ((arg0: typeof field_6425) => void) & typeof MiniMenuInterfaceActions.method_1)(field_6425);
    (MiniMenuActionsThreeDView.method_1 as ((arg0: typeof field_6425) => void) & typeof MiniMenuActionsThreeDView.method_1)(field_6425);
    field_6470 = new Cross();
    field_6472 = (MiniMenuRenderer as ((arg0: typeof field_6425) => MiniMenuRenderer) & typeof MiniMenuRenderer)(field_6425);
    field_6471 = (
        MiniMenuGroupRenderer as ((arg0: typeof field_6425) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
    )(field_6425);
    method_4992(false);
    const var1 = field_6425.clientParameters.field_2564.value.id;
    MiniMenu.field_2491 = field_6428 = LocalisedText.field_2491[var1];
    MiniMenu.field_2361 = field_6429 = LocalisedText.field_2361[var1];
    MiniMenu.field_3758 = field_6430 = LocalisedText.field_2500[var1];
    MiniMenu.field_2492 = field_6431 = LocalisedText.field_2492[var1];
    MiniMenu.field_2374 = field_6432 = LocalisedText.field_2374[var1];
    MiniMenu.field_2495 = field_6433 = LocalisedText.field_2495[var1];
    MiniMenu.field_2506 = field_6434 = LocalisedText.field_2506[var1];
    MiniMenu.field_2490 = field_6435 = LocalisedText.field_2490[var1];
    MiniMenu.field_2496 = field_6436 = LocalisedText.field_2496[var1];
    field_6480 = LocalisedText.field_2493[var1];
    field_6440 = MiniMenuEntry({
        field_3745: '',
        field_3746: field_6429,
        field_3747: MiniMenuAction.field_2361,
        field_3748: -1,
        field_3749: -1,
        field_3750: -1,
        field_3751: 0,
        field_3752: 0,
        field_3753: true,
        otherLevel: false,
        field_3754: -1,
        field_3755: false,
        field_3756: null
    });
};
// 822 obf: bootstrap.ts.aw
const method_4993 = MiniMenu.method_1;

// 822 obf: bootstrap.ts._car
MiniMenu.method_2255 = (arg0?: unknown, arg1?: unknown): void => {
    method_4981();
};
// 822 obf: bootstrap.ts.d
const method_4994 = MiniMenu.method_2255;

// 822 obf: bootstrap.ts.ai
const method_4995 = (
    arg0: {
        // 822 obf: bootstrap.x
        x: number;
        // 822 obf: bootstrap.y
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

// 822 obf: bootstrap.ts.ak
const method_4996 = (
    arg0: {
        // 822 obf: bootstrap.eventOccurred
        eventOccurred: (
            arg0: {
                // 822 obf: bootstrap.position
                position: unknown;
            },
            arg1: unknown,
            arg2: unknown
        ) => boolean;
    },
    arg1: {
        // 822 obf: bootstrap.position
        position: unknown;
    }
): boolean =>
    arg0 !== undefined && arg0.eventOccurred(arg1, field_6425.interfaceManager.method_2162(), field_6425.interfaceManager.method_2163());

// 822 obf: bootstrap.ts._ces
MiniMenu.method_3693 = (arg0, arg1: number, arg2: number): number => {
    arg2 += field_6473!.method_3545();
    for (let var1 = 0; var1 < arg1; var1++) {
        if (arg0.y > arg2 - field_6473!.method_3537() && arg0.y < arg2 + field_6473!.method_3539()) {
            return arg1 - 1 - var1;
        }
        arg2 += field_6473!.method_3536();
    }
    return -1;
};
// 822 obf: bootstrap.ts.X
const method_4997 = MiniMenu.method_3693;

// 822 obf: bootstrap.ts._rt
MiniMenu.method_196 = () => {
    field_6423.method_486(200);
    const var1 = field_6425.field_1612.method_3027();
    field_6470.method_196();
    field_6445 = 0;
    field_6447 = 0;
    field_6442.length = field_6441;
    let var2 = field_6441;
    for (let var3 = 0; var3 < var2; var3++) {
        const var4 = field_6442[var3];
        const var5 = var4.method_3683();
        if ((var5 as typeof var5 & { id: number }).id < 1e3) {
            field_6442.splice(var3, 1);
            var3--;
            var2--;
            if ((var5 as number | typeof MiniMenuAction.field_3299) === MiniMenuAction.field_3299 || (var5 as number | typeof MiniMenuAction.field_3267) === MiniMenuAction.field_3267 || (var5 as number | typeof MiniMenuAction.field_3272) === MiniMenuAction.field_3272 || (var5 as number | typeof MiniMenuAction.field_3280) === MiniMenuAction.field_3280 || (var5 as number | typeof MiniMenuAction.field_3278) === MiniMenuAction.field_3278 || (var5 as number | typeof MiniMenuAction.field_3279) === MiniMenuAction.field_3279 || (var5 as number | typeof MiniMenuAction.field_1916) === MiniMenuAction.field_1916) {
                field_6448[field_6447++] = var4;
            } else {
                field_6446[field_6445++] = var4;
            }
        }
    }
    field_6442.length = var2;
    field_6446.length = field_6445;
    field_6442.push.apply(
        field_6442,
        field_6446 as {
            method_3314: () => number;
            method_3683: () => number;
            method_3689: (arg0: string) => void;
            method_24: () => unknown;
            method_3000: () => number;
            method_3005: () => unknown;
        }[]
    );
    field_6448.length = field_6447;
    field_6442.push.apply(
        field_6442,
        field_6448 as {
            method_3314: () => number;
            method_3683: () => number;
            method_3689: (arg0: string) => void;
            method_24: () => unknown;
            method_3000: () => number;
            method_3005: () => unknown;
        }[]
    );
    const var6 = field_6442;
    if (field_6443 > 0) {
        field_6442 = field_6444 as {
            method_3314: () => number;
            method_3683: () => number;
            method_3689: (arg0: string) => void;
            method_24: () => unknown;
            method_3000: () => number;
            method_3005: () => unknown;
        }[];
        field_6441 = field_6443;
    }
    if (field_6441 > 1) {
        const var7 = field_6461;
        (field_6461 as
            | {
                  // 822 obf: bootstrap._qdj
                  method_3532: () => unknown;

                  // 822 obf: bootstrap._ewx
                  method_790: () => string;

                  // 822 obf: bootstrap._cfh
                  method_3314: () => number;
              }
            | {
                  method_3314: () => number;
                  method_3683: () => number;
                  method_3689: (arg0: string) => void;
                  method_24: () => unknown;
                  method_3000: () => number;
                  method_3005: () => unknown;
              }
            | undefined) = field_6442[field_6441 - 1];
        if (field_6464.length === 0 || (var7 !== undefined && !(var7 as typeof var7 & { method_3691: (arg0: unknown) => unknown }).method_3691(field_6461!.method_3532()))) {
            method_4980();
        }
        field_6462 = field_6442[field_6441 - 1];
        if (field_6441 > 2) {
            field_6463 = field_6442[field_6441 - 2];
        } else {
            field_6463 = undefined;
        }
    } else {
        field_6461 = undefined;
        field_6462 = undefined;
        field_6463 = undefined;
    }
    const var8 = field_6473!.method_783();
    if (var8 === null) {
        return;
    }
    const var9 = (var8 as typeof var8 & { method_763: () => unknown }).method_763();
    if (!field_6437) {
        field_6438 =
            (field_6452 !== -1 && field_6441 >= field_6452) ||
            field_6473!.method_3536() * field_6441 + field_6473!.method_3543() > field_6425.field_236.getCanvasHeight();
    }
    let var10: unknown;
    const var11 = Mouse.method_990();
    if (var11 !== undefined) {
        var10 = var11.position;
    } else {
        var10 = Mouse.method_989();
    }
    if (field_6437) {
        if (
            (method_4996 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_4996)(
                (
                    var1 as typeof var1 & {
                        method_3014: () => {
                            // 822 obf: bootstrap.eventOccurred
                            eventOccurred: (
                                arg0: {
                                    // 822 obf: bootstrap.position
                                    position: unknown;
                                },
                                arg1: unknown,
                                arg2: unknown
                            ) => boolean;
                        };
                    }
                ).method_3014(),
                var11
            )
        ) {
            if (
                field_6439 !== undefined &&
                method_4995(
                    var10 as {
                        // 822 obf: bootstrap.x
                        x: number;
                        // 822 obf: bootstrap.y
                        y: number;
                    },
                    field_6457,
                    field_6458,
                    field_6459,
                    field_6460
                )
            ) {
                const var12 = method_4997(var10 as { y: number }, field_6439.method_3684(), field_6458);
                if (var12 !== -1) {
                    let var13 = field_6439.field_3741.method_481();
                    for (let var14 = field_6439.field_3741.method_474(); var14 !== null; var14 = field_6439.field_3741.method_475()) {
                        if (var12 === --var13) {
                            (
                                method_4974 as ((
                                    arg0:
                                        | {
                                              // 822 obf: bootstrap._qcp
                                              method_3683: () => { execute: (arg0: unknown) => void; type: number };

                                              // 822 obf: bootstrap._qcs
                                              method_3001: () => number;
                                          }
                                        | undefined,
                                    arg1: typeof var10
                                ) => void) &
                                    typeof method_4974
                            )(
                                var14 as
                                    | {
                                          // 822 obf: bootstrap._qcp
                                          method_3683: () => { execute: (arg0: unknown) => void; type: number };

                                          // 822 obf: bootstrap._qcs
                                          method_3001: () => number;
                                      }
                                    | undefined,
                                var10
                            );
                        }
                    }
                }
                method_4976();
            } else if (
                method_4995(
                    var10 as {
                        // 822 obf: bootstrap.x
                        x: number;
                        // 822 obf: bootstrap.y
                        y: number;
                    },
                    field_6453,
                    field_6454,
                    field_6455,
                    field_6456
                )
            ) {
                if (!field_6438) {
                    const var15 = method_4997(var10 as { y: number }, field_6441, field_6454);
                    if (var15 !== -1) {
                        (
                            method_4974 as ((
                                arg0: {
                                    method_3314: () => number;
                                    method_3683: () => number;
                                    method_3689: (arg0: string) => void;
                                    method_24: () => unknown;
                                    method_3000: () => number;
                                    method_3005: () => unknown;
                                },
                                arg1: typeof var10
                            ) => void) &
                                typeof method_4974
                        )(field_6442[var15], var10);
                    }
                    method_4976();
                } else {
                    const var16 = method_4997(var10 as { y: number }, field_6449, field_6454);
                    if (var16 !== -1) {
                        let var17 = field_6451.method_481();
                        for (
                            let var18 = field_6451.method_474() as {
                                // 822 obf: bootstrap._nkx
                                field_3741: LinkedList;

                                // 822 obf: bootstrap._nlc
                                method_3684: () => number;
                            };
                            var18 !== null;
                            var18 = field_6451.method_475() as {
                                // 822 obf: bootstrap._nkx
                                field_3741: LinkedList;

                                // 822 obf: bootstrap._nlc
                                method_3684: () => number;
                            }
                        ) {
                            if (var16 === --var17) {
                                (
                                    method_4974 as ((
                                        arg0:
                                            | {
                                                  // 822 obf: bootstrap._qcp
                                                  method_3683: () => { execute: (arg0: unknown) => void; type: number };

                                                  // 822 obf: bootstrap._qcs
                                                  method_3001: () => number;
                                              }
                                            | undefined,
                                        arg1: typeof var10
                                    ) => void) &
                                        typeof method_4974
                                )(
                                    var18.field_3741.method_474() as
                                        | {
                                              // 822 obf: bootstrap._qcp
                                              method_3683: () => { execute: (arg0: unknown) => void; type: number };

                                              // 822 obf: bootstrap._qcs
                                              method_3001: () => number;
                                          }
                                        | undefined,
                                    var10
                                );
                                method_4976();
                            }
                        }
                    }
                }
            }
        } else {
            let var19 = false;
            if (field_6439 !== undefined) {
                if (
                    !method_4995(
                        var10 as {
                            // 822 obf: bootstrap.x
                            x: number;
                            // 822 obf: bootstrap.y
                            y: number;
                        },
                        field_6457,
                        field_6458,
                        field_6459,
                        field_6460,
                        10
                    )
                ) {
                    method_4977();
                } else {
                    var19 = true;
                }
            }
            if (!var19) {
                if (
                    !method_4995(
                        var10 as {
                            // 822 obf: bootstrap.x
                            x: number;
                            // 822 obf: bootstrap.y
                            y: number;
                        },
                        field_6453,
                        field_6454,
                        field_6455,
                        field_6456,
                        10
                    )
                ) {
                    method_4976();
                } else if (field_6438) {
                    const var20 = method_4997(var10 as { y: number }, field_6449, field_6454);
                    const var21 = field_6454 + field_6473!.method_3545() + (field_6449 - var20) * field_6473!.method_3536();
                    let var22 = field_6451.method_481();
                    if (var20 !== -1) {
                        for (
                            let var23 = field_6451.method_474() as {
                                // 822 obf: bootstrap._nkx
                                field_3741: LinkedList;

                                // 822 obf: bootstrap._nlc
                                method_3684: () => number;
                            };
                            var23 !== null;
                            var23 = field_6451.method_475() as {
                                // 822 obf: bootstrap._nkx
                                field_3741: LinkedList;

                                // 822 obf: bootstrap._nlc
                                method_3684: () => number;
                            }
                        ) {
                            if (var20 === --var22 && var23.method_3684() > 1) {
                                MiniMenu.method_3699(var23, var21);
                            }
                        }
                    }
                }
            }
        }
    } else {
        const var24 = (method_4996 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_4996)(
            (
                var1 as typeof var1 & {
                    method_3011: () => {
                        // 822 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 822 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_3011(),
            var11
        );
        const var25 = (method_4996 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_4996)(
            (
                var1 as typeof var1 & {
                    method_3012: () => {
                        // 822 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 822 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_3012(),
            var11
        );
        let var26 = (method_4996 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_4996)(
            (
                var1 as typeof var1 & {
                    method_3013: () => {
                        // 822 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 822 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_3013(),
            var11
        );
        if (var24 || var25) {
            if ((field_6425.method_2034().method_1032() && field_6441 > 2) || method_4979()) {
                var26 = true;
            }
        }
        const var27 = ComponentDrag.method_3218() !== null;
        if (var26 && field_6441 > 0) {
            if (!var27) {
                method_4975(
                    var10 as {
                        // 822 obf: bootstrap.x
                        x: number;
                        // 822 obf: bootstrap.y
                        y: number;
                    }
                );
            } else {
                field_6468 = field_6467;
            }
        } else if (var25) {
            if (field_6463 !== undefined) {
                (method_4974 as ((arg0: typeof field_6463, arg1: typeof var10) => void) & typeof method_4974)(field_6463, var10);
            }
        } else if (var24) {
            if (field_6461 != undefined) {
                if (var27) {
                    field_6468 = field_6466;
                    field_6469 = field_6461;
                } else {
                    (method_4974 as ((arg0: typeof field_6461, arg1: typeof var10) => void) & typeof method_4974)(field_6461, var10);
                }
            } else if (field_6425.interfaceManager.method_2996()) {
                field_6425.interfaceManager.method_3359();
            }
        }

        if (!var27) {
            field_6468 = field_6465;
            field_6469 = undefined;
        }
    }
    field_6443 = 0;
    field_6442 = var6;
};

// 822 obf: bootstrap.ts._cet
MiniMenu.method_3368 = (arg0: {
    // 822 obf: bootstrap.x
    x: number;
    // 822 obf: bootstrap.y
    y: number;
}): void => {
    if (field_6468 === field_6466) {
        (method_4974 as ((arg0_2: typeof field_6469, arg1: typeof arg0) => void) & typeof method_4974)(field_6469, arg0);
    } else if (field_6468 === field_6467) {
        method_4975(arg0);
    }

    field_6468 = field_6465;
    field_6469 = undefined;
};
// 822 obf: bootstrap.ts.W
const method_4998 = MiniMenu.method_3368;

// 822 obf: bootstrap.ts.au
method_4974 = (
    arg0:
        | {
              // 822 obf: bootstrap._qcp
              method_3683: () => { execute: (arg0: unknown) => void; type: number };

              // 822 obf: bootstrap._qcs
              method_3001: () => number;
          }
        | undefined,
    arg1
) => {
    if (field_6425.getMainState() === ClientState.field_959) {
        return;
    }
    const var1 = arg0!.method_3683();
    if (var1.execute !== undefined) {
        var1.execute(arg0);
        if ((var1 === MiniMenuAction.field_1646 && arg0!.method_3001() !== MiniMenuActionType.field_3262) || var1 === MiniMenuAction.field_1966 || var1 === MiniMenuAction.field_3299) {
            field_6470.method_3685(arg1.x, arg1.y, CrossType.field_3743);
        } else if (var1 !== MiniMenuAction.field_2361 && var1.type !== MiniMenuActionType.field_3262 && var1.type !== MiniMenuActionType.field_3266 && arg0!.method_3001() !== MiniMenuActionType.field_3262) {
            field_6470.method_3685(arg1.x, arg1.y, CrossType.field_3744);
        }
    }
    if (var1 === MiniMenuAction.field_3286) {
        return;
    }
    if (field_6425.interfaceManager.method_2996()) {
        field_6425.interfaceManager.method_3359();
    }
};

// 822 obf: bootstrap.ts.E
method_4975 = (arg0) => {
    if (!field_6425.field_1612.getGraphicsDefaults().method_2330()) {
        if (field_6441 === 1) {
            return;
        }
    }
    const var1 = field_6473!.method_783();
    if (var1 === null) {
        return;
    }
    let var2 = (
        FontRenderer.method_776 as ((
            arg0: typeof field_6428,
            arg1: { method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_776
    )(
        field_6428,
        var1 as { method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown } }
    );
    let var3: number;
    if (!field_6438) {
        for (let var4 = 0; var4 < field_6441; var4++) {
            const var5 = (
                method_4978 as ((
                    arg0: {
                        method_3314: () => number;
                        method_3683: () => number;
                        method_3689: (arg0: string) => void;
                        method_24: () => unknown;
                        method_3000: () => number;
                        method_3005: () => unknown;
                    },
                    arg1: typeof var1
                ) => number) &
                    typeof method_4978
            )(field_6442[var4], var1);
            if (var5 > var2) {
                var2 = var5;
            }
        }
        var2 += 8;
        var3 = field_6473!.method_3536() * field_6441 + 21;
        field_6456 = field_6473!.method_3536() * field_6441 + field_6473!.method_3543();
    } else {
        for (let var6 = field_6451.method_474(); var6 !== null; var6 = field_6451.method_475()) {
            const var7 = (var6 as typeof var6 & { field_3741: { method_474: () => unknown } }).field_3741.method_474();
            let var8 = (var7 as { method_3648: () => string }).method_3648();
            if (var8 === '') {
                var8 += (var6 as typeof var6 & { field_3741: { method_474: () => { method_790: () => string } } }).field_3741
                    .method_474()
                    .method_790();
            } else {
                var8 += '  >';
            }
            const var9 = (
                FontRenderer.method_776 as ((
                    arg0: unknown,
                    arg1: {
                        method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    typeof FontRenderer.method_776
            )(
                var8,
                var1 as {
                    method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown };
                }
            );
            if (var9 > var2) {
                var2 = var9;
            }
        }
        var2 += 8;
        var3 = field_6473!.method_3536() * field_6449 + 21;
        field_6456 = field_6473!.method_3536() * field_6449 + field_6473!.method_3543();
    }
    var2 += 10;
    let var10 = Math.floor(arg0.x - var2 / 2);
    if (var10 + var2 > field_6425.field_236.getCanvasWidth()) {
        var10 = field_6425.field_236.getCanvasWidth() - var2;
    }
    if (var10 < 0) {
        var10 = 0;
    }
    let var11 = arg0.y;
    if (var11 + var3 > field_6425.field_236.getCanvasHeight()) {
        var11 = field_6425.field_236.getCanvasHeight() - var3;
    }
    if (var11 < 0) {
        var11 = 0;
    }
    field_6453 = var10;
    field_6454 = var11;
    field_6455 = var2;
    field_6437 = true;
};

// 822 obf: bootstrap.ts._ceu
Object.defineProperty(MiniMenu, 'method_3699', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 822 obf: bootstrap._nkx
            field_3741: LinkedList;

            // 822 obf: bootstrap._nlc
            method_3684: () => number;
        },
        arg1: number
    ) => {
        if (!field_6437) {
            return;
        }
        const var1 = field_6473!.method_783();
        if (var1 === null) {
            return;
        }
        let var2 = (
            FontRenderer.method_776 as ((
                arg0: typeof field_6428,
                arg1: {
                    method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown };
                }
            ) => number) &
                typeof FontRenderer.method_776
        )(
            field_6428,
            var1 as { method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown } }
        );
        for (let var3 = arg0.field_3741.method_474(); var3 !== null; var3 = arg0.field_3741.method_475()) {
            const var4 = method_4978(
                var3 as {
                    // 822 obf: bootstrap._qdj
                    method_3532: () => unknown[];

                    // 822 obf: bootstrap._qcy
                    method_3533: () => unknown;

                    // 822 obf: bootstrap._qco
                    method_3647: () => string;

                    // 822 obf: bootstrap._qcn
                    method_3648: () => unknown;

                    // 822 obf: bootstrap._qdd
                    method_3649: () => unknown;
                },
                var1
            );
            if (var4 > var2) {
                var2 = var4;
            }
        }
        var2 += 8;
        const var5 = field_6473!.method_3536() * arg0.method_3684() + 21;
        field_6460 = field_6473!.method_3536() * arg0.method_3684() + field_6473!.method_3543();
        let var6 = field_6453 + field_6455;
        if (var6 + var2 > field_6425.field_236.getCanvasWidth()) {
            var6 = field_6453 - var2;
        }
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg1 - field_6473!.method_3543();
        if (var7 + var5 > field_6425.field_236.getCanvasHeight()) {
            var7 = field_6425.field_236.getCanvasHeight() - var5;
        }
        if (var7 < 0) {
            var7 = 0;
        }
        field_6457 = var6;
        field_6458 = var7;
        field_6459 = var2;
        field_6439 = arg0;
    }
});

// 822 obf: bootstrap.ts._cew
MiniMenu.method_3478 = (): void => {
    method_4977();
    field_6437 = false;
    field_6461 = undefined;
    field_6463 = undefined;
};
// 822 obf: bootstrap.ts.T
method_4976 = MiniMenu.method_3478;

// 822 obf: bootstrap.ts.Y
method_4977 = () => {
    if (field_6439 === undefined) {
        return;
    }
    field_6439 = undefined;
};

// 822 obf: bootstrap.ts._cey
MiniMenu.method_3529 = (arg0): string => {
    let var1 = arg0.method_3647();
    if (arg0.method_3648() !== null && (arg0.method_3648() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_6430 as string, arg0.method_3648());
    }
    if (arg0.method_3649() !== null && (arg0.method_3649() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_6430 as string, arg0.method_3649());
    }
    return var1;
};
// 822 obf: bootstrap.ts.S
const method_4999 = MiniMenu.method_3529;
// 822 obf: bootstrap.ts.am
field_6423 = new LRUCache<{
    // 822 obf: bootstrap._cez
    field_837: class_1 | undefined;
}>({
    // 822 obf: bootstrap.ts._qc
    cacheSize: 10,

    // 822 obf: bootstrap.ts._qd
    method_484(arg0: { field_837: class_1 | undefined }): void {},

    // 822 obf: bootstrap.ts._qe
    method_483(arg0: { field_837: class_1 | undefined }): void {
        arg0.field_837!.method_150();
        arg0.field_837 = undefined;
    }
});

// 822 obf: bootstrap.ts._cfb
MiniMenu.method_3530 = (arg0: unknown) => {
    let var1 = field_6423.find(arg0 as number);
    if (var1 === null) {
        const var2 = field_6425.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.field_191, Priority.HIGH);
        if (var2 === null || var2 === undefined) {
            return null;
        }
        const var3 = RAWDecoder.loadSprite(var2 as Packet);
        const var4 = RGBAImage.method_563(var3.getRGBA() as ArrayBuffer, var3.getWidth(), var3.getHeight(), 0);
        var1 = {
            field_3759: true,
            field_837: var4,
            width: var3.getWidth(),
            height: var3.getHeight(),
            field_541: var3.method_488()
        };
        (field_6423.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_6423.put)(var1, 1, arg0);
    }
    return var1;
};
// 822 obf: bootstrap.ts.P
const method_5000 = MiniMenu.method_3530;

// 822 obf: bootstrap.ts.Z
method_4978 = (arg0, arg1: unknown): number => {
    const var1 = method_4999(arg0);
    let var2 = (
        FontRenderer.method_776 as ((
            arg0: string,
            arg1: { method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_776
    )(
        var1,
        arg1 as { method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown } }
    );
    const var3 = arg0.method_3532();
    if (var3 !== null) {
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = method_5000(var3[var4]) as {
                // 822 obf: bootstrap._bsm
                field_541: { left: number; field_609: number };
                // 822 obf: bootstrap.width
                width: number;
            } | null;
            if (var5 !== null) {
                var2 += var5.field_541.left + var5.width + var5.field_541.field_609;
            }
        }
    }
    if (arg0.method_3533()) {
        const var6 = HardCodedSprites.method_1834(
            HardCodedSprites.field_1746.otherLevel as {
                field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                field_614: number;
            }
        );
        if (var6 !== null && var6[0] !== undefined && var6[0] !== null) {
            var2 += (var6[0].width as number) + 4;
        }
    }
    return var2;
};

// 822 obf: bootstrap.ts._cfe
MiniMenu.method_3700 = (): boolean => {
    if (field_6462 === undefined) {
        return false;
    }
    if ((field_6462.method_3683() as number | typeof MiniMenuAction.field_3304) === MiniMenuAction.field_3304) {
        return true;
    }
    return false;
};
// 822 obf: bootstrap.ts.O
method_4979 = MiniMenu.method_3700;

// 822 obf: bootstrap.ts._cff
MiniMenu.method_3304 = (): string => {
    let var1 = '';
    let var2 = 0;
    if (HardCodedSprites.method_1834(HardCodedSprites.field_1746.field_1753 as { field_548: { field_837: unknown; width: unknown; height: unknown }[] | null; field_614: number; }) !== null) {
        var2 = HardCodedSprites.method_1834(
            HardCodedSprites.field_1746.field_1753 as {
                field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                field_614: number;
            }
        )!.length;
    }
    if (field_6425.interfaceManager.method_2996() && field_6441 < 2) {
        var1 =
            (field_6425.interfaceManager.method_3326() as number) +
            (field_6430 as number) +
            (field_6425.interfaceManager.method_3328() as number) +
            ' -> ';
    } else if (field_6461 !== undefined) {
        var1 = field_6461.method_790();
        const var3 = field_6461.method_3532();
        if (var3 !== null) {
            for (let var4 = 0; var4 < (var3 as typeof var3 & { length: number }).length; var4++) {
                var1 = (var1.concat as ((arg0: string, arg1: string, arg2: number, arg3: string) => string) & typeof var1.concat)(
                    field_6430 as string,
                    '<img=',
                    var2 + var4,
                    '>'
                );
            }
        }
    }

    if (field_6441 > 2) {
        var1 = var1 + '<col=ffffff> / ' + (field_6441 - 2) + field_6431;
    }
    return var1;
};
// 822 obf: bootstrap.ts.L
const method_5001 = MiniMenu.method_3304;

// 822 obf: bootstrap.ts.at
method_4980 = (): void => {
    field_6464.length = 0;
    if (field_6461 !== undefined && field_6461.method_3532() !== null) {
        const var1 = HardCodedSprites.method_1834(
            HardCodedSprites.field_1746.field_1753 as {
                field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                field_614: number;
            }
        );
        if (var1 !== null) {
            field_6464 = (field_6464.concat as ((arg0: typeof var1) => null[]) & typeof field_6464.concat)(var1);
        }
        const var2 = field_6461.method_3532();
        let var3: {} | null;
        for (let var4 = 0; var4 < (var2 as { length: number }).length; var4++) {
            var3 = method_5000((var2 as unknown[])[var4]);
            if (var3 !== null) {
                (field_6464.push as ((arg0: typeof var3) => number) & typeof field_6464.push)(var3);
            }
        }
    }
};

// 822 obf: bootstrap.ts._cfh
MiniMenu.method_3314 = () => {
    if (ComponentDrag.method_3218() !== null) {
        return -1;
    }
    if (!field_6437) {
        if (field_6461 === undefined) {
            return -1;
        } else {
            return field_6461.method_3314();
        }
    } else {
        const var1 = Mouse.method_989();
        if (!field_6438) {
            const var2 = method_4997(var1, field_6441, field_6454);
            if (var2 !== -1) {
                return field_6442[var2].method_3314();
            }
        } else if (field_6439 !== undefined && method_4995(var1, field_6457, field_6458, field_6459, field_6460)) {
            const var3 = method_4997(var1, field_6439.method_3684(), field_6458);
            if (var3 !== -1) {
                let var4 = field_6439.method_3684();
                for (let var5 = field_6439.field_3741.method_474(); var5 !== null; var5 = field_6439.field_3741.method_475()) {
                    if (var3 === --var4) {
                        return (var5 as typeof var5 & { method_3314: () => number }).method_3314();
                    }
                }
            }
        } else {
            const var6 = method_4997(var1, field_6449, field_6454);
            if (var6 !== -1 && method_4995(var1, field_6453, field_6454, field_6455, field_6456)) {
                let var7 = field_6451.method_481();
                for (let var8 = field_6451.method_474(); var8 !== null; var8 = field_6451.method_475()) {
                    if (var6 === --var7) {
                        return (var8 as typeof var8 & { field_3741: { method_474: () => { method_3314: () => number } } }).field_3741
                            .method_474()
                            .method_3314();
                    }
                }
            }
        }

        return -1;
    }
};

// 822 obf: bootstrap.ts._bkr
MiniMenu.method_33 = (): void => {
    field_6437 = false;
    field_6450 = {};
    field_6451.method_33();
    field_6449 = 0;
    field_6441 = 0;
    (field_6440 as typeof field_6440 & { field_601: unknown }).field_601 = undefined;
    (field_6440 as typeof field_6440 & { next: unknown }).next = undefined;
    (method_4991 as ((arg0: typeof field_6440) => void) & typeof method_4991)(field_6440);
    for (let var1 = 0; var1 < field_6486.length; var1++) {
        field_6486[var1] = undefined;
    }
};
// 822 obf: bootstrap.ts.ad
method_4981 = MiniMenu.method_33;

// 822 obf: bootstrap.ts.a3
const method_5002 = (arg0: {
    // 822 obf: bootstrap._kxw
    method_2426: () => unknown[];
}) => {
    let var1: unknown[] | null = null;
    const var2 = arg0.method_2426();
    if (var2 !== null && var2.length > 0) {
        var1 = new Array<unknown>(0);

        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = field_6425.field_1488.method_1505(Js5ConfigGroup_.field_639.field_614, var2[var3]) as {
                // 822 obf: bootstrap._bgz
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

// 822 obf: bootstrap.ts._cfk
MiniMenu.method_3315 = (arg0): void => {
    let var1: unknown[] | null = null;
    if ((arg0.method_2857() as number) > 0) {
        const var2 = field_6425.field_1488.method_1505(Js5ConfigGroup_.field_624.field_614, arg0.method_2857());
        if (var2 !== null) {
            var1 = method_5002(
                var2 as {
                    // 822 obf: bootstrap._kxw
                    method_2426: () => unknown[];
                }
            );
        }
    }
    if (field_6425.interfaceManager.method_2996()) {
        const var3 = field_6425.interfaceManager.method_3325();
        const var4 = var3 !== -1 ? field_6425.field_1488.method_1505(Js5ConfigGroup_.field_625.field_614, var3) : null;
        if ((field_6425.interfaceManager.method_2819(arg0) as ({ method_2675: () => boolean } | { method_2669: () => unknown } | { method_2670: (arg0: number) => unknown }) & { method_2675: () => unknown }).method_2675() && (field_6425.interfaceManager.method_2997() & TargetMask.field_1531) !== 0 && (var4 === null || arg0.getParam(var3, (var4 as typeof var4 & { method_2463: () => unknown }).method_2463()) !== (var4 as typeof var4 & { method_2463: () => unknown }).method_2463())) {
            (
                method_4990 as ((
                    arg0: string | null,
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
                    typeof method_4990
            )(
                field_6425.interfaceManager.method_3326() as string | null,
                field_6425.interfaceManager.method_3328() + ' -> ' + arg0.method_2822(),
                field_6425.interfaceManager.method_3330(),
                MiniMenuAction.field_1916,
                arg0.method_2857(),
                0,
                arg0.getStaticID(),
                arg0.method_1738(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1738(),
                false,
                var1
            );
        }
    }
    for (let var5 = 9; var5 >= 5; var5--) {
        const var6: string | null = method_4982(arg0, var5);
        if (var6 !== null) {
            (
                method_4990 as ((
                    arg0: string,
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
                    typeof method_4990
            )(
                var6,
                arg0.method_2822() as string,
                field_6425.interfaceManager.method_3353(arg0, var5),
                MiniMenuAction.field_3304,
                arg0.method_2857(),
                var5 + 1,
                arg0.getStaticID(),
                arg0.method_1738(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1738(),
                false,
                var1
            );
        }
    }
    const var7 = field_6425.interfaceManager.method_3354(arg0);
    if (var7 !== null) {
        (
            method_4990 as ((
                arg0: string,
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
                typeof method_4990
        )(
            var7,
            arg0.method_2822() as string,
            arg0.method_2831(),
            MiniMenuAction.field_3286,
            arg0.method_2857(),
            0,
            arg0.getStaticID(),
            arg0.method_1738(),
            true,
            false,
            arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1738(),
            false,
            var1
        );
    }
    for (let var8 = 4; var8 >= 0; var8--) {
        const var9: string | null = method_4982(arg0, var8);
        if (var9 !== null) {
            (
                method_4990 as ((
                    arg0: string,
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
                    typeof method_4990
            )(
                var9,
                arg0.method_2822() as string,
                field_6425.interfaceManager.method_3353(arg0, var8),
                MiniMenuAction.field_3298,
                arg0.method_2857(),
                var8 + 1,
                arg0.getStaticID(),
                arg0.method_1738(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1738(),
                false,
                var1
            );
        }
    }
    if ((field_6425.interfaceManager.method_2819(arg0) as ({ method_2675: () => boolean } | { method_2669: () => unknown } | { method_2670: (arg0: number) => unknown }) & { method_2669: () => unknown }).method_2669()) {
        if (arg0.method_2827() !== null) {
            (
                method_4990 as ((
                    arg0: string | null,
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
                    typeof method_4990
            )(
                arg0.method_2827() as string | null,
                '',
                -1,
                MiniMenuAction.field_3287,
                arg0.method_2857(),
                0,
                arg0.getStaticID(),
                arg0.method_1738(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1738(),
                false,
                var1
            );
        } else {
            (
                method_4990 as ((
                    arg0: typeof field_6432,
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
                    typeof method_4990
            )(
                field_6432,
                '',
                -1,
                MiniMenuAction.field_3287,
                arg0.method_2857(),
                0,
                arg0.getStaticID(),
                arg0.method_1738(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1738(),
                false,
                var1
            );
        }
    }
};
// 822 obf: bootstrap.ts.J
const method_5003 = MiniMenu.method_3315;

// 822 obf: bootstrap.ts.k
method_4982 = (arg0, arg1: number) => {
    const var1 = arg0.method_2844();
    if (!(field_6425.interfaceManager.method_2819(arg0) as ({ method_2675: () => boolean } | { method_2669: () => unknown } | { method_2670: (arg0: number) => unknown }) & { method_2670: (arg0: number) => unknown }).method_2670(arg1) && var1 !== undefined && var1.method_2729() === null) {
        return null;
    } else {
        return arg0.method_2824(arg1);
    }
};

// 822 obf: bootstrap.ts._cfl
MiniMenu.method_3701 = (arg0): void => {
    const var1 = (
        (
            field_6425.method_1809() as (
                | { method_1608: () => { method_1630: () => unknown } }
                | { method_1608: () => { method_1749: () => unknown } }
                | { method_1608: () => { method_1840: () => unknown; method_1842: () => unknown; method_1839: () => unknown } }
                | { method_1608: () => { method_1840: () => unknown } }
                | { method_1933: () => boolean }
            ) & { method_1608: () => { method_1630: () => unknown } }
        ).method_1608() as ({ method_1630: () => unknown } | { method_1749: () => unknown } | { method_1840: () => unknown }) & {
            method_1630: () => unknown;
        }
    ).method_1630();
    const var2 = arg0.method_1630();
    method_4987(arg0, var2, var1, true);
};
// 822 obf: bootstrap.ts.G
const method_5004 = MiniMenu.method_3701;

// 822 obf: bootstrap.ts._cfn
MiniMenu.method_3702 = (
    arg0: { method_3703: () => string[]; method_681: () => number; method_3704: () => string; method_2460: () => number } | undefined
): void => {
    const var1 = arg0!.method_3703();
    const var2 = arg0!.method_681();
    if (var1 !== undefined) {
        if (var1[4] !== undefined) {
            method_4990(
                var1[4],
                arg0!.method_3704(),
                -1,
                MiniMenuAction.field_3309,
                -1,
                var2,
                arg0!.method_2460(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[3] !== undefined) {
            method_4990(
                var1[3],
                arg0!.method_3704(),
                -1,
                MiniMenuAction.field_3308,
                -1,
                var2,
                arg0!.method_2460(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[2] !== undefined) {
            method_4990(
                var1[2],
                arg0!.method_3704(),
                -1,
                MiniMenuAction.field_3307,
                -1,
                var2,
                arg0!.method_2460(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[1] !== undefined) {
            method_4990(
                var1[1],
                arg0!.method_3704(),
                -1,
                MiniMenuAction.field_3306,
                -1,
                var2,
                arg0!.method_2460(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[0] !== undefined) {
            method_4990(
                var1[0],
                arg0!.method_3704(),
                -1,
                MiniMenuAction.field_3305,
                -1,
                var2,
                arg0!.method_2460(),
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
// 822 obf: bootstrap.ts.C
const method_5005 = MiniMenu.method_3702;

// 822 obf: bootstrap.ts._cfo
MiniMenu.method_3088 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
    const var1 = field_6425.sceneManager.method_1810();
    if (var1 === null) {
        return;
    }
    if (var1.method_1818()) {
        field_6486.length = 0;
        if (field_6425.field_3364.method_3696(arg0, arg1, field_6486)) {
            for (let var2 = 0; var2 < field_6486.length; var2++) {
                method_5005(
                    field_6486[var2] as
                        | { method_3703: () => string[]; method_681: () => number; method_3704: () => string; method_2460: () => number }
                        | undefined
                );
            }
        }
        return;
    }
    mat4.set(var1.method_2215() as number[] | Float32Array<ArrayBufferLike>, field_6482);
    mat4.method_227(var1.method_3694() as number[] | Float32Array<ArrayBufferLike>, field_6482, field_6482);
    const var3 = mat4.inverse(field_6482);
    if (var3 !== null) {
        field_6483[0] = (2 * arg0) / arg2 - 1;
        field_6483[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_6483[2] = -1;
        field_6483[3] = 1;
        mat4.method_238(field_6482, field_6483);
        field_6483[0] /= field_6483[3];
        field_6483[1] /= field_6483[3];
        field_6483[2] /= field_6483[3];
        field_6484[0] = (2 * arg0) / arg2 - 1;
        field_6484[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_6484[2] = 1;
        field_6484[3] = 1;
        mat4.method_238(field_6482, field_6484);
        field_6484[0] /= field_6484[3];
        field_6484[1] /= field_6484[3];
        field_6484[2] /= field_6484[3];
    } else {
        return;
    }
    if (!field_6425.interfaceManager.method_2996() || (field_6425.interfaceManager.method_2997() & TargetMask.field_3351) !== 0) {
        const var4 = (
            method_4985 as ((arg0: typeof var1, arg1: typeof field_6483, arg2: typeof field_6484, arg3: number) => number) &
                typeof method_4985
        )(var1, field_6483, field_6484, 4);
        let var5 = -1;
        let var6 = -1;
        if (var4 > 0) {
            const var7 = field_6483[0] + (field_6484[0] - field_6483[0]) * var4;
            const var8 = field_6483[2] + (field_6484[2] - field_6483[2]) * var4;
            const var9 = (
                field_6425.method_1809() as (
                    | { method_1608: () => { method_1630: () => unknown } }
                    | { method_1608: () => { method_1749: () => unknown } }
                    | { method_1608: () => { method_1840: () => unknown; method_1842: () => unknown; method_1839: () => unknown } }
                    | { method_1608: () => { method_1840: () => unknown } }
                    | { method_1933: () => boolean }
                ) & { method_1608: () => unknown }
            ).method_1608();
            var5 = Math.floor(
                (var7 + (((var9 as { method_1749: () => number }).method_1749() - 1) * MapConstants.field_1133) / 2) /
                    MapConstants.field_1133
            );
            var6 = Math.floor(
                (var8 + (((var9 as { method_1749: () => number }).method_1749() - 1) * MapConstants.field_1133) / 2) /
                    MapConstants.field_1133
            );
        }
        if (var5 !== -1 && var6 !== -1) {
            if (field_6425.interfaceManager.method_2996() && (field_6425.interfaceManager.method_2997() & TargetMask.field_3351) !== 0) {
                const var10 = field_6425.interfaceManager;
                const var11 = var10.method_1806().method_3218(var10.method_2994(), var10.method_2993() as number);
                if (var11 === null) {
                    var10.method_3359();
                } else {
                    method_4990(
                        var10.method_3326() as string | null,
                        ' -> ',
                        var10.method_3330(),
                        MiniMenuAction.field_3299,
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
                method_4984(var5, var6, MiniMenuActionType.field_1573);
            }
        }
    }
    field_6486.length = 0;
    var1.method_3695(arg0, arg3 - arg1, field_6486);
    if (field_6486.length > 0) {
        (field_6486.sort as ((arg0: typeof method_4983) => unknown[]) & typeof field_6486.sort)(method_4983);
    }
    const var12 = (
        (
            field_6425.method_1809() as (
                | { method_1608: () => { method_1630: () => unknown } }
                | { method_1608: () => { method_1749: () => unknown } }
                | { method_1608: () => { method_1840: () => unknown; method_1842: () => unknown; method_1839: () => unknown } }
                | { method_1608: () => { method_1840: () => unknown } }
                | { method_1933: () => boolean }
            ) & { method_1608: () => { method_1630: () => unknown } }
        ).method_1608() as ({ method_1630: () => unknown } | { method_1749: () => unknown } | { method_1840: () => unknown }) & {
            method_1630: () => unknown;
        }
    ).method_1630();
    for (let var13 = 0; var13 < field_6486.length; var13++) {
        const var14 = field_6486[var13];
        const var15 = (var14 as { method_129: () => number }).method_129();
        const var16 = (var14 as { method_1630: () => unknown }).method_1630();
        if (var15 === EntityType.field_1540) {
            method_4987(
                var14 as
                    | {
                          // 822 obf: bootstrap._ocl
                          method_2978: () =>
                              | { method_2006: () => unknown; method_2422: () => string[]; method_2423: (arg0: number) => number }
                              | { method_2424: () => number };

                          // 822 obf: bootstrap._fif
                          getDisplayName: () => string;

                          // 822 obf: bootstrap._oct
                          method_2425: () => unknown;

                          // 822 obf: bootstrap._fvx
                          method_1355: () => { method_1820: () => { method_631: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 822 obf: bootstrap._ilr
                          method_1737: () => number;
                      }
                    | undefined,
                var16,
                var12,
                false
            );
        } else if (var15 === EntityType.field_1548) {
            method_4986(
                var14 as
                    | {
                          // 822 obf: bootstrap._fvx
                          method_1355: () => { method_1820: () => { method_631: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 822 obf: bootstrap._vzf
                          method_1745: (arg0: boolean) => string;

                          // 822 obf: bootstrap._vax
                          method_1840: () => number;

                          // 822 obf: bootstrap._vaz
                          method_1841: () => number;

                          // 822 obf: bootstrap._ilr
                          method_1737: () => number;

                          // 822 obf: bootstrap._vbd
                          method_1843: () => unknown;

                          // 822 obf: bootstrap._vbb
                          method_1842: () => number;

                          // 822 obf: bootstrap._vbe
                          method_1844: () => { method_2449: () => boolean; method_2425: () => number; getName: () => string };

                          // 822 obf: bootstrap._kyg
                          method_1839: () => number;

                          // 822 obf: bootstrap._vau
                          method_1753: () => unknown;
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_1596) {
            method_4989(
                var14 as
                    | {
                          // 822 obf: bootstrap._fvx
                          method_1355: () => { method_1820: () => { method_631: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 822 obf: bootstrap._bln
                          method_481: () => number;

                          // 822 obf: bootstrap._hxc
                          method_3697: (arg0: number) => { field_3757: number };

                          // 822 obf: bootstrap._hxa
                          method_2344: () => { field_1460: number[] };
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_1595 || var15 === EntityType.field_1603) {
            method_4988(
                var14 as
                    | {
                          // 822 obf: bootstrap._dwo
                          method_1959: () => { getName: () => string; method_2422: () => string[]; method_2423: (arg0: number) => number };

                          // 822 obf: bootstrap._dwq
                          method_1960: () => { method_681: () => number };

                          // 822 obf: bootstrap._fvx
                          method_1355: () => { method_1820: () => { method_631: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 822 obf: bootstrap._dwr
                          method_1961: () => { x: number; field_1519: number };
                      }
                    | undefined,
                var16,
                var12
            );
        }
    }
};
// 822 obf: bootstrap.ts.A
const method_5006 = MiniMenu.method_3088;

// 822 obf: bootstrap.ts.q
method_4983 = (arg0, arg1): number => {
    return arg0.method_1355().method_1874() - arg1.method_1355().method_1874();
};

// 822 obf: bootstrap.ts._cfq
MiniMenu.method_3065 = (arg0: number, arg1: number, arg2: number): void => {
    method_4990(field_6480, '', field_6481, MiniMenuAction.field_1646, -1, arg2, arg0, arg1, true, false, (arg0 << 16) | arg1, false, null);
};
// 822 obf: bootstrap.ts.z
method_4984 = MiniMenu.method_3065;
// 822 obf: bootstrap.ts.aE
const field_6487 = 0.001;
// 822 obf: bootstrap.ts.ao
const field_6488 = new Float32Array(3);
const field_6489 = new Float32Array(3);

// 822 obf: bootstrap.ts.al
method_4985 = (arg0, arg1: Float32Array, arg2: Float32Array, arg3: number): number => {
    const var1 = (
        vec3.method_226 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof field_6485) => number[]) & typeof vec3.method_226
    )(arg2, arg1, field_6485);
    const var2 = (
        (
            field_6425.method_1809() as (
                | { method_1608: () => { method_1630: () => unknown } }
                | { method_1608: () => { method_1749: () => unknown } }
                | { method_1608: () => { method_1840: () => unknown; method_1842: () => unknown; method_1839: () => unknown } }
                | { method_1608: () => { method_1840: () => unknown } }
                | { method_1933: () => boolean }
            ) & { method_1608: () => { method_1630: () => unknown } }
        ).method_1608() as ({ method_1630: () => unknown } | { method_1749: () => unknown } | { method_1840: () => unknown }) & {
            method_1630: () => number;
        }
    ).method_1630();
    const var3 = arg0.method_1672();
    const var4 = arg0.method_1674();
    for (let var5 = 0; var5 < 1 + field_6487 * arg3; var5 += field_6487 * arg3) {
        (vec3.scale as ((arg0: typeof var1, arg1: number, arg2: typeof field_6488) => number[]) & typeof vec3.scale)(
            var1,
            var5,
            field_6488
        );
        (vec3.add as ((arg0: typeof field_6488, arg1_2: typeof arg1, arg2: typeof field_6488) => unknown[]) & typeof vec3.add)(
            field_6488,
            arg1,
            field_6488
        );
        let var6 = var2;
        if ((var6 as number) < 3) {
            if (var3.method_1673(Math.floor(field_6488[0] / MapConstants.field_1133), Math.floor(field_6488[2] / MapConstants.field_1133))) {
                (var6 as number)++;
            }
        }
        const var7 = (
            var4.method_1675 as ((arg0: typeof var6, arg1: number, arg2: number, arg3: boolean) => number) & typeof var4.method_1675
        )(var6, field_6488[0], field_6488[2], true);
        if (var7 > field_6488[1]) {
            if (arg3 === 1) {
                return var5;
            } else {
                if (var5 > 0) {
                    var5 -= field_6487 * arg3;
                }
                return var5 + method_4985(arg0, field_6489, field_6488, arg3 - 1) * field_6487 * arg3;
            }
        }
        vec3.set(field_6488, field_6489);
    }
    return -1;
};

// 822 obf: bootstrap.ts.aF
method_4986 = (
    arg0:
        | {
              // 822 obf: bootstrap._fvx
              method_1355: () => { method_1820: () => { method_631: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 822 obf: bootstrap._vzf
              method_1745: (arg0: boolean) => string;

              // 822 obf: bootstrap._vax
              method_1840: () => number;

              // 822 obf: bootstrap._vaz
              method_1841: () => number;

              // 822 obf: bootstrap._ilr
              method_1737: () => number;

              // 822 obf: bootstrap._vbd
              method_1843: () => unknown;

              // 822 obf: bootstrap._vbb
              method_1842: () => number;

              // 822 obf: bootstrap._vbe
              method_1844: () => { method_2449: () => boolean; method_2425: () => number; getName: () => string };

              // 822 obf: bootstrap._kyg
              method_1839: () => number;

              // 822 obf: bootstrap._vau
              method_1753: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    if (field_6441 >= field_6427) {
        return;
    }
    const var1 = arg0!.method_1355().method_1820();
    if (var1 !== undefined && !var1.method_631(field_6483, field_6484)) {
        return;
    }
    const var2 = (
        field_6425.method_1809() as (
            | { method_1608: () => { method_1630: () => unknown } }
            | { method_1608: () => { method_1749: () => unknown } }
            | { method_1608: () => { method_1840: () => unknown; method_1842: () => unknown; method_1839: () => unknown } }
            | { method_1608: () => { method_1840: () => unknown } }
            | { method_1933: () => boolean }
        ) & { method_1608: () => unknown }
    ).method_1608();
    const var3 = (var2 as { method_1840: () => number }).method_1840();
    let var4 = arg0!.method_1745(true);
    const var5 = arg0!.method_1840();
    const var6 = arg0!.method_1841();
    if (arg0 === var2) {
        if (field_6425.interfaceManager.method_2996()) {
            if ((field_6425.interfaceManager.method_2997() & TargetMask.field_2506) !== 0) {
                method_4990(
                    field_6425.interfaceManager.method_3326() as string | null,
                    field_6425.interfaceManager.method_3328() + ' -> <col=ffffff>' + field_6434,
                    field_6425.interfaceManager.method_3330(),
                    MiniMenuAction.field_3279,
                    -1,
                    0,
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_1737(),
                    false,
                    null
                );
            }
        }
        return;
    }
    if (arg0!.method_1843() === 0) {
        let var7 = true;
        if ((var2 as { method_1842: () => number }).method_1842() !== -1 && arg0!.method_1842() !== -1) {
            if (Math.abs((var2 as { method_1842: () => number }).method_1842() - arg0!.method_1842()) > Math.min((var2 as { method_1842: () => number }).method_1842(), arg0!.method_1842())) {
                var7 = false;
            }
        }
        if (var5 >= var6) {
            var4 += (var7 ? method_5007(var5, var3) : '') + ' (' + field_6433 + var5 + ')';
        } else {
            var4 += (var7 ? method_5007(var5, var3) : '') + ' (' + field_6433 + var5 + '+' + (var6 - var5) + ')';
        }
    } else if (arg0!.method_1843() !== -1) {
        var4 += ' (' + field_6436 + arg0!.method_1843() + ')';
    }

    const var8 = arg0!.method_1844();
    let var9 = false;
    let var10 = 'ffffff';
    if (var8 !== undefined && var8 !== null && var8.method_2449()) {
        var9 = true;
        const var11 = var8.method_2425();
        var4 = var8.getName();
        var10 = 'ffff00';
        if (var11 !== 0) {
            const var12 = (
                (
                    field_6425.method_1809() as (
                        | { method_1608: () => { method_1630: () => unknown } }
                        | { method_1608: () => { method_1749: () => unknown } }
                        | { method_1608: () => { method_1840: () => unknown; method_1842: () => unknown; method_1839: () => unknown } }
                        | { method_1608: () => { method_1840: () => unknown } }
                        | { method_1933: () => boolean }
                    ) & { method_1608: () => { method_1840: () => unknown } }
                ).method_1608() as ({ method_1630: () => unknown } | { method_1749: () => unknown } | { method_1840: () => unknown }) & {
                    method_1840: () => unknown;
                }
            ).method_1840();
            var4 +=
                (method_5007 as ((arg0: number, arg1: typeof var12) => string) & typeof method_5007)(var11, var12) +
                ' (' +
                field_6433 +
                var11 +
                ')';
        }
    }
    if (arg1 !== arg2) {
        return;
    }
    if (field_6425.interfaceManager.method_2996()) {
        const var13 = field_6425.interfaceManager.method_3325();
        const var14 = var13 !== -1 ? field_6425.field_1488.method_1505(Js5ConfigGroup_.field_625.field_614, var13) : null;
        if ((field_6425.interfaceManager.method_2997() & TargetMask.field_1548) !== 0 && (var14 === null || (var14 as typeof var14 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var13, (var14 as typeof var14 & { method_2463: () => unknown }).method_2463()) !== (var14 as typeof var14 & { method_2463: () => unknown }).method_2463())) {
            method_4990(
                field_6425.interfaceManager.method_3326() as string | null,
                field_6425.interfaceManager.method_3328() + ' -> <col=' + var10 + '>' + var4,
                field_6425.interfaceManager.method_3330(),
                MiniMenuAction.field_3278,
                -1,
                arg0!.method_1737(),
                0,
                0,
                true,
                false,
                arg0!.method_1737(),
                false,
                null
            );
        }
    }
    const var15 = (
        field_6425.method_1809() as (
            | { method_1608: () => { method_1630: () => unknown } }
            | { method_1608: () => { method_1749: () => unknown } }
            | { method_1608: () => { method_1840: () => unknown; method_1842: () => unknown; method_1839: () => unknown } }
            | { method_1608: () => { method_1840: () => unknown } }
            | { method_1933: () => boolean }
        ) & { method_1933: () => unknown }
    ).method_1933();
    if (arg1 === arg2) {
        for (let var16 = field_6475 - 1; var16 >= 0; var16--) {
            if (field_6477[var16] !== undefined && field_6477[var16] !== null) {
                let var17 = 0;
                if (field_6477[var16] === field_6435) {
                    if (var15 && var5 > var3) {
                        var17 = 10;
                    }
                    if ((var2 as { method_1839: () => number }).method_1839() !== 0 && arg0!.method_1839() !== 0) {
                        if ((var2 as { method_1839: () => unknown }).method_1839() === arg0!.method_1839()) {
                            var17 = 10;
                        } else {
                            var17 = 0;
                        }
                    } else if (arg0!.method_1753()) {
                        var17 = 10;
                    }
                } else if (field_6479[var16]) {
                    var17 = 10;
                }

                method_4990(
                    field_6477[var16],
                    '<col=' + var10 + '>' + var4,
                    field_6478[var16],
                    field_6476[var16 + var17],
                    -1,
                    arg0!.method_1737(),
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_1737(),
                    false,
                    null
                );
            }
        }
    } else if (!var9) {
        method_4990('<col=cccccc>' + var4, '', -1, -1, -1, arg0!.method_1737(), 0, 0, true, false, arg0!.method_1737(), false, null);
    }

    if (arg1 === arg2 && !var9) {
        for (let var18 = 0; var18 < field_6441; var18++) {
            if ((field_6442[var18].method_3683() as number | typeof MiniMenuAction.field_1646) === MiniMenuAction.field_1646) {
                field_6442[var18].method_3689('<col=ffffff>' + var4);
                break;
            }
        }
    }
};

// 822 obf: bootstrap.ts.I
const method_5007 = (arg0: number, arg1: number): string => {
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

// 822 obf: bootstrap.ts.s
method_4987 = (
    arg0:
        | {
              // 822 obf: bootstrap._ocl
              method_2978: () =>
                  | { method_2006: () => unknown; method_2422: () => string[]; method_2423: (arg0: number) => number }
                  | { method_2424: () => number };

              // 822 obf: bootstrap._fif
              getDisplayName: () => string;

              // 822 obf: bootstrap._oct
              method_2425: () => unknown;

              // 822 obf: bootstrap._fvx
              method_1355: () => { method_1820: () => { method_631: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 822 obf: bootstrap._ilr
              method_1737: () => number;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => {
    let var1: typeof MiniMenuAction.field_3273 | undefined;

    if (field_6441 >= field_6427) {
        return;
    }
    const var2 = arg0!.method_2978();
    if (var2 === null || var2 === undefined) {
        return;
    }
    let var3 = arg0!.getDisplayName();
    if (!(var2 as typeof var2 & { method_2006: () => unknown }).method_2006()) {
        return;
    }
    const var4 = arg0!.method_2425();
    if (var4 !== 0) {
        const var5 = (
            (
                field_6425.method_1809() as (
                    | { method_1608: () => { method_1630: () => unknown } }
                    | { method_1608: () => { method_1749: () => unknown } }
                    | { method_1608: () => { method_1840: () => unknown; method_1842: () => unknown; method_1839: () => unknown } }
                    | { method_1608: () => { method_1840: () => unknown } }
                    | { method_1933: () => boolean }
                ) & { method_1608: () => { method_1840: () => unknown } }
            ).method_1608() as ({ method_1630: () => unknown } | { method_1749: () => unknown } | { method_1840: () => unknown }) & {
                method_1840: () => unknown;
            }
        ).method_1840();
        var3 +=
            (method_5007 as ((arg0: number, arg1: typeof var5) => string) & typeof method_5007)(var4 as number, var5) +
            ' (' +
            field_6433 +
            var4 +
            ')';
    }
    const var6 = (method_5002 as ((arg0: typeof var2) => unknown[] | null) & typeof method_5002)(var2);
    if (arg1 !== arg2) {
        return;
    }
    const var7 = arg0!.method_1355().method_1820();
    if (var7 !== undefined && !var7.method_631(field_6483, field_6484)) {
        return;
    }
    if (field_6425.interfaceManager.method_2996()) {
        const var8 = field_6425.interfaceManager.method_3325();
        const var9 = var8 !== -1 ? field_6425.field_1488.method_1505(Js5ConfigGroup_.field_625.field_614, var8) : null;
        if ((field_6425.interfaceManager.method_2997() & TargetMask.field_1540) !== 0 && (var9 === null || (var9 as typeof var9 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var8, (var9 as typeof var9 & { method_2463: () => unknown }).method_2463()) !== (var9 as typeof var9 & { method_2463: () => unknown }).method_2463())) {
            method_4990(
                field_6425.interfaceManager.method_3326() as string | null,
                field_6425.interfaceManager.method_3328() + ' -> <col=ffff00>' + var3,
                field_6425.interfaceManager.method_3330(),
                MiniMenuAction.field_3272,
                -1,
                arg0!.method_1737(),
                0,
                0,
                true,
                false,
                arg0!.method_1737(),
                false,
                var6,
                arg3
            );
        }
    } else {
        const var10 = (var2 as typeof var2 & { method_2422: () => unknown }).method_2422();
        if (var10 === null) {
            return;
        }
        for (let var11 = (var10 as typeof var10 & { length: number }).length - 1; var11 >= 0; var11--) {
            if ((var10 as typeof var10 & unknown[])[var11] === undefined || (var10 as typeof var10 & unknown[])[var11] === null) {
                continue;
            }

            if (var11 === 0) {
                var1 = MiniMenuAction.field_3273;
            } else if (var11 === 1) {
                var1 = MiniMenuAction.field_3274;
            } else if (var11 === 2) {
                var1 = MiniMenuAction.field_3275;
            } else if (var11 === 3) {
                var1 = MiniMenuAction.field_3276;
            } else if (var11 === 4) {
                var1 = MiniMenuAction.field_3277;
            } else if (var11 === 5) {
                var1 = MiniMenuAction.field_3302;
            }

            if ((arg0!.method_2978() as (| { method_2006: () => unknown; method_2422: () => string[]; method_2423: (arg0: number) => number } | { method_2424: () => number }) & { method_2424: () => number }).method_2424() === 1 && ((var10 as typeof var10 & string[])[var11] === LocalisedText.field_2490[field_6425.clientParameters.field_2564.value.id] || (var10 as typeof var10 & string[])[var11] === LocalisedText.field_2489[field_6425.clientParameters.field_2564.value.id]) && (arg0!.method_2425() as number) > (((field_6425.method_1809() as (| { method_1608: () => { method_1630: () => unknown } } | { method_1608: () => { method_1749: () => unknown } } | { method_1608: () => { method_1840: () => unknown; method_1842: () => unknown; method_1839: () => unknown; }; } | { method_1608: () => { method_1840: () => unknown } } | { method_1933: () => boolean }) & { method_1608: () => { method_1840: () => unknown } }).method_1608() as ({ method_1630: () => unknown } | { method_1749: () => unknown } | { method_1840: () => unknown }) & { method_1840: () => number }).method_1840() as number)) {
                var1 = (var1 as { id: number; type: 4 } & { field_3326: { id: number; type: 4 } }).field_3326;
            }
            let var12 = (var2 as typeof var2 & { method_2423: (arg0: number) => number }).method_2423(var11);
            if (var12 === -1) {
                var12 = field_6425.interfaceManager.method_3335();
            }
            method_4990(
                (var10 as typeof var10 & (string | null)[])[var11],
                '<col=ffff00>' + var3,
                var12,
                var1,
                -1,
                arg0!.method_1737(),
                0,
                0,
                true,
                false,
                arg0!.method_1737(),
                false,
                var6,
                arg3
            );
        }
    }
};

// 822 obf: bootstrap.ts.N
method_4988 = (
    arg0:
        | {
              // 822 obf: bootstrap._dwo
              method_1959: () => { getName: () => string; method_2422: () => string[]; method_2423: (arg0: number) => number };

              // 822 obf: bootstrap._dwq
              method_1960: () => { method_681: () => number };

              // 822 obf: bootstrap._fvx
              method_1355: () => { method_1820: () => { method_631: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 822 obf: bootstrap._dwr
              method_1961: () => { x: number; field_1519: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: typeof MiniMenuAction.field_3268 | undefined;

    const var2 = arg0!.method_1959();
    const var3 = arg0!.method_1960();
    if (arg1 !== arg2) {
        return;
    }
    const var4 = arg0!.method_1355().method_1820();
    if (var4 !== undefined && !var4.method_631(field_6483, field_6484)) {
        return;
    }
    const var5 = arg0!.method_1961();
    const var6 = (method_5002 as ((arg0: typeof var2) => unknown[] | null) & typeof method_5002)(var2);
    if (field_6425.interfaceManager.method_2996()) {
        const var7 = field_6425.interfaceManager.method_3325();
        const var8 = var7 !== -1 ? field_6425.field_1488.method_1505(Js5ConfigGroup_.field_625.field_614, var7) : null;
        if ((field_6425.interfaceManager.method_2997() & TargetMask.field_1595) !== 0 && (var8 === null || (var8 as typeof var8 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var7, (var8 as typeof var8 & { method_2463: () => unknown }).method_2463()) !== (var8 as typeof var8 & { method_2463: () => unknown }).method_2463())) {
            method_4990(
                field_6425.interfaceManager.method_3326() as string | null,
                field_6425.interfaceManager.method_3328() + ' -> <col=00ffff>' + var2.getName(),
                field_6425.interfaceManager.method_3330(),
                MiniMenuAction.field_3267,
                -1,
                var3.method_681(),
                var5.x,
                var5.field_1519,
                true,
                false,
                (var5.x << 16) | var5.field_1519,
                false,
                var6
            );
        }
    } else {
        const var9 = var2.method_2422();
        if (var9 === null) {
            return;
        }
        for (let var10 = var9.length - 1; var10 >= 0; var10--) {
            if (var9[var10] === undefined || var9[var10] === null) {
                continue;
            }

            if (var10 === 0) {
                var1 = MiniMenuAction.field_3268;
            } else if (var10 === 1) {
                var1 = MiniMenuAction.field_3269;
            } else if (var10 === 2) {
                var1 = MiniMenuAction.field_3270;
            } else if (var10 === 3) {
                var1 = MiniMenuAction.field_3271;
            } else if (var10 === 4) {
                var1 = MiniMenuAction.field_3300;
            } else if (var10 === 5) {
                var1 = MiniMenuAction.field_3301;
            }

            let var11 = var2.method_2423(var10);
            if (var11 === -1) {
                var11 = field_6425.interfaceManager.method_3335();
            }
            method_4990(
                var9[var10],
                '<col=00ffff>' + var2.getName(),
                var11,
                var1,
                -1,
                var3.method_681(),
                var5.x,
                var5.field_1519,
                true,
                false,
                (var5.x << 16) | var5.field_1519,
                false,
                var6
            );
        }
    }
};

// 822 obf: bootstrap.ts.U
method_4989 = (
    arg0:
        | {
              // 822 obf: bootstrap._fvx
              method_1355: () => { method_1820: () => { method_631: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 822 obf: bootstrap._bln
              method_481: () => number;

              // 822 obf: bootstrap._hxc
              method_3697: (arg0: number) => { field_3757: number };

              // 822 obf: bootstrap._hxa
              method_2344: () => { field_1460: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: {
        // 822 obf: bootstrap.toString
        toString: (arg0: number) => string;
    };
    let var2: typeof MiniMenuAction.field_3281 | undefined;

    if (arg1 !== arg2) {
        return;
    }
    const var3 = arg0!.method_1355().method_1820();
    if (var3 !== undefined && !var3.method_631(field_6483, field_6484)) {
        return;
    }
    for (let var4 = arg0!.method_481() - 1; var4 >= 0; var4--) {
        const var5 = arg0!.method_3697(var4);
        const var6 = field_6425.field_1488.method_1505(Js5ConfigGroup_.field_624.field_614, var5.field_3757);
        if (var6 === null) {
            return;
        }
        const var7 = field_6425.field_1612.method_3027();

        if ((var6 as typeof var6 & { method_3705: () => unknown }).method_3705()) {
            var1 = (
                var6 as typeof var6 & {
                    method_3706: () => {
                        // 822 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_3706();
        } else if ((var6 as typeof var6 & { isMembers: () => unknown }).isMembers()) {
            var1 = (
                var7 as typeof var7 & {
                    method_3015: () => {
                        // 822 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_3015()!;
        } else {
            var1 = (
                var7 as typeof var7 & {
                    method_3016: () => {
                        // 822 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_3016()!;
        }

        const var8 = method_5002(
            var6 as {
                // 822 obf: bootstrap._kxw
                method_2426: () => unknown[];
            }
        );
        const var9 = field_6425.interfaceManager;
        if (arg1 === arg2) {
            const var10 = Math.floor(arg0!.method_2344().field_1460[0] / MapConstants.field_1133);
            const var11 = Math.floor(arg0!.method_2344().field_1460[2] / MapConstants.field_1133);
            if (var9.method_2996()) {
                let var12: {
                    // 822 obf: bootstrap._xu
                    method_2463: () => unknown;

                    // 822 obf: bootstrap.getDefaultInt
                    getDefaultInt: () => unknown;
                } | null = null;
                if (var9.method_3325() !== -1) {
                    var12 = field_6425.field_1488.method_1505(Js5ConfigGroup_.field_625.field_614, var9.getTargetParam()) as {
                        // 822 obf: bootstrap._xu
                        method_2463: () => unknown;

                        // 822 obf: bootstrap.getDefaultInt
                        getDefaultInt: () => unknown;
                    } | null;
                }
                if ((var9.method_2997() & TargetMask.field_1596) !== 0 && (var12 === null || (var6 as typeof var6 & { getParam: (arg0: unknown, arg1: unknown) => unknown }).getParam(var9.getTargetParam(), var12.method_2463()) !== var12.getDefaultInt())) {
                    method_4990(
                        var9.method_3326() as string | null,
                        var9.method_3328() +
                            ' -> <col=' +
                            var1.toString(16) +
                            '> ' +
                            (var6 as typeof var6 & { getName: () => string }).getName(),
                        var9.method_3330(),
                        MiniMenuAction.field_3280,
                        -1,
                        var5.field_3757,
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
            const var13 = (var6 as typeof var6 & { method_3707: () => unknown }).method_3707();
            for (let var14 = (var13 as { length: number }).length - 1; var14 >= 0; var14--) {
                if ((var13 as unknown[])[var14] !== null) {
                    let var15 = var9.method_3335();
                    if (var14 == 0) {
                        var2 = MiniMenuAction.field_3281;
                    } else if (var14 == 1) {
                        var2 = MiniMenuAction.field_3282;
                    } else if (var14 == 2) {
                        var2 = MiniMenuAction.field_3283;
                    } else if (var14 == 3) {
                        var2 = MiniMenuAction.field_3284;
                    } else if (var14 == 4) {
                        var2 = MiniMenuAction.field_3285;
                    } else if (var14 == 5) {
                        var2 = MiniMenuAction.field_3303;
                    }

                    const var16 = (var6 as typeof var6 & { method_2423: (arg0: number) => number }).method_2423(var14);
                    if (var16 !== -1) {
                        var15 = var16;
                    }
                    method_4990(
                        (var13 as (string | null)[])[var14],
                        '<col=' + var1.toString(16) + '>' + (var6 as typeof var6 & { getName: () => string }).getName(),
                        var15,
                        var2,
                        -1,
                        var5.field_3757,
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

// 822 obf: bootstrap.ts.o
method_4990 = (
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
    if (field_6437 || field_6441 >= field_6426) {
        return;
    }
    if (arg2 === -1) {
        arg2 = field_6425.interfaceManager.method_3334();
    }
    if (arg12 !== null && arg12 !== undefined) {
        for (let var1 = 0; var1 < arg12.length; var1++) {
            method_5000(arg12[var1]);
        }
    }
    const var2 = (
        MiniMenuEntry as ((arg0: {
            field_3746: string | null;
            field_3745: string;
            field_3747: MiniMenuAction | -1 | undefined;
            field_3748: number;
            field_3760: MiniMenuAction | -1 | undefined;
            field_3749: number;
            field_3750: number;
            field_3751: number;
            field_3752: number;
            field_3753: boolean;
            otherLevel: boolean;
            field_3754: number;
            field_3755: boolean;
            field_3756: unknown[] | null | undefined;
        }) => MiniMenuEntry) &
            typeof MiniMenuEntry
    )({
        field_3746: arg0,
        field_3745: arg1,
        field_3747: arg3,
        field_3748: arg2,
        field_3760: arg3,
        field_3749: arg4,
        field_3750: arg5,
        field_3751: arg6,
        field_3752: arg7,
        field_3753: arg8,
        otherLevel: arg9,
        field_3754: arg10,
        field_3755: arg11,
        field_3756: arg12
    });
    (method_4991 as ((arg0: typeof var2, arg1: typeof arg13) => void) & typeof method_4991)(var2, arg13);
};

// 822 obf: bootstrap.ts.aW
method_4991 = (arg0, arg1?: boolean): void => {
    if (arg1) {
        field_6444[field_6443++] = arg0;
    } else {
        field_6442[field_6441++] = arg0;
    }
    let var1: MiniMenuGroup | undefined = undefined;
    if (!arg0.method_3688() && arg0.method_3648() !== '') {
        const var2 = arg0.method_3687();
        const var3 = field_6450[var2];
        if (var3 !== undefined) {
            var1 = var3[arg0.method_3648() as number];
            if (var1 === undefined) {
                var3[arg0.method_3648() as number] = new MiniMenuGroup(arg0.method_3648());
                var1 = field_6450[var2][arg0.method_3648() as number];
            }
        } else {
            var1 = new MiniMenuGroup(arg0.method_3648());
            (field_6450[var2] as (MiniMenuGroup | undefined)[] | Record<number, MiniMenuGroup | undefined>) = {};
            field_6450[var2][arg0.method_3648() as number] = var1;
        }
    } else {
        var1 = new MiniMenuGroup(arg0.method_3648());
    }
    if ((var1!.method_914 as ((arg0_2: typeof arg0) => boolean) & typeof MiniMenuGroup.prototype.method_914)(arg0)) {
        method_5008(var1);
    }
};

// 822 obf: bootstrap.ts.aQ
const method_5008 = (arg0: MiniMenuGroup | undefined): void => {
    let var1 = false;
    if ((arg0 as typeof arg0 & { field_601: unknown }).field_601 !== undefined) {
        (field_6451.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6451.unlink)(arg0);
    }
    for (let var2 = field_6451.method_474(); var2 !== null; var2 = field_6451.method_475()) {
        if (MiniMenuPriority.method_3681((arg0!.method_1058() as number & { id: number }).id, (var2 as typeof var2 & { method_1058: () => { id: number } }).method_1058().id)) {
            (field_6451.method_479 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof field_6451.method_479)(arg0, var2);
            var1 = true;
            break;
        }
    }
    if (!var1) {
        (field_6451.method_478 as ((arg0_2: typeof arg0) => void) & typeof field_6451.method_478)(arg0);
    }
    field_6449 = field_6451.method_481();
};

// 822 obf: bootstrap.ts._cgw
MiniMenu.method_3477 = (arg0: unknown): boolean => {
    for (let var1 = 0; var1 < field_6441; var1++) {
        const var2 = field_6442[var1];
        if ((var2.method_3683() as number & { type: number }).type === MiniMenuActionType.field_1540 && var2.method_24() === arg0) {
            return true;
        }
    }
    return false;
};

// 822 obf: bootstrap.ts._jf
Object.defineProperty(MiniMenu, 'mainDraw', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        (field_6470.mainDraw as ((arg0: unknown) => ReturnType<typeof field_6470.mainDraw>) & typeof field_6470.mainDraw)(
            field_6425.field_236.field_844
        );
        if (!field_6437) {
            return;
        }
        if (field_6443 > 0) {
            field_6473!.method_3549(field_6453, field_6454, field_6455, field_6456, field_6444, field_6443, false);
        } else {
            field_6473!.method_3549(
                field_6453,
                field_6454,
                field_6455,
                field_6456,
                field_6442,
                field_6441,
                field_6438,
                field_6457,
                field_6458,
                field_6459,
                field_6460,
                field_6439,
                field_6451,
                field_6449
            );
        }
    }
});
// 822 obf: bootstrap.ts.K
const method_5009 = MiniMenu.mainDraw;

// 822 obf: bootstrap.ts._cha
MiniMenu.method_3692 = () => {
    if (!field_6437) {
        return;
    }
    method_4976();
    let var1 = field_6453 + field_6455 / 2;
    if (field_6453 + field_6455 > field_6425.field_236.getCanvasWidth()) {
        var1 = field_6425.field_236.getCanvasWidth() - field_6455;
    }
    if (var1 < 0) {
        var1 = 0;
    }
    method_4975({ x: var1, y: field_6454 });
};
// 822 obf: bootstrap.ts.a5
const method_5010 = MiniMenu.method_3692;

// 822 obf: bootstrap.ts._chb
MiniMenu.method_3629 = (arg0: unknown, arg1: number): boolean => {
    const var1 = field_6425.interfaceManager.method_1806();
    if (!field_6437 || var1 === undefined) {
        return false;
    }
    const var2 = var1.method_3218(arg0, arg1);
    if (var2 === null) {
        return false;
    }
    if (arg1 !== -1 || (var2.method_24 as () => number)() !== ComponentType.field_3122) {
        for (let var3 = 0; var3 < field_6441; var3++) {
            const var4:
                | {
                      // 822 obf: bootstrap._qcu
                      method_3000: () => number;

                      // 822 obf: bootstrap._qcv
                      method_3005: () => unknown;

                      // 822 obf: bootstrap._qcp
                      method_3683: () => { type: number };
                  }
                | {
                      method_3314: () => number;
                      method_3683: () => number;
                      method_3689: (arg0: string) => void;
                      method_24: () => unknown;
                      method_3000: () => number;
                      method_3005: () => unknown;
                  } = field_6442[var3];
            if (var4.method_3000() === arg1 && var4.method_3005() === (var2.getParentLayerID as () => unknown)() && (var4.method_3683() as number & { type: number }).type === MiniMenuActionType.field_3262) {
                return true;
            }
        }
    } else {
        for (let var5 = 0; var5 < field_6441; var5++) {
            const var6:
                | {
                      // 822 obf: bootstrap._qcu
                      method_3000: () => number;

                      // 822 obf: bootstrap._qcv
                      method_3005: () => unknown;

                      // 822 obf: bootstrap._qcp
                      method_3683: () => { type: number };
                  }
                | {
                      method_3314: () => number;
                      method_3683: () => number;
                      method_3689: (arg0: string) => void;
                      method_24: () => unknown;
                      method_3000: () => number;
                      method_3005: () => unknown;
                  } = field_6442[var5];
            if ((var6.method_3683() as number & { type: number }).type === MiniMenuActionType.field_3262) {
                let var7 = var1.getStaticComponent(var6.method_3005());
                while (var7 !== null && var7 !== undefined) {
                    if ((var7 as typeof var7 & { getParentLayerID: () => unknown }).getParentLayerID() === (var2.getParentLayerID as () => unknown)()) {
                        return true;
                    }
                    const var8 = var1.method_1814((var7 as typeof var7 & { getInterfaceID: () => unknown }).getInterfaceID(), false);
                    var7 = field_6425.interfaceManager.method_3351(
                        var7 as { getParentLayerID: () => unknown; getInterfaceID: () => unknown },
                        var8
                    );
                }
            }
        }
    }
    return false;
};
