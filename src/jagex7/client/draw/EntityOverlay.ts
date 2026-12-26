import type { ConfigProvider } from '../config/ConfigProvider';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_117 } from '../../unidentified/class_117';
import type { class_104 } from '../../unidentified/class_104';
import type { class_5 } from '../../unidentified/class_5';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { HitmarkConstants } from '../../game/runetek5/config/hitmarktype/HitmarkConstants';
import { ScreenSpace } from '../../game/runetek5/scene/ScreenSpace';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { mat4 } from '../../glMatrix/mat4';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { Rect } from '../../math/primitives/Rect';
import { class_12 } from '../../unidentified/class_12';
import { FontProvider } from './FontProvider';
import { HardCodedSprites } from './HardCodedSprites';

// 780 obf: bootstrap.boz.p
let method_5056: (arg0: {
    method_3062: () => unknown;
    method_3048: () => boolean;
    method_3012: () => { field_465: class_5 }[];
    method_842: (arg0: Float32Array) => void;
    method_1429: () => number;
    method_1398: () => unknown;
    method_3006: () => {
        method_2975: () => { getID: unknown; method_2964: unknown; method_2965: unknown; getParam: unknown; method_2966: unknown }[];
    };
    method_2999: () => unknown;
    method_3008: () => {
        method_773: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_229: () => unknown }, arg4: number) => void;
    };
}) => void;
// 780 obf: bootstrap.boz.C
let method_5057: (arg0: {
    method_3048: () => boolean;
    method_3012: () => { field_465: class_5 }[];
    method_842: (arg0: Float32Array) => void;
    method_1429: () => number;
    method_1398: () => unknown;
    method_3006: () => {
        method_2975: () => { getID: unknown; method_2964: unknown; method_2965: unknown; getParam: unknown; method_2966: unknown }[];
    };
    method_2999: () => unknown;
    method_3008: () => {
        method_773: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_229: () => unknown }, arg4: number) => void;
    };
}) => void;
// 780 obf: bootstrap.boz.F
let method_5058: (arg0: {
    method_3067: () => {
        method_3055: () => unknown;
        field_3348: number;
        field_3349: number;
        setPosition: (arg0: number, arg1: number) => void;
        method_3057: () => boolean;
        method_842: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        method_3056: () => { method_240: () => unknown } | { method_243: () => unknown };
    };
    method_2660: (arg0: CoordGrid) => void;
    method_3011: () => unknown;
    method_842: (arg0: Float32Array) => void;
    method_1429: () => number;
    method_1398: () => unknown;
}) => void;
// 780 obf: bootstrap.boz.k
let method_5059: () => void;

// 780 obf: bootstrap.boz.E
let field_6493: {
    // 780 obf: bootstrap._bwp
    field_1459: {
        method_1480: () => number;
        getGraphicsDefaults: () => { method_3801: (arg0: number) => number } | { method_3802: (arg0: number) => number };
    };
    // 780 obf: bootstrap._ib
    field_1427: typeof ConfigProvider;
    // 780 obf: bootstrap._bk
    field_266: {
        field_927: class_104;
    };
    // 780 obf: bootstrap._nv
    field_1461: {
        method_3085: (
            arg0:
                | ((arg0: {
                      method_3067: () => unknown;
                      method_2660: (arg0: unknown) => unknown;
                      method_3011: () => unknown;
                      method_842: (arg0: unknown) => unknown;
                      method_1429: () => unknown;
                      method_1398: () => unknown;
                  }) => undefined)
                | ((arg0: {
                      method_3062: () => unknown;
                      method_3048: () => unknown;
                      method_3012: () => unknown;
                      method_842: (arg0: unknown) => unknown;
                      method_1429: () => unknown;
                      method_1398: () => unknown;
                      method_3006: () => unknown;
                      method_2999: () => unknown;
                      method_3008: () => unknown;
                  }) => undefined)
        ) => void;
    };
    // 780 obf: bootstrap._cmm
    field_1460: {
        method_3086: (arg0: (arg0: PlayerEntity) => undefined) => void;
    };
    // 780 obf: bootstrap._cki
    field_3046: {
        method_765: (
            arg0: number
        ) =>
            | { method_229: () => { method_230: unknown } | { method_236: unknown } }
            | { method_229: () => { method_236: unknown } | { method_230: unknown } };
    };
    // 780 obf: bootstrap._ckq
    field_3047: {
        method_3803: (arg0: {
            method_3067: () => {
                method_3055: unknown;
                field_3348: unknown;
                field_3349: unknown;
                setPosition: unknown;
                method_3057: unknown;
                method_842: unknown;
                method_3056: unknown;
            };
            method_2660: (arg0: CoordGrid) => void;
            method_3011: () => unknown;
            method_842: (arg0: Float32Array) => void;
            method_1429: () => number;
            method_1398: () => unknown;
        }) => void;
    };
};
// 780 obf: bootstrap.boz.n
let field_6494: {
    // 780 obf: bootstrap._bzr
    method_1480: () => number;

    // 780 obf: bootstrap._bzt
    getGraphicsDefaults: () => { method_3801: (arg0: number) => number } | { method_3802: (arg0: number) => number };
};
// 780 obf: bootstrap.boz.f
let field_6495: {
    // 780 obf: bootstrap._elu
    method_1446: (arg0: number, arg1: unknown) => unknown;
};
// 780 obf: bootstrap.boz.u
let field_6496: {
    // 780 obf: bootstrap._lsp
    field_927: {
        method_226: (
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
        method_228: (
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
                | { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void }
                | { method_574: () => void; getHeight: () => number; getWidth: () => number; method_582: () => void }
                | null,
            arg10: boolean
        ) => void;
        method_1217: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
    };
};
// 780 obf: bootstrap.boz.D
let field_6497 = false;
// 780 obf: bootstrap.boz.o
const field_6498 = {
    // 780 obf: bootstrap.boz.x
    x: 0,
    // 780 obf: bootstrap.boz.y
    y: 0
};
// 780 obf: bootstrap.boz.d
const field_6499 = new Float32Array(3);
// 780 obf: bootstrap.boz.i
const field_6500 = mat4.method_22();
// 780 obf: bootstrap.boz.h
const field_6501 = {
    // 780 obf: bootstrap.boz.x
    x: 0,
    // 780 obf: bootstrap.boz.y
    y: 0,
    // 780 obf: bootstrap.boz.w
    w: 0,
    // 780 obf: bootstrap.boz._bwl
    field_1050: 0
};
// 780 obf: bootstrap.boz.e
const field_6502 = new CoordGrid();
// 780 obf: bootstrap.boz.r
const field_6503 = {
    // 780 obf: bootstrap.boz._bwm
    field_4018: new Float32Array(3),
    // 780 obf: bootstrap.boz._bwn
    field_38: mat4.method_22()
} as {
    // 780 obf: bootstrap._bwm
    field_4018: Float32Array;
    // 780 obf: bootstrap._bwn
    field_38: unknown;
    // 780 obf: bootstrap._bwr
    field_4019: {
        method_2138: () => number;
        method_2143: (arg0: {
            field_927: {
                method_226: (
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
                method_228: (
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
                method_1217: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void };
        method_2144: (arg0: {
            field_927: {
                method_226: (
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
                method_228: (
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
                method_1217: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void };
        method_2145: (arg0: {
            field_927: {
                method_226: (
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
                method_228: (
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
                method_1217: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void };
        method_2146: (arg0: {
            field_927: {
                method_226: (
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
                method_228: (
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
                method_1217: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void };
        method_2137: () => number;
        method_773: (arg0: unknown) => string;
        method_2139: () => number;
        method_2140: () => number;
        method_2142: () => number;
        method_2080: () => number;
        method_647: () => number;
    } | null;
    // 780 obf: bootstrap._bws
    field_4020: {
        method_2143: (arg0: {
            field_927: {
                method_226: (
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
                method_228: (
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
                method_1217: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => unknown;
        method_2144: (arg0: {
            field_927: {
                method_226: (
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
                method_228: (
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
                method_1217: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => unknown;
        method_2145: (arg0: {
            field_927: {
                method_226: (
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
                method_228: (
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
                method_1217: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => unknown;
        method_2146: (arg0: {
            field_927: {
                method_226: (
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
                method_228: (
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
                method_1217: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => unknown;
        method_2137: () => number;
        method_773: (arg0: unknown) => string;
        method_2142: () => number;
        method_647: () => number;
    } | null;
    // 780 obf: bootstrap.duration
    duration: number;
    // 780 obf: bootstrap._bwt
    field_4021: number;
    // 780 obf: bootstrap.x
    x: number;
    // 780 obf: bootstrap.y
    y: number;
    // 780 obf: bootstrap._bwv
    field_4022: { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void };
    // 780 obf: bootstrap._bww
    field_4023: { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void };
    // 780 obf: bootstrap._bwy
    field_4024: { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void };
    // 780 obf: bootstrap._bxa
    field_4025: { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void };
    // 780 obf: bootstrap._bxc
    field_4026: number;
    // 780 obf: bootstrap._bxe
    field_4027: unknown;
    // 780 obf: bootstrap._bxg
    field_4028: { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void } | null;
    // 780 obf: bootstrap._bxi
    field_4029: { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void } | null;
    // 780 obf: bootstrap._bxk
    field_4030: { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void } | null;
    // 780 obf: bootstrap._bxm
    field_4031: { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void } | null;
    // 780 obf: bootstrap._bxo
    field_4032: null | undefined;
    // 780 obf: bootstrap._bxq
    field_4033: number;
    // 780 obf: bootstrap._bxr
    field_4034: string | null;
    // 780 obf: bootstrap._bxt
    field_4035: number;
    // 780 obf: bootstrap._bxu
    field_4036: string | null;
    // 780 obf: bootstrap._bxw
    field_4037: number;
    // 780 obf: bootstrap._bxx
    field_4038: number;
    // 780 obf: bootstrap._bxz
    field_4039: number;
    // 780 obf: bootstrap.width
    width: number;
    // 780 obf: bootstrap._byb
    field_4040: number;
    // 780 obf: bootstrap._byd
    field_4041: number;
    // 780 obf: bootstrap._byf
    field_4042: number;
    // 780 obf: bootstrap._byg
    field_4043: number;
    // 780 obf: bootstrap._byh
    field_4044: number;
    // 780 obf: bootstrap._byi
    field_4045: number;
    // 780 obf: bootstrap._byj
    field_4046: number;
    // 780 obf: bootstrap._byl
    field_4047: number;
    // 780 obf: bootstrap._bym
    field_4048: number;
    // 780 obf: bootstrap._byn
    field_4049: number;
    // 780 obf: bootstrap._byp
    field_4050: number;
    // 780 obf: bootstrap._byr
    field_4051: number;
    // 780 obf: bootstrap._byu
    field_4052: number;
    // 780 obf: bootstrap._byv
    field_4053: number;
    // 780 obf: bootstrap._byw
    field_4054: number;
    // 780 obf: bootstrap._byx
    field_4055: number;
    // 780 obf: bootstrap._byy
    field_4056: number;
    // 780 obf: bootstrap._bza
    field_4057: number;
    // 780 obf: bootstrap.alpha
    alpha: number;
    // 780 obf: bootstrap._bzc
    field_4058: number;
};
// 780 obf: bootstrap.boz.t
let field_6504: number | undefined = undefined;
// 780 obf: bootstrap.boz.A
let field_6505: { method_1020: () => number[] }[] = [];
// 780 obf: bootstrap.boz.z
const field_6506 = {
    // 780 obf: bootstrap.boz._bwm
    field_4018: new Float32Array(3),
    // 780 obf: bootstrap.boz._bwn
    field_38: mat4.method_22()
} as {
    // 780 obf: bootstrap._bwm
    field_4018: Float32Array;
    // 780 obf: bootstrap._bwn
    field_38: unknown;
    // 780 obf: bootstrap.x
    x: number;
    // 780 obf: bootstrap.y
    y: number;
    // 780 obf: bootstrap.width
    width: number;
    // 780 obf: bootstrap.rect
    rect: { method_2502: (arg0: { method_1020: () => unknown[] }) => unknown; method_1020: () => number[] };
};
// 780 obf: bootstrap.boz.B
let field_6507: number[] = [];
// 780 obf: bootstrap.boz.y
const field_6508 = 256;
// 780 obf: bootstrap.boz.b
let field_6509 = 0;
// 780 obf: bootstrap.boz.q
const field_6510 = new Array<{
    field_4059: number;
    icon: {
        method_842: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        field_3348: number;
        method_3056: () => { method_240: () => { method_241: unknown; method_242: unknown } } | { method_243: () => unknown };
    };
    method_1707: unknown;
}>(field_6508);

// 780 obf: bootstrap.boz.x
// 780 obf: bootstrap.boz
export class EntityOverlay {
    private constructor() {}

    // 780 obf: bootstrap.boz.v
    // 780 obf: bootstrap.boz._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bwp
        field_1459: {
            method_1480: () => number;
            getGraphicsDefaults: () => { method_3801: (arg0: number) => number } | { method_3802: (arg0: number) => number };
        };
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
        // 780 obf: bootstrap._bk
        field_266: {
            field_927: class_104;
        };
        // 780 obf: bootstrap._nv
        field_1461: {
            method_3085: (
                arg0:
                    | ((arg0: {
                          method_3067: () => unknown;
                          method_2660: (arg0: unknown) => unknown;
                          method_3011: () => unknown;
                          method_842: (arg0: unknown) => unknown;
                          method_1429: () => unknown;
                          method_1398: () => unknown;
                      }) => undefined)
                    | ((arg0: {
                          method_3062: () => unknown;
                          method_3048: () => unknown;
                          method_3012: () => unknown;
                          method_842: (arg0: unknown) => unknown;
                          method_1429: () => unknown;
                          method_1398: () => unknown;
                          method_3006: () => unknown;
                          method_2999: () => unknown;
                          method_3008: () => unknown;
                      }) => undefined)
            ) => void;
        };
        // 780 obf: bootstrap._cmm
        field_1460: {
            method_3086: (arg0: (arg0: PlayerEntity) => undefined) => void;
        };
        // 780 obf: bootstrap._cki
        field_3046: {
            method_765: (
                arg0: number
            ) =>
                | { method_229: () => { method_230: unknown } | { method_236: unknown } }
                | { method_229: () => { method_236: unknown } | { method_230: unknown } };
        };
        // 780 obf: bootstrap._ckq
        field_3047: {
            method_3803: (arg0: {
                method_3067: () => {
                    method_3055: unknown;
                    field_3348: unknown;
                    field_3349: unknown;
                    setPosition: unknown;
                    method_3057: unknown;
                    method_842: unknown;
                    method_3056: unknown;
                };
                method_2660: (arg0: CoordGrid) => void;
                method_3011: () => unknown;
                method_842: (arg0: Float32Array) => void;
                method_1429: () => number;
                method_1398: () => unknown;
            }) => void;
        };
    }): void {
        field_6493 = arg0;
        field_6494 = field_6493.field_1459;
        field_6495 = field_6493.field_1427;
        field_6496 = field_6493.field_266;
    }

    // 780 obf: bootstrap.boz._rn
    static method_567(arg0?: unknown): void {
        if (field_6507.length > 0) {
            field_6507 = [];
        }
        field_6509 = 0;
        (field_6493.field_1461.method_3085 as ((arg0: typeof method_5058) => void) & typeof field_6493.field_1461.method_3085)(method_5058);
    }

    // 780 obf: bootstrap.boz.a
    // 780 obf: bootstrap.boz._ij
    static mainDraw(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
            // 780 obf: bootstrap.w
            w: number;
            // 780 obf: bootstrap._bwl
            field_1050: number;
        }
    ): void {
        field_6501.x = arg2.x;
        field_6501.y = arg2.y;
        field_6501.w = arg2.w;
        field_6501.field_1050 = arg2.field_1050;
        (field_6493.field_1461.method_3085 as ((arg0: typeof method_5056) => void) & typeof field_6493.field_1461.method_3085)(method_5056);
        method_5059();
        (field_6493.field_1460.method_3086 as ((arg0: typeof method_5057) => void) & typeof field_6493.field_1460.method_3086)(method_5057);
        field_6505 = [];
    }
}

// 780 obf: bootstrap.boz.p
method_5056 = (arg0) => {
    const var1 = arg0.method_3062();
    if (var1 === null || var1 === undefined) {
        return;
    }
    method_5057(arg0);
};

// 780 obf: bootstrap.boz.c
const method_5062 = (arg0: {
    method_842: (arg0: Float32Array) => void;
    method_1429: () => number;
    method_1398: () => unknown;
}): boolean => {
    if (field_6497) {
        if (field_6498.y <= 0) {
            return false;
        } else {
            return true;
        }
    }
    arg0.method_842(field_6499);
    field_6499[1] += arg0.method_1429();
    (
        ScreenSpace.method_2844 as ((arg0: typeof field_6499, arg1: unknown) => ReturnType<typeof ScreenSpace.method_2844>) &
            typeof ScreenSpace.method_2844
    )(field_6499, arg0.method_1398());
    if (!ScreenSpace.method_2845(field_6499)) {
        return false;
    }
    field_6498.x = field_6501.x + ((field_6499[0] + 1) * field_6501.w) / 2;
    field_6498.y = field_6501.y + ((field_6499[1] + 1) * field_6501.field_1050) / 2;
    field_6497 = true;
    return true;
};

// 780 obf: bootstrap.boz.C
method_5057 = (arg0) => {
    if (field_6504 === undefined) {
        const var1 = (HardCodedSprites.field_3032.field_3035 as { field_327: number }).field_327;
        if (var1 !== -1) {
            const var2 = field_6493.field_3046.method_765(var1);
            if (var2 !== null) {
                field_6504 =
                    (var2.method_229() as ({ method_230: unknown } | { method_236: unknown }) & { method_230: () => number }).method_230() +
                    (var2.method_229() as ({ method_230: unknown } | { method_236: unknown }) & { method_236: () => number }).method_236();
            }
        }
    }
    field_6497 = false;
    const var3 = field_6494.method_1480();
    method_5065(arg0, var3);
    if (!method_5067(arg0, var3) || !(method_5066 as ((arg0_2: typeof arg0, arg1: number) => boolean) & typeof method_5066)(arg0, var3) || !method_5063(arg0)) {
        return;
    }
};

// 780 obf: bootstrap.boz.j
const method_5063 = (arg0: {
    method_3048: () => boolean;
    method_3012: () => { field_465: { method_240: () => unknown; method_243: () => unknown } }[];
    method_842: (arg0: Float32Array) => void;
    method_1429: () => number;
    method_1398: () => unknown;
}): boolean => {
    if (arg0.method_3048 !== undefined && arg0.method_3048() === true) {
        return true;
    }
    const var1 = arg0.method_3012();
    if (var1 === null) {
        return true;
    }
    if (!method_5062(arg0)) {
        return false;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        if (var1[var2] !== undefined && var1[var2] !== null) {
            field_6498.y -=
                method_5064(
                    var1[var2] as {
                        // 780 obf: bootstrap._cfc
                        field_465: {
                            method_240: () => {
                                method_241: (arg0: unknown) => {
                                    field_1057: number;
                                    field_1058: number;
                                    field_461: unknown;
                                    field_462: unknown;
                                    field_463: unknown;
                                    field_464: unknown;
                                };
                                method_242: () => unknown;
                            };
                            method_243: () => unknown;
                        };
                    },
                    field_6498.x,
                    field_6498.y
                ) + 2;
        }
    }
    return true;
};

// 780 obf: bootstrap.boz.m
const method_5064 = (
    arg0: {
        // 780 obf: bootstrap._cfc
        field_465: {
            method_240: () => {
                method_241: (arg0: unknown) => {
                    field_1057: number;
                    field_1058: number;
                    field_461: unknown;
                    field_462: unknown;
                    field_463: unknown;
                    field_464: unknown;
                };
                method_242: () => unknown;
            };
            method_243: () => unknown;
        };
    },
    arg1: number,
    arg2: number
): number => {
    const var1 = arg0.field_465.method_240();
    const var2 = var1.method_241(arg0.field_465.method_243());

    field_6496.field_927.method_226(
        arg1 - var2.field_1057 / 2,
        arg2 - var2.field_1058,
        var2.field_1057,
        var2.field_1058,
        0xffffffff,
        var2.field_461,
        var2.field_462,
        var2.field_463,
        var2.field_464,
        var1.method_242(),
        false
    );
    return var2.field_1058;
};

// 780 obf: bootstrap.boz.G
const method_5065 = (
    arg0: {
        method_3006: () => {
            method_2975: () => { getID: unknown; method_2964: unknown; method_2965: unknown; getParam: unknown; method_2966: unknown }[];
        };
        method_1429: () => number;
        method_842: (arg0: Float32Array) => void;
        method_1398: () => unknown;
    },
    arg1: number
): void => {
    const var1 = arg0.method_3006().method_2975();
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 === undefined) {
            continue;
        }
        field_6503.field_4019 = null;
        field_6503.field_4020 = null;
        field_6503.duration = 0;
        if ((var3.getID as () => number)() >= 0) {
            if ((var3.method_2964 as () => number)() <= arg1) {
                continue;
            }
            field_6503.field_4019 = field_6495.method_1446(
                Js5ConfigGroup_.field_357.field_327,
                (var3.getID as () => unknown)()
            ) as typeof field_6503.field_4019;
            if (field_6503.field_4019 === null) {
                continue;
            }
            field_6503.duration = (field_6503.field_4019 as { method_2138: () => number }).method_2138();
        }
        if ((var3.method_2965 as () => number)() >= 0) {
            field_6503.field_4020 = field_6495.method_1446(
                Js5ConfigGroup_.field_357.field_327,
                (var3.method_2965 as () => unknown)()
            ) as typeof field_6503.field_4020;
            if (field_6503.field_4020 === null) {
                continue;
            }
        }
        if (field_6503.field_4019 === null || (var3.method_2964 as () => number)() - field_6503.duration > arg1) {
            continue;
        }
        field_6503.field_4021 = arg0.method_1429();
        arg0.method_842(field_6503.field_4018);
        field_6503.field_4018[1] += field_6503.field_4021;
        (
            ScreenSpace.method_2844 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: unknown
            ) => ReturnType<typeof ScreenSpace.method_2844>) &
                typeof ScreenSpace.method_2844
        )(field_6503.field_4018, arg0.method_1398());
        if (!ScreenSpace.method_2845(field_6503.field_4018)) {
            continue;
        }
        field_6503.x = field_6501.x + ((field_6503.field_4018[0] + 1) * field_6501.w) / 2;
        field_6503.y = field_6501.y + ((field_6503.field_4018[1] + 1) * field_6501.field_1050) / 2;
        field_6503.x += (
            field_6494.getGraphicsDefaults() as ({ method_3801: (arg0: number) => number } | { method_3802: (arg0: number) => number }) & {
                method_3801: (arg0: number) => number;
            }
        ).method_3801(var2);
        field_6503.y += (
            field_6494.getGraphicsDefaults() as ({ method_3801: (arg0: number) => number } | { method_3802: (arg0: number) => number }) & {
                method_3802: (arg0: number) => number;
            }
        ).method_3802(var2);
        field_6503.field_4022 = (
            field_6503.field_4019 as {
                method_2143: (arg0: unknown) => {
                    method_574: () => void;
                    getWidth: () => number;
                    getHeight: () => number;
                    method_582: () => void;
                };
            }
        ).method_2143(field_6496);
        if (field_6503.field_4022 !== null) {
            field_6503.field_4022.method_574();
        }
        field_6503.field_4023 = (
            field_6503.field_4019 as {
                method_2144: (arg0: unknown) => {
                    method_574: () => void;
                    getWidth: () => number;
                    getHeight: () => number;
                    method_582: () => void;
                };
            }
        ).method_2144(field_6496);
        if (field_6503.field_4023 !== null) {
            field_6503.field_4023.method_574();
        }
        field_6503.field_4024 = (
            field_6503.field_4019 as {
                method_2145: (arg0: unknown) => {
                    method_574: () => void;
                    getWidth: () => number;
                    getHeight: () => number;
                    method_582: () => void;
                };
            }
        ).method_2145(field_6496);
        if (field_6503.field_4024 !== null) {
            field_6503.field_4024.method_574();
        }
        field_6503.field_4025 = (
            field_6503.field_4019 as {
                method_2146: (arg0: unknown) => {
                    method_574: () => void;
                    getWidth: () => number;
                    getHeight: () => number;
                    method_582: () => void;
                };
            }
        ).method_2146(field_6496);
        if (field_6503.field_4025 !== null) {
            field_6503.field_4025.method_574();
        }
        field_6503.field_4026 = (field_6503.field_4019 as { method_2137: () => number }).method_2137();
        if (field_6503.field_4026 === -1) {
            field_6503.field_4026 = (HardCodedSprites.field_3032.field_3033 as { field_327: number }).field_327;
        }
        field_6503.field_4027 = FontProvider.method_765(field_6503.field_4026);
        field_6503.field_4028 = null;
        field_6503.field_4029 = null;
        field_6503.field_4030 = null;
        field_6503.field_4031 = null;
        field_6503.field_4032 = null;
        if (field_6503.field_4020 !== null) {
            field_6503.field_4028 = (
                field_6503.field_4020 as {
                    method_2143: (
                        arg0: unknown
                    ) => { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void } | null;
                }
            ).method_2143(field_6496);
            if (field_6503.field_4028 !== null) {
                field_6503.field_4028.method_574();
            }
            field_6503.field_4029 = (
                field_6503.field_4020 as {
                    method_2144: (
                        arg0: unknown
                    ) => { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void } | null;
                }
            ).method_2144(field_6496);
            if (field_6503.field_4029 !== null) {
                field_6503.field_4029.method_574();
            }
            field_6503.field_4030 = (
                field_6503.field_4020 as {
                    method_2145: (
                        arg0: unknown
                    ) => { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void } | null;
                }
            ).method_2145(field_6496);
            if (field_6503.field_4030 !== null) {
                field_6503.field_4030.method_574();
            }
            field_6503.field_4031 = (
                field_6503.field_4020 as {
                    method_2146: (
                        arg0: unknown
                    ) => { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void } | null;
                }
            ).method_2146(field_6496);
            if (field_6503.field_4031 !== null) {
                field_6503.field_4031.method_574();
            }
            field_6503.field_4033 = (field_6503.field_4020 as { method_2137: () => number }).method_2137();
            if (field_6503.field_4033 === -1) {
                field_6503.field_4033 = (HardCodedSprites.field_3032.field_3033 as { field_327: number }).field_327;
            }
            field_6503.field_4032 = FontProvider.method_765(field_6503.field_4033) as null | undefined;
        }
        field_6503.field_4034 = null;
        field_6503.field_4035 = 0;
        field_6503.field_4036 = null;
        field_6503.field_4037 = 0;
        if (field_6503.field_4027 !== null) {
            field_6503.field_4034 = (field_6503.field_4019 as { method_773: (arg0: unknown) => string | null }).method_773(
                (var3.getParam as () => unknown)()
            );
            field_6503.field_4035 = (
                FontRenderer.method_246 as ((
                    arg0: string,
                    arg1: {
                        method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    typeof FontRenderer.method_246 as ((
                    arg0: string | null,
                    arg1: {
                        method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    (((
                        arg0: string,
                        arg1: {
                            method_229: () => {
                                method_237: (arg0: unknown) => unknown;
                                method_238: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        }
                    ) => number) &
                        typeof FontRenderer.method_246)
            )(
                field_6503.field_4034,
                field_6503.field_4027 as {
                    method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown };
                }
            );
        }
        if (field_6503.field_4032 != null) {
            field_6503.field_4036 = field_6503.field_4020!.method_773((var3.method_2966 as () => unknown)());
            field_6503.field_4037 = FontRenderer.method_246(field_6503.field_4036, field_6503.field_4032);
        }
        field_6503.field_4038 = 0;
        field_6503.field_4039 = 0;
        if (field_6503.field_4023 !== null) {
            field_6503.field_4038 = Math.ceil(field_6503.field_4035 / field_6503.field_4023.getWidth());
        }
        if (field_6503.field_4029 !== null) {
            field_6503.field_4039 = Math.ceil(field_6503.field_4037 / field_6503.field_4029.getWidth());
        }
        field_6503.width = 0;
        field_6503.field_4040 = field_6503.width;
        if (field_6503.field_4022 !== null) {
            field_6503.width += field_6503.field_4022.getWidth();
        }
        field_6503.width += HitmarkConstants.field_2748;
        field_6503.field_4041 = field_6503.width;
        if (field_6503.field_4024 !== null) {
            field_6503.width += field_6503.field_4024.getWidth();
        }
        field_6503.field_4042 = field_6503.width;
        field_6503.field_4043 = field_6503.width;
        field_6503.field_4043 += field_6503.field_4035 / 2;
        if (field_6503.field_4023 !== null) {
            field_6503.field_4044 = field_6503.field_4023.getWidth() * field_6503.field_4038;
            field_6503.width += field_6503.field_4044;
        } else {
            field_6503.width += field_6503.field_4035;
        }
        field_6503.field_4045 = field_6503.width;
        if (field_6503.field_4025 !== null) {
            field_6503.width += field_6503.field_4025.getWidth();
        }
        field_6503.field_4046 = 0;
        field_6503.field_4047 = 0;
        field_6503.field_4048 = 0;
        field_6503.field_4049 = 0;
        field_6503.field_4050 = 0;
        if (field_6503.field_4020 !== null) {
            field_6503.width += HitmarkConstants.field_2748;
            field_6503.field_4046 = field_6503.width;
            if (field_6503.field_4028 !== null) {
                field_6503.width += field_6503.field_4028.getWidth();
            }
            field_6503.width += HitmarkConstants.field_2748;
            field_6503.field_4047 = field_6503.width;
            if (field_6503.field_4030 !== null) {
                field_6503.width += field_6503.field_4030.getWidth();
            }
            field_6503.field_4048 = field_6503.width;
            field_6503.field_4050 = field_6503.width;
            field_6503.field_4050 += field_6503.field_4037 / 2;
            if (field_6503.field_4029 !== null) {
                field_6503.field_4044 = field_6503.field_4029.getWidth() * field_6503.field_4039;
                field_6503.width += field_6503.field_4044;
            } else {
                field_6503.width += field_6503.field_4037;
            }
            field_6503.field_4049 = field_6503.width;
            if (field_6503.field_4031 !== null) {
                field_6503.width += field_6503.field_4031.getWidth();
            }
        }
        field_6503.field_4051 = (var3.method_2964 as () => number)() - arg1;
        field_6503.field_4052 =
            (field_6503.field_4019 as { method_2139: () => number }).method_2139() -
            ((field_6503.field_4019 as { method_2139: () => number }).method_2139() * field_6503.field_4051) /
                (field_6503.field_4019 as { method_2138: () => number }).method_2138();
        field_6503.field_4053 =
            (field_6503.field_4019 as { method_2140: () => number }).method_2140() +
            ((field_6503.field_4019 as { method_2140: () => number }).method_2140() * field_6503.field_4051) /
                (field_6503.field_4019 as { method_2138: () => number }).method_2138();
        field_6503.field_4054 = field_6503.x - (field_6503.width >> 1) + field_6503.field_4052;
        field_6503.field_4055 = field_6503.y + HitmarkConstants.field_2749 + field_6503.field_4053;
        field_6503.field_4056 =
            field_6503.field_4055 + HitmarkConstants.field_2750 + (field_6503.field_4019 as { method_2142: () => number }).method_2142();
        field_6503.field_4057 = 0;
        if (field_6503.field_4020 !== null) {
            field_6503.field_4057 =
                field_6503.field_4055 +
                HitmarkConstants.field_2750 +
                (field_6503.field_4020 as { method_2142: () => number }).method_2142();
        }
        field_6503.alpha = 255;
        if ((field_6503.field_4019 as { method_2080: () => number }).method_2080() >= 0) {
            field_6503.alpha =
                (field_6503.field_4051 * 255) /
                (field_6503.duration - (field_6503.field_4019 as { method_2080: () => number }).method_2080());
            if (field_6503.alpha > 255) {
                field_6503.alpha = 255;
            }
            if (field_6503.alpha < 0) {
                field_6503.alpha = 0;
            }
        }
        field_6503.field_4058 = field_6503.alpha + 0xffffff00;
        let var4 = 0;
        if (field_6503.field_4022 !== null) {
            var4 = field_6503.field_4022.getWidth();
            field_6496.field_927.method_228(
                field_6503.field_4054 + field_6503.field_4040,
                field_6503.field_4055,
                field_6503.field_4054 + field_6503.field_4040 + var4,
                field_6503.field_4055 + field_6503.field_4022.getHeight(),
                field_6503.field_4058,
                0,
                0,
                1,
                1,
                field_6503.field_4022,
                false
            );
            field_6503.field_4022.method_582();
        }
        if (field_6503.field_4024 !== null) {
            field_6496.field_927.method_228(
                field_6503.field_4054 + field_6503.field_4041,
                var4 > 0 ? field_6503.field_4055 - (field_6503.field_4024.getHeight() / 2 - var4 / 2) : field_6503.field_4055,
                field_6503.field_4054 + field_6503.field_4041 + field_6503.field_4024.getWidth(),
                field_6503.field_4055 + field_6503.field_4024.getHeight(),
                field_6503.field_4058,
                0,
                0,
                1,
                1,
                field_6503.field_4024,
                false
            );
            field_6503.field_4024.method_582();
        }
        if (field_6503.field_4023 !== null) {
            for (let var5 = 0; var5 < field_6503.field_4038; var5++) {
                field_6496.field_927.method_228(
                    field_6503.field_4054 + field_6503.field_4042 + var5 * field_6503.field_4023.getWidth(),
                    var4 > 0 ? field_6503.field_4055 - (field_6503.field_4023.getHeight() / 2 - var4 / 2) : field_6503.field_4055,
                    field_6503.field_4054 + field_6503.field_4042 + (var5 + 1) * field_6503.field_4023.getWidth(),
                    field_6503.field_4055 + field_6503.field_4023.getHeight(),
                    field_6503.field_4058,
                    0,
                    0,
                    1,
                    1,
                    field_6503.field_4023,
                    false
                );
            }
            field_6503.field_4023.method_582();
        }
        if (field_6503.field_4025 !== null) {
            field_6496.field_927.method_228(
                field_6503.field_4054 + field_6503.field_4045,
                var4 > 0 ? field_6503.field_4055 - (field_6503.field_4025.getHeight() / 2 - var4 / 2) : field_6503.field_4055,
                field_6503.field_4054 + field_6503.field_4045 + field_6503.field_4025.getWidth(),
                field_6503.field_4055 + field_6503.field_4025.getHeight(),
                field_6503.field_4058,
                0,
                0,
                1,
                1,
                field_6503.field_4025,
                false
            );
            field_6503.field_4025.method_582();
        }
        if (field_6503.field_4027 !== null) {
            let var6 = 0;
            if (field_6503.field_4022 !== null) {
                var6 = field_6503.field_4055 - field_6503.field_4056;
            }
            (
                FontRenderer.method_239 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {} | undefined,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof FontRenderer.method_239
            )(
                field_6503.field_4034!,
                field_6503.field_4054 + field_6503.field_4043,
                field_6503.field_4056 + var6,
                field_6503.field_4027,
                0,
                TextAlignment.field_458,
                ((field_6503.field_4019 as { method_647: () => number }).method_647() << 8) | field_6503.alpha
            );
        }
        if (field_6503.field_4020 !== null) {
            let var7 = 0;
            if (field_6503.field_4028 !== null) {
                var7 = field_6503.field_4028.getWidth();
                field_6496.field_927.method_228(
                    field_6503.field_4054 + field_6503.field_4046,
                    field_6503.field_4055,
                    field_6503.field_4054 + field_6503.field_4046 + var7,
                    field_6503.field_4055 + field_6503.field_4028.getHeight(),
                    field_6503.field_4058,
                    0,
                    0,
                    1,
                    1,
                    field_6503.field_4028,
                    false
                );
                field_6503.field_4028.method_582();
            }
            if (field_6503.field_4030 !== null) {
                field_6496.field_927.method_228(
                    field_6503.field_4054 + field_6503.field_4047,
                    var7 > 0
                        ? field_6503.field_4055 - (field_6503.field_4030.getHeight() / 2 - field_6503.field_4028!.getHeight() / 2)
                        : field_6503.field_4055,
                    field_6503.field_4054 + field_6503.field_4047 + var7,
                    field_6503.field_4055 + field_6503.field_4030.getHeight(),
                    field_6503.field_4058,
                    0,
                    0,
                    1,
                    1,
                    field_6503.field_4030,
                    false
                );
                field_6503.field_4030.method_582();
            }
            if (field_6503.field_4029 !== null) {
                for (let var8 = 0; var8 < field_6503.field_4039; var8++) {
                    field_6496.field_927.method_228(
                        field_6503.field_4054 + field_6503.field_4048 + var8 * field_6503.field_4029.getWidth(),
                        var7 > 0 ? field_6503.field_4055 - (field_6503.field_4029.getHeight() / 2 - var7 / 2) : field_6503.field_4055,
                        field_6503.field_4054 + field_6503.field_4048 + (var8 + 1) * field_6503.field_4029.getWidth(),
                        field_6503.field_4055 + field_6503.field_4029.getHeight(),
                        field_6503.field_4058,
                        0,
                        0,
                        1,
                        1,
                        field_6503.field_4029,
                        false
                    );
                }
                field_6503.field_4029.method_582();
            }
            if (field_6503.field_4031 !== null) {
                field_6496.field_927.method_228(
                    field_6503.field_4054 + field_6503.field_4049,
                    var7 > 0 ? field_6503.field_4055 - (field_6503.field_4031.getHeight() / 2 - var7 / 2) : field_6503.field_4055,
                    field_6503.field_4054 + field_6503.field_4049 + field_6503.field_4031.getWidth(),
                    field_6503.field_4055 + field_6503.field_4031.getHeight(),
                    field_6503.field_4058,
                    0,
                    0,
                    1,
                    1,
                    field_6503.field_4031,
                    false
                );
                field_6503.field_4031.method_582();
            }
            if (field_6503.field_4032 !== null) {
                let var9 = 0;
                if (field_6503.field_4028 !== null) {
                    var9 = field_6503.field_4055 - field_6503.field_4057;
                }
                (
                    FontRenderer.method_239 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3: undefined,
                        arg4: number,
                        arg5: number,
                        arg6: number
                    ) => void) &
                        typeof FontRenderer.method_239
                )(
                    field_6503.field_4036!,
                    field_6503.field_4054 + field_6503.field_4050,
                    field_6503.field_4057 - var9,
                    field_6503.field_4032,
                    0,
                    TextAlignment.field_458,
                    ((field_6503.field_4020 as { method_647: () => number }).method_647() << 8) | field_6503.alpha
                );
            }
        }
    }
};

// 780 obf: bootstrap.boz.g
const method_5066 = (arg0: PlayerEntity, arg1: number): boolean => {
    let var1: number;

    if (!arg0.method_3006().method_2978()) {
        return true;
    }
    const var2 = arg0.method_3006().method_2976();
    if (!var2[0]) {
        return true;
    }
    if (!method_5062(arg0)) {
        return false;
    }
    for (let var3 = 0; var3 < var2.length; var3++) {
        if (var2[var3] === undefined) {
            return true;
        }
        const var4 = (var2 as { method_382: () => unknown }[])[var3].method_382();
        const var5 = (var4 as { method_1099: () => class_117 }).method_1099();
        let var6: {
            // 780 obf: bootstrap._juh
            method_574: () => void;

            // 780 obf: bootstrap._egg
            getHeight: () => number;

            // 780 obf: bootstrap._ege
            getWidth: () => number;

            // 780 obf: bootstrap._juj
            method_582: () => void;
        } | null = null;
        let var7: {
            // 780 obf: bootstrap._juh
            method_574: () => void;

            // 780 obf: bootstrap._egg
            getHeight: () => number;

            // 780 obf: bootstrap._ege
            getWidth: () => number;

            // 780 obf: bootstrap._juj
            method_582: () => void;
        } | null = null;
        if (arg0.method_2999()) {
            var6 = (
                var5 as {
                    method_2086: (arg0: {
                        // 780 obf: bootstrap._lsp
                        field_927: {
                            method_226: (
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
                            method_228: (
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
                                    | { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void }
                                    | { method_574: () => void; getHeight: () => number; getWidth: () => number; method_582: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1217: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => {
                        // 780 obf: bootstrap._juh
                        method_574: () => void;

                        // 780 obf: bootstrap._egg
                        getHeight: () => number;

                        // 780 obf: bootstrap._ege
                        getWidth: () => number;

                        // 780 obf: bootstrap._juj
                        method_582: () => void;
                    } | null;
                }
            ).method_2086(field_6496);
            if (var6 !== null && var6 !== undefined) {
                var6.method_574();
            }
            var7 = (
                var5 as {
                    method_2085: (arg0: {
                        // 780 obf: bootstrap._lsp
                        field_927: {
                            method_226: (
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
                            method_228: (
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
                                    | { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void }
                                    | { method_574: () => void; getHeight: () => number; getWidth: () => number; method_582: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1217: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => {
                        // 780 obf: bootstrap._juh
                        method_574: () => void;

                        // 780 obf: bootstrap._egg
                        getHeight: () => number;

                        // 780 obf: bootstrap._ege
                        getWidth: () => number;

                        // 780 obf: bootstrap._juj
                        method_582: () => void;
                    } | null;
                }
            ).method_2085(field_6496);
            if (var7 !== null && var7 !== undefined) {
                var7.method_574();
            }
        } else {
            var6 = (
                var5 as {
                    method_2084: (arg0: {
                        // 780 obf: bootstrap._lsp
                        field_927: {
                            method_226: (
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
                            method_228: (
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
                                    | { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void }
                                    | { method_574: () => void; getHeight: () => number; getWidth: () => number; method_582: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1217: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => {
                        // 780 obf: bootstrap._juh
                        method_574: () => void;

                        // 780 obf: bootstrap._egg
                        getHeight: () => number;

                        // 780 obf: bootstrap._ege
                        getWidth: () => number;

                        // 780 obf: bootstrap._juj
                        method_582: () => void;
                    } | null;
                }
            ).method_2084(field_6496);
            if (var6 !== null && var6 !== undefined) {
                var6.method_574();
            }
            var7 = (
                var5 as {
                    method_2083: (arg0: {
                        // 780 obf: bootstrap._lsp
                        field_927: {
                            method_226: (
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
                            method_228: (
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
                                    | { method_574: () => void; getWidth: () => number; getHeight: () => number; method_582: () => void }
                                    | { method_574: () => void; getHeight: () => number; getWidth: () => number; method_582: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1217: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => {
                        // 780 obf: bootstrap._juh
                        method_574: () => void;

                        // 780 obf: bootstrap._egg
                        getHeight: () => number;

                        // 780 obf: bootstrap._ege
                        getWidth: () => number;

                        // 780 obf: bootstrap._juj
                        method_582: () => void;
                    } | null;
                }
            ).method_2083(field_6496);
            if (var7 !== null && var7 !== undefined) {
                var7.method_574();
            }
        }
        if (var6 === null || var7 === null) {
            continue;
        }
        let var8 = 255;
        let var9 = 0xffffffff;
        const var10 = arg1 - (var4 as { method_2970: () => number }).method_2970();

        const var11 = (var7.getWidth() * (var4 as { method_2972: () => number }).method_2972()) / 255;
        if ((var4 as { method_2138: () => number }).method_2138() > var10) {
            const var12 = var5.method_2081() === 0 ? 0 : Math.floor(var10 / var5.method_2081()) * var5.method_2081();
            const var13 = (var7.getWidth() * (var4 as { method_2971: () => number }).method_2971()) / 255;
            var1 = var13 + ((var11 - var13) * var12) / (var4 as { method_2138: () => number }).method_2138();
        } else {
            var1 = var11;
            const var14 =
                (var4 as { method_2138: () => number }).method_2138() + (var5 as { method_2082: () => number }).method_2082() - var10;
            if (var5.method_2080() >= 0) {
                var8 = (var14 * 256) / ((var5 as { method_2082: () => number }).method_2082() - var5.method_2080());
                if (var8 > 255) {
                    var8 = 255;
                }
                if (var8 < 0) {
                    var8 = 0;
                }
                var9 = var8 + 0xffffff00;
            }
        }
        if ((var4 as { method_2972: () => number }).method_2972() > 0 && var1 < 2) {
            var1 = 2;
        }
        const var15 = var6.getHeight();
        const var16 = field_6498.x - var6.getWidth() / 2;
        field_6498.y -= var15;
        field_6496.field_927.method_228(
            var16,
            field_6498.y,
            var16 + var6.getWidth(),
            field_6498.y + var6.getHeight(),
            var9,
            0,
            0,
            1,
            1,
            var6,
            false
        );
        var6.method_582();
        field_6496.field_927.method_228(var16, field_6498.y, var16 + var1, field_6498.y + var7.getHeight(), var9, 0, 0, 1, 1, var7, false);
        var7.method_582();
        field_6498.y -= class_12.field_2735;
    }
    return true;
};

// 780 obf: bootstrap.boz.s
const method_5067 = (
    arg0: {
        method_3008: () => {
            method_773: () => string;
            mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_229: () => unknown }, arg4: number) => void;
        };
        method_842: (arg0: Float32Array) => void;
        method_1429: () => number;
        method_1398: () => unknown;
    },
    arg1: number
): boolean => {
    if (!method_5062(arg0)) {
        return false;
    }
    const var1 = arg0.method_3008();
    if (field_6504 !== undefined) {
        field_6498.y -= field_6504 + 2;
    }
    if (var1 === undefined) {
        return true;
    }
    const var2 = (HardCodedSprites.field_3032.field_3035 as { field_327: number }).field_327;
    if (var2 === -1) {
        return true;
    }
    const var3 = field_6493.field_3046.method_765(var2);
    if (var3 === null) {
        return true;
    }
    field_6506.x = field_6498.x;
    field_6506.y = field_6498.y + 4;
    field_6506.width =
        (FontRenderer.method_246 as ((arg0: string, arg1: typeof var3, arg2: null) => number) & typeof FontRenderer.method_246)(
            var1.method_773(),
            var3,
            null
        ) / 2;
    (field_6506.rect as { method_2502: (arg0: { method_1020: () => unknown[] }) => unknown; method_1020: () => number[] } | Rect) = (
        Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
    )({
        minPoint: [
            field_6506.x - field_6506.width,
            field_6506.y -
                (var3.method_229() as ({ method_230: unknown } | { method_236: unknown }) & { method_236: () => number }).method_236()
        ],
        maxPoint: [
            field_6506.x + field_6506.width,
            field_6506.y +
                (var3.method_229() as ({ method_230: unknown } | { method_236: unknown }) & { method_230: () => number }).method_230()
        ]
    });
    let var4 = true;
    while (var4) {
        var4 = false;
        for (let var5 = 0; var5 < field_6505.length; var5++) {
            if (field_6506.rect.method_2502(field_6505[var5])) {
                field_6506.y =
                    field_6505[var5].method_1020()[1] +
                    (var3.method_229() as ({ method_230: unknown } | { method_236: unknown }) & { method_236: () => number }).method_236() +
                    2;
                (field_6506.rect as
                    { method_2502: (arg0: { method_1020: () => unknown[] }) => unknown; method_1020: () => number[] } | Rect) = (
                    Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
                )({
                    minPoint: [
                        field_6506.x - field_6506.width,
                        field_6506.y -
                            (
                                var3.method_229() as ({ method_230: unknown } | { method_236: unknown }) & { method_236: () => number }
                            ).method_236()
                    ],
                    maxPoint: [
                        field_6506.x + field_6506.width,
                        field_6506.y +
                            (
                                var3.method_229() as ({ method_230: unknown } | { method_236: unknown }) & { method_230: () => number }
                            ).method_230()
                    ]
                });
                if (field_6506.y > field_6501.y + field_6501.field_1050) {
                    return true;
                }
                var4 = true;
            }
        }
    }
    field_6505[field_6505.length] = field_6506.rect;
    var1.mainDraw(
        field_6506.x,
        field_6506.y -
            (var3.method_229() as ({ method_230: unknown } | { method_236: unknown }) & { method_236: () => number }).method_236(),
        field_6506.width,
        var3,
        arg1
    );
    return true;
};

// 780 obf: bootstrap.boz.F
method_5058 = (arg0) => {
    field_6497 = false;
    if (!method_5062(arg0)) {
        return;
    }
    const var1 = arg0.method_3067();
    if (var1 === undefined || !var1.method_3055()) {
        return;
    }
    arg0.method_2660(field_6502);
    const var2 = field_6502.pack();
    if (field_6507[var2] === undefined) {
        field_6507[var2] = 1;
    } else {
        field_6507[var2]++;
    }
    const var3 =
        1 +
        field_6498.x +
        var1.field_3348 * Math.floor((field_6507[var2] - 1) / 4) +
        (var1.field_3349 * Math.floor((field_6507[var2] - 1) / 4) - 1);
    const var4 =
        1 + field_6498.y + var1.field_3348 * ((field_6507[var2] - 1) % 4) + (var1.field_3349 * Math.floor((field_6507[var2] - 1) % 4) - 1);
    var1.setPosition(var3, var4);
    (field_6510[field_6509++] as
        | {
              field_4059: number;
              icon: {
                  method_842: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  field_3348: number;
                  method_3056: () => { method_240: () => { method_241: unknown; method_242: unknown } } | { method_243: () => unknown };
              };
              method_1707: unknown;
          }
        | {
              icon: {
                  method_3055: () => unknown;
                  field_3348: number;
                  field_3349: number;
                  setPosition: (arg0: number, arg1: number) => void;
                  method_3057: () => unknown;
                  method_842: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  method_3056: () => { method_240: () => unknown } | { method_243: () => unknown };
              };
              field_4059: number;
              method_1707: unknown;
          }) = {
        icon: var1,
        field_4059: var2,
        method_1707: arg0.method_3011()
    };
    if (var1.method_3057()) {
        field_6493.field_3047.method_3803(arg0);
    }
};

// 780 obf: bootstrap.boz.k
method_5059 = (): void => {
    for (let var1 = 0; var1 < field_6509; var1++) {
        const var2 = field_6510[var1].field_4059;
        const var3 = field_6510[var1].icon;
        if (field_6507[var2] === undefined || field_6507[var2] <= 1) {
            continue;
        }
        if (!field_6510[var1].method_1707) {
            field_6496.field_927.method_1217(
                (var3.method_842() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: number }).x - 1,
                (var3.method_842() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: number }).y - 1,
                var3.field_3348 + 2,
                var3.field_3348 + 2,
                0xffff00ff,
                true
            );
        }
        const var4 = (
            var3.method_3056() as ({ method_240: () => { method_241: unknown; method_242: unknown } } | { method_243: () => unknown }) & {
                method_240: () => SpriteAtlasManager;
            }
        ).method_240();
        const var5 = (var4 as { method_241: (arg0: unknown) => unknown }).method_241(
            (
                var3.method_3056() as (
                    { method_240: () => { method_241: unknown; method_242: unknown } } | { method_243: () => unknown }
                ) & { method_243: () => unknown }
            ).method_243()
        );
        field_6496.field_927.method_226(
            (var3.method_842() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: unknown }).x,
            (var3.method_842() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: unknown }).y,
            var3.field_3348,
            var3.field_3348,
            0xffffffff,
            (var5 as { field_461: unknown }).field_461,
            (var5 as { field_462: unknown }).field_462,
            (var5 as { field_463: unknown }).field_463,
            (var5 as { field_464: unknown }).field_464,
            (var4 as { method_242: () => unknown }).method_242(),
            false
        );
    }
};
