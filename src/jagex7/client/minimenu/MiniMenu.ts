import type { class_11 } from '../../unidentified/class_11';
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

// 831 obf: bootstrap.bfh.aC
let method_5024: (
    arg0:
        | {
              // 831 obf: bootstrap._qjy
              method_3559: () => { execute: (arg0: unknown) => void; type: number };

              // 831 obf: bootstrap._qkb
              method_2950: () => number;
          }
        | undefined,
    arg1: {
        // 831 obf: bootstrap.x
        x: number;
        // 831 obf: bootstrap.y
        y: number;
    }
) => void;
// 831 obf: bootstrap.bfh.N
let method_5025: (arg0: {
    // 831 obf: bootstrap.x
    x: number;
    // 831 obf: bootstrap.y
    y: number;
}) => void;
// 831 obf: bootstrap.bfh.E
let method_5026: () => void;
// 831 obf: bootstrap.bfh.aa
let method_5027: () => void;
// 831 obf: bootstrap.bfh.aw
let field_6563: LRUCache;
// 831 obf: bootstrap.bfh.ab
let method_5028: (
    arg0: {
        // 831 obf: bootstrap._qks
        method_3311: () => unknown[];

        // 831 obf: bootstrap._qkh
        method_3312: () => unknown;

        // 831 obf: bootstrap._qjx
        method_3713: () => string;

        // 831 obf: bootstrap._qjw
        method_2951: () => unknown;

        // 831 obf: bootstrap._qkn
        method_3718: () => unknown;
    },
    arg1: unknown
) => number;
// 831 obf: bootstrap.bfh.y
let method_5029: () => boolean;
// 831 obf: bootstrap.bfh.aB
let method_5030: () => void;
// 831 obf: bootstrap.bfh.R
let method_5031: () => void;
// 831 obf: bootstrap.bfh.j
let method_5032: (
    arg0: { method_2290: () => { getOnOp: () => unknown }; method_2270: (arg0: number) => string },
    arg1: number
) => string | null;
// 831 obf: bootstrap.bfh.u
let method_5033: (
    arg0: {
        // 831 obf: bootstrap._fwu
        method_1290: () => { method_1888: () => number };
    },
    arg1: {
        // 831 obf: bootstrap._fwu
        method_1290: () => { method_1888: () => number };
    }
) => number;
// 831 obf: bootstrap.bfh.k
let method_5034: (arg0: number, arg1: number, arg2: number) => void;
// 831 obf: bootstrap.bfh.av
let method_5035: (
    arg0: {
        method_1679: () => { method_1680: (arg0: number, arg1: number) => unknown };
        method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number
) => number;
// 831 obf: bootstrap.bfh.aI
let method_5036: (
    arg0:
        | {
              // 831 obf: bootstrap._fwu
              method_1290: () => { method_1821: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 831 obf: bootstrap._wjk
              method_1746: (arg0: boolean) => string;

              // 831 obf: bootstrap._vlc
              method_1855: () => number;

              // 831 obf: bootstrap._vld
              method_1856: () => number;

              // 831 obf: bootstrap._iro
              method_1734: () => number;

              // 831 obf: bootstrap._vlg
              method_1858: () => unknown;

              // 831 obf: bootstrap._vle
              method_1857: () => number;

              // 831 obf: bootstrap._vli
              method_1859: () => { method_2657: () => boolean; method_2628: () => number; getName: () => string };

              // 831 obf: bootstrap._led
              method_1854: () => number;

              // 831 obf: bootstrap._vla
              method_1754: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 831 obf: bootstrap.bfh.A
let method_5037: (
    arg0:
        | {
              // 831 obf: bootstrap._oie
              method_3257: () =>
                  | { method_2472: () => unknown; method_2625: () => string[]; method_2626: (arg0: number) => number }
                  | { method_2627: () => number };

              // 831 obf: bootstrap._fiv
              getDisplayName: () => string;

              // 831 obf: bootstrap._oik
              method_2628: () => unknown;

              // 831 obf: bootstrap._fwu
              method_1290: () => { method_1821: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 831 obf: bootstrap._iro
              method_1734: () => number;

              // 831 obf: bootstrap._ojf
              method_3740: () => number;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => void;
// 831 obf: bootstrap.bfh.T
let method_5038: (
    arg0:
        | {
              // 831 obf: bootstrap._dws
              method_3086: () => { getName: () => string; method_2625: () => string[]; method_2626: (arg0: number) => number };

              // 831 obf: bootstrap._dwt
              method_2873: () => { method_658: () => number };

              // 831 obf: bootstrap._fwu
              method_1290: () => { method_1821: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 831 obf: bootstrap._dwv
              method_3087: () => { x: number; field_1989: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 831 obf: bootstrap.bfh.Z
let method_5039: (
    arg0:
        | {
              // 831 obf: bootstrap._fwu
              method_1290: () => { method_1821: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 831 obf: bootstrap._bmi
              method_155: () => number;

              // 831 obf: bootstrap._ico
              method_2476: (arg0: number) => { field_2940: number };

              // 831 obf: bootstrap._icn
              method_2475: () => { field_1920: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 831 obf: bootstrap.bfh.t
let method_5040: (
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
// 831 obf: bootstrap.bfh.aW
let method_5041: (
    arg0: {
        method_3717: () => unknown;
        method_2951: () => unknown;
        method_3716: () => number;
        method_3715: () => number;
        method_3559: () => number;
        method_3719: (arg0: string) => void;
        method_2949: () => number;
        method_1163: () => unknown;
        method_2948: () => number;
    },
    arg1?: boolean
) => void;
// 831 obf: bootstrap.bfh.aP
let method_5042: (arg0: MiniMenuGroup | undefined) => void;

// 831 obf: bootstrap.bfh.aD
let field_6565: {
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_2699: { value: { id: number } } };
    // 831 obf: bootstrap._cpq
    interfaceManager: {
        method_3692: () => unknown;
        method_3693: () => unknown;
        method_2359: () => unknown;
        method_2360: () => void;
        method_3727: () => unknown;
        method_3728: () => unknown;
        method_3729: () => number;
        method_2265: (
            arg0:
                | {
                      method_2303: () => unknown;
                      getParam: (arg0: number, arg1: unknown) => unknown;
                      method_2268: () => unknown;
                      getStaticID: () => number;
                      method_1735: () => number;
                      method_2277: () => number;
                      method_2273: () => unknown;
                      method_2290: () => { getOnOp: unknown };
                      method_2270: (arg0: number) => string;
                  }
                | { method_2290: () => { getOnOp: unknown }; method_2270: (arg0: number) => string }
        ) => { method_2185: () => boolean } | { method_2179: () => unknown } | { method_2180: (arg0: number) => unknown };
        method_3723: () => number;
        method_3730: () => number;
        method_3731: (
            arg0: {
                method_2303: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_2268: () => unknown;
                getStaticID: () => number;
                method_1735: () => number;
                method_2277: () => number;
                method_2273: () => unknown;
                method_2290: () => { getOnOp: unknown };
                method_2270: (arg0: number) => string;
            },
            arg1: number
        ) => number;
        method_3732: (arg0: {
            method_2303: () => unknown;
            getParam: (arg0: number, arg1: unknown) => unknown;
            method_2268: () => unknown;
            getStaticID: () => number;
            method_1735: () => number;
            method_2277: () => number;
            method_2273: () => unknown;
            method_2290: () => { getOnOp: unknown };
            method_2270: (arg0: number) => string;
        }) => string;
        method_3733: () => number;
        method_3734: () => number;
        method_1807: () => {
            method_1917: (arg0: unknown, arg1: number) => { method_1163: unknown; getParentLayerID: unknown };
            getStaticComponent: (arg0: unknown) => unknown;
            method_1815: (arg0: unknown, arg1: boolean) => unknown;
        };
        method_2315: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
        method_2944: () => unknown;
        method_2945: () => unknown;
        getTargetParam: () => unknown;
    };
    // 831 obf: bootstrap._bxs
    field_2119: {
        method_3517: () =>
            | { method_3735: () => unknown; method_3736: () => unknown; method_3737: () => unknown; method_3738: () => unknown }
            | { method_3518: () => unknown; method_3519: () => unknown };
        getGraphicsDefaults: () => { method_3739: () => unknown };
    };
    // 831 obf: bootstrap._bh
    field_936: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_1543: unknown };

    // 831 obf: bootstrap._clk
    method_2743: () => { method_1426: () => boolean };

    // 831 obf: bootstrap._cky
    getMainState: () => number;
    // 831 obf: bootstrap._bi
    js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
    // 831 obf: bootstrap._il
    field_1946: typeof ConfigProvider;

    // 831 obf: bootstrap._clb
    method_1810: () =>
        | { method_1690: () => { method_1637: () => unknown } }
        | { method_1690: () => { method_1750: () => unknown } }
        | { method_1690: () => { method_1855: () => unknown; method_1857: () => unknown; method_1854: () => unknown } }
        | { method_1690: () => { method_1855: () => unknown } }
        | { method_3173: () => boolean };
    // 831 obf: bootstrap._clu
    sceneManager: {
        method_1811: () => {
            method_1819: () => unknown;
            method_2421: () => unknown;
            method_3487: () => unknown;
            method_3502: (arg0: number, arg1: number, arg2: unknown[]) => void;
            method_1679: () => { method_1680: unknown };
            method_1681: () => { method_1682: unknown };
        };
    };
    // 831 obf: bootstrap._cpo
    field_4054: { method_2459: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
};
// 831 obf: bootstrap.bfh.r
const field_6566 = 500;
// 831 obf: bootstrap.bfh.aF
const field_6567 = 400;
// 831 obf: bootstrap.bfh.ay
let field_6568: string | undefined;

// 831 obf: bootstrap.bfh.ao
let field_6569: string;

// 831 obf: bootstrap.bfh.an
let field_6570: unknown;

// 831 obf: bootstrap.bfh.am
let field_6571: unknown;

// 831 obf: bootstrap.bfh.aj
let field_6572: string | undefined;

// 831 obf: bootstrap.bfh.ai
let field_6573: unknown;

// 831 obf: bootstrap.bfh.ag
let field_6574: unknown;

// 831 obf: bootstrap.bfh.af
let field_6575: string | undefined;

// 831 obf: bootstrap.bfh.ac
let field_6576: unknown;

// 831 obf: bootstrap.bfh.ae
let field_6577 = false;

// 831 obf: bootstrap.bfh.aG
let field_6578 = false;
// 831 obf: bootstrap.bfh.G
let field_6579:
    | {
          // 831 obf: bootstrap._nqy
          field_3686: LinkedList;

          // 831 obf: bootstrap._nrb
          method_3332: () => number;
      }
    | undefined = undefined;
// 831 obf: bootstrap.bfh.d
let field_6580: MiniMenuEntry;
// 831 obf: bootstrap.bfh.aM
let field_6581 = 0;

// Candidate method: _bfn = reset
// Candidate method: _bg = init

// 831 obf: bootstrap.bfh.a5
// 831 obf: bootstrap.bfh
export class MiniMenu {
    private constructor() {}

    // 831 obf: bootstrap.bfh._cdz
    static field_2634: string = field_6568!;

    // 831 obf: bootstrap.bfh._cea
    static field_337: unknown = field_6569;

    // 831 obf: bootstrap.bfh._cec
    static field_4080: unknown = field_6570;

    // 831 obf: bootstrap.bfh._cee
    static field_2635: unknown = field_6571;

    // 831 obf: bootstrap.bfh._ceg
    static field_2518: string = field_6572!;

    // 831 obf: bootstrap.bfh._cei
    static field_2638: unknown = field_6573;

    // 831 obf: bootstrap.bfh._cek
    static field_296: unknown = field_6574;

    // 831 obf: bootstrap.bfh._cel
    static field_2633: string = field_6575!;

    // 831 obf: bootstrap.bfh._cen
    static field_2639: unknown = field_6576;

    // 831 obf: bootstrap.bfh.isOpen
    static isOpen(): boolean {
        return field_6577;
    }

    // 831 obf: bootstrap.bfh._qk
    static method_1985(): number {
        return field_6581;
    }

    // 831 obf: bootstrap.bfh._ceo
    static method_3741(): number {
        return field_6589;
    }

    // 831 obf: bootstrap.bfh._ceq
    static method_3742(): number {
        return field_6592;
    }

    // 831 obf: bootstrap.bfh._cer
    static method_3743(arg0: number): void {
        field_6592 = arg0;
    }

    // 831 obf: bootstrap.bfh._ces
    static method_3744(): { method_3311: () => unknown; method_1409: () => string; method_3715: () => number } | undefined {
        return field_6601;
    }

    // 831 obf: bootstrap.bfh._cet
    static method_3745():
        | {
              method_3715: () => number;
              method_3559: () => number;
              method_3719: (arg0: string) => void;
              method_2949: () => number;
              method_1163: () => unknown;
              method_2948: () => number;
          }
        | undefined {
        return field_6603;
    }

    // 831 obf: bootstrap.bfh._ceu
    static method_3746(): unknown[] {
        return field_6604;
    }

    // 831 obf: bootstrap.bfh._cev
    static method_3747(): unknown {
        return field_6611;
    }

    // 831 obf: bootstrap.bfh._cew
    static method_3748(arg0: boolean): void {
        if (arg0) {
            field_6613 = field_6611 as
                | {
                      // 831 obf: bootstrap._zw
                      method_3323: () => number;

                      // 831 obf: bootstrap._zl
                      method_3315: () => number;

                      // 831 obf: bootstrap._zp
                      method_3317: () => number;

                      // 831 obf: bootstrap._zk
                      method_3314: () => number;

                      // 831 obf: bootstrap._baa
                      method_1406: () => unknown;

                      // 831 obf: bootstrap._zu
                      method_3321: () => number;

                      // 831 obf: bootstrap._bae
                      method_3327: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3715: () => number;
                                    method_3559: () => number;
                                    method_3719: (arg0: string) => void;
                                    method_2949: () => number;
                                    method_1163: () => unknown;
                                    method_2948: () => number;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3332: () => number;
                                    field_3686: { method_155: () => number; getFirst: () => unknown; getNext: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        } else {
            field_6613 = field_6612 as
                | {
                      // 831 obf: bootstrap._zw
                      method_3323: () => number;

                      // 831 obf: bootstrap._zl
                      method_3315: () => number;

                      // 831 obf: bootstrap._zp
                      method_3317: () => number;

                      // 831 obf: bootstrap._zk
                      method_3314: () => number;

                      // 831 obf: bootstrap._baa
                      method_1406: () => unknown;

                      // 831 obf: bootstrap._zu
                      method_3321: () => number;

                      // 831 obf: bootstrap._bae
                      method_3327: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3715: () => number;
                                    method_3559: () => number;
                                    method_3719: (arg0: string) => void;
                                    method_2949: () => number;
                                    method_1163: () => unknown;
                                    method_2948: () => number;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3332: () => number;
                                    field_3686: { method_155: () => number; getFirst: () => unknown; getNext: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 831 obf: bootstrap.bfh._cey
    static method_3749(): void {
        const var1 = field_6613 === field_6611;
        field_6611 = (
            MiniMenuGroupRenderer as ((arg0: typeof field_6565) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
        )(field_6565);
        if (var1) {
            field_6613 = field_6611 as
                | {
                      // 831 obf: bootstrap._zw
                      method_3323: () => number;

                      // 831 obf: bootstrap._zl
                      method_3315: () => number;

                      // 831 obf: bootstrap._zp
                      method_3317: () => number;

                      // 831 obf: bootstrap._zk
                      method_3314: () => number;

                      // 831 obf: bootstrap._baa
                      method_1406: () => unknown;

                      // 831 obf: bootstrap._zu
                      method_3321: () => number;

                      // 831 obf: bootstrap._bae
                      method_3327: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_3715: () => number;
                                    method_3559: () => number;
                                    method_3719: (arg0: string) => void;
                                    method_2949: () => number;
                                    method_1163: () => unknown;
                                    method_2948: () => number;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3332: () => number;
                                    field_3686: { method_155: () => number; getFirst: () => unknown; getNext: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 831 obf: bootstrap.bfh._cez
    static field_3901: number;

    // 831 obf: bootstrap.bfh._cfb
    static method_3568: (arg0: number, arg1: string, arg2: number, arg3: unknown) => void;

    // 831 obf: bootstrap.bfh._cfc
    static method_3750: (arg0: string, arg1: number) => void;

    // 831 obf: bootstrap.bfh._bg
    static method_21: (arg0: {
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_2699: { value: { id: number } } };
        // 831 obf: bootstrap._cpq
        interfaceManager: {
            method_3692: () => unknown;
            method_3693: () => unknown;
            method_2359: () => unknown;
            method_2360: () => void;
            method_3727: () => unknown;
            method_3728: () => unknown;
            method_3729: () => number;
            method_2265: (
                arg0:
                    | {
                          method_2303: () => unknown;
                          getParam: (arg0: number, arg1: unknown) => unknown;
                          method_2268: () => unknown;
                          getStaticID: () => number;
                          method_1735: () => number;
                          method_2277: () => number;
                          method_2273: () => unknown;
                          method_2290: () => { getOnOp: unknown };
                          method_2270: (arg0: number) => string;
                      }
                    | { method_2290: () => { getOnOp: unknown }; method_2270: (arg0: number) => string }
            ) => { method_2185: () => boolean } | { method_2179: () => unknown } | { method_2180: (arg0: number) => unknown };
            method_3723: () => number;
            method_3730: () => number;
            method_3731: (
                arg0: {
                    method_2303: () => unknown;
                    getParam: (arg0: number, arg1: unknown) => unknown;
                    method_2268: () => unknown;
                    getStaticID: () => number;
                    method_1735: () => number;
                    method_2277: () => number;
                    method_2273: () => unknown;
                    method_2290: () => { getOnOp: unknown };
                    method_2270: (arg0: number) => string;
                },
                arg1: number
            ) => number;
            method_3732: (arg0: {
                method_2303: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_2268: () => unknown;
                getStaticID: () => number;
                method_1735: () => number;
                method_2277: () => number;
                method_2273: () => unknown;
                method_2290: () => { getOnOp: unknown };
                method_2270: (arg0: number) => string;
            }) => string;
            method_3733: () => number;
            method_3734: () => number;
            method_1807: () => {
                method_1917: (arg0: unknown, arg1: number) => { method_1163: unknown; getParentLayerID: unknown };
                getStaticComponent: (arg0: unknown) => unknown;
                method_1815: (arg0: unknown, arg1: boolean) => unknown;
            };
            method_2315: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
            method_2944: () => unknown;
            method_2945: () => unknown;
            getTargetParam: () => unknown;
        };
        // 831 obf: bootstrap._bxs
        field_2119: {
            method_3517: () =>
                | { method_3735: () => unknown; method_3736: () => unknown; method_3737: () => unknown; method_3738: () => unknown }
                | { method_3518: () => unknown; method_3519: () => unknown };
            getGraphicsDefaults: () => { method_3739: () => unknown };
        };
        // 831 obf: bootstrap._bh
        field_936: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_1543: unknown };

        // 831 obf: bootstrap._clk
        method_2743: () => { method_1426: () => boolean };

        // 831 obf: bootstrap._cky
        getMainState: () => number;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;

        // 831 obf: bootstrap._clb
        method_1810: () =>
            | { method_1690: () => { method_1637: () => unknown } }
            | { method_1690: () => { method_1750: () => unknown } }
            | { method_1690: () => { method_1855: () => unknown; method_1857: () => unknown; method_1854: () => unknown } }
            | { method_1690: () => { method_1855: () => unknown } }
            | { method_3173: () => boolean };
        // 831 obf: bootstrap._clu
        sceneManager: {
            method_1811: () => {
                method_1819: () => unknown;
                method_2421: () => unknown;
                method_3487: () => unknown;
                method_3502: (arg0: number, arg1: number, arg2: unknown[]) => void;
                method_1679: () => { method_1680: unknown };
                method_1681: () => { method_1682: unknown };
            };
        };
        // 831 obf: bootstrap._cpo
        field_4054: { method_2459: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
    }) => void;

    // 831 obf: bootstrap.bfh._cbr
    static method_1898: (arg0?: unknown, arg1?: unknown) => void;

    // 831 obf: bootstrap.bfh._cfv
    static method_3331: (
        arg0: {
            // 831 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number
    ) => number;

    // 831 obf: bootstrap.bfh._cfx
    static method_3751: (
        arg0: {
            // 831 obf: bootstrap._nqy
            field_3686: LinkedList;

            // 831 obf: bootstrap._nrb
            method_3332: () => number;
        },
        arg1: number
    ) => undefined;

    // 831 obf: bootstrap.bfh._sg
    static method_434: () => void;

    // 831 obf: bootstrap.bfh._cfw
    static method_3752: (arg0: {
        // 831 obf: bootstrap.x
        x: number;
        // 831 obf: bootstrap.y
        y: number;
    }) => void;

    // 831 obf: bootstrap.bfh._cfy
    static method_3753: () => void;

    // 831 obf: bootstrap.bfh._cfz
    static method_3308: (arg0: {
        // 831 obf: bootstrap._qjx
        method_3713: () => string;

        // 831 obf: bootstrap._qjw
        method_2951: () => unknown;

        // 831 obf: bootstrap._qkn
        method_3718: () => unknown;
    }) => string;

    // 831 obf: bootstrap.bfh._cgc
    static method_3309: (arg0: unknown) => {} | null;

    // 831 obf: bootstrap.bfh._cge
    static method_3754: () => boolean;

    // 831 obf: bootstrap.bfh._cgf
    static method_3755: () => string;

    // 831 obf: bootstrap.bfh._cgh
    static method_3715: () => number;

    // 831 obf: bootstrap.bfh._bfn
    static method_154: () => void;

    // 831 obf: bootstrap.bfh._cgk
    static method_3756: (arg0: {
        // 831 obf: bootstrap._hqg
        method_2303: () => unknown;

        // 831 obf: bootstrap.getParam
        getParam: (arg0: number, arg1: unknown) => unknown;

        // 831 obf: bootstrap._hoj
        method_2268: () => unknown;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => number;

        // 831 obf: bootstrap._how
        method_2277: () => number;

        // 831 obf: bootstrap._hor
        method_2273: () => unknown;

        // 831 obf: bootstrap._hpo
        method_2290: () => { getOnOp: () => unknown };

        // 831 obf: bootstrap._hon
        method_2270: (arg0: number) => string;
    }) => void;

    // 831 obf: bootstrap.bfh._cgm
    static method_3757: (arg0: {
        method_1637: () => unknown;
        method_3257: () =>
            | { method_2472: () => unknown; method_2625: () => string[]; method_2626: (arg0: number) => number }
            | { method_2627: () => number };
        getDisplayName: () => string;
        method_2628: () => unknown;
        method_1290: () => { method_1821: () => { intersectLine: (arg0: unknown, arg1: unknown) => unknown } };
        method_1734: () => number;
        method_3740: () => number;
    }) => void;

    // 831 obf: bootstrap.bfh._cgo
    static method_3758: (
        arg0: { method_2408: () => string[]; method_658: () => number; method_2409: () => string; method_2405: () => number } | undefined
    ) => void;

    // 831 obf: bootstrap.bfh._cgp
    static method_3640: (arg0: number, arg1: number, arg2: number, arg3: number) => undefined;

    // 831 obf: bootstrap.bfh._cgq
    static method_3759: (arg0: number, arg1: number, arg2: number) => void;

    // 831 obf: bootstrap.bfh._chv
    static method_3760: (arg0: number) => void;

    // 831 obf: bootstrap.bfh._chw
    static method_3761: (arg0: unknown) => boolean;

    // 831 obf: bootstrap.bfh._iv
    static mainDraw: () => undefined;

    // 831 obf: bootstrap.bfh._chx
    static method_3330: () => undefined;

    // 831 obf: bootstrap.bfh._chz
    static method_3762: (arg0: unknown, arg1: number) => boolean;
}

// 831 obf: bootstrap.bfh.a3
let field_6582 = new Array<{
    method_3715: () => number;
    method_3559: () => number;
    method_3719: (arg0: string) => void;
    method_2949: () => number;
    method_1163: () => unknown;
    method_2948: () => number;
}>(field_6566);
// 831 obf: bootstrap.bfh.aQ
let field_6583 = 0;
// 831 obf: bootstrap.bfh.a
const field_6584 = new Array<unknown>(field_6566);
// 831 obf: bootstrap.bfh.g
let field_6585 = 0;
// 831 obf: bootstrap.bfh.ax
const field_6586 = new Array<unknown>(field_6566);
// 831 obf: bootstrap.bfh.c
let field_6587 = 0;
// 831 obf: bootstrap.bfh.S
const field_6588 = new Array<unknown>(field_6566);
// 831 obf: bootstrap.bfh.aq
let field_6589 = 0;

// 831 obf: bootstrap.bfh.K
let field_6590: Record<number, (MiniMenuGroup | undefined)[]> = {};
// 831 obf: bootstrap.bfh.v
const field_6591 = new LinkedList();
// 831 obf: bootstrap.bfh.B
let field_6592 = -1;

// 831 obf: bootstrap.bfh.H
let field_6593: number;
let field_6594: number;
let field_6595: number;
let field_6596: number;
// 831 obf: bootstrap.bfh.P
let field_6597: number;
let field_6598: number;
let field_6599: number;
let field_6600: number;
// 831 obf: bootstrap.bfh.aU
let field_6601:
    | {
          // 831 obf: bootstrap._qks
          method_3311: () => unknown;

          // 831 obf: bootstrap._exl
          method_1409: () => string;

          // 831 obf: bootstrap._cgh
          method_3715: () => number;
      }
    | undefined = undefined;

// 831 obf: bootstrap.bfh.a1
let field_6602:
    | {
          // 831 obf: bootstrap._qjy
          method_3559: () => number;
      }
    | undefined = undefined;
// 831 obf: bootstrap.bfh.h
let field_6603:
    | {
          method_3715: () => number;
          method_3559: () => number;
          method_3719: (arg0: string) => void;
          method_2949: () => number;
          method_1163: () => unknown;
          method_2948: () => number;
      }
    | undefined = undefined;

// 831 obf: bootstrap.bfh.aL
let field_6604 = new Array<null>(0);

// 831 obf: bootstrap.bfh.ad
const field_6605 = 0;
// 831 obf: bootstrap.bfh.aV
const field_6606 = 1;
// 831 obf: bootstrap.bfh.aT
const field_6607 = 2;
// 831 obf: bootstrap.bfh.o
let field_6608 = field_6605;
// 831 obf: bootstrap.bfh.aN
let field_6609:
    | {
          // 831 obf: bootstrap._qks
          method_3311: () => unknown;

          // 831 obf: bootstrap._exl
          method_1409: () => string;

          // 831 obf: bootstrap._cgh
          method_3715: () => number;
      }
    | undefined = undefined;
// 831 obf: bootstrap.bfh.b
let field_6610: Cross;
// 831 obf: bootstrap.bfh.aA
let field_6611: unknown;

// 831 obf: bootstrap.bfh.a0
let field_6612: unknown;
// 831 obf: bootstrap.bfh.al
let field_6613:
    | {
          // 831 obf: bootstrap._zw
          method_3323: () => number;

          // 831 obf: bootstrap._zl
          method_3315: () => number;

          // 831 obf: bootstrap._zp
          method_3317: () => number;

          // 831 obf: bootstrap._zk
          method_3314: () => number;

          // 831 obf: bootstrap._baa
          method_1406: () => unknown;

          // 831 obf: bootstrap._zu
          method_3321: () => number;

          // 831 obf: bootstrap._bae
          method_3327: (
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4:
                  | unknown[]
                  | {
                        method_3715: () => number;
                        method_3559: () => number;
                        method_3719: (arg0: string) => void;
                        method_2949: () => number;
                        method_1163: () => unknown;
                        method_2948: () => number;
                    }[],
              arg5: number,
              arg6: boolean,
              arg7?: number,
              arg8?: number,
              arg9?: number,
              arg10?: number,
              arg11?: { method_3332: () => number; field_3686: LinkedList } | undefined,
              arg12?: LinkedList,
              arg13?: number
          ) => void;
      }
    | undefined = undefined;

// 831 obf: bootstrap.bfh.Y
const method_5043 = MiniMenu.method_3748;

// 831 obf: bootstrap.bfh.L
const field_6614 = 0;
// 831 obf: bootstrap.bfh.W
const field_6615 = 8;
// 831 obf: bootstrap.bfh._cez
MiniMenu.field_3901 = field_6615;
// 831 obf: bootstrap.bfh.ak
const field_6616 = [
    MiniMenuAction.field_319,
    MiniMenuAction.field_320,
    MiniMenuAction.field_321,
    MiniMenuAction.field_322,
    MiniMenuAction.field_323,
    MiniMenuAction.field_324,
    MiniMenuAction.field_325,
    MiniMenuAction.field_326,
    MiniMenuAction.field_327,
    MiniMenuAction.field_328,
    MiniMenuAction.field_350,
    MiniMenuAction.field_351,
    MiniMenuAction.field_352,
    MiniMenuAction.field_353,
    MiniMenuAction.field_354,
    MiniMenuAction.field_355,
    MiniMenuAction.field_356,
    MiniMenuAction.field_357,
    MiniMenuAction.field_358,
    MiniMenuAction.field_359
];
// 831 obf: bootstrap.bfh.ah
const field_6617 = new Array<string>(field_6615);
// 831 obf: bootstrap.bfh.aZ
const field_6618 = new Array<number>(field_6615);
// 831 obf: bootstrap.bfh.V
const field_6619 = new Array<unknown>(field_6615);

// 831 obf: bootstrap.bfh._cfb
MiniMenu.method_3568 = (arg0: number, arg1: string, arg2: number, arg3: unknown): void => {
    field_6617[arg0 - 1] = arg1;
    field_6618[arg0 - 1] = arg2;
    field_6619[arg0 - 1] = arg3;
};
// 831 obf: bootstrap.bfh.M
let field_6620: string;
// 831 obf: bootstrap.bfh.i
let field_6621 = -1;

// 831 obf: bootstrap.bfh._cfc
MiniMenu.method_3750 = (arg0: string, arg1: number): void => {
    field_6620 = arg0;
    field_6621 = arg1;
};
// 831 obf: bootstrap.bfh.aO
const field_6622 = mat4.create();
// 831 obf: bootstrap.bfh.a2
const field_6623 = new Float32Array(4);
// 831 obf: bootstrap.bfh.ap
const field_6624 = new Float32Array(4);
// 831 obf: bootstrap.bfh.aR
const field_6625 = vec3.create();
// 831 obf: bootstrap.bfh.U
const field_6626: unknown[] = [];

// 831 obf: bootstrap.bfh._bg
MiniMenu.method_21 = (arg0): void => {
    field_6565 = arg0;
    (MiniMenuInterfaceActions.method_21 as ((arg0: typeof field_6565) => void) & typeof MiniMenuInterfaceActions.method_21)(field_6565);
    (MiniMenuActionsThreeDView.method_21 as ((arg0: typeof field_6565) => void) & typeof MiniMenuActionsThreeDView.method_21)(field_6565);
    field_6610 = new Cross();
    field_6612 = (MiniMenuRenderer as ((arg0: typeof field_6565) => MiniMenuRenderer) & typeof MiniMenuRenderer)(field_6565);
    field_6611 = (
        MiniMenuGroupRenderer as ((arg0: typeof field_6565) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
    )(field_6565);
    method_5043(false);
    const var1 = field_6565.clientParameters.field_2699.value.id;
    MiniMenu.field_2634 = field_6568 = LocalisedText.field_2634[var1];
    MiniMenu.field_337 = field_6569 = LocalisedText.field_337[var1];
    MiniMenu.field_4080 = field_6570 = LocalisedText.field_2643[var1];
    MiniMenu.field_2635 = field_6571 = LocalisedText.field_2635[var1];
    MiniMenu.field_2518 = field_6572 = LocalisedText.field_2518[var1];
    MiniMenu.field_2638 = field_6573 = LocalisedText.field_2638[var1];
    MiniMenu.field_296 = field_6574 = LocalisedText.field_296[var1];
    MiniMenu.field_2633 = field_6575 = LocalisedText.field_2633[var1];
    MiniMenu.field_2639 = field_6576 = LocalisedText.field_2639[var1];
    field_6620 = LocalisedText.field_2636[var1];
    field_6580 = MiniMenuEntry({
        field_4065: '',
        field_4066: field_6569,
        field_4067: MiniMenuAction.field_337,
        field_4068: -1,
        field_4069: -1,
        field_4070: -1,
        field_4071: 0,
        field_4072: 0,
        field_4073: true,
        otherLevel: false,
        field_4074: -1,
        field_4075: false,
        field_4076: null
    });
};
// 831 obf: bootstrap.bfh.aE
const method_5044 = MiniMenu.method_21;

// 831 obf: bootstrap.bfh._cbr
MiniMenu.method_1898 = (arg0?: unknown, arg1?: unknown): void => {
    method_5031();
};
// 831 obf: bootstrap.bfh.aY
const method_5045 = MiniMenu.method_1898;

// 831 obf: bootstrap.bfh.ar
const method_5046 = (
    arg0: {
        // 831 obf: bootstrap.x
        x: number;
        // 831 obf: bootstrap.y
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

// 831 obf: bootstrap.bfh.au
const method_5047 = (
    arg0: {
        // 831 obf: bootstrap.eventOccurred
        eventOccurred: (
            arg0: {
                // 831 obf: bootstrap.position
                position: unknown;
            },
            arg1: unknown,
            arg2: unknown
        ) => boolean;
    },
    arg1: {
        // 831 obf: bootstrap.position
        position: unknown;
    }
): boolean =>
    arg0 !== undefined && arg0.eventOccurred(arg1, field_6565.interfaceManager.method_3692(), field_6565.interfaceManager.method_3693());

// 831 obf: bootstrap.bfh._cfv
MiniMenu.method_3331 = (arg0, arg1: number, arg2: number): number => {
    arg2 += field_6613!.method_3323();
    for (let var1 = 0; var1 < arg1; var1++) {
        if (arg0.y > arg2 - field_6613!.method_3315() && arg0.y < arg2 + field_6613!.method_3317()) {
            return arg1 - 1 - var1;
        }
        arg2 += field_6613!.method_3314();
    }
    return -1;
};
// 831 obf: bootstrap.bfh.J
const method_5048 = MiniMenu.method_3331;

// 831 obf: bootstrap.bfh._sg
MiniMenu.method_434 = () => {
    field_6563.method_160(200);
    const var1 = field_6565.field_2119.method_3517();
    field_6610.method_434();
    field_6585 = 0;
    field_6587 = 0;
    field_6582.length = field_6581;
    let var2 = field_6581;
    for (let var3 = 0; var3 < var2; var3++) {
        const var4 = field_6582[var3];
        const var5 = var4.method_3559();
        if ((var5 as typeof var5 & { id: number }).id < 1e3) {
            field_6582.splice(var3, 1);
            var3--;
            var2--;
            if ((var5 as number | typeof MiniMenuAction.field_331) === MiniMenuAction.field_331 || (var5 as number | typeof MiniMenuAction.field_298) === MiniMenuAction.field_298 || (var5 as number | typeof MiniMenuAction.field_303) === MiniMenuAction.field_303 || (var5 as number | typeof MiniMenuAction.field_311) === MiniMenuAction.field_311 || (var5 as number | typeof MiniMenuAction.field_309) === MiniMenuAction.field_309 || (var5 as number | typeof MiniMenuAction.field_310) === MiniMenuAction.field_310 || (var5 as number | typeof MiniMenuAction.field_330) === MiniMenuAction.field_330) {
                field_6588[field_6587++] = var4;
            } else {
                field_6586[field_6585++] = var4;
            }
        }
    }
    field_6582.length = var2;
    field_6586.length = field_6585;
    field_6582.push.apply(
        field_6582,
        field_6586 as {
            method_3715: () => number;
            method_3559: () => number;
            method_3719: (arg0: string) => void;
            method_2949: () => number;
            method_1163: () => unknown;
            method_2948: () => number;
        }[]
    );
    field_6588.length = field_6587;
    field_6582.push.apply(
        field_6582,
        field_6588 as {
            method_3715: () => number;
            method_3559: () => number;
            method_3719: (arg0: string) => void;
            method_2949: () => number;
            method_1163: () => unknown;
            method_2948: () => number;
        }[]
    );
    const var6 = field_6582;
    if (field_6583 > 0) {
        field_6582 = field_6584 as {
            method_3715: () => number;
            method_3559: () => number;
            method_3719: (arg0: string) => void;
            method_2949: () => number;
            method_1163: () => unknown;
            method_2948: () => number;
        }[];
        field_6581 = field_6583;
    }
    if (field_6581 > 1) {
        const var7 = field_6601;
        (field_6601 as
            | {
                  // 831 obf: bootstrap._qks
                  method_3311: () => unknown;

                  // 831 obf: bootstrap._exl
                  method_1409: () => string;

                  // 831 obf: bootstrap._cgh
                  method_3715: () => number;
              }
            | {
                  method_3715: () => number;
                  method_3559: () => number;
                  method_3719: (arg0: string) => void;
                  method_2949: () => number;
                  method_1163: () => unknown;
                  method_2948: () => number;
              }
            | undefined) = field_6582[field_6581 - 1];
        if (field_6604.length === 0 || (var7 !== undefined && !(var7 as typeof var7 & { method_3721: (arg0: unknown) => unknown }).method_3721(field_6601!.method_3311()))) {
            method_5030();
        }
        field_6602 = field_6582[field_6581 - 1];
        if (field_6581 > 2) {
            field_6603 = field_6582[field_6581 - 2];
        } else {
            field_6603 = undefined;
        }
    } else {
        field_6601 = undefined;
        field_6602 = undefined;
        field_6603 = undefined;
    }
    const var8 = field_6613!.method_1406();
    if (var8 === null) {
        return;
    }
    const var9 = (var8 as typeof var8 & { method_1385: () => unknown }).method_1385();
    if (!field_6577) {
        field_6578 =
            (field_6592 !== -1 && field_6581 >= field_6592) ||
            field_6613!.method_3314() * field_6581 + field_6613!.method_3321() > field_6565.field_936.getCanvasHeight();
    }
    let var10: unknown;
    const var11 = Mouse.method_110();
    if (var11 !== undefined) {
        var10 = var11.position;
    } else {
        var10 = Mouse.method_109();
    }
    if (field_6577) {
        if (
            (method_5047 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5047)(
                (
                    var1 as typeof var1 & {
                        method_3735: () => {
                            // 831 obf: bootstrap.eventOccurred
                            eventOccurred: (
                                arg0: {
                                    // 831 obf: bootstrap.position
                                    position: unknown;
                                },
                                arg1: unknown,
                                arg2: unknown
                            ) => boolean;
                        };
                    }
                ).method_3735(),
                var11
            )
        ) {
            if (
                field_6579 !== undefined &&
                method_5046(
                    var10 as {
                        // 831 obf: bootstrap.x
                        x: number;
                        // 831 obf: bootstrap.y
                        y: number;
                    },
                    field_6597,
                    field_6598,
                    field_6599,
                    field_6600
                )
            ) {
                const var12 = method_5048(var10 as { y: number }, field_6579.method_3332(), field_6598);
                if (var12 !== -1) {
                    let var13 = field_6579.field_3686.method_155();
                    for (let var14 = field_6579.field_3686.getFirst(); var14 !== null; var14 = field_6579.field_3686.getNext()) {
                        if (var12 === --var13) {
                            (
                                method_5024 as ((
                                    arg0:
                                        | {
                                              // 831 obf: bootstrap._qjy
                                              method_3559: () => { execute: (arg0: unknown) => void; type: number };

                                              // 831 obf: bootstrap._qkb
                                              method_2950: () => number;
                                          }
                                        | undefined,
                                    arg1: typeof var10
                                ) => void) &
                                    typeof method_5024
                            )(
                                var14 as
                                    | {
                                          // 831 obf: bootstrap._qjy
                                          method_3559: () => { execute: (arg0: unknown) => void; type: number };

                                          // 831 obf: bootstrap._qkb
                                          method_2950: () => number;
                                      }
                                    | undefined,
                                var10
                            );
                        }
                    }
                }
                method_5026();
            } else if (
                method_5046(
                    var10 as {
                        // 831 obf: bootstrap.x
                        x: number;
                        // 831 obf: bootstrap.y
                        y: number;
                    },
                    field_6593,
                    field_6594,
                    field_6595,
                    field_6596
                )
            ) {
                if (!field_6578) {
                    const var15 = method_5048(var10 as { y: number }, field_6581, field_6594);
                    if (var15 !== -1) {
                        (
                            method_5024 as ((
                                arg0: {
                                    method_3715: () => number;
                                    method_3559: () => number;
                                    method_3719: (arg0: string) => void;
                                    method_2949: () => number;
                                    method_1163: () => unknown;
                                    method_2948: () => number;
                                },
                                arg1: typeof var10
                            ) => void) &
                                typeof method_5024
                        )(field_6582[var15], var10);
                    }
                    method_5026();
                } else {
                    const var16 = method_5048(var10 as { y: number }, field_6589, field_6594);
                    if (var16 !== -1) {
                        let var17 = field_6591.method_155();
                        for (
                            let var18 = field_6591.getFirst() as {
                                // 831 obf: bootstrap._nqy
                                field_3686: LinkedList;

                                // 831 obf: bootstrap._nrb
                                method_3332: () => number;
                            };
                            var18 !== null;
                            var18 = field_6591.getNext() as {
                                // 831 obf: bootstrap._nqy
                                field_3686: LinkedList;

                                // 831 obf: bootstrap._nrb
                                method_3332: () => number;
                            }
                        ) {
                            if (var16 === --var17) {
                                (
                                    method_5024 as ((
                                        arg0:
                                            | {
                                                  // 831 obf: bootstrap._qjy
                                                  method_3559: () => { execute: (arg0: unknown) => void; type: number };

                                                  // 831 obf: bootstrap._qkb
                                                  method_2950: () => number;
                                              }
                                            | undefined,
                                        arg1: typeof var10
                                    ) => void) &
                                        typeof method_5024
                                )(
                                    var18.field_3686.getFirst() as
                                        | {
                                              // 831 obf: bootstrap._qjy
                                              method_3559: () => { execute: (arg0: unknown) => void; type: number };

                                              // 831 obf: bootstrap._qkb
                                              method_2950: () => number;
                                          }
                                        | undefined,
                                    var10
                                );
                                method_5026();
                            }
                        }
                    }
                }
            }
        } else {
            let var19 = false;
            if (field_6579 !== undefined) {
                if (
                    !method_5046(
                        var10 as {
                            // 831 obf: bootstrap.x
                            x: number;
                            // 831 obf: bootstrap.y
                            y: number;
                        },
                        field_6597,
                        field_6598,
                        field_6599,
                        field_6600,
                        10
                    )
                ) {
                    method_5027();
                } else {
                    var19 = true;
                }
            }
            if (!var19) {
                if (
                    !method_5046(
                        var10 as {
                            // 831 obf: bootstrap.x
                            x: number;
                            // 831 obf: bootstrap.y
                            y: number;
                        },
                        field_6593,
                        field_6594,
                        field_6595,
                        field_6596,
                        10
                    )
                ) {
                    method_5026();
                } else if (field_6578) {
                    const var20 = method_5048(var10 as { y: number }, field_6589, field_6594);
                    const var21 = field_6594 + field_6613!.method_3323() + (field_6589 - var20) * field_6613!.method_3314();
                    let var22 = field_6591.method_155();
                    if (var20 !== -1) {
                        for (
                            let var23 = field_6591.getFirst() as {
                                // 831 obf: bootstrap._nqy
                                field_3686: LinkedList;

                                // 831 obf: bootstrap._nrb
                                method_3332: () => number;
                            };
                            var23 !== null;
                            var23 = field_6591.getNext() as {
                                // 831 obf: bootstrap._nqy
                                field_3686: LinkedList;

                                // 831 obf: bootstrap._nrb
                                method_3332: () => number;
                            }
                        ) {
                            if (var20 === --var22 && var23.method_3332() > 1) {
                                MiniMenu.method_3751(var23, var21);
                            }
                        }
                    }
                }
            }
        }
    } else {
        const var24 = (method_5047 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5047)(
            (
                var1 as typeof var1 & {
                    method_3736: () => {
                        // 831 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 831 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_3736(),
            var11
        );
        const var25 = (method_5047 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5047)(
            (
                var1 as typeof var1 & {
                    method_3737: () => {
                        // 831 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 831 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_3737(),
            var11
        );
        let var26 = (method_5047 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5047)(
            (
                var1 as typeof var1 & {
                    method_3738: () => {
                        // 831 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 831 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_3738(),
            var11
        );
        if (var24 || var25) {
            if ((field_6565.method_2743().method_1426() && field_6581 > 2) || method_5029()) {
                var26 = true;
            }
        }
        const var27 = ComponentDrag.method_1917() !== null;
        if (var26 && field_6581 > 0) {
            if (!var27) {
                method_5025(
                    var10 as {
                        // 831 obf: bootstrap.x
                        x: number;
                        // 831 obf: bootstrap.y
                        y: number;
                    }
                );
            } else {
                field_6608 = field_6607;
            }
        } else if (var25) {
            if (field_6603 !== undefined) {
                (method_5024 as ((arg0: typeof field_6603, arg1: typeof var10) => void) & typeof method_5024)(field_6603, var10);
            }
        } else if (var24) {
            if (field_6601 != undefined) {
                if (var27) {
                    field_6608 = field_6606;
                    field_6609 = field_6601;
                } else {
                    (method_5024 as ((arg0: typeof field_6601, arg1: typeof var10) => void) & typeof method_5024)(field_6601, var10);
                }
            } else if (field_6565.interfaceManager.method_2359()) {
                field_6565.interfaceManager.method_2360();
            }
        }

        if (!var27) {
            field_6608 = field_6605;
            field_6609 = undefined;
        }
    }
    field_6583 = 0;
    field_6582 = var6;
};

// 831 obf: bootstrap.bfh._cfw
MiniMenu.method_3752 = (arg0: {
    // 831 obf: bootstrap.x
    x: number;
    // 831 obf: bootstrap.y
    y: number;
}): void => {
    if (field_6608 === field_6606) {
        (method_5024 as ((arg0_2: typeof field_6609, arg1: typeof arg0) => void) & typeof method_5024)(field_6609, arg0);
    } else if (field_6608 === field_6607) {
        method_5025(arg0);
    }

    field_6608 = field_6605;
    field_6609 = undefined;
};
// 831 obf: bootstrap.bfh.I
const method_5049 = MiniMenu.method_3752;

// 831 obf: bootstrap.bfh.aC
method_5024 = (
    arg0:
        | {
              // 831 obf: bootstrap._qjy
              method_3559: () => { execute: (arg0: unknown) => void; type: number };

              // 831 obf: bootstrap._qkb
              method_2950: () => number;
          }
        | undefined,
    arg1
) => {
    if (field_6565.getMainState() === ClientState.field_391) {
        return;
    }
    const var1 = arg0!.method_3559();
    if (var1.execute !== undefined) {
        var1.execute(arg0);
        if ((var1 === MiniMenuAction.field_100 && arg0!.method_2950() !== MiniMenuActionType.field_289) || var1 === MiniMenuAction.field_332 || var1 === MiniMenuAction.field_331) {
            field_6610.method_3722(arg1.x, arg1.y, CrossType.field_4044);
        } else if (var1 !== MiniMenuAction.field_337 && var1.type !== MiniMenuActionType.field_289 && var1.type !== MiniMenuActionType.field_297 && arg0!.method_2950() !== MiniMenuActionType.field_289) {
            field_6610.method_3722(arg1.x, arg1.y, CrossType.field_4045);
        }
    }
    if (var1 === MiniMenuAction.field_317) {
        return;
    }
    if (field_6565.interfaceManager.method_2359()) {
        field_6565.interfaceManager.method_2360();
    }
};

// 831 obf: bootstrap.bfh.N
method_5025 = (arg0) => {
    if (!field_6565.field_2119.getGraphicsDefaults().method_3739()) {
        if (field_6581 === 1) {
            return;
        }
    }
    const var1 = field_6613!.method_1406();
    if (var1 === null) {
        return;
    }
    let var2 = (
        FontRenderer.method_1398 as ((
            arg0: typeof field_6568,
            arg1: { method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_1398
    )(
        field_6568,
        var1 as { method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown } }
    );
    let var3: number;
    if (!field_6578) {
        for (let var4 = 0; var4 < field_6581; var4++) {
            const var5 = (
                method_5028 as ((
                    arg0: {
                        method_3715: () => number;
                        method_3559: () => number;
                        method_3719: (arg0: string) => void;
                        method_2949: () => number;
                        method_1163: () => unknown;
                        method_2948: () => number;
                    },
                    arg1: typeof var1
                ) => number) &
                    typeof method_5028
            )(field_6582[var4], var1);
            if (var5 > var2) {
                var2 = var5;
            }
        }
        var2 += 8;
        var3 = field_6613!.method_3314() * field_6581 + 21;
        field_6596 = field_6613!.method_3314() * field_6581 + field_6613!.method_3321();
    } else {
        for (let var6 = field_6591.getFirst(); var6 !== null; var6 = field_6591.getNext()) {
            const var7 = (var6 as typeof var6 & { field_3686: { getFirst: () => unknown } }).field_3686.getFirst();
            let var8 = (var7 as { method_2951: () => string }).method_2951();
            if (var8 === '') {
                var8 += (var6 as typeof var6 & { field_3686: { getFirst: () => { method_1409: () => string } } }).field_3686
                    .getFirst()
                    .method_1409();
            } else {
                var8 += '  >';
            }
            const var9 = (
                FontRenderer.method_1398 as ((
                    arg0: unknown,
                    arg1: {
                        method_1385: () => {
                            method_1393: (arg0: unknown) => unknown;
                            method_1394: (arg0: unknown, arg1: unknown) => unknown;
                        };
                    }
                ) => number) &
                    typeof FontRenderer.method_1398
            )(
                var8,
                var1 as {
                    method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown };
                }
            );
            if (var9 > var2) {
                var2 = var9;
            }
        }
        var2 += 8;
        var3 = field_6613!.method_3314() * field_6589 + 21;
        field_6596 = field_6613!.method_3314() * field_6589 + field_6613!.method_3321();
    }
    var2 += 10;
    let var10 = Math.floor(arg0.x - var2 / 2);
    if (var10 + var2 > field_6565.field_936.getCanvasWidth()) {
        var10 = field_6565.field_936.getCanvasWidth() - var2;
    }
    if (var10 < 0) {
        var10 = 0;
    }
    let var11 = arg0.y;
    if (var11 + var3 > field_6565.field_936.getCanvasHeight()) {
        var11 = field_6565.field_936.getCanvasHeight() - var3;
    }
    if (var11 < 0) {
        var11 = 0;
    }
    field_6593 = var10;
    field_6594 = var11;
    field_6595 = var2;
    field_6577 = true;
};

// 831 obf: bootstrap.bfh._cfx
Object.defineProperty(MiniMenu, 'method_3751', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 831 obf: bootstrap._nqy
            field_3686: LinkedList;

            // 831 obf: bootstrap._nrb
            method_3332: () => number;
        },
        arg1: number
    ) => {
        if (!field_6577) {
            return;
        }
        const var1 = field_6613!.method_1406();
        if (var1 === null) {
            return;
        }
        let var2 = (
            FontRenderer.method_1398 as ((
                arg0: typeof field_6568,
                arg1: {
                    method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown };
                }
            ) => number) &
                typeof FontRenderer.method_1398
        )(
            field_6568,
            var1 as {
                method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown };
            }
        );
        for (let var3 = arg0.field_3686.getFirst(); var3 !== null; var3 = arg0.field_3686.getNext()) {
            const var4 = method_5028(
                var3 as {
                    // 831 obf: bootstrap._qks
                    method_3311: () => unknown[];

                    // 831 obf: bootstrap._qkh
                    method_3312: () => unknown;

                    // 831 obf: bootstrap._qjx
                    method_3713: () => string;

                    // 831 obf: bootstrap._qjw
                    method_2951: () => unknown;

                    // 831 obf: bootstrap._qkn
                    method_3718: () => unknown;
                },
                var1
            );
            if (var4 > var2) {
                var2 = var4;
            }
        }
        var2 += 8;
        const var5 = field_6613!.method_3314() * arg0.method_3332() + 21;
        field_6600 = field_6613!.method_3314() * arg0.method_3332() + field_6613!.method_3321();
        let var6 = field_6593 + field_6595;
        if (var6 + var2 > field_6565.field_936.getCanvasWidth()) {
            var6 = field_6593 - var2;
        }
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg1 - field_6613!.method_3321();
        if (var7 + var5 > field_6565.field_936.getCanvasHeight()) {
            var7 = field_6565.field_936.getCanvasHeight() - var5;
        }
        if (var7 < 0) {
            var7 = 0;
        }
        field_6597 = var6;
        field_6598 = var7;
        field_6599 = var2;
        field_6579 = arg0;
    }
});

// 831 obf: bootstrap.bfh._cfy
MiniMenu.method_3753 = (): void => {
    method_5027();
    field_6577 = false;
    field_6601 = undefined;
    field_6603 = undefined;
};
// 831 obf: bootstrap.bfh.E
method_5026 = MiniMenu.method_3753;

// 831 obf: bootstrap.bfh.aa
method_5027 = () => {
    if (field_6579 === undefined) {
        return;
    }
    field_6579 = undefined;
};

// 831 obf: bootstrap.bfh._cfz
MiniMenu.method_3308 = (arg0): string => {
    let var1 = arg0.method_3713();
    if (arg0.method_2951() !== null && (arg0.method_2951() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_6570 as string, arg0.method_2951());
    }
    if (arg0.method_3718() !== null && (arg0.method_3718() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_6570 as string, arg0.method_3718());
    }
    return var1;
};
// 831 obf: bootstrap.bfh.D
const method_5050 = MiniMenu.method_3308;
// 831 obf: bootstrap.bfh.aw
field_6563 = new LRUCache<{
    // 831 obf: bootstrap._cgb
    field_1838: class_11 | undefined;
}>({
    // 831 obf: bootstrap.bfh._qn
    cacheSize: 10,

    // 831 obf: bootstrap.bfh._qr
    method_158(arg0: { field_1838: class_11 | undefined }): void {},

    // 831 obf: bootstrap.bfh._qs
    method_157(arg0: { field_1838: class_11 | undefined }): void {
        arg0.field_1838!.method_420();
        arg0.field_1838 = undefined;
    }
});

// 831 obf: bootstrap.bfh._cgc
MiniMenu.method_3309 = (arg0: unknown) => {
    let var1 = field_6563.find(arg0 as number);
    if (var1 === null) {
        const var2 = field_6565.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.field_1050, Priority.HIGH);
        if (var2 === null || var2 === undefined) {
            return null;
        }
        const var3 = RAWDecoder.loadSprite(var2 as Packet);
        const var4 = RGBAImage.method_807(var3.getRGBA() as ArrayBuffer, var3.getWidth(), var3.getHeight(), 0);
        var1 = {
            field_4081: true,
            field_1838: var4,
            width: var3.getWidth(),
            height: var3.getHeight(),
            field_1256: var3.method_162()
        };
        (field_6563.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_6563.put)(var1, 1, arg0);
    }
    return var1;
};
// 831 obf: bootstrap.bfh.z
const method_5051 = MiniMenu.method_3309;

// 831 obf: bootstrap.bfh.ab
method_5028 = (arg0, arg1: unknown): number => {
    const var1 = method_5050(arg0);
    let var2 = (
        FontRenderer.method_1398 as ((
            arg0: string,
            arg1: { method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_1398
    )(
        var1,
        arg1 as { method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown } }
    );
    const var3 = arg0.method_3311();
    if (var3 !== null) {
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = method_5051(var3[var4]) as {
                // 831 obf: bootstrap._bte
                field_1256: { left: number; field_856: number };
                // 831 obf: bootstrap.width
                width: number;
            } | null;
            if (var5 !== null) {
                var2 += var5.field_1256.left + var5.width + var5.field_1256.field_856;
            }
        }
    }
    if (arg0.method_3312()) {
        const var6 = HardCodedSprites.method_1700(
            HardCodedSprites.field_2179.otherLevel as {
                field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                field_1267: number;
            }
        );
        if (var6 !== null && var6[0] !== undefined && var6[0] !== null) {
            var2 += (var6[0].width as number) + 4;
        }
    }
    return var2;
};

// 831 obf: bootstrap.bfh._cge
MiniMenu.method_3754 = (): boolean => {
    if (field_6602 === undefined) {
        return false;
    }
    if ((field_6602.method_3559() as number | typeof MiniMenuAction.field_338) === MiniMenuAction.field_338) {
        return true;
    }
    return false;
};
// 831 obf: bootstrap.bfh.y
method_5029 = MiniMenu.method_3754;

// 831 obf: bootstrap.bfh._cgf
MiniMenu.method_3755 = (): string => {
    let var1 = '';
    let var2 = 0;
    if (HardCodedSprites.method_1700(HardCodedSprites.field_2179.field_2186 as { field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null; field_1267: number; }) !== null) {
        var2 = HardCodedSprites.method_1700(
            HardCodedSprites.field_2179.field_2186 as {
                field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                field_1267: number;
            }
        )!.length;
    }
    if (field_6565.interfaceManager.method_2359() && field_6581 < 2) {
        var1 =
            (field_6565.interfaceManager.method_3727() as number) +
            (field_6570 as number) +
            (field_6565.interfaceManager.method_3728() as number) +
            ' -> ';
    } else if (field_6601 !== undefined) {
        var1 = field_6601.method_1409();
        const var3 = field_6601.method_3311();
        if (var3 !== null) {
            for (let var4 = 0; var4 < (var3 as typeof var3 & { length: number }).length; var4++) {
                var1 = (var1.concat as ((arg0: string, arg1: string, arg2: number, arg3: string) => string) & typeof var1.concat)(
                    field_6570 as string,
                    '<img=',
                    var2 + var4,
                    '>'
                );
            }
        }
    }

    if (field_6581 > 2) {
        var1 = var1 + '<col=ffffff> / ' + (field_6581 - 2) + field_6571;
    }
    return var1;
};
// 831 obf: bootstrap.bfh.x
const method_5052 = MiniMenu.method_3755;

// 831 obf: bootstrap.bfh.aB
method_5030 = (): void => {
    field_6604.length = 0;
    if (field_6601 !== undefined && field_6601.method_3311() !== null) {
        const var1 = HardCodedSprites.method_1700(
            HardCodedSprites.field_2179.field_2186 as {
                field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                field_1267: number;
            }
        );
        if (var1 !== null) {
            field_6604 = (field_6604.concat as ((arg0: typeof var1) => null[]) & typeof field_6604.concat)(var1);
        }
        const var2 = field_6601.method_3311();
        let var3: {} | null;
        for (let var4 = 0; var4 < (var2 as { length: number }).length; var4++) {
            var3 = method_5051((var2 as unknown[])[var4]);
            if (var3 !== null) {
                (field_6604.push as ((arg0: typeof var3) => number) & typeof field_6604.push)(var3);
            }
        }
    }
};

// 831 obf: bootstrap.bfh._cgh
MiniMenu.method_3715 = () => {
    if (ComponentDrag.method_1917() !== null) {
        return -1;
    }
    if (!field_6577) {
        if (field_6601 === undefined) {
            return -1;
        } else {
            return field_6601.method_3715();
        }
    } else {
        const var1 = Mouse.method_109();
        if (!field_6578) {
            const var2 = method_5048(var1, field_6581, field_6594);
            if (var2 !== -1) {
                return field_6582[var2].method_3715();
            }
        } else if (field_6579 !== undefined && method_5046(var1, field_6597, field_6598, field_6599, field_6600)) {
            const var3 = method_5048(var1, field_6579.method_3332(), field_6598);
            if (var3 !== -1) {
                let var4 = field_6579.method_3332();
                for (let var5 = field_6579.field_3686.getFirst(); var5 !== null; var5 = field_6579.field_3686.getNext()) {
                    if (var3 === --var4) {
                        return (var5 as typeof var5 & { method_3715: () => number }).method_3715();
                    }
                }
            }
        } else {
            const var6 = method_5048(var1, field_6589, field_6594);
            if (var6 !== -1 && method_5046(var1, field_6593, field_6594, field_6595, field_6596)) {
                let var7 = field_6591.method_155();
                for (let var8 = field_6591.getFirst(); var8 !== null; var8 = field_6591.getNext()) {
                    if (var6 === --var7) {
                        return (var8 as typeof var8 & { field_3686: { getFirst: () => { method_3715: () => number } } }).field_3686
                            .getFirst()
                            .method_3715();
                    }
                }
            }
        }

        return -1;
    }
};

// 831 obf: bootstrap.bfh._bfn
MiniMenu.method_154 = (): void => {
    field_6577 = false;
    field_6590 = {};
    field_6591.method_154();
    field_6589 = 0;
    field_6581 = 0;
    (field_6580 as typeof field_6580 & { field_847: unknown }).field_847 = undefined;
    (field_6580 as typeof field_6580 & { next: unknown }).next = undefined;
    (method_5041 as ((arg0: typeof field_6580) => void) & typeof method_5041)(field_6580);
    for (let var1 = 0; var1 < field_6626.length; var1++) {
        field_6626[var1] = undefined;
    }
};
// 831 obf: bootstrap.bfh.R
method_5031 = MiniMenu.method_154;

// 831 obf: bootstrap.bfh.a4
const method_5053 = (arg0: {
    // 831 obf: bootstrap._ldv
    method_2629: () => unknown[];
}) => {
    let var1: unknown[] | null = null;
    const var2 = arg0.method_2629();
    if (var2 !== null && var2.length > 0) {
        var1 = new Array<unknown>(0);

        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = field_6565.field_1946.method_1483(Js5ConfigGroup_.field_1292.field_1267, var2[var3]) as {
                // 831 obf: bootstrap._bhr
                method_2630: () => unknown;
            };
            if (var4 === null) {
                continue;
            }
            var1.push(var4.method_2630());
        }
    }
    return var1;
};

// 831 obf: bootstrap.bfh._cgk
MiniMenu.method_3756 = (arg0): void => {
    let var1: unknown[] | null = null;
    if ((arg0.method_2303() as number) > 0) {
        const var2 = field_6565.field_1946.method_1483(Js5ConfigGroup_.field_1277.field_1267, arg0.method_2303());
        if (var2 !== null) {
            var1 = method_5053(
                var2 as {
                    // 831 obf: bootstrap._ldv
                    method_2629: () => unknown[];
                }
            );
        }
    }
    if (field_6565.interfaceManager.method_2359()) {
        const var3 = field_6565.interfaceManager.method_3729();
        const var4 = var3 !== -1 ? field_6565.field_1946.method_1483(Js5ConfigGroup_.field_1278.field_1267, var3) : null;
        if ((field_6565.interfaceManager.method_2265(arg0) as ({ method_2185: () => boolean } | { method_2179: () => unknown } | { method_2180: (arg0: number) => unknown }) & { method_2185: () => unknown }).method_2185() && (field_6565.interfaceManager.method_3723() & TargetMask.field_2005) !== 0 && (var4 === null || arg0.getParam(var3, (var4 as typeof var4 & { method_2707: () => unknown }).method_2707()) !== (var4 as typeof var4 & { method_2707: () => unknown }).method_2707())) {
            (
                method_5040 as ((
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
                    typeof method_5040
            )(
                field_6565.interfaceManager.method_3727() as string | null,
                field_6565.interfaceManager.method_3728() + ' -> ' + arg0.method_2268(),
                field_6565.interfaceManager.method_3730(),
                MiniMenuAction.field_330,
                arg0.method_2303(),
                0,
                arg0.getStaticID(),
                arg0.method_1735(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1735(),
                false,
                var1
            );
        }
    }
    for (let var5 = 9; var5 >= 5; var5--) {
        const var6: string | null = method_5032(arg0, var5);
        if (var6 !== null) {
            (
                method_5040 as ((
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
                    typeof method_5040
            )(
                var6,
                arg0.method_2268() as string,
                field_6565.interfaceManager.method_3731(arg0, var5),
                MiniMenuAction.field_338,
                arg0.method_2303(),
                var5 + 1,
                arg0.getStaticID(),
                arg0.method_1735(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1735(),
                false,
                var1
            );
        }
    }
    const var7 = field_6565.interfaceManager.method_3732(arg0);
    if (var7 !== null) {
        (
            method_5040 as ((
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
                typeof method_5040
        )(
            var7,
            arg0.method_2268() as string,
            arg0.method_2277(),
            MiniMenuAction.field_317,
            arg0.method_2303(),
            0,
            arg0.getStaticID(),
            arg0.method_1735(),
            true,
            false,
            arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1735(),
            false,
            var1
        );
    }
    for (let var8 = 4; var8 >= 0; var8--) {
        const var9: string | null = method_5032(arg0, var8);
        if (var9 !== null) {
            (
                method_5040 as ((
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
                    typeof method_5040
            )(
                var9,
                arg0.method_2268() as string,
                field_6565.interfaceManager.method_3731(arg0, var8),
                MiniMenuAction.field_329,
                arg0.method_2303(),
                var8 + 1,
                arg0.getStaticID(),
                arg0.method_1735(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1735(),
                false,
                var1
            );
        }
    }
    if ((field_6565.interfaceManager.method_2265(arg0) as ({ method_2185: () => boolean } | { method_2179: () => unknown } | { method_2180: (arg0: number) => unknown }) & { method_2179: () => unknown }).method_2179()) {
        if (arg0.method_2273() !== null) {
            (
                method_5040 as ((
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
                    typeof method_5040
            )(
                arg0.method_2273() as string | null,
                '',
                -1,
                MiniMenuAction.field_318,
                arg0.method_2303(),
                0,
                arg0.getStaticID(),
                arg0.method_1735(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1735(),
                false,
                var1
            );
        } else {
            (
                method_5040 as ((
                    arg0: typeof field_6572,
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
                    typeof method_5040
            )(
                field_6572,
                '',
                -1,
                MiniMenuAction.field_318,
                arg0.method_2303(),
                0,
                arg0.getStaticID(),
                arg0.method_1735(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1735(),
                false,
                var1
            );
        }
    }
};
// 831 obf: bootstrap.bfh.s
const method_5054 = MiniMenu.method_3756;

// 831 obf: bootstrap.bfh.j
method_5032 = (arg0, arg1: number) => {
    const var1 = arg0.method_2290();
    if (!(field_6565.interfaceManager.method_2265(arg0) as ({ method_2185: () => boolean } | { method_2179: () => unknown } | { method_2180: (arg0: number) => unknown }) & { method_2180: (arg0: number) => unknown }).method_2180(arg1) && var1 !== undefined && var1.getOnOp() === null) {
        return null;
    } else {
        return arg0.method_2270(arg1);
    }
};

// 831 obf: bootstrap.bfh._cgm
MiniMenu.method_3757 = (arg0): void => {
    const var1 = (
        (
            field_6565.method_1810() as (
                | { method_1690: () => { method_1637: () => unknown } }
                | { method_1690: () => { method_1750: () => unknown } }
                | { method_1690: () => { method_1855: () => unknown; method_1857: () => unknown; method_1854: () => unknown } }
                | { method_1690: () => { method_1855: () => unknown } }
                | { method_3173: () => boolean }
            ) & { method_1690: () => { method_1637: () => unknown } }
        ).method_1690() as ({ method_1637: () => unknown } | { method_1750: () => unknown } | { method_1855: () => unknown }) & {
            method_1637: () => unknown;
        }
    ).method_1637();
    const var2 = arg0.method_1637();
    method_5037(arg0, var2, var1, true);
};
// 831 obf: bootstrap.bfh.q
const method_5055 = MiniMenu.method_3757;

// 831 obf: bootstrap.bfh._cgo
MiniMenu.method_3758 = (
    arg0: { method_2408: () => string[]; method_658: () => number; method_2409: () => string; method_2405: () => number } | undefined
): void => {
    const var1 = arg0!.method_2408();
    const var2 = arg0!.method_658();
    if (var1 !== undefined) {
        if (var1[4] !== undefined) {
            method_5040(
                var1[4],
                arg0!.method_2409(),
                -1,
                MiniMenuAction.field_343,
                -1,
                var2,
                arg0!.method_2405(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[3] !== undefined) {
            method_5040(
                var1[3],
                arg0!.method_2409(),
                -1,
                MiniMenuAction.field_342,
                -1,
                var2,
                arg0!.method_2405(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[2] !== undefined) {
            method_5040(
                var1[2],
                arg0!.method_2409(),
                -1,
                MiniMenuAction.field_341,
                -1,
                var2,
                arg0!.method_2405(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[1] !== undefined) {
            method_5040(
                var1[1],
                arg0!.method_2409(),
                -1,
                MiniMenuAction.field_340,
                -1,
                var2,
                arg0!.method_2405(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[0] !== undefined) {
            method_5040(
                var1[0],
                arg0!.method_2409(),
                -1,
                MiniMenuAction.field_339,
                -1,
                var2,
                arg0!.method_2405(),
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
// 831 obf: bootstrap.bfh.n
const method_5056 = MiniMenu.method_3758;

// 831 obf: bootstrap.bfh._cgp
MiniMenu.method_3640 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
    const var1 = field_6565.sceneManager.method_1811();
    if (var1 === null) {
        return;
    }
    if (var1.method_1819()) {
        field_6626.length = 0;
        if (field_6565.field_4054.method_2459(arg0, arg1, field_6626)) {
            for (let var2 = 0; var2 < field_6626.length; var2++) {
                method_5056(
                    field_6626[var2] as
                        | { method_2408: () => string[]; method_658: () => number; method_2409: () => string; method_2405: () => number }
                        | undefined
                );
            }
        }
        return;
    }
    mat4.set(var1.method_2421() as number[] | Float32Array<ArrayBufferLike>, field_6622);
    mat4.method_185(var1.method_3487() as number[] | Float32Array<ArrayBufferLike>, field_6622, field_6622);
    const var3 = mat4.inverse(field_6622);
    if (var3 !== null) {
        field_6623[0] = (2 * arg0) / arg2 - 1;
        field_6623[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_6623[2] = -1;
        field_6623[3] = 1;
        mat4.method_195(field_6622, field_6623);
        field_6623[0] /= field_6623[3];
        field_6623[1] /= field_6623[3];
        field_6623[2] /= field_6623[3];
        field_6624[0] = (2 * arg0) / arg2 - 1;
        field_6624[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_6624[2] = 1;
        field_6624[3] = 1;
        mat4.method_195(field_6622, field_6624);
        field_6624[0] /= field_6624[3];
        field_6624[1] /= field_6624[3];
        field_6624[2] /= field_6624[3];
    } else {
        return;
    }
    if (!field_6565.interfaceManager.method_2359() || (field_6565.interfaceManager.method_3723() & TargetMask.field_4077) !== 0) {
        const var4 = (
            method_5035 as ((arg0: typeof var1, arg1: typeof field_6623, arg2: typeof field_6624, arg3: number) => number) &
                typeof method_5035
        )(var1, field_6623, field_6624, 4);
        let var5 = -1;
        let var6 = -1;
        if (var4 > 0) {
            const var7 = field_6623[0] + (field_6624[0] - field_6623[0]) * var4;
            const var8 = field_6623[2] + (field_6624[2] - field_6623[2]) * var4;
            const var9 = (
                field_6565.method_1810() as (
                    | { method_1690: () => { method_1637: () => unknown } }
                    | { method_1690: () => { method_1750: () => unknown } }
                    | { method_1690: () => { method_1855: () => unknown; method_1857: () => unknown; method_1854: () => unknown } }
                    | { method_1690: () => { method_1855: () => unknown } }
                    | { method_3173: () => boolean }
                ) & { method_1690: () => unknown }
            ).method_1690();
            var5 = Math.floor(
                (var7 + (((var9 as { method_1750: () => number }).method_1750() - 1) * MapConstants.field_912) / 2) / MapConstants.field_912
            );
            var6 = Math.floor(
                (var8 + (((var9 as { method_1750: () => number }).method_1750() - 1) * MapConstants.field_912) / 2) / MapConstants.field_912
            );
        }
        if (var5 !== -1 && var6 !== -1) {
            if (field_6565.interfaceManager.method_2359() && (field_6565.interfaceManager.method_3723() & TargetMask.field_4077) !== 0) {
                const var10 = field_6565.interfaceManager;
                const var11 = var10.method_1807().method_1917(var10.method_2944(), var10.method_2945() as number);
                if (var11 === null) {
                    var10.method_2360();
                } else {
                    method_5040(
                        var10.method_3727() as string | null,
                        ' -> ',
                        var10.method_3730(),
                        MiniMenuAction.field_331,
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
                method_5034(var5, var6, MiniMenuActionType.field_288);
            }
        }
    }
    field_6626.length = 0;
    var1.method_3502(arg0, arg3 - arg1, field_6626);
    if (field_6626.length > 0) {
        (field_6626.sort as ((arg0: typeof method_5033) => unknown[]) & typeof field_6626.sort)(method_5033);
    }
    const var12 = (
        (
            field_6565.method_1810() as (
                | { method_1690: () => { method_1637: () => unknown } }
                | { method_1690: () => { method_1750: () => unknown } }
                | { method_1690: () => { method_1855: () => unknown; method_1857: () => unknown; method_1854: () => unknown } }
                | { method_1690: () => { method_1855: () => unknown } }
                | { method_3173: () => boolean }
            ) & { method_1690: () => { method_1637: () => unknown } }
        ).method_1690() as ({ method_1637: () => unknown } | { method_1750: () => unknown } | { method_1855: () => unknown }) & {
            method_1637: () => unknown;
        }
    ).method_1637();
    for (let var13 = 0; var13 < field_6626.length; var13++) {
        const var14 = field_6626[var13];
        const var15 = (var14 as { method_181: () => number }).method_181();
        const var16 = (var14 as { method_1637: () => unknown }).method_1637();
        if (var15 === EntityType.field_292) {
            method_5037(
                var14 as
                    | {
                          // 831 obf: bootstrap._oie
                          method_3257: () =>
                              | { method_2472: () => unknown; method_2625: () => string[]; method_2626: (arg0: number) => number }
                              | { method_2627: () => number };

                          // 831 obf: bootstrap._fiv
                          getDisplayName: () => string;

                          // 831 obf: bootstrap._oik
                          method_2628: () => unknown;

                          // 831 obf: bootstrap._fwu
                          method_1290: () => { method_1821: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 831 obf: bootstrap._iro
                          method_1734: () => number;

                          // 831 obf: bootstrap._ojf
                          method_3740: () => number;
                      }
                    | undefined,
                var16,
                var12,
                false
            );
        } else if (var15 === EntityType.field_295) {
            method_5036(
                var14 as
                    | {
                          // 831 obf: bootstrap._fwu
                          method_1290: () => { method_1821: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 831 obf: bootstrap._wjk
                          method_1746: (arg0: boolean) => string;

                          // 831 obf: bootstrap._vlc
                          method_1855: () => number;

                          // 831 obf: bootstrap._vld
                          method_1856: () => number;

                          // 831 obf: bootstrap._iro
                          method_1734: () => number;

                          // 831 obf: bootstrap._vlg
                          method_1858: () => unknown;

                          // 831 obf: bootstrap._vle
                          method_1857: () => number;

                          // 831 obf: bootstrap._vli
                          method_1859: () => { method_2657: () => boolean; method_2628: () => number; getName: () => string };

                          // 831 obf: bootstrap._led
                          method_1854: () => number;

                          // 831 obf: bootstrap._vla
                          method_1754: () => unknown;
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_2081) {
            method_5039(
                var14 as
                    | {
                          // 831 obf: bootstrap._fwu
                          method_1290: () => { method_1821: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 831 obf: bootstrap._bmi
                          method_155: () => number;

                          // 831 obf: bootstrap._ico
                          method_2476: (arg0: number) => { field_2940: number };

                          // 831 obf: bootstrap._icn
                          method_2475: () => { field_1920: number[] };
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_2080 || var15 === EntityType.field_2087) {
            method_5038(
                var14 as
                    | {
                          // 831 obf: bootstrap._dws
                          method_3086: () => { getName: () => string; method_2625: () => string[]; method_2626: (arg0: number) => number };

                          // 831 obf: bootstrap._dwt
                          method_2873: () => { method_658: () => number };

                          // 831 obf: bootstrap._fwu
                          method_1290: () => { method_1821: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 831 obf: bootstrap._dwv
                          method_3087: () => { x: number; field_1989: number };
                      }
                    | undefined,
                var16,
                var12
            );
        }
    }
};
// 831 obf: bootstrap.bfh.m
const method_5057 = MiniMenu.method_3640;

// 831 obf: bootstrap.bfh.u
method_5033 = (arg0, arg1): number => {
    return arg0.method_1290().method_1888() - arg1.method_1290().method_1888();
};

// 831 obf: bootstrap.bfh._cgq
MiniMenu.method_3759 = (arg0: number, arg1: number, arg2: number): void => {
    method_5040(field_6620, '', field_6621, MiniMenuAction.field_100, -1, arg2, arg0, arg1, true, false, (arg0 << 16) | arg1, false, null);
};
// 831 obf: bootstrap.bfh.k
method_5034 = MiniMenu.method_3759;
// 831 obf: bootstrap.bfh.aH
const field_6627 = 0.001;
// 831 obf: bootstrap.bfh.az
const field_6628 = new Float32Array(3);
const field_6629 = new Float32Array(3);

// 831 obf: bootstrap.bfh.av
method_5035 = (arg0, arg1: Float32Array, arg2: Float32Array, arg3: number): number => {
    const var1 = (
        vec3.method_184 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof field_6625) => number[]) & typeof vec3.method_184
    )(arg2, arg1, field_6625);
    const var2 = (
        (
            field_6565.method_1810() as (
                | { method_1690: () => { method_1637: () => unknown } }
                | { method_1690: () => { method_1750: () => unknown } }
                | { method_1690: () => { method_1855: () => unknown; method_1857: () => unknown; method_1854: () => unknown } }
                | { method_1690: () => { method_1855: () => unknown } }
                | { method_3173: () => boolean }
            ) & { method_1690: () => { method_1637: () => unknown } }
        ).method_1690() as ({ method_1637: () => unknown } | { method_1750: () => unknown } | { method_1855: () => unknown }) & {
            method_1637: () => number;
        }
    ).method_1637();
    const var3 = arg0.method_1679();
    const var4 = arg0.method_1681();
    for (let var5 = 0; var5 < 1 + field_6627 * arg3; var5 += field_6627 * arg3) {
        (vec3.scale as ((arg0: typeof var1, arg1: number, arg2: typeof field_6628) => number[]) & typeof vec3.scale)(
            var1,
            var5,
            field_6628
        );
        (vec3.add as ((arg0: typeof field_6628, arg1_2: typeof arg1, arg2: typeof field_6628) => unknown[]) & typeof vec3.add)(
            field_6628,
            arg1,
            field_6628
        );
        let var6 = var2;
        if ((var6 as number) < 3) {
            if (var3.method_1680(Math.floor(field_6628[0] / MapConstants.field_912), Math.floor(field_6628[2] / MapConstants.field_912))) {
                (var6 as number)++;
            }
        }
        const var7 = (
            var4.method_1682 as ((arg0: typeof var6, arg1: number, arg2: number, arg3: boolean) => number) & typeof var4.method_1682
        )(var6, field_6628[0], field_6628[2], true);
        if (var7 > field_6628[1]) {
            if (arg3 === 1) {
                return var5;
            } else {
                if (var5 > 0) {
                    var5 -= field_6627 * arg3;
                }
                return var5 + method_5035(arg0, field_6629, field_6628, arg3 - 1) * field_6627 * arg3;
            }
        }
        vec3.set(field_6628, field_6629);
    }
    return -1;
};

// 831 obf: bootstrap.bfh.aI
method_5036 = (
    arg0:
        | {
              // 831 obf: bootstrap._fwu
              method_1290: () => { method_1821: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 831 obf: bootstrap._wjk
              method_1746: (arg0: boolean) => string;

              // 831 obf: bootstrap._vlc
              method_1855: () => number;

              // 831 obf: bootstrap._vld
              method_1856: () => number;

              // 831 obf: bootstrap._iro
              method_1734: () => number;

              // 831 obf: bootstrap._vlg
              method_1858: () => unknown;

              // 831 obf: bootstrap._vle
              method_1857: () => number;

              // 831 obf: bootstrap._vli
              method_1859: () => { method_2657: () => boolean; method_2628: () => number; getName: () => string };

              // 831 obf: bootstrap._led
              method_1854: () => number;

              // 831 obf: bootstrap._vla
              method_1754: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    if (field_6581 >= field_6567) {
        return;
    }
    const var1 = arg0!.method_1290().method_1821();
    if (var1 !== undefined && !var1.intersectLine(field_6623, field_6624)) {
        return;
    }
    const var2 = (
        field_6565.method_1810() as (
            | { method_1690: () => { method_1637: () => unknown } }
            | { method_1690: () => { method_1750: () => unknown } }
            | { method_1690: () => { method_1855: () => unknown; method_1857: () => unknown; method_1854: () => unknown } }
            | { method_1690: () => { method_1855: () => unknown } }
            | { method_3173: () => boolean }
        ) & { method_1690: () => unknown }
    ).method_1690();
    const var3 = (var2 as { method_1855: () => number }).method_1855();
    let var4 = arg0!.method_1746(true);
    const var5 = arg0!.method_1855();
    const var6 = arg0!.method_1856();
    if (arg0 === var2) {
        if (field_6565.interfaceManager.method_2359()) {
            if ((field_6565.interfaceManager.method_3723() & TargetMask.field_296) !== 0) {
                method_5040(
                    field_6565.interfaceManager.method_3727() as string | null,
                    field_6565.interfaceManager.method_3728() + ' -> <col=ffffff>' + field_6574,
                    field_6565.interfaceManager.method_3730(),
                    MiniMenuAction.field_310,
                    -1,
                    0,
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_1734(),
                    false,
                    null
                );
            }
        }
        return;
    }
    if (arg0!.method_1858() === 0) {
        let var7 = true;
        if ((var2 as { method_1857: () => number }).method_1857() !== -1 && arg0!.method_1857() !== -1) {
            if (Math.abs((var2 as { method_1857: () => number }).method_1857() - arg0!.method_1857()) > Math.min((var2 as { method_1857: () => number }).method_1857(), arg0!.method_1857())) {
                var7 = false;
            }
        }
        if (var5 >= var6) {
            var4 += (var7 ? method_5058(var5, var3) : '') + ' (' + field_6573 + var5 + ')';
        } else {
            var4 += (var7 ? method_5058(var5, var3) : '') + ' (' + field_6573 + var5 + '+' + (var6 - var5) + ')';
        }
    } else if (arg0!.method_1858() !== -1) {
        var4 += ' (' + field_6576 + arg0!.method_1858() + ')';
    }

    const var8 = arg0!.method_1859();
    let var9 = false;
    let var10 = 'ffffff';
    if (var8 !== undefined && var8 !== null && var8.method_2657()) {
        var9 = true;
        const var11 = var8.method_2628();
        var4 = var8.getName();
        var10 = 'ffff00';
        if (var11 !== 0) {
            const var12 = (
                (
                    field_6565.method_1810() as (
                        | { method_1690: () => { method_1637: () => unknown } }
                        | { method_1690: () => { method_1750: () => unknown } }
                        | { method_1690: () => { method_1855: () => unknown; method_1857: () => unknown; method_1854: () => unknown } }
                        | { method_1690: () => { method_1855: () => unknown } }
                        | { method_3173: () => boolean }
                    ) & { method_1690: () => { method_1855: () => unknown } }
                ).method_1690() as ({ method_1637: () => unknown } | { method_1750: () => unknown } | { method_1855: () => unknown }) & {
                    method_1855: () => unknown;
                }
            ).method_1855();
            var4 +=
                (method_5058 as ((arg0: number, arg1: typeof var12) => string) & typeof method_5058)(var11, var12) +
                ' (' +
                field_6573 +
                var11 +
                ')';
        }
    }
    if (arg1 !== arg2) {
        return;
    }
    if (field_6565.interfaceManager.method_2359()) {
        const var13 = field_6565.interfaceManager.method_3729();
        const var14 = var13 !== -1 ? field_6565.field_1946.method_1483(Js5ConfigGroup_.field_1278.field_1267, var13) : null;
        if ((field_6565.interfaceManager.method_3723() & TargetMask.field_295) !== 0 && (var14 === null || (var14 as typeof var14 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var13, (var14 as typeof var14 & { method_2707: () => unknown }).method_2707()) !== (var14 as typeof var14 & { method_2707: () => unknown }).method_2707())) {
            method_5040(
                field_6565.interfaceManager.method_3727() as string | null,
                field_6565.interfaceManager.method_3728() + ' -> <col=' + var10 + '>' + var4,
                field_6565.interfaceManager.method_3730(),
                MiniMenuAction.field_309,
                -1,
                arg0!.method_1734(),
                0,
                0,
                true,
                false,
                arg0!.method_1734(),
                false,
                null
            );
        }
    }
    const var15 = (
        field_6565.method_1810() as (
            | { method_1690: () => { method_1637: () => unknown } }
            | { method_1690: () => { method_1750: () => unknown } }
            | { method_1690: () => { method_1855: () => unknown; method_1857: () => unknown; method_1854: () => unknown } }
            | { method_1690: () => { method_1855: () => unknown } }
            | { method_3173: () => boolean }
        ) & { method_3173: () => unknown }
    ).method_3173();
    if (arg1 === arg2) {
        for (let var16 = field_6615 - 1; var16 >= 0; var16--) {
            if (field_6617[var16] !== undefined && field_6617[var16] !== null) {
                let var17 = 0;
                if (field_6617[var16] === field_6575) {
                    if (var15 && var5 > var3) {
                        var17 = 10;
                    }
                    if ((var2 as { method_1854: () => number }).method_1854() !== 0 && arg0!.method_1854() !== 0) {
                        if ((var2 as { method_1854: () => unknown }).method_1854() === arg0!.method_1854()) {
                            var17 = 10;
                        } else {
                            var17 = 0;
                        }
                    } else if (arg0!.method_1754()) {
                        var17 = 10;
                    }
                } else if (field_6619[var16]) {
                    var17 = 10;
                }

                method_5040(
                    field_6617[var16],
                    '<col=' + var10 + '>' + var4,
                    field_6618[var16],
                    field_6616[var16 + var17],
                    -1,
                    arg0!.method_1734(),
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_1734(),
                    false,
                    null
                );
            }
        }
    } else if (!var9) {
        method_5040('<col=cccccc>' + var4, '', -1, -1, -1, arg0!.method_1734(), 0, 0, true, false, arg0!.method_1734(), false, null);
    }

    if (arg1 === arg2 && !var9) {
        for (let var18 = 0; var18 < field_6581; var18++) {
            if ((field_6582[var18].method_3559() as number | typeof MiniMenuAction.field_100) === MiniMenuAction.field_100) {
                field_6582[var18].method_3719('<col=ffffff>' + var4);
                break;
            }
        }
    }
};

// 831 obf: bootstrap.bfh.Q
const method_5058 = (arg0: number, arg1: number): string => {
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

// 831 obf: bootstrap.bfh.A
method_5037 = (
    arg0:
        | {
              // 831 obf: bootstrap._oie
              method_3257: () =>
                  | { method_2472: () => unknown; method_2625: () => string[]; method_2626: (arg0: number) => number }
                  | { method_2627: () => number };

              // 831 obf: bootstrap._fiv
              getDisplayName: () => string;

              // 831 obf: bootstrap._oik
              method_2628: () => unknown;

              // 831 obf: bootstrap._fwu
              method_1290: () => { method_1821: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 831 obf: bootstrap._iro
              method_1734: () => number;

              // 831 obf: bootstrap._ojf
              method_3740: () => number;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => {
    let var1: typeof MiniMenuAction.field_304 | undefined;

    if (field_6581 >= field_6567) {
        return;
    }
    const var2 = arg0!.method_3257();
    if (var2 === null || var2 === undefined) {
        return;
    }
    let var3 = arg0!.getDisplayName();
    if (!(var2 as typeof var2 & { method_2472: () => unknown }).method_2472()) {
        return;
    }
    const var4 = arg0!.method_2628();
    if (var4 !== 0) {
        const var5 = (
            (
                field_6565.method_1810() as (
                    | { method_1690: () => { method_1637: () => unknown } }
                    | { method_1690: () => { method_1750: () => unknown } }
                    | { method_1690: () => { method_1855: () => unknown; method_1857: () => unknown; method_1854: () => unknown } }
                    | { method_1690: () => { method_1855: () => unknown } }
                    | { method_3173: () => boolean }
                ) & { method_1690: () => { method_1855: () => unknown } }
            ).method_1690() as ({ method_1637: () => unknown } | { method_1750: () => unknown } | { method_1855: () => unknown }) & {
                method_1855: () => unknown;
            }
        ).method_1855();
        var3 +=
            (method_5058 as ((arg0: number, arg1: typeof var5) => string) & typeof method_5058)(var4 as number, var5) +
            ' (' +
            field_6573 +
            var4 +
            ')';
    }
    const var6 = (method_5053 as ((arg0: typeof var2) => unknown[] | null) & typeof method_5053)(var2);
    if (arg1 !== arg2) {
        return;
    }
    const var7 = arg0!.method_1290().method_1821();
    if (var7 !== undefined && !var7.intersectLine(field_6623, field_6624)) {
        return;
    }
    if (field_6565.interfaceManager.method_2359()) {
        const var8 = field_6565.interfaceManager.method_3729();
        const var9 = var8 !== -1 ? field_6565.field_1946.method_1483(Js5ConfigGroup_.field_1278.field_1267, var8) : null;
        if ((field_6565.interfaceManager.method_3723() & TargetMask.field_292) !== 0 && (var9 === null || (var9 as typeof var9 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var8, (var9 as typeof var9 & { method_2707: () => unknown }).method_2707()) !== (var9 as typeof var9 & { method_2707: () => unknown }).method_2707())) {
            method_5040(
                field_6565.interfaceManager.method_3727() as string | null,
                field_6565.interfaceManager.method_3728() + ' -> <col=ffff00>' + var3,
                field_6565.interfaceManager.method_3730(),
                MiniMenuAction.field_303,
                -1,
                arg0!.method_1734(),
                0,
                0,
                true,
                false,
                arg0!.method_1734(),
                false,
                var6,
                arg3
            );
        }
    } else {
        const var10 = (var2 as typeof var2 & { method_2625: () => unknown }).method_2625();
        if (var10 === null) {
            return;
        }
        const var11 = arg0!.method_3740();
        for (let var12 = (var10 as typeof var10 & { length: number }).length - 1; var12 >= 0; var12--) {
            if ((var10 as typeof var10 & unknown[])[var12] === undefined || (var10 as typeof var10 & unknown[])[var12] === null || (var11 & (1 << var12)) !== 0) {
                continue;
            }

            if (var12 === 0) {
                var1 = MiniMenuAction.field_304;
            } else if (var12 === 1) {
                var1 = MiniMenuAction.field_305;
            } else if (var12 === 2) {
                var1 = MiniMenuAction.field_306;
            } else if (var12 === 3) {
                var1 = MiniMenuAction.field_307;
            } else if (var12 === 4) {
                var1 = MiniMenuAction.field_308;
            } else if (var12 === 5) {
                var1 = MiniMenuAction.field_335;
            }

            if ((arg0!.method_3257() as (| { method_2472: () => unknown; method_2625: () => string[]; method_2626: (arg0: number) => number } | { method_2627: () => number }) & { method_2627: () => number }).method_2627() === 1 && ((var10 as typeof var10 & string[])[var12] === LocalisedText.field_2633[field_6565.clientParameters.field_2699.value.id] || (var10 as typeof var10 & string[])[var12] === LocalisedText.field_2632[field_6565.clientParameters.field_2699.value.id]) && (arg0!.method_2628() as number) > (((field_6565.method_1810() as (| { method_1690: () => { method_1637: () => unknown } } | { method_1690: () => { method_1750: () => unknown } } | { method_1690: () => { method_1855: () => unknown; method_1857: () => unknown; method_1854: () => unknown; }; } | { method_1690: () => { method_1855: () => unknown } } | { method_3173: () => boolean }) & { method_1690: () => { method_1855: () => unknown } }).method_1690() as ({ method_1637: () => unknown } | { method_1750: () => unknown } | { method_1855: () => unknown }) & { method_1855: () => number }).method_1855() as number)) {
                var1 = (var1 as { id: number; type: 4 } & { field_360: { id: number; type: 4 } }).field_360;
            }
            let var13 = (var2 as typeof var2 & { method_2626: (arg0: number) => number }).method_2626(var12);
            if (var13 === -1) {
                var13 = field_6565.interfaceManager.method_3733();
            }
            method_5040(
                (var10 as typeof var10 & (string | null)[])[var12],
                '<col=ffff00>' + var3,
                var13,
                var1,
                -1,
                arg0!.method_1734(),
                0,
                0,
                true,
                false,
                arg0!.method_1734(),
                false,
                var6,
                arg3
            );
        }
    }
};

// 831 obf: bootstrap.bfh.T
method_5038 = (
    arg0:
        | {
              // 831 obf: bootstrap._dws
              method_3086: () => { getName: () => string; method_2625: () => string[]; method_2626: (arg0: number) => number };

              // 831 obf: bootstrap._dwt
              method_2873: () => { method_658: () => number };

              // 831 obf: bootstrap._fwu
              method_1290: () => { method_1821: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 831 obf: bootstrap._dwv
              method_3087: () => { x: number; field_1989: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: typeof MiniMenuAction.field_299 | undefined;

    const var2 = arg0!.method_3086();
    const var3 = arg0!.method_2873();
    if (arg1 !== arg2) {
        return;
    }
    const var4 = arg0!.method_1290().method_1821();
    if (var4 !== undefined && !var4.intersectLine(field_6623, field_6624)) {
        return;
    }
    const var5 = arg0!.method_3087();
    const var6 = (method_5053 as ((arg0: typeof var2) => unknown[] | null) & typeof method_5053)(var2);
    if (field_6565.interfaceManager.method_2359()) {
        const var7 = field_6565.interfaceManager.method_3729();
        const var8 = var7 !== -1 ? field_6565.field_1946.method_1483(Js5ConfigGroup_.field_1278.field_1267, var7) : null;
        if ((field_6565.interfaceManager.method_3723() & TargetMask.field_2080) !== 0 && (var8 === null || (var8 as typeof var8 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var7, (var8 as typeof var8 & { method_2707: () => unknown }).method_2707()) !== (var8 as typeof var8 & { method_2707: () => unknown }).method_2707())) {
            method_5040(
                field_6565.interfaceManager.method_3727() as string | null,
                field_6565.interfaceManager.method_3728() + ' -> <col=00ffff>' + var2.getName(),
                field_6565.interfaceManager.method_3730(),
                MiniMenuAction.field_298,
                -1,
                var3.method_658(),
                var5.x,
                var5.field_1989,
                true,
                false,
                (var5.x << 16) | var5.field_1989,
                false,
                var6
            );
        }
    } else {
        const var9 = var2.method_2625();
        if (var9 === null) {
            return;
        }
        for (let var10 = var9.length - 1; var10 >= 0; var10--) {
            if (var9[var10] === undefined || var9[var10] === null) {
                continue;
            }

            if (var10 === 0) {
                var1 = MiniMenuAction.field_299;
            } else if (var10 === 1) {
                var1 = MiniMenuAction.field_300;
            } else if (var10 === 2) {
                var1 = MiniMenuAction.field_301;
            } else if (var10 === 3) {
                var1 = MiniMenuAction.field_302;
            } else if (var10 === 4) {
                var1 = MiniMenuAction.field_333;
            } else if (var10 === 5) {
                var1 = MiniMenuAction.field_334;
            }

            let var11 = var2.method_2626(var10);
            if (var11 === -1) {
                var11 = field_6565.interfaceManager.method_3733();
            }
            method_5040(
                var9[var10],
                '<col=00ffff>' + var2.getName(),
                var11,
                var1,
                -1,
                var3.method_658(),
                var5.x,
                var5.field_1989,
                true,
                false,
                (var5.x << 16) | var5.field_1989,
                false,
                var6
            );
        }
    }
};

// 831 obf: bootstrap.bfh.Z
method_5039 = (
    arg0:
        | {
              // 831 obf: bootstrap._fwu
              method_1290: () => { method_1821: () => { intersectLine: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 831 obf: bootstrap._bmi
              method_155: () => number;

              // 831 obf: bootstrap._ico
              method_2476: (arg0: number) => { field_2940: number };

              // 831 obf: bootstrap._icn
              method_2475: () => { field_1920: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: {
        // 831 obf: bootstrap.toString
        toString: (arg0: number) => string;
    };
    let var2: typeof MiniMenuAction.field_312 | undefined;

    if (arg1 !== arg2) {
        return;
    }
    const var3 = arg0!.method_1290().method_1821();
    if (var3 !== undefined && !var3.intersectLine(field_6623, field_6624)) {
        return;
    }
    for (let var4 = arg0!.method_155() - 1; var4 >= 0; var4--) {
        const var5 = arg0!.method_2476(var4);
        const var6 = field_6565.field_1946.method_1483(Js5ConfigGroup_.field_1277.field_1267, var5.field_2940);
        if (var6 === null) {
            return;
        }
        const var7 = field_6565.field_2119.method_3517();

        if ((var6 as typeof var6 & { method_3268: () => unknown }).method_3268()) {
            var1 = (
                var6 as typeof var6 & {
                    method_3269: () => {
                        // 831 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_3269();
        } else if ((var6 as typeof var6 & { isMembers: () => unknown }).isMembers()) {
            var1 = (
                var7 as typeof var7 & {
                    method_3518: () => {
                        // 831 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_3518()!;
        } else {
            var1 = (
                var7 as typeof var7 & {
                    method_3519: () => {
                        // 831 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_3519()!;
        }

        const var8 = method_5053(
            var6 as {
                // 831 obf: bootstrap._ldv
                method_2629: () => unknown[];
            }
        );
        const var9 = field_6565.interfaceManager;
        if (arg1 === arg2) {
            const var10 = Math.floor(arg0!.method_2475().field_1920[0] / MapConstants.field_912);
            const var11 = Math.floor(arg0!.method_2475().field_1920[2] / MapConstants.field_912);
            if (var9.method_2359()) {
                let var12: {
                    // 831 obf: bootstrap._yt
                    method_2707: () => unknown;

                    // 831 obf: bootstrap.getDefaultInt
                    getDefaultInt: () => unknown;
                } | null = null;
                if (var9.method_3729() !== -1) {
                    var12 = field_6565.field_1946.method_1483(Js5ConfigGroup_.field_1278.field_1267, var9.getTargetParam()) as {
                        // 831 obf: bootstrap._yt
                        method_2707: () => unknown;

                        // 831 obf: bootstrap.getDefaultInt
                        getDefaultInt: () => unknown;
                    } | null;
                }
                if ((var9.method_3723() & TargetMask.field_2081) !== 0 && (var12 === null || (var6 as typeof var6 & { getParam: (arg0: unknown, arg1: unknown) => unknown }).getParam(var9.getTargetParam(), var12.method_2707()) !== var12.getDefaultInt())) {
                    method_5040(
                        var9.method_3727() as string | null,
                        var9.method_3728() +
                            ' -> <col=' +
                            var1.toString(16) +
                            '> ' +
                            (var6 as typeof var6 & { getName: () => string }).getName(),
                        var9.method_3730(),
                        MiniMenuAction.field_311,
                        -1,
                        var5.field_2940,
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
            const var13 = (var6 as typeof var6 & { method_3258: () => unknown }).method_3258();
            for (let var14 = (var13 as { length: number }).length - 1; var14 >= 0; var14--) {
                if ((var13 as unknown[])[var14] !== null) {
                    let var15 = var9.method_3733();
                    if (var14 == 0) {
                        var2 = MiniMenuAction.field_312;
                    } else if (var14 == 1) {
                        var2 = MiniMenuAction.field_313;
                    } else if (var14 == 2) {
                        var2 = MiniMenuAction.field_314;
                    } else if (var14 == 3) {
                        var2 = MiniMenuAction.field_315;
                    } else if (var14 == 4) {
                        var2 = MiniMenuAction.field_316;
                    } else if (var14 == 5) {
                        var2 = MiniMenuAction.field_336;
                    }

                    const var16 = (var6 as typeof var6 & { method_2626: (arg0: number) => number }).method_2626(var14);
                    if (var16 !== -1) {
                        var15 = var16;
                    }
                    method_5040(
                        (var13 as (string | null)[])[var14],
                        '<col=' + var1.toString(16) + '>' + (var6 as typeof var6 & { getName: () => string }).getName(),
                        var15,
                        var2,
                        -1,
                        var5.field_2940,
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

// 831 obf: bootstrap.bfh.t
method_5040 = (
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
    if (field_6577 || field_6581 >= field_6566) {
        return;
    }
    if (arg2 === -1) {
        arg2 = field_6565.interfaceManager.method_3734();
    }
    if (arg12 !== null && arg12 !== undefined) {
        for (let var1 = 0; var1 < arg12.length; var1++) {
            method_5051(arg12[var1]);
        }
    }
    const var2 = (
        MiniMenuEntry as ((arg0: {
            field_4066: string | null;
            field_4065: string;
            field_4067: MiniMenuAction | -1 | undefined;
            field_4068: number;
            field_4082: MiniMenuAction | -1 | undefined;
            field_4069: number;
            field_4070: number;
            field_4071: number;
            field_4072: number;
            field_4073: boolean;
            otherLevel: boolean;
            field_4074: number;
            field_4075: boolean;
            field_4076: unknown[] | null | undefined;
        }) => MiniMenuEntry) &
            typeof MiniMenuEntry
    )({
        field_4066: arg0,
        field_4065: arg1,
        field_4067: arg3,
        field_4068: arg2,
        field_4082: arg3,
        field_4069: arg4,
        field_4070: arg5,
        field_4071: arg6,
        field_4072: arg7,
        field_4073: arg8,
        otherLevel: arg9,
        field_4074: arg10,
        field_4075: arg11,
        field_4076: arg12
    });
    (method_5041 as ((arg0: typeof var2, arg1: typeof arg13) => void) & typeof method_5041)(var2, arg13);
};

// 831 obf: bootstrap.bfh.aW
method_5041 = (arg0, arg1?: boolean): void => {
    if (arg1) {
        field_6584[field_6583++] = arg0;
    } else {
        field_6582[field_6581++] = arg0;
    }
    let var1: MiniMenuGroup | undefined = undefined;
    if (!arg0.method_3717() && arg0.method_2951() !== '') {
        const var2 = arg0.method_3716();
        const var3 = field_6590[var2];
        if (var3 !== undefined) {
            var1 = var3[arg0.method_2951() as number];
            if (var1 === undefined) {
                var3[arg0.method_2951() as number] = new MiniMenuGroup(arg0.method_2951());
                var1 = field_6590[var2][arg0.method_2951() as number];
            }
        } else {
            var1 = new MiniMenuGroup(arg0.method_2951());
            (field_6590[var2] as (MiniMenuGroup | undefined)[] | Record<number, MiniMenuGroup | undefined>) = {};
            field_6590[var2][arg0.method_2951() as number] = var1;
        }
    } else {
        var1 = new MiniMenuGroup(arg0.method_2951());
    }
    if ((var1!.method_979 as ((arg0_2: typeof arg0) => boolean) & typeof MiniMenuGroup.prototype.method_979)(arg0)) {
        method_5042(var1);
    }
};

// 831 obf: bootstrap.bfh._chv
MiniMenu.method_3760 = (arg0: number): void => {
    for (const var1 in field_6582) {
        const var2 = field_6582[var1];
        if ((var2.method_3559() as number & { type: number }).type === MiniMenuActionType.field_289 && var2.method_2949() >> 16 === arg0) {
            (
                field_6582.splice as ((
                    arg0: string,
                    arg1: number
                ) => {
                    method_3715: () => number;
                    method_3559: () => number;
                    method_3719: (arg0: string) => void;
                    method_2949: () => number;
                    method_1163: () => unknown;
                    method_2948: () => number;
                }[]) &
                    typeof field_6582.splice
            )(var1, 1);
            field_6581--;
        }
    }
};

// 831 obf: bootstrap.bfh.aP
method_5042 = (arg0: MiniMenuGroup | undefined): void => {
    let var1 = false;
    if ((arg0 as typeof arg0 & { field_847: unknown }).field_847 !== undefined) {
        (field_6591.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6591.unlink)(arg0);
    }
    for (let var2 = field_6591.getFirst(); var2 !== null; var2 = field_6591.getNext()) {
        if (MiniMenuPriority.method_3557((arg0!.method_1227() as number & { id: number }).id, (var2 as typeof var2 & { method_1227: () => { id: number } }).method_1227().id)) {
            (field_6591.method_152 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof field_6591.method_152)(arg0, var2);
            var1 = true;
            break;
        }
    }
    if (!var1) {
        (field_6591.method_151 as ((arg0_2: typeof arg0) => void) & typeof field_6591.method_151)(arg0);
    }
    field_6589 = field_6591.method_155();
};

// 831 obf: bootstrap.bfh._chw
MiniMenu.method_3761 = (arg0: unknown): boolean => {
    for (let var1 = 0; var1 < field_6581; var1++) {
        const var2 = field_6582[var1];
        if ((var2.method_3559() as number & { type: number }).type === MiniMenuActionType.field_292 && var2.method_1163() === arg0) {
            return true;
        }
    }
    return false;
};

// 831 obf: bootstrap.bfh._iv
Object.defineProperty(MiniMenu, 'mainDraw', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        (field_6610.mainDraw as ((arg0: unknown) => ReturnType<typeof field_6610.mainDraw>) & typeof field_6610.mainDraw)(
            field_6565.field_936.field_1543
        );
        if (!field_6577) {
            return;
        }
        if (field_6583 > 0) {
            field_6613!.method_3327(field_6593, field_6594, field_6595, field_6596, field_6584, field_6583, false);
        } else {
            field_6613!.method_3327(
                field_6593,
                field_6594,
                field_6595,
                field_6596,
                field_6582,
                field_6581,
                field_6578,
                field_6597,
                field_6598,
                field_6599,
                field_6600,
                field_6579,
                field_6591,
                field_6589
            );
        }
    }
});
// 831 obf: bootstrap.bfh.X
const method_5059 = MiniMenu.mainDraw;

// 831 obf: bootstrap.bfh._chx
MiniMenu.method_3330 = () => {
    if (!field_6577) {
        return;
    }
    method_5026();
    let var1 = field_6593 + field_6595 / 2;
    if (field_6593 + field_6595 > field_6565.field_936.getCanvasWidth()) {
        var1 = field_6565.field_936.getCanvasWidth() - field_6595;
    }
    if (var1 < 0) {
        var1 = 0;
    }
    method_5025({ x: var1, y: field_6594 });
};
// 831 obf: bootstrap.bfh.aX
const method_5060 = MiniMenu.method_3330;

// 831 obf: bootstrap.bfh._chz
MiniMenu.method_3762 = (arg0: unknown, arg1: number): boolean => {
    const var1 = field_6565.interfaceManager.method_1807();
    if (!field_6577 || var1 === undefined) {
        return false;
    }
    const var2 = var1.method_1917(arg0, arg1);
    if (var2 === null) {
        return false;
    }
    if (arg1 !== -1 || (var2.method_1163 as () => number)() !== ComponentType.field_2744) {
        for (let var3 = 0; var3 < field_6581; var3++) {
            const var4:
                | {
                      // 831 obf: bootstrap._qkc
                      method_2948: () => number;

                      // 831 obf: bootstrap._qkd
                      method_2949: () => unknown;

                      // 831 obf: bootstrap._qjy
                      method_3559: () => { type: number };
                  }
                | {
                      method_3715: () => number;
                      method_3559: () => number;
                      method_3719: (arg0: string) => void;
                      method_2949: () => number;
                      method_1163: () => unknown;
                      method_2948: () => number;
                  } = field_6582[var3];
            if (var4.method_2948() === arg1 && var4.method_2949() === (var2.getParentLayerID as () => number)() && (var4.method_3559() as number & { type: number }).type === MiniMenuActionType.field_289) {
                return true;
            }
        }
    } else {
        for (let var5 = 0; var5 < field_6581; var5++) {
            const var6:
                | {
                      // 831 obf: bootstrap._qkc
                      method_2948: () => number;

                      // 831 obf: bootstrap._qkd
                      method_2949: () => unknown;

                      // 831 obf: bootstrap._qjy
                      method_3559: () => { type: number };
                  }
                | {
                      method_3715: () => number;
                      method_3559: () => number;
                      method_3719: (arg0: string) => void;
                      method_2949: () => number;
                      method_1163: () => unknown;
                      method_2948: () => number;
                  } = field_6582[var5];
            if ((var6.method_3559() as number & { type: number }).type === MiniMenuActionType.field_289) {
                let var7 = var1.getStaticComponent(var6.method_2949());
                while (var7 !== null && var7 !== undefined) {
                    if ((var7 as typeof var7 & { getParentLayerID: () => unknown }).getParentLayerID() === (var2.getParentLayerID as () => unknown)()) {
                        return true;
                    }
                    const var8 = var1.method_1815((var7 as typeof var7 & { getInterfaceID: () => unknown }).getInterfaceID(), false);
                    var7 = field_6565.interfaceManager.method_2315(
                        var7 as { getParentLayerID: () => unknown; getInterfaceID: () => unknown },
                        var8
                    );
                }
            }
        }
    }
    return false;
};
