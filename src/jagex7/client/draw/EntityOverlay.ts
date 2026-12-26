import type { ConfigProvider } from '../config/ConfigProvider';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_168 } from '../../unidentified/class_168';
import type { class_130 } from '../../unidentified/class_130';
import type { class_3 } from '../../unidentified/class_3';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { HitmarkConstants } from '../../game/runetek5/config/hitmarktype/HitmarkConstants';
import { ScreenSpace } from '../../game/runetek5/scene/ScreenSpace';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { mat4 } from '../../glMatrix/mat4';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { Rect } from '../../math/primitives/Rect';
import { class_131 } from '../../unidentified/class_131';
import { FontProvider } from './FontProvider';
import { HardCodedSprites } from './HardCodedSprites';

// 783 obf: bootstrap.zr.n
let method_4501: (arg0: {
    method_2283: () => unknown;
    method_2284: () => boolean;
    method_2285: () => { field_970: class_3 }[];
    method_745: (arg0: Float32Array) => void;
    method_1663: () => number;
    method_1632: () => unknown;
    method_2286: () => {
        method_2291: () => { getID: unknown; method_2292: unknown; method_2293: unknown; getParam: unknown; method_2294: unknown }[];
    };
    method_2287: () => unknown;
    method_2288: () => {
        method_1151: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_772: () => unknown }, arg4: number) => void;
    };
}) => void;
// 783 obf: bootstrap.zr.C
let method_4502: (arg0: {
    method_2284: () => boolean;
    method_2285: () => { field_970: class_3 }[];
    method_745: (arg0: Float32Array) => void;
    method_1663: () => number;
    method_1632: () => unknown;
    method_2286: () => {
        method_2291: () => { getID: unknown; method_2292: unknown; method_2293: unknown; getParam: unknown; method_2294: unknown }[];
    };
    method_2287: () => unknown;
    method_2288: () => {
        method_1151: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_772: () => unknown }, arg4: number) => void;
    };
}) => void;
// 783 obf: bootstrap.zr.F
let method_4503: (arg0: {
    method_2281: () => {
        method_2275: () => unknown;
        field_2696: number;
        field_2697: number;
        setPosition: (arg0: number, arg1: number) => void;
        method_2277: () => boolean;
        method_745: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        method_2276: () => { method_783: () => unknown } | { method_784: () => unknown };
    };
    method_2250: (arg0: CoordGrid) => void;
    method_2282: () => unknown;
    method_745: (arg0: Float32Array) => void;
    method_1663: () => number;
    method_1632: () => unknown;
}) => void;
// 783 obf: bootstrap.zr.j
let method_4504: () => void;

// 783 obf: bootstrap.zr.t
let field_5551: {
    // 783 obf: bootstrap._bwm
    field_1693: {
        method_1746: () => number;
        getGraphicsDefaults: () => { method_2278: (arg0: number) => number } | { method_2279: (arg0: number) => number };
    };
    // 783 obf: bootstrap._ie
    field_2052: typeof ConfigProvider;
    // 783 obf: bootstrap._bh
    field_159: {
        field_215: class_130;
    };
    // 783 obf: bootstrap._od
    field_2701: {
        method_2280: (
            arg0:
                | ((arg0: {
                      method_2281: () => unknown;
                      method_2250: (arg0: unknown) => unknown;
                      method_2282: () => unknown;
                      method_745: (arg0: unknown) => unknown;
                      method_1663: () => unknown;
                      method_1632: () => unknown;
                  }) => undefined)
                | ((arg0: {
                      method_2283: () => unknown;
                      method_2284: () => unknown;
                      method_2285: () => unknown;
                      method_745: (arg0: unknown) => unknown;
                      method_1663: () => unknown;
                      method_1632: () => unknown;
                      method_2286: () => unknown;
                      method_2287: () => unknown;
                      method_2288: () => unknown;
                  }) => undefined)
        ) => void;
    };
    // 783 obf: bootstrap._clx
    field_2702: {
        method_2289: (arg0: (arg0: PlayerEntity) => undefined) => void;
    };
    // 783 obf: bootstrap._cjx
    field_2677: {
        method_1144: (
            arg0: number
        ) =>
            | { method_772: () => { method_773: unknown } | { method_779: unknown } }
            | { method_772: () => { method_779: unknown } | { method_773: unknown } };
    };
    // 783 obf: bootstrap._ckf
    field_2703: {
        method_2290: (arg0: {
            method_2281: () => {
                method_2275: unknown;
                field_2696: unknown;
                field_2697: unknown;
                setPosition: unknown;
                method_2277: unknown;
                method_745: unknown;
                method_2276: unknown;
            };
            method_2250: (arg0: CoordGrid) => void;
            method_2282: () => unknown;
            method_745: (arg0: Float32Array) => void;
            method_1663: () => number;
            method_1632: () => unknown;
        }) => void;
    };
};
// 783 obf: bootstrap.zr.o
let field_5552: {
    // 783 obf: bootstrap._bzl
    method_1746: () => number;

    // 783 obf: bootstrap._bzm
    getGraphicsDefaults: () => { method_2278: (arg0: number) => number } | { method_2279: (arg0: number) => number };
};
// 783 obf: bootstrap.zr.c
let field_5553: {
    // 783 obf: bootstrap._elb
    method_2019: (arg0: number, arg1: unknown) => unknown;
};
// 783 obf: bootstrap.zr.x
let field_5554: {
    // 783 obf: bootstrap._lry
    field_215: {
        method_769: (
            arg0: unknown,
            arg1: unknown,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: unknown,
            arg6: unknown,
            arg7: unknown,
            arg8: unknown,
            arg9: unknown,
            arg10: boolean
        ) => void;
        method_771: (
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: number,
            arg7: number,
            arg8: number,
            arg9:
                | { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void }
                | { method_65: () => void; getHeight: () => number; getWidth: () => number; method_66: () => void }
                | null,
            arg10: boolean
        ) => void;
        method_35: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
    };
};
// 783 obf: bootstrap.zr.D
let field_5555 = false;
// 783 obf: bootstrap.zr.m
const field_5556 = {
    // 783 obf: bootstrap.zr.x
    x: 0,
    // 783 obf: bootstrap.zr.y
    y: 0
};
// 783 obf: bootstrap.zr.d
const field_5557 = new Float32Array(3);
// 783 obf: bootstrap.zr.h
const field_5558 = mat4.method_590();
// 783 obf: bootstrap.zr.g
const field_5559 = {
    // 783 obf: bootstrap.zr.x
    x: 0,
    // 783 obf: bootstrap.zr.y
    y: 0,
    // 783 obf: bootstrap.zr.w
    w: 0,
    // 783 obf: bootstrap.zr._bwh
    field_428: 0
};
// 783 obf: bootstrap.zr.e
const field_5560 = new CoordGrid();
// 783 obf: bootstrap.zr.r
const field_5561 = {
    // 783 obf: bootstrap.zr._bwi
    field_2704: new Float32Array(3),
    // 783 obf: bootstrap.zr._bwk
    field_653: mat4.method_590()
} as {
    // 783 obf: bootstrap._bwi
    field_2704: Float32Array;
    // 783 obf: bootstrap._bwk
    field_653: unknown;
    // 783 obf: bootstrap._bwo
    field_2705: {
        method_1933: () => number;
        method_1939: (arg0: {
            field_215: {
                method_769: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_771: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_35: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void };
        method_1940: (arg0: {
            field_215: {
                method_769: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_771: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_35: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void };
        method_1941: (arg0: {
            field_215: {
                method_769: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_771: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_35: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void };
        method_1942: (arg0: {
            field_215: {
                method_769: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_771: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_35: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void };
        method_1932: () => number;
        method_1151: (arg0: unknown) => string;
        method_1934: () => number;
        method_1935: () => number;
        method_1938: () => number;
        method_1936: () => number;
        method_229: () => number;
    } | null;
    // 783 obf: bootstrap._bwq
    field_2706: {
        method_1939: (arg0: {
            field_215: {
                method_769: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_771: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_35: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => unknown;
        method_1940: (arg0: {
            field_215: {
                method_769: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_771: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_35: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => unknown;
        method_1941: (arg0: {
            field_215: {
                method_769: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_771: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_35: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => unknown;
        method_1942: (arg0: {
            field_215: {
                method_769: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_771: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: unknown
                ) => unknown;
                method_35: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => unknown;
        method_1932: () => number;
        method_1151: (arg0: unknown) => string;
        method_1938: () => number;
        method_229: () => number;
    } | null;
    // 783 obf: bootstrap.duration
    duration: number;
    // 783 obf: bootstrap._bws
    field_2707: number;
    // 783 obf: bootstrap.x
    x: number;
    // 783 obf: bootstrap.y
    y: number;
    // 783 obf: bootstrap._bwt
    field_2708: { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void };
    // 783 obf: bootstrap._bwu
    field_2709: { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void };
    // 783 obf: bootstrap._bww
    field_2710: { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void };
    // 783 obf: bootstrap._bwy
    field_2711: { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void };
    // 783 obf: bootstrap._bxa
    field_2712: number;
    // 783 obf: bootstrap._bxb
    field_2713: unknown;
    // 783 obf: bootstrap._bxd
    field_2714: { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void } | null;
    // 783 obf: bootstrap._bxe
    field_2715: { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void } | null;
    // 783 obf: bootstrap._bxf
    field_2716: { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void } | null;
    // 783 obf: bootstrap._bxg
    field_2717: { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void } | null;
    // 783 obf: bootstrap._bxi
    field_2718: null | undefined;
    // 783 obf: bootstrap._bxk
    field_2719: number;
    // 783 obf: bootstrap._bxm
    field_2720: string | null;
    // 783 obf: bootstrap._bxn
    field_2721: number;
    // 783 obf: bootstrap._bxo
    field_2722: string | null;
    // 783 obf: bootstrap._bxp
    field_2723: number;
    // 783 obf: bootstrap._bxr
    field_2724: number;
    // 783 obf: bootstrap._bxt
    field_2725: number;
    // 783 obf: bootstrap.width
    width: number;
    // 783 obf: bootstrap._bxu
    field_2726: number;
    // 783 obf: bootstrap._bxw
    field_2727: number;
    // 783 obf: bootstrap._bxx
    field_2728: number;
    // 783 obf: bootstrap._bxz
    field_2729: number;
    // 783 obf: bootstrap._byb
    field_2730: number;
    // 783 obf: bootstrap._byc
    field_2731: number;
    // 783 obf: bootstrap._bye
    field_2732: number;
    // 783 obf: bootstrap._byg
    field_2733: number;
    // 783 obf: bootstrap._byi
    field_2734: number;
    // 783 obf: bootstrap._byk
    field_2735: number;
    // 783 obf: bootstrap._byl
    field_2736: number;
    // 783 obf: bootstrap._bym
    field_2737: number;
    // 783 obf: bootstrap._byo
    field_2738: number;
    // 783 obf: bootstrap._byq
    field_2739: number;
    // 783 obf: bootstrap._bys
    field_2740: number;
    // 783 obf: bootstrap._byt
    field_2741: number;
    // 783 obf: bootstrap._byu
    field_2742: number;
    // 783 obf: bootstrap._byw
    field_2743: number;
    // 783 obf: bootstrap.alpha
    alpha: number;
    // 783 obf: bootstrap._byy
    field_2744: number;
};
// 783 obf: bootstrap.zr.E
let field_5562: number | undefined = undefined;
// 783 obf: bootstrap.zr.A
let field_5563: { method_1243: () => number[] }[] = [];
// 783 obf: bootstrap.zr.y
const field_5564 = {
    // 783 obf: bootstrap.zr._bwi
    field_2704: new Float32Array(3),
    // 783 obf: bootstrap.zr._bwk
    field_653: mat4.method_590()
} as {
    // 783 obf: bootstrap._bwi
    field_2704: Float32Array;
    // 783 obf: bootstrap._bwk
    field_653: unknown;
    // 783 obf: bootstrap.x
    x: number;
    // 783 obf: bootstrap.y
    y: number;
    // 783 obf: bootstrap.width
    width: number;
    // 783 obf: bootstrap.rect
    rect: { method_2270: (arg0: { method_1243: () => unknown[] }) => unknown; method_1243: () => number[] };
};
// 783 obf: bootstrap.zr.B
let field_5565: number[] = [];
// 783 obf: bootstrap.zr.v
const field_5566 = 256;
// 783 obf: bootstrap.zr.a
let field_5567 = 0;
// 783 obf: bootstrap.zr.q
const field_5568 = new Array<{
    field_2745: number;
    icon: {
        method_745: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        field_2696: number;
        method_2276: () => { method_783: () => { method_755: unknown; method_749: unknown } } | { method_784: () => unknown };
    };
    method_219: unknown;
}>(field_5566);

// 783 obf: bootstrap.zr.u
// 783 obf: bootstrap.zr
export class EntityOverlay {
    private constructor() {}

    // 783 obf: bootstrap.zr.z
    // 783 obf: bootstrap.zr._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bwm
        field_1693: {
            method_1746: () => number;
            getGraphicsDefaults: () => { method_2278: (arg0: number) => number } | { method_2279: (arg0: number) => number };
        };
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
        // 783 obf: bootstrap._bh
        field_159: {
            field_215: class_130;
        };
        // 783 obf: bootstrap._od
        field_2701: {
            method_2280: (
                arg0:
                    | ((arg0: {
                          method_2281: () => unknown;
                          method_2250: (arg0: unknown) => unknown;
                          method_2282: () => unknown;
                          method_745: (arg0: unknown) => unknown;
                          method_1663: () => unknown;
                          method_1632: () => unknown;
                      }) => undefined)
                    | ((arg0: {
                          method_2283: () => unknown;
                          method_2284: () => unknown;
                          method_2285: () => unknown;
                          method_745: (arg0: unknown) => unknown;
                          method_1663: () => unknown;
                          method_1632: () => unknown;
                          method_2286: () => unknown;
                          method_2287: () => unknown;
                          method_2288: () => unknown;
                      }) => undefined)
            ) => void;
        };
        // 783 obf: bootstrap._clx
        field_2702: {
            method_2289: (arg0: (arg0: PlayerEntity) => undefined) => void;
        };
        // 783 obf: bootstrap._cjx
        field_2677: {
            method_1144: (
                arg0: number
            ) =>
                | { method_772: () => { method_773: unknown } | { method_779: unknown } }
                | { method_772: () => { method_779: unknown } | { method_773: unknown } };
        };
        // 783 obf: bootstrap._ckf
        field_2703: {
            method_2290: (arg0: {
                method_2281: () => {
                    method_2275: unknown;
                    field_2696: unknown;
                    field_2697: unknown;
                    setPosition: unknown;
                    method_2277: unknown;
                    method_745: unknown;
                    method_2276: unknown;
                };
                method_2250: (arg0: CoordGrid) => void;
                method_2282: () => unknown;
                method_745: (arg0: Float32Array) => void;
                method_1663: () => number;
                method_1632: () => unknown;
            }) => void;
        };
    }): void {
        field_5551 = arg0;
        field_5552 = field_5551.field_1693;
        field_5553 = field_5551.field_2052;
        field_5554 = field_5551.field_159;
    }

    // 783 obf: bootstrap.zr._rq
    static method_698(arg0?: unknown): void {
        if (field_5565.length > 0) {
            field_5565 = [];
        }
        field_5567 = 0;
        (field_5551.field_2701.method_2280 as ((arg0: typeof method_4503) => void) & typeof field_5551.field_2701.method_2280)(method_4503);
    }

    // 783 obf: bootstrap.zr.H
    // 783 obf: bootstrap.zr._io
    static mainDraw(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
            // 783 obf: bootstrap.w
            w: number;
            // 783 obf: bootstrap._bwh
            field_428: number;
        }
    ): void {
        field_5559.x = arg2.x;
        field_5559.y = arg2.y;
        field_5559.w = arg2.w;
        field_5559.field_428 = arg2.field_428;
        (field_5551.field_2701.method_2280 as ((arg0: typeof method_4501) => void) & typeof field_5551.field_2701.method_2280)(method_4501);
        method_4504();
        (field_5551.field_2702.method_2289 as ((arg0: typeof method_4502) => void) & typeof field_5551.field_2702.method_2289)(method_4502);
        field_5563 = [];
    }
}

// 783 obf: bootstrap.zr.n
method_4501 = (arg0) => {
    const var1 = arg0.method_2283();
    if (var1 === null || var1 === undefined) {
        return;
    }
    method_4502(arg0);
};

// 783 obf: bootstrap.zr.b
const method_4507 = (arg0: {
    method_745: (arg0: Float32Array) => void;
    method_1663: () => number;
    method_1632: () => unknown;
}): boolean => {
    if (field_5555) {
        if (field_5556.y <= 0) {
            return false;
        } else {
            return true;
        }
    }
    arg0.method_745(field_5557);
    field_5557[1] += arg0.method_1663();
    (
        ScreenSpace.method_2271 as ((arg0: typeof field_5557, arg1: unknown) => ReturnType<typeof ScreenSpace.method_2271>) &
            typeof ScreenSpace.method_2271
    )(field_5557, arg0.method_1632());
    if (!ScreenSpace.method_2272(field_5557)) {
        return false;
    }
    field_5556.x = field_5559.x + ((field_5557[0] + 1) * field_5559.w) / 2;
    field_5556.y = field_5559.y + ((field_5557[1] + 1) * field_5559.field_428) / 2;
    field_5555 = true;
    return true;
};

// 783 obf: bootstrap.zr.C
method_4502 = (arg0) => {
    if (field_5562 === undefined) {
        const var1 = (HardCodedSprites.field_2635.field_2638 as { field_634: number }).field_634;
        if (var1 !== -1) {
            const var2 = field_5551.field_2677.method_1144(var1);
            if (var2 !== null) {
                field_5562 =
                    (var2.method_772() as ({ method_773: unknown } | { method_779: unknown }) & { method_773: () => number }).method_773() +
                    (var2.method_772() as ({ method_773: unknown } | { method_779: unknown }) & { method_779: () => number }).method_779();
            }
        }
    }
    field_5555 = false;
    const var3 = field_5552.method_1746();
    method_4510(arg0, var3);
    if (!method_4512(arg0, var3) || !(method_4511 as ((arg0_2: typeof arg0, arg1: number) => boolean) & typeof method_4511)(arg0, var3) || !method_4508(arg0)) {
        return;
    }
};

// 783 obf: bootstrap.zr.i
const method_4508 = (arg0: {
    method_2284: () => boolean;
    method_2285: () => { field_970: { method_783: () => unknown; method_784: () => unknown } }[];
    method_745: (arg0: Float32Array) => void;
    method_1663: () => number;
    method_1632: () => unknown;
}): boolean => {
    if (arg0.method_2284 !== undefined && arg0.method_2284() === true) {
        return true;
    }
    const var1 = arg0.method_2285();
    if (var1 === null) {
        return true;
    }
    if (!method_4507(arg0)) {
        return false;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        if (var1[var2] !== undefined && var1[var2] !== null) {
            field_5556.y -=
                method_4509(
                    var1[var2] as {
                        // 783 obf: bootstrap._cet
                        field_970: {
                            method_783: () => {
                                method_755: (arg0: unknown) => {
                                    field_945: number;
                                    field_946: number;
                                    field_907: unknown;
                                    field_908: unknown;
                                    field_909: unknown;
                                    field_910: unknown;
                                };
                                method_749: () => unknown;
                            };
                            method_784: () => unknown;
                        };
                    },
                    field_5556.x,
                    field_5556.y
                ) + 2;
        }
    }
    return true;
};

// 783 obf: bootstrap.zr.k
const method_4509 = (
    arg0: {
        // 783 obf: bootstrap._cet
        field_970: {
            method_783: () => {
                method_755: (arg0: unknown) => {
                    field_945: number;
                    field_946: number;
                    field_907: unknown;
                    field_908: unknown;
                    field_909: unknown;
                    field_910: unknown;
                };
                method_749: () => unknown;
            };
            method_784: () => unknown;
        };
    },
    arg1: number,
    arg2: number
): number => {
    const var1 = arg0.field_970.method_783();
    const var2 = var1.method_755(arg0.field_970.method_784());

    field_5554.field_215.method_769(
        arg1 - var2.field_945 / 2,
        arg2 - var2.field_946,
        var2.field_945,
        var2.field_946,
        0xffffffff,
        var2.field_907,
        var2.field_908,
        var2.field_909,
        var2.field_910,
        var1.method_749(),
        false
    );
    return var2.field_946;
};

// 783 obf: bootstrap.zr.G
const method_4510 = (
    arg0: {
        method_2286: () => {
            method_2291: () => { getID: unknown; method_2292: unknown; method_2293: unknown; getParam: unknown; method_2294: unknown }[];
        };
        method_1663: () => number;
        method_745: (arg0: Float32Array) => void;
        method_1632: () => unknown;
    },
    arg1: number
): void => {
    const var1 = arg0.method_2286().method_2291();
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 === undefined) {
            continue;
        }
        field_5561.field_2705 = null;
        field_5561.field_2706 = null;
        field_5561.duration = 0;
        if ((var3.getID as () => number)() >= 0) {
            if ((var3.method_2292 as () => number)() <= arg1) {
                continue;
            }
            field_5561.field_2705 = field_5553.method_2019(
                Js5ConfigGroup_.field_1146.field_634,
                (var3.getID as () => unknown)()
            ) as typeof field_5561.field_2705;
            if (field_5561.field_2705 === null) {
                continue;
            }
            field_5561.duration = (field_5561.field_2705 as { method_1933: () => number }).method_1933();
        }
        if ((var3.method_2293 as () => number)() >= 0) {
            field_5561.field_2706 = field_5553.method_2019(
                Js5ConfigGroup_.field_1146.field_634,
                (var3.method_2293 as () => unknown)()
            ) as typeof field_5561.field_2706;
            if (field_5561.field_2706 === null) {
                continue;
            }
        }
        if (field_5561.field_2705 === null || (var3.method_2292 as () => number)() - field_5561.duration > arg1) {
            continue;
        }
        field_5561.field_2707 = arg0.method_1663();
        arg0.method_745(field_5561.field_2704);
        field_5561.field_2704[1] += field_5561.field_2707;
        (
            ScreenSpace.method_2271 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: unknown
            ) => ReturnType<typeof ScreenSpace.method_2271>) &
                typeof ScreenSpace.method_2271
        )(field_5561.field_2704, arg0.method_1632());
        if (!ScreenSpace.method_2272(field_5561.field_2704)) {
            continue;
        }
        field_5561.x = field_5559.x + ((field_5561.field_2704[0] + 1) * field_5559.w) / 2;
        field_5561.y = field_5559.y + ((field_5561.field_2704[1] + 1) * field_5559.field_428) / 2;
        field_5561.x += (
            field_5552.getGraphicsDefaults() as ({ method_2278: (arg0: number) => number } | { method_2279: (arg0: number) => number }) & {
                method_2278: (arg0: number) => number;
            }
        ).method_2278(var2);
        field_5561.y += (
            field_5552.getGraphicsDefaults() as ({ method_2278: (arg0: number) => number } | { method_2279: (arg0: number) => number }) & {
                method_2279: (arg0: number) => number;
            }
        ).method_2279(var2);
        field_5561.field_2708 = (
            field_5561.field_2705 as {
                method_1939: (arg0: unknown) => {
                    method_65: () => void;
                    getWidth: () => number;
                    getHeight: () => number;
                    method_66: () => void;
                };
            }
        ).method_1939(field_5554);
        if (field_5561.field_2708 !== null) {
            field_5561.field_2708.method_65();
        }
        field_5561.field_2709 = (
            field_5561.field_2705 as {
                method_1940: (arg0: unknown) => {
                    method_65: () => void;
                    getWidth: () => number;
                    getHeight: () => number;
                    method_66: () => void;
                };
            }
        ).method_1940(field_5554);
        if (field_5561.field_2709 !== null) {
            field_5561.field_2709.method_65();
        }
        field_5561.field_2710 = (
            field_5561.field_2705 as {
                method_1941: (arg0: unknown) => {
                    method_65: () => void;
                    getWidth: () => number;
                    getHeight: () => number;
                    method_66: () => void;
                };
            }
        ).method_1941(field_5554);
        if (field_5561.field_2710 !== null) {
            field_5561.field_2710.method_65();
        }
        field_5561.field_2711 = (
            field_5561.field_2705 as {
                method_1942: (arg0: unknown) => {
                    method_65: () => void;
                    getWidth: () => number;
                    getHeight: () => number;
                    method_66: () => void;
                };
            }
        ).method_1942(field_5554);
        if (field_5561.field_2711 !== null) {
            field_5561.field_2711.method_65();
        }
        field_5561.field_2712 = (field_5561.field_2705 as { method_1932: () => number }).method_1932();
        if (field_5561.field_2712 === -1) {
            field_5561.field_2712 = (HardCodedSprites.field_2635.field_2636 as { field_634: number }).field_634;
        }
        field_5561.field_2713 = FontProvider.method_1144(field_5561.field_2712);
        field_5561.field_2714 = null;
        field_5561.field_2715 = null;
        field_5561.field_2716 = null;
        field_5561.field_2717 = null;
        field_5561.field_2718 = null;
        if (field_5561.field_2706 !== null) {
            field_5561.field_2714 = (
                field_5561.field_2706 as {
                    method_1939: (
                        arg0: unknown
                    ) => { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void } | null;
                }
            ).method_1939(field_5554);
            if (field_5561.field_2714 !== null) {
                field_5561.field_2714.method_65();
            }
            field_5561.field_2715 = (
                field_5561.field_2706 as {
                    method_1940: (
                        arg0: unknown
                    ) => { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void } | null;
                }
            ).method_1940(field_5554);
            if (field_5561.field_2715 !== null) {
                field_5561.field_2715.method_65();
            }
            field_5561.field_2716 = (
                field_5561.field_2706 as {
                    method_1941: (
                        arg0: unknown
                    ) => { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void } | null;
                }
            ).method_1941(field_5554);
            if (field_5561.field_2716 !== null) {
                field_5561.field_2716.method_65();
            }
            field_5561.field_2717 = (
                field_5561.field_2706 as {
                    method_1942: (
                        arg0: unknown
                    ) => { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void } | null;
                }
            ).method_1942(field_5554);
            if (field_5561.field_2717 !== null) {
                field_5561.field_2717.method_65();
            }
            field_5561.field_2719 = (field_5561.field_2706 as { method_1932: () => number }).method_1932();
            if (field_5561.field_2719 === -1) {
                field_5561.field_2719 = (HardCodedSprites.field_2635.field_2636 as { field_634: number }).field_634;
            }
            field_5561.field_2718 = FontProvider.method_1144(field_5561.field_2719) as null | undefined;
        }
        field_5561.field_2720 = null;
        field_5561.field_2721 = 0;
        field_5561.field_2722 = null;
        field_5561.field_2723 = 0;
        if (field_5561.field_2713 !== null) {
            field_5561.field_2720 = (field_5561.field_2705 as { method_1151: (arg0: unknown) => string | null }).method_1151(
                (var3.getParam as () => unknown)()
            );
            field_5561.field_2721 = (
                FontRenderer.method_787 as ((
                    arg0: string,
                    arg1: {
                        method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    typeof FontRenderer.method_787 as ((
                    arg0: string | null,
                    arg1: {
                        method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    (((
                        arg0: string,
                        arg1: {
                            method_772: () => {
                                method_780: (arg0: unknown) => unknown;
                                method_781: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        }
                    ) => number) &
                        typeof FontRenderer.method_787)
            )(
                field_5561.field_2720,
                field_5561.field_2713 as {
                    method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown };
                }
            );
        }
        if (field_5561.field_2718 != null) {
            field_5561.field_2722 = field_5561.field_2706!.method_1151((var3.method_2294 as () => unknown)());
            field_5561.field_2723 = FontRenderer.method_787(field_5561.field_2722, field_5561.field_2718);
        }
        field_5561.field_2724 = 0;
        field_5561.field_2725 = 0;
        if (field_5561.field_2709 !== null) {
            field_5561.field_2724 = Math.ceil(field_5561.field_2721 / field_5561.field_2709.getWidth());
        }
        if (field_5561.field_2715 !== null) {
            field_5561.field_2725 = Math.ceil(field_5561.field_2723 / field_5561.field_2715.getWidth());
        }
        field_5561.width = 0;
        field_5561.field_2726 = field_5561.width;
        if (field_5561.field_2708 !== null) {
            field_5561.width += field_5561.field_2708.getWidth();
        }
        field_5561.width += HitmarkConstants.field_2062;
        field_5561.field_2727 = field_5561.width;
        if (field_5561.field_2710 !== null) {
            field_5561.width += field_5561.field_2710.getWidth();
        }
        field_5561.field_2728 = field_5561.width;
        field_5561.field_2729 = field_5561.width;
        field_5561.field_2729 += field_5561.field_2721 / 2;
        if (field_5561.field_2709 !== null) {
            field_5561.field_2730 = field_5561.field_2709.getWidth() * field_5561.field_2724;
            field_5561.width += field_5561.field_2730;
        } else {
            field_5561.width += field_5561.field_2721;
        }
        field_5561.field_2731 = field_5561.width;
        if (field_5561.field_2711 !== null) {
            field_5561.width += field_5561.field_2711.getWidth();
        }
        field_5561.field_2732 = 0;
        field_5561.field_2733 = 0;
        field_5561.field_2734 = 0;
        field_5561.field_2735 = 0;
        field_5561.field_2736 = 0;
        if (field_5561.field_2706 !== null) {
            field_5561.width += HitmarkConstants.field_2062;
            field_5561.field_2732 = field_5561.width;
            if (field_5561.field_2714 !== null) {
                field_5561.width += field_5561.field_2714.getWidth();
            }
            field_5561.width += HitmarkConstants.field_2062;
            field_5561.field_2733 = field_5561.width;
            if (field_5561.field_2716 !== null) {
                field_5561.width += field_5561.field_2716.getWidth();
            }
            field_5561.field_2734 = field_5561.width;
            field_5561.field_2736 = field_5561.width;
            field_5561.field_2736 += field_5561.field_2723 / 2;
            if (field_5561.field_2715 !== null) {
                field_5561.field_2730 = field_5561.field_2715.getWidth() * field_5561.field_2725;
                field_5561.width += field_5561.field_2730;
            } else {
                field_5561.width += field_5561.field_2723;
            }
            field_5561.field_2735 = field_5561.width;
            if (field_5561.field_2717 !== null) {
                field_5561.width += field_5561.field_2717.getWidth();
            }
        }
        field_5561.field_2737 = (var3.method_2292 as () => number)() - arg1;
        field_5561.field_2738 =
            (field_5561.field_2705 as { method_1934: () => number }).method_1934() -
            ((field_5561.field_2705 as { method_1934: () => number }).method_1934() * field_5561.field_2737) /
                (field_5561.field_2705 as { method_1933: () => number }).method_1933();
        field_5561.field_2739 =
            (field_5561.field_2705 as { method_1935: () => number }).method_1935() +
            ((field_5561.field_2705 as { method_1935: () => number }).method_1935() * field_5561.field_2737) /
                (field_5561.field_2705 as { method_1933: () => number }).method_1933();
        field_5561.field_2740 = field_5561.x - (field_5561.width >> 1) + field_5561.field_2738;
        field_5561.field_2741 = field_5561.y + HitmarkConstants.field_2063 + field_5561.field_2739;
        field_5561.field_2742 =
            field_5561.field_2741 + HitmarkConstants.field_2064 + (field_5561.field_2705 as { method_1938: () => number }).method_1938();
        field_5561.field_2743 = 0;
        if (field_5561.field_2706 !== null) {
            field_5561.field_2743 =
                field_5561.field_2741 +
                HitmarkConstants.field_2064 +
                (field_5561.field_2706 as { method_1938: () => number }).method_1938();
        }
        field_5561.alpha = 255;
        if ((field_5561.field_2705 as { method_1936: () => number }).method_1936() >= 0) {
            field_5561.alpha =
                (field_5561.field_2737 * 255) /
                (field_5561.duration - (field_5561.field_2705 as { method_1936: () => number }).method_1936());
            if (field_5561.alpha > 255) {
                field_5561.alpha = 255;
            }
            if (field_5561.alpha < 0) {
                field_5561.alpha = 0;
            }
        }
        field_5561.field_2744 = field_5561.alpha + 0xffffff00;
        let var4 = 0;
        if (field_5561.field_2708 !== null) {
            var4 = field_5561.field_2708.getWidth();
            field_5554.field_215.method_771(
                field_5561.field_2740 + field_5561.field_2726,
                field_5561.field_2741,
                field_5561.field_2740 + field_5561.field_2726 + var4,
                field_5561.field_2741 + field_5561.field_2708.getHeight(),
                field_5561.field_2744,
                0,
                0,
                1,
                1,
                field_5561.field_2708,
                false
            );
            field_5561.field_2708.method_66();
        }
        if (field_5561.field_2710 !== null) {
            field_5554.field_215.method_771(
                field_5561.field_2740 + field_5561.field_2727,
                var4 > 0 ? field_5561.field_2741 - (field_5561.field_2710.getHeight() / 2 - var4 / 2) : field_5561.field_2741,
                field_5561.field_2740 + field_5561.field_2727 + field_5561.field_2710.getWidth(),
                field_5561.field_2741 + field_5561.field_2710.getHeight(),
                field_5561.field_2744,
                0,
                0,
                1,
                1,
                field_5561.field_2710,
                false
            );
            field_5561.field_2710.method_66();
        }
        if (field_5561.field_2709 !== null) {
            for (let var5 = 0; var5 < field_5561.field_2724; var5++) {
                field_5554.field_215.method_771(
                    field_5561.field_2740 + field_5561.field_2728 + var5 * field_5561.field_2709.getWidth(),
                    var4 > 0 ? field_5561.field_2741 - (field_5561.field_2709.getHeight() / 2 - var4 / 2) : field_5561.field_2741,
                    field_5561.field_2740 + field_5561.field_2728 + (var5 + 1) * field_5561.field_2709.getWidth(),
                    field_5561.field_2741 + field_5561.field_2709.getHeight(),
                    field_5561.field_2744,
                    0,
                    0,
                    1,
                    1,
                    field_5561.field_2709,
                    false
                );
            }
            field_5561.field_2709.method_66();
        }
        if (field_5561.field_2711 !== null) {
            field_5554.field_215.method_771(
                field_5561.field_2740 + field_5561.field_2731,
                var4 > 0 ? field_5561.field_2741 - (field_5561.field_2711.getHeight() / 2 - var4 / 2) : field_5561.field_2741,
                field_5561.field_2740 + field_5561.field_2731 + field_5561.field_2711.getWidth(),
                field_5561.field_2741 + field_5561.field_2711.getHeight(),
                field_5561.field_2744,
                0,
                0,
                1,
                1,
                field_5561.field_2711,
                false
            );
            field_5561.field_2711.method_66();
        }
        if (field_5561.field_2713 !== null) {
            let var6 = 0;
            if (field_5561.field_2708 !== null) {
                var6 = field_5561.field_2741 - field_5561.field_2742;
            }
            (
                FontRenderer.method_782 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {} | undefined,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof FontRenderer.method_782
            )(
                field_5561.field_2720!,
                field_5561.field_2740 + field_5561.field_2729,
                field_5561.field_2742 + var6,
                field_5561.field_2713,
                0,
                TextAlignment.field_967,
                ((field_5561.field_2705 as { method_229: () => number }).method_229() << 8) | field_5561.alpha
            );
        }
        if (field_5561.field_2706 !== null) {
            let var7 = 0;
            if (field_5561.field_2714 !== null) {
                var7 = field_5561.field_2714.getWidth();
                field_5554.field_215.method_771(
                    field_5561.field_2740 + field_5561.field_2732,
                    field_5561.field_2741,
                    field_5561.field_2740 + field_5561.field_2732 + var7,
                    field_5561.field_2741 + field_5561.field_2714.getHeight(),
                    field_5561.field_2744,
                    0,
                    0,
                    1,
                    1,
                    field_5561.field_2714,
                    false
                );
                field_5561.field_2714.method_66();
            }
            if (field_5561.field_2716 !== null) {
                field_5554.field_215.method_771(
                    field_5561.field_2740 + field_5561.field_2733,
                    var7 > 0
                        ? field_5561.field_2741 - (field_5561.field_2716.getHeight() / 2 - field_5561.field_2714!.getHeight() / 2)
                        : field_5561.field_2741,
                    field_5561.field_2740 + field_5561.field_2733 + var7,
                    field_5561.field_2741 + field_5561.field_2716.getHeight(),
                    field_5561.field_2744,
                    0,
                    0,
                    1,
                    1,
                    field_5561.field_2716,
                    false
                );
                field_5561.field_2716.method_66();
            }
            if (field_5561.field_2715 !== null) {
                for (let var8 = 0; var8 < field_5561.field_2725; var8++) {
                    field_5554.field_215.method_771(
                        field_5561.field_2740 + field_5561.field_2734 + var8 * field_5561.field_2715.getWidth(),
                        var7 > 0 ? field_5561.field_2741 - (field_5561.field_2715.getHeight() / 2 - var7 / 2) : field_5561.field_2741,
                        field_5561.field_2740 + field_5561.field_2734 + (var8 + 1) * field_5561.field_2715.getWidth(),
                        field_5561.field_2741 + field_5561.field_2715.getHeight(),
                        field_5561.field_2744,
                        0,
                        0,
                        1,
                        1,
                        field_5561.field_2715,
                        false
                    );
                }
                field_5561.field_2715.method_66();
            }
            if (field_5561.field_2717 !== null) {
                field_5554.field_215.method_771(
                    field_5561.field_2740 + field_5561.field_2735,
                    var7 > 0 ? field_5561.field_2741 - (field_5561.field_2717.getHeight() / 2 - var7 / 2) : field_5561.field_2741,
                    field_5561.field_2740 + field_5561.field_2735 + field_5561.field_2717.getWidth(),
                    field_5561.field_2741 + field_5561.field_2717.getHeight(),
                    field_5561.field_2744,
                    0,
                    0,
                    1,
                    1,
                    field_5561.field_2717,
                    false
                );
                field_5561.field_2717.method_66();
            }
            if (field_5561.field_2718 !== null) {
                let var9 = 0;
                if (field_5561.field_2714 !== null) {
                    var9 = field_5561.field_2741 - field_5561.field_2743;
                }
                (
                    FontRenderer.method_782 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3: undefined,
                        arg4: number,
                        arg5: number,
                        arg6: number
                    ) => void) &
                        typeof FontRenderer.method_782
                )(
                    field_5561.field_2722!,
                    field_5561.field_2740 + field_5561.field_2736,
                    field_5561.field_2743 - var9,
                    field_5561.field_2718,
                    0,
                    TextAlignment.field_967,
                    ((field_5561.field_2706 as { method_229: () => number }).method_229() << 8) | field_5561.alpha
                );
            }
        }
    }
};

// 783 obf: bootstrap.zr.f
const method_4511 = (arg0: PlayerEntity, arg1: number): boolean => {
    let var1: number;

    if (!arg0.method_2286().method_2295()) {
        return true;
    }
    const var2 = arg0.method_2286().method_2296();
    if (!var2[0]) {
        return true;
    }
    if (!method_4507(arg0)) {
        return false;
    }
    for (let var3 = 0; var3 < var2.length; var3++) {
        if (var2[var3] === undefined) {
            return true;
        }
        const var4 = (var2 as { method_386: () => unknown }[])[var3].method_386();
        const var5 = (var4 as { method_199: () => class_168 }).method_199();
        let var6: {
            // 783 obf: bootstrap._juq
            method_65: () => void;

            // 783 obf: bootstrap._eft
            getHeight: () => number;

            // 783 obf: bootstrap._efr
            getWidth: () => number;

            // 783 obf: bootstrap._jus
            method_66: () => void;
        } | null = null;
        let var7: {
            // 783 obf: bootstrap._juq
            method_65: () => void;

            // 783 obf: bootstrap._eft
            getHeight: () => number;

            // 783 obf: bootstrap._efr
            getWidth: () => number;

            // 783 obf: bootstrap._jus
            method_66: () => void;
        } | null = null;
        if (arg0.method_2287()) {
            var6 = (
                var5 as {
                    method_2297: (arg0: {
                        // 783 obf: bootstrap._lry
                        field_215: {
                            method_769: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: unknown,
                                arg9: unknown,
                                arg10: boolean
                            ) => void;
                            method_771: (
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number,
                                arg7: number,
                                arg8: number,
                                arg9:
                                    | { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void }
                                    | { method_65: () => void; getHeight: () => number; getWidth: () => number; method_66: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_35: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => {
                        // 783 obf: bootstrap._juq
                        method_65: () => void;

                        // 783 obf: bootstrap._eft
                        getHeight: () => number;

                        // 783 obf: bootstrap._efr
                        getWidth: () => number;

                        // 783 obf: bootstrap._jus
                        method_66: () => void;
                    } | null;
                }
            ).method_2297(field_5554);
            if (var6 !== null && var6 !== undefined) {
                var6.method_65();
            }
            var7 = (
                var5 as {
                    method_2298: (arg0: {
                        // 783 obf: bootstrap._lry
                        field_215: {
                            method_769: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: unknown,
                                arg9: unknown,
                                arg10: boolean
                            ) => void;
                            method_771: (
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number,
                                arg7: number,
                                arg8: number,
                                arg9:
                                    | { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void }
                                    | { method_65: () => void; getHeight: () => number; getWidth: () => number; method_66: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_35: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => {
                        // 783 obf: bootstrap._juq
                        method_65: () => void;

                        // 783 obf: bootstrap._eft
                        getHeight: () => number;

                        // 783 obf: bootstrap._efr
                        getWidth: () => number;

                        // 783 obf: bootstrap._jus
                        method_66: () => void;
                    } | null;
                }
            ).method_2298(field_5554);
            if (var7 !== null && var7 !== undefined) {
                var7.method_65();
            }
        } else {
            var6 = (
                var5 as {
                    method_2299: (arg0: {
                        // 783 obf: bootstrap._lry
                        field_215: {
                            method_769: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: unknown,
                                arg9: unknown,
                                arg10: boolean
                            ) => void;
                            method_771: (
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number,
                                arg7: number,
                                arg8: number,
                                arg9:
                                    | { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void }
                                    | { method_65: () => void; getHeight: () => number; getWidth: () => number; method_66: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_35: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => {
                        // 783 obf: bootstrap._juq
                        method_65: () => void;

                        // 783 obf: bootstrap._eft
                        getHeight: () => number;

                        // 783 obf: bootstrap._efr
                        getWidth: () => number;

                        // 783 obf: bootstrap._jus
                        method_66: () => void;
                    } | null;
                }
            ).method_2299(field_5554);
            if (var6 !== null && var6 !== undefined) {
                var6.method_65();
            }
            var7 = (
                var5 as {
                    method_2300: (arg0: {
                        // 783 obf: bootstrap._lry
                        field_215: {
                            method_769: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: unknown,
                                arg6: unknown,
                                arg7: unknown,
                                arg8: unknown,
                                arg9: unknown,
                                arg10: boolean
                            ) => void;
                            method_771: (
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: number,
                                arg7: number,
                                arg8: number,
                                arg9:
                                    | { method_65: () => void; getWidth: () => number; getHeight: () => number; method_66: () => void }
                                    | { method_65: () => void; getHeight: () => number; getWidth: () => number; method_66: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_35: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => {
                        // 783 obf: bootstrap._juq
                        method_65: () => void;

                        // 783 obf: bootstrap._eft
                        getHeight: () => number;

                        // 783 obf: bootstrap._efr
                        getWidth: () => number;

                        // 783 obf: bootstrap._jus
                        method_66: () => void;
                    } | null;
                }
            ).method_2300(field_5554);
            if (var7 !== null && var7 !== undefined) {
                var7.method_65();
            }
        }
        if (var6 === null || var7 === null) {
            continue;
        }
        let var8 = 255;
        let var9 = 0xffffffff;
        const var10 = arg1 - (var4 as { method_2301: () => number }).method_2301();

        const var11 = (var7.getWidth() * (var4 as { method_2302: () => number }).method_2302()) / 255;
        if ((var4 as { method_1933: () => number }).method_1933() > var10) {
            const var12 = var5.method_2303() === 0 ? 0 : Math.floor(var10 / var5.method_2303()) * var5.method_2303();
            const var13 = (var7.getWidth() * (var4 as { method_2304: () => number }).method_2304()) / 255;
            var1 = var13 + ((var11 - var13) * var12) / (var4 as { method_1933: () => number }).method_1933();
        } else {
            var1 = var11;
            const var14 =
                (var4 as { method_1933: () => number }).method_1933() + (var5 as { method_2305: () => number }).method_2305() - var10;
            if (var5.method_1936() >= 0) {
                var8 = (var14 * 256) / ((var5 as { method_2305: () => number }).method_2305() - var5.method_1936());
                if (var8 > 255) {
                    var8 = 255;
                }
                if (var8 < 0) {
                    var8 = 0;
                }
                var9 = var8 + 0xffffff00;
            }
        }
        if ((var4 as { method_2302: () => number }).method_2302() > 0 && var1 < 2) {
            var1 = 2;
        }
        const var15 = var6.getHeight();
        const var16 = field_5556.x - var6.getWidth() / 2;
        field_5556.y -= var15;
        field_5554.field_215.method_771(
            var16,
            field_5556.y,
            var16 + var6.getWidth(),
            field_5556.y + var6.getHeight(),
            var9,
            0,
            0,
            1,
            1,
            var6,
            false
        );
        var6.method_66();
        field_5554.field_215.method_771(var16, field_5556.y, var16 + var1, field_5556.y + var7.getHeight(), var9, 0, 0, 1, 1, var7, false);
        var7.method_66();
        field_5556.y -= class_131.field_2700;
    }
    return true;
};

// 783 obf: bootstrap.zr.s
const method_4512 = (
    arg0: {
        method_2288: () => {
            method_1151: () => string;
            mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_772: () => unknown }, arg4: number) => void;
        };
        method_745: (arg0: Float32Array) => void;
        method_1663: () => number;
        method_1632: () => unknown;
    },
    arg1: number
): boolean => {
    if (!method_4507(arg0)) {
        return false;
    }
    const var1 = arg0.method_2288();
    if (field_5562 !== undefined) {
        field_5556.y -= field_5562 + 2;
    }
    if (var1 === undefined) {
        return true;
    }
    const var2 = (HardCodedSprites.field_2635.field_2638 as { field_634: number }).field_634;
    if (var2 === -1) {
        return true;
    }
    const var3 = field_5551.field_2677.method_1144(var2);
    if (var3 === null) {
        return true;
    }
    field_5564.x = field_5556.x;
    field_5564.y = field_5556.y + 4;
    field_5564.width =
        (FontRenderer.method_787 as ((arg0: string, arg1: typeof var3, arg2: null) => number) & typeof FontRenderer.method_787)(
            var1.method_1151(),
            var3,
            null
        ) / 2;
    (field_5564.rect as { method_2270: (arg0: { method_1243: () => unknown[] }) => unknown; method_1243: () => number[] } | Rect) = (
        Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
    )({
        minPoint: [
            field_5564.x - field_5564.width,
            field_5564.y -
                (var3.method_772() as ({ method_773: unknown } | { method_779: unknown }) & { method_779: () => number }).method_779()
        ],
        maxPoint: [
            field_5564.x + field_5564.width,
            field_5564.y +
                (var3.method_772() as ({ method_773: unknown } | { method_779: unknown }) & { method_773: () => number }).method_773()
        ]
    });
    let var4 = true;
    while (var4) {
        var4 = false;
        for (let var5 = 0; var5 < field_5563.length; var5++) {
            if (field_5564.rect.method_2270(field_5563[var5])) {
                field_5564.y =
                    field_5563[var5].method_1243()[1] +
                    (var3.method_772() as ({ method_773: unknown } | { method_779: unknown }) & { method_779: () => number }).method_779() +
                    2;
                (field_5564.rect as
                    { method_2270: (arg0: { method_1243: () => unknown[] }) => unknown; method_1243: () => number[] } | Rect) = (
                    Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
                )({
                    minPoint: [
                        field_5564.x - field_5564.width,
                        field_5564.y -
                            (
                                var3.method_772() as ({ method_773: unknown } | { method_779: unknown }) & { method_779: () => number }
                            ).method_779()
                    ],
                    maxPoint: [
                        field_5564.x + field_5564.width,
                        field_5564.y +
                            (
                                var3.method_772() as ({ method_773: unknown } | { method_779: unknown }) & { method_773: () => number }
                            ).method_773()
                    ]
                });
                if (field_5564.y > field_5559.y + field_5559.field_428) {
                    return true;
                }
                var4 = true;
            }
        }
    }
    field_5563[field_5563.length] = field_5564.rect;
    var1.mainDraw(
        field_5564.x,
        field_5564.y -
            (var3.method_772() as ({ method_773: unknown } | { method_779: unknown }) & { method_779: () => number }).method_779(),
        field_5564.width,
        var3,
        arg1
    );
    return true;
};

// 783 obf: bootstrap.zr.F
method_4503 = (arg0) => {
    field_5555 = false;
    if (!method_4507(arg0)) {
        return;
    }
    const var1 = arg0.method_2281();
    if (var1 === undefined || !var1.method_2275()) {
        return;
    }
    arg0.method_2250(field_5560);
    const var2 = field_5560.pack();
    if (field_5565[var2] === undefined) {
        field_5565[var2] = 1;
    } else {
        field_5565[var2]++;
    }
    const var3 =
        1 +
        field_5556.x +
        var1.field_2696 * Math.floor((field_5565[var2] - 1) / 4) +
        (var1.field_2697 * Math.floor((field_5565[var2] - 1) / 4) - 1);
    const var4 =
        1 + field_5556.y + var1.field_2696 * ((field_5565[var2] - 1) % 4) + (var1.field_2697 * Math.floor((field_5565[var2] - 1) % 4) - 1);
    var1.setPosition(var3, var4);
    (field_5568[field_5567++] as
        | {
              field_2745: number;
              icon: {
                  method_745: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  field_2696: number;
                  method_2276: () => { method_783: () => { method_755: unknown; method_749: unknown } } | { method_784: () => unknown };
              };
              method_219: unknown;
          }
        | {
              icon: {
                  method_2275: () => unknown;
                  field_2696: number;
                  field_2697: number;
                  setPosition: (arg0: number, arg1: number) => void;
                  method_2277: () => unknown;
                  method_745: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  method_2276: () => { method_783: () => unknown } | { method_784: () => unknown };
              };
              field_2745: number;
              method_219: unknown;
          }) = {
        icon: var1,
        field_2745: var2,
        method_219: arg0.method_2282()
    };
    if (var1.method_2277()) {
        field_5551.field_2703.method_2290(arg0);
    }
};

// 783 obf: bootstrap.zr.j
method_4504 = (): void => {
    for (let var1 = 0; var1 < field_5567; var1++) {
        const var2 = field_5568[var1].field_2745;
        const var3 = field_5568[var1].icon;
        if (field_5565[var2] === undefined || field_5565[var2] <= 1) {
            continue;
        }
        if (!field_5568[var1].method_219) {
            field_5554.field_215.method_35(
                (var3.method_745() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: number }).x - 1,
                (var3.method_745() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: number }).y - 1,
                var3.field_2696 + 2,
                var3.field_2696 + 2,
                0xffff00ff,
                true
            );
        }
        const var4 = (
            var3.method_2276() as ({ method_783: () => { method_755: unknown; method_749: unknown } } | { method_784: () => unknown }) & {
                method_783: () => SpriteAtlasManager;
            }
        ).method_783();
        const var5 = (var4 as { method_755: (arg0: unknown) => unknown }).method_755(
            (
                var3.method_2276() as (
                    { method_783: () => { method_755: unknown; method_749: unknown } } | { method_784: () => unknown }
                ) & { method_784: () => unknown }
            ).method_784()
        );
        field_5554.field_215.method_769(
            (var3.method_745() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: unknown }).x,
            (var3.method_745() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: unknown }).y,
            var3.field_2696,
            var3.field_2696,
            0xffffffff,
            (var5 as { field_907: unknown }).field_907,
            (var5 as { field_908: unknown }).field_908,
            (var5 as { field_909: unknown }).field_909,
            (var5 as { field_910: unknown }).field_910,
            (var4 as { method_749: () => unknown }).method_749(),
            false
        );
    }
};
