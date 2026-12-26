import type { class_101 } from '../../unidentified/class_101';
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

// 854 obf: bootstrap.rh.ax
let method_5304: (
    arg0:
        | {
              // 854 obf: bootstrap._qlr
              method_3987: () => { execute: (arg0: unknown) => void; type: number };

              // 854 obf: bootstrap._qlv
              method_3265: () => number;
          }
        | undefined,
    arg1: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap.y
        y: number;
    }
) => void;
// 854 obf: bootstrap.rh.H
let method_5305: (arg0: {
    // 854 obf: bootstrap.x
    x: number;
    // 854 obf: bootstrap.y
    y: number;
}) => void;
// 854 obf: bootstrap.rh.R
let method_5306: () => void;
// 854 obf: bootstrap.rh.Y
let method_5307: () => void;
// 854 obf: bootstrap.rh.ao
let field_6868: LRUCache;
// 854 obf: bootstrap.rh.Z
let method_5308: (
    arg0: {
        // 854 obf: bootstrap._qmi
        method_3228: () => unknown[];

        // 854 obf: bootstrap._qlz
        method_3229: () => unknown;

        // 854 obf: bootstrap._qlp
        method_3667: () => string;

        // 854 obf: bootstrap._qlo
        method_3668: () => unknown;

        // 854 obf: bootstrap._qmd
        method_3669: () => unknown;
    },
    arg1: unknown
) => number;
// 854 obf: bootstrap.rh.J
let method_5309: () => boolean;
// 854 obf: bootstrap.rh.aw
let method_5310: () => void;
// 854 obf: bootstrap.rh.ac
let method_5311: () => void;
// 854 obf: bootstrap.rh.k
let method_5312: (
    arg0: { method_2680: () => { getOnOp: () => unknown }; method_2660: (arg0: number) => string },
    arg1: number
) => string | null;
// 854 obf: bootstrap.rh.q
let method_5313: (
    arg0: {
        // 854 obf: bootstrap._wof
        method_3423: () => number;
        // 854 obf: bootstrap.node
        node: { method_1488: () => number[] };

        // 854 obf: bootstrap._fue
        method_1079: () => { method_1763: () => number };
    },
    arg1: {
        // 854 obf: bootstrap._wof
        method_3423: () => number;
        // 854 obf: bootstrap.node
        node: { method_1488: () => number[] };

        // 854 obf: bootstrap._fue
        method_1079: () => { method_1763: () => number };
    }
) => number;
// 854 obf: bootstrap.rh.y
let method_5314: (arg0: number, arg1: number, arg2: number) => void;
// 854 obf: bootstrap.rh.an
let method_5315: (
    arg0: {
        method_1489: () => { method_1490: (arg0: number, arg1: number) => unknown };
        method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number
) => number;
// 854 obf: bootstrap.rh.aJ
let method_5316: (
    arg0:
        | {
              // 854 obf: bootstrap._fue
              method_1079: () => { method_1561: () => { method_74: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 854 obf: bootstrap._wnc
              method_2333: (arg0: boolean) => string;

              // 854 obf: bootstrap._vnt
              method_3638: () => number;

              // 854 obf: bootstrap._vnu
              method_3891: () => number;

              // 854 obf: bootstrap._ipq
              method_2312: () => number;

              // 854 obf: bootstrap._vnx
              method_3893: () => unknown;

              // 854 obf: bootstrap._vnw
              method_3892: () => number;

              // 854 obf: bootstrap._vny
              method_2562: () => { method_2059: () => boolean; method_2030: () => number; getName: () => string };

              // 854 obf: bootstrap._lcu
              method_2547: () => number;

              // 854 obf: bootstrap._vnr
              method_2563: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 854 obf: bootstrap.rh.s
let method_5317: (
    arg0:
        | {
              // 854 obf: bootstrap._ohq
              method_2114: () =>
                  | { method_1557: () => unknown; method_2027: () => string[]; method_2028: (arg0: number) => number }
                  | { method_2029: () => number };

              // 854 obf: bootstrap._ffs
              getDisplayName: () => string;

              // 854 obf: bootstrap._ohv
              method_2030: () => unknown;

              // 854 obf: bootstrap._fue
              method_1079: () => { method_1561: () => { method_74: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 854 obf: bootstrap._ipq
              method_2312: () => number;

              // 854 obf: bootstrap._oim
              method_3877: () => number;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => void;
// 854 obf: bootstrap.rh.Q
let method_5318: (
    arg0:
        | {
              // 854 obf: bootstrap._dud
              method_1544: () => { getName: () => string; method_2027: () => string[]; method_2028: (arg0: number) => number };

              // 854 obf: bootstrap._duf
              method_1545: () => { method_798: () => number };

              // 854 obf: bootstrap._fue
              method_1079: () => { method_1561: () => { method_74: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 854 obf: bootstrap._dug
              method_1546: () => { x: number; field_948: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 854 obf: bootstrap.rh.X
let method_5319: (
    arg0:
        | {
              // 854 obf: bootstrap._fue
              method_1079: () => { method_1561: () => { method_74: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 854 obf: bootstrap._blk
              method_68: () => number;

              // 854 obf: bootstrap._iar
              method_3624: (arg0: number) => { field_3845: number };

              // 854 obf: bootstrap._iap
              method_3440: () => { field_1468: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 854 obf: bootstrap.rh.o
let method_5320: (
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
// 854 obf: bootstrap.rh.aW
let method_5321: (
    arg0: {
        method_3990: () => unknown;
        method_3668: () => unknown;
        method_3989: () => number;
        method_3529: () => number;
        method_3987: () => number;
        method_3991: (arg0: string) => void;
        method_3269: () => number;
        method_353: () => unknown;
        method_3264: () => number;
    },
    arg1?: boolean
) => void;
// 854 obf: bootstrap.rh.aQ
let method_5322: (arg0: MiniMenuGroup | undefined) => void;

// 854 obf: bootstrap.rh.ar
let field_6870: {
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2597: { value: { id: number } } };
    // 854 obf: bootstrap._cpi
    interfaceManager: {
        method_2906: () => unknown;
        method_2907: () => unknown;
        method_3521: () => boolean;
        method_2779: () => unknown;
        method_2780: () => void;
        method_3536: () => unknown;
        method_3538: () => unknown;
        method_3535: () => number;
        method_2655: (
            arg0:
                | {
                      method_2693: () => unknown;
                      getParam: (arg0: number, arg1: unknown) => unknown;
                      method_2658: () => unknown;
                      getStaticID: () => number;
                      method_2624: () => number;
                      method_2667: () => number;
                      method_2663: () => unknown;
                      method_2680: () => { getOnOp: unknown };
                      method_2660: (arg0: number) => string;
                  }
                | { method_2680: () => { getOnOp: unknown }; method_2660: (arg0: number) => string }
        ) => { method_2618: () => boolean } | { method_2612: () => unknown } | { method_2613: (arg0: number) => unknown };
        method_3262: () => number;
        method_3540: () => number;
        method_3550: (
            arg0: {
                method_2693: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_2658: () => unknown;
                getStaticID: () => number;
                method_2624: () => number;
                method_2667: () => number;
                method_2663: () => unknown;
                method_2680: () => { getOnOp: unknown };
                method_2660: (arg0: number) => string;
            },
            arg1: number
        ) => number;
        method_3551: (arg0: {
            method_2693: () => unknown;
            getParam: (arg0: number, arg1: unknown) => unknown;
            method_2658: () => unknown;
            getStaticID: () => number;
            method_2624: () => number;
            method_2667: () => number;
            method_2663: () => unknown;
            method_2680: () => { getOnOp: unknown };
            method_2660: (arg0: number) => string;
        }) => string;
        method_3542: () => number;
        method_3541: () => number;
        method_3192: () => {
            method_2520: (arg0: unknown, arg1: number) => { method_353: unknown; getParentLayerID: unknown };
            getStaticComponent: (arg0: unknown) => unknown;
            method_2733: (arg0: unknown, arg1: boolean) => unknown;
        };
        method_2738: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
        method_3261: () => unknown;
        method_3260: () => unknown;
        getTargetParam: () => unknown;
    };
    // 854 obf: bootstrap._bwz
    field_2329: {
        method_2988: () =>
            | { method_2978: () => unknown; method_2975: () => unknown; method_2976: () => unknown; method_2977: () => unknown }
            | { method_2979: () => unknown; method_2980: () => unknown };
        getGraphicsDefaults: () => { method_2938: () => unknown };
    };
    // 854 obf: bootstrap._bi
    field_261: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_1369: unknown };

    // 854 obf: bootstrap._cld
    method_1704: () => { method_1357: () => boolean };

    // 854 obf: bootstrap._ckn
    getMainState: () => number;
    // 854 obf: bootstrap._bj
    js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
    // 854 obf: bootstrap._iv
    field_1662: typeof ConfigProvider;

    // 854 obf: bootstrap._ckq
    method_2311: () =>
        | { method_2315: () => { method_1446: () => unknown } }
        | { method_2315: () => { method_2043: () => unknown } }
        | { method_2315: () => { method_3638: () => unknown; method_3892: () => unknown; method_2547: () => unknown } }
        | { method_2315: () => { method_3638: () => unknown } }
        | { method_3925: () => boolean };
    // 854 obf: bootstrap._clo
    sceneManager: {
        method_2308: () => {
            method_1987: () => unknown;
            method_2091: () => unknown;
            method_2206: () => unknown;
            method_2223: (arg0: number, arg1: number, arg2: unknown[]) => void;
            method_1489: () => { method_1490: unknown };
            method_1491: () => { method_1492: unknown };
        };
    };
    // 854 obf: bootstrap._cpf
    field_3210: { method_2490: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
};
// 854 obf: bootstrap.rh.n
const field_6871 = 500;
// 854 obf: bootstrap.rh.aD
const field_6872 = 400;
// 854 obf: bootstrap.rh.aH
let field_6873: string | undefined;

// 854 obf: bootstrap.rh.aF
let field_6874: string;

// 854 obf: bootstrap.rh.aE
let field_6875: unknown;

// 854 obf: bootstrap.rh.aC
let field_6876: unknown;

// 854 obf: bootstrap.rh.aB
let field_6877: string | undefined;

// 854 obf: bootstrap.rh.az
let field_6878: unknown;

// 854 obf: bootstrap.rh.ay
let field_6879: unknown;

// 854 obf: bootstrap.rh.au
let field_6880: string | undefined;

// 854 obf: bootstrap.rh.at
let field_6881: unknown;

// 854 obf: bootstrap.rh.ab
let field_6882 = false;

// 854 obf: bootstrap.rh.aG
let field_6883 = false;
// 854 obf: bootstrap.rh.S
let field_6884:
    | {
          // 854 obf: bootstrap._npw
          field_4146: LinkedList;

          // 854 obf: bootstrap._npz
          method_3986: () => number;
      }
    | undefined = undefined;
// 854 obf: bootstrap.rh.e
let field_6885: MiniMenuEntry;
// 854 obf: bootstrap.rh.aN
let field_6886 = 0;

// Candidate method: _beq = reset
// Candidate method: _bg = init

// 854 obf: bootstrap.rh.a5
// 854 obf: bootstrap.rh
export class MiniMenu {
    private constructor() {}

    // 854 obf: bootstrap.rh._cdh
    static field_2146: string = field_6873!;

    // 854 obf: bootstrap.rh._cdi
    static field_2016: unknown = field_6874;

    // 854 obf: bootstrap.rh._cdk
    static field_4160: unknown = field_6875;

    // 854 obf: bootstrap.rh._cdm
    static field_2147: unknown = field_6876;

    // 854 obf: bootstrap.rh._cdn
    static field_2029: string = field_6877!;

    // 854 obf: bootstrap.rh._cdo
    static field_2150: unknown = field_6878;

    // 854 obf: bootstrap.rh._cdp
    static field_2161: unknown = field_6879;

    // 854 obf: bootstrap.rh._cdr
    static field_2145: string = field_6880!;

    // 854 obf: bootstrap.rh._cds
    static field_2151: unknown = field_6881;

    // 854 obf: bootstrap.rh.isOpen
    static isOpen(): boolean {
        return field_6882;
    }

    // 854 obf: bootstrap.rh._qj
    static method_2069(): number {
        return field_6886;
    }

    // 854 obf: bootstrap.rh._cdt
    static method_3651(): number {
        return field_6894;
    }

    // 854 obf: bootstrap.rh._cdu
    static method_3995(): number {
        return field_6897;
    }

    // 854 obf: bootstrap.rh._cdv
    static method_3670(arg0: number): void {
        field_6897 = arg0;
    }

    // 854 obf: bootstrap.rh._cdw
    static method_3649(): { method_3228: () => unknown; method_1339: () => string; method_3529: () => number } | undefined {
        return field_6906;
    }

    // 854 obf: bootstrap.rh._cdx
    static method_3650():
        | {
              method_3529: () => number;
              method_3987: () => number;
              method_3991: (arg0: string) => void;
              method_3269: () => number;
              method_353: () => unknown;
              method_3264: () => number;
          }
        | undefined {
        return field_6908;
    }

    // 854 obf: bootstrap.rh._cdy
    static method_3448(): unknown[] {
        return field_6909;
    }

    // 854 obf: bootstrap.rh._cea
    static method_3654(): unknown {
        return field_6916;
    }

    // 854 obf: bootstrap.rh._cec
    static method_3666(arg0: boolean): void {
        if (arg0) {
            field_6918 = field_6916 as
                | {
                      // 854 obf: bootstrap._zp
                      method_3240: () => number;

                      // 854 obf: bootstrap._yx
                      method_3232: () => number;

                      // 854 obf: bootstrap._zc
                      method_3234: () => number;

                      // 854 obf: bootstrap._yw
                      method_3231: () => number;

                      // 854 obf: bootstrap._zs
                      method_1336: () => unknown;

                      // 854 obf: bootstrap._zh
                      method_3238: () => number;

                      // 854 obf: bootstrap._zu
                      method_3244: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3529: () => number;
                                    method_3987: () => number;
                                    method_3991: (arg0: string) => void;
                                    method_3269: () => number;
                                    method_353: () => unknown;
                                    method_3264: () => number;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3986: () => number;
                                    field_4146: { method_68: () => number; method_517: () => unknown; method_518: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        } else {
            field_6918 = field_6917 as
                | {
                      // 854 obf: bootstrap._zp
                      method_3240: () => number;

                      // 854 obf: bootstrap._yx
                      method_3232: () => number;

                      // 854 obf: bootstrap._zc
                      method_3234: () => number;

                      // 854 obf: bootstrap._yw
                      method_3231: () => number;

                      // 854 obf: bootstrap._zs
                      method_1336: () => unknown;

                      // 854 obf: bootstrap._zh
                      method_3238: () => number;

                      // 854 obf: bootstrap._zu
                      method_3244: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3529: () => number;
                                    method_3987: () => number;
                                    method_3991: (arg0: string) => void;
                                    method_3269: () => number;
                                    method_353: () => unknown;
                                    method_3264: () => number;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3986: () => number;
                                    field_4146: { method_68: () => number; method_517: () => unknown; method_518: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 854 obf: bootstrap.rh._ced
    static method_3653(): void {
        const var1 = field_6918 === field_6916;
        field_6916 = (
            MiniMenuGroupRenderer as ((arg0: typeof field_6870) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
        )(field_6870);
        if (var1) {
            field_6918 = field_6916 as
                | {
                      // 854 obf: bootstrap._zp
                      method_3240: () => number;

                      // 854 obf: bootstrap._yx
                      method_3232: () => number;

                      // 854 obf: bootstrap._zc
                      method_3234: () => number;

                      // 854 obf: bootstrap._yw
                      method_3231: () => number;

                      // 854 obf: bootstrap._zs
                      method_1336: () => unknown;

                      // 854 obf: bootstrap._zh
                      method_3238: () => number;

                      // 854 obf: bootstrap._zu
                      method_3244: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3529: () => number;
                                    method_3987: () => number;
                                    method_3991: (arg0: string) => void;
                                    method_3269: () => number;
                                    method_353: () => unknown;
                                    method_3264: () => number;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3986: () => number;
                                    field_4146: { method_68: () => number; method_517: () => unknown; method_518: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 854 obf: bootstrap.rh._cef
    static field_4129: number;

    // 854 obf: bootstrap.rh._ceg
    static method_3968: (arg0: number, arg1: string, arg2: number, arg3: unknown) => void;

    // 854 obf: bootstrap.rh._cei
    static method_3457: (arg0: string, arg1: number) => void;

    // 854 obf: bootstrap.rh._bg
    static method_1: (arg0: {
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2597: { value: { id: number } } };
        // 854 obf: bootstrap._cpi
        interfaceManager: {
            method_2906: () => unknown;
            method_2907: () => unknown;
            method_3521: () => boolean;
            method_2779: () => unknown;
            method_2780: () => void;
            method_3536: () => unknown;
            method_3538: () => unknown;
            method_3535: () => number;
            method_2655: (
                arg0:
                    | {
                          method_2693: () => unknown;
                          getParam: (arg0: number, arg1: unknown) => unknown;
                          method_2658: () => unknown;
                          getStaticID: () => number;
                          method_2624: () => number;
                          method_2667: () => number;
                          method_2663: () => unknown;
                          method_2680: () => { getOnOp: unknown };
                          method_2660: (arg0: number) => string;
                      }
                    | { method_2680: () => { getOnOp: unknown }; method_2660: (arg0: number) => string }
            ) => { method_2618: () => boolean } | { method_2612: () => unknown } | { method_2613: (arg0: number) => unknown };
            method_3262: () => number;
            method_3540: () => number;
            method_3550: (
                arg0: {
                    method_2693: () => unknown;
                    getParam: (arg0: number, arg1: unknown) => unknown;
                    method_2658: () => unknown;
                    getStaticID: () => number;
                    method_2624: () => number;
                    method_2667: () => number;
                    method_2663: () => unknown;
                    method_2680: () => { getOnOp: unknown };
                    method_2660: (arg0: number) => string;
                },
                arg1: number
            ) => number;
            method_3551: (arg0: {
                method_2693: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_2658: () => unknown;
                getStaticID: () => number;
                method_2624: () => number;
                method_2667: () => number;
                method_2663: () => unknown;
                method_2680: () => { getOnOp: unknown };
                method_2660: (arg0: number) => string;
            }) => string;
            method_3542: () => number;
            method_3541: () => number;
            method_3192: () => {
                method_2520: (arg0: unknown, arg1: number) => { method_353: unknown; getParentLayerID: unknown };
                getStaticComponent: (arg0: unknown) => unknown;
                method_2733: (arg0: unknown, arg1: boolean) => unknown;
            };
            method_2738: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
            method_3261: () => unknown;
            method_3260: () => unknown;
            getTargetParam: () => unknown;
        };
        // 854 obf: bootstrap._bwz
        field_2329: {
            method_2988: () =>
                | { method_2978: () => unknown; method_2975: () => unknown; method_2976: () => unknown; method_2977: () => unknown }
                | { method_2979: () => unknown; method_2980: () => unknown };
            getGraphicsDefaults: () => { method_2938: () => unknown };
        };
        // 854 obf: bootstrap._bi
        field_261: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_1369: unknown };

        // 854 obf: bootstrap._cld
        method_1704: () => { method_1357: () => boolean };

        // 854 obf: bootstrap._ckn
        getMainState: () => number;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;

        // 854 obf: bootstrap._ckq
        method_2311: () =>
            | { method_2315: () => { method_1446: () => unknown } }
            | { method_2315: () => { method_2043: () => unknown } }
            | { method_2315: () => { method_3638: () => unknown; method_3892: () => unknown; method_2547: () => unknown } }
            | { method_2315: () => { method_3638: () => unknown } }
            | { method_3925: () => boolean };
        // 854 obf: bootstrap._clo
        sceneManager: {
            method_2308: () => {
                method_1987: () => unknown;
                method_2091: () => unknown;
                method_2206: () => unknown;
                method_2223: (arg0: number, arg1: number, arg2: unknown[]) => void;
                method_1489: () => { method_1490: unknown };
                method_1491: () => { method_1492: unknown };
            };
        };
        // 854 obf: bootstrap._cpf
        field_3210: { method_2490: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
    }) => void;

    // 854 obf: bootstrap.rh._cau
    static changeMainState: (arg0?: unknown, arg1?: unknown) => void;

    // 854 obf: bootstrap.rh._cfa
    static method_3985: (
        arg0: {
            // 854 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number
    ) => number;

    // 854 obf: bootstrap.rh._cfc
    static method_3996: (
        arg0: {
            // 854 obf: bootstrap._npw
            field_4146: LinkedList;

            // 854 obf: bootstrap._npz
            method_3986: () => number;
        },
        arg1: number
    ) => undefined;

    // 854 obf: bootstrap.rh._rz
    static method_291: () => void;

    // 854 obf: bootstrap.rh._cfb
    static method_3515: (arg0: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap.y
        y: number;
    }) => void;

    // 854 obf: bootstrap.rh._cfe
    static method_3652: () => void;

    // 854 obf: bootstrap.rh._cff
    static method_3225: (arg0: {
        // 854 obf: bootstrap._qlp
        method_3667: () => string;

        // 854 obf: bootstrap._qlo
        method_3668: () => unknown;

        // 854 obf: bootstrap._qmd
        method_3669: () => unknown;
    }) => string;

    // 854 obf: bootstrap.rh._cfh
    static method_3226: (arg0: unknown) => {} | null;

    // 854 obf: bootstrap.rh._cfl
    static method_3997: () => boolean;

    // 854 obf: bootstrap.rh._cfn
    static method_3447: () => string;

    // 854 obf: bootstrap.rh._cfo
    static method_3529: () => number;

    // 854 obf: bootstrap.rh._beq
    static method_64: () => void;

    // 854 obf: bootstrap.rh._cfr
    static method_3531: (arg0: {
        // 854 obf: bootstrap._hol
        method_2693: () => unknown;

        // 854 obf: bootstrap.getParam
        getParam: (arg0: number, arg1: unknown) => unknown;

        // 854 obf: bootstrap._hmk
        method_2658: () => unknown;

        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => number;

        // 854 obf: bootstrap._hna
        method_2667: () => number;

        // 854 obf: bootstrap._hms
        method_2663: () => unknown;

        // 854 obf: bootstrap._hnu
        method_2680: () => { getOnOp: () => unknown };

        // 854 obf: bootstrap._hmo
        method_2660: (arg0: number) => string;
    }) => void;

    // 854 obf: bootstrap.rh._cfs
    static method_2121: (arg0: {
        method_1446: () => unknown;
        method_2114: () =>
            | { method_1557: () => unknown; method_2027: () => string[]; method_2028: (arg0: number) => number }
            | { method_2029: () => number };
        getDisplayName: () => string;
        method_2030: () => unknown;
        method_1079: () => { method_1561: () => { method_74: (arg0: unknown, arg1: unknown) => unknown } };
        method_2312: () => number;
        method_3877: () => number;
    }) => void;

    // 854 obf: bootstrap.rh._cft
    static method_3998: (
        arg0: { method_2453: () => string[]; method_798: () => number; method_2454: () => string; method_2236: () => number } | undefined
    ) => void;

    // 854 obf: bootstrap.rh._cfu
    static method_3514: (arg0: number, arg1: number, arg2: number, arg3: number) => undefined;

    // 854 obf: bootstrap.rh._cfw
    static method_3335: (arg0: number, arg1: number, arg2: number) => void;

    // 854 obf: bootstrap.rh._che
    static method_3530: (arg0: number) => void;

    // 854 obf: bootstrap.rh._chg
    static method_3889: (arg0: unknown) => boolean;

    // 854 obf: bootstrap.rh._jg
    static mainDraw: () => undefined;

    // 854 obf: bootstrap.rh._chi
    static method_3984: () => undefined;

    // 854 obf: bootstrap.rh._chk
    static method_3648: (arg0: unknown, arg1: number) => boolean;
}

// 854 obf: bootstrap.rh.a2
let field_6887 = new Array<{
    method_3529: () => number;
    method_3987: () => number;
    method_3991: (arg0: string) => void;
    method_3269: () => number;
    method_353: () => unknown;
    method_3264: () => number;
}>(field_6871);
// 854 obf: bootstrap.rh.aR
let field_6888 = 0;
// 854 obf: bootstrap.rh.a
const field_6889 = new Array<unknown>(field_6871);
// 854 obf: bootstrap.rh.h
let field_6890 = 0;
// 854 obf: bootstrap.rh.ap
const field_6891 = new Array<unknown>(field_6871);
// 854 obf: bootstrap.rh.d
let field_6892 = 0;
// 854 obf: bootstrap.rh.P
const field_6893 = new Array<unknown>(field_6871);
// 854 obf: bootstrap.rh.aj
let field_6894 = 0;

// 854 obf: bootstrap.rh.C
let field_6895: Record<number, (MiniMenuGroup | undefined)[]> = {};
// 854 obf: bootstrap.rh.r
const field_6896 = new LinkedList();
// 854 obf: bootstrap.rh.t
let field_6897 = -1;

// 854 obf: bootstrap.rh.x
let field_6898: number;
let field_6899: number;
let field_6900: number;
let field_6901: number;
// 854 obf: bootstrap.rh.K
let field_6902: number;
let field_6903: number;
let field_6904: number;
let field_6905: number;
// 854 obf: bootstrap.rh.aU
let field_6906:
    | {
          // 854 obf: bootstrap._qmi
          method_3228: () => unknown;

          // 854 obf: bootstrap._euk
          method_1339: () => string;

          // 854 obf: bootstrap._cfo
          method_3529: () => number;
      }
    | undefined = undefined;

// 854 obf: bootstrap.rh.a0
let field_6907:
    | {
          // 854 obf: bootstrap._qlr
          method_3987: () => number;
      }
    | undefined = undefined;
// 854 obf: bootstrap.rh.i
let field_6908:
    | {
          method_3529: () => number;
          method_3987: () => number;
          method_3991: (arg0: string) => void;
          method_3269: () => number;
          method_353: () => unknown;
          method_3264: () => number;
      }
    | undefined = undefined;

// 854 obf: bootstrap.rh.aM
let field_6909 = new Array<null>(0);

// 854 obf: bootstrap.rh.aa
const field_6910 = 0;
// 854 obf: bootstrap.rh.aV
const field_6911 = 1;
// 854 obf: bootstrap.rh.aT
const field_6912 = 2;
// 854 obf: bootstrap.rh.m
let field_6913 = field_6910;
// 854 obf: bootstrap.rh.aO
let field_6914:
    | {
          // 854 obf: bootstrap._qmi
          method_3228: () => unknown;

          // 854 obf: bootstrap._euk
          method_1339: () => string;

          // 854 obf: bootstrap._cfo
          method_3529: () => number;
      }
    | undefined = undefined;
// 854 obf: bootstrap.rh.b
let field_6915: Cross;
// 854 obf: bootstrap.rh.av
let field_6916: unknown;

// 854 obf: bootstrap.rh.aZ
let field_6917: unknown;
// 854 obf: bootstrap.rh.ag
let field_6918:
    | {
          // 854 obf: bootstrap._zp
          method_3240: () => number;

          // 854 obf: bootstrap._yx
          method_3232: () => number;

          // 854 obf: bootstrap._zc
          method_3234: () => number;

          // 854 obf: bootstrap._yw
          method_3231: () => number;

          // 854 obf: bootstrap._zs
          method_1336: () => unknown;

          // 854 obf: bootstrap._zh
          method_3238: () => number;

          // 854 obf: bootstrap._zu
          method_3244: (
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4:
                  | unknown[]
                  | {
                        method_3529: () => number;
                        method_3987: () => number;
                        method_3991: (arg0: string) => void;
                        method_3269: () => number;
                        method_353: () => unknown;
                        method_3264: () => number;
                    }[],
              arg5: number,
              arg6: boolean,
              arg7?: number,
              arg8?: number,
              arg9?: number,
              arg10?: number,
              arg11?:
                  | {
                        method_3986: () => number;
                        field_4146: LinkedList;
                    }
                  | undefined,
              arg12?: LinkedList,
              arg13?: number
          ) => void;
      }
    | undefined = undefined;

// 854 obf: bootstrap.rh.ah
const method_5323 = MiniMenu.method_3666;

// 854 obf: bootstrap.rh.E
const field_6919 = 0;
// 854 obf: bootstrap.rh.af
const field_6920 = 8;
// 854 obf: bootstrap.rh._cef
MiniMenu.field_4129 = field_6920;
// 854 obf: bootstrap.rh.ae
const field_6921 = [
    MiniMenuAction.field_2751,
    MiniMenuAction.field_2752,
    MiniMenuAction.field_2753,
    MiniMenuAction.field_2754,
    MiniMenuAction.field_2755,
    MiniMenuAction.field_2756,
    MiniMenuAction.field_2757,
    MiniMenuAction.field_2758,
    MiniMenuAction.field_2759,
    MiniMenuAction.field_2760,
    MiniMenuAction.field_2781,
    MiniMenuAction.field_2782,
    MiniMenuAction.field_2783,
    MiniMenuAction.field_2784,
    MiniMenuAction.field_2785,
    MiniMenuAction.field_2786,
    MiniMenuAction.field_2787,
    MiniMenuAction.field_2788,
    MiniMenuAction.field_2789,
    MiniMenuAction.field_2790
];
// 854 obf: bootstrap.rh.ad
const field_6922 = new Array<string>(field_6920);
// 854 obf: bootstrap.rh.aY
const field_6923 = new Array<number>(field_6920);
// 854 obf: bootstrap.rh.W
const field_6924 = new Array<unknown>(field_6920);

// 854 obf: bootstrap.rh._ceg
MiniMenu.method_3968 = (arg0: number, arg1: string, arg2: number, arg3: unknown): void => {
    field_6922[arg0 - 1] = arg1;
    field_6923[arg0 - 1] = arg2;
    field_6924[arg0 - 1] = arg3;
};
// 854 obf: bootstrap.rh.G
let field_6925: string;
// 854 obf: bootstrap.rh.j
let field_6926 = -1;

// 854 obf: bootstrap.rh._cei
MiniMenu.method_3457 = (arg0: string, arg1: number): void => {
    field_6925 = arg0;
    field_6926 = arg1;
};
// 854 obf: bootstrap.rh.aP
const field_6927 = mat4.create();
// 854 obf: bootstrap.rh.a1
const field_6928 = new Float32Array(4);
// 854 obf: bootstrap.rh.ai
const field_6929 = new Float32Array(4);
// 854 obf: bootstrap.rh.aS
const field_6930 = vec3.create();
// 854 obf: bootstrap.rh.T
const field_6931: unknown[] = [];

// 854 obf: bootstrap.rh._bg
MiniMenu.method_1 = (arg0): void => {
    field_6870 = arg0;
    (MiniMenuInterfaceActions.method_1 as ((arg0: typeof field_6870) => void) & typeof MiniMenuInterfaceActions.method_1)(field_6870);
    (MiniMenuActionsThreeDView.method_1 as ((arg0: typeof field_6870) => void) & typeof MiniMenuActionsThreeDView.method_1)(field_6870);
    field_6915 = new Cross();
    field_6917 = (MiniMenuRenderer as ((arg0: typeof field_6870) => MiniMenuRenderer) & typeof MiniMenuRenderer)(field_6870);
    field_6916 = (
        MiniMenuGroupRenderer as ((arg0: typeof field_6870) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
    )(field_6870);
    method_5323(false);
    const var1 = field_6870.clientParameters.field_2597.value.id;
    MiniMenu.field_2146 = field_6873 = LocalisedText.field_2146[var1];
    MiniMenu.field_2016 = field_6874 = LocalisedText.field_2016[var1];
    MiniMenu.field_4160 = field_6875 = LocalisedText.field_2155[var1];
    MiniMenu.field_2147 = field_6876 = LocalisedText.field_2147[var1];
    MiniMenu.field_2029 = field_6877 = LocalisedText.field_2029[var1];
    MiniMenu.field_2150 = field_6878 = LocalisedText.field_2150[var1];
    MiniMenu.field_2161 = field_6879 = LocalisedText.field_2161[var1];
    MiniMenu.field_2145 = field_6880 = LocalisedText.field_2145[var1];
    MiniMenu.field_2151 = field_6881 = LocalisedText.field_2151[var1];
    field_6925 = LocalisedText.field_2148[var1];
    field_6885 = MiniMenuEntry({
        field_4147: '',
        field_4148: field_6874,
        field_4149: MiniMenuAction.field_2016,
        field_4150: -1,
        field_4151: -1,
        field_4152: -1,
        field_4153: 0,
        field_4154: 0,
        field_4155: true,
        otherLevel: false,
        field_4156: -1,
        field_4157: false,
        field_4158: null
    });
};
// 854 obf: bootstrap.rh.aA
const method_5324 = MiniMenu.method_1;

// 854 obf: bootstrap.rh._cau
MiniMenu.changeMainState = (arg0?: unknown, arg1?: unknown): void => {
    method_5311();
};
// 854 obf: bootstrap.rh.c
const method_5325 = MiniMenu.changeMainState;

// 854 obf: bootstrap.rh.ak
const method_5326 = (
    arg0: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap.y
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

// 854 obf: bootstrap.rh.am
const method_5327 = (
    arg0: {
        // 854 obf: bootstrap.eventOccurred
        eventOccurred: (
            arg0: {
                // 854 obf: bootstrap.position
                position: unknown;
            },
            arg1: unknown,
            arg2: unknown
        ) => boolean;
    },
    arg1: {
        // 854 obf: bootstrap.position
        position: unknown;
    }
): boolean =>
    arg0 !== undefined && arg0.eventOccurred(arg1, field_6870.interfaceManager.method_2906(), field_6870.interfaceManager.method_2907());

// 854 obf: bootstrap.rh._cfa
MiniMenu.method_3985 = (arg0, arg1: number, arg2: number): number => {
    arg2 += field_6918!.method_3240();
    for (let var1 = 0; var1 < arg1; var1++) {
        if (arg0.y > arg2 - field_6918!.method_3232() && arg0.y < arg2 + field_6918!.method_3234()) {
            return arg1 - 1 - var1;
        }
        arg2 += field_6918!.method_3231();
    }
    return -1;
};
// 854 obf: bootstrap.rh.V
const method_5328 = MiniMenu.method_3985;

// 854 obf: bootstrap.rh._rz
MiniMenu.method_291 = () => {
    field_6868.method_523(200);
    const var1 = field_6870.field_2329.method_2988();
    field_6915.method_291();
    field_6890 = 0;
    field_6892 = 0;
    field_6887.length = field_6886;
    let var2 = field_6886;
    for (let var3 = 0; var3 < var2; var3++) {
        const var4 = field_6887[var3];
        const var5 = var4.method_3987();
        if ((var5 as typeof var5 & { id: number }).id < 1e3) {
            field_6887.splice(var3, 1);
            var3--;
            var2--;
            if ((var5 as number | typeof MiniMenuAction.field_2763) === MiniMenuAction.field_2763 || (var5 as number | typeof MiniMenuAction.field_2730) === MiniMenuAction.field_2730 || (var5 as number | typeof MiniMenuAction.field_2735) === MiniMenuAction.field_2735 || (var5 as number | typeof MiniMenuAction.field_2743) === MiniMenuAction.field_2743 || (var5 as number | typeof MiniMenuAction.field_2741) === MiniMenuAction.field_2741 || (var5 as number | typeof MiniMenuAction.field_2742) === MiniMenuAction.field_2742 || (var5 as number | typeof MiniMenuAction.field_2762) === MiniMenuAction.field_2762) {
                field_6893[field_6892++] = var4;
            } else {
                field_6891[field_6890++] = var4;
            }
        }
    }
    field_6887.length = var2;
    field_6891.length = field_6890;
    field_6887.push.apply(
        field_6887,
        field_6891 as {
            method_3529: () => number;
            method_3987: () => number;
            method_3991: (arg0: string) => void;
            method_3269: () => number;
            method_353: () => unknown;
            method_3264: () => number;
        }[]
    );
    field_6893.length = field_6892;
    field_6887.push.apply(
        field_6887,
        field_6893 as {
            method_3529: () => number;
            method_3987: () => number;
            method_3991: (arg0: string) => void;
            method_3269: () => number;
            method_353: () => unknown;
            method_3264: () => number;
        }[]
    );
    const var6 = field_6887;
    if (field_6888 > 0) {
        field_6887 = field_6889 as {
            method_3529: () => number;
            method_3987: () => number;
            method_3991: (arg0: string) => void;
            method_3269: () => number;
            method_353: () => unknown;
            method_3264: () => number;
        }[];
        field_6886 = field_6888;
    }
    if (field_6886 > 1) {
        const var7 = field_6906;
        (field_6906 as
            | {
                  // 854 obf: bootstrap._qmi
                  method_3228: () => unknown;

                  // 854 obf: bootstrap._euk
                  method_1339: () => string;

                  // 854 obf: bootstrap._cfo
                  method_3529: () => number;
              }
            | {
                  method_3529: () => number;
                  method_3987: () => number;
                  method_3991: (arg0: string) => void;
                  method_3269: () => number;
                  method_353: () => unknown;
                  method_3264: () => number;
              }
            | undefined) = field_6887[field_6886 - 1];
        if (field_6909.length === 0 || (var7 !== undefined && !(var7 as typeof var7 & { method_3993: (arg0: unknown) => unknown }).method_3993(field_6906!.method_3228()))) {
            method_5310();
        }
        field_6907 = field_6887[field_6886 - 1];
        if (field_6886 > 2) {
            field_6908 = field_6887[field_6886 - 2];
        } else {
            field_6908 = undefined;
        }
    } else {
        field_6906 = undefined;
        field_6907 = undefined;
        field_6908 = undefined;
    }
    const var8 = field_6918!.method_1336();
    if (var8 === null) {
        return;
    }
    const var9 = (var8 as typeof var8 & { method_1320: () => unknown }).method_1320();
    if (!field_6882) {
        field_6883 =
            (field_6897 !== -1 && field_6886 >= field_6897) ||
            field_6918!.method_3231() * field_6886 + field_6918!.method_3238() > field_6870.field_261.getCanvasHeight();
    }
    let var10: unknown;
    const var11 = Mouse.method_1108();
    if (var11 !== undefined) {
        var10 = var11.position;
    } else {
        var10 = Mouse.method_1107();
    }
    if (field_6882) {
        if (
            (method_5327 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5327)(
                (
                    var1 as typeof var1 & {
                        method_2978: () => {
                            // 854 obf: bootstrap.eventOccurred
                            eventOccurred: (
                                arg0: {
                                    // 854 obf: bootstrap.position
                                    position: unknown;
                                },
                                arg1: unknown,
                                arg2: unknown
                            ) => boolean;
                        };
                    }
                ).method_2978(),
                var11
            )
        ) {
            if (
                field_6884 !== undefined &&
                method_5326(
                    var10 as {
                        // 854 obf: bootstrap.x
                        x: number;
                        // 854 obf: bootstrap.y
                        y: number;
                    },
                    field_6902,
                    field_6903,
                    field_6904,
                    field_6905
                )
            ) {
                const var12 = method_5328(var10 as { y: number }, field_6884.method_3986(), field_6903);
                if (var12 !== -1) {
                    let var13 = field_6884.field_4146.method_68();
                    for (let var14 = field_6884.field_4146.method_517(); var14 !== null; var14 = field_6884.field_4146.method_518()) {
                        if (var12 === --var13) {
                            (
                                method_5304 as ((
                                    arg0:
                                        | {
                                              // 854 obf: bootstrap._qlr
                                              method_3987: () => { execute: (arg0: unknown) => void; type: number };

                                              // 854 obf: bootstrap._qlv
                                              method_3265: () => number;
                                          }
                                        | undefined,
                                    arg1: typeof var10
                                ) => void) &
                                    typeof method_5304
                            )(
                                var14 as
                                    | {
                                          // 854 obf: bootstrap._qlr
                                          method_3987: () => { execute: (arg0: unknown) => void; type: number };

                                          // 854 obf: bootstrap._qlv
                                          method_3265: () => number;
                                      }
                                    | undefined,
                                var10
                            );
                        }
                    }
                }
                method_5306();
            } else if (
                method_5326(
                    var10 as {
                        // 854 obf: bootstrap.x
                        x: number;
                        // 854 obf: bootstrap.y
                        y: number;
                    },
                    field_6898,
                    field_6899,
                    field_6900,
                    field_6901
                )
            ) {
                if (!field_6883) {
                    const var15 = method_5328(var10 as { y: number }, field_6886, field_6899);
                    if (var15 !== -1) {
                        (
                            method_5304 as ((
                                arg0: {
                                    method_3529: () => number;
                                    method_3987: () => number;
                                    method_3991: (arg0: string) => void;
                                    method_3269: () => number;
                                    method_353: () => unknown;
                                    method_3264: () => number;
                                },
                                arg1: typeof var10
                            ) => void) &
                                typeof method_5304
                        )(field_6887[var15], var10);
                    }
                    method_5306();
                } else {
                    const var16 = method_5328(var10 as { y: number }, field_6894, field_6899);
                    if (var16 !== -1) {
                        let var17 = field_6896.method_68();
                        for (
                            let var18 = field_6896.method_517() as {
                                // 854 obf: bootstrap._npw
                                field_4146: LinkedList;

                                // 854 obf: bootstrap._npz
                                method_3986: () => number;
                            };
                            var18 !== null;
                            var18 = field_6896.method_518() as {
                                // 854 obf: bootstrap._npw
                                field_4146: LinkedList;

                                // 854 obf: bootstrap._npz
                                method_3986: () => number;
                            }
                        ) {
                            if (var16 === --var17) {
                                (
                                    method_5304 as ((
                                        arg0:
                                            | {
                                                  // 854 obf: bootstrap._qlr
                                                  method_3987: () => { execute: (arg0: unknown) => void; type: number };

                                                  // 854 obf: bootstrap._qlv
                                                  method_3265: () => number;
                                              }
                                            | undefined,
                                        arg1: typeof var10
                                    ) => void) &
                                        typeof method_5304
                                )(
                                    var18.field_4146.method_517() as
                                        | {
                                              // 854 obf: bootstrap._qlr
                                              method_3987: () => { execute: (arg0: unknown) => void; type: number };

                                              // 854 obf: bootstrap._qlv
                                              method_3265: () => number;
                                          }
                                        | undefined,
                                    var10
                                );
                                method_5306();
                            }
                        }
                    }
                }
            }
        } else {
            let var19 = false;
            if (field_6884 !== undefined) {
                if (
                    !method_5326(
                        var10 as {
                            // 854 obf: bootstrap.x
                            x: number;
                            // 854 obf: bootstrap.y
                            y: number;
                        },
                        field_6902,
                        field_6903,
                        field_6904,
                        field_6905,
                        10
                    )
                ) {
                    method_5307();
                } else {
                    var19 = true;
                }
            }
            if (!var19) {
                if (
                    !method_5326(
                        var10 as {
                            // 854 obf: bootstrap.x
                            x: number;
                            // 854 obf: bootstrap.y
                            y: number;
                        },
                        field_6898,
                        field_6899,
                        field_6900,
                        field_6901,
                        10
                    )
                ) {
                    method_5306();
                } else if (field_6883) {
                    const var20 = method_5328(var10 as { y: number }, field_6894, field_6899);
                    const var21 = field_6899 + field_6918!.method_3240() + (field_6894 - var20) * field_6918!.method_3231();
                    let var22 = field_6896.method_68();
                    if (var20 !== -1) {
                        for (
                            let var23 = field_6896.method_517() as {
                                // 854 obf: bootstrap._npw
                                field_4146: LinkedList;

                                // 854 obf: bootstrap._npz
                                method_3986: () => number;
                            };
                            var23 !== null;
                            var23 = field_6896.method_518() as {
                                // 854 obf: bootstrap._npw
                                field_4146: LinkedList;

                                // 854 obf: bootstrap._npz
                                method_3986: () => number;
                            }
                        ) {
                            if (var20 === --var22 && var23.method_3986() > 1) {
                                MiniMenu.method_3996(var23, var21);
                            }
                        }
                    }
                }
            }
        }
    } else {
        const var24 = (method_5327 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5327)(
            (
                var1 as typeof var1 & {
                    method_2975: () => {
                        // 854 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 854 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_2975(),
            var11
        );
        const var25 = (method_5327 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5327)(
            (
                var1 as typeof var1 & {
                    method_2976: () => {
                        // 854 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 854 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_2976(),
            var11
        );
        let var26 = (method_5327 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5327)(
            (
                var1 as typeof var1 & {
                    method_2977: () => {
                        // 854 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 854 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_2977(),
            var11
        );
        if (var24 || var25) {
            if ((field_6870.method_1704().method_1357() && field_6886 > 2) || method_5309()) {
                var26 = true;
            }
        }
        const var27 = ComponentDrag.method_2520() !== null || field_6870.interfaceManager.method_3521();
        if (var26 && field_6886 > 0) {
            if (!var27) {
                method_5305(
                    var10 as {
                        // 854 obf: bootstrap.x
                        x: number;
                        // 854 obf: bootstrap.y
                        y: number;
                    }
                );
            } else {
                field_6913 = field_6912;
            }
        } else if (var25) {
            if (field_6908 !== undefined) {
                (method_5304 as ((arg0: typeof field_6908, arg1: typeof var10) => void) & typeof method_5304)(field_6908, var10);
            }
        } else if (var24) {
            if (field_6906 != undefined) {
                if (var27) {
                    field_6913 = field_6911;
                    field_6914 = field_6906;
                } else {
                    (method_5304 as ((arg0: typeof field_6906, arg1: typeof var10) => void) & typeof method_5304)(field_6906, var10);
                }
            } else if (field_6870.interfaceManager.method_2779()) {
                field_6870.interfaceManager.method_2780();
            }
        }

        if (!var27) {
            field_6913 = field_6910;
            field_6914 = undefined;
        }
    }
    field_6888 = 0;
    field_6887 = var6;
};

// 854 obf: bootstrap.rh._cfb
MiniMenu.method_3515 = (arg0: {
    // 854 obf: bootstrap.x
    x: number;
    // 854 obf: bootstrap.y
    y: number;
}): void => {
    if (field_6913 === field_6911) {
        (method_5304 as ((arg0_2: typeof field_6914, arg1: typeof arg0) => void) & typeof method_5304)(field_6914, arg0);
    } else if (field_6913 === field_6912) {
        method_5305(arg0);
    }

    field_6913 = field_6910;
    field_6914 = undefined;
};
// 854 obf: bootstrap.rh.U
const method_5329 = MiniMenu.method_3515;

// 854 obf: bootstrap.rh.ax
method_5304 = (
    arg0:
        | {
              // 854 obf: bootstrap._qlr
              method_3987: () => { execute: (arg0: unknown) => void; type: number };

              // 854 obf: bootstrap._qlv
              method_3265: () => number;
          }
        | undefined,
    arg1
) => {
    if (field_6870.getMainState() === ClientState.field_944) {
        return;
    }
    const var1 = arg0!.method_3987();
    if (var1.execute !== undefined) {
        var1.execute(arg0);
        if ((var1 === MiniMenuAction.field_2204 && arg0!.method_3265() !== MiniMenuActionType.field_1978) || var1 === MiniMenuAction.field_2764 || var1 === MiniMenuAction.field_2763) {
            field_6915.method_3994(arg1.x, arg1.y, CrossType.field_3623);
        } else if (var1 !== MiniMenuAction.field_2016 && var1.type !== MiniMenuActionType.field_1978 && var1.type !== MiniMenuActionType.field_2729 && arg0!.method_3265() !== MiniMenuActionType.field_1978) {
            field_6915.method_3994(arg1.x, arg1.y, CrossType.field_3624);
        }
    }
    if (var1 === MiniMenuAction.field_2749) {
        return;
    }
    if (field_6870.interfaceManager.method_2779()) {
        field_6870.interfaceManager.method_2780();
    }
};

// 854 obf: bootstrap.rh.H
method_5305 = (arg0) => {
    if (!field_6870.field_2329.getGraphicsDefaults().method_2938()) {
        if (field_6886 === 1) {
            return;
        }
    }
    const var1 = field_6918!.method_1336();
    if (var1 === null) {
        return;
    }
    let var2 = (
        FontRenderer.method_1328 as ((
            arg0: typeof field_6873,
            arg1: { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_1328
    )(
        field_6873,
        var1 as { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } }
    );
    let var3: number;
    if (!field_6883) {
        for (let var4 = 0; var4 < field_6886; var4++) {
            const var5 = (
                method_5308 as ((
                    arg0: {
                        method_3529: () => number;
                        method_3987: () => number;
                        method_3991: (arg0: string) => void;
                        method_3269: () => number;
                        method_353: () => unknown;
                        method_3264: () => number;
                    },
                    arg1: typeof var1
                ) => number) &
                    typeof method_5308
            )(field_6887[var4], var1);
            if (var5 > var2) {
                var2 = var5;
            }
        }
        var2 += 8;
        var3 = field_6918!.method_3231() * field_6886 + 21;
        field_6901 = field_6918!.method_3231() * field_6886 + field_6918!.method_3238();
    } else {
        for (let var6 = field_6896.method_517(); var6 !== null; var6 = field_6896.method_518()) {
            const var7 = (var6 as typeof var6 & { field_4146: { method_517: () => unknown } }).field_4146.method_517();
            let var8 = (var7 as { method_3668: () => string }).method_3668();
            if (var8 === '') {
                var8 += (var6 as typeof var6 & { field_4146: { method_517: () => { method_1339: () => string } } }).field_4146
                    .method_517()
                    .method_1339();
            } else {
                var8 += '  >';
            }
            const var9 = (
                FontRenderer.method_1328 as ((
                    arg0: unknown,
                    arg1: {
                        method_1320: () => {
                            method_102: (arg0: unknown) => unknown;
                            method_101: (arg0: unknown, arg1: unknown) => unknown;
                        };
                    }
                ) => number) &
                    typeof FontRenderer.method_1328
            )(
                var8,
                var1 as {
                    method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown };
                }
            );
            if (var9 > var2) {
                var2 = var9;
            }
        }
        var2 += 8;
        var3 = field_6918!.method_3231() * field_6894 + 21;
        field_6901 = field_6918!.method_3231() * field_6894 + field_6918!.method_3238();
    }
    var2 += 10;
    let var10 = Math.floor(arg0.x - var2 / 2);
    if (var10 + var2 > field_6870.field_261.getCanvasWidth()) {
        var10 = field_6870.field_261.getCanvasWidth() - var2;
    }
    if (var10 < 0) {
        var10 = 0;
    }
    let var11 = arg0.y;
    if (var11 + var3 > field_6870.field_261.getCanvasHeight()) {
        var11 = field_6870.field_261.getCanvasHeight() - var3;
    }
    if (var11 < 0) {
        var11 = 0;
    }
    field_6898 = var10;
    field_6899 = var11;
    field_6900 = var2;
    field_6882 = true;
};

// 854 obf: bootstrap.rh._cfc
Object.defineProperty(MiniMenu, 'method_3996', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 854 obf: bootstrap._npw
            field_4146: LinkedList;

            // 854 obf: bootstrap._npz
            method_3986: () => number;
        },
        arg1: number
    ) => {
        if (!field_6882) {
            return;
        }
        const var1 = field_6918!.method_1336();
        if (var1 === null) {
            return;
        }
        let var2 = (
            FontRenderer.method_1328 as ((
                arg0: typeof field_6873,
                arg1: {
                    method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown };
                }
            ) => number) &
                typeof FontRenderer.method_1328
        )(
            field_6873,
            var1 as { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } }
        );
        for (let var3 = arg0.field_4146.method_517(); var3 !== null; var3 = arg0.field_4146.method_518()) {
            const var4 = method_5308(
                var3 as {
                    // 854 obf: bootstrap._qmi
                    method_3228: () => unknown[];

                    // 854 obf: bootstrap._qlz
                    method_3229: () => unknown;

                    // 854 obf: bootstrap._qlp
                    method_3667: () => string;

                    // 854 obf: bootstrap._qlo
                    method_3668: () => unknown;

                    // 854 obf: bootstrap._qmd
                    method_3669: () => unknown;
                },
                var1
            );
            if (var4 > var2) {
                var2 = var4;
            }
        }
        var2 += 8;
        const var5 = field_6918!.method_3231() * arg0.method_3986() + 21;
        field_6905 = field_6918!.method_3231() * arg0.method_3986() + field_6918!.method_3238();
        let var6 = field_6898 + field_6900;
        if (var6 + var2 > field_6870.field_261.getCanvasWidth()) {
            var6 = field_6898 - var2;
        }
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg1 - field_6918!.method_3238();
        if (var7 + var5 > field_6870.field_261.getCanvasHeight()) {
            var7 = field_6870.field_261.getCanvasHeight() - var5;
        }
        if (var7 < 0) {
            var7 = 0;
        }
        field_6902 = var6;
        field_6903 = var7;
        field_6904 = var2;
        field_6884 = arg0;
    }
});

// 854 obf: bootstrap.rh._cfe
MiniMenu.method_3652 = (): void => {
    method_5307();
    field_6882 = false;
    field_6906 = undefined;
    field_6908 = undefined;
};
// 854 obf: bootstrap.rh.R
method_5306 = MiniMenu.method_3652;

// 854 obf: bootstrap.rh.Y
method_5307 = () => {
    if (field_6884 === undefined) {
        return;
    }
    field_6884 = undefined;
};

// 854 obf: bootstrap.rh._cff
MiniMenu.method_3225 = (arg0): string => {
    let var1 = arg0.method_3667();
    if (arg0.method_3668() !== null && (arg0.method_3668() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_6875 as string, arg0.method_3668());
    }
    if (arg0.method_3669() !== null && (arg0.method_3669() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_6875 as string, arg0.method_3669());
    }
    return var1;
};
// 854 obf: bootstrap.rh.O
const method_5330 = MiniMenu.method_3225;
// 854 obf: bootstrap.rh.ao
field_6868 = new LRUCache<{
    // 854 obf: bootstrap._cfg
    field_1378: class_101 | undefined;
}>({
    // 854 obf: bootstrap.rh._qn
    cacheSize: 10,

    // 854 obf: bootstrap.rh._qq
    method_521(arg0: { field_1378: class_101 | undefined }): void {},

    // 854 obf: bootstrap.rh._qr
    method_520(arg0: { field_1378: class_101 | undefined }): void {
        arg0.field_1378!.method_302();
        arg0.field_1378 = undefined;
    }
});

// 854 obf: bootstrap.rh._cfh
MiniMenu.method_3226 = (arg0: unknown) => {
    let var1 = field_6868.find(arg0 as number);
    if (var1 === null) {
        const var2 = field_6870.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.field_463, Priority.HIGH);
        if (var2 === null || var2 === undefined) {
            return null;
        }
        const var3 = RAWDecoder.loadSprite(var2 as Packet);
        const var4 = RGBAImage.method_580(var3.getRGBA() as ArrayBuffer, var3.getWidth(), var3.getHeight(), 0);
        var1 = {
            field_4161: true,
            field_1378: var4,
            width: var3.getWidth(),
            height: var3.getHeight(),
            field_689: var3.method_548()
        };
        (field_6868.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_6868.put)(var1, 1, arg0);
    }
    return var1;
};
// 854 obf: bootstrap.rh.N
const method_5331 = MiniMenu.method_3226;

// 854 obf: bootstrap.rh.Z
method_5308 = (arg0, arg1: unknown): number => {
    const var1 = method_5330(arg0);
    let var2 = (
        FontRenderer.method_1328 as ((
            arg0: string,
            arg1: { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_1328
    )(
        var1,
        arg1 as { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } }
    );
    const var3 = arg0.method_3228();
    if (var3 !== null) {
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = method_5331(var3[var4]) as {
                // 854 obf: bootstrap._bsr
                field_689: { left: number; field_684: number };
                // 854 obf: bootstrap.width
                width: number;
            } | null;
            if (var5 !== null) {
                var2 += var5.field_689.left + var5.width + var5.field_689.field_684;
            }
        }
    }
    if (arg0.method_3229()) {
        const var6 = HardCodedSprites.method_2105(
            HardCodedSprites.field_2330.otherLevel as {
                field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                field_587: number;
            }
        );
        if (var6 !== null && var6[0] !== undefined && var6[0] !== null) {
            var2 += (var6[0].width as number) + 4;
        }
    }
    return var2;
};

// 854 obf: bootstrap.rh._cfl
MiniMenu.method_3997 = (): boolean => {
    if (field_6907 === undefined) {
        return false;
    }
    if ((field_6907.method_3987() as number | typeof MiniMenuAction.field_2769) === MiniMenuAction.field_2769) {
        return true;
    }
    return false;
};
// 854 obf: bootstrap.rh.J
method_5309 = MiniMenu.method_3997;

// 854 obf: bootstrap.rh._cfn
MiniMenu.method_3447 = (): string => {
    let var1 = '';
    let var2 = 0;
    if (HardCodedSprites.method_2105(HardCodedSprites.field_2330.field_2337 as { field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null; field_587: number; }) !== null) {
        var2 = HardCodedSprites.method_2105(
            HardCodedSprites.field_2330.field_2337 as {
                field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                field_587: number;
            }
        )!.length;
    }
    if (field_6870.interfaceManager.method_2779() && field_6886 < 2) {
        var1 =
            (field_6870.interfaceManager.method_3536() as number) +
            (field_6875 as number) +
            (field_6870.interfaceManager.method_3538() as number) +
            ' -> ';
    } else if (field_6906 !== undefined) {
        var1 = field_6906.method_1339();
        const var3 = field_6906.method_3228();
        if (var3 !== null) {
            for (let var4 = 0; var4 < (var3 as typeof var3 & { length: number }).length; var4++) {
                var1 = (var1.concat as ((arg0: string, arg1: string, arg2: number, arg3: string) => string) & typeof var1.concat)(
                    field_6875 as string,
                    '<img=',
                    var2 + var4,
                    '>'
                );
            }
        }
    }

    if (field_6886 > 2) {
        var1 = var1 + '<col=ffffff> / ' + (field_6886 - 2) + field_6876;
    }
    return var1;
};
// 854 obf: bootstrap.rh.F
const method_5332 = MiniMenu.method_3447;

// 854 obf: bootstrap.rh.aw
method_5310 = (): void => {
    field_6909.length = 0;
    if (field_6906 !== undefined && field_6906.method_3228() !== null) {
        const var1 = HardCodedSprites.method_2105(
            HardCodedSprites.field_2330.field_2337 as {
                field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                field_587: number;
            }
        );
        if (var1 !== null) {
            field_6909 = (field_6909.concat as ((arg0: typeof var1) => null[]) & typeof field_6909.concat)(var1);
        }
        const var2 = field_6906.method_3228();
        let var3: {} | null;
        for (let var4 = 0; var4 < (var2 as { length: number }).length; var4++) {
            var3 = method_5331((var2 as unknown[])[var4]);
            if (var3 !== null) {
                (field_6909.push as ((arg0: typeof var3) => number) & typeof field_6909.push)(var3);
            }
        }
    }
};

// 854 obf: bootstrap.rh._cfo
MiniMenu.method_3529 = () => {
    if (ComponentDrag.method_2520() !== null) {
        return -1;
    }
    if (!field_6882) {
        if (field_6906 === undefined) {
            return -1;
        } else {
            return field_6906.method_3529();
        }
    } else {
        const var1 = Mouse.method_1107();
        if (!field_6883) {
            const var2 = method_5328(var1, field_6886, field_6899);
            if (var2 !== -1) {
                return field_6887[var2].method_3529();
            }
        } else if (field_6884 !== undefined && method_5326(var1, field_6902, field_6903, field_6904, field_6905)) {
            const var3 = method_5328(var1, field_6884.method_3986(), field_6903);
            if (var3 !== -1) {
                let var4 = field_6884.method_3986();
                for (let var5 = field_6884.field_4146.method_517(); var5 !== null; var5 = field_6884.field_4146.method_518()) {
                    if (var3 === --var4) {
                        return (var5 as typeof var5 & { method_3529: () => number }).method_3529();
                    }
                }
            }
        } else {
            const var6 = method_5328(var1, field_6894, field_6899);
            if (var6 !== -1 && method_5326(var1, field_6898, field_6899, field_6900, field_6901)) {
                let var7 = field_6896.method_68();
                for (let var8 = field_6896.method_517(); var8 !== null; var8 = field_6896.method_518()) {
                    if (var6 === --var7) {
                        return (var8 as typeof var8 & { field_4146: { method_517: () => { method_3529: () => number } } }).field_4146
                            .method_517()
                            .method_3529();
                    }
                }
            }
        }

        return -1;
    }
};

// 854 obf: bootstrap.rh._beq
MiniMenu.method_64 = (): void => {
    field_6882 = false;
    field_6895 = {};
    field_6896.method_64();
    field_6894 = 0;
    field_6886 = 0;
    (field_6885 as typeof field_6885 & { field_577: unknown }).field_577 = undefined;
    (field_6885 as typeof field_6885 & { next: unknown }).next = undefined;
    (method_5321 as ((arg0: typeof field_6885) => void) & typeof method_5321)(field_6885);
    for (let var1 = 0; var1 < field_6931.length; var1++) {
        field_6931[var1] = undefined;
    }
};
// 854 obf: bootstrap.rh.ac
method_5311 = MiniMenu.method_64;

// 854 obf: bootstrap.rh.a4
const method_5333 = (arg0: {
    // 854 obf: bootstrap._lck
    method_2031: () => unknown[];
}) => {
    let var1: unknown[] | null = null;
    const var2 = arg0.method_2031();
    if (var2 !== null && var2.length > 0) {
        var1 = new Array<unknown>(0);

        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = field_6870.field_1662.method_1522(Js5ConfigGroup_.field_612.field_587, var2[var3]) as {
                // 854 obf: bootstrap._bgw
                method_2032: () => unknown;
            };
            if (var4 === null) {
                continue;
            }
            var1.push(var4.method_2032());
        }
    }
    return var1;
};

// 854 obf: bootstrap.rh._cfr
MiniMenu.method_3531 = (arg0): void => {
    let var1: unknown[] | null = null;
    if ((arg0.method_2693() as number) > 0) {
        const var2 = field_6870.field_1662.method_1522(Js5ConfigGroup_.field_597.field_587, arg0.method_2693());
        if (var2 !== null) {
            var1 = method_5333(
                var2 as {
                    // 854 obf: bootstrap._lck
                    method_2031: () => unknown[];
                }
            );
        }
    }
    if (field_6870.interfaceManager.method_2779()) {
        const var3 = field_6870.interfaceManager.method_3535();
        const var4 = var3 !== -1 ? field_6870.field_1662.method_1522(Js5ConfigGroup_.field_598.field_587, var3) : null;
        if ((field_6870.interfaceManager.method_2655(arg0) as ({ method_2618: () => boolean } | { method_2612: () => unknown } | { method_2613: (arg0: number) => unknown }) & { method_2618: () => unknown }).method_2618() && (field_6870.interfaceManager.method_3262() & TargetMask.field_1928) !== 0 && (var4 === null || arg0.getParam(var3, (var4 as typeof var4 & { method_2237: () => unknown }).method_2237()) !== (var4 as typeof var4 & { method_2237: () => unknown }).method_2237())) {
            (
                method_5320 as ((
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
                    typeof method_5320
            )(
                field_6870.interfaceManager.method_3536() as string | null,
                field_6870.interfaceManager.method_3538() + ' -> ' + arg0.method_2658(),
                field_6870.interfaceManager.method_3540(),
                MiniMenuAction.field_2762,
                arg0.method_2693(),
                0,
                arg0.getStaticID(),
                arg0.method_2624(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_2624(),
                false,
                var1
            );
        }
    }
    for (let var5 = 9; var5 >= 5; var5--) {
        const var6: string | null = method_5312(arg0, var5);
        if (var6 !== null) {
            (
                method_5320 as ((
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
                    typeof method_5320
            )(
                var6,
                arg0.method_2658() as string,
                field_6870.interfaceManager.method_3550(arg0, var5),
                MiniMenuAction.field_2769,
                arg0.method_2693(),
                var5 + 1,
                arg0.getStaticID(),
                arg0.method_2624(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_2624(),
                false,
                var1
            );
        }
    }
    const var7 = field_6870.interfaceManager.method_3551(arg0);
    if (var7 !== null) {
        (
            method_5320 as ((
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
                typeof method_5320
        )(
            var7,
            arg0.method_2658() as string,
            arg0.method_2667(),
            MiniMenuAction.field_2749,
            arg0.method_2693(),
            0,
            arg0.getStaticID(),
            arg0.method_2624(),
            true,
            false,
            arg0.getStaticID() * Math.pow(2, 32) + arg0.method_2624(),
            false,
            var1
        );
    }
    for (let var8 = 4; var8 >= 0; var8--) {
        const var9: string | null = method_5312(arg0, var8);
        if (var9 !== null) {
            (
                method_5320 as ((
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
                    typeof method_5320
            )(
                var9,
                arg0.method_2658() as string,
                field_6870.interfaceManager.method_3550(arg0, var8),
                MiniMenuAction.field_2761,
                arg0.method_2693(),
                var8 + 1,
                arg0.getStaticID(),
                arg0.method_2624(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_2624(),
                false,
                var1
            );
        }
    }
    if ((field_6870.interfaceManager.method_2655(arg0) as ({ method_2618: () => boolean } | { method_2612: () => unknown } | { method_2613: (arg0: number) => unknown }) & { method_2612: () => unknown }).method_2612()) {
        if (arg0.method_2663() !== null) {
            (
                method_5320 as ((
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
                    typeof method_5320
            )(
                arg0.method_2663() as string | null,
                '',
                -1,
                MiniMenuAction.field_2750,
                arg0.method_2693(),
                0,
                arg0.getStaticID(),
                arg0.method_2624(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_2624(),
                false,
                var1
            );
        } else {
            (
                method_5320 as ((
                    arg0: typeof field_6877,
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
                    typeof method_5320
            )(
                field_6877,
                '',
                -1,
                MiniMenuAction.field_2750,
                arg0.method_2693(),
                0,
                arg0.getStaticID(),
                arg0.method_2624(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_2624(),
                false,
                var1
            );
        }
    }
};
// 854 obf: bootstrap.rh.D
const method_5334 = MiniMenu.method_3531;

// 854 obf: bootstrap.rh.k
method_5312 = (arg0, arg1: number) => {
    const var1 = arg0.method_2680();
    if (!(field_6870.interfaceManager.method_2655(arg0) as ({ method_2618: () => boolean } | { method_2612: () => unknown } | { method_2613: (arg0: number) => unknown }) & { method_2613: (arg0: number) => unknown }).method_2613(arg1) && var1 !== undefined && var1.getOnOp() === null) {
        return null;
    } else {
        return arg0.method_2660(arg1);
    }
};

// 854 obf: bootstrap.rh._cfs
MiniMenu.method_2121 = (arg0): void => {
    const var1 = (
        (
            field_6870.method_2311() as (
                | { method_2315: () => { method_1446: () => unknown } }
                | { method_2315: () => { method_2043: () => unknown } }
                | { method_2315: () => { method_3638: () => unknown; method_3892: () => unknown; method_2547: () => unknown } }
                | { method_2315: () => { method_3638: () => unknown } }
                | { method_3925: () => boolean }
            ) & { method_2315: () => { method_1446: () => unknown } }
        ).method_2315() as ({ method_1446: () => unknown } | { method_2043: () => unknown } | { method_3638: () => unknown }) & {
            method_1446: () => unknown;
        }
    ).method_1446();
    const var2 = arg0.method_1446();
    method_5317(arg0, var2, var1, true);
};
// 854 obf: bootstrap.rh.B
const method_5335 = MiniMenu.method_2121;

// 854 obf: bootstrap.rh._cft
MiniMenu.method_3998 = (
    arg0: { method_2453: () => string[]; method_798: () => number; method_2454: () => string; method_2236: () => number } | undefined
): void => {
    const var1 = arg0!.method_2453();
    const var2 = arg0!.method_798();
    if (var1 !== undefined) {
        if (var1[4] !== undefined) {
            method_5320(
                var1[4],
                arg0!.method_2454(),
                -1,
                MiniMenuAction.field_2774,
                -1,
                var2,
                arg0!.method_2236(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[3] !== undefined) {
            method_5320(
                var1[3],
                arg0!.method_2454(),
                -1,
                MiniMenuAction.field_2773,
                -1,
                var2,
                arg0!.method_2236(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[2] !== undefined) {
            method_5320(
                var1[2],
                arg0!.method_2454(),
                -1,
                MiniMenuAction.field_2772,
                -1,
                var2,
                arg0!.method_2236(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[1] !== undefined) {
            method_5320(
                var1[1],
                arg0!.method_2454(),
                -1,
                MiniMenuAction.field_2771,
                -1,
                var2,
                arg0!.method_2236(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[0] !== undefined) {
            method_5320(
                var1[0],
                arg0!.method_2454(),
                -1,
                MiniMenuAction.field_2770,
                -1,
                var2,
                arg0!.method_2236(),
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
// 854 obf: bootstrap.rh.A
const method_5336 = MiniMenu.method_3998;

// 854 obf: bootstrap.rh._cfu
MiniMenu.method_3514 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
    const var1 = field_6870.sceneManager.method_2308();
    if (var1 === null) {
        return;
    }
    if (var1.method_1987()) {
        field_6931.length = 0;
        if (field_6870.field_3210.method_2490(arg0, arg1, field_6931)) {
            for (let var2 = 0; var2 < field_6931.length; var2++) {
                method_5336(
                    field_6931[var2] as
                        | { method_2453: () => string[]; method_798: () => number; method_2454: () => string; method_2236: () => number }
                        | undefined
                );
            }
        }
        return;
    }
    mat4.set(var1.method_2091() as number[] | Float32Array<ArrayBufferLike>, field_6927);
    mat4.method_24(var1.method_2206() as number[] | Float32Array<ArrayBufferLike>, field_6927, field_6927);
    const var3 = mat4.inverse(field_6927);
    if (var3 !== null) {
        field_6928[0] = (2 * arg0) / arg2 - 1;
        field_6928[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_6928[2] = -1;
        field_6928[3] = 1;
        mat4.method_35(field_6927, field_6928);
        field_6928[0] /= field_6928[3];
        field_6928[1] /= field_6928[3];
        field_6928[2] /= field_6928[3];
        field_6929[0] = (2 * arg0) / arg2 - 1;
        field_6929[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_6929[2] = 1;
        field_6929[3] = 1;
        mat4.method_35(field_6927, field_6929);
        field_6929[0] /= field_6929[3];
        field_6929[1] /= field_6929[3];
        field_6929[2] /= field_6929[3];
    } else {
        return;
    }
    if (!field_6870.interfaceManager.method_2779() || (field_6870.interfaceManager.method_3262() & TargetMask.field_3560) !== 0) {
        const var4 = (
            method_5315 as ((arg0: typeof var1, arg1: typeof field_6928, arg2: typeof field_6929, arg3: number) => number) &
                typeof method_5315
        )(var1, field_6928, field_6929, 4);
        let var5 = -1;
        let var6 = -1;
        if (var4 > 0) {
            const var7 = field_6928[0] + (field_6929[0] - field_6928[0]) * var4;
            const var8 = field_6928[2] + (field_6929[2] - field_6928[2]) * var4;
            const var9 = (
                field_6870.method_2311() as (
                    | { method_2315: () => { method_1446: () => unknown } }
                    | { method_2315: () => { method_2043: () => unknown } }
                    | { method_2315: () => { method_3638: () => unknown; method_3892: () => unknown; method_2547: () => unknown } }
                    | { method_2315: () => { method_3638: () => unknown } }
                    | { method_3925: () => boolean }
                ) & { method_2315: () => unknown }
            ).method_2315();
            var5 = Math.floor(
                (var7 + (((var9 as { method_2043: () => number }).method_2043() - 1) * MapConstants.field_982) / 2) / MapConstants.field_982
            );
            var6 = Math.floor(
                (var8 + (((var9 as { method_2043: () => number }).method_2043() - 1) * MapConstants.field_982) / 2) / MapConstants.field_982
            );
        }
        if (var5 !== -1 && var6 !== -1) {
            if (field_6870.interfaceManager.method_2779() && (field_6870.interfaceManager.method_3262() & TargetMask.field_3560) !== 0) {
                const var10 = field_6870.interfaceManager;
                const var11 = var10.method_3192().method_2520(var10.method_3261(), var10.method_3260() as number);
                if (var11 === null) {
                    var10.method_2780();
                } else {
                    method_5320(
                        var10.method_3536() as string | null,
                        ' -> ',
                        var10.method_3540(),
                        MiniMenuAction.field_2763,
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
                method_5314(var5, var6, MiniMenuActionType.field_648);
            }
        }
    }
    field_6931.length = 0;
    var1.method_2223(arg0, arg3 - arg1, field_6931);
    if (field_6931.length > 0) {
        (field_6931.sort as ((arg0: typeof method_5313) => unknown[]) & typeof field_6931.sort)(method_5313);
    }
    const var12 = (
        (
            field_6870.method_2311() as (
                | { method_2315: () => { method_1446: () => unknown } }
                | { method_2315: () => { method_2043: () => unknown } }
                | { method_2315: () => { method_3638: () => unknown; method_3892: () => unknown; method_2547: () => unknown } }
                | { method_2315: () => { method_3638: () => unknown } }
                | { method_3925: () => boolean }
            ) & { method_2315: () => { method_1446: () => unknown } }
        ).method_2315() as ({ method_1446: () => unknown } | { method_2043: () => unknown } | { method_3638: () => unknown }) & {
            method_1446: () => unknown;
        }
    ).method_1446();
    for (let var13 = 0; var13 < field_6931.length; var13++) {
        const var14 = field_6931[var13];
        const var15 = (var14 as { method_300: () => number }).method_300();
        const var16 = (var14 as { method_1446: () => unknown }).method_1446();
        if (var15 === EntityType.field_1042) {
            method_5317(
                var14 as
                    | {
                          // 854 obf: bootstrap._ohq
                          method_2114: () =>
                              | { method_1557: () => unknown; method_2027: () => string[]; method_2028: (arg0: number) => number }
                              | { method_2029: () => number };

                          // 854 obf: bootstrap._ffs
                          getDisplayName: () => string;

                          // 854 obf: bootstrap._ohv
                          method_2030: () => unknown;

                          // 854 obf: bootstrap._fue
                          method_1079: () => { method_1561: () => { method_74: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 854 obf: bootstrap._ipq
                          method_2312: () => number;

                          // 854 obf: bootstrap._oim
                          method_3877: () => number;
                      }
                    | undefined,
                var16,
                var12,
                false
            );
        } else if (var15 === EntityType.field_1043) {
            method_5316(
                var14 as
                    | {
                          // 854 obf: bootstrap._fue
                          method_1079: () => { method_1561: () => { method_74: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 854 obf: bootstrap._wnc
                          method_2333: (arg0: boolean) => string;

                          // 854 obf: bootstrap._vnt
                          method_3638: () => number;

                          // 854 obf: bootstrap._vnu
                          method_3891: () => number;

                          // 854 obf: bootstrap._ipq
                          method_2312: () => number;

                          // 854 obf: bootstrap._vnx
                          method_3893: () => unknown;

                          // 854 obf: bootstrap._vnw
                          method_3892: () => number;

                          // 854 obf: bootstrap._vny
                          method_2562: () => { method_2059: () => boolean; method_2030: () => number; getName: () => string };

                          // 854 obf: bootstrap._lcu
                          method_2547: () => number;

                          // 854 obf: bootstrap._vnr
                          method_2563: () => unknown;
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_1044) {
            method_5319(
                var14 as
                    | {
                          // 854 obf: bootstrap._fue
                          method_1079: () => { method_1561: () => { method_74: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 854 obf: bootstrap._blk
                          method_68: () => number;

                          // 854 obf: bootstrap._iar
                          method_3624: (arg0: number) => { field_3845: number };

                          // 854 obf: bootstrap._iap
                          method_3440: () => { field_1468: number[] };
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_1041 || var15 === EntityType.field_1051) {
            method_5318(
                var14 as
                    | {
                          // 854 obf: bootstrap._dud
                          method_1544: () => { getName: () => string; method_2027: () => string[]; method_2028: (arg0: number) => number };

                          // 854 obf: bootstrap._duf
                          method_1545: () => { method_798: () => number };

                          // 854 obf: bootstrap._fue
                          method_1079: () => { method_1561: () => { method_74: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 854 obf: bootstrap._dug
                          method_1546: () => { x: number; field_948: number };
                      }
                    | undefined,
                var16,
                var12
            );
        }
    }
};
// 854 obf: bootstrap.rh.z
const method_5337 = MiniMenu.method_3514;

// 854 obf: bootstrap.rh.q
method_5313 = (arg0, arg1): number => {
    if (arg0.method_3423 !== undefined || arg1.method_3423 !== undefined) {
        const var1 = arg0.node.method_1488();
        const var2 = arg1.node.method_1488();
        if (Math.floor(var1[0] / MapConstants.field_982) === Math.floor(var2[0] / MapConstants.field_982) && Math.floor(var1[2] / MapConstants.field_982) === Math.floor(var2[2] / MapConstants.field_982)) {
            if (arg0.method_3423 === undefined) {
                return -1;
            }
            if (arg1.method_3423 === undefined) {
                return 1;
            }
            return arg0.method_3423() - arg1.method_3423();
        }
    }
    return arg0.method_1079().method_1763() - arg1.method_1079().method_1763();
};

// 854 obf: bootstrap.rh._cfw
MiniMenu.method_3335 = (arg0: number, arg1: number, arg2: number): void => {
    method_5320(field_6925, '', field_6926, MiniMenuAction.field_2204, -1, arg2, arg0, arg1, true, false, (arg0 << 16) | arg1, false, null);
};
// 854 obf: bootstrap.rh.y
method_5314 = MiniMenu.method_3335;
// 854 obf: bootstrap.rh.aI
const field_6932 = 0.001;
// 854 obf: bootstrap.rh.aq
const field_6933 = new Float32Array(3);
const field_6934 = new Float32Array(3);

// 854 obf: bootstrap.rh.an
method_5315 = (arg0, arg1: Float32Array, arg2: Float32Array, arg3: number): number => {
    const var1 = (
        vec3.method_23 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof field_6930) => number[]) & typeof vec3.method_23
    )(arg2, arg1, field_6930);
    const var2 = (
        (
            field_6870.method_2311() as (
                | { method_2315: () => { method_1446: () => unknown } }
                | { method_2315: () => { method_2043: () => unknown } }
                | { method_2315: () => { method_3638: () => unknown; method_3892: () => unknown; method_2547: () => unknown } }
                | { method_2315: () => { method_3638: () => unknown } }
                | { method_3925: () => boolean }
            ) & { method_2315: () => { method_1446: () => unknown } }
        ).method_2315() as ({ method_1446: () => unknown } | { method_2043: () => unknown } | { method_3638: () => unknown }) & {
            method_1446: () => number;
        }
    ).method_1446();
    const var3 = arg0.method_1489();
    const var4 = arg0.method_1491();
    for (let var5 = 0; var5 < 1 + field_6932 * arg3; var5 += field_6932 * arg3) {
        (vec3.scale as ((arg0: typeof var1, arg1: number, arg2: typeof field_6933) => number[]) & typeof vec3.scale)(
            var1,
            var5,
            field_6933
        );
        (vec3.add as ((arg0: typeof field_6933, arg1_2: typeof arg1, arg2: typeof field_6933) => unknown[]) & typeof vec3.add)(
            field_6933,
            arg1,
            field_6933
        );
        let var6 = var2;
        if ((var6 as number) < 3) {
            if (var3.method_1490(Math.floor(field_6933[0] / MapConstants.field_982), Math.floor(field_6933[2] / MapConstants.field_982))) {
                (var6 as number)++;
            }
        }
        const var7 = (
            var4.method_1492 as ((arg0: typeof var6, arg1: number, arg2: number, arg3: boolean) => number) & typeof var4.method_1492
        )(var6, field_6933[0], field_6933[2], true);
        if (var7 > field_6933[1]) {
            if (arg3 === 1) {
                return var5;
            } else {
                if (var5 > 0) {
                    var5 -= field_6932 * arg3;
                }
                return var5 + method_5315(arg0, field_6934, field_6933, arg3 - 1) * field_6932 * arg3;
            }
        }
        vec3.set(field_6933, field_6934);
    }
    return -1;
};

// 854 obf: bootstrap.rh.aJ
method_5316 = (
    arg0:
        | {
              // 854 obf: bootstrap._fue
              method_1079: () => { method_1561: () => { method_74: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 854 obf: bootstrap._wnc
              method_2333: (arg0: boolean) => string;

              // 854 obf: bootstrap._vnt
              method_3638: () => number;

              // 854 obf: bootstrap._vnu
              method_3891: () => number;

              // 854 obf: bootstrap._ipq
              method_2312: () => number;

              // 854 obf: bootstrap._vnx
              method_3893: () => unknown;

              // 854 obf: bootstrap._vnw
              method_3892: () => number;

              // 854 obf: bootstrap._vny
              method_2562: () => { method_2059: () => boolean; method_2030: () => number; getName: () => string };

              // 854 obf: bootstrap._lcu
              method_2547: () => number;

              // 854 obf: bootstrap._vnr
              method_2563: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    if (field_6886 >= field_6872) {
        return;
    }
    const var1 = arg0!.method_1079().method_1561();
    if (var1 !== undefined && !var1.method_74(field_6928, field_6929)) {
        return;
    }
    const var2 = (
        field_6870.method_2311() as (
            | { method_2315: () => { method_1446: () => unknown } }
            | { method_2315: () => { method_2043: () => unknown } }
            | { method_2315: () => { method_3638: () => unknown; method_3892: () => unknown; method_2547: () => unknown } }
            | { method_2315: () => { method_3638: () => unknown } }
            | { method_3925: () => boolean }
        ) & { method_2315: () => unknown }
    ).method_2315();
    const var3 = (var2 as { method_3638: () => number }).method_3638();
    let var4 = arg0!.method_2333(true);
    const var5 = arg0!.method_3638();
    const var6 = arg0!.method_3891();
    if (arg0 === var2) {
        if (field_6870.interfaceManager.method_2779()) {
            if ((field_6870.interfaceManager.method_3262() & TargetMask.field_2161) !== 0) {
                method_5320(
                    field_6870.interfaceManager.method_3536() as string | null,
                    field_6870.interfaceManager.method_3538() + ' -> <col=ffffff>' + field_6879,
                    field_6870.interfaceManager.method_3540(),
                    MiniMenuAction.field_2742,
                    -1,
                    0,
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_2312(),
                    false,
                    null
                );
            }
        }
        return;
    }
    if (arg0!.method_3893() === 0) {
        let var7 = true;
        if ((var2 as { method_3892: () => number }).method_3892() !== -1 && arg0!.method_3892() !== -1) {
            if (Math.abs((var2 as { method_3892: () => number }).method_3892() - arg0!.method_3892()) > Math.min((var2 as { method_3892: () => number }).method_3892(), arg0!.method_3892())) {
                var7 = false;
            }
        }
        if (var5 >= var6) {
            var4 += (var7 ? method_5338(var5, var3) : '') + ' (' + field_6878 + var5 + ')';
        } else {
            var4 += (var7 ? method_5338(var5, var3) : '') + ' (' + field_6878 + var5 + '+' + (var6 - var5) + ')';
        }
    } else if (arg0!.method_3893() !== -1) {
        var4 += ' (' + field_6881 + arg0!.method_3893() + ')';
    }

    const var8 = arg0!.method_2562();
    let var9 = false;
    let var10 = 'ffffff';
    if (var8 !== undefined && var8 !== null && var8.method_2059()) {
        var9 = true;
        const var11 = var8.method_2030();
        var4 = var8.getName();
        var10 = 'ffff00';
        if (var11 !== 0) {
            const var12 = (
                (
                    field_6870.method_2311() as (
                        | { method_2315: () => { method_1446: () => unknown } }
                        | { method_2315: () => { method_2043: () => unknown } }
                        | { method_2315: () => { method_3638: () => unknown; method_3892: () => unknown; method_2547: () => unknown } }
                        | { method_2315: () => { method_3638: () => unknown } }
                        | { method_3925: () => boolean }
                    ) & { method_2315: () => { method_3638: () => unknown } }
                ).method_2315() as ({ method_1446: () => unknown } | { method_2043: () => unknown } | { method_3638: () => unknown }) & {
                    method_3638: () => unknown;
                }
            ).method_3638();
            var4 +=
                (method_5338 as ((arg0: number, arg1: typeof var12) => string) & typeof method_5338)(var11, var12) +
                ' (' +
                field_6878 +
                var11 +
                ')';
        }
    }
    if (arg1 !== arg2) {
        return;
    }
    if (field_6870.interfaceManager.method_2779()) {
        const var13 = field_6870.interfaceManager.method_3535();
        const var14 = var13 !== -1 ? field_6870.field_1662.method_1522(Js5ConfigGroup_.field_598.field_587, var13) : null;
        if ((field_6870.interfaceManager.method_3262() & TargetMask.field_1043) !== 0 && (var14 === null || (var14 as typeof var14 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var13, (var14 as typeof var14 & { method_2237: () => unknown }).method_2237()) !== (var14 as typeof var14 & { method_2237: () => unknown }).method_2237())) {
            method_5320(
                field_6870.interfaceManager.method_3536() as string | null,
                field_6870.interfaceManager.method_3538() + ' -> <col=' + var10 + '>' + var4,
                field_6870.interfaceManager.method_3540(),
                MiniMenuAction.field_2741,
                -1,
                arg0!.method_2312(),
                0,
                0,
                true,
                false,
                arg0!.method_2312(),
                false,
                null
            );
        }
    }
    const var15 = (
        field_6870.method_2311() as (
            | { method_2315: () => { method_1446: () => unknown } }
            | { method_2315: () => { method_2043: () => unknown } }
            | { method_2315: () => { method_3638: () => unknown; method_3892: () => unknown; method_2547: () => unknown } }
            | { method_2315: () => { method_3638: () => unknown } }
            | { method_3925: () => boolean }
        ) & { method_3925: () => unknown }
    ).method_3925();
    if (arg1 === arg2) {
        for (let var16 = field_6920 - 1; var16 >= 0; var16--) {
            if (field_6922[var16] !== undefined && field_6922[var16] !== null) {
                let var17 = 0;
                if (field_6922[var16] === field_6880) {
                    if (var15 && var5 > var3) {
                        var17 = 10;
                    }
                    if ((var2 as { method_2547: () => number }).method_2547() !== 0 && arg0!.method_2547() !== 0) {
                        if ((var2 as { method_2547: () => unknown }).method_2547() === arg0!.method_2547()) {
                            var17 = 10;
                        } else {
                            var17 = 0;
                        }
                    } else if (arg0!.method_2563()) {
                        var17 = 10;
                    }
                } else if (field_6924[var16]) {
                    var17 = 10;
                }

                method_5320(
                    field_6922[var16],
                    '<col=' + var10 + '>' + var4,
                    field_6923[var16],
                    field_6921[var16 + var17],
                    -1,
                    arg0!.method_2312(),
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_2312(),
                    false,
                    null
                );
            }
        }
    } else if (!var9) {
        method_5320('<col=cccccc>' + var4, '', -1, -1, -1, arg0!.method_2312(), 0, 0, true, false, arg0!.method_2312(), false, null);
    }

    if (arg1 === arg2 && !var9) {
        for (let var18 = 0; var18 < field_6886; var18++) {
            if ((field_6887[var18].method_3987() as number | typeof MiniMenuAction.field_2204) === MiniMenuAction.field_2204) {
                field_6887[var18].method_3991('<col=ffffff>' + var4);
                break;
            }
        }
    }
};

// 854 obf: bootstrap.rh.L
const method_5338 = (arg0: number, arg1: number): string => {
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

// 854 obf: bootstrap.rh.s
method_5317 = (
    arg0:
        | {
              // 854 obf: bootstrap._ohq
              method_2114: () =>
                  | { method_1557: () => unknown; method_2027: () => string[]; method_2028: (arg0: number) => number }
                  | { method_2029: () => number };

              // 854 obf: bootstrap._ffs
              getDisplayName: () => string;

              // 854 obf: bootstrap._ohv
              method_2030: () => unknown;

              // 854 obf: bootstrap._fue
              method_1079: () => { method_1561: () => { method_74: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 854 obf: bootstrap._ipq
              method_2312: () => number;

              // 854 obf: bootstrap._oim
              method_3877: () => number;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => {
    let var1: typeof MiniMenuAction.field_2736 | undefined;

    if (field_6886 >= field_6872) {
        return;
    }
    const var2 = arg0!.method_2114();
    if (var2 === null || var2 === undefined) {
        return;
    }
    let var3 = arg0!.getDisplayName();
    if (!(var2 as typeof var2 & { method_1557: () => unknown }).method_1557()) {
        return;
    }
    const var4 = arg0!.method_2030();
    if (var4 !== 0) {
        const var5 = (
            (
                field_6870.method_2311() as (
                    | { method_2315: () => { method_1446: () => unknown } }
                    | { method_2315: () => { method_2043: () => unknown } }
                    | { method_2315: () => { method_3638: () => unknown; method_3892: () => unknown; method_2547: () => unknown } }
                    | { method_2315: () => { method_3638: () => unknown } }
                    | { method_3925: () => boolean }
                ) & { method_2315: () => { method_3638: () => unknown } }
            ).method_2315() as ({ method_1446: () => unknown } | { method_2043: () => unknown } | { method_3638: () => unknown }) & {
                method_3638: () => unknown;
            }
        ).method_3638();
        var3 +=
            (method_5338 as ((arg0: number, arg1: typeof var5) => string) & typeof method_5338)(var4 as number, var5) +
            ' (' +
            field_6878 +
            var4 +
            ')';
    }
    const var6 = (method_5333 as ((arg0: typeof var2) => unknown[] | null) & typeof method_5333)(var2);
    if (arg1 !== arg2) {
        return;
    }
    const var7 = arg0!.method_1079().method_1561();
    if (var7 !== undefined && !var7.method_74(field_6928, field_6929)) {
        return;
    }
    if (field_6870.interfaceManager.method_2779()) {
        const var8 = field_6870.interfaceManager.method_3535();
        const var9 = var8 !== -1 ? field_6870.field_1662.method_1522(Js5ConfigGroup_.field_598.field_587, var8) : null;
        if ((field_6870.interfaceManager.method_3262() & TargetMask.field_1042) !== 0 && (var9 === null || (var9 as typeof var9 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var8, (var9 as typeof var9 & { method_2237: () => unknown }).method_2237()) !== (var9 as typeof var9 & { method_2237: () => unknown }).method_2237())) {
            method_5320(
                field_6870.interfaceManager.method_3536() as string | null,
                field_6870.interfaceManager.method_3538() + ' -> <col=ffff00>' + var3,
                field_6870.interfaceManager.method_3540(),
                MiniMenuAction.field_2735,
                -1,
                arg0!.method_2312(),
                0,
                0,
                true,
                false,
                arg0!.method_2312(),
                false,
                var6,
                arg3
            );
        }
    } else {
        const var10 = (var2 as typeof var2 & { method_2027: () => unknown }).method_2027();
        if (var10 === null) {
            return;
        }
        const var11 = arg0!.method_3877();
        for (let var12 = (var10 as typeof var10 & { length: number }).length - 1; var12 >= 0; var12--) {
            if ((var10 as typeof var10 & unknown[])[var12] === undefined || (var10 as typeof var10 & unknown[])[var12] === null || (var11 & (1 << var12)) !== 0) {
                continue;
            }

            if (var12 === 0) {
                var1 = MiniMenuAction.field_2736;
            } else if (var12 === 1) {
                var1 = MiniMenuAction.field_2737;
            } else if (var12 === 2) {
                var1 = MiniMenuAction.field_2738;
            } else if (var12 === 3) {
                var1 = MiniMenuAction.field_2739;
            } else if (var12 === 4) {
                var1 = MiniMenuAction.field_2740;
            } else if (var12 === 5) {
                var1 = MiniMenuAction.field_2767;
            }

            if ((arg0!.method_2114() as (| { method_1557: () => unknown; method_2027: () => string[]; method_2028: (arg0: number) => number } | { method_2029: () => number }) & { method_2029: () => number }).method_2029() === 1 && ((var10 as typeof var10 & string[])[var12] === LocalisedText.field_2145[field_6870.clientParameters.field_2597.value.id] || (var10 as typeof var10 & string[])[var12] === LocalisedText.field_2144[field_6870.clientParameters.field_2597.value.id]) && (arg0!.method_2030() as number) > (((field_6870.method_2311() as (| { method_2315: () => { method_1446: () => unknown } } | { method_2315: () => { method_2043: () => unknown } } | { method_2315: () => { method_3638: () => unknown; method_3892: () => unknown; method_2547: () => unknown; }; } | { method_2315: () => { method_3638: () => unknown } } | { method_3925: () => boolean }) & { method_2315: () => { method_3638: () => unknown } }).method_2315() as ({ method_1446: () => unknown } | { method_2043: () => unknown } | { method_3638: () => unknown }) & { method_3638: () => number }).method_3638() as number)) {
                var1 = (var1 as { id: number; type: 4 } & { field_2791: { id: number; type: 4 } }).field_2791;
            }
            let var13 = (var2 as typeof var2 & { method_2028: (arg0: number) => number }).method_2028(var12);
            if (var13 === -1) {
                var13 = field_6870.interfaceManager.method_3542();
            }
            method_5320(
                (var10 as typeof var10 & (string | null)[])[var12],
                '<col=ffff00>' + var3,
                var13,
                var1,
                -1,
                arg0!.method_2312(),
                0,
                0,
                true,
                false,
                arg0!.method_2312(),
                false,
                var6,
                arg3
            );
        }
    }
};

// 854 obf: bootstrap.rh.Q
method_5318 = (
    arg0:
        | {
              // 854 obf: bootstrap._dud
              method_1544: () => { getName: () => string; method_2027: () => string[]; method_2028: (arg0: number) => number };

              // 854 obf: bootstrap._duf
              method_1545: () => { method_798: () => number };

              // 854 obf: bootstrap._fue
              method_1079: () => { method_1561: () => { method_74: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 854 obf: bootstrap._dug
              method_1546: () => { x: number; field_948: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: typeof MiniMenuAction.field_2731 | undefined;

    const var2 = arg0!.method_1544();
    const var3 = arg0!.method_1545();
    if (arg1 !== arg2) {
        return;
    }
    const var4 = arg0!.method_1079().method_1561();
    if (var4 !== undefined && !var4.method_74(field_6928, field_6929)) {
        return;
    }
    const var5 = arg0!.method_1546();
    const var6 = (method_5333 as ((arg0: typeof var2) => unknown[] | null) & typeof method_5333)(var2);
    if (field_6870.interfaceManager.method_2779()) {
        const var7 = field_6870.interfaceManager.method_3535();
        const var8 = var7 !== -1 ? field_6870.field_1662.method_1522(Js5ConfigGroup_.field_598.field_587, var7) : null;
        if ((field_6870.interfaceManager.method_3262() & TargetMask.field_1041) !== 0 && (var8 === null || (var8 as typeof var8 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var7, (var8 as typeof var8 & { method_2237: () => unknown }).method_2237()) !== (var8 as typeof var8 & { method_2237: () => unknown }).method_2237())) {
            method_5320(
                field_6870.interfaceManager.method_3536() as string | null,
                field_6870.interfaceManager.method_3538() + ' -> <col=00ffff>' + var2.getName(),
                field_6870.interfaceManager.method_3540(),
                MiniMenuAction.field_2730,
                -1,
                var3.method_798(),
                var5.x,
                var5.field_948,
                true,
                false,
                (var5.x << 16) | var5.field_948,
                false,
                var6
            );
        }
    } else {
        const var9 = var2.method_2027();
        if (var9 === null) {
            return;
        }
        for (let var10 = var9.length - 1; var10 >= 0; var10--) {
            if (var9[var10] === undefined || var9[var10] === null) {
                continue;
            }

            if (var10 === 0) {
                var1 = MiniMenuAction.field_2731;
            } else if (var10 === 1) {
                var1 = MiniMenuAction.field_2732;
            } else if (var10 === 2) {
                var1 = MiniMenuAction.field_2733;
            } else if (var10 === 3) {
                var1 = MiniMenuAction.field_2734;
            } else if (var10 === 4) {
                var1 = MiniMenuAction.field_2765;
            } else if (var10 === 5) {
                var1 = MiniMenuAction.field_2766;
            }

            let var11 = var2.method_2028(var10);
            if (var11 === -1) {
                var11 = field_6870.interfaceManager.method_3542();
            }
            method_5320(
                var9[var10],
                '<col=00ffff>' + var2.getName(),
                var11,
                var1,
                -1,
                var3.method_798(),
                var5.x,
                var5.field_948,
                true,
                false,
                (var5.x << 16) | var5.field_948,
                false,
                var6
            );
        }
    }
};

// 854 obf: bootstrap.rh.X
method_5319 = (
    arg0:
        | {
              // 854 obf: bootstrap._fue
              method_1079: () => { method_1561: () => { method_74: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 854 obf: bootstrap._blk
              method_68: () => number;

              // 854 obf: bootstrap._iar
              method_3624: (arg0: number) => { field_3845: number };

              // 854 obf: bootstrap._iap
              method_3440: () => { field_1468: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: {
        // 854 obf: bootstrap.toString
        toString: (arg0: number) => string;
    };
    let var2: typeof MiniMenuAction.field_2744 | undefined;

    if (arg1 !== arg2) {
        return;
    }
    const var3 = arg0!.method_1079().method_1561();
    if (var3 !== undefined && !var3.method_74(field_6928, field_6929)) {
        return;
    }
    for (let var4 = arg0!.method_68() - 1; var4 >= 0; var4--) {
        const var5 = arg0!.method_3624(var4);
        const var6 = field_6870.field_1662.method_1522(Js5ConfigGroup_.field_597.field_587, var5.field_3845);
        if (var6 === null) {
            return;
        }
        const var7 = field_6870.field_2329.method_2988();

        if ((var6 as typeof var6 & { method_3616: () => unknown }).method_3616()) {
            var1 = (
                var6 as typeof var6 & {
                    method_3617: () => {
                        // 854 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_3617();
        } else if ((var6 as typeof var6 & { isMembers: () => unknown }).isMembers()) {
            var1 = (
                var7 as typeof var7 & {
                    method_2979: () => {
                        // 854 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_2979()!;
        } else {
            var1 = (
                var7 as typeof var7 & {
                    method_2980: () => {
                        // 854 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_2980()!;
        }

        const var8 = method_5333(
            var6 as {
                // 854 obf: bootstrap._lck
                method_2031: () => unknown[];
            }
        );
        const var9 = field_6870.interfaceManager;
        if (arg1 === arg2) {
            const var10 = Math.floor(arg0!.method_3440().field_1468[0] / MapConstants.field_982);
            const var11 = Math.floor(arg0!.method_3440().field_1468[2] / MapConstants.field_982);
            if (var9.method_2779()) {
                let var12: {
                    // 854 obf: bootstrap._yg
                    method_2237: () => unknown;

                    // 854 obf: bootstrap.getDefaultInt
                    getDefaultInt: () => unknown;
                } | null = null;
                if (var9.method_3535() !== -1) {
                    var12 = field_6870.field_1662.method_1522(Js5ConfigGroup_.field_598.field_587, var9.getTargetParam()) as {
                        // 854 obf: bootstrap._yg
                        method_2237: () => unknown;

                        // 854 obf: bootstrap.getDefaultInt
                        getDefaultInt: () => unknown;
                    } | null;
                }
                if ((var9.method_3262() & TargetMask.field_1044) !== 0 && (var12 === null || (var6 as typeof var6 & { getParam: (arg0: unknown, arg1: unknown) => unknown }).getParam(var9.getTargetParam(), var12.method_2237()) !== var12.getDefaultInt())) {
                    method_5320(
                        var9.method_3536() as string | null,
                        var9.method_3538() +
                            ' -> <col=' +
                            var1.toString(16) +
                            '> ' +
                            (var6 as typeof var6 & { getName: () => string }).getName(),
                        var9.method_3540(),
                        MiniMenuAction.field_2743,
                        -1,
                        var5.field_3845,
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
            const var13 = (var6 as typeof var6 & { method_3618: () => unknown }).method_3618();
            for (let var14 = (var13 as { length: number }).length - 1; var14 >= 0; var14--) {
                if ((var13 as unknown[])[var14] !== null) {
                    let var15 = var9.method_3542();
                    if (var14 == 0) {
                        var2 = MiniMenuAction.field_2744;
                    } else if (var14 == 1) {
                        var2 = MiniMenuAction.field_2745;
                    } else if (var14 == 2) {
                        var2 = MiniMenuAction.field_2746;
                    } else if (var14 == 3) {
                        var2 = MiniMenuAction.field_2747;
                    } else if (var14 == 4) {
                        var2 = MiniMenuAction.field_2748;
                    } else if (var14 == 5) {
                        var2 = MiniMenuAction.field_2768;
                    }

                    const var16 = (var6 as typeof var6 & { method_2028: (arg0: number) => number }).method_2028(var14);
                    if (var16 !== -1) {
                        var15 = var16;
                    }
                    method_5320(
                        (var13 as (string | null)[])[var14],
                        '<col=' + var1.toString(16) + '>' + (var6 as typeof var6 & { getName: () => string }).getName(),
                        var15,
                        var2,
                        -1,
                        var5.field_3845,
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

// 854 obf: bootstrap.rh.o
method_5320 = (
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
    if (field_6882 || field_6886 >= field_6871) {
        return;
    }
    if (arg2 === -1) {
        arg2 = field_6870.interfaceManager.method_3541();
    }
    if (arg12 !== null && arg12 !== undefined) {
        for (let var1 = 0; var1 < arg12.length; var1++) {
            method_5331(arg12[var1]);
        }
    }
    const var2 = (
        MiniMenuEntry as ((arg0: {
            field_4148: string | null;
            field_4147: string;
            field_4149: MiniMenuAction | -1 | undefined;
            field_4150: number;
            field_4162: MiniMenuAction | -1 | undefined;
            field_4151: number;
            field_4152: number;
            field_4153: number;
            field_4154: number;
            field_4155: boolean;
            otherLevel: boolean;
            field_4156: number;
            field_4157: boolean;
            field_4158: unknown[] | null | undefined;
        }) => MiniMenuEntry) &
            typeof MiniMenuEntry
    )({
        field_4148: arg0,
        field_4147: arg1,
        field_4149: arg3,
        field_4150: arg2,
        field_4162: arg3,
        field_4151: arg4,
        field_4152: arg5,
        field_4153: arg6,
        field_4154: arg7,
        field_4155: arg8,
        otherLevel: arg9,
        field_4156: arg10,
        field_4157: arg11,
        field_4158: arg12
    });
    (method_5321 as ((arg0: typeof var2, arg1: typeof arg13) => void) & typeof method_5321)(var2, arg13);
};

// 854 obf: bootstrap.rh.aW
method_5321 = (arg0, arg1?: boolean): void => {
    if (arg1) {
        field_6889[field_6888++] = arg0;
    } else {
        field_6887[field_6886++] = arg0;
    }
    let var1: MiniMenuGroup | undefined = undefined;
    if (!arg0.method_3990() && arg0.method_3668() !== '') {
        const var2 = arg0.method_3989();
        const var3 = field_6895[var2];
        if (var3 !== undefined) {
            var1 = var3[arg0.method_3668() as number];
            if (var1 === undefined) {
                var3[arg0.method_3668() as number] = new MiniMenuGroup(arg0.method_3668());
                var1 = field_6895[var2][arg0.method_3668() as number];
            }
        } else {
            var1 = new MiniMenuGroup(arg0.method_3668());
            (field_6895[var2] as (MiniMenuGroup | undefined)[] | Record<number, MiniMenuGroup | undefined>) = {};
            field_6895[var2][arg0.method_3668() as number] = var1;
        }
    } else {
        var1 = new MiniMenuGroup(arg0.method_3668());
    }
    if ((var1!.method_842 as ((arg0_2: typeof arg0) => boolean) & typeof MiniMenuGroup.prototype.method_842)(arg0)) {
        method_5322(var1);
    }
};

// 854 obf: bootstrap.rh._che
MiniMenu.method_3530 = (arg0: number): void => {
    for (const var1 in field_6887) {
        const var2 = field_6887[var1];
        if ((var2.method_3987() as number & { type: number }).type === MiniMenuActionType.field_1978 && var2.method_3269() >> 16 === arg0) {
            (
                field_6887.splice as ((
                    arg0: string,
                    arg1: number
                ) => {
                    method_3529: () => number;
                    method_3987: () => number;
                    method_3991: (arg0: string) => void;
                    method_3269: () => number;
                    method_353: () => unknown;
                    method_3264: () => number;
                }[]) &
                    typeof field_6887.splice
            )(var1, 1);
            field_6886--;
        }
    }
};

// 854 obf: bootstrap.rh.aQ
method_5322 = (arg0: MiniMenuGroup | undefined): void => {
    let var1 = false;
    if ((arg0 as typeof arg0 & { field_577: unknown }).field_577 !== undefined) {
        (field_6896.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6896.unlink)(arg0);
    }
    for (let var2 = field_6896.method_517(); var2 !== null; var2 = field_6896.method_518()) {
        if (MiniMenuPriority.method_2299((arg0!.method_976() as number & { id: number }).id, (var2 as typeof var2 & { method_976: () => { id: number } }).method_976().id)) {
            (field_6896.method_515 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof field_6896.method_515)(arg0, var2);
            var1 = true;
            break;
        }
    }
    if (!var1) {
        (field_6896.method_514 as ((arg0_2: typeof arg0) => void) & typeof field_6896.method_514)(arg0);
    }
    field_6894 = field_6896.method_68();
};

// 854 obf: bootstrap.rh._chg
MiniMenu.method_3889 = (arg0: unknown): boolean => {
    for (let var1 = 0; var1 < field_6886; var1++) {
        const var2 = field_6887[var1];
        if ((var2.method_3987() as number & { type: number }).type === MiniMenuActionType.field_1042 && var2.method_353() === arg0) {
            return true;
        }
    }
    return false;
};

// 854 obf: bootstrap.rh._jg
Object.defineProperty(MiniMenu, 'mainDraw', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        (field_6915.mainDraw as ((arg0: unknown) => ReturnType<typeof field_6915.mainDraw>) & typeof field_6915.mainDraw)(
            field_6870.field_261.field_1369
        );
        if (!field_6882) {
            return;
        }
        if (field_6888 > 0) {
            field_6918!.method_3244(field_6898, field_6899, field_6900, field_6901, field_6889, field_6888, false);
        } else {
            field_6918!.method_3244(
                field_6898,
                field_6899,
                field_6900,
                field_6901,
                field_6887,
                field_6886,
                field_6883,
                field_6902,
                field_6903,
                field_6904,
                field_6905,
                field_6884,
                field_6896,
                field_6894
            );
        }
    }
});
// 854 obf: bootstrap.rh.M
const method_5339 = MiniMenu.mainDraw;

// 854 obf: bootstrap.rh._chi
MiniMenu.method_3984 = () => {
    if (!field_6882) {
        return;
    }
    method_5306();
    let var1 = field_6898 + field_6900 / 2;
    if (field_6898 + field_6900 > field_6870.field_261.getCanvasWidth()) {
        var1 = field_6870.field_261.getCanvasWidth() - field_6900;
    }
    if (var1 < 0) {
        var1 = 0;
    }
    method_5305({ x: var1, y: field_6899 });
};
// 854 obf: bootstrap.rh.a3
const method_5340 = MiniMenu.method_3984;

// 854 obf: bootstrap.rh._chk
MiniMenu.method_3648 = (arg0: unknown, arg1: number): boolean => {
    const var1 = field_6870.interfaceManager.method_3192();
    if (!field_6882 || var1 === undefined) {
        return false;
    }
    const var2 = var1.method_2520(arg0, arg1);
    if (var2 === null) {
        return false;
    }
    if (arg1 !== -1 || (var2.method_353 as () => number)() !== ComponentType.field_3217) {
        for (let var3 = 0; var3 < field_6886; var3++) {
            const var4:
                | {
                      // 854 obf: bootstrap._qlw
                      method_3264: () => number;

                      // 854 obf: bootstrap._qlx
                      method_3269: () => unknown;

                      // 854 obf: bootstrap._qlr
                      method_3987: () => { type: number };
                  }
                | {
                      method_3529: () => number;
                      method_3987: () => number;
                      method_3991: (arg0: string) => void;
                      method_3269: () => number;
                      method_353: () => unknown;
                      method_3264: () => number;
                  } = field_6887[var3];
            if (var4.method_3264() === arg1 && var4.method_3269() === (var2.getParentLayerID as () => number)() && (var4.method_3987() as number & { type: number }).type === MiniMenuActionType.field_1978) {
                return true;
            }
        }
    } else {
        for (let var5 = 0; var5 < field_6886; var5++) {
            const var6:
                | {
                      // 854 obf: bootstrap._qlw
                      method_3264: () => number;

                      // 854 obf: bootstrap._qlx
                      method_3269: () => unknown;

                      // 854 obf: bootstrap._qlr
                      method_3987: () => { type: number };
                  }
                | {
                      method_3529: () => number;
                      method_3987: () => number;
                      method_3991: (arg0: string) => void;
                      method_3269: () => number;
                      method_353: () => unknown;
                      method_3264: () => number;
                  } = field_6887[var5];
            if ((var6.method_3987() as number & { type: number }).type === MiniMenuActionType.field_1978) {
                let var7 = var1.getStaticComponent(var6.method_3269());
                while (var7 !== null && var7 !== undefined) {
                    if ((var7 as typeof var7 & { getParentLayerID: () => unknown }).getParentLayerID() === (var2.getParentLayerID as () => unknown)()) {
                        return true;
                    }
                    const var8 = var1.method_2733((var7 as typeof var7 & { getInterfaceID: () => unknown }).getInterfaceID(), false);
                    var7 = field_6870.interfaceManager.method_2738(
                        var7 as { getParentLayerID: () => unknown; getInterfaceID: () => unknown },
                        var8
                    );
                }
            }
        }
    }
    return false;
};
