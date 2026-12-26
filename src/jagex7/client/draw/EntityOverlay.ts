import type { ConfigProvider } from '../config/ConfigProvider';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_9 } from '../../unidentified/class_9';
import type { class_131 } from '../../unidentified/class_131';
import type { class_73 } from '../../unidentified/class_73';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { HitmarkConstants } from '../../game/runetek5/config/hitmarktype/HitmarkConstants';
import { ScreenSpace } from '../../game/runetek5/scene/ScreenSpace';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { mat4 } from '../../glMatrix/mat4';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { Rect } from '../../math/primitives/Rect';
import { class_40 } from '../../unidentified/class_40';
import { FontProvider } from './FontProvider';
import { HardCodedSprites } from './HardCodedSprites';

// 789 obf: bootstrap.xu.o
let method_5083: (arg0: {
    method_3610: () => unknown;
    method_1792: () => boolean;
    method_1743: () => { field_855: class_73 }[];
    method_573: (arg0: Float32Array) => void;
    method_1429: () => number;
    method_1397: () => unknown;
    method_1734: () => {
        method_1496: () => { getID: unknown; method_1483: unknown; method_1484: unknown; getParam: unknown; method_1485: unknown }[];
    };
    method_1727: () => unknown;
    method_1736: () => {
        method_931: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_813: () => unknown }, arg4: number) => void;
    };
}) => void;
// 789 obf: bootstrap.xu.C
let method_5084: (arg0: {
    method_1792: () => boolean;
    method_1743: () => { field_855: class_73 }[];
    method_573: (arg0: Float32Array) => void;
    method_1429: () => number;
    method_1397: () => unknown;
    method_1734: () => {
        method_1496: () => { getID: unknown; method_1483: unknown; method_1484: unknown; getParam: unknown; method_1485: unknown }[];
    };
    method_1727: () => unknown;
    method_1736: () => {
        method_931: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_813: () => unknown }, arg4: number) => void;
    };
}) => void;
// 789 obf: bootstrap.xu.F
let method_5085: (arg0: {
    method_3804: () => {
        method_3801: () => unknown;
        field_4064: number;
        field_4065: number;
        setPosition: (arg0: number, arg1: number) => void;
        method_3803: () => boolean;
        method_573: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        method_3802: () => { method_824: () => unknown } | { method_249: () => unknown };
    };
    method_1756: (arg0: CoordGrid) => void;
    method_1741: () => unknown;
    method_573: (arg0: Float32Array) => void;
    method_1429: () => number;
    method_1397: () => unknown;
}) => void;
// 789 obf: bootstrap.xu.k
let method_5086: () => void;

// 789 obf: bootstrap.xu.v
let field_6417: {
    // 789 obf: bootstrap._bxb
    field_1482: {
        method_1492: () => number;
        getGraphicsDefaults: () => { method_2780: (arg0: number) => number } | { method_2781: (arg0: number) => number };
    };
    // 789 obf: bootstrap._ih
    field_1523: typeof ConfigProvider;
    // 789 obf: bootstrap._bj
    field_259: {
        field_928: class_131;
    };
    // 789 obf: bootstrap._oc
    field_1662: {
        method_3590: (
            arg0:
                | ((arg0: {
                      method_3804: () => unknown;
                      method_1756: (arg0: unknown) => unknown;
                      method_1741: () => unknown;
                      method_573: (arg0: unknown) => unknown;
                      method_1429: () => unknown;
                      method_1397: () => unknown;
                  }) => undefined)
                | ((arg0: {
                      method_3610: () => unknown;
                      method_1792: () => unknown;
                      method_1743: () => unknown;
                      method_573: (arg0: unknown) => unknown;
                      method_1429: () => unknown;
                      method_1397: () => unknown;
                      method_1734: () => unknown;
                      method_1727: () => unknown;
                      method_1736: () => unknown;
                  }) => undefined)
        ) => void;
    };
    // 789 obf: bootstrap._cms
    field_1663: {
        method_3591: (arg0: (arg0: PlayerEntity) => undefined) => void;
    };
    // 789 obf: bootstrap._ckp
    field_1964: {
        method_924: (
            arg0: number
        ) =>
            | { method_813: () => { method_814: unknown } | { method_820: unknown } }
            | { method_813: () => { method_820: unknown } | { method_814: unknown } };
    };
    // 789 obf: bootstrap._cmv
    field_3076: {
        method_3805: (arg0: {
            method_3804: () => {
                method_3801: unknown;
                field_4064: unknown;
                field_4065: unknown;
                setPosition: unknown;
                method_3803: unknown;
                method_573: unknown;
                method_3802: unknown;
            };
            method_1756: (arg0: CoordGrid) => void;
            method_1741: () => unknown;
            method_573: (arg0: Float32Array) => void;
            method_1429: () => number;
            method_1397: () => unknown;
        }) => void;
    };
};
// 789 obf: bootstrap.xu.d
let field_6418: {
    // 789 obf: bootstrap._cab
    method_1492: () => number;

    // 789 obf: bootstrap._cac
    getGraphicsDefaults: () => { method_2780: (arg0: number) => number } | { method_2781: (arg0: number) => number };
};
// 789 obf: bootstrap.xu.b
let field_6419: {
    // 789 obf: bootstrap._enp
    method_1493: (arg0: number, arg1: unknown) => unknown;
};
// 789 obf: bootstrap.xu.t
let field_6420: {
    // 789 obf: bootstrap._lxa
    field_928: {
        method_810: (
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
        method_812: (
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
                | { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void }
                | { method_166: () => void; getHeight: () => number; getWidth: () => number; method_167: () => void }
                | null,
            arg10: boolean
        ) => void;
        method_1191: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
    };
};
// 789 obf: bootstrap.xu.D
let field_6421 = false;
// 789 obf: bootstrap.xu.n
const field_6422 = {
    // 789 obf: bootstrap.xu.x
    x: 0,
    // 789 obf: bootstrap.xu.y
    y: 0
};
// 789 obf: bootstrap.xu.e
const field_6423 = new Float32Array(3);
// 789 obf: bootstrap.xu.i
const field_6424 = mat4.method_369();
// 789 obf: bootstrap.xu.h
const field_6425 = {
    // 789 obf: bootstrap.xu.x
    x: 0,
    // 789 obf: bootstrap.xu.y
    y: 0,
    // 789 obf: bootstrap.xu.w
    w: 0,
    // 789 obf: bootstrap.xu._bww
    field_218: 0
};
// 789 obf: bootstrap.xu.f
const field_6426 = new CoordGrid();
// 789 obf: bootstrap.xu.r
const field_6427 = {
    // 789 obf: bootstrap.xu._bwx
    field_4066: new Float32Array(3),
    // 789 obf: bootstrap.xu._bwz
    field_557: mat4.method_369()
} as {
    // 789 obf: bootstrap._bwx
    field_4066: Float32Array;
    // 789 obf: bootstrap._bwz
    field_557: unknown;
    // 789 obf: bootstrap._bxc
    field_4067: {
        method_1489: () => number;
        method_2666: (arg0: {
            field_928: {
                method_810: (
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
                method_812: (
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
                method_1191: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void };
        method_2667: (arg0: {
            field_928: {
                method_810: (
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
                method_812: (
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
                method_1191: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void };
        method_2668: (arg0: {
            field_928: {
                method_810: (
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
                method_812: (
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
                method_1191: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void };
        method_2669: (arg0: {
            field_928: {
                method_810: (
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
                method_812: (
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
                method_1191: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void };
        method_2661: () => number;
        method_931: (arg0: unknown) => string;
        method_2662: () => number;
        method_2663: () => number;
        method_2665: () => number;
        method_2664: () => number;
        method_628: () => number;
    } | null;
    // 789 obf: bootstrap._bxe
    field_4068: {
        method_2666: (arg0: {
            field_928: {
                method_810: (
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
                method_812: (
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
                method_1191: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => unknown;
        method_2667: (arg0: {
            field_928: {
                method_810: (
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
                method_812: (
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
                method_1191: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => unknown;
        method_2668: (arg0: {
            field_928: {
                method_810: (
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
                method_812: (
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
                method_1191: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => unknown;
        method_2669: (arg0: {
            field_928: {
                method_810: (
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
                method_812: (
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
                method_1191: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
            };
        }) => unknown;
        method_2661: () => number;
        method_931: (arg0: unknown) => string;
        method_2665: () => number;
        method_628: () => number;
    } | null;
    // 789 obf: bootstrap.duration
    duration: number;
    // 789 obf: bootstrap._bxg
    field_4069: number;
    // 789 obf: bootstrap.x
    x: number;
    // 789 obf: bootstrap.y
    y: number;
    // 789 obf: bootstrap._bxi
    field_4070: { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void };
    // 789 obf: bootstrap._bxj
    field_4071: { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void };
    // 789 obf: bootstrap._bxk
    field_4072: { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void };
    // 789 obf: bootstrap._bxm
    field_4073: { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void };
    // 789 obf: bootstrap._bxn
    field_4074: number;
    // 789 obf: bootstrap._bxo
    field_4075: unknown;
    // 789 obf: bootstrap._bxp
    field_4076: { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void } | null;
    // 789 obf: bootstrap._bxq
    field_4077: { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void } | null;
    // 789 obf: bootstrap._bxs
    field_4078: { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void } | null;
    // 789 obf: bootstrap._bxt
    field_4079: { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void } | null;
    // 789 obf: bootstrap._bxv
    field_4080: null | undefined;
    // 789 obf: bootstrap._bxw
    field_4081: number;
    // 789 obf: bootstrap._bxy
    field_4082: string | null;
    // 789 obf: bootstrap._bya
    field_4083: number;
    // 789 obf: bootstrap._byc
    field_4084: string | null;
    // 789 obf: bootstrap._bye
    field_4085: number;
    // 789 obf: bootstrap._byf
    field_4086: number;
    // 789 obf: bootstrap._byh
    field_4087: number;
    // 789 obf: bootstrap.width
    width: number;
    // 789 obf: bootstrap._byi
    field_4088: number;
    // 789 obf: bootstrap._byj
    field_4089: number;
    // 789 obf: bootstrap._byk
    field_4090: number;
    // 789 obf: bootstrap._byl
    field_4091: number;
    // 789 obf: bootstrap._byn
    field_4092: number;
    // 789 obf: bootstrap._byp
    field_4093: number;
    // 789 obf: bootstrap._byq
    field_4094: number;
    // 789 obf: bootstrap._bys
    field_4095: number;
    // 789 obf: bootstrap._byt
    field_4096: number;
    // 789 obf: bootstrap._byv
    field_4097: number;
    // 789 obf: bootstrap._byx
    field_4098: number;
    // 789 obf: bootstrap._byz
    field_4099: number;
    // 789 obf: bootstrap._bzd
    field_4100: number;
    // 789 obf: bootstrap._bzf
    field_4101: number;
    // 789 obf: bootstrap._bzg
    field_4102: number;
    // 789 obf: bootstrap._bzh
    field_4103: number;
    // 789 obf: bootstrap._bzi
    field_4104: number;
    // 789 obf: bootstrap._bzk
    field_4105: number;
    // 789 obf: bootstrap.alpha
    alpha: number;
    // 789 obf: bootstrap._bzm
    field_4106: number;
};
// 789 obf: bootstrap.xu.H
let field_6428: number | undefined = undefined;
// 789 obf: bootstrap.xu.A
let field_6429: { method_522: () => number[] }[] = [];
// 789 obf: bootstrap.xu.z
const field_6430 = {
    // 789 obf: bootstrap.xu._bwx
    field_4066: new Float32Array(3),
    // 789 obf: bootstrap.xu._bwz
    field_557: mat4.method_369()
} as {
    // 789 obf: bootstrap._bwx
    field_4066: Float32Array;
    // 789 obf: bootstrap._bwz
    field_557: unknown;
    // 789 obf: bootstrap.x
    x: number;
    // 789 obf: bootstrap.y
    y: number;
    // 789 obf: bootstrap.width
    width: number;
    // 789 obf: bootstrap.rect
    rect: { method_1896: (arg0: { method_522: () => unknown[] }) => unknown; method_522: () => number[] };
};
// 789 obf: bootstrap.xu.B
let field_6431: number[] = [];
// 789 obf: bootstrap.xu.y
const field_6432 = 256;
// 789 obf: bootstrap.xu.a
let field_6433 = 0;
// 789 obf: bootstrap.xu.q
const field_6434 = new Array<{
    field_4107: number;
    icon: {
        method_573: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        field_4064: number;
        method_3802: () => { method_824: () => { method_237: unknown; method_195: unknown } } | { method_249: () => unknown };
    };
    method_2578: unknown;
}>(field_6432);

// 789 obf: bootstrap.xu.x
// 789 obf: bootstrap.xu
export class EntityOverlay {
    private constructor() {}

    // 789 obf: bootstrap.xu.u
    // 789 obf: bootstrap.xu._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bxb
        field_1482: {
            method_1492: () => number;
            getGraphicsDefaults: () => { method_2780: (arg0: number) => number } | { method_2781: (arg0: number) => number };
        };
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
        // 789 obf: bootstrap._bj
        field_259: {
            field_928: class_131;
        };
        // 789 obf: bootstrap._oc
        field_1662: {
            method_3590: (
                arg0:
                    | ((arg0: {
                          method_3804: () => unknown;
                          method_1756: (arg0: unknown) => unknown;
                          method_1741: () => unknown;
                          method_573: (arg0: unknown) => unknown;
                          method_1429: () => unknown;
                          method_1397: () => unknown;
                      }) => undefined)
                    | ((arg0: {
                          method_3610: () => unknown;
                          method_1792: () => unknown;
                          method_1743: () => unknown;
                          method_573: (arg0: unknown) => unknown;
                          method_1429: () => unknown;
                          method_1397: () => unknown;
                          method_1734: () => unknown;
                          method_1727: () => unknown;
                          method_1736: () => unknown;
                      }) => undefined)
            ) => void;
        };
        // 789 obf: bootstrap._cms
        field_1663: {
            method_3591: (arg0: (arg0: PlayerEntity) => undefined) => void;
        };
        // 789 obf: bootstrap._ckp
        field_1964: {
            method_924: (
                arg0: number
            ) =>
                | { method_813: () => { method_814: unknown } | { method_820: unknown } }
                | { method_813: () => { method_820: unknown } | { method_814: unknown } };
        };
        // 789 obf: bootstrap._cmv
        field_3076: {
            method_3805: (arg0: {
                method_3804: () => {
                    method_3801: unknown;
                    field_4064: unknown;
                    field_4065: unknown;
                    setPosition: unknown;
                    method_3803: unknown;
                    method_573: unknown;
                    method_3802: unknown;
                };
                method_1756: (arg0: CoordGrid) => void;
                method_1741: () => unknown;
                method_573: (arg0: Float32Array) => void;
                method_1429: () => number;
                method_1397: () => unknown;
            }) => void;
        };
    }): void {
        field_6417 = arg0;
        field_6418 = field_6417.field_1482;
        field_6419 = field_6417.field_1523;
        field_6420 = field_6417.field_259;
    }

    // 789 obf: bootstrap.xu._rm
    static method_142(arg0?: unknown): void {
        if (field_6431.length > 0) {
            field_6431 = [];
        }
        field_6433 = 0;
        (field_6417.field_1662.method_3590 as ((arg0: typeof method_5085) => void) & typeof field_6417.field_1662.method_3590)(method_5085);
    }

    // 789 obf: bootstrap.xu.E
    // 789 obf: bootstrap.xu._it
    static mainDraw(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
            // 789 obf: bootstrap.w
            w: number;
            // 789 obf: bootstrap._bww
            field_218: number;
        }
    ): void {
        field_6425.x = arg2.x;
        field_6425.y = arg2.y;
        field_6425.w = arg2.w;
        field_6425.field_218 = arg2.field_218;
        (field_6417.field_1662.method_3590 as ((arg0: typeof method_5083) => void) & typeof field_6417.field_1662.method_3590)(method_5083);
        method_5086();
        (field_6417.field_1663.method_3591 as ((arg0: typeof method_5084) => void) & typeof field_6417.field_1663.method_3591)(method_5084);
        field_6429 = [];
    }
}

// 789 obf: bootstrap.xu.o
method_5083 = (arg0) => {
    const var1 = arg0.method_3610();
    if (var1 === null || var1 === undefined) {
        return;
    }
    method_5084(arg0);
};

// 789 obf: bootstrap.xu.c
const method_5089 = (arg0: {
    method_573: (arg0: Float32Array) => void;
    method_1429: () => number;
    method_1397: () => unknown;
}): boolean => {
    if (field_6421) {
        if (field_6422.y <= 0) {
            return false;
        } else {
            return true;
        }
    }
    arg0.method_573(field_6423);
    field_6423[1] += arg0.method_1429();
    (
        ScreenSpace.method_1835 as ((arg0: typeof field_6423, arg1: unknown) => ReturnType<typeof ScreenSpace.method_1835>) &
            typeof ScreenSpace.method_1835
    )(field_6423, arg0.method_1397());
    if (!ScreenSpace.method_1836(field_6423)) {
        return false;
    }
    field_6422.x = field_6425.x + ((field_6423[0] + 1) * field_6425.w) / 2;
    field_6422.y = field_6425.y + ((field_6423[1] + 1) * field_6425.field_218) / 2;
    field_6421 = true;
    return true;
};

// 789 obf: bootstrap.xu.C
method_5084 = (arg0) => {
    if (field_6428 === undefined) {
        const var1 = (HardCodedSprites.field_1498.field_1501 as { field_480: number }).field_480;
        if (var1 !== -1) {
            const var2 = field_6417.field_1964.method_924(var1);
            if (var2 !== null) {
                field_6428 =
                    (var2.method_813() as ({ method_814: unknown } | { method_820: unknown }) & { method_814: () => number }).method_814() +
                    (var2.method_813() as ({ method_814: unknown } | { method_820: unknown }) & { method_820: () => number }).method_820();
            }
        }
    }
    field_6421 = false;
    const var3 = field_6418.method_1492();
    method_5092(arg0, var3);
    if (!method_5094(arg0, var3) || !(method_5093 as ((arg0_2: typeof arg0, arg1: number) => boolean) & typeof method_5093)(arg0, var3) || !method_5090(arg0)) {
        return;
    }
};

// 789 obf: bootstrap.xu.j
const method_5090 = (arg0: {
    method_1792: () => boolean;
    method_1743: () => { field_855: { method_824: () => unknown; method_249: () => unknown } }[];
    method_573: (arg0: Float32Array) => void;
    method_1429: () => number;
    method_1397: () => unknown;
}): boolean => {
    if (arg0.method_1792 !== undefined && arg0.method_1792() === true) {
        return true;
    }
    const var1 = arg0.method_1743();
    if (var1 === null) {
        return true;
    }
    if (!method_5089(arg0)) {
        return false;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        if (var1[var2] !== undefined && var1[var2] !== null) {
            field_6422.y -=
                method_5091(
                    var1[var2] as {
                        // 789 obf: bootstrap._cfh
                        field_855: {
                            method_824: () => {
                                method_237: (arg0: unknown) => {
                                    field_317: number;
                                    field_318: number;
                                    field_319: unknown;
                                    field_321: unknown;
                                    field_320: unknown;
                                    field_322: unknown;
                                };
                                method_195: () => unknown;
                            };
                            method_249: () => unknown;
                        };
                    },
                    field_6422.x,
                    field_6422.y
                ) + 2;
        }
    }
    return true;
};

// 789 obf: bootstrap.xu.m
const method_5091 = (
    arg0: {
        // 789 obf: bootstrap._cfh
        field_855: {
            method_824: () => {
                method_237: (arg0: unknown) => {
                    field_317: number;
                    field_318: number;
                    field_319: unknown;
                    field_321: unknown;
                    field_320: unknown;
                    field_322: unknown;
                };
                method_195: () => unknown;
            };
            method_249: () => unknown;
        };
    },
    arg1: number,
    arg2: number
): number => {
    const var1 = arg0.field_855.method_824();
    const var2 = var1.method_237(arg0.field_855.method_249());

    field_6420.field_928.method_810(
        arg1 - var2.field_317 / 2,
        arg2 - var2.field_318,
        var2.field_317,
        var2.field_318,
        0xffffffff,
        var2.field_319,
        var2.field_321,
        var2.field_320,
        var2.field_322,
        var1.method_195(),
        false
    );
    return var2.field_318;
};

// 789 obf: bootstrap.xu.G
const method_5092 = (
    arg0: {
        method_1734: () => {
            method_1496: () => { getID: unknown; method_1483: unknown; method_1484: unknown; getParam: unknown; method_1485: unknown }[];
        };
        method_1429: () => number;
        method_573: (arg0: Float32Array) => void;
        method_1397: () => unknown;
    },
    arg1: number
): void => {
    const var1 = arg0.method_1734().method_1496();
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 === undefined) {
            continue;
        }
        field_6427.field_4067 = null;
        field_6427.field_4068 = null;
        field_6427.duration = 0;
        if ((var3.getID as () => number)() >= 0) {
            if ((var3.method_1483 as () => number)() <= arg1) {
                continue;
            }
            field_6427.field_4067 = field_6419.method_1493(
                Js5ConfigGroup_.field_510.field_480,
                (var3.getID as () => unknown)()
            ) as typeof field_6427.field_4067;
            if (field_6427.field_4067 === null) {
                continue;
            }
            field_6427.duration = (field_6427.field_4067 as { method_1489: () => number }).method_1489();
        }
        if ((var3.method_1484 as () => number)() >= 0) {
            field_6427.field_4068 = field_6419.method_1493(
                Js5ConfigGroup_.field_510.field_480,
                (var3.method_1484 as () => unknown)()
            ) as typeof field_6427.field_4068;
            if (field_6427.field_4068 === null) {
                continue;
            }
        }
        if (field_6427.field_4067 === null || (var3.method_1483 as () => number)() - field_6427.duration > arg1) {
            continue;
        }
        field_6427.field_4069 = arg0.method_1429();
        arg0.method_573(field_6427.field_4066);
        field_6427.field_4066[1] += field_6427.field_4069;
        (
            ScreenSpace.method_1835 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: unknown
            ) => ReturnType<typeof ScreenSpace.method_1835>) &
                typeof ScreenSpace.method_1835
        )(field_6427.field_4066, arg0.method_1397());
        if (!ScreenSpace.method_1836(field_6427.field_4066)) {
            continue;
        }
        field_6427.x = field_6425.x + ((field_6427.field_4066[0] + 1) * field_6425.w) / 2;
        field_6427.y = field_6425.y + ((field_6427.field_4066[1] + 1) * field_6425.field_218) / 2;
        field_6427.x += (
            field_6418.getGraphicsDefaults() as ({ method_2780: (arg0: number) => number } | { method_2781: (arg0: number) => number }) & {
                method_2780: (arg0: number) => number;
            }
        ).method_2780(var2);
        field_6427.y += (
            field_6418.getGraphicsDefaults() as ({ method_2780: (arg0: number) => number } | { method_2781: (arg0: number) => number }) & {
                method_2781: (arg0: number) => number;
            }
        ).method_2781(var2);
        field_6427.field_4070 = (
            field_6427.field_4067 as {
                method_2666: (arg0: unknown) => {
                    method_166: () => void;
                    getWidth: () => number;
                    getHeight: () => number;
                    method_167: () => void;
                };
            }
        ).method_2666(field_6420);
        if (field_6427.field_4070 !== null) {
            field_6427.field_4070.method_166();
        }
        field_6427.field_4071 = (
            field_6427.field_4067 as {
                method_2667: (arg0: unknown) => {
                    method_166: () => void;
                    getWidth: () => number;
                    getHeight: () => number;
                    method_167: () => void;
                };
            }
        ).method_2667(field_6420);
        if (field_6427.field_4071 !== null) {
            field_6427.field_4071.method_166();
        }
        field_6427.field_4072 = (
            field_6427.field_4067 as {
                method_2668: (arg0: unknown) => {
                    method_166: () => void;
                    getWidth: () => number;
                    getHeight: () => number;
                    method_167: () => void;
                };
            }
        ).method_2668(field_6420);
        if (field_6427.field_4072 !== null) {
            field_6427.field_4072.method_166();
        }
        field_6427.field_4073 = (
            field_6427.field_4067 as {
                method_2669: (arg0: unknown) => {
                    method_166: () => void;
                    getWidth: () => number;
                    getHeight: () => number;
                    method_167: () => void;
                };
            }
        ).method_2669(field_6420);
        if (field_6427.field_4073 !== null) {
            field_6427.field_4073.method_166();
        }
        field_6427.field_4074 = (field_6427.field_4067 as { method_2661: () => number }).method_2661();
        if (field_6427.field_4074 === -1) {
            field_6427.field_4074 = (HardCodedSprites.field_1498.field_1499 as { field_480: number }).field_480;
        }
        field_6427.field_4075 = FontProvider.method_924(field_6427.field_4074);
        field_6427.field_4076 = null;
        field_6427.field_4077 = null;
        field_6427.field_4078 = null;
        field_6427.field_4079 = null;
        field_6427.field_4080 = null;
        if (field_6427.field_4068 !== null) {
            field_6427.field_4076 = (
                field_6427.field_4068 as {
                    method_2666: (
                        arg0: unknown
                    ) => { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void } | null;
                }
            ).method_2666(field_6420);
            if (field_6427.field_4076 !== null) {
                field_6427.field_4076.method_166();
            }
            field_6427.field_4077 = (
                field_6427.field_4068 as {
                    method_2667: (
                        arg0: unknown
                    ) => { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void } | null;
                }
            ).method_2667(field_6420);
            if (field_6427.field_4077 !== null) {
                field_6427.field_4077.method_166();
            }
            field_6427.field_4078 = (
                field_6427.field_4068 as {
                    method_2668: (
                        arg0: unknown
                    ) => { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void } | null;
                }
            ).method_2668(field_6420);
            if (field_6427.field_4078 !== null) {
                field_6427.field_4078.method_166();
            }
            field_6427.field_4079 = (
                field_6427.field_4068 as {
                    method_2669: (
                        arg0: unknown
                    ) => { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void } | null;
                }
            ).method_2669(field_6420);
            if (field_6427.field_4079 !== null) {
                field_6427.field_4079.method_166();
            }
            field_6427.field_4081 = (field_6427.field_4068 as { method_2661: () => number }).method_2661();
            if (field_6427.field_4081 === -1) {
                field_6427.field_4081 = (HardCodedSprites.field_1498.field_1499 as { field_480: number }).field_480;
            }
            field_6427.field_4080 = FontProvider.method_924(field_6427.field_4081) as null | undefined;
        }
        field_6427.field_4082 = null;
        field_6427.field_4083 = 0;
        field_6427.field_4084 = null;
        field_6427.field_4085 = 0;
        if (field_6427.field_4075 !== null) {
            field_6427.field_4082 = (field_6427.field_4067 as { method_931: (arg0: unknown) => string | null }).method_931(
                (var3.getParam as () => unknown)()
            );
            field_6427.field_4083 = (
                FontRenderer.method_827 as ((
                    arg0: string,
                    arg1: {
                        method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    typeof FontRenderer.method_827 as ((
                    arg0: string | null,
                    arg1: {
                        method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    (((
                        arg0: string,
                        arg1: {
                            method_813: () => {
                                method_821: (arg0: unknown) => unknown;
                                method_822: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        }
                    ) => number) &
                        typeof FontRenderer.method_827)
            )(
                field_6427.field_4082,
                field_6427.field_4075 as {
                    method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown };
                }
            );
        }
        if (field_6427.field_4080 != null) {
            field_6427.field_4084 = field_6427.field_4068!.method_931((var3.method_1485 as () => unknown)());
            field_6427.field_4085 = FontRenderer.method_827(field_6427.field_4084, field_6427.field_4080);
        }
        field_6427.field_4086 = 0;
        field_6427.field_4087 = 0;
        if (field_6427.field_4071 !== null) {
            field_6427.field_4086 = Math.ceil(field_6427.field_4083 / field_6427.field_4071.getWidth());
        }
        if (field_6427.field_4077 !== null) {
            field_6427.field_4087 = Math.ceil(field_6427.field_4085 / field_6427.field_4077.getWidth());
        }
        field_6427.width = 0;
        field_6427.field_4088 = field_6427.width;
        if (field_6427.field_4070 !== null) {
            field_6427.width += field_6427.field_4070.getWidth();
        }
        field_6427.width += HitmarkConstants.field_1515;
        field_6427.field_4089 = field_6427.width;
        if (field_6427.field_4072 !== null) {
            field_6427.width += field_6427.field_4072.getWidth();
        }
        field_6427.field_4090 = field_6427.width;
        field_6427.field_4091 = field_6427.width;
        field_6427.field_4091 += field_6427.field_4083 / 2;
        if (field_6427.field_4071 !== null) {
            field_6427.field_4092 = field_6427.field_4071.getWidth() * field_6427.field_4086;
            field_6427.width += field_6427.field_4092;
        } else {
            field_6427.width += field_6427.field_4083;
        }
        field_6427.field_4093 = field_6427.width;
        if (field_6427.field_4073 !== null) {
            field_6427.width += field_6427.field_4073.getWidth();
        }
        field_6427.field_4094 = 0;
        field_6427.field_4095 = 0;
        field_6427.field_4096 = 0;
        field_6427.field_4097 = 0;
        field_6427.field_4098 = 0;
        if (field_6427.field_4068 !== null) {
            field_6427.width += HitmarkConstants.field_1515;
            field_6427.field_4094 = field_6427.width;
            if (field_6427.field_4076 !== null) {
                field_6427.width += field_6427.field_4076.getWidth();
            }
            field_6427.width += HitmarkConstants.field_1515;
            field_6427.field_4095 = field_6427.width;
            if (field_6427.field_4078 !== null) {
                field_6427.width += field_6427.field_4078.getWidth();
            }
            field_6427.field_4096 = field_6427.width;
            field_6427.field_4098 = field_6427.width;
            field_6427.field_4098 += field_6427.field_4085 / 2;
            if (field_6427.field_4077 !== null) {
                field_6427.field_4092 = field_6427.field_4077.getWidth() * field_6427.field_4087;
                field_6427.width += field_6427.field_4092;
            } else {
                field_6427.width += field_6427.field_4085;
            }
            field_6427.field_4097 = field_6427.width;
            if (field_6427.field_4079 !== null) {
                field_6427.width += field_6427.field_4079.getWidth();
            }
        }
        field_6427.field_4099 = (var3.method_1483 as () => number)() - arg1;
        field_6427.field_4100 =
            (field_6427.field_4067 as { method_2662: () => number }).method_2662() -
            ((field_6427.field_4067 as { method_2662: () => number }).method_2662() * field_6427.field_4099) /
                (field_6427.field_4067 as { method_1489: () => number }).method_1489();
        field_6427.field_4101 =
            (field_6427.field_4067 as { method_2663: () => number }).method_2663() +
            ((field_6427.field_4067 as { method_2663: () => number }).method_2663() * field_6427.field_4099) /
                (field_6427.field_4067 as { method_1489: () => number }).method_1489();
        field_6427.field_4102 = field_6427.x - (field_6427.width >> 1) + field_6427.field_4100;
        field_6427.field_4103 = field_6427.y + HitmarkConstants.field_1516 + field_6427.field_4101;
        field_6427.field_4104 =
            field_6427.field_4103 + HitmarkConstants.field_1517 + (field_6427.field_4067 as { method_2665: () => number }).method_2665();
        field_6427.field_4105 = 0;
        if (field_6427.field_4068 !== null) {
            field_6427.field_4105 =
                field_6427.field_4103 +
                HitmarkConstants.field_1517 +
                (field_6427.field_4068 as { method_2665: () => number }).method_2665();
        }
        field_6427.alpha = 255;
        if ((field_6427.field_4067 as { method_2664: () => number }).method_2664() >= 0) {
            field_6427.alpha =
                (field_6427.field_4099 * 255) /
                (field_6427.duration - (field_6427.field_4067 as { method_2664: () => number }).method_2664());
            if (field_6427.alpha > 255) {
                field_6427.alpha = 255;
            }
            if (field_6427.alpha < 0) {
                field_6427.alpha = 0;
            }
        }
        field_6427.field_4106 = field_6427.alpha + 0xffffff00;
        let var4 = 0;
        if (field_6427.field_4070 !== null) {
            var4 = field_6427.field_4070.getWidth();
            field_6420.field_928.method_812(
                field_6427.field_4102 + field_6427.field_4088,
                field_6427.field_4103,
                field_6427.field_4102 + field_6427.field_4088 + var4,
                field_6427.field_4103 + field_6427.field_4070.getHeight(),
                field_6427.field_4106,
                0,
                0,
                1,
                1,
                field_6427.field_4070,
                false
            );
            field_6427.field_4070.method_167();
        }
        if (field_6427.field_4072 !== null) {
            field_6420.field_928.method_812(
                field_6427.field_4102 + field_6427.field_4089,
                var4 > 0 ? field_6427.field_4103 - (field_6427.field_4072.getHeight() / 2 - var4 / 2) : field_6427.field_4103,
                field_6427.field_4102 + field_6427.field_4089 + field_6427.field_4072.getWidth(),
                field_6427.field_4103 + field_6427.field_4072.getHeight(),
                field_6427.field_4106,
                0,
                0,
                1,
                1,
                field_6427.field_4072,
                false
            );
            field_6427.field_4072.method_167();
        }
        if (field_6427.field_4071 !== null) {
            for (let var5 = 0; var5 < field_6427.field_4086; var5++) {
                field_6420.field_928.method_812(
                    field_6427.field_4102 + field_6427.field_4090 + var5 * field_6427.field_4071.getWidth(),
                    var4 > 0 ? field_6427.field_4103 - (field_6427.field_4071.getHeight() / 2 - var4 / 2) : field_6427.field_4103,
                    field_6427.field_4102 + field_6427.field_4090 + (var5 + 1) * field_6427.field_4071.getWidth(),
                    field_6427.field_4103 + field_6427.field_4071.getHeight(),
                    field_6427.field_4106,
                    0,
                    0,
                    1,
                    1,
                    field_6427.field_4071,
                    false
                );
            }
            field_6427.field_4071.method_167();
        }
        if (field_6427.field_4073 !== null) {
            field_6420.field_928.method_812(
                field_6427.field_4102 + field_6427.field_4093,
                var4 > 0 ? field_6427.field_4103 - (field_6427.field_4073.getHeight() / 2 - var4 / 2) : field_6427.field_4103,
                field_6427.field_4102 + field_6427.field_4093 + field_6427.field_4073.getWidth(),
                field_6427.field_4103 + field_6427.field_4073.getHeight(),
                field_6427.field_4106,
                0,
                0,
                1,
                1,
                field_6427.field_4073,
                false
            );
            field_6427.field_4073.method_167();
        }
        if (field_6427.field_4075 !== null) {
            let var6 = 0;
            if (field_6427.field_4070 !== null) {
                var6 = field_6427.field_4103 - field_6427.field_4104;
            }
            (
                FontRenderer.method_823 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {} | undefined,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof FontRenderer.method_823
            )(
                field_6427.field_4082!,
                field_6427.field_4102 + field_6427.field_4091,
                field_6427.field_4104 + var6,
                field_6427.field_4075,
                0,
                TextAlignment.field_579,
                ((field_6427.field_4067 as { method_628: () => number }).method_628() << 8) | field_6427.alpha
            );
        }
        if (field_6427.field_4068 !== null) {
            let var7 = 0;
            if (field_6427.field_4076 !== null) {
                var7 = field_6427.field_4076.getWidth();
                field_6420.field_928.method_812(
                    field_6427.field_4102 + field_6427.field_4094,
                    field_6427.field_4103,
                    field_6427.field_4102 + field_6427.field_4094 + var7,
                    field_6427.field_4103 + field_6427.field_4076.getHeight(),
                    field_6427.field_4106,
                    0,
                    0,
                    1,
                    1,
                    field_6427.field_4076,
                    false
                );
                field_6427.field_4076.method_167();
            }
            if (field_6427.field_4078 !== null) {
                field_6420.field_928.method_812(
                    field_6427.field_4102 + field_6427.field_4095,
                    var7 > 0
                        ? field_6427.field_4103 - (field_6427.field_4078.getHeight() / 2 - field_6427.field_4076!.getHeight() / 2)
                        : field_6427.field_4103,
                    field_6427.field_4102 + field_6427.field_4095 + var7,
                    field_6427.field_4103 + field_6427.field_4078.getHeight(),
                    field_6427.field_4106,
                    0,
                    0,
                    1,
                    1,
                    field_6427.field_4078,
                    false
                );
                field_6427.field_4078.method_167();
            }
            if (field_6427.field_4077 !== null) {
                for (let var8 = 0; var8 < field_6427.field_4087; var8++) {
                    field_6420.field_928.method_812(
                        field_6427.field_4102 + field_6427.field_4096 + var8 * field_6427.field_4077.getWidth(),
                        var7 > 0 ? field_6427.field_4103 - (field_6427.field_4077.getHeight() / 2 - var7 / 2) : field_6427.field_4103,
                        field_6427.field_4102 + field_6427.field_4096 + (var8 + 1) * field_6427.field_4077.getWidth(),
                        field_6427.field_4103 + field_6427.field_4077.getHeight(),
                        field_6427.field_4106,
                        0,
                        0,
                        1,
                        1,
                        field_6427.field_4077,
                        false
                    );
                }
                field_6427.field_4077.method_167();
            }
            if (field_6427.field_4079 !== null) {
                field_6420.field_928.method_812(
                    field_6427.field_4102 + field_6427.field_4097,
                    var7 > 0 ? field_6427.field_4103 - (field_6427.field_4079.getHeight() / 2 - var7 / 2) : field_6427.field_4103,
                    field_6427.field_4102 + field_6427.field_4097 + field_6427.field_4079.getWidth(),
                    field_6427.field_4103 + field_6427.field_4079.getHeight(),
                    field_6427.field_4106,
                    0,
                    0,
                    1,
                    1,
                    field_6427.field_4079,
                    false
                );
                field_6427.field_4079.method_167();
            }
            if (field_6427.field_4080 !== null) {
                let var9 = 0;
                if (field_6427.field_4076 !== null) {
                    var9 = field_6427.field_4103 - field_6427.field_4105;
                }
                (
                    FontRenderer.method_823 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3: undefined,
                        arg4: number,
                        arg5: number,
                        arg6: number
                    ) => void) &
                        typeof FontRenderer.method_823
                )(
                    field_6427.field_4084!,
                    field_6427.field_4102 + field_6427.field_4098,
                    field_6427.field_4105 - var9,
                    field_6427.field_4080,
                    0,
                    TextAlignment.field_579,
                    ((field_6427.field_4068 as { method_628: () => number }).method_628() << 8) | field_6427.alpha
                );
            }
        }
    }
};

// 789 obf: bootstrap.xu.g
const method_5093 = (arg0: PlayerEntity, arg1: number): boolean => {
    let var1: number;

    if (!arg0.method_1734().method_1499()) {
        return true;
    }
    const var2 = arg0.method_1734().method_1497();
    if (!var2[0]) {
        return true;
    }
    if (!method_5089(arg0)) {
        return false;
    }
    for (let var3 = 0; var3 < var2.length; var3++) {
        if (var2[var3] === undefined) {
            return true;
        }
        const var4 = (var2 as { method_150: () => unknown }[])[var3].method_150();
        const var5 = (var4 as { method_1072: () => class_9 }).method_1072();
        let var6: {
            // 789 obf: bootstrap._jxe
            method_166: () => void;

            // 789 obf: bootstrap._eih
            getHeight: () => number;

            // 789 obf: bootstrap._eif
            getWidth: () => number;

            // 789 obf: bootstrap._jxf
            method_167: () => void;
        } | null = null;
        let var7: {
            // 789 obf: bootstrap._jxe
            method_166: () => void;

            // 789 obf: bootstrap._eih
            getHeight: () => number;

            // 789 obf: bootstrap._eif
            getWidth: () => number;

            // 789 obf: bootstrap._jxf
            method_167: () => void;
        } | null = null;
        if (arg0.method_1727()) {
            var6 = (
                var5 as {
                    method_3746: (arg0: {
                        // 789 obf: bootstrap._lxa
                        field_928: {
                            method_810: (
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
                            method_812: (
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
                                    | { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void }
                                    | { method_166: () => void; getHeight: () => number; getWidth: () => number; method_167: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1191: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => {
                        // 789 obf: bootstrap._jxe
                        method_166: () => void;

                        // 789 obf: bootstrap._eih
                        getHeight: () => number;

                        // 789 obf: bootstrap._eif
                        getWidth: () => number;

                        // 789 obf: bootstrap._jxf
                        method_167: () => void;
                    } | null;
                }
            ).method_3746(field_6420);
            if (var6 !== null && var6 !== undefined) {
                var6.method_166();
            }
            var7 = (
                var5 as {
                    method_3745: (arg0: {
                        // 789 obf: bootstrap._lxa
                        field_928: {
                            method_810: (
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
                            method_812: (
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
                                    | { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void }
                                    | { method_166: () => void; getHeight: () => number; getWidth: () => number; method_167: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1191: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => {
                        // 789 obf: bootstrap._jxe
                        method_166: () => void;

                        // 789 obf: bootstrap._eih
                        getHeight: () => number;

                        // 789 obf: bootstrap._eif
                        getWidth: () => number;

                        // 789 obf: bootstrap._jxf
                        method_167: () => void;
                    } | null;
                }
            ).method_3745(field_6420);
            if (var7 !== null && var7 !== undefined) {
                var7.method_166();
            }
        } else {
            var6 = (
                var5 as {
                    method_3744: (arg0: {
                        // 789 obf: bootstrap._lxa
                        field_928: {
                            method_810: (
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
                            method_812: (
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
                                    | { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void }
                                    | { method_166: () => void; getHeight: () => number; getWidth: () => number; method_167: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1191: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => {
                        // 789 obf: bootstrap._jxe
                        method_166: () => void;

                        // 789 obf: bootstrap._eih
                        getHeight: () => number;

                        // 789 obf: bootstrap._eif
                        getWidth: () => number;

                        // 789 obf: bootstrap._jxf
                        method_167: () => void;
                    } | null;
                }
            ).method_3744(field_6420);
            if (var6 !== null && var6 !== undefined) {
                var6.method_166();
            }
            var7 = (
                var5 as {
                    method_3743: (arg0: {
                        // 789 obf: bootstrap._lxa
                        field_928: {
                            method_810: (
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
                            method_812: (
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
                                    | { method_166: () => void; getWidth: () => number; getHeight: () => number; method_167: () => void }
                                    | { method_166: () => void; getHeight: () => number; getWidth: () => number; method_167: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1191: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => {
                        // 789 obf: bootstrap._jxe
                        method_166: () => void;

                        // 789 obf: bootstrap._eih
                        getHeight: () => number;

                        // 789 obf: bootstrap._eif
                        getWidth: () => number;

                        // 789 obf: bootstrap._jxf
                        method_167: () => void;
                    } | null;
                }
            ).method_3743(field_6420);
            if (var7 !== null && var7 !== undefined) {
                var7.method_166();
            }
        }
        if (var6 === null || var7 === null) {
            continue;
        }
        let var8 = 255;
        let var9 = 0xffffffff;
        const var10 = arg1 - (var4 as { method_1486: () => number }).method_1486();

        const var11 = (var7.getWidth() * (var4 as { method_1488: () => number }).method_1488()) / 255;
        if ((var4 as { method_1489: () => number }).method_1489() > var10) {
            const var12 = var5.method_3742() === 0 ? 0 : Math.floor(var10 / var5.method_3742()) * var5.method_3742();
            const var13 = (var7.getWidth() * (var4 as { method_1487: () => number }).method_1487()) / 255;
            var1 = var13 + ((var11 - var13) * var12) / (var4 as { method_1489: () => number }).method_1489();
        } else {
            var1 = var11;
            const var14 =
                (var4 as { method_1489: () => number }).method_1489() + (var5 as { method_1506: () => number }).method_1506() - var10;
            if (var5.method_2664() >= 0) {
                var8 = (var14 * 256) / ((var5 as { method_1506: () => number }).method_1506() - var5.method_2664());
                if (var8 > 255) {
                    var8 = 255;
                }
                if (var8 < 0) {
                    var8 = 0;
                }
                var9 = var8 + 0xffffff00;
            }
        }
        if ((var4 as { method_1488: () => number }).method_1488() > 0 && var1 < 2) {
            var1 = 2;
        }
        const var15 = var6.getHeight();
        const var16 = field_6422.x - var6.getWidth() / 2;
        field_6422.y -= var15;
        field_6420.field_928.method_812(
            var16,
            field_6422.y,
            var16 + var6.getWidth(),
            field_6422.y + var6.getHeight(),
            var9,
            0,
            0,
            1,
            1,
            var6,
            false
        );
        var6.method_167();
        field_6420.field_928.method_812(var16, field_6422.y, var16 + var1, field_6422.y + var7.getHeight(), var9, 0, 0, 1, 1, var7, false);
        var7.method_167();
        field_6422.y -= class_40.field_4009;
    }
    return true;
};

// 789 obf: bootstrap.xu.s
const method_5094 = (
    arg0: {
        method_1736: () => {
            method_931: () => string;
            mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_813: () => unknown }, arg4: number) => void;
        };
        method_573: (arg0: Float32Array) => void;
        method_1429: () => number;
        method_1397: () => unknown;
    },
    arg1: number
): boolean => {
    if (!method_5089(arg0)) {
        return false;
    }
    const var1 = arg0.method_1736();
    if (field_6428 !== undefined) {
        field_6422.y -= field_6428 + 2;
    }
    if (var1 === undefined) {
        return true;
    }
    const var2 = (HardCodedSprites.field_1498.field_1501 as { field_480: number }).field_480;
    if (var2 === -1) {
        return true;
    }
    const var3 = field_6417.field_1964.method_924(var2);
    if (var3 === null) {
        return true;
    }
    field_6430.x = field_6422.x;
    field_6430.y = field_6422.y + 4;
    field_6430.width =
        (FontRenderer.method_827 as ((arg0: string, arg1: typeof var3, arg2: null) => number) & typeof FontRenderer.method_827)(
            var1.method_931(),
            var3,
            null
        ) / 2;
    (field_6430.rect as { method_1896: (arg0: { method_522: () => unknown[] }) => unknown; method_522: () => number[] } | Rect) = (
        Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
    )({
        minPoint: [
            field_6430.x - field_6430.width,
            field_6430.y -
                (var3.method_813() as ({ method_814: unknown } | { method_820: unknown }) & { method_820: () => number }).method_820()
        ],
        maxPoint: [
            field_6430.x + field_6430.width,
            field_6430.y +
                (var3.method_813() as ({ method_814: unknown } | { method_820: unknown }) & { method_814: () => number }).method_814()
        ]
    });
    let var4 = true;
    while (var4) {
        var4 = false;
        for (let var5 = 0; var5 < field_6429.length; var5++) {
            if (field_6430.rect.method_1896(field_6429[var5])) {
                field_6430.y =
                    field_6429[var5].method_522()[1] +
                    (var3.method_813() as ({ method_814: unknown } | { method_820: unknown }) & { method_820: () => number }).method_820() +
                    2;
                (field_6430.rect as
                    { method_1896: (arg0: { method_522: () => unknown[] }) => unknown; method_522: () => number[] } | Rect) = (
                    Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
                )({
                    minPoint: [
                        field_6430.x - field_6430.width,
                        field_6430.y -
                            (
                                var3.method_813() as ({ method_814: unknown } | { method_820: unknown }) & { method_820: () => number }
                            ).method_820()
                    ],
                    maxPoint: [
                        field_6430.x + field_6430.width,
                        field_6430.y +
                            (
                                var3.method_813() as ({ method_814: unknown } | { method_820: unknown }) & { method_814: () => number }
                            ).method_814()
                    ]
                });
                if (field_6430.y > field_6425.y + field_6425.field_218) {
                    return true;
                }
                var4 = true;
            }
        }
    }
    field_6429[field_6429.length] = field_6430.rect;
    var1.mainDraw(
        field_6430.x,
        field_6430.y -
            (var3.method_813() as ({ method_814: unknown } | { method_820: unknown }) & { method_820: () => number }).method_820(),
        field_6430.width,
        var3,
        arg1
    );
    return true;
};

// 789 obf: bootstrap.xu.F
method_5085 = (arg0) => {
    field_6421 = false;
    if (!method_5089(arg0)) {
        return;
    }
    const var1 = arg0.method_3804();
    if (var1 === undefined || !var1.method_3801()) {
        return;
    }
    arg0.method_1756(field_6426);
    const var2 = field_6426.pack();
    if (field_6431[var2] === undefined) {
        field_6431[var2] = 1;
    } else {
        field_6431[var2]++;
    }
    const var3 =
        1 +
        field_6422.x +
        var1.field_4064 * Math.floor((field_6431[var2] - 1) / 4) +
        (var1.field_4065 * Math.floor((field_6431[var2] - 1) / 4) - 1);
    const var4 =
        1 + field_6422.y + var1.field_4064 * ((field_6431[var2] - 1) % 4) + (var1.field_4065 * Math.floor((field_6431[var2] - 1) % 4) - 1);
    var1.setPosition(var3, var4);
    (field_6434[field_6433++] as
        | {
              field_4107: number;
              icon: {
                  method_573: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  field_4064: number;
                  method_3802: () => { method_824: () => { method_237: unknown; method_195: unknown } } | { method_249: () => unknown };
              };
              method_2578: unknown;
          }
        | {
              icon: {
                  method_3801: () => unknown;
                  field_4064: number;
                  field_4065: number;
                  setPosition: (arg0: number, arg1: number) => void;
                  method_3803: () => unknown;
                  method_573: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  method_3802: () => { method_824: () => unknown } | { method_249: () => unknown };
              };
              field_4107: number;
              method_2578: unknown;
          }) = {
        icon: var1,
        field_4107: var2,
        method_2578: arg0.method_1741()
    };
    if (var1.method_3803()) {
        field_6417.field_3076.method_3805(arg0);
    }
};

// 789 obf: bootstrap.xu.k
method_5086 = (): void => {
    for (let var1 = 0; var1 < field_6433; var1++) {
        const var2 = field_6434[var1].field_4107;
        const var3 = field_6434[var1].icon;
        if (field_6431[var2] === undefined || field_6431[var2] <= 1) {
            continue;
        }
        if (!field_6434[var1].method_2578) {
            field_6420.field_928.method_1191(
                (var3.method_573() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: number }).x - 1,
                (var3.method_573() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: number }).y - 1,
                var3.field_4064 + 2,
                var3.field_4064 + 2,
                0xffff00ff,
                true
            );
        }
        const var4 = (
            var3.method_3802() as ({ method_824: () => { method_237: unknown; method_195: unknown } } | { method_249: () => unknown }) & {
                method_824: () => SpriteAtlasManager;
            }
        ).method_824();
        const var5 = (var4 as { method_237: (arg0: unknown) => unknown }).method_237(
            (
                var3.method_3802() as (
                    { method_824: () => { method_237: unknown; method_195: unknown } } | { method_249: () => unknown }
                ) & { method_249: () => unknown }
            ).method_249()
        );
        field_6420.field_928.method_810(
            (var3.method_573() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: unknown }).x,
            (var3.method_573() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: unknown }).y,
            var3.field_4064,
            var3.field_4064,
            0xffffffff,
            (var5 as { field_319: unknown }).field_319,
            (var5 as { field_321: unknown }).field_321,
            (var5 as { field_320: unknown }).field_320,
            (var5 as { field_322: unknown }).field_322,
            (var4 as { method_195: () => unknown }).method_195(),
            false
        );
    }
};
