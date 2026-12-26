import type { HitmarkType } from '../../game/runetek5/config/hitmarktype/HitmarkType';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { HeadbarType } from '../../game/runetek5/config/headbartype/HeadbarType';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_62 } from '../../unidentified/class_62';
import type { class_84 } from '../../unidentified/class_84';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { HeadbarConstants } from '../../game/runetek5/config/headbartype/HeadbarConstants';
import { HitmarkConstants } from '../../game/runetek5/config/hitmarktype/HitmarkConstants';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { ScreenSpace } from '../../game/runetek5/scene/ScreenSpace';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { mat4 } from '../../glMatrix/mat4';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { Rect } from '../../math/primitives/Rect';
import { FontProvider } from './FontProvider';
import { HardCodedSprites } from './HardCodedSprites';

// 855 obf: bootstrap.bol.q
let method_5390: (arg0: {
    method_1346: () => unknown;
    method_3049: () => boolean;
    method_3009: () => { field_1323: class_62 }[];
    method_229: (arg0: Float32Array) => void;
    method_1845: () => number;
    method_1814: () => unknown;
    method_3003: () => {
        method_2939: () => { getID: unknown; method_2933: unknown; method_2934: unknown; getParam: unknown; method_2935: unknown }[];
    };
    method_2996: () => unknown;
    method_3005: () => {
        method_1144: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_1177: () => unknown }, arg4: number) => void;
    };
}) => void;
// 855 obf: bootstrap.bol.D
let method_5391: (arg0: {
    method_3049: () => boolean;
    method_3009: () => { field_1323: class_62 }[];
    method_229: (arg0: Float32Array) => void;
    method_1845: () => number;
    method_1814: () => unknown;
    method_3003: () => {
        method_2939: () => { getID: unknown; method_2933: unknown; method_2934: unknown; getParam: unknown; method_2935: unknown }[];
    };
    method_2996: () => unknown;
    method_3005: () => {
        method_1144: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_1177: () => unknown }, arg4: number) => void;
    };
}) => void;
// 855 obf: bootstrap.bol.G
let method_5392: (arg0: {
    method_3406: () => {
        method_230: () => unknown;
        field_430: number;
        field_431: number;
        setPosition: (arg0: number, arg1: number) => void;
        method_232: () => boolean;
        method_229: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        method_231: () => { method_491: () => unknown } | { method_204: () => unknown };
    };
    method_2413: (arg0: CoordGrid) => void;
    method_3008: () => unknown;
    method_229: (arg0: Float32Array) => void;
    method_1845: () => number;
    method_1814: () => unknown;
}) => void;
// 855 obf: bootstrap.bol.j
let method_5393: () => void;

// 855 obf: bootstrap.bol.u
let field_6990: {
    // 855 obf: bootstrap._bwq
    field_1322: {
        method_2287: () => number;
        getGraphicsDefaults: () => { method_3527: (arg0: number) => number } | { method_3528: (arg0: number) => number };
    };
    // 855 obf: bootstrap._il
    field_1634: typeof ConfigProvider;
    // 855 obf: bootstrap._bi
    field_129: {
        field_1107: class_84;
    };
    // 855 obf: bootstrap._ol
    field_2318: {
        method_3164: (
            arg0:
                | ((arg0: {
                      method_3406: () => unknown;
                      method_2413: (arg0: unknown) => unknown;
                      method_3008: () => unknown;
                      method_229: (arg0: unknown) => unknown;
                      method_1845: () => unknown;
                      method_1814: () => unknown;
                  }) => undefined)
                | ((arg0: {
                      method_1346: () => unknown;
                      method_3049: () => unknown;
                      method_3009: () => unknown;
                      method_229: (arg0: unknown) => unknown;
                      method_1845: () => unknown;
                      method_1814: () => unknown;
                      method_3003: () => unknown;
                      method_2996: () => unknown;
                      method_3005: () => unknown;
                  }) => undefined)
        ) => void;
    };
    // 855 obf: bootstrap._cmw
    field_1583: {
        method_2475: (arg0: (arg0: PlayerEntity) => undefined) => void;
    };
    // 855 obf: bootstrap._cku
    field_1601: {
        method_1200: (
            arg0: number
        ) =>
            | { method_1177: () => { method_1178: unknown } | { method_1184: unknown } }
            | { method_1177: () => { method_1184: unknown } | { method_1178: unknown } };
    };
    // 855 obf: bootstrap._cmy
    field_1582: {
        method_1375: (arg0: {
            method_3406: () => {
                method_230: unknown;
                field_430: unknown;
                field_431: unknown;
                setPosition: unknown;
                method_232: unknown;
                method_229: unknown;
                method_231: unknown;
            };
            method_2413: (arg0: CoordGrid) => void;
            method_3008: () => unknown;
            method_229: (arg0: Float32Array) => void;
            method_1845: () => number;
            method_1814: () => unknown;
        }) => void;
    };
};
// 855 obf: bootstrap.bol.n
let field_6991: {
    // 855 obf: bootstrap._bzj
    method_2287: () => number;

    // 855 obf: bootstrap._bzl
    getGraphicsDefaults: () => { method_3527: (arg0: number) => number } | { method_3528: (arg0: number) => number };
};
// 855 obf: bootstrap.bol.I
let field_6992: {
    // 855 obf: bootstrap._enb
    method_1317: (arg0: number, arg1: unknown) => unknown;
};
// 855 obf: bootstrap.bol.v
let field_6993: {
    // 855 obf: bootstrap._mhp
    field_1107: {
        method_473: (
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
        method_478: (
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
                | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                | null,
            arg10: boolean
        ) => void;
        method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
    };
};
// 855 obf: bootstrap.bol.E
let field_6994 = false;
// 855 obf: bootstrap.bol.o
const field_6995 = {
    // 855 obf: bootstrap.bol.x
    x: 0,
    // 855 obf: bootstrap.bol.y
    y: 0
};
// 855 obf: bootstrap.bol.c
const field_6996 = new Float32Array(3);
// 855 obf: bootstrap.bol.h
const field_6997 = mat4.method_316();
// 855 obf: bootstrap.bol.g
const field_6998 = {
    // 855 obf: bootstrap.bol.x
    x: 0,
    // 855 obf: bootstrap.bol.y
    y: 0,
    // 855 obf: bootstrap.bol.w
    w: 0,
    // 855 obf: bootstrap.bol._bwm
    field_134: 0
};
// 855 obf: bootstrap.bol.d
const field_6999 = new CoordGrid();
// 855 obf: bootstrap.bol.s
const field_7000: {
    field_4173: Float32Array<ArrayBuffer>;
    field_591: number[] | Float32Array<ArrayBufferLike>;
    field_4177?: number;
    x?: number;
    y?: number;
    field_4191?: number;
    field_4193?: number;
    field_4194?: number;
    field_4195?: number;
    width?: number;
    field_4196?: number;
    field_4197?: number;
    field_4198?: number;
    field_4199?: number;
    field_4200?: number;
    field_4201?: number;
    field_4203?: number;
    field_4204?: number;
    field_4205?: number;
    field_4206?: number;
    field_4208?: number;
    field_4209?: number;
    field_4210?: number;
    field_4211?: number;
    field_4212?: number;
    field_4213?: number;
    field_4214?: number;
    field_4215?: number;
    alpha?: number;
    field_4216?: number;
    field_4175?: unknown;
    field_4176?: unknown;
    duration?: unknown;
    field_4178?: unknown;
    field_4179?: unknown;
    field_4180?: unknown;
    field_4181?: unknown;
    field_4182?: number;
    field_4183?: unknown;
    field_4184?: unknown;
    field_4185?: unknown;
    field_4186?: unknown;
    field_4187?: unknown;
    field_4188?: unknown;
    field_4189?: number;
    field_4190?: unknown;
    field_4192?: unknown;
    field_4202?: number;
    field_4207?: number;
} = {
    // 855 obf: bootstrap.bol._bwo
    field_4173: new Float32Array(3),
    // 855 obf: bootstrap.bol._bwp
    field_591: mat4.method_316()
};
// 855 obf: bootstrap.bol.k
let field_7001: number | undefined = undefined;
// 855 obf: bootstrap.bol.B
let field_7002: { method_924: () => number[] }[] = [];
// 855 obf: bootstrap.bol.z
const field_7003 = {
    // 855 obf: bootstrap.bol._bwo
    field_4173: new Float32Array(3),
    // 855 obf: bootstrap.bol._bwp
    field_591: mat4.method_316()
} as {
    // 855 obf: bootstrap._bwo
    field_4173: Float32Array;
    // 855 obf: bootstrap._bwp
    field_591: unknown;
    // 855 obf: bootstrap.x
    x: number;
    // 855 obf: bootstrap.y
    y: number;
    // 855 obf: bootstrap.width
    width: number;
    // 855 obf: bootstrap.rect
    rect: { method_1147: (arg0: { method_924: () => unknown[] }) => unknown; method_924: () => number[] };
};
// 855 obf: bootstrap.bol.C
let field_7004: number[] = [];
// 855 obf: bootstrap.bol.y
const field_7005 = 256;
// 855 obf: bootstrap.bol.a
let field_7006 = 0;
// 855 obf: bootstrap.bol.r
const field_7007 = new Array<{
    field_4174: number;
    icon: {
        method_229: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        field_430: number;
        method_231: () => { method_491: () => { method_120: unknown; method_114: unknown } } | { method_204: () => unknown };
    };
    method_1855: unknown;
}>(field_7005);

// 855 obf: bootstrap.bol.x
// 855 obf: bootstrap.bol
export class EntityOverlay {
    private constructor() {}

    // 855 obf: bootstrap.bol.A
    // 855 obf: bootstrap.bol._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bwq
        field_1322: {
            method_2287: () => number;
            getGraphicsDefaults: () => { method_3527: (arg0: number) => number } | { method_3528: (arg0: number) => number };
        };
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
        // 855 obf: bootstrap._bi
        field_129: {
            field_1107: class_84;
        };
        // 855 obf: bootstrap._ol
        field_2318: {
            method_3164: (
                arg0:
                    | ((arg0: {
                          method_3406: () => unknown;
                          method_2413: (arg0: unknown) => unknown;
                          method_3008: () => unknown;
                          method_229: (arg0: unknown) => unknown;
                          method_1845: () => unknown;
                          method_1814: () => unknown;
                      }) => undefined)
                    | ((arg0: {
                          method_1346: () => unknown;
                          method_3049: () => unknown;
                          method_3009: () => unknown;
                          method_229: (arg0: unknown) => unknown;
                          method_1845: () => unknown;
                          method_1814: () => unknown;
                          method_3003: () => unknown;
                          method_2996: () => unknown;
                          method_3005: () => unknown;
                      }) => undefined)
            ) => void;
        };
        // 855 obf: bootstrap._cmw
        field_1583: {
            method_2475: (arg0: (arg0: PlayerEntity) => undefined) => void;
        };
        // 855 obf: bootstrap._cku
        field_1601: {
            method_1200: (
                arg0: number
            ) =>
                | { method_1177: () => { method_1178: unknown } | { method_1184: unknown } }
                | { method_1177: () => { method_1184: unknown } | { method_1178: unknown } };
        };
        // 855 obf: bootstrap._cmy
        field_1582: {
            method_1375: (arg0: {
                method_3406: () => {
                    method_230: unknown;
                    field_430: unknown;
                    field_431: unknown;
                    setPosition: unknown;
                    method_232: unknown;
                    method_229: unknown;
                    method_231: unknown;
                };
                method_2413: (arg0: CoordGrid) => void;
                method_3008: () => unknown;
                method_229: (arg0: Float32Array) => void;
                method_1845: () => number;
                method_1814: () => unknown;
            }) => void;
        };
    }): void {
        field_6990 = arg0;
        field_6991 = field_6990.field_1322;
        field_6992 = field_6990.field_1634;
        field_6993 = field_6990.field_129;
    }

    // 855 obf: bootstrap.bol._rw
    static method_124(arg0?: unknown): void {
        if (field_7004.length > 0) {
            field_7004 = [];
        }
        field_7006 = 0;
        (field_6990.field_2318.method_3164 as ((arg0: typeof method_5392) => void) & typeof field_6990.field_2318.method_3164)(method_5392);
    }

    // 855 obf: bootstrap.bol.F
    // 855 obf: bootstrap.bol._iu
    static mainDraw(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
            // 855 obf: bootstrap.w
            w: number;
            // 855 obf: bootstrap._bwm
            field_134: number;
        }
    ): void {
        field_6998.x = arg2.x;
        field_6998.y = arg2.y;
        field_6998.w = arg2.w;
        field_6998.field_134 = arg2.field_134;
        (field_6990.field_2318.method_3164 as ((arg0: typeof method_5390) => void) & typeof field_6990.field_2318.method_3164)(method_5390);
        method_5393();
        (field_6990.field_1583.method_2475 as ((arg0: typeof method_5391) => void) & typeof field_6990.field_1583.method_2475)(method_5391);
        field_7002 = [];
    }
}

// 855 obf: bootstrap.bol.q
method_5390 = (arg0) => {
    const var1 = arg0.method_1346();
    if (var1 === null || var1 === undefined) {
        return;
    }
    method_5391(arg0);
};

// 855 obf: bootstrap.bol.b
const method_5396 = (arg0: {
    method_229: (arg0: Float32Array) => void;
    method_1845: () => number;
    method_1814: () => unknown;
}): boolean => {
    if (field_6994) {
        if (field_6995.y <= 0) {
            return false;
        } else {
            return true;
        }
    }
    arg0.method_229(field_6996);
    field_6996[1] += arg0.method_1845();
    (
        ScreenSpace.method_3662 as ((arg0: typeof field_6996, arg1: unknown) => ReturnType<typeof ScreenSpace.method_3662>) &
            typeof ScreenSpace.method_3662
    )(field_6996, arg0.method_1814());
    if (!ScreenSpace.method_3663(field_6996)) {
        return false;
    }
    field_6995.x = field_6998.x + ((field_6996[0] + 1) * field_6998.w) / 2;
    field_6995.y = field_6998.y + ((field_6996[1] + 1) * field_6998.field_134) / 2;
    field_6994 = true;
    return true;
};

// 855 obf: bootstrap.bol.D
method_5391 = (arg0) => {
    if (field_7001 === undefined) {
        const var1 = HardCodedSprites.field_1324.field_1327.field_330;
        if (var1 !== -1) {
            const var2 = field_6990.field_1601.method_1200(var1);
            if (var2 !== null) {
                field_7001 =
                    (
                        var2.method_1177() as ({ method_1178: unknown } | { method_1184: unknown }) & { method_1178: () => number }
                    ).method_1178() +
                    (
                        var2.method_1177() as ({ method_1178: unknown } | { method_1184: unknown }) & { method_1184: () => number }
                    ).method_1184();
            }
        }
    }
    field_6994 = false;
    const var3 = field_6991.method_2287();
    method_5399(arg0, var3);
    if (!method_5401(arg0, var3) || !(method_5400 as ((arg0_2: typeof arg0, arg1: number) => boolean) & typeof method_5400)(arg0, var3) || !method_5397(arg0)) {
        return;
    }
};

// 855 obf: bootstrap.bol.i
const method_5397 = (arg0: {
    method_3049: () => boolean;
    method_3009: () => { field_1323: { method_491: () => unknown; method_204: () => unknown } }[];
    method_229: (arg0: Float32Array) => void;
    method_1845: () => number;
    method_1814: () => unknown;
}): boolean => {
    if (arg0.method_3049 !== undefined && arg0.method_3049() === true) {
        return true;
    }
    const var1 = arg0.method_3009();
    if (var1 === null) {
        return true;
    }
    if (!method_5396(arg0)) {
        return false;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        if (var1[var2] !== undefined && var1[var2] !== null) {
            field_6995.y -=
                method_5398(
                    var1[var2] as {
                        // 855 obf: bootstrap._cey
                        field_1323: {
                            method_491: () => {
                                method_120: (arg0: unknown) => {
                                    field_142: number;
                                    field_143: number;
                                    field_144: unknown;
                                    field_146: unknown;
                                    field_145: unknown;
                                    field_147: unknown;
                                };
                                method_114: () => unknown;
                            };
                            method_204: () => unknown;
                        };
                    },
                    field_6995.x,
                    field_6995.y
                ) + 2;
        }
    }
    return true;
};

// 855 obf: bootstrap.bol.m
const method_5398 = (
    arg0: {
        // 855 obf: bootstrap._cey
        field_1323: {
            method_491: () => {
                method_120: (arg0: unknown) => {
                    field_142: number;
                    field_143: number;
                    field_144: unknown;
                    field_146: unknown;
                    field_145: unknown;
                    field_147: unknown;
                };
                method_114: () => unknown;
            };
            method_204: () => unknown;
        };
    },
    arg1: number,
    arg2: number
): number => {
    const var1 = arg0.field_1323.method_491();
    const var2 = var1.method_120(arg0.field_1323.method_204());

    field_6993.field_1107.method_473(
        arg1 - var2.field_142 / 2,
        arg2 - var2.field_143,
        var2.field_142,
        var2.field_143,
        0xffffffff,
        var2.field_144,
        var2.field_146,
        var2.field_145,
        var2.field_147,
        var1.method_114(),
        false
    );
    return var2.field_143;
};

// 855 obf: bootstrap.bol.H
const method_5399 = (
    arg0: {
        method_3003: () => {
            method_2939: () => { getID: unknown; method_2933: unknown; method_2934: unknown; getParam: unknown; method_2935: unknown }[];
        };
        method_1845: () => number;
        method_229: (arg0: Float32Array) => void;
        method_1814: () => unknown;
    },
    arg1: number
): void => {
    const var1 = arg0.method_3003().method_2939();
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 === undefined) {
            continue;
        }
        field_7000.field_4175 = null;
        field_7000.field_4176 = null;
        field_7000.duration = 0;
        if ((var3.getID as () => number)() >= 0) {
            if ((var3.method_2933 as () => number)() <= arg1) {
                continue;
            }
            field_7000.field_4175 = field_6992.method_1317(Js5ConfigGroup_.field_360.field_330, (var3.getID as () => unknown)());
            if (field_7000.field_4175 === null) {
                continue;
            }
            if ((field_7000.field_4175 as HitmarkType).method_3895()) {
                field_7000.field_4175 = (field_7000.field_4175 as HitmarkType).method_3896();
                if (field_7000.field_4175 === null) {
                    continue;
                }
            }
            field_7000.duration = (field_7000.field_4175 as HitmarkType).method_2927();
        }
        if ((var3.method_2934 as () => number)() >= 0) {
            field_7000.field_4176 = field_6992.method_1317(Js5ConfigGroup_.field_360.field_330, (var3.method_2934 as () => unknown)());
            if (field_7000.field_4176 === null) {
                continue;
            }
            if ((field_7000.field_4176 as HitmarkType).method_3895()) {
                field_7000.field_4176 = (field_7000.field_4176 as HitmarkType).method_3896();
                if (field_7000.field_4176 === null) {
                    continue;
                }
            }
        }
        if (field_7000.field_4175 === null || (var3.method_2933 as () => number)() - (field_7000 as typeof field_7000 & { duration: number }).duration > arg1) {
            continue;
        }
        field_7000.field_4177 = arg0.method_1845();
        arg0.method_229(field_7000.field_4173);
        field_7000.field_4173[1] += field_7000.field_4177;
        (
            ScreenSpace.method_3662 as ((arg0: Float32Array<ArrayBuffer>, arg1: unknown) => ReturnType<typeof ScreenSpace.method_3662>) &
                typeof ScreenSpace.method_3662
        )(field_7000.field_4173, arg0.method_1814());
        if (!ScreenSpace.method_3663(field_7000.field_4173)) {
            continue;
        }
        field_7000.x = field_6998.x + ((field_7000.field_4173[0] + 1) * field_6998.w) / 2;
        field_7000.y = field_6998.y + ((field_7000.field_4173[1] + 1) * field_6998.field_134) / 2;
        field_7000.x += (
            field_6991.getGraphicsDefaults() as ({ method_3527: (arg0: number) => number } | { method_3528: (arg0: number) => number }) & {
                method_3527: (arg0: number) => number;
            }
        ).method_3527(var2);
        field_7000.y += (
            field_6991.getGraphicsDefaults() as ({ method_3527: (arg0: number) => number } | { method_3528: (arg0: number) => number }) & {
                method_3528: (arg0: number) => number;
            }
        ).method_3528(var2);
        field_7000.field_4178 = (
            field_7000 as typeof field_7000 & {
                field_4175: {
                    method_3891: (arg0: {
                        // 855 obf: bootstrap._mhp
                        field_1107: {
                            method_473: (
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
                            method_478: (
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
                                    | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                    | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_4175.method_3891(field_6993);
        if (field_7000.field_4178 !== null) {
            (field_7000 as typeof field_7000 & { field_4178: { method_90: () => void } }).field_4178.method_90();
        }
        field_7000.field_4179 = (
            field_7000 as typeof field_7000 & {
                field_4175: {
                    method_3892: (arg0: {
                        // 855 obf: bootstrap._mhp
                        field_1107: {
                            method_473: (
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
                            method_478: (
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
                                    | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                    | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_4175.method_3892(field_6993);
        if (field_7000.field_4179 !== null) {
            (field_7000 as typeof field_7000 & { field_4179: { method_90: () => void } }).field_4179.method_90();
        }
        field_7000.field_4180 = (
            field_7000 as typeof field_7000 & {
                field_4175: {
                    method_3893: (arg0: {
                        // 855 obf: bootstrap._mhp
                        field_1107: {
                            method_473: (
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
                            method_478: (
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
                                    | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                    | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_4175.method_3893(field_6993);
        if (field_7000.field_4180 !== null) {
            (field_7000 as typeof field_7000 & { field_4180: { method_90: () => void } }).field_4180.method_90();
        }
        field_7000.field_4181 = (
            field_7000 as typeof field_7000 & {
                field_4175: {
                    method_3894: (arg0: {
                        // 855 obf: bootstrap._mhp
                        field_1107: {
                            method_473: (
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
                            method_478: (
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
                                    | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                    | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_4175.method_3894(field_6993);
        if (field_7000.field_4181 !== null) {
            (field_7000 as typeof field_7000 & { field_4181: { method_90: () => void } }).field_4181.method_90();
        }
        field_7000.field_4182 = (field_7000.field_4175 as HitmarkType).method_1201();
        if (field_7000.field_4182 === -1) {
            field_7000.field_4182 = HardCodedSprites.field_1324.field_1325.field_330;
        }
        field_7000.field_4183 = FontProvider.method_1200(field_7000.field_4182);
        field_7000.field_4184 = null;
        field_7000.field_4185 = null;
        field_7000.field_4186 = null;
        field_7000.field_4187 = null;
        field_7000.field_4188 = null;
        if (field_7000.field_4176 !== null) {
            field_7000.field_4184 = (
                field_7000 as typeof field_7000 & {
                    field_4176: {
                        method_3891: (arg0: {
                            // 855 obf: bootstrap._mhp
                            field_1107: {
                                method_473: (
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
                                method_478: (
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
                                        | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                        | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_4176.method_3891(field_6993);
            if (field_7000.field_4184 !== null) {
                (field_7000 as typeof field_7000 & { field_4184: { method_90: () => void } }).field_4184.method_90();
            }
            field_7000.field_4185 = (
                field_7000 as typeof field_7000 & {
                    field_4176: {
                        method_3892: (arg0: {
                            // 855 obf: bootstrap._mhp
                            field_1107: {
                                method_473: (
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
                                method_478: (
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
                                        | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                        | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_4176.method_3892(field_6993);
            if (field_7000.field_4185 !== null) {
                (field_7000 as typeof field_7000 & { field_4185: { method_90: () => void } }).field_4185.method_90();
            }
            field_7000.field_4186 = (
                field_7000 as typeof field_7000 & {
                    field_4176: {
                        method_3893: (arg0: {
                            // 855 obf: bootstrap._mhp
                            field_1107: {
                                method_473: (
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
                                method_478: (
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
                                        | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                        | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_4176.method_3893(field_6993);
            if (field_7000.field_4186 !== null) {
                (field_7000 as typeof field_7000 & { field_4186: { method_90: () => void } }).field_4186.method_90();
            }
            field_7000.field_4187 = (
                field_7000 as typeof field_7000 & {
                    field_4176: {
                        method_3894: (arg0: {
                            // 855 obf: bootstrap._mhp
                            field_1107: {
                                method_473: (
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
                                method_478: (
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
                                        | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                        | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_4176.method_3894(field_6993);
            if (field_7000.field_4187 !== null) {
                (field_7000 as typeof field_7000 & { field_4187: { method_90: () => void } }).field_4187.method_90();
            }
            field_7000.field_4189 = (field_7000.field_4176 as HitmarkType).method_1201();
            if (field_7000.field_4189 === -1) {
                field_7000.field_4189 = HardCodedSprites.field_1324.field_1325.field_330;
            }
            field_7000.field_4188 = FontProvider.method_1200(field_7000.field_4189);
        }
        field_7000.field_4190 = null;
        field_7000.field_4191 = 0;
        field_7000.field_4192 = null;
        field_7000.field_4193 = 0;
        if (field_7000.field_4183 !== null) {
            field_7000.field_4190 = (
                field_7000 as typeof field_7000 & { field_4175: { method_1144: (arg0: unknown) => unknown } }
            ).field_4175.method_1144((var3.getParam as () => unknown)());
            field_7000.field_4191 = (
                FontRenderer.method_1190 as ((
                    arg0: string,
                    arg1: {
                        method_1177: () => {
                            method_1185: (arg0: unknown) => unknown;
                            method_1186: (arg0: unknown, arg1: unknown) => unknown;
                        };
                    }
                ) => number) &
                    typeof FontRenderer.method_1190
            )(
                (field_7000 as typeof field_7000 & { field_4190: string }).field_4190,
                (
                    field_7000 as typeof field_7000 & {
                        field_4183: {
                            method_1177: () => {
                                method_1185: (arg0: unknown) => unknown;
                                method_1186: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        };
                    }
                ).field_4183
            );
        }
        if (field_7000.field_4188 != null) {
            field_7000.field_4192 = (
                field_7000 as typeof field_7000 & { field_4176: { method_1144: (arg0: unknown) => unknown } }
            ).field_4176.method_1144((var3.method_2935 as () => unknown)());
            field_7000.field_4193 = (
                FontRenderer.method_1190 as ((
                    arg0: string,
                    arg1: {
                        method_1177: () => {
                            method_1185: (arg0: unknown) => unknown;
                            method_1186: (arg0: unknown, arg1: unknown) => unknown;
                        };
                    }
                ) => number) &
                    typeof FontRenderer.method_1190
            )(
                (field_7000 as typeof field_7000 & { field_4192: string }).field_4192,
                (
                    field_7000 as typeof field_7000 & {
                        field_4188: {
                            method_1177: () => {
                                method_1185: (arg0: unknown) => unknown;
                                method_1186: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        };
                    }
                ).field_4188
            );
        }
        field_7000.field_4194 = 0;
        field_7000.field_4195 = 0;
        if (field_7000.field_4179 !== null) {
            field_7000.field_4194 = Math.ceil(
                field_7000.field_4191 / (field_7000 as typeof field_7000 & { field_4179: { getWidth: () => number } }).field_4179.getWidth()
            );
        }
        if (field_7000.field_4185 !== null) {
            field_7000.field_4195 = Math.ceil(
                field_7000.field_4193 / (field_7000 as typeof field_7000 & { field_4185: { getWidth: () => number } }).field_4185.getWidth()
            );
        }
        field_7000.width = 0;
        field_7000.field_4196 = field_7000.width;
        if (field_7000.field_4178 !== null) {
            field_7000.width += (field_7000 as typeof field_7000 & { field_4178: { getWidth: () => number } }).field_4178.getWidth();
        }
        field_7000.width += HitmarkConstants.field_3181;
        field_7000.field_4197 = field_7000.width;
        if (field_7000.field_4180 !== null) {
            field_7000.width += (field_7000 as typeof field_7000 & { field_4180: { getWidth: () => number } }).field_4180.getWidth();
        }
        field_7000.field_4198 = field_7000.width;
        field_7000.field_4199 = field_7000.width;
        field_7000.field_4199 += field_7000.field_4191 / 2;
        if (field_7000.field_4179 !== null) {
            field_7000.field_4200 =
                (field_7000 as typeof field_7000 & { field_4179: { getWidth: () => number } }).field_4179.getWidth() *
                field_7000.field_4194;
            field_7000.width += field_7000.field_4200;
        } else {
            field_7000.width += field_7000.field_4191;
        }
        field_7000.field_4201 = field_7000.width;
        if (field_7000.field_4181 !== null) {
            field_7000.width += (field_7000 as typeof field_7000 & { field_4181: { getWidth: () => number } }).field_4181.getWidth();
        }
        const var4 = (field_7000.field_4175 as HitmarkType).method_3889();
        field_7000.field_4197 += var4;
        field_7000.field_4198 += var4;
        field_7000.field_4201 += var4;
        field_7000.field_4202 = (field_7000.field_4175 as HitmarkType).method_3890();
        field_7000.field_4203 = 0;
        field_7000.field_4204 = 0;
        field_7000.field_4205 = 0;
        field_7000.field_4206 = 0;
        field_7000.field_4207 = 0;
        field_7000.field_4208 = 0;
        if (field_7000.field_4176 !== null) {
            field_7000.width += HitmarkConstants.field_3181;
            field_7000.field_4203 = field_7000.width;
            if (field_7000.field_4184 !== null) {
                field_7000.width += (field_7000 as typeof field_7000 & { field_4184: { getWidth: () => number } }).field_4184.getWidth();
            }
            field_7000.width += HitmarkConstants.field_3181;
            field_7000.field_4204 = field_7000.width;
            if (field_7000.field_4186 !== null) {
                field_7000.width += (field_7000 as typeof field_7000 & { field_4186: { getWidth: () => number } }).field_4186.getWidth();
            }
            field_7000.field_4205 = field_7000.width;
            field_7000.field_4208 = field_7000.width;
            field_7000.field_4208 += field_7000.field_4193 / 2;
            if (field_7000.field_4185 !== null) {
                field_7000.field_4200 =
                    (field_7000 as typeof field_7000 & { field_4185: { getWidth: () => number } }).field_4185.getWidth() *
                    field_7000.field_4195;
                field_7000.width += field_7000.field_4200;
            } else {
                field_7000.width += field_7000.field_4193;
            }
            field_7000.field_4206 = field_7000.width;
            if (field_7000.field_4187 !== null) {
                field_7000.width += (field_7000 as typeof field_7000 & { field_4187: { getWidth: () => number } }).field_4187.getWidth();
            }
            const var5 = (field_7000.field_4176 as HitmarkType).method_3889();
            field_7000.field_4204 += var5;
            field_7000.field_4205 += var5;
            field_7000.field_4206 += var5;
            field_7000.field_4207 = (field_7000.field_4176 as HitmarkType).method_3890();
        }
        field_7000.field_4209 = (var3.method_2933 as () => number)() - arg1;
        field_7000.field_4210 =
            (field_7000.field_4175 as HitmarkType).method_3886() -
            ((field_7000.field_4175 as HitmarkType).method_3886() * field_7000.field_4209) /
                (field_7000 as typeof field_7000 & { field_4175: { method_2927: () => number } }).field_4175.method_2927();
        field_7000.field_4211 =
            (field_7000.field_4175 as HitmarkType).method_3887() +
            ((field_7000.field_4175 as HitmarkType).method_3887() * field_7000.field_4209) /
                (field_7000 as typeof field_7000 & { field_4175: { method_2927: () => number } }).field_4175.method_2927();
        field_7000.field_4212 = field_7000.x - (field_7000.width >> 1) + field_7000.field_4210;
        field_7000.field_4213 = field_7000.y + HitmarkConstants.field_3182 + field_7000.field_4211;
        field_7000.field_4214 = field_7000.field_4213 + HitmarkConstants.field_3183 + (field_7000.field_4175 as HitmarkType).method_3888();
        field_7000.field_4215 = 0;
        if (field_7000.field_4176 !== null) {
            field_7000.field_4215 =
                field_7000.field_4213 + HitmarkConstants.field_3183 + (field_7000.field_4176 as HitmarkType).method_3888();
        }
        field_7000.alpha = 255;
        if ((field_7000.field_4175 as HitmarkType).method_236() >= 0) {
            field_7000.alpha =
                (field_7000.field_4209 * 255) /
                ((field_7000 as typeof field_7000 & { duration: number }).duration - (field_7000.field_4175 as HitmarkType).method_236());
            if (field_7000.alpha > 255) {
                field_7000.alpha = 255;
            }
            if (field_7000.alpha < 0) {
                field_7000.alpha = 0;
            }
        }
        field_7000.field_4216 = field_7000.alpha + 0xffffff00;
        let var6 = 0;
        if (field_7000.field_4178 !== null) {
            var6 = (field_7000 as typeof field_7000 & { field_4178: { getWidth: () => number } }).field_4178.getWidth();
            field_6993.field_1107.method_478(
                field_7000.field_4212 + field_7000.field_4196,
                field_7000.field_4213,
                field_7000.field_4212 + field_7000.field_4196 + var6,
                field_7000.field_4213 +
                    (field_7000 as typeof field_7000 & { field_4178: { getHeight: () => number } }).field_4178.getHeight(),
                field_7000.field_4216,
                0,
                0,
                1,
                1,
                (
                    field_7000 as typeof field_7000 & {
                        field_4178:
                            | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                            | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                            | null;
                    }
                ).field_4178,
                false
            );
            (field_7000 as typeof field_7000 & { field_4178: { method_91: () => void } }).field_4178.method_91();
        }
        if (field_7000.field_4180 !== null) {
            field_6993.field_1107.method_478(
                field_7000.field_4212 + field_7000.field_4197,
                var6 > 0
                    ? field_7000.field_4213 -
                          ((field_7000 as typeof field_7000 & { field_4180: { getHeight: () => number } }).field_4180.getHeight() / 2 -
                              var6 / 2)
                    : field_7000.field_4213,
                field_7000.field_4212 +
                    field_7000.field_4197 +
                    (field_7000 as typeof field_7000 & { field_4180: { getWidth: () => number } }).field_4180.getWidth() +
                    (field_7000 as typeof field_7000 & { backgroundOffsetX: number }).backgroundOffsetX,
                field_7000.field_4213 +
                    field_7000.field_4202 +
                    (field_7000 as typeof field_7000 & { field_4180: { getHeight: () => number } }).field_4180.getHeight(),
                field_7000.field_4216,
                0,
                0,
                1,
                1,
                (
                    field_7000 as typeof field_7000 & {
                        field_4180:
                            | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                            | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                            | null;
                    }
                ).field_4180,
                false
            );
            (field_7000 as typeof field_7000 & { field_4180: { method_91: () => void } }).field_4180.method_91();
        }
        if (field_7000.field_4179 !== null) {
            for (let var7 = 0; var7 < field_7000.field_4194; var7++) {
                field_6993.field_1107.method_478(
                    field_7000.field_4212 +
                        field_7000.field_4198 +
                        var7 * (field_7000 as typeof field_7000 & { field_4179: { getWidth: () => number } }).field_4179.getWidth(),
                    var6 > 0
                        ? field_7000.field_4213 -
                              ((field_7000 as typeof field_7000 & { field_4179: { getHeight: () => number } }).field_4179.getHeight() / 2 -
                                  var6 / 2)
                        : field_7000.field_4213,
                    field_7000.field_4212 +
                        field_7000.field_4198 +
                        (var7 + 1) * (field_7000 as typeof field_7000 & { field_4179: { getWidth: () => number } }).field_4179.getWidth(),
                    field_7000.field_4213 +
                        field_7000.field_4202 +
                        (field_7000 as typeof field_7000 & { field_4179: { getHeight: () => number } }).field_4179.getHeight(),
                    field_7000.field_4216,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_7000 as typeof field_7000 & {
                            field_4179:
                                | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                | null;
                        }
                    ).field_4179,
                    false
                );
            }
            (field_7000 as typeof field_7000 & { field_4179: { method_91: () => void } }).field_4179.method_91();
        }
        if (field_7000.field_4181 !== null) {
            field_6993.field_1107.method_478(
                field_7000.field_4212 + field_7000.field_4201,
                var6 > 0
                    ? field_7000.field_4213 -
                          ((field_7000 as typeof field_7000 & { field_4181: { getHeight: () => number } }).field_4181.getHeight() / 2 -
                              var6 / 2)
                    : field_7000.field_4213,
                field_7000.field_4212 +
                    field_7000.field_4201 +
                    (field_7000 as typeof field_7000 & { field_4181: { getWidth: () => number } }).field_4181.getWidth(),
                field_7000.field_4213 +
                    field_7000.field_4202 +
                    (field_7000 as typeof field_7000 & { field_4181: { getHeight: () => number } }).field_4181.getHeight(),
                field_7000.field_4216,
                0,
                0,
                1,
                1,
                (
                    field_7000 as typeof field_7000 & {
                        field_4181:
                            | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                            | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                            | null;
                    }
                ).field_4181,
                false
            );
            (field_7000 as typeof field_7000 & { field_4181: { method_91: () => void } }).field_4181.method_91();
        }
        if (field_7000.field_4183 !== null) {
            let var8 = 0;
            if (field_7000.field_4178 !== null) {
                var8 = field_7000.field_4213 - field_7000.field_4214;
            }
            (
                FontRenderer.method_1187 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_1177: () => { method_1178: () => unknown };
                        method_1179: () => unknown;
                        method_1180: (arg0: number) => unknown;
                        method_1181: (
                            arg0: number,
                            arg1: number
                        ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                        method_1182: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof FontRenderer.method_1187
            )(
                (field_7000 as typeof field_7000 & { field_4190: string }).field_4190,
                field_7000.field_4212 + field_7000.field_4199,
                field_7000.field_4214 + var8,
                (
                    field_7000 as typeof field_7000 & {
                        field_4183: {
                            method_1177: () => { method_1178: () => unknown };
                            method_1179: () => unknown;
                            method_1180: (arg0: number) => unknown;
                            method_1181: (
                                arg0: number,
                                arg1: number
                            ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                            method_1182: (arg0: number) => { left: number; top: number };
                        };
                    }
                ).field_4183,
                0,
                TextAlignment.field_1319,
                ((field_7000.field_4175 as HitmarkType).method_597() << 8) | field_7000.alpha
            );
        }
        if (field_7000.field_4176 !== null) {
            let var9 = 0;
            if (field_7000.field_4184 !== null) {
                var9 = (field_7000 as typeof field_7000 & { field_4184: { getWidth: () => number } }).field_4184.getWidth();
                field_6993.field_1107.method_478(
                    field_7000.field_4212 + field_7000.field_4203,
                    field_7000.field_4213,
                    field_7000.field_4212 + field_7000.field_4203 + var9,
                    field_7000.field_4213 +
                        (field_7000 as typeof field_7000 & { field_4184: { getHeight: () => number } }).field_4184.getHeight(),
                    field_7000.field_4216,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_7000 as typeof field_7000 & {
                            field_4184:
                                | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                | null;
                        }
                    ).field_4184,
                    false
                );
                (field_7000 as typeof field_7000 & { field_4184: { method_91: () => void } }).field_4184.method_91();
            }
            if (field_7000.field_4186 !== null) {
                field_6993.field_1107.method_478(
                    field_7000.field_4212 + field_7000.field_4204,
                    var9 > 0
                        ? field_7000.field_4213 -
                              ((field_7000 as typeof field_7000 & { field_4186: { getHeight: () => number } }).field_4186.getHeight() / 2 -
                                  (field_7000 as typeof field_7000 & { field_4184: { getHeight: () => number } }).field_4184.getHeight() /
                                      2)
                        : field_7000.field_4213,
                    field_7000.field_4212 + field_7000.field_4204 + var9,
                    field_7000.field_4213 +
                        field_7000.field_4207 +
                        (field_7000 as typeof field_7000 & { field_4186: { getHeight: () => number } }).field_4186.getHeight(),
                    field_7000.field_4216,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_7000 as typeof field_7000 & {
                            field_4186:
                                | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                | null;
                        }
                    ).field_4186,
                    false
                );
                (field_7000 as typeof field_7000 & { field_4186: { method_91: () => void } }).field_4186.method_91();
            }
            if (field_7000.field_4185 !== null) {
                for (let var10 = 0; var10 < field_7000.field_4195; var10++) {
                    field_6993.field_1107.method_478(
                        field_7000.field_4212 +
                            field_7000.field_4205 +
                            var10 * (field_7000 as typeof field_7000 & { field_4185: { getWidth: () => number } }).field_4185.getWidth(),
                        var9 > 0
                            ? field_7000.field_4213 -
                                  ((field_7000 as typeof field_7000 & { field_4185: { getHeight: () => number } }).field_4185.getHeight() /
                                      2 -
                                      var9 / 2)
                            : field_7000.field_4213,
                        field_7000.field_4212 +
                            field_7000.field_4205 +
                            (var10 + 1) *
                                (field_7000 as typeof field_7000 & { field_4185: { getWidth: () => number } }).field_4185.getWidth(),
                        field_7000.field_4213 +
                            field_7000.field_4207 +
                            (field_7000 as typeof field_7000 & { field_4185: { getHeight: () => number } }).field_4185.getHeight(),
                        field_7000.field_4216,
                        0,
                        0,
                        1,
                        1,
                        (
                            field_7000 as typeof field_7000 & {
                                field_4185:
                                    | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                    | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                    | null;
                            }
                        ).field_4185,
                        false
                    );
                }
                (field_7000 as typeof field_7000 & { field_4185: { method_91: () => void } }).field_4185.method_91();
            }
            if (field_7000.field_4187 !== null) {
                field_6993.field_1107.method_478(
                    field_7000.field_4212 + field_7000.field_4206,
                    var9 > 0
                        ? field_7000.field_4213 -
                              ((field_7000 as typeof field_7000 & { field_4187: { getHeight: () => number } }).field_4187.getHeight() / 2 -
                                  var9 / 2)
                        : field_7000.field_4213,
                    field_7000.field_4212 +
                        field_7000.field_4206 +
                        (field_7000 as typeof field_7000 & { field_4187: { getWidth: () => number } }).field_4187.getWidth(),
                    field_7000.field_4213 +
                        field_7000.field_4207 +
                        (field_7000 as typeof field_7000 & { field_4187: { getHeight: () => number } }).field_4187.getHeight(),
                    field_7000.field_4216,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_7000 as typeof field_7000 & {
                            field_4187:
                                | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                | null;
                        }
                    ).field_4187,
                    false
                );
                (field_7000 as typeof field_7000 & { field_4187: { method_91: () => void } }).field_4187.method_91();
            }
            if (field_7000.field_4188 !== null) {
                let var11 = 0;
                if (field_7000.field_4184 !== null) {
                    var11 = field_7000.field_4213 - field_7000.field_4215;
                }
                (
                    FontRenderer.method_1187 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3: {
                            method_1177: () => { method_1178: () => unknown };
                            method_1179: () => unknown;
                            method_1180: (arg0: number) => unknown;
                            method_1181: (
                                arg0: number,
                                arg1: number
                            ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                            method_1182: (arg0: number) => { left: number; top: number };
                        },
                        arg4: number,
                        arg5: number,
                        arg6: number
                    ) => void) &
                        typeof FontRenderer.method_1187
                )(
                    (field_7000 as typeof field_7000 & { field_4192: string }).field_4192,
                    field_7000.field_4212 + field_7000.field_4208,
                    field_7000.field_4215 - var11,
                    (
                        field_7000 as typeof field_7000 & {
                            field_4188: {
                                method_1177: () => { method_1178: () => unknown };
                                method_1179: () => unknown;
                                method_1180: (arg0: number) => unknown;
                                method_1181: (
                                    arg0: number,
                                    arg1: number
                                ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                                method_1182: (arg0: number) => { left: number; top: number };
                            };
                        }
                    ).field_4188,
                    0,
                    TextAlignment.field_1319,
                    ((field_7000.field_4176 as HitmarkType).method_597() << 8) | field_7000.alpha
                );
            }
        }
    }
};

// 855 obf: bootstrap.bol.e
const method_5400 = (arg0: PlayerEntity, arg1: number): boolean => {
    let var1: number;

    if (!arg0.method_3003().method_2942()) {
        return true;
    }
    const var2 = arg0.method_3003().method_2940();
    if (!var2[0]) {
        return true;
    }
    if (!method_5396(arg0)) {
        return false;
    }
    for (let var3 = 0; var3 < var2.length; var3++) {
        if (var2[var3] === undefined) {
            return true;
        }
        const var4 = (var2 as { getFirst: () => unknown }[])[var3].getFirst();
        const var5 = (var4 as { method_1145: () => HeadbarType }).method_1145();
        let var6 = -1;
        let var7 = -1;
        const selector = arg0.method_2996();
        if (selector === PlayerGroupMembershipStatus.field_3160) {
            var6 = var5.method_242();
            var7 = var5.method_241();
        } else if (selector === PlayerGroupMembershipStatus.field_3161) {
            var6 = var5.method_244();
            var7 = var5.method_243();
        } else if (selector === PlayerGroupMembershipStatus.field_3159) {
            var6 = var5.method_240();
            var7 = var5.method_239();
        }
        let var8: {
            // 855 obf: bootstrap._kfo
            method_90: () => void;

            // 855 obf: bootstrap._ehs
            getHeight: () => number;

            // 855 obf: bootstrap._ehq
            getWidth: () => number;

            // 855 obf: bootstrap._kfp
            method_91: () => void;
        } | null = null;
        let var9: {
            // 855 obf: bootstrap._kfo
            method_90: () => void;

            // 855 obf: bootstrap._ehs
            getHeight: () => number;

            // 855 obf: bootstrap._ehq
            getWidth: () => number;

            // 855 obf: bootstrap._kfp
            method_91: () => void;
        } | null = null;
        if (var6 !== -1) {
            var8 = (
                var5 as {
                    method_245: (
                        arg0: {
                            // 855 obf: bootstrap._mhp
                            field_1107: {
                                method_473: (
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
                                method_478: (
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
                                        | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                        | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        },
                        arg1: number
                    ) => {
                        // 855 obf: bootstrap._kfo
                        method_90: () => void;

                        // 855 obf: bootstrap._ehs
                        getHeight: () => number;

                        // 855 obf: bootstrap._ehq
                        getWidth: () => number;

                        // 855 obf: bootstrap._kfp
                        method_91: () => void;
                    } | null;
                }
            ).method_245(field_6993, var6);
            if (var8 !== null && var8 !== undefined) {
                var8.method_90();
            }
        }
        if (var7 !== -1) {
            var9 = (
                var5 as {
                    method_245: (
                        arg0: {
                            // 855 obf: bootstrap._mhp
                            field_1107: {
                                method_473: (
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
                                method_478: (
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
                                        | { method_90: () => void; getWidth: () => number; getHeight: () => number; method_91: () => void }
                                        | { method_90: () => void; getHeight: () => number; getWidth: () => number; method_91: () => void }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        },
                        arg1: number
                    ) => {
                        // 855 obf: bootstrap._kfo
                        method_90: () => void;

                        // 855 obf: bootstrap._ehs
                        getHeight: () => number;

                        // 855 obf: bootstrap._ehq
                        getWidth: () => number;

                        // 855 obf: bootstrap._kfp
                        method_91: () => void;
                    } | null;
                }
            ).method_245(field_6993, var7);
            if (var9 !== null && var9 !== undefined) {
                var9.method_90();
            }
        }
        if (var8 === null || var9 === null) {
            continue;
        }
        let var10 = 255;
        let var11 = 0xffffffff;
        const var12 = arg1 - (var4 as { method_2924: () => number }).method_2924();

        const var13 = (var9.getWidth() * (var4 as { method_2926: () => number }).method_2926()) / 255;
        if ((var4 as { method_2927: () => number }).method_2927() > var12) {
            const var14 = var5.method_237() === 0 ? 0 : Math.floor(var12 / var5.method_237()) * var5.method_237();
            const var15 = (var9.getWidth() * (var4 as { method_2925: () => number }).method_2925()) / 255;
            var1 = var15 + ((var13 - var15) * var14) / (var4 as { method_2927: () => number }).method_2927();
        } else {
            var1 = var13;
            const var16 = (var4 as { method_2927: () => number }).method_2927() + var5.method_238() - var12;
            if (var5.method_236() >= 0) {
                var10 = (var16 * 256) / (var5.method_238() - var5.method_236());
                if (var10 > 255) {
                    var10 = 255;
                }
                if (var10 < 0) {
                    var10 = 0;
                }
                var11 = var10 + 0xffffff00;
            }
        }
        if ((var4 as { method_2926: () => number }).method_2926() > 0 && var1 < 2) {
            var1 = 2;
        }
        const var17 = var8.getHeight();
        const var18 = field_6995.x - var8.getWidth() / 2;
        field_6995.y -= var17;
        field_6993.field_1107.method_478(
            var18,
            field_6995.y,
            var18 + var8.getWidth(),
            field_6995.y + var8.getHeight(),
            var11,
            0,
            0,
            1,
            1,
            var8,
            false
        );
        var8.method_91();
        field_6993.field_1107.method_478(
            var18,
            field_6995.y,
            var18 + var1,
            field_6995.y + var9.getHeight(),
            var11,
            0,
            0,
            1,
            1,
            var9,
            false
        );
        var9.method_91();
        field_6995.y -= HeadbarConstants.field_434;
    }
    return true;
};

// 855 obf: bootstrap.bol.t
const method_5401 = (
    arg0: {
        method_3005: () => {
            method_1144: () => string;
            mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_1177: () => unknown }, arg4: number) => void;
        };
        method_229: (arg0: Float32Array) => void;
        method_1845: () => number;
        method_1814: () => unknown;
    },
    arg1: number
): boolean => {
    if (!method_5396(arg0)) {
        return false;
    }
    const var1 = arg0.method_3005();
    if (field_7001 !== undefined) {
        field_6995.y -= field_7001 + 2;
    }
    if (var1 === undefined) {
        return true;
    }
    const var2 = HardCodedSprites.field_1324.field_1327.field_330;
    if (var2 === -1) {
        return true;
    }
    const var3 = field_6990.field_1601.method_1200(var2);
    if (var3 === null) {
        return true;
    }
    field_7003.x = field_6995.x;
    field_7003.y = field_6995.y + 4;
    field_7003.width =
        (FontRenderer.method_1190 as ((arg0: string, arg1: typeof var3, arg2: null) => number) & typeof FontRenderer.method_1190)(
            var1.method_1144(),
            var3,
            null
        ) / 2;
    (field_7003.rect as { method_1147: (arg0: { method_924: () => unknown[] }) => unknown; method_924: () => number[] } | Rect) = (
        Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
    )({
        minPoint: [
            field_7003.x - field_7003.width,
            field_7003.y -
                (var3.method_1177() as ({ method_1178: unknown } | { method_1184: unknown }) & { method_1184: () => number }).method_1184()
        ],
        maxPoint: [
            field_7003.x + field_7003.width,
            field_7003.y +
                (var3.method_1177() as ({ method_1178: unknown } | { method_1184: unknown }) & { method_1178: () => number }).method_1178()
        ]
    });
    let var4 = true;
    while (var4) {
        var4 = false;
        for (let var5 = 0; var5 < field_7002.length; var5++) {
            if (field_7003.rect.method_1147(field_7002[var5])) {
                field_7003.y =
                    field_7002[var5].method_924()[1] +
                    (
                        var3.method_1177() as ({ method_1178: unknown } | { method_1184: unknown }) & { method_1184: () => number }
                    ).method_1184() +
                    2;
                (field_7003.rect as
                    { method_1147: (arg0: { method_924: () => unknown[] }) => unknown; method_924: () => number[] } | Rect) = (
                    Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
                )({
                    minPoint: [
                        field_7003.x - field_7003.width,
                        field_7003.y -
                            (
                                var3.method_1177() as ({ method_1178: unknown } | { method_1184: unknown }) & { method_1184: () => number }
                            ).method_1184()
                    ],
                    maxPoint: [
                        field_7003.x + field_7003.width,
                        field_7003.y +
                            (
                                var3.method_1177() as ({ method_1178: unknown } | { method_1184: unknown }) & { method_1178: () => number }
                            ).method_1178()
                    ]
                });
                if (field_7003.y > field_6998.y + field_6998.field_134) {
                    return true;
                }
                var4 = true;
            }
        }
    }
    field_7002[field_7002.length] = field_7003.rect;
    var1.mainDraw(
        field_7003.x,
        field_7003.y -
            (var3.method_1177() as ({ method_1178: unknown } | { method_1184: unknown }) & { method_1184: () => number }).method_1184(),
        field_7003.width,
        var3,
        arg1
    );
    return true;
};

// 855 obf: bootstrap.bol.G
method_5392 = (arg0) => {
    field_6994 = false;
    if (!method_5396(arg0)) {
        return;
    }
    const var1 = arg0.method_3406();
    if (var1 === undefined || !var1.method_230()) {
        return;
    }
    arg0.method_2413(field_6999);
    const var2 = field_6999.pack();
    if (field_7004[var2] === undefined) {
        field_7004[var2] = 1;
    } else {
        field_7004[var2]++;
    }
    const var3 =
        1 +
        field_6995.x +
        var1.field_430 * Math.floor((field_7004[var2] - 1) / 4) +
        (var1.field_431 * Math.floor((field_7004[var2] - 1) / 4) - 1);
    const var4 =
        1 + field_6995.y + var1.field_430 * ((field_7004[var2] - 1) % 4) + (var1.field_431 * Math.floor((field_7004[var2] - 1) % 4) - 1);
    var1.setPosition(var3, var4);
    (field_7007[field_7006++] as
        | {
              field_4174: number;
              icon: {
                  method_229: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  field_430: number;
                  method_231: () => { method_491: () => { method_120: unknown; method_114: unknown } } | { method_204: () => unknown };
              };
              method_1855: unknown;
          }
        | {
              icon: {
                  method_230: () => unknown;
                  field_430: number;
                  field_431: number;
                  setPosition: (arg0: number, arg1: number) => void;
                  method_232: () => unknown;
                  method_229: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  method_231: () => { method_491: () => unknown } | { method_204: () => unknown };
              };
              field_4174: number;
              method_1855: unknown;
          }) = {
        icon: var1,
        field_4174: var2,
        method_1855: arg0.method_3008()
    };
    if (var1.method_232()) {
        field_6990.field_1582.method_1375(arg0);
    }
};

// 855 obf: bootstrap.bol.j
method_5393 = (): void => {
    for (let var1 = 0; var1 < field_7006; var1++) {
        const var2 = field_7007[var1].field_4174;
        const var3 = field_7007[var1].icon;
        if (field_7004[var2] === undefined || field_7004[var2] <= 1) {
            continue;
        }
        if (!field_7007[var1].method_1855) {
            field_6993.field_1107.method_469(
                (var3.method_229() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: number }).x - 1,
                (var3.method_229() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: number }).y - 1,
                var3.field_430 + 2,
                var3.field_430 + 2,
                0xffff00ff,
                true
            );
        }
        const var4 = (
            var3.method_231() as ({ method_491: () => { method_120: unknown; method_114: unknown } } | { method_204: () => unknown }) & {
                method_491: () => SpriteAtlasManager;
            }
        ).method_491();
        const var5 = (var4 as { method_120: (arg0: unknown) => unknown }).method_120(
            (
                var3.method_231() as (
                    { method_491: () => { method_120: unknown; method_114: unknown } } | { method_204: () => unknown }
                ) & { method_204: () => unknown }
            ).method_204()
        );
        field_6993.field_1107.method_473(
            (var3.method_229() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: unknown }).x,
            (var3.method_229() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: unknown }).y,
            var3.field_430,
            var3.field_430,
            0xffffffff,
            (var5 as { field_144: unknown }).field_144,
            (var5 as { field_146: unknown }).field_146,
            (var5 as { field_145: unknown }).field_145,
            (var5 as { field_147: unknown }).field_147,
            (var4 as { method_114: () => unknown }).method_114(),
            false
        );
    }
};
