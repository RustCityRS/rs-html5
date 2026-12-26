import type { class_39 } from '../../unidentified/class_39';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import type { class_5 } from '../../unidentified/class_5';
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
import { TargetMask_ } from '../../game/runetek5/config/iftype/componentproperties/TargetMask';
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

// 780 obf: bootstrap.gb.ar
let method_5088: (
    arg0:
        | {
              // 780 obf: bootstrap._plr
              method_3591: () => { execute: (arg0: unknown) => void; type: number };

              // 780 obf: bootstrap._plu
              method_2799: () => number;
          }
        | undefined,
    arg1: {
        // 780 obf: bootstrap.x
        x: number;
        // 780 obf: bootstrap.y
        y: number;
    }
) => void;
// 780 obf: bootstrap.gb.E
let method_5089: (arg0: {
    // 780 obf: bootstrap.x
    x: number;
    // 780 obf: bootstrap.y
    y: number;
}) => void;
// 780 obf: bootstrap.gb.Q
let method_5090: () => void;
// 780 obf: bootstrap.gb.V
let method_5091: () => void;
// 780 obf: bootstrap.gb.al
let field_6588: LRUCache;
// 780 obf: bootstrap.gb.W
let method_5092: (
    arg0: {
        // 780 obf: bootstrap._pmi
        method_3600: () => unknown[];

        // 780 obf: bootstrap._pma
        method_3594: () => unknown;

        // 780 obf: bootstrap._plp
        method_3590: () => string;

        // 780 obf: bootstrap._pln
        method_3142: () => unknown;

        // 780 obf: bootstrap._pmf
        method_3597: () => unknown;
    },
    arg1: unknown
) => number;
// 780 obf: bootstrap.gb.J
let method_5093: () => boolean;
// 780 obf: bootstrap.gb.aq
let method_5094: () => void;
// 780 obf: bootstrap.gb.ab
let method_5095: () => void;
// 780 obf: bootstrap.gb.j
let method_5096: (
    arg0: { method_1745: () => { method_1615: () => unknown }; method_1725: (arg0: number) => string },
    arg1: number
) => string | null;
// 780 obf: bootstrap.gb.o
let method_5097: (
    arg0: {
        // 780 obf: bootstrap._fqg
        method_1100: () => { method_1539: () => number };
    },
    arg1: {
        // 780 obf: bootstrap._fqg
        method_1100: () => { method_1539: () => number };
    }
) => number;
// 780 obf: bootstrap.gb.v
let method_5098: (arg0: number, arg1: number, arg2: number) => void;
// 780 obf: bootstrap.gb.ak
let method_5099: (
    arg0: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => unknown };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number
) => number;
// 780 obf: bootstrap.gb.aH
let method_5100: (
    arg0:
        | {
              // 780 obf: bootstrap._fqg
              method_1100: () => { method_1535: () => { method_1030: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 780 obf: bootstrap._uwk
              method_2995: (arg0: boolean) => string;

              // 780 obf: bootstrap._tyy
              method_3214: () => number;

              // 780 obf: bootstrap._tyz
              method_3215: () => number;

              // 780 obf: bootstrap._iff
              method_1524: () => number | boolean;

              // 780 obf: bootstrap._tzc
              method_3217: () => unknown;

              // 780 obf: bootstrap._tza
              method_3216: () => number;

              // 780 obf: bootstrap._kqb
              method_2009: () => number;

              // 780 obf: bootstrap._tyv
              method_3000: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 780 obf: bootstrap.gb.q
let method_5101: (
    arg0:
        | {
              // 780 obf: bootstrap._nnl
              method_3062: () =>
                  | { method_1936: () => unknown; method_1924: () => string[]; method_1926: (arg0: number) => number }
                  | { method_2171: () => number };

              // 780 obf: bootstrap._ift
              getDisplayName: () => string;

              // 780 obf: bootstrap._nnr
              method_2172: () => unknown;

              // 780 obf: bootstrap._fqg
              method_1100: () => { method_1535: () => { method_1030: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 780 obf: bootstrap._iff
              method_1524: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => void;
// 780 obf: bootstrap.gb.L
let method_5102: (
    arg0:
        | {
              // 780 obf: bootstrap._duc
              method_3093: () => { getName: () => string; method_1924: () => string[]; method_1926: (arg0: number) => number };

              // 780 obf: bootstrap._dud
              method_3094: () => { method_181: () => number };

              // 780 obf: bootstrap._fqg
              method_1100: () => { method_1535: () => { method_1030: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 780 obf: bootstrap._duf
              method_3095: () => { x: number; field_954: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 780 obf: bootstrap.gb.S
let method_5103: (
    arg0:
        | {
              // 780 obf: bootstrap._fqg
              method_1100: () => { method_1535: () => { method_1030: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 780 obf: bootstrap._blj
              method_515: () => number;

              // 780 obf: bootstrap._hqs
              method_2073: (arg0: number) => { field_3741: number };

              // 780 obf: bootstrap._hqr
              method_3396: () => { field_953: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 780 obf: bootstrap.gb.n
let method_5104: (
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
// 780 obf: bootstrap.gb.aU
let method_5105: (
    arg0: {
        method_3596: () => unknown;
        method_3142: () => unknown;
        method_3595: () => number;
        method_2699: () => number;
        method_3591: () => number;
        method_3598: (arg0: string) => void;
        method_1099: () => unknown;
        method_2798: () => number;
        method_2803: () => unknown;
    },
    arg1?: boolean
) => void;

// 780 obf: bootstrap.gb.aD
let field_6590: {
    // 780 obf: bootstrap.clientParameters
    clientParameters: { field_2010: { value: { id: number } } };
    // 780 obf: bootstrap._cku
    field_3094: {
        method_2705: () => unknown;
        method_2706: () => unknown;
        method_2695: () => unknown;
        method_2767: () => void;
        method_2718: () => unknown;
        method_2720: () => unknown;
        method_2717: () => number;
        method_1720: (
            arg0:
                | {
                      method_1757: () => unknown;
                      getParam: (arg0: number, arg1: unknown) => unknown;
                      method_1723: () => unknown;
                      getStaticID: () => number;
                      method_1687: () => unknown;
                      method_1732: () => number;
                      method_1728: () => unknown;
                      method_1745: () => { method_1615: unknown };
                      method_1725: (arg0: number) => string;
                  }
                | { method_1745: () => { method_1615: unknown }; method_1725: (arg0: number) => string }
        ) => { method_1681: () => boolean } | { method_1675: () => unknown } | { method_1676: (arg0: number) => unknown };
        method_2696: () => number;
        method_2722: () => number;
        method_2761: (
            arg0: {
                method_1757: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_1723: () => unknown;
                getStaticID: () => number;
                method_1687: () => unknown;
                method_1732: () => number;
                method_1728: () => unknown;
                method_1745: () => { method_1615: unknown };
                method_1725: (arg0: number) => string;
            },
            arg1: number
        ) => number;
        method_2762: (arg0: {
            method_1757: () => unknown;
            getParam: (arg0: number, arg1: unknown) => unknown;
            method_1723: () => unknown;
            getStaticID: () => number;
            method_1687: () => unknown;
            method_1732: () => number;
            method_1728: () => unknown;
            method_1745: () => { method_1615: unknown };
            method_1725: (arg0: number) => string;
        }) => string;
        method_2742: () => number;
        method_2741: () => number;
        method_2701: () => {
            method_2503: (arg0: unknown, arg1: number) => { method_1099: unknown; getParentLayerID: unknown };
            getStaticComponent: (arg0: unknown) => unknown;
            method_2668: (arg0: unknown, arg1: boolean) => unknown;
        };
        method_2759: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
        method_2723: () => unknown;
        method_2724: () => unknown;
        getTargetParam: () => unknown;
    };
    // 780 obf: bootstrap._bwp
    field_1459: {
        method_3629: () => class_39;
        getGraphicsDefaults: () => { method_3815: () => unknown };
    };
    // 780 obf: bootstrap._bk
    field_266: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_927: unknown };

    // 780 obf: bootstrap._cjx
    method_2625: () => { method_1321: () => boolean };
    // 780 obf: bootstrap._cjm
    getMainState: number;
    // 780 obf: bootstrap._bo
    js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
    // 780 obf: bootstrap._ib
    field_1427: typeof ConfigProvider;

    // 780 obf: bootstrap._cjq
    method_1523: () =>
        | { method_1481: () => { method_1394: () => unknown } }
        | { method_1481: () => { method_2179: () => unknown } }
        | { method_1481: () => PlayerEntity }
        | { method_3306: () => boolean }
        | { method_1481: () => { method_3214: () => unknown } };
    // 780 obf: bootstrap._ckk
    sceneManager: {
        method_1518: () => {
            method_2677: () => unknown;
            method_2846: () => unknown;
            method_3731: () => unknown;
            method_3746: (arg0: number, arg1: number, arg2: unknown[]) => void;
            method_1436: () => { method_1437: unknown };
            method_1438: () => { method_1439: unknown };
        };
    };
    // 780 obf: bootstrap._cob
    field_3121: { method_2871: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
};
// 780 obf: bootstrap.gb.m
const field_6591 = 500;
// 780 obf: bootstrap.gb.av
const field_6592 = 400;
// 780 obf: bootstrap.gb.aF
let field_6593: string | undefined;

// 780 obf: bootstrap.gb.aE
let field_6594: string;

// 780 obf: bootstrap.gb.aC
let field_6595: unknown;

// 780 obf: bootstrap.gb.aB
let field_6596: string;

// 780 obf: bootstrap.gb.aA
let field_6597: string | undefined;

// 780 obf: bootstrap.gb.ay
let field_6598: string;

// 780 obf: bootstrap.gb.ax
let field_6599: string;

// 780 obf: bootstrap.gb.aw
let field_6600: string | undefined;

// 780 obf: bootstrap.gb.au
let field_6601: string;

// 780 obf: bootstrap.gb.Z
let field_6602 = false;

// 780 obf: bootstrap.gb.az
let field_6603 = false;
// 780 obf: bootstrap.gb.R
let field_6604:
    | {
          // 780 obf: bootstrap._mwh
          field_4086: LinkedList;

          // 780 obf: bootstrap._mwl
          method_3825: () => number;
      }
    | undefined = undefined;
// 780 obf: bootstrap.gb.d
let field_6605: MiniMenuEntry;
// 780 obf: bootstrap.gb.aL
let field_6606 = 0;

// Candidate method: _bi = init
// Candidate method: _bkr = reset

// 780 obf: bootstrap.gb.a3
// 780 obf: bootstrap.gb
export class MiniMenu {
    private constructor() {}

    // 780 obf: bootstrap.gb._cdd
    static field_2487: string = field_6593!;

    // 780 obf: bootstrap.gb._cde
    static field_2252: string = field_6594;

    // 780 obf: bootstrap.gb._cdf
    static field_4090: unknown = field_6595;

    // 780 obf: bootstrap.gb._cdg
    static field_2488: string = field_6596;

    // 780 obf: bootstrap.gb._cdh
    static field_2373: string = field_6597!;

    // 780 obf: bootstrap.gb._cdi
    static field_2491: string = field_6598;

    // 780 obf: bootstrap.gb._cdk
    static field_2213: string = field_6599;

    // 780 obf: bootstrap.gb._cdl
    static field_2486: string = field_6600!;

    // 780 obf: bootstrap.gb._cdn
    static field_2492: string = field_6601;

    // 780 obf: bootstrap.gb.isOpen
    static isOpen(): boolean {
        return field_6602;
    }

    // 780 obf: bootstrap.gb._pv
    static method_1806(): number {
        return field_6606;
    }

    // 780 obf: bootstrap.gb._cdo
    static method_3754(): number {
        return field_6614;
    }

    // 780 obf: bootstrap.gb._cdq
    static method_3848(): number {
        return field_6617;
    }

    // 780 obf: bootstrap.gb._cds
    static method_3770(arg0: number): void {
        field_6617 = arg0;
    }

    // 780 obf: bootstrap.gb._cdt
    static method_3752(): { method_3600: () => unknown; method_773: () => string; method_2699: () => number } | undefined {
        return field_6626;
    }

    // 780 obf: bootstrap.gb._cdu
    static method_3753():
        | {
              method_2699: () => number;
              method_3591: () => number;
              method_3598: (arg0: string) => void;
              method_1099: () => unknown;
              method_2798: () => number;
              method_2803: () => unknown;
          }
        | undefined {
        return field_6628;
    }

    // 780 obf: bootstrap.gb._cdw
    static method_2589(): unknown[] {
        return field_6629;
    }

    // 780 obf: bootstrap.gb._cdx
    static method_3756(): unknown {
        return field_6636;
    }

    // 780 obf: bootstrap.gb._cdy
    static method_3769(arg0: boolean): void {
        if (arg0) {
            field_6638 = field_6636 as
                | {
                      // 780 obf: bootstrap._zg
                      method_3840: () => number;

                      // 780 obf: bootstrap._yn
                      method_3832: () => number;

                      // 780 obf: bootstrap._yt
                      method_3834: () => number;

                      // 780 obf: bootstrap._ym
                      method_3831: () => number;

                      // 780 obf: bootstrap._zi
                      method_765: () => unknown;

                      // 780 obf: bootstrap._zb
                      method_3838: () => number;

                      // 780 obf: bootstrap._zm
                      method_3844: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_2699: () => number;
                                    method_3591: () => number;
                                    method_3598: (arg0: string) => void;
                                    method_1099: () => unknown;
                                    method_2798: () => number;
                                    method_2803: () => unknown;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3825: () => number;
                                    field_4086: { method_515: () => number; method_382: () => unknown; method_383: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        } else {
            field_6638 = field_6637 as
                | {
                      // 780 obf: bootstrap._zg
                      method_3840: () => number;

                      // 780 obf: bootstrap._yn
                      method_3832: () => number;

                      // 780 obf: bootstrap._yt
                      method_3834: () => number;

                      // 780 obf: bootstrap._ym
                      method_3831: () => number;

                      // 780 obf: bootstrap._zi
                      method_765: () => unknown;

                      // 780 obf: bootstrap._zb
                      method_3838: () => number;

                      // 780 obf: bootstrap._zm
                      method_3844: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_2699: () => number;
                                    method_3591: () => number;
                                    method_3598: (arg0: string) => void;
                                    method_1099: () => unknown;
                                    method_2798: () => number;
                                    method_2803: () => unknown;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3825: () => number;
                                    field_4086: { method_515: () => number; method_382: () => unknown; method_383: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 780 obf: bootstrap.gb._cdz
    static method_3755(): void {
        const var1 = field_6638 === field_6636;
        field_6636 = (
            MiniMenuGroupRenderer as ((arg0: typeof field_6590) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
        )(field_6590);
        if (var1) {
            field_6638 = field_6636 as
                | {
                      // 780 obf: bootstrap._zg
                      method_3840: () => number;

                      // 780 obf: bootstrap._yn
                      method_3832: () => number;

                      // 780 obf: bootstrap._yt
                      method_3834: () => number;

                      // 780 obf: bootstrap._ym
                      method_3831: () => number;

                      // 780 obf: bootstrap._zi
                      method_765: () => unknown;

                      // 780 obf: bootstrap._zb
                      method_3838: () => number;

                      // 780 obf: bootstrap._zm
                      method_3844: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_2699: () => number;
                                    method_3591: () => number;
                                    method_3598: (arg0: string) => void;
                                    method_1099: () => unknown;
                                    method_2798: () => number;
                                    method_2803: () => unknown;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_3825: () => number;
                                    field_4086: { method_515: () => number; method_382: () => unknown; method_383: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 780 obf: bootstrap.gb._cea
    static field_3762: number;

    // 780 obf: bootstrap.gb._ceb
    static method_3446: (arg0: number, arg1: string, arg2: number, arg3: unknown) => void;

    // 780 obf: bootstrap.gb._cec
    static method_3441: (arg0: string, arg1: number) => void;

    // 780 obf: bootstrap.gb._bi
    static method_7: (arg0: {
        // 780 obf: bootstrap.clientParameters
        clientParameters: { field_2010: { value: { id: number } } };
        // 780 obf: bootstrap._cku
        field_3094: {
            method_2705: () => unknown;
            method_2706: () => unknown;
            method_2695: () => unknown;
            method_2767: () => void;
            method_2718: () => unknown;
            method_2720: () => unknown;
            method_2717: () => number;
            method_1720: (
                arg0:
                    | {
                          method_1757: () => unknown;
                          getParam: (arg0: number, arg1: unknown) => unknown;
                          method_1723: () => unknown;
                          getStaticID: () => number;
                          method_1687: () => unknown;
                          method_1732: () => number;
                          method_1728: () => unknown;
                          method_1745: () => { method_1615: unknown };
                          method_1725: (arg0: number) => string;
                      }
                    | { method_1745: () => { method_1615: unknown }; method_1725: (arg0: number) => string }
            ) => { method_1681: () => boolean } | { method_1675: () => unknown } | { method_1676: (arg0: number) => unknown };
            method_2696: () => number;
            method_2722: () => number;
            method_2761: (
                arg0: {
                    method_1757: () => unknown;
                    getParam: (arg0: number, arg1: unknown) => unknown;
                    method_1723: () => unknown;
                    getStaticID: () => number;
                    method_1687: () => unknown;
                    method_1732: () => number;
                    method_1728: () => unknown;
                    method_1745: () => { method_1615: unknown };
                    method_1725: (arg0: number) => string;
                },
                arg1: number
            ) => number;
            method_2762: (arg0: {
                method_1757: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_1723: () => unknown;
                getStaticID: () => number;
                method_1687: () => unknown;
                method_1732: () => number;
                method_1728: () => unknown;
                method_1745: () => { method_1615: unknown };
                method_1725: (arg0: number) => string;
            }) => string;
            method_2742: () => number;
            method_2741: () => number;
            method_2701: () => {
                method_2503: (arg0: unknown, arg1: number) => { method_1099: unknown; getParentLayerID: unknown };
                getStaticComponent: (arg0: unknown) => unknown;
                method_2668: (arg0: unknown, arg1: boolean) => unknown;
            };
            method_2759: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
            method_2723: () => unknown;
            method_2724: () => unknown;
            getTargetParam: () => unknown;
        };
        // 780 obf: bootstrap._bwp
        field_1459: {
            method_3629: () => class_39;
            getGraphicsDefaults: () => { method_3815: () => unknown };
        };
        // 780 obf: bootstrap._bk
        field_266: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_927: unknown };

        // 780 obf: bootstrap._cjx
        method_2625: () => { method_1321: () => boolean };
        // 780 obf: bootstrap._cjm
        getMainState: number;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;

        // 780 obf: bootstrap._cjq
        method_1523: () =>
            | { method_1481: () => { method_1394: () => unknown } }
            | { method_1481: () => { method_2179: () => unknown } }
            | { method_1481: () => PlayerEntity }
            | { method_3306: () => boolean }
            | { method_1481: () => { method_3214: () => unknown } };
        // 780 obf: bootstrap._ckk
        sceneManager: {
            method_1518: () => {
                method_2677: () => unknown;
                method_2846: () => unknown;
                method_3731: () => unknown;
                method_3746: (arg0: number, arg1: number, arg2: unknown[]) => void;
                method_1436: () => { method_1437: unknown };
                method_1438: () => { method_1439: unknown };
            };
        };
        // 780 obf: bootstrap._cob
        field_3121: { method_2871: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
    }) => void;

    // 780 obf: bootstrap.gb._can
    static method_1549: (arg0?: unknown, arg1?: unknown) => void;

    // 780 obf: bootstrap.gb._cet
    static method_3847: (
        arg0: {
            // 780 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number
    ) => number;

    // 780 obf: bootstrap.gb._cew
    static method_3849: (
        arg0: {
            // 780 obf: bootstrap._mwh
            field_4086: LinkedList;

            // 780 obf: bootstrap._mwl
            method_3825: () => number;
        },
        arg1: number
    ) => undefined;

    // 780 obf: bootstrap.gb._rn
    static method_567: () => void;

    // 780 obf: bootstrap.gb._cev
    static method_2776: (arg0: {
        // 780 obf: bootstrap.x
        x: number;
        // 780 obf: bootstrap.y
        y: number;
    }) => void;

    // 780 obf: bootstrap.gb._cey
    static method_3080: () => void;

    // 780 obf: bootstrap.gb._cfa
    static method_3829: (arg0: {
        // 780 obf: bootstrap._plp
        method_3590: () => string;

        // 780 obf: bootstrap._pln
        method_3142: () => unknown;

        // 780 obf: bootstrap._pmf
        method_3597: () => unknown;
    }) => string;

    // 780 obf: bootstrap.gb._cfd
    static method_3830: (arg0: unknown) => {} | null;

    // 780 obf: bootstrap.gb._cfg
    static method_3850: () => boolean;

    // 780 obf: bootstrap.gb._cfi
    static method_2588: () => string;

    // 780 obf: bootstrap.gb._cfk
    static method_2699: () => number;

    // 780 obf: bootstrap.gb._bkr
    static method_179: () => void;

    // 780 obf: bootstrap.gb._cfo
    static method_2700: (arg0: {
        // 780 obf: bootstrap._hir
        method_1757: () => unknown;

        // 780 obf: bootstrap.getParam
        getParam: (arg0: number, arg1: unknown) => unknown;

        // 780 obf: bootstrap._hgk
        method_1723: () => unknown;

        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => unknown;

        // 780 obf: bootstrap._hha
        method_1732: () => number;

        // 780 obf: bootstrap._hgt
        method_1728: () => unknown;

        // 780 obf: bootstrap._hht
        method_1745: () => { method_1615: () => unknown };

        // 780 obf: bootstrap._hgo
        method_1725: (arg0: number) => string;
    }) => void;

    // 780 obf: bootstrap.gb._cfq
    static method_3803: (arg0: {
        method_1394: () => unknown;
        method_3062: () =>
            | { method_1936: () => unknown; method_1924: () => string[]; method_1926: (arg0: number) => number }
            | { method_2171: () => number };
        getDisplayName: () => string;
        method_2172: () => unknown;
        method_1100: () => { method_1535: () => { method_1030: (arg0: unknown, arg1: unknown) => unknown } };
        method_1524: () => unknown;
    }) => void;

    // 780 obf: bootstrap.gb._cfr
    static method_3851: (
        arg0: { method_2161: () => string[]; method_181: () => number; method_2162: () => string; method_2015: () => number } | undefined
    ) => void;

    // 780 obf: bootstrap.gb._cft
    static method_2678: (arg0: number, arg1: number, arg2: number, arg3: number) => undefined;

    // 780 obf: bootstrap.gb._cfv
    static method_2693: (arg0: number, arg1: number, arg2: number) => void;

    // 780 obf: bootstrap.gb._chf
    static method_3079: (arg0: number) => boolean;

    // 780 obf: bootstrap.gb._ij
    static mainDraw: () => undefined;

    // 780 obf: bootstrap.gb._chh
    static method_3846: () => undefined;

    // 780 obf: bootstrap.gb._chi
    static method_3751: (arg0: unknown, arg1: number) => boolean;
}

// 780 obf: bootstrap.gb.aZ
let field_6607 = new Array<{
    method_2699: () => number;
    method_3591: () => number;
    method_3598: (arg0: string) => void;
    method_1099: () => unknown;
    method_2798: () => number;
    method_2803: () => unknown;
}>(field_6591);
// 780 obf: bootstrap.gb.aP
let field_6608 = 0;
// 780 obf: bootstrap.gb.a
const field_6609 = new Array<unknown>(field_6591);
// 780 obf: bootstrap.gb.f
let field_6610 = 0;
// 780 obf: bootstrap.gb.am
const field_6611 = new Array<unknown>(field_6591);
// 780 obf: bootstrap.gb.c
let field_6612 = 0;
// 780 obf: bootstrap.gb.K
const field_6613 = new Array<unknown>(field_6591);
// 780 obf: bootstrap.gb.ag
let field_6614 = 0;

// 780 obf: bootstrap.gb.y
let field_6615: Record<number, (MiniMenuGroup | undefined)[]> = {};
// 780 obf: bootstrap.gb.p
const field_6616 = new LinkedList();
// 780 obf: bootstrap.gb.r
let field_6617 = -1;

// 780 obf: bootstrap.gb.u
let field_6618: number;
let field_6619: number;
let field_6620: number;
let field_6621: number;
// 780 obf: bootstrap.gb.G
let field_6622: number;
let field_6623: number;
let field_6624: number;
let field_6625: number;
// 780 obf: bootstrap.gb.aS
let field_6626:
    | {
          // 780 obf: bootstrap._pmi
          method_3600: () => unknown;

          // 780 obf: bootstrap._esd
          method_773: () => string;

          // 780 obf: bootstrap._cfk
          method_2699: () => number;
      }
    | undefined = undefined;

// 780 obf: bootstrap.gb.aX
let field_6627:
    | {
          // 780 obf: bootstrap._plr
          method_3591: () => number;
      }
    | undefined = undefined;
// 780 obf: bootstrap.gb.g
let field_6628:
    | {
          method_2699: () => number;
          method_3591: () => number;
          method_3598: (arg0: string) => void;
          method_1099: () => unknown;
          method_2798: () => number;
          method_2803: () => unknown;
      }
    | undefined = undefined;

// 780 obf: bootstrap.gb.aK
let field_6629 = new Array<null>(0);

// 780 obf: bootstrap.gb.X
const field_6630 = 0;
// 780 obf: bootstrap.gb.aT
const field_6631 = 1;
// 780 obf: bootstrap.gb.aR
const field_6632 = 2;
// 780 obf: bootstrap.gb.k
let field_6633 = field_6630;
// 780 obf: bootstrap.gb.aM
let field_6634:
    | {
          // 780 obf: bootstrap._pmi
          method_3600: () => unknown;

          // 780 obf: bootstrap._esd
          method_773: () => string;

          // 780 obf: bootstrap._cfk
          method_2699: () => number;
      }
    | undefined = undefined;
// 780 obf: bootstrap.gb.b
let field_6635: Cross;
// 780 obf: bootstrap.gb.ap
let field_6636: unknown;

// 780 obf: bootstrap.gb.aW
let field_6637: MiniMenuRenderer;
// 780 obf: bootstrap.gb.ad
let field_6638:
    | {
          // 780 obf: bootstrap._zg
          method_3840: () => number;

          // 780 obf: bootstrap._yn
          method_3832: () => number;

          // 780 obf: bootstrap._yt
          method_3834: () => number;

          // 780 obf: bootstrap._ym
          method_3831: () => number;

          // 780 obf: bootstrap._zi
          method_765: () => unknown;

          // 780 obf: bootstrap._zb
          method_3838: () => number;

          // 780 obf: bootstrap._zm
          method_3844: (
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4:
                  | unknown[]
                  | {
                        method_2699: () => number;
                        method_3591: () => number;
                        method_3598: (arg0: string) => void;
                        method_1099: () => unknown;
                        method_2798: () => number;
                        method_2803: () => unknown;
                    }[],
              arg5: number,
              arg6: boolean,
              arg7?: number,
              arg8?: number,
              arg9?: number,
              arg10?: number,
              arg11?:
                  | {
                        method_3825: () => number;
                        field_4086: LinkedList;
                    }
                  | undefined,
              arg12?: LinkedList,
              arg13?: number
          ) => void;
      }
    | undefined = undefined;

// 780 obf: bootstrap.gb.ao
const method_5106 = MiniMenu.method_3769;

// 780 obf: bootstrap.gb.C
const field_6639 = 0;
// 780 obf: bootstrap.gb.ae
const field_6640 = 8;
// 780 obf: bootstrap.gb._cea
MiniMenu.field_3762 = field_6640;
// 780 obf: bootstrap.gb.ac
const field_6641 = [
    MiniMenuAction.field_2236,
    MiniMenuAction.field_2237,
    MiniMenuAction.field_2238,
    MiniMenuAction.field_2239,
    MiniMenuAction.field_2240,
    MiniMenuAction.field_2241,
    MiniMenuAction.field_2242,
    MiniMenuAction.field_2243,
    MiniMenuAction.field_2244,
    MiniMenuAction.field_2245,
    MiniMenuAction.field_2265,
    MiniMenuAction.field_2266,
    MiniMenuAction.field_2267,
    MiniMenuAction.field_2268,
    MiniMenuAction.field_2269,
    MiniMenuAction.field_2270,
    MiniMenuAction.field_2271,
    MiniMenuAction.field_2272,
    MiniMenuAction.field_2273,
    MiniMenuAction.field_2274
];
// 780 obf: bootstrap.gb.aa
const field_6642 = new Array<string>(field_6640);
// 780 obf: bootstrap.gb.aV
const field_6643 = new Array<number>(field_6640);
// 780 obf: bootstrap.gb.P
const field_6644 = new Array<unknown>(field_6640);

// 780 obf: bootstrap.gb._ceb
MiniMenu.method_3446 = (arg0: number, arg1: string, arg2: number, arg3: unknown): void => {
    field_6642[arg0 - 1] = arg1;
    field_6643[arg0 - 1] = arg2;
    field_6644[arg0 - 1] = arg3;
};
// 780 obf: bootstrap.gb.D
let field_6645: string;
// 780 obf: bootstrap.gb.h
let field_6646 = -1;

// 780 obf: bootstrap.gb._cec
MiniMenu.method_3441 = (arg0: string, arg1: number): void => {
    field_6645 = arg0;
    field_6646 = arg1;
};
// 780 obf: bootstrap.gb.aN
const field_6647 = mat4.create();
// 780 obf: bootstrap.gb.aY
const field_6648 = new Float32Array(4);
// 780 obf: bootstrap.gb.af
const field_6649 = new Float32Array(4);
// 780 obf: bootstrap.gb.aQ
const field_6650 = vec3.create();
// 780 obf: bootstrap.gb.N
const field_6651: unknown[] = [];

// 780 obf: bootstrap.gb._bi
MiniMenu.method_7 = (arg0): void => {
    field_6590 = arg0;
    (MiniMenuInterfaceActions.method_7 as ((arg0: typeof field_6590) => void) & typeof MiniMenuInterfaceActions.method_7)(field_6590);
    (MiniMenuActionsThreeDView.method_7 as ((arg0: typeof field_6590) => void) & typeof MiniMenuActionsThreeDView.method_7)(field_6590);
    field_6635 = new Cross();
    field_6637 = (MiniMenuRenderer as ((arg0: typeof field_6590) => MiniMenuRenderer) & typeof MiniMenuRenderer)(field_6590);
    field_6636 = (
        MiniMenuGroupRenderer as ((arg0: typeof field_6590) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
    )(field_6590);
    method_5106(false);
    const var1 = field_6590.clientParameters.field_2010.value.id;
    MiniMenu.field_2487 = field_6593 = LocalisedText.field_2487[var1];
    MiniMenu.field_2252 = field_6594 = LocalisedText.field_2252[var1];
    MiniMenu.field_4090 = field_6595 = LocalisedText.field_2496[var1];
    MiniMenu.field_2488 = field_6596 = LocalisedText.field_2488[var1];
    MiniMenu.field_2373 = field_6597 = LocalisedText.field_2373[var1];
    MiniMenu.field_2491 = field_6598 = LocalisedText.field_2491[var1];
    MiniMenu.field_2213 = field_6599 = LocalisedText.field_2213[var1];
    MiniMenu.field_2486 = field_6600 = LocalisedText.field_2486[var1];
    MiniMenu.field_2492 = field_6601 = LocalisedText.field_2492[var1];
    field_6645 = LocalisedText.field_2489[var1];
    field_6605 = MiniMenuEntry({
        field_3847: '',
        field_3848: field_6594,
        field_3849: MiniMenuAction.field_2252,
        field_3850: -1,
        field_3851: -1,
        field_3852: -1,
        field_3853: 0,
        field_3854: 0,
        field_3855: true,
        otherLevel: false,
        field_3856: -1,
        field_3857: false,
        field_3858: null
    });
};
// 780 obf: bootstrap.gb.at
const method_5107 = MiniMenu.method_7;

// 780 obf: bootstrap.gb._can
MiniMenu.method_1549 = (arg0?: unknown, arg1?: unknown): void => {
    method_5095();
};
// 780 obf: bootstrap.gb.i
const method_5108 = MiniMenu.method_1549;

// 780 obf: bootstrap.gb.ah
const method_5109 = (
    arg0: {
        // 780 obf: bootstrap.x
        x: number;
        // 780 obf: bootstrap.y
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

// 780 obf: bootstrap.gb.aj
const method_5110 = (
    arg0: {
        // 780 obf: bootstrap.eventOccurred
        eventOccurred: (
            arg0: {
                // 780 obf: bootstrap.position
                position: unknown;
            },
            arg1: unknown,
            arg2: unknown
        ) => boolean;
    },
    arg1: {
        // 780 obf: bootstrap.position
        position: unknown;
    }
): boolean => arg0 !== undefined && arg0.eventOccurred(arg1, field_6590.field_3094.method_2705(), field_6590.field_3094.method_2706());

// 780 obf: bootstrap.gb._cet
MiniMenu.method_3847 = (arg0, arg1: number, arg2: number): number => {
    arg2 += field_6638!.method_3840();
    for (let var1 = 0; var1 < arg1; var1++) {
        if (arg0.y > arg2 - field_6638!.method_3832() && arg0.y < arg2 + field_6638!.method_3834()) {
            return arg1 - 1 - var1;
        }
        arg2 += field_6638!.method_3831();
    }
    return -1;
};
// 780 obf: bootstrap.gb.U
const method_5111 = MiniMenu.method_3847;

// 780 obf: bootstrap.gb._rn
MiniMenu.method_567 = () => {
    field_6588.method_529(200);
    const var1 = field_6590.field_1459.method_3629();
    field_6635.method_567();
    field_6610 = 0;
    field_6612 = 0;
    field_6607.length = field_6606;
    let var2 = field_6606;
    for (let var3 = 0; var3 < var2; var3++) {
        const var4 = field_6607[var3];
        const var5 = var4.method_3591();
        if ((var5 as typeof var5 & { id: number }).id < 1e3) {
            field_6607.splice(var3, 1);
            var3--;
            var2--;
            if ((var5 as number | typeof MiniMenuAction.field_2247) === MiniMenuAction.field_2247 || (var5 as number | typeof MiniMenuAction.field_2215) === MiniMenuAction.field_2215 || (var5 as number | typeof MiniMenuAction.field_2220) === MiniMenuAction.field_2220 || (var5 as number | typeof MiniMenuAction.field_2228) === MiniMenuAction.field_2228 || (var5 as number | typeof MiniMenuAction.field_2226) === MiniMenuAction.field_2226 || (var5 as number | typeof MiniMenuAction.field_2227) === MiniMenuAction.field_2227 || (var5 as number | typeof MiniMenuAction.field_1743) === MiniMenuAction.field_1743) {
                field_6613[field_6612++] = var4;
            } else {
                field_6611[field_6610++] = var4;
            }
        }
    }
    field_6607.length = var2;
    field_6611.length = field_6610;
    field_6607.push.apply(
        field_6607,
        field_6611 as {
            method_2699: () => number;
            method_3591: () => number;
            method_3598: (arg0: string) => void;
            method_1099: () => unknown;
            method_2798: () => number;
            method_2803: () => unknown;
        }[]
    );
    field_6613.length = field_6612;
    field_6607.push.apply(
        field_6607,
        field_6613 as {
            method_2699: () => number;
            method_3591: () => number;
            method_3598: (arg0: string) => void;
            method_1099: () => unknown;
            method_2798: () => number;
            method_2803: () => unknown;
        }[]
    );
    const var6 = field_6607;
    if (field_6608 > 0) {
        field_6607 = field_6609 as {
            method_2699: () => number;
            method_3591: () => number;
            method_3598: (arg0: string) => void;
            method_1099: () => unknown;
            method_2798: () => number;
            method_2803: () => unknown;
        }[];
        field_6606 = field_6608;
    }
    if (field_6606 > 1) {
        const var7 = field_6626;
        (field_6626 as
            | {
                  // 780 obf: bootstrap._pmi
                  method_3600: () => unknown;

                  // 780 obf: bootstrap._esd
                  method_773: () => string;

                  // 780 obf: bootstrap._cfk
                  method_2699: () => number;
              }
            | {
                  method_2699: () => number;
                  method_3591: () => number;
                  method_3598: (arg0: string) => void;
                  method_1099: () => unknown;
                  method_2798: () => number;
                  method_2803: () => unknown;
              }
            | undefined) = field_6607[field_6606 - 1];
        if (field_6629.length === 0 || (var7 !== undefined && !(var7 as typeof var7 & { method_3601: (arg0: unknown) => unknown }).method_3601(field_6626!.method_3600()))) {
            method_5094();
        }
        field_6627 = field_6607[field_6606 - 1];
        if (field_6606 > 2) {
            field_6628 = field_6607[field_6606 - 2];
        } else {
            field_6628 = undefined;
        }
    } else {
        field_6626 = undefined;
        field_6627 = undefined;
        field_6628 = undefined;
    }
    const var8 = field_6638!.method_765();
    if (var8 === null) {
        return;
    }
    const var9 = (var8 as typeof var8 & { method_229: () => unknown }).method_229();
    if (!field_6602) {
        field_6603 =
            (field_6617 !== -1 && field_6606 >= field_6617) ||
            field_6638!.method_3831() * field_6606 + field_6638!.method_3838() > field_6590.field_266.getCanvasHeight();
    }
    let var10: unknown;
    const var11 = Mouse.method_400();
    if (var11 !== undefined) {
        var10 = var11.position;
    } else {
        var10 = Mouse.method_399();
    }
    if (field_6602) {
        if ((method_5110 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5110)(var1.method_3587(), var11)) {
            if (
                field_6604 !== undefined &&
                method_5109(
                    var10 as {
                        // 780 obf: bootstrap.x
                        x: number;
                        // 780 obf: bootstrap.y
                        y: number;
                    },
                    field_6622,
                    field_6623,
                    field_6624,
                    field_6625
                )
            ) {
                const var12 = method_5111(var10 as { y: number }, field_6604.method_3825(), field_6623);
                if (var12 !== -1) {
                    let var13 = field_6604.field_4086.method_515();
                    for (let var14 = field_6604.field_4086.method_382(); var14 !== null; var14 = field_6604.field_4086.method_383()) {
                        if (var12 === --var13) {
                            (
                                method_5088 as ((
                                    arg0:
                                        | {
                                              // 780 obf: bootstrap._plr
                                              method_3591: () => { execute: (arg0: unknown) => void; type: number };

                                              // 780 obf: bootstrap._plu
                                              method_2799: () => number;
                                          }
                                        | undefined,
                                    arg1: typeof var10
                                ) => void) &
                                    typeof method_5088
                            )(
                                var14 as
                                    | {
                                          // 780 obf: bootstrap._plr
                                          method_3591: () => { execute: (arg0: unknown) => void; type: number };

                                          // 780 obf: bootstrap._plu
                                          method_2799: () => number;
                                      }
                                    | undefined,
                                var10
                            );
                        }
                    }
                }
                method_5090();
            } else if (
                method_5109(
                    var10 as {
                        // 780 obf: bootstrap.x
                        x: number;
                        // 780 obf: bootstrap.y
                        y: number;
                    },
                    field_6618,
                    field_6619,
                    field_6620,
                    field_6621
                )
            ) {
                if (!field_6603) {
                    const var15 = method_5111(var10 as { y: number }, field_6606, field_6619);
                    if (var15 !== -1) {
                        (
                            method_5088 as ((
                                arg0: {
                                    method_2699: () => number;
                                    method_3591: () => number;
                                    method_3598: (arg0: string) => void;
                                    method_1099: () => unknown;
                                    method_2798: () => number;
                                    method_2803: () => unknown;
                                },
                                arg1: typeof var10
                            ) => void) &
                                typeof method_5088
                        )(field_6607[var15], var10);
                    }
                    method_5090();
                } else {
                    const var16 = method_5111(var10 as { y: number }, field_6614, field_6619);
                    if (var16 !== -1) {
                        let var17 = field_6616.method_515();
                        for (
                            let var18 = field_6616.method_382() as {
                                // 780 obf: bootstrap._mwh
                                field_4086: LinkedList;

                                // 780 obf: bootstrap._mwl
                                method_3825: () => number;
                            };
                            var18 !== null;
                            var18 = field_6616.method_383() as {
                                // 780 obf: bootstrap._mwh
                                field_4086: LinkedList;

                                // 780 obf: bootstrap._mwl
                                method_3825: () => number;
                            }
                        ) {
                            if (var16 === --var17) {
                                (
                                    method_5088 as ((
                                        arg0:
                                            | {
                                                  // 780 obf: bootstrap._plr
                                                  method_3591: () => { execute: (arg0: unknown) => void; type: number };

                                                  // 780 obf: bootstrap._plu
                                                  method_2799: () => number;
                                              }
                                            | undefined,
                                        arg1: typeof var10
                                    ) => void) &
                                        typeof method_5088
                                )(
                                    var18.field_4086.method_382() as
                                        | {
                                              // 780 obf: bootstrap._plr
                                              method_3591: () => { execute: (arg0: unknown) => void; type: number };

                                              // 780 obf: bootstrap._plu
                                              method_2799: () => number;
                                          }
                                        | undefined,
                                    var10
                                );
                                method_5090();
                            }
                        }
                    }
                }
            }
        } else {
            let var19 = false;
            if (field_6604 !== undefined) {
                if (
                    !method_5109(
                        var10 as {
                            // 780 obf: bootstrap.x
                            x: number;
                            // 780 obf: bootstrap.y
                            y: number;
                        },
                        field_6622,
                        field_6623,
                        field_6624,
                        field_6625,
                        10
                    )
                ) {
                    method_5091();
                } else {
                    var19 = true;
                }
            }
            if (!var19) {
                if (
                    !method_5109(
                        var10 as {
                            // 780 obf: bootstrap.x
                            x: number;
                            // 780 obf: bootstrap.y
                            y: number;
                        },
                        field_6618,
                        field_6619,
                        field_6620,
                        field_6621,
                        10
                    )
                ) {
                    method_5090();
                } else if (field_6603) {
                    const var20 = method_5111(var10 as { y: number }, field_6614, field_6619);
                    const var21 = field_6619 + field_6638!.method_3840() + (field_6614 - var20) * field_6638!.method_3831();
                    let var22 = field_6616.method_515();
                    if (var20 !== -1) {
                        for (
                            let var23 = field_6616.method_382() as {
                                // 780 obf: bootstrap._mwh
                                field_4086: LinkedList;

                                // 780 obf: bootstrap._mwl
                                method_3825: () => number;
                            };
                            var23 !== null;
                            var23 = field_6616.method_383() as {
                                // 780 obf: bootstrap._mwh
                                field_4086: LinkedList;

                                // 780 obf: bootstrap._mwl
                                method_3825: () => number;
                            }
                        ) {
                            if (var20 === --var22 && var23.method_3825() > 1) {
                                MiniMenu.method_3849(var23, var21);
                            }
                        }
                    }
                }
            }
        }
    } else {
        const var24 = (method_5110 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5110)(var1.method_3584(), var11);
        const var25 = (method_5110 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5110)(var1.method_3585(), var11);
        let var26 = (method_5110 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_5110)(var1.method_3586(), var11);
        if (var24 || var25) {
            if ((field_6590.method_2625().method_1321() && field_6606 > 2) || method_5093()) {
                var26 = true;
            }
        }
        const var27 = ComponentDrag.method_2503() !== null;
        if (var26 && field_6606 > 0) {
            if (!var27) {
                method_5089(
                    var10 as {
                        // 780 obf: bootstrap.x
                        x: number;
                        // 780 obf: bootstrap.y
                        y: number;
                    }
                );
            } else {
                field_6633 = field_6632;
            }
        } else if (var25) {
            if (field_6628 !== undefined) {
                (method_5088 as ((arg0: typeof field_6628, arg1: typeof var10) => void) & typeof method_5088)(field_6628, var10);
            }
        } else if (var24) {
            if (field_6626 != undefined) {
                if (var27) {
                    field_6633 = field_6631;
                    field_6634 = field_6626;
                } else {
                    (method_5088 as ((arg0: typeof field_6626, arg1: typeof var10) => void) & typeof method_5088)(field_6626, var10);
                }
            } else if (field_6590.field_3094.method_2695()) {
                field_6590.field_3094.method_2767();
            }
        }

        if (!var27) {
            field_6633 = field_6630;
            field_6634 = undefined;
        }
    }
    field_6608 = 0;
    field_6607 = var6;
};

// 780 obf: bootstrap.gb._cev
MiniMenu.method_2776 = (arg0: {
    // 780 obf: bootstrap.x
    x: number;
    // 780 obf: bootstrap.y
    y: number;
}): void => {
    if (field_6633 === field_6631) {
        (method_5088 as ((arg0_2: typeof field_6634, arg1: typeof arg0) => void) & typeof method_5088)(field_6634, arg0);
    } else if (field_6633 === field_6632) {
        method_5089(arg0);
    }

    field_6633 = field_6630;
    field_6634 = undefined;
};
// 780 obf: bootstrap.gb.T
const method_5112 = MiniMenu.method_2776;

// 780 obf: bootstrap.gb.ar
method_5088 = (
    arg0:
        | {
              // 780 obf: bootstrap._plr
              method_3591: () => { execute: (arg0: unknown) => void; type: number };

              // 780 obf: bootstrap._plu
              method_2799: () => number;
          }
        | undefined,
    arg1
) => {
    if (field_6590.getMainState === ClientState.field_696) {
        return;
    }
    const var1 = arg0!.method_3591();
    if (var1.execute !== undefined) {
        var1.execute(arg0);
        if (((var1 as typeof var1 | typeof MiniMenuAction.field_1504) === MiniMenuAction.field_1504 && arg0!.method_2799() !== MiniMenuActionType.field_2208) || (var1 as typeof var1 | typeof MiniMenuAction.field_1794) === MiniMenuAction.field_1794 || (var1 as typeof var1 | typeof MiniMenuAction.field_2247) === MiniMenuAction.field_2247) {
            field_6635.method_3582(arg1.x, arg1.y, CrossType.field_3839);
        } else if ((var1 as typeof var1 | typeof MiniMenuAction.field_2252) !== MiniMenuAction.field_2252 && var1.type !== MiniMenuActionType.field_2208 && var1.type !== MiniMenuActionType.field_2214 && arg0!.method_2799() !== MiniMenuActionType.field_2208) {
            field_6635.method_3582(arg1.x, arg1.y, CrossType.field_3840);
        }
    }
    if ((var1 as typeof var1 | typeof MiniMenuAction.field_2234) === MiniMenuAction.field_2234) {
        return;
    }
    if (field_6590.field_3094.method_2695()) {
        field_6590.field_3094.method_2767();
    }
};

// 780 obf: bootstrap.gb.E
method_5089 = (arg0) => {
    if (!field_6590.field_1459.getGraphicsDefaults().method_3815()) {
        if (field_6606 === 1) {
            return;
        }
    }
    const var1 = field_6638!.method_765();
    if (var1 === null) {
        return;
    }
    let var2 = (
        FontRenderer.method_246 as ((
            arg0: typeof field_6593,
            arg1: { method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_246
    )(
        field_6593,
        var1 as { method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown } }
    );
    let var3: number;
    if (!field_6603) {
        for (let var4 = 0; var4 < field_6606; var4++) {
            const var5 = (
                method_5092 as ((
                    arg0: {
                        method_2699: () => number;
                        method_3591: () => number;
                        method_3598: (arg0: string) => void;
                        method_1099: () => unknown;
                        method_2798: () => number;
                        method_2803: () => unknown;
                    },
                    arg1: typeof var1
                ) => number) &
                    typeof method_5092
            )(field_6607[var4], var1);
            if (var5 > var2) {
                var2 = var5;
            }
        }
        var2 += 8;
        var3 = field_6638!.method_3831() * field_6606 + 21;
        field_6621 = field_6638!.method_3831() * field_6606 + field_6638!.method_3838();
    } else {
        for (let var6 = field_6616.method_382(); var6 !== null; var6 = field_6616.method_383()) {
            const var7 = (var6 as typeof var6 & { field_4086: { method_382: () => unknown } }).field_4086.method_382();
            let var8 = (var7 as { method_3142: () => string }).method_3142();
            if (var8 === '') {
                var8 += (var6 as typeof var6 & { field_4086: { method_382: () => { method_773: () => string } } }).field_4086
                    .method_382()
                    .method_773();
            } else {
                var8 += '  >';
            }
            const var9 = (
                FontRenderer.method_246 as ((
                    arg0: unknown,
                    arg1: {
                        method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    typeof FontRenderer.method_246
            )(
                var8,
                var1 as {
                    method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown };
                }
            );
            if (var9 > var2) {
                var2 = var9;
            }
        }
        var2 += 8;
        var3 = field_6638!.method_3831() * field_6614 + 21;
        field_6621 = field_6638!.method_3831() * field_6614 + field_6638!.method_3838();
    }
    var2 += 10;
    let var10 = Math.floor(arg0.x - var2 / 2);
    if (var10 + var2 > field_6590.field_266.getCanvasWidth()) {
        var10 = field_6590.field_266.getCanvasWidth() - var2;
    }
    if (var10 < 0) {
        var10 = 0;
    }
    let var11 = arg0.y;
    if (var11 + var3 > field_6590.field_266.getCanvasHeight()) {
        var11 = field_6590.field_266.getCanvasHeight() - var3;
    }
    if (var11 < 0) {
        var11 = 0;
    }
    field_6618 = var10;
    field_6619 = var11;
    field_6620 = var2;
    field_6602 = true;
};

// 780 obf: bootstrap.gb._cew
Object.defineProperty(MiniMenu, 'method_3849', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 780 obf: bootstrap._mwh
            field_4086: LinkedList;

            // 780 obf: bootstrap._mwl
            method_3825: () => number;
        },
        arg1: number
    ) => {
        if (!field_6602) {
            return;
        }
        const var1 = field_6638!.method_765();
        if (var1 === null) {
            return;
        }
        let var2 = (
            FontRenderer.method_246 as ((
                arg0: typeof field_6593,
                arg1: {
                    method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown };
                }
            ) => number) &
                typeof FontRenderer.method_246
        )(
            field_6593,
            var1 as { method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown } }
        );
        for (let var3 = arg0.field_4086.method_382(); var3 !== null; var3 = arg0.field_4086.method_383()) {
            const var4 = method_5092(
                var3 as {
                    // 780 obf: bootstrap._pmi
                    method_3600: () => unknown[];

                    // 780 obf: bootstrap._pma
                    method_3594: () => unknown;

                    // 780 obf: bootstrap._plp
                    method_3590: () => string;

                    // 780 obf: bootstrap._pln
                    method_3142: () => unknown;

                    // 780 obf: bootstrap._pmf
                    method_3597: () => unknown;
                },
                var1
            );
            if (var4 > var2) {
                var2 = var4;
            }
        }
        var2 += 8;
        const var5 = field_6638!.method_3831() * arg0.method_3825() + 21;
        field_6625 = field_6638!.method_3831() * arg0.method_3825() + field_6638!.method_3838();
        let var6 = field_6618 + field_6620;
        if (var6 + var2 > field_6590.field_266.getCanvasWidth()) {
            var6 = field_6618 - var2;
        }
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg1 - field_6638!.method_3838();
        if (var7 + var5 > field_6590.field_266.getCanvasHeight()) {
            var7 = field_6590.field_266.getCanvasHeight() - var5;
        }
        if (var7 < 0) {
            var7 = 0;
        }
        field_6622 = var6;
        field_6623 = var7;
        field_6624 = var2;
        field_6604 = arg0;
    }
});

// 780 obf: bootstrap.gb._cey
MiniMenu.method_3080 = (): void => {
    method_5091();
    field_6602 = false;
    field_6626 = undefined;
    field_6628 = undefined;
};
// 780 obf: bootstrap.gb.Q
method_5090 = MiniMenu.method_3080;

// 780 obf: bootstrap.gb.V
method_5091 = () => {
    if (field_6604 === undefined) {
        return;
    }
    field_6604 = undefined;
};

// 780 obf: bootstrap.gb._cfa
MiniMenu.method_3829 = (arg0): string => {
    let var1 = arg0.method_3590();
    if (arg0.method_3142() !== null && (arg0.method_3142() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_6595 as string, arg0.method_3142());
    }
    if (arg0.method_3597() !== null && (arg0.method_3597() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_6595 as string, arg0.method_3597());
    }
    return var1;
};
// 780 obf: bootstrap.gb.O
const method_5113 = MiniMenu.method_3829;
// 780 obf: bootstrap.gb.al
field_6588 = new LRUCache<{
    // 780 obf: bootstrap._cfc
    field_465: class_5 | undefined;
}>({
    // 780 obf: bootstrap.gb._qb
    cacheSize: 10,

    // 780 obf: bootstrap.gb._qd
    method_527(arg0: { field_465: class_5 | undefined }): void {},

    // 780 obf: bootstrap.gb._qe
    method_526(arg0: { field_465: class_5 | undefined }): void {
        arg0.field_465!.method_607();
        arg0.field_465 = undefined;
    }
});

// 780 obf: bootstrap.gb._cfd
MiniMenu.method_3830 = (arg0: unknown) => {
    let var1 = field_6588.find(arg0 as number);
    if (var1 === null) {
        const var2 = field_6590.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.field_574, Priority.HIGH);
        if (var2 === null || var2 === undefined) {
            return null;
        }
        const var3 = RAWDecoder.loadSprite(var2 as Packet);
        const var4 = RGBAImage.method_925(var3.getRGBA() as ArrayBuffer, var3.getWidth(), var3.getHeight(), 0);
        var1 = {
            field_4091: true,
            field_465: var4,
            width: var3.getWidth(),
            height: var3.getHeight(),
            field_1053: var3.method_583()
        };
        (field_6588.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_6588.put)(var1, 1, arg0);
    }
    return var1;
};
// 780 obf: bootstrap.gb.M
const method_5114 = MiniMenu.method_3830;

// 780 obf: bootstrap.gb.W
method_5092 = (arg0, arg1: unknown): number => {
    const var1 = method_5113(arg0);
    let var2 = (
        FontRenderer.method_246 as ((
            arg0: string,
            arg1: { method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_246
    )(
        var1,
        arg1 as { method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown } }
    );
    const var3 = arg0.method_3600();
    if (var3 !== null) {
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = method_5114(var3[var4]) as {
                // 780 obf: bootstrap._bse
                field_1053: { left: number; field_830: number };
                // 780 obf: bootstrap.width
                width: number;
            } | null;
            if (var5 !== null) {
                var2 += var5.field_1053.left + var5.width + var5.field_1053.field_830;
            }
        }
    }
    if (arg0.method_3594()) {
        const var6 = HardCodedSprites.method_2586(
            HardCodedSprites.field_3032.otherLevel as {
                field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                field_327: unknown;
            }
        );
        if (var6 !== null && var6[0] !== undefined && var6[0] !== null) {
            var2 += (var6[0].width as number) + 4;
        }
    }
    return var2;
};

// 780 obf: bootstrap.gb._cfg
MiniMenu.method_3850 = (): boolean => {
    if (field_6627 === undefined) {
        return false;
    }
    if ((field_6627.method_3591() as number | typeof MiniMenuAction.field_2253) === MiniMenuAction.field_2253) {
        return true;
    }
    return false;
};
// 780 obf: bootstrap.gb.J
method_5093 = MiniMenu.method_3850;

// 780 obf: bootstrap.gb._cfi
MiniMenu.method_2588 = (): string => {
    let var1 = '';
    let var2 = 0;
    if (HardCodedSprites.method_2586(HardCodedSprites.field_3032.field_3039 as { field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null; field_327: unknown; }) !== null) {
        var2 = HardCodedSprites.method_2586(
            HardCodedSprites.field_3032.field_3039 as {
                field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                field_327: unknown;
            }
        )!.length;
    }
    if (field_6590.field_3094.method_2695() && field_6606 < 2) {
        var1 =
            (field_6590.field_3094.method_2718() as number) +
            (field_6595 as number) +
            (field_6590.field_3094.method_2720() as number) +
            ' -> ';
    } else if (field_6626 !== undefined) {
        var1 = field_6626.method_773();
        const var3 = field_6626.method_3600();
        if (var3 !== null) {
            for (let var4 = 0; var4 < (var3 as typeof var3 & { length: number }).length; var4++) {
                var1 = (var1.concat as ((arg0: string, arg1: string, arg2: number, arg3: string) => string) & typeof var1.concat)(
                    field_6595 as string,
                    '<img=',
                    var2 + var4,
                    '>'
                );
            }
        }
    }

    if (field_6606 > 2) {
        var1 = var1 + '<col=ffffff> / ' + (field_6606 - 2) + field_6596;
    }
    return var1;
};
// 780 obf: bootstrap.gb.I
const method_5115 = MiniMenu.method_2588;

// 780 obf: bootstrap.gb.aq
method_5094 = (): void => {
    field_6629.length = 0;
    if (field_6626 !== undefined && field_6626.method_3600() !== null) {
        const var1 = HardCodedSprites.method_2586(
            HardCodedSprites.field_3032.field_3039 as {
                field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                field_327: unknown;
            }
        );
        if (var1 !== null) {
            field_6629 = (field_6629.concat as ((arg0: typeof var1) => null[]) & typeof field_6629.concat)(var1);
        }
        const var2 = field_6626.method_3600();
        let var3: {} | null;
        for (let var4 = 0; var4 < (var2 as { length: number }).length; var4++) {
            var3 = method_5114((var2 as unknown[])[var4]);
            if (var3 !== null) {
                (field_6629.push as ((arg0: typeof var3) => number) & typeof field_6629.push)(var3);
            }
        }
    }
};

// 780 obf: bootstrap.gb._cfk
MiniMenu.method_2699 = () => {
    if (ComponentDrag.method_2503() !== null) {
        return -1;
    }
    if (!field_6602) {
        if (field_6626 === undefined) {
            return -1;
        } else {
            return field_6626.method_2699();
        }
    } else {
        const var1 = Mouse.method_399();
        if (!field_6603) {
            const var2 = method_5111(var1, field_6606, field_6619);
            if (var2 !== -1) {
                return field_6607[var2].method_2699();
            }
        } else if (field_6604 !== undefined && method_5109(var1, field_6622, field_6623, field_6624, field_6625)) {
            const var3 = method_5111(var1, field_6604.method_3825(), field_6623);
            if (var3 !== -1) {
                let var4 = field_6604.method_3825();
                for (let var5 = field_6604.field_4086.method_382(); var5 !== null; var5 = field_6604.field_4086.method_383()) {
                    if (var3 === --var4) {
                        return (var5 as typeof var5 & { method_2699: () => number }).method_2699();
                    }
                }
            }
        } else {
            const var6 = method_5111(var1, field_6614, field_6619);
            if (var6 !== -1 && method_5109(var1, field_6618, field_6619, field_6620, field_6621)) {
                let var7 = field_6616.method_515();
                for (let var8 = field_6616.method_382(); var8 !== null; var8 = field_6616.method_383()) {
                    if (var6 === --var7) {
                        return (var8 as typeof var8 & { field_4086: { method_382: () => { method_2699: () => number } } }).field_4086
                            .method_382()
                            .method_2699();
                    }
                }
            }
        }

        return -1;
    }
};

// 780 obf: bootstrap.gb._bkr
MiniMenu.method_179 = (): void => {
    field_6602 = false;
    field_6615 = {};
    field_6616.method_179();
    field_6614 = 0;
    field_6606 = 0;
    (field_6605 as typeof field_6605 & { field_734: unknown }).field_734 = undefined;
    (field_6605 as typeof field_6605 & { next: unknown }).next = undefined;
    (method_5105 as ((arg0: typeof field_6605) => void) & typeof method_5105)(field_6605);
    for (let var1 = 0; var1 < field_6651.length; var1++) {
        field_6651[var1] = undefined;
    }
};
// 780 obf: bootstrap.gb.ab
method_5095 = MiniMenu.method_179;

// 780 obf: bootstrap.gb.a2
const method_5116 = (arg0: {
    // 780 obf: bootstrap._kpu
    method_1927: () => unknown[];
}) => {
    let var1: unknown[] | null = null;
    const var2 = arg0.method_1927();
    if (var2 !== null && var2.length > 0) {
        var1 = new Array<unknown>(0);

        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = field_6590.field_1427.method_1446(Js5ConfigGroup_.field_352.field_327, var2[var3]) as {
                // 780 obf: bootstrap._bhb
                method_2125: () => unknown;
            };
            if (var4 === null) {
                continue;
            }
            var1.push(var4.method_2125());
        }
    }
    return var1;
};

// 780 obf: bootstrap.gb._cfo
MiniMenu.method_2700 = (arg0): void => {
    let var1: unknown[] | null = null;
    if ((arg0.method_1757() as number) > 0) {
        const var2 = field_6590.field_1427.method_1446(Js5ConfigGroup_.field_337.field_327, arg0.method_1757());
        if (var2 !== null) {
            var1 = method_5116(
                var2 as {
                    // 780 obf: bootstrap._kpu
                    method_1927: () => unknown[];
                }
            );
        }
    }
    if (field_6590.field_3094.method_2695()) {
        const var3 = field_6590.field_3094.method_2717();
        const var4 = var3 !== -1 ? field_6590.field_1427.method_1446(Js5ConfigGroup_.field_338.field_327, var3) : null;
        if ((field_6590.field_3094.method_1720(arg0) as ({ method_1681: () => boolean } | { method_1675: () => unknown } | { method_1676: (arg0: number) => unknown }) & { method_1681: () => unknown }).method_1681() && (field_6590.field_3094.method_2696() & TargetMask_.field_2546) !== 0 && (var4 === null || arg0.getParam(var3, (var4 as typeof var4 & { method_1986: () => unknown }).method_1986()) !== (var4 as typeof var4 & { method_1986: () => unknown }).method_1986())) {
            (
                method_5104 as ((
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
                    typeof method_5104
            )(
                field_6590.field_3094.method_2718() as string | null,
                field_6590.field_3094.method_2720() + ' -> ' + arg0.method_1723(),
                field_6590.field_3094.method_2722(),
                MiniMenuAction.field_1743,
                arg0.method_1757(),
                0,
                arg0.getStaticID(),
                arg0.method_1687(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_1687() as number),
                false,
                var1
            );
        }
    }
    for (let var5 = 9; var5 >= 5; var5--) {
        const var6: string | null = method_5096(arg0, var5);
        if (var6 !== null) {
            (
                method_5104 as ((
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
                    typeof method_5104
            )(
                var6,
                arg0.method_1723() as string,
                field_6590.field_3094.method_2761(arg0, var5),
                MiniMenuAction.field_2253,
                arg0.method_1757(),
                var5 + 1,
                arg0.getStaticID(),
                arg0.method_1687(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_1687() as number),
                false,
                var1
            );
        }
    }
    const var7 = field_6590.field_3094.method_2762(arg0);
    if (var7 !== null) {
        (
            method_5104 as ((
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
                typeof method_5104
        )(
            var7,
            arg0.method_1723() as string,
            arg0.method_1732(),
            MiniMenuAction.field_2234,
            arg0.method_1757(),
            0,
            arg0.getStaticID(),
            arg0.method_1687(),
            true,
            false,
            arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_1687() as number),
            false,
            var1
        );
    }
    for (let var8 = 4; var8 >= 0; var8--) {
        const var9: string | null = method_5096(arg0, var8);
        if (var9 !== null) {
            (
                method_5104 as ((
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
                    typeof method_5104
            )(
                var9,
                arg0.method_1723() as string,
                field_6590.field_3094.method_2761(arg0, var8),
                MiniMenuAction.field_2246,
                arg0.method_1757(),
                var8 + 1,
                arg0.getStaticID(),
                arg0.method_1687(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_1687() as number),
                false,
                var1
            );
        }
    }
    if ((field_6590.field_3094.method_1720(arg0) as ({ method_1681: () => boolean } | { method_1675: () => unknown } | { method_1676: (arg0: number) => unknown }) & { method_1675: () => unknown }).method_1675()) {
        if (arg0.method_1728() !== null) {
            (
                method_5104 as ((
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
                    typeof method_5104
            )(
                arg0.method_1728() as string | null,
                '',
                -1,
                MiniMenuAction.field_2235,
                arg0.method_1757(),
                0,
                arg0.getStaticID(),
                arg0.method_1687(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_1687() as number),
                false,
                var1
            );
        } else {
            (
                method_5104 as ((
                    arg0: typeof field_6597,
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
                    typeof method_5104
            )(
                field_6597,
                '',
                -1,
                MiniMenuAction.field_2235,
                arg0.method_1757(),
                0,
                arg0.getStaticID(),
                arg0.method_1687(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + (arg0.method_1687() as number),
                false,
                var1
            );
        }
    }
};
// 780 obf: bootstrap.gb.B
const method_5117 = MiniMenu.method_2700;

// 780 obf: bootstrap.gb.j
method_5096 = (arg0, arg1: number) => {
    const var1 = arg0.method_1745();
    if (!(field_6590.field_3094.method_1720(arg0) as ({ method_1681: () => boolean } | { method_1675: () => unknown } | { method_1676: (arg0: number) => unknown }) & { method_1676: (arg0: number) => unknown }).method_1676(arg1) && var1 !== undefined && var1.method_1615() === null) {
        return null;
    } else {
        return arg0.method_1725(arg1);
    }
};

// 780 obf: bootstrap.gb._cfq
MiniMenu.method_3803 = (arg0): void => {
    const var1 = (
        (
            field_6590.method_1523() as (
                | { method_1481: () => { method_1394: () => unknown } }
                | { method_1481: () => { method_2179: () => unknown } }
                | { method_1481: () => { method_3214: () => unknown; method_3216: () => unknown; method_2009: () => unknown } }
                | { method_3306: () => boolean }
                | { method_1481: () => { method_3214: () => unknown } }
            ) & { method_1481: () => { method_1394: () => unknown } }
        ).method_1481() as ({ method_1394: () => unknown } | { method_2179: () => unknown } | { method_3214: () => unknown }) & {
            method_1394: () => unknown;
        }
    ).method_1394();
    const var2 = arg0.method_1394();
    method_5101(arg0, var2, var1, true);
};
// 780 obf: bootstrap.gb.A
const method_5118 = MiniMenu.method_3803;

// 780 obf: bootstrap.gb._cfr
MiniMenu.method_3851 = (
    arg0: { method_2161: () => string[]; method_181: () => number; method_2162: () => string; method_2015: () => number } | undefined
): void => {
    const var1 = arg0!.method_2161();
    const var2 = arg0!.method_181();
    if (var1 !== undefined) {
        if (var1[4] !== undefined) {
            (
                method_5104 as ((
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
                    typeof method_5104
            )(
                var1[4],
                arg0!.method_2162(),
                -1,
                MiniMenuAction.field_2258,
                -1,
                var2,
                arg0!.method_2015(),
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
                method_5104 as ((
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
                    typeof method_5104
            )(
                var1[3],
                arg0!.method_2162(),
                -1,
                MiniMenuAction.field_2257,
                -1,
                var2,
                arg0!.method_2015(),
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
                method_5104 as ((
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
                    typeof method_5104
            )(
                var1[2],
                arg0!.method_2162(),
                -1,
                MiniMenuAction.field_2256,
                -1,
                var2,
                arg0!.method_2015(),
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
                method_5104 as ((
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
                    typeof method_5104
            )(
                var1[1],
                arg0!.method_2162(),
                -1,
                MiniMenuAction.field_2255,
                -1,
                var2,
                arg0!.method_2015(),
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
                method_5104 as ((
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
                    typeof method_5104
            )(
                var1[0],
                arg0!.method_2162(),
                -1,
                MiniMenuAction.field_2254,
                -1,
                var2,
                arg0!.method_2015(),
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
// 780 obf: bootstrap.gb.z
const method_5119 = MiniMenu.method_3851;

// 780 obf: bootstrap.gb._cft
MiniMenu.method_2678 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
    const var1 = field_6590.sceneManager.method_1518();
    if (var1 === null) {
        return;
    }
    if (var1.method_2677()) {
        field_6651.length = 0;
        if (field_6590.field_3121.method_2871(arg0, arg1, field_6651)) {
            for (let var2 = 0; var2 < field_6651.length; var2++) {
                method_5119(
                    field_6651[var2] as
                        | { method_2161: () => string[]; method_181: () => number; method_2162: () => string; method_2015: () => number }
                        | undefined
                );
            }
        }
        return;
    }
    mat4.set(var1.method_2846() as number[] | Float32Array<ArrayBufferLike>, field_6647);
    mat4.method_24(var1.method_3731() as number[] | Float32Array<ArrayBufferLike>, field_6647, field_6647);
    const var3 = mat4.inverse(field_6647);
    if (var3 !== null) {
        field_6648[0] = (2 * arg0) / arg2 - 1;
        field_6648[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_6648[2] = -1;
        field_6648[3] = 1;
        mat4.method_35(field_6647, field_6648);
        field_6648[0] /= field_6648[3];
        field_6648[1] /= field_6648[3];
        field_6648[2] /= field_6648[3];
        field_6649[0] = (2 * arg0) / arg2 - 1;
        field_6649[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_6649[2] = 1;
        field_6649[3] = 1;
        mat4.method_35(field_6647, field_6649);
        field_6649[0] /= field_6649[3];
        field_6649[1] /= field_6649[3];
        field_6649[2] /= field_6649[3];
    } else {
        return;
    }
    if (!field_6590.field_3094.method_2695() || (field_6590.field_3094.method_2696() & TargetMask_.field_3061) !== 0) {
        const var4 = (
            method_5099 as ((arg0: typeof var1, arg1: typeof field_6648, arg2: typeof field_6649, arg3: number) => number) &
                typeof method_5099
        )(var1, field_6648, field_6649, 4);
        let var5 = -1;
        let var6 = -1;
        if (var4 > 0) {
            const var7 = field_6648[0] + (field_6649[0] - field_6648[0]) * var4;
            const var8 = field_6648[2] + (field_6649[2] - field_6648[2]) * var4;
            const var9 = (
                field_6590.method_1523() as (
                    | { method_1481: () => { method_1394: () => unknown } }
                    | { method_1481: () => { method_2179: () => unknown } }
                    | { method_1481: () => { method_3214: () => unknown; method_3216: () => unknown; method_2009: () => unknown } }
                    | { method_3306: () => boolean }
                    | { method_1481: () => { method_3214: () => unknown } }
                ) & { method_1481: () => unknown }
            ).method_1481();
            var5 = Math.floor(
                (var7 + (((var9 as { method_2179: () => number }).method_2179() - 1) * MapConstants.field_937) / 2) / MapConstants.field_937
            );
            var6 = Math.floor(
                (var8 + (((var9 as { method_2179: () => number }).method_2179() - 1) * MapConstants.field_937) / 2) / MapConstants.field_937
            );
        }
        if (var5 !== -1 && var6 !== -1) {
            if (field_6590.field_3094.method_2695() && (field_6590.field_3094.method_2696() & TargetMask_.field_3061) !== 0) {
                const var10 = field_6590.field_3094;
                const var11 = var10.method_2701().method_2503(var10.method_2723(), var10.method_2724() as number);
                if (var11 === null) {
                    var10.method_2767();
                } else {
                    (
                        method_5104 as ((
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
                            typeof method_5104
                    )(
                        var10.method_2718() as string | null,
                        ' -> ',
                        var10.method_2722(),
                        MiniMenuAction.field_2247,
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
                method_5098(var5, var6, MiniMenuActionType.field_543);
            }
        }
    }
    field_6651.length = 0;
    var1.method_3746(arg0, arg3 - arg1, field_6651);
    if (field_6651.length > 0) {
        (field_6651.sort as ((arg0: typeof method_5097) => unknown[]) & typeof field_6651.sort)(method_5097);
    }
    const var12 = (
        (
            field_6590.method_1523() as (
                | { method_1481: () => { method_1394: () => unknown } }
                | { method_1481: () => { method_2179: () => unknown } }
                | { method_1481: () => { method_3214: () => unknown; method_3216: () => unknown; method_2009: () => unknown } }
                | { method_3306: () => boolean }
                | { method_1481: () => { method_3214: () => unknown } }
            ) & { method_1481: () => { method_1394: () => unknown } }
        ).method_1481() as ({ method_1394: () => unknown } | { method_2179: () => unknown } | { method_3214: () => unknown }) & {
            method_1394: () => unknown;
        }
    ).method_1394();
    for (let var13 = 0; var13 < field_6651.length; var13++) {
        const var14 = field_6651[var13];
        const var15 = (var14 as { method_604: () => number }).method_604();
        const var16 = (var14 as { method_1394: () => unknown }).method_1394();
        if (var15 === EntityType.field_1439) {
            method_5101(
                var14 as
                    | {
                          // 780 obf: bootstrap._nnl
                          method_3062: () =>
                              | { method_1936: () => unknown; method_1924: () => string[]; method_1926: (arg0: number) => number }
                              | { method_2171: () => number };

                          // 780 obf: bootstrap._ift
                          getDisplayName: () => string;

                          // 780 obf: bootstrap._nnr
                          method_2172: () => unknown;

                          // 780 obf: bootstrap._fqg
                          method_1100: () => { method_1535: () => { method_1030: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 780 obf: bootstrap._iff
                          method_1524: () => unknown;
                      }
                    | undefined,
                var16,
                var12,
                false
            );
        } else if (var15 === EntityType.field_1440) {
            method_5100(
                var14 as
                    | {
                          // 780 obf: bootstrap._fqg
                          method_1100: () => { method_1535: () => { method_1030: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 780 obf: bootstrap._uwk
                          method_2995: (arg0: boolean) => string;

                          // 780 obf: bootstrap._tyy
                          method_3214: () => number;

                          // 780 obf: bootstrap._tyz
                          method_3215: () => number;

                          // 780 obf: bootstrap._iff
                          method_1524: () => number | boolean;

                          // 780 obf: bootstrap._tzc
                          method_3217: () => unknown;

                          // 780 obf: bootstrap._tza
                          method_3216: () => number;

                          // 780 obf: bootstrap._kqb
                          method_2009: () => number;

                          // 780 obf: bootstrap._tyv
                          method_3000: () => unknown;
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_1441) {
            method_5103(
                var14 as
                    | {
                          // 780 obf: bootstrap._fqg
                          method_1100: () => { method_1535: () => { method_1030: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 780 obf: bootstrap._blj
                          method_515: () => number;

                          // 780 obf: bootstrap._hqs
                          method_2073: (arg0: number) => { field_3741: number };

                          // 780 obf: bootstrap._hqr
                          method_3396: () => { field_953: number[] };
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_1438 || var15 === EntityType.field_1448) {
            method_5102(
                var14 as
                    | {
                          // 780 obf: bootstrap._duc
                          method_3093: () => { getName: () => string; method_1924: () => string[]; method_1926: (arg0: number) => number };

                          // 780 obf: bootstrap._dud
                          method_3094: () => { method_181: () => number };

                          // 780 obf: bootstrap._fqg
                          method_1100: () => { method_1535: () => { method_1030: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 780 obf: bootstrap._duf
                          method_3095: () => { x: number; field_954: number };
                      }
                    | undefined,
                var16,
                var12
            );
        }
    }
};
// 780 obf: bootstrap.gb.x
const method_5120 = MiniMenu.method_2678;

// 780 obf: bootstrap.gb.o
method_5097 = (arg0, arg1): number => {
    return arg0.method_1100().method_1539() - arg1.method_1100().method_1539();
};

// 780 obf: bootstrap.gb._cfv
MiniMenu.method_2693 = (arg0: number, arg1: number, arg2: number): void => {
    (
        method_5104 as ((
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
            typeof method_5104
    )(field_6645, '', field_6646, MiniMenuAction.field_1504, -1, arg2, arg0, arg1, true, false, (arg0 << 16) | arg1, false, null);
};
// 780 obf: bootstrap.gb.v
method_5098 = MiniMenu.method_2693;
// 780 obf: bootstrap.gb.aG
const field_6652 = 0.001;
// 780 obf: bootstrap.gb.an
const field_6653 = new Float32Array(3);
const field_6654 = new Float32Array(3);

// 780 obf: bootstrap.gb.ak
method_5099 = (arg0, arg1: Float32Array, arg2: Float32Array, arg3: number): number => {
    const var1 = (
        vec3.method_23 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof field_6650) => number[]) & typeof vec3.method_23
    )(arg2, arg1, field_6650);
    const var2 = (
        (
            field_6590.method_1523() as (
                | { method_1481: () => { method_1394: () => unknown } }
                | { method_1481: () => { method_2179: () => unknown } }
                | { method_1481: () => { method_3214: () => unknown; method_3216: () => unknown; method_2009: () => unknown } }
                | { method_3306: () => boolean }
                | { method_1481: () => { method_3214: () => unknown } }
            ) & { method_1481: () => { method_1394: () => unknown } }
        ).method_1481() as ({ method_1394: () => unknown } | { method_2179: () => unknown } | { method_3214: () => unknown }) & {
            method_1394: () => number;
        }
    ).method_1394();
    const var3 = arg0.method_1436();
    const var4 = arg0.method_1438();
    for (let var5 = 0; var5 < 1 + field_6652 * arg3; var5 += field_6652 * arg3) {
        (vec3.scale as ((arg0: typeof var1, arg1: number, arg2: typeof field_6653) => number[]) & typeof vec3.scale)(
            var1,
            var5,
            field_6653
        );
        (vec3.add as ((arg0: typeof field_6653, arg1_2: typeof arg1, arg2: typeof field_6653) => unknown[]) & typeof vec3.add)(
            field_6653,
            arg1,
            field_6653
        );
        let var6 = var2;
        if ((var6 as number) < 3) {
            if (var3.method_1437(Math.floor(field_6653[0] / MapConstants.field_937), Math.floor(field_6653[2] / MapConstants.field_937))) {
                (var6 as number)++;
            }
        }
        const var7 = (
            var4.method_1439 as ((arg0: typeof var6, arg1: number, arg2: number, arg3: boolean) => number) & typeof var4.method_1439
        )(var6, field_6653[0], field_6653[2], true);
        if (var7 > field_6653[1]) {
            if (arg3 === 1) {
                return var5;
            } else {
                if (var5 > 0) {
                    var5 -= field_6652 * arg3;
                }
                return var5 + method_5099(arg0, field_6654, field_6653, arg3 - 1) * field_6652 * arg3;
            }
        }
        vec3.set(field_6653, field_6654);
    }
    return -1;
};

// 780 obf: bootstrap.gb.aH
method_5100 = (
    arg0:
        | {
              // 780 obf: bootstrap._fqg
              method_1100: () => { method_1535: () => { method_1030: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 780 obf: bootstrap._uwk
              method_2995: (arg0: boolean) => string;

              // 780 obf: bootstrap._tyy
              method_3214: () => number;

              // 780 obf: bootstrap._tyz
              method_3215: () => number;

              // 780 obf: bootstrap._iff
              method_1524: () => number | boolean;

              // 780 obf: bootstrap._tzc
              method_3217: () => unknown;

              // 780 obf: bootstrap._tza
              method_3216: () => number;

              // 780 obf: bootstrap._kqb
              method_2009: () => number;

              // 780 obf: bootstrap._tyv
              method_3000: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    if (field_6606 >= field_6592) {
        return;
    }
    const var1 = arg0!.method_1100().method_1535();
    if (var1 !== undefined && !var1.method_1030(field_6648, field_6649)) {
        return;
    }
    const var2 = (
        field_6590.method_1523() as (
            | { method_1481: () => { method_1394: () => unknown } }
            | { method_1481: () => { method_2179: () => unknown } }
            | { method_1481: () => { method_3214: () => unknown; method_3216: () => unknown; method_2009: () => unknown } }
            | { method_3306: () => boolean }
            | { method_1481: () => { method_3214: () => unknown } }
        ) & { method_1481: () => unknown }
    ).method_1481();
    const var3 = (var2 as { method_3214: () => number }).method_3214();
    let var4 = arg0!.method_2995(true);
    const var5 = arg0!.method_3214();
    const var6 = arg0!.method_3215();
    if (arg0 === var2) {
        if (field_6590.field_3094.method_2695()) {
            if ((field_6590.field_3094.method_2696() & TargetMask_.field_2213) !== 0) {
                (
                    method_5104 as ((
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
                        typeof method_5104
                )(
                    field_6590.field_3094.method_2718() as string | null,
                    field_6590.field_3094.method_2720() + ' -> <col=ffffff>' + field_6599,
                    field_6590.field_3094.method_2722(),
                    MiniMenuAction.field_2227,
                    -1,
                    0,
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_1524(),
                    false,
                    null
                );
            }
        }
        return;
    }
    if (arg0!.method_3217() === 0) {
        let var7 = true;
        if ((var2 as { method_3216: () => number }).method_3216() !== -1 && arg0!.method_3216() !== -1) {
            if (Math.abs((var2 as { method_3216: () => number }).method_3216() - arg0!.method_3216()) > Math.min((var2 as { method_3216: () => number }).method_3216(), arg0!.method_3216())) {
                var7 = false;
            }
        }
        if (var5 >= var6) {
            var4 += (var7 ? method_5121(var5, var3) : '') + ' (' + field_6598 + var5 + ')';
        } else {
            var4 += (var7 ? method_5121(var5, var3) : '') + ' (' + field_6598 + var5 + '+' + (var6 - var5) + ')';
        }
    } else if (arg0!.method_3217() !== -1) {
        var4 += ' (' + field_6601 + arg0!.method_3217() + ')';
    }

    if (arg1 !== arg2) {
        return;
    }
    if (field_6590.field_3094.method_2695()) {
        const var8 = field_6590.field_3094.method_2717();
        const var9 = var8 !== -1 ? field_6590.field_1427.method_1446(Js5ConfigGroup_.field_338.field_327, var8) : null;
        if ((field_6590.field_3094.method_2696() & TargetMask_.field_1440) !== 0 && (var9 === null || (globalThis as typeof globalThis & { field_3949: { getParam: (arg0: number, arg1: unknown) => unknown } }).field_3949.getParam(var8, (var9 as typeof var9 & { method_1986: () => unknown }).method_1986()) !== (var9 as typeof var9 & { method_1986: () => unknown }).method_1986())) {
            (
                method_5104 as ((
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
                    typeof method_5104
            )(
                field_6590.field_3094.method_2718() as string | null,
                field_6590.field_3094.method_2720() + ' -> <col=ffffff>' + var4,
                field_6590.field_3094.method_2722(),
                MiniMenuAction.field_2226,
                -1,
                arg0!.method_1524(),
                0,
                0,
                true,
                false,
                arg0!.method_1524(),
                false,
                null
            );
        }
    }
    const var10 = (
        field_6590.method_1523() as (
            | { method_1481: () => { method_1394: () => unknown } }
            | { method_1481: () => { method_2179: () => unknown } }
            | { method_1481: () => { method_3214: () => unknown; method_3216: () => unknown; method_2009: () => unknown } }
            | { method_3306: () => boolean }
            | { method_1481: () => { method_3214: () => unknown } }
        ) & { method_3306: () => unknown }
    ).method_3306();
    if (arg1 === arg2) {
        for (let var11 = field_6640 - 1; var11 >= 0; var11--) {
            if (field_6642[var11] !== undefined && field_6642[var11] !== null) {
                let var12 = 0;
                if (field_6642[var11] === field_6600) {
                    if (var10 && var5 > var3) {
                        var12 = 10;
                    }
                    if ((var2 as { method_2009: () => number }).method_2009() !== 0 && arg0!.method_2009() !== 0) {
                        if ((var2 as { method_2009: () => unknown }).method_2009() === arg0!.method_2009()) {
                            var12 = 10;
                        } else {
                            var12 = 0;
                        }
                    } else if (arg0!.method_3000()) {
                        var12 = 10;
                    }
                } else if (field_6644[var11]) {
                    var12 = 10;
                }

                (
                    method_5104 as ((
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
                        typeof method_5104
                )(
                    field_6642[var11],
                    '<col=ffffff>' + var4,
                    field_6643[var11],
                    field_6641[var11 + var12],
                    -1,
                    arg0!.method_1524(),
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_1524(),
                    false,
                    null
                );
            }
        }
    } else {
        (
            method_5104 as ((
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
                typeof method_5104
        )('<col=cccccc>' + var4, '', -2, -1, arg0!.method_1524() as number, 0, 0, true, false, arg0!.method_1524(), false, null);
    }
    if (arg1 === arg2) {
        for (let var13 = 0; var13 < field_6606; var13++) {
            if ((field_6607[var13].method_3591() as number | typeof MiniMenuAction.field_1504) === MiniMenuAction.field_1504) {
                field_6607[var13].method_3598('<col=ffffff>' + var4);
                break;
            }
        }
    }
};

// 780 obf: bootstrap.gb.H
const method_5121 = (arg0: number, arg1: number): string => {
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

// 780 obf: bootstrap.gb.q
method_5101 = (
    arg0:
        | {
              // 780 obf: bootstrap._nnl
              method_3062: () =>
                  | { method_1936: () => unknown; method_1924: () => string[]; method_1926: (arg0: number) => number }
                  | { method_2171: () => number };

              // 780 obf: bootstrap._ift
              getDisplayName: () => string;

              // 780 obf: bootstrap._nnr
              method_2172: () => unknown;

              // 780 obf: bootstrap._fqg
              method_1100: () => { method_1535: () => { method_1030: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 780 obf: bootstrap._iff
              method_1524: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => {
    let var1: typeof MiniMenuAction.field_2221 | undefined;

    if (field_6606 >= field_6592) {
        return;
    }
    const var2 = arg0!.method_3062();
    if (var2 === null || var2 === undefined) {
        return;
    }
    let var3 = arg0!.getDisplayName();
    if (!(var2 as typeof var2 & { method_1936: () => unknown }).method_1936()) {
        return;
    }
    const var4 = arg0!.method_2172();
    if (var4 !== 0) {
        const var5 = (
            (
                field_6590.method_1523() as (
                    | { method_1481: () => { method_1394: () => unknown } }
                    | { method_1481: () => { method_2179: () => unknown } }
                    | { method_1481: () => { method_3214: () => unknown; method_3216: () => unknown; method_2009: () => unknown } }
                    | { method_3306: () => boolean }
                    | { method_1481: () => { method_3214: () => unknown } }
                ) & { method_1481: () => { method_3214: () => unknown } }
            ).method_1481() as ({ method_1394: () => unknown } | { method_2179: () => unknown } | { method_3214: () => unknown }) & {
                method_3214: () => unknown;
            }
        ).method_3214();
        var3 +=
            (method_5121 as ((arg0: number, arg1: typeof var5) => string) & typeof method_5121)(var4 as number, var5) +
            ' (' +
            field_6598 +
            var4 +
            ')';
    }
    const var6 = (method_5116 as ((arg0: typeof var2) => unknown[] | null) & typeof method_5116)(var2);
    if (arg1 !== arg2) {
        return;
    }
    const var7 = arg0!.method_1100().method_1535();
    if (var7 !== undefined && !var7.method_1030(field_6648, field_6649)) {
        return;
    }
    if (field_6590.field_3094.method_2695()) {
        const var8 = field_6590.field_3094.method_2717();
        const var9 = var8 !== -1 ? field_6590.field_1427.method_1446(Js5ConfigGroup_.field_338.field_327, var8) : null;
        if ((field_6590.field_3094.method_2696() & TargetMask_.field_1439) !== 0 && (var9 === null || (globalThis as typeof globalThis & { field_3949: { getParam: (arg0: number, arg1: unknown) => unknown } }).field_3949.getParam(var8, (var9 as typeof var9 & { method_1986: () => unknown }).method_1986()) !== (var9 as typeof var9 & { method_1986: () => unknown }).method_1986())) {
            (
                method_5104 as ((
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
                    typeof method_5104
            )(
                field_6590.field_3094.method_2718() as string | null,
                field_6590.field_3094.method_2720() + ' -> <col=ffff00>' + var3,
                field_6590.field_3094.method_2722(),
                MiniMenuAction.field_2220,
                -1,
                arg0!.method_1524(),
                0,
                0,
                true,
                false,
                arg0!.method_1524(),
                false,
                var6,
                arg3
            );
        }
    } else {
        const var10 = (var2 as typeof var2 & { method_1924: () => unknown }).method_1924();
        if (var10 === null) {
            return;
        }
        for (let var11 = (var10 as typeof var10 & { length: number }).length - 1; var11 >= 0; var11--) {
            if ((var10 as typeof var10 & unknown[])[var11] === undefined || (var10 as typeof var10 & unknown[])[var11] === null) {
                continue;
            }

            if (var11 === 0) {
                var1 = MiniMenuAction.field_2221;
            } else if (var11 === 1) {
                var1 = MiniMenuAction.field_2222;
            } else if (var11 === 2) {
                var1 = MiniMenuAction.field_2223;
            } else if (var11 === 3) {
                var1 = MiniMenuAction.field_2224;
            } else if (var11 === 4) {
                var1 = MiniMenuAction.field_2225;
            } else if (var11 === 5) {
                var1 = MiniMenuAction.field_2250;
            }

            if ((arg0!.method_3062() as (| { method_1936: () => unknown; method_1924: () => string[]; method_1926: (arg0: number) => number } | { method_2171: () => number }) & { method_2171: () => number }).method_2171() === 1 && ((var10 as typeof var10 & string[])[var11] === LocalisedText.field_2486[field_6590.clientParameters.field_2010.value.id] || (var10 as typeof var10 & string[])[var11] === LocalisedText.field_2485[field_6590.clientParameters.field_2010.value.id]) && (arg0!.method_2172() as number) > (((field_6590.method_1523() as (| { method_1481: () => { method_1394: () => unknown } } | { method_1481: () => { method_2179: () => unknown } } | { method_1481: () => { method_3214: () => unknown; method_3216: () => unknown; method_2009: () => unknown; }; } | { method_3306: () => boolean } | { method_1481: () => { method_3214: () => unknown } }) & { method_1481: () => { method_3214: () => unknown } }).method_1481() as ({ method_1394: () => unknown } | { method_2179: () => unknown } | { method_3214: () => unknown }) & { method_3214: () => number }).method_3214() as number)) {
                var1 = (var1 as { id: number; type: 4 } & { field_2275: { id: number; type: 4 } }).field_2275;
            }
            let var12 = (var2 as typeof var2 & { method_1926: (arg0: number) => number }).method_1926(var11);
            if (var12 === -1) {
                var12 = field_6590.field_3094.method_2742();
            }
            (
                method_5104 as ((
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
                    typeof method_5104
            )(
                (var10 as typeof var10 & (string | null)[])[var11],
                '<col=ffff00>' + var3,
                var12,
                var1,
                -1,
                arg0!.method_1524(),
                0,
                0,
                true,
                false,
                arg0!.method_1524(),
                false,
                var6,
                arg3
            );
        }
    }
};

// 780 obf: bootstrap.gb.L
method_5102 = (
    arg0:
        | {
              // 780 obf: bootstrap._duc
              method_3093: () => { getName: () => string; method_1924: () => string[]; method_1926: (arg0: number) => number };

              // 780 obf: bootstrap._dud
              method_3094: () => { method_181: () => number };

              // 780 obf: bootstrap._fqg
              method_1100: () => { method_1535: () => { method_1030: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 780 obf: bootstrap._duf
              method_3095: () => { x: number; field_954: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: typeof MiniMenuAction.field_2216 | undefined;

    const var2 = arg0!.method_3093();
    const var3 = arg0!.method_3094();
    if (arg1 !== arg2) {
        return;
    }
    const var4 = arg0!.method_1100().method_1535();
    if (var4 !== undefined && !var4.method_1030(field_6648, field_6649)) {
        return;
    }
    const var5 = arg0!.method_3095();
    const var6 = (method_5116 as ((arg0: typeof var2) => unknown[] | null) & typeof method_5116)(var2);
    if (field_6590.field_3094.method_2695()) {
        const var7 = field_6590.field_3094.method_2717();
        const var8 = var7 !== -1 ? field_6590.field_1427.method_1446(Js5ConfigGroup_.field_338.field_327, var7) : null;
        if ((field_6590.field_3094.method_2696() & TargetMask_.field_1438) !== 0 && (var8 === null || (globalThis as typeof globalThis & { field_3949: { getParam: (arg0: number, arg1: unknown) => unknown } }).field_3949.getParam(var7, (var8 as typeof var8 & { method_1986: () => unknown }).method_1986()) !== (var8 as typeof var8 & { method_1986: () => unknown }).method_1986())) {
            (
                method_5104 as ((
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
                    typeof method_5104
            )(
                field_6590.field_3094.method_2718() as string | null,
                field_6590.field_3094.method_2720() + ' -> <col=00ffff>' + var2.getName(),
                field_6590.field_3094.method_2722(),
                MiniMenuAction.field_2215,
                -1,
                var3.method_181(),
                var5.x,
                var5.field_954,
                true,
                false,
                (var5.x << 16) | var5.field_954,
                false,
                var6
            );
        }
    } else {
        const var9 = var2.method_1924();
        if (var9 === null) {
            return;
        }
        for (let var10 = var9.length - 1; var10 >= 0; var10--) {
            if (var9[var10] === undefined || var9[var10] === null) {
                continue;
            }

            if (var10 === 0) {
                var1 = MiniMenuAction.field_2216;
            } else if (var10 === 1) {
                var1 = MiniMenuAction.field_2217;
            } else if (var10 === 2) {
                var1 = MiniMenuAction.field_2218;
            } else if (var10 === 3) {
                var1 = MiniMenuAction.field_2219;
            } else if (var10 === 4) {
                var1 = MiniMenuAction.field_2248;
            } else if (var10 === 5) {
                var1 = MiniMenuAction.field_2249;
            }

            let var11 = var2.method_1926(var10);
            if (var11 === -1) {
                var11 = field_6590.field_3094.method_2742();
            }
            (
                method_5104 as ((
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
                    typeof method_5104
            )(
                var9[var10],
                '<col=00ffff>' + var2.getName(),
                var11,
                var1,
                -1,
                var3.method_181(),
                var5.x,
                var5.field_954,
                true,
                false,
                (var5.x << 16) | var5.field_954,
                false,
                var6
            );
        }
    }
};

// 780 obf: bootstrap.gb.S
method_5103 = (
    arg0:
        | {
              // 780 obf: bootstrap._fqg
              method_1100: () => { method_1535: () => { method_1030: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 780 obf: bootstrap._blj
              method_515: () => number;

              // 780 obf: bootstrap._hqs
              method_2073: (arg0: number) => { field_3741: number };

              // 780 obf: bootstrap._hqr
              method_3396: () => { field_953: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: {
        // 780 obf: bootstrap.toString
        toString: (arg0: number) => string;
    };
    let var2: typeof MiniMenuAction.field_2229 | undefined;

    if (arg1 !== arg2) {
        return;
    }
    const var3 = arg0!.method_1100().method_1535();
    if (var3 !== undefined && !var3.method_1030(field_6648, field_6649)) {
        return;
    }
    for (let var4 = arg0!.method_515() - 1; var4 >= 0; var4--) {
        const var5 = arg0!.method_2073(var4);
        const var6 = field_6590.field_1427.method_1446(Js5ConfigGroup_.field_337.field_327, var5.field_3741);
        if (var6 === null) {
            return;
        }
        const var7 = field_6590.field_1459.method_3629();

        if ((var6 as typeof var6 & { method_2013: () => unknown }).method_2013()) {
            var1 = (
                var6 as typeof var6 & {
                    method_2014: () => {
                        // 780 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_2014();
        } else if ((var6 as typeof var6 & { isMembers: () => unknown }).isMembers()) {
            var1 = var7.method_3588()!;
        } else {
            var1 = var7.method_3589()!;
        }

        const var8 = method_5116(
            var6 as {
                // 780 obf: bootstrap._kpu
                method_1927: () => unknown[];
            }
        );
        const var9 = field_6590.field_3094;
        if (arg1 == arg2) {
            const var10 = Math.floor(arg0!.method_3396().field_953[0] / MapConstants.field_937);
            const var11 = Math.floor(arg0!.method_3396().field_953[2] / MapConstants.field_937);
            if (var9.method_2695()) {
                let var12: {
                    // 780 obf: bootstrap._xv
                    method_1986: () => unknown;

                    // 780 obf: bootstrap.getDefaultInt
                    getDefaultInt: () => unknown;
                } | null = null;
                if (var9.method_2717() !== -1) {
                    var12 = field_6590.field_1427.method_1446(Js5ConfigGroup_.field_338.field_327, var9.getTargetParam()) as {
                        // 780 obf: bootstrap._xv
                        method_1986: () => unknown;

                        // 780 obf: bootstrap.getDefaultInt
                        getDefaultInt: () => unknown;
                    } | null;
                }
                if ((var9.method_2696() & TargetMask_.field_1441) !== 0 && (var12 === null || (var6 as typeof var6 & { getParam: (arg0: unknown, arg1: unknown) => unknown }).getParam(var9.getTargetParam(), var12.method_1986()) !== var12.getDefaultInt())) {
                    (
                        method_5104 as ((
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
                            typeof method_5104
                    )(
                        var9.method_2718() as string | null,
                        var9.method_2720() +
                            ' -> <col=' +
                            var1.toString(16) +
                            '> ' +
                            (var6 as typeof var6 & { getName: () => string }).getName(),
                        var9.method_2722(),
                        MiniMenuAction.field_2228,
                        -1,
                        var5.field_3741,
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
            const var13 = (var6 as typeof var6 & { method_2000: () => unknown }).method_2000();
            for (let var14 = (var13 as { length: number }).length - 1; var14 >= 0; var14--) {
                if ((var13 as unknown[])[var14] !== null) {
                    let var15 = var9.method_2742();
                    if (var14 == 0) {
                        var2 = MiniMenuAction.field_2229;
                    } else if (var14 == 1) {
                        var2 = MiniMenuAction.field_2230;
                    } else if (var14 == 2) {
                        var2 = MiniMenuAction.field_2231;
                    } else if (var14 == 3) {
                        var2 = MiniMenuAction.field_2232;
                    } else if (var14 == 4) {
                        var2 = MiniMenuAction.field_2233;
                    } else if (var14 == 5) {
                        var2 = MiniMenuAction.field_2251;
                    }

                    const var16 = (var6 as typeof var6 & { method_1926: (arg0: number) => number }).method_1926(var14);
                    if (var16 !== -1) {
                        var15 = var16;
                    }
                    (
                        method_5104 as ((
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
                            typeof method_5104
                    )(
                        (var13 as (string | null)[])[var14],
                        '<col=' + var1.toString(16) + '>' + (var6 as typeof var6 & { getName: () => string }).getName(),
                        var15,
                        var2,
                        -1,
                        var5.field_3741,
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

// 780 obf: bootstrap.gb.n
method_5104 = (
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
    if (field_6602 || field_6606 >= field_6591) {
        return;
    }
    if (arg2 === -1) {
        arg2 = field_6590.field_3094.method_2741();
    }
    if (arg12 !== null && arg12 !== undefined) {
        for (let var1 = 0; var1 < arg12.length; var1++) {
            method_5114(arg12[var1]);
        }
    }
    const var2 = (
        MiniMenuEntry as ((arg0: {
            field_3848: string | null;
            field_3847: string;
            field_3849: number;
            field_3850: number;
            field_4092: number;
            field_3851: number;
            field_3852: number;
            field_3853: number;
            field_3854: number | boolean;
            field_3855: boolean;
            otherLevel: boolean;
            field_3856: number | boolean;
            field_3857: boolean | null;
            field_3858: unknown[] | null | undefined;
        }) => MiniMenuEntry) &
            typeof MiniMenuEntry
    )({
        field_3848: arg0,
        field_3847: arg1,
        field_3849: arg3,
        field_3850: arg2,
        field_4092: arg3,
        field_3851: arg4,
        field_3852: arg5,
        field_3853: arg6,
        field_3854: arg7,
        field_3855: arg8,
        otherLevel: arg9,
        field_3856: arg10,
        field_3857: arg11,
        field_3858: arg12
    });
    (method_5105 as ((arg0: typeof var2, arg1: typeof arg13) => void) & typeof method_5105)(var2, arg13);
};

// 780 obf: bootstrap.gb.aU
method_5105 = (arg0, arg1?: boolean): void => {
    if (arg1) {
        field_6609[field_6608++] = arg0;
    } else {
        field_6607[field_6606++] = arg0;
    }
    let var1: MiniMenuGroup | undefined = undefined;
    if (!arg0.method_3596() && arg0.method_3142() !== '') {
        const var2 = arg0.method_3595();
        const var3 = field_6615[var2];
        if (var3 !== undefined) {
            var1 = var3[arg0.method_3142() as number];
            if (var1 === undefined) {
                var3[arg0.method_3142() as number] = new MiniMenuGroup(arg0.method_3142());
                var1 = field_6615[var2][arg0.method_3142() as number];
            }
        } else {
            var1 = new MiniMenuGroup(arg0.method_3142());
            (field_6615[var2] as (MiniMenuGroup | undefined)[] | Record<number, MiniMenuGroup | undefined>) = {};
            field_6615[var2][arg0.method_3142() as number] = var1;
        }
    } else {
        var1 = new MiniMenuGroup(arg0.method_3142());
    }
    if ((var1!.method_473 as ((arg0_2: typeof arg0) => boolean) & typeof MiniMenuGroup.prototype.method_473)(arg0)) {
        method_5122(var1);
    }
};

// 780 obf: bootstrap.gb.aO
const method_5122 = (arg0: MiniMenuGroup | undefined): void => {
    let var1 = false;
    if ((arg0 as typeof arg0 & { field_734: unknown }).field_734 !== undefined) {
        (field_6616.unlink as ((arg0_2: typeof arg0) => void) & typeof field_6616.unlink)(arg0);
    }
    for (let var2 = field_6616.method_382(); var2 !== null; var2 = field_6616.method_383()) {
        if (MiniMenuPriority.method_3822((arg0!.method_1142() as number & { id: number }).id, (var2 as typeof var2 & { method_1142: () => { id: number } }).method_1142().id)) {
            (field_6616.method_522 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof field_6616.method_522)(arg0, var2);
            var1 = true;
            break;
        }
    }
    if (!var1) {
        (field_6616.method_521 as ((arg0_2: typeof arg0) => void) & typeof field_6616.method_521)(arg0);
    }
    field_6614 = field_6616.method_515();
};

// 780 obf: bootstrap.gb._chf
MiniMenu.method_3079 = (arg0: number): boolean => {
    for (let var1 = 0; var1 < field_6606; var1++) {
        const var2 = field_6607[var1];
        if ((var2.method_3591() as number & { type: number }).type === MiniMenuActionType.field_1439 && var2.method_1099() === arg0) {
            return true;
        }
    }
    return false;
};

// 780 obf: bootstrap.gb._ij
Object.defineProperty(MiniMenu, 'mainDraw', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        (field_6635.mainDraw as ((arg0: unknown) => ReturnType<typeof field_6635.mainDraw>) & typeof field_6635.mainDraw)(
            field_6590.field_266.field_927
        );
        if (!field_6602) {
            return;
        }
        if (field_6608 > 0) {
            field_6638!.method_3844(field_6618, field_6619, field_6620, field_6621, field_6609, field_6608, false);
        } else {
            field_6638!.method_3844(
                field_6618,
                field_6619,
                field_6620,
                field_6621,
                field_6607,
                field_6606,
                field_6603,
                field_6622,
                field_6623,
                field_6624,
                field_6625,
                field_6604,
                field_6616,
                field_6614
            );
        }
    }
});
// 780 obf: bootstrap.gb.Y
const method_5123 = MiniMenu.mainDraw;

// 780 obf: bootstrap.gb._chh
MiniMenu.method_3846 = () => {
    if (!field_6602) {
        return;
    }
    method_5090();
    let var1 = field_6618 + field_6620 / 2;
    if (field_6618 + field_6620 > field_6590.field_266.getCanvasWidth()) {
        var1 = field_6590.field_266.getCanvasWidth() - field_6620;
    }
    if (var1 < 0) {
        var1 = 0;
    }
    method_5089({ x: var1, y: field_6619 });
};
// 780 obf: bootstrap.gb.a1
const method_5124 = MiniMenu.method_3846;

// 780 obf: bootstrap.gb._chi
MiniMenu.method_3751 = (arg0: unknown, arg1: number): boolean => {
    const var1 = field_6590.field_3094.method_2701();
    if (!field_6602 || var1 === undefined) {
        return false;
    }
    const var2 = var1.method_2503(arg0, arg1);
    if (var2 === null) {
        return false;
    }
    if (arg1 !== -1 || (var2.method_1099 as () => number)() !== ComponentType.field_2121) {
        for (let var3 = 0; var3 < field_6606; var3++) {
            const var4:
                | {
                      // 780 obf: bootstrap._plw
                      method_2798: () => number;

                      // 780 obf: bootstrap._ply
                      method_2803: () => unknown;

                      // 780 obf: bootstrap._plr
                      method_3591: () => { type: number };
                  }
                | {
                      method_2699: () => number;
                      method_3591: () => number;
                      method_3598: (arg0: string) => void;
                      method_1099: () => unknown;
                      method_2798: () => number;
                      method_2803: () => unknown;
                  } = field_6607[var3];
            if (var4.method_2798() === arg1 && var4.method_2803() === (var2.getParentLayerID as () => unknown)() && (var4.method_3591() as number & { type: number }).type === MiniMenuActionType.field_2208) {
                return true;
            }
        }
    } else {
        for (let var5 = 0; var5 < field_6606; var5++) {
            const var6:
                | {
                      // 780 obf: bootstrap._plw
                      method_2798: () => number;

                      // 780 obf: bootstrap._ply
                      method_2803: () => unknown;

                      // 780 obf: bootstrap._plr
                      method_3591: () => { type: number };
                  }
                | {
                      method_2699: () => number;
                      method_3591: () => number;
                      method_3598: (arg0: string) => void;
                      method_1099: () => unknown;
                      method_2798: () => number;
                      method_2803: () => unknown;
                  } = field_6607[var5];
            if ((var6.method_3591() as number & { type: number }).type === MiniMenuActionType.field_2208) {
                let var7 = var1.getStaticComponent(var6.method_2803());
                while (var7 !== null && var7 !== undefined) {
                    if ((var7 as typeof var7 & { getParentLayerID: () => unknown }).getParentLayerID() === (var2.getParentLayerID as () => unknown)()) {
                        return true;
                    }
                    const var8 = var1.method_2668((var7 as typeof var7 & { getInterfaceID: () => unknown }).getInterfaceID(), false);
                    var7 = field_6590.field_3094.method_2759(
                        var7 as { getParentLayerID: () => unknown; getInterfaceID: () => unknown },
                        var8
                    );
                }
            }
        }
    }
    return false;
};
