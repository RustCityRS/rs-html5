import type { HitmarkType } from '../../game/runetek5/config/hitmarktype/HitmarkType';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { HeadbarType } from '../../game/runetek5/config/headbartype/HeadbarType';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_11 } from '../../unidentified/class_11';
import type { class_3 } from '../../unidentified/class_3';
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

// 831 obf: bootstrap.bvb.n
let method_5225: (arg0: {
    method_3257: () => unknown;
    method_1818: () => boolean;
    method_1769: () => { field_1838: class_11 }[];
    method_942: (arg0: Float32Array) => void;
    method_1672: () => number;
    method_1641: () => unknown;
    method_1760: () => {
        method_1610: () => { getID: unknown; method_1598: unknown; method_1599: unknown; getParam: unknown; method_1600: unknown }[];
    };
    method_1753: () => unknown;
    method_1762: () => {
        method_1409: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_1385: () => unknown }, arg4: number) => void;
    };
}) => void;
// 831 obf: bootstrap.bvb.B
let method_5226: (arg0: {
    method_1818: () => boolean;
    method_1769: () => { field_1838: class_11 }[];
    method_942: (arg0: Float32Array) => void;
    method_1672: () => number;
    method_1641: () => unknown;
    method_1760: () => {
        method_1610: () => { getID: unknown; method_1598: unknown; method_1599: unknown; getParam: unknown; method_1600: unknown }[];
    };
    method_1753: () => unknown;
    method_1762: () => {
        method_1409: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_1385: () => unknown }, arg4: number) => void;
    };
}) => void;
// 831 obf: bootstrap.bvb.G
let method_5227: (arg0: {
    method_3977: () => {
        method_3974: () => unknown;
        field_4241: number;
        field_4242: number;
        setPosition: (arg0: number, arg1: number) => void;
        method_3976: () => boolean;
        method_942: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        method_3975: () => { method_814: () => unknown } | { method_798: () => unknown };
    };
    method_1782: (arg0: CoordGrid) => void;
    method_1767: () => unknown;
    method_942: (arg0: Float32Array) => void;
    method_1672: () => number;
    method_1641: () => unknown;
}) => void;
// 831 obf: bootstrap.bvb.j
let method_5228: () => void;

// 831 obf: bootstrap.bvb.s
let field_6929: {
    // 831 obf: bootstrap._bxs
    field_2119: {
        method_1607: () => number;
        getGraphicsDefaults: () => { method_3852: (arg0: number) => number } | { method_3853: (arg0: number) => number };
    };
    // 831 obf: bootstrap._il
    field_1946: typeof ConfigProvider;
    // 831 obf: bootstrap._bh
    field_936: {
        field_1543: class_3;
    };
    // 831 obf: bootstrap._om
    field_2177: {
        method_1961: (
            arg0:
                | ((arg0: {
                      method_3977: () => unknown;
                      method_1782: (arg0: unknown) => unknown;
                      method_1767: () => unknown;
                      method_942: (arg0: unknown) => unknown;
                      method_1672: () => unknown;
                      method_1641: () => unknown;
                  }) => undefined)
                | ((arg0: {
                      method_3257: () => unknown;
                      method_1818: () => unknown;
                      method_1769: () => unknown;
                      method_942: (arg0: unknown) => unknown;
                      method_1672: () => unknown;
                      method_1641: () => unknown;
                      method_1760: () => unknown;
                      method_1753: () => unknown;
                      method_1762: () => unknown;
                  }) => undefined)
        ) => void;
    };
    // 831 obf: bootstrap._cnv
    field_2178: {
        method_1899: (arg0: (arg0: PlayerEntity) => undefined) => void;
    };
    // 831 obf: bootstrap._cls
    field_2884: {
        method_1406: (
            arg0: number
        ) =>
            | { method_1385: () => { method_1386: unknown } | { method_1392: unknown } }
            | { method_1385: () => { method_1392: unknown } | { method_1386: unknown } };
    };
    // 831 obf: bootstrap._cnx
    field_3685: {
        method_3757: (arg0: {
            method_3977: () => {
                method_3974: unknown;
                field_4241: unknown;
                field_4242: unknown;
                setPosition: unknown;
                method_3976: unknown;
                method_942: unknown;
                method_3975: unknown;
            };
            method_1782: (arg0: CoordGrid) => void;
            method_1767: () => unknown;
            method_942: (arg0: Float32Array) => void;
            method_1672: () => number;
            method_1641: () => unknown;
        }) => void;
    };
};
// 831 obf: bootstrap.bvb.D
let field_6930: {
    // 831 obf: bootstrap._car
    method_1607: () => number;

    // 831 obf: bootstrap._cas
    getGraphicsDefaults: () => { method_3852: (arg0: number) => number } | { method_3853: (arg0: number) => number };
};
// 831 obf: bootstrap.bvb.I
let field_6931: {
    // 831 obf: bootstrap._equ
    method_1483: (arg0: number, arg1: unknown) => unknown;
};
// 831 obf: bootstrap.bvb.v
let field_6932: {
    // 831 obf: bootstrap._mit
    field_1543: {
        method_1067: (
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
        method_1072: (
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
                | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                | null,
            arg10: boolean
        ) => void;
        method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
    };
};
// 831 obf: bootstrap.bvb.C
let field_6933 = false;
// 831 obf: bootstrap.bvb.m
const field_6934 = {
    // 831 obf: bootstrap.bvb.x
    x: 0,
    // 831 obf: bootstrap.bvb.y
    y: 0
};
// 831 obf: bootstrap.bvb.c
const field_6935 = new Float32Array(3);
// 831 obf: bootstrap.bvb.h
const field_6936 = mat4.method_168();
// 831 obf: bootstrap.bvb.g
const field_6937 = {
    // 831 obf: bootstrap.bvb.x
    x: 0,
    // 831 obf: bootstrap.bvb.y
    y: 0,
    // 831 obf: bootstrap.bvb.w
    w: 0,
    // 831 obf: bootstrap.bvb._bxn
    field_1253: 0
};
// 831 obf: bootstrap.bvb.d
const field_6938 = new CoordGrid();
// 831 obf: bootstrap.bvb.q
const field_6939: {
    field_4243: Float32Array<ArrayBuffer>;
    field_876: number[] | Float32Array<ArrayBufferLike>;
    field_4247?: number;
    x?: number;
    y?: number;
    field_4261?: number;
    field_4263?: number;
    field_4264?: number;
    field_4265?: number;
    width?: number;
    field_4266?: number;
    field_4267?: number;
    field_4268?: number;
    field_4269?: number;
    field_4270?: number;
    field_4271?: number;
    field_4273?: number;
    field_4274?: number;
    field_4275?: number;
    field_4276?: number;
    field_4278?: number;
    field_4279?: number;
    field_4280?: number;
    field_4281?: number;
    field_4282?: number;
    field_4283?: number;
    field_4284?: number;
    field_4285?: number;
    alpha?: number;
    field_4286?: number;
    field_4245?: unknown;
    field_4246?: unknown;
    duration?: unknown;
    field_4248?: unknown;
    field_4249?: unknown;
    field_4250?: unknown;
    field_4251?: unknown;
    field_4252?: unknown;
    field_4253?: unknown;
    field_4254?: unknown;
    field_4255?: unknown;
    field_4256?: unknown;
    field_4257?: unknown;
    field_4258?: unknown;
    field_4259?: unknown;
    field_4260?: unknown;
    field_4262?: unknown;
    field_4272?: number;
    field_4277?: number;
} = {
    // 831 obf: bootstrap.bvb._bxp
    field_4243: new Float32Array(3),
    // 831 obf: bootstrap.bvb._bxq
    field_876: mat4.method_168()
};
// 831 obf: bootstrap.bvb.E
let field_6940: number | undefined = undefined;
// 831 obf: bootstrap.bvb.z
let field_6941: { method_990: () => number[] }[] = [];
// 831 obf: bootstrap.bvb.x
const field_6942 = {
    // 831 obf: bootstrap.bvb._bxp
    field_4243: new Float32Array(3),
    // 831 obf: bootstrap.bvb._bxq
    field_876: mat4.method_168()
} as {
    // 831 obf: bootstrap._bxp
    field_4243: Float32Array;
    // 831 obf: bootstrap._bxq
    field_876: unknown;
    // 831 obf: bootstrap.x
    x: number;
    // 831 obf: bootstrap.y
    y: number;
    // 831 obf: bootstrap.width
    width: number;
    // 831 obf: bootstrap.rect
    rect: { method_1916: (arg0: { method_990: () => unknown[] }) => unknown; method_990: () => number[] };
};
// 831 obf: bootstrap.bvb.A
let field_6943: number[] = [];
// 831 obf: bootstrap.bvb.u
const field_6944 = 256;
// 831 obf: bootstrap.bvb.a
let field_6945 = 0;
// 831 obf: bootstrap.bvb.o
const field_6946 = new Array<{
    field_4244: number;
    icon: {
        method_942: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        field_4241: number;
        method_3975: () => { method_814: () => { method_791: unknown; method_767: unknown } } | { method_798: () => unknown };
    };
    method_2252: unknown;
}>(field_6944);

// 831 obf: bootstrap.bvb.t
// 831 obf: bootstrap.bvb
export class EntityOverlay {
    private constructor() {}

    // 831 obf: bootstrap.bvb.y
    // 831 obf: bootstrap.bvb._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bxs
        field_2119: {
            method_1607: () => number;
            getGraphicsDefaults: () => { method_3852: (arg0: number) => number } | { method_3853: (arg0: number) => number };
        };
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
        // 831 obf: bootstrap._bh
        field_936: {
            field_1543: class_3;
        };
        // 831 obf: bootstrap._om
        field_2177: {
            method_1961: (
                arg0:
                    | ((arg0: {
                          method_3977: () => unknown;
                          method_1782: (arg0: unknown) => unknown;
                          method_1767: () => unknown;
                          method_942: (arg0: unknown) => unknown;
                          method_1672: () => unknown;
                          method_1641: () => unknown;
                      }) => undefined)
                    | ((arg0: {
                          method_3257: () => unknown;
                          method_1818: () => unknown;
                          method_1769: () => unknown;
                          method_942: (arg0: unknown) => unknown;
                          method_1672: () => unknown;
                          method_1641: () => unknown;
                          method_1760: () => unknown;
                          method_1753: () => unknown;
                          method_1762: () => unknown;
                      }) => undefined)
            ) => void;
        };
        // 831 obf: bootstrap._cnv
        field_2178: {
            method_1899: (arg0: (arg0: PlayerEntity) => undefined) => void;
        };
        // 831 obf: bootstrap._cls
        field_2884: {
            method_1406: (
                arg0: number
            ) =>
                | { method_1385: () => { method_1386: unknown } | { method_1392: unknown } }
                | { method_1385: () => { method_1392: unknown } | { method_1386: unknown } };
        };
        // 831 obf: bootstrap._cnx
        field_3685: {
            method_3757: (arg0: {
                method_3977: () => {
                    method_3974: unknown;
                    field_4241: unknown;
                    field_4242: unknown;
                    setPosition: unknown;
                    method_3976: unknown;
                    method_942: unknown;
                    method_3975: unknown;
                };
                method_1782: (arg0: CoordGrid) => void;
                method_1767: () => unknown;
                method_942: (arg0: Float32Array) => void;
                method_1672: () => number;
                method_1641: () => unknown;
            }) => void;
        };
    }): void {
        field_6929 = arg0;
        field_6930 = field_6929.field_2119;
        field_6931 = field_6929.field_1946;
        field_6932 = field_6929.field_936;
    }

    // 831 obf: bootstrap.bvb._sg
    static method_434(arg0?: unknown): void {
        if (field_6943.length > 0) {
            field_6943 = [];
        }
        field_6945 = 0;
        (field_6929.field_2177.method_1961 as ((arg0: typeof method_5227) => void) & typeof field_6929.field_2177.method_1961)(method_5227);
    }

    // 831 obf: bootstrap.bvb.F
    // 831 obf: bootstrap.bvb._iv
    static mainDraw(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
            // 831 obf: bootstrap.w
            w: number;
            // 831 obf: bootstrap._bxn
            field_1253: number;
        }
    ): void {
        field_6937.x = arg2.x;
        field_6937.y = arg2.y;
        field_6937.w = arg2.w;
        field_6937.field_1253 = arg2.field_1253;
        (field_6929.field_2177.method_1961 as ((arg0: typeof method_5225) => void) & typeof field_6929.field_2177.method_1961)(method_5225);
        method_5228();
        (field_6929.field_2178.method_1899 as ((arg0: typeof method_5226) => void) & typeof field_6929.field_2178.method_1899)(method_5226);
        field_6941 = [];
    }
}

// 831 obf: bootstrap.bvb.n
method_5225 = (arg0) => {
    const var1 = arg0.method_3257();
    if (var1 === null || var1 === undefined) {
        return;
    }
    method_5226(arg0);
};

// 831 obf: bootstrap.bvb.b
const method_5231 = (arg0: {
    method_942: (arg0: Float32Array) => void;
    method_1672: () => number;
    method_1641: () => unknown;
}): boolean => {
    if (field_6933) {
        if (field_6934.y <= 0) {
            return false;
        } else {
            return true;
        }
    }
    arg0.method_942(field_6935);
    field_6935[1] += arg0.method_1672();
    (
        ScreenSpace.method_2419 as ((arg0: typeof field_6935, arg1: unknown) => ReturnType<typeof ScreenSpace.method_2419>) &
            typeof ScreenSpace.method_2419
    )(field_6935, arg0.method_1641());
    if (!ScreenSpace.method_2420(field_6935)) {
        return false;
    }
    field_6934.x = field_6937.x + ((field_6935[0] + 1) * field_6937.w) / 2;
    field_6934.y = field_6937.y + ((field_6935[1] + 1) * field_6937.field_1253) / 2;
    field_6933 = true;
    return true;
};

// 831 obf: bootstrap.bvb.B
method_5226 = (arg0) => {
    if (field_6940 === undefined) {
        const var1 = (HardCodedSprites.field_2179.field_2182 as { field_1267: number }).field_1267;
        if (var1 !== -1) {
            const var2 = field_6929.field_2884.method_1406(var1);
            if (var2 !== null) {
                field_6940 =
                    (
                        var2.method_1385() as ({ method_1386: unknown } | { method_1392: unknown }) & { method_1386: () => number }
                    ).method_1386() +
                    (
                        var2.method_1385() as ({ method_1386: unknown } | { method_1392: unknown }) & { method_1392: () => number }
                    ).method_1392();
            }
        }
    }
    field_6933 = false;
    const var3 = field_6930.method_1607();
    method_5234(arg0, var3);
    if (!method_5236(arg0, var3) || !(method_5235 as ((arg0_2: typeof arg0, arg1: number) => boolean) & typeof method_5235)(arg0, var3) || !method_5232(arg0)) {
        return;
    }
};

// 831 obf: bootstrap.bvb.i
const method_5232 = (arg0: {
    method_1818: () => boolean;
    method_1769: () => { field_1838: { method_814: () => unknown; method_798: () => unknown } }[];
    method_942: (arg0: Float32Array) => void;
    method_1672: () => number;
    method_1641: () => unknown;
}): boolean => {
    if (arg0.method_1818 !== undefined && arg0.method_1818() === true) {
        return true;
    }
    const var1 = arg0.method_1769();
    if (var1 === null) {
        return true;
    }
    if (!method_5231(arg0)) {
        return false;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        if (var1[var2] !== undefined && var1[var2] !== null) {
            field_6934.y -=
                method_5233(
                    var1[var2] as {
                        // 831 obf: bootstrap._cgb
                        field_1838: {
                            method_814: () => {
                                method_791: (arg0: unknown) => {
                                    field_1260: number;
                                    field_1261: number;
                                    field_1094: unknown;
                                    field_1095: unknown;
                                    field_1096: unknown;
                                    field_1097: unknown;
                                };
                                method_767: () => unknown;
                            };
                            method_798: () => unknown;
                        };
                    },
                    field_6934.x,
                    field_6934.y
                ) + 2;
        }
    }
    return true;
};

// 831 obf: bootstrap.bvb.k
const method_5233 = (
    arg0: {
        // 831 obf: bootstrap._cgb
        field_1838: {
            method_814: () => {
                method_791: (arg0: unknown) => {
                    field_1260: number;
                    field_1261: number;
                    field_1094: unknown;
                    field_1095: unknown;
                    field_1096: unknown;
                    field_1097: unknown;
                };
                method_767: () => unknown;
            };
            method_798: () => unknown;
        };
    },
    arg1: number,
    arg2: number
): number => {
    const var1 = arg0.field_1838.method_814();
    const var2 = var1.method_791(arg0.field_1838.method_798());

    field_6932.field_1543.method_1067(
        arg1 - var2.field_1260 / 2,
        arg2 - var2.field_1261,
        var2.field_1260,
        var2.field_1261,
        0xffffffff,
        var2.field_1094,
        var2.field_1095,
        var2.field_1096,
        var2.field_1097,
        var1.method_767(),
        false
    );
    return var2.field_1261;
};

// 831 obf: bootstrap.bvb.H
const method_5234 = (
    arg0: {
        method_1760: () => {
            method_1610: () => { getID: unknown; method_1598: unknown; method_1599: unknown; getParam: unknown; method_1600: unknown }[];
        };
        method_1672: () => number;
        method_942: (arg0: Float32Array) => void;
        method_1641: () => unknown;
    },
    arg1: number
): void => {
    const var1 = arg0.method_1760().method_1610();
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 === undefined) {
            continue;
        }
        field_6939.field_4245 = null;
        field_6939.field_4246 = null;
        field_6939.duration = 0;
        if ((var3.getID as () => number)() >= 0) {
            if ((var3.method_1598 as () => number)() <= arg1) {
                continue;
            }
            field_6939.field_4245 = field_6931.method_1483(Js5ConfigGroup_.field_1297.field_1267, (var3.getID as () => unknown)());
            if (field_6939.field_4245 === null) {
                continue;
            }
            if ((field_6939.field_4245 as HitmarkType).method_2014()) {
                field_6939.field_4245 = (field_6939.field_4245 as HitmarkType).method_2015();
                if (field_6939.field_4245 === null) {
                    continue;
                }
            }
            field_6939.duration = (field_6939.field_4245 as HitmarkType).method_1604();
        }
        if ((var3.method_1599 as () => number)() >= 0) {
            field_6939.field_4246 = field_6931.method_1483(Js5ConfigGroup_.field_1297.field_1267, (var3.method_1599 as () => unknown)());
            if (field_6939.field_4246 === null) {
                continue;
            }
            if ((field_6939.field_4246 as HitmarkType).method_2014()) {
                field_6939.field_4246 = (field_6939.field_4246 as HitmarkType).method_2015();
                if (field_6939.field_4246 === null) {
                    continue;
                }
            }
        }
        if (field_6939.field_4245 === null || (var3.method_1598 as () => number)() - (field_6939 as typeof field_6939 & { duration: number }).duration > arg1) {
            continue;
        }
        field_6939.field_4247 = arg0.method_1672();
        arg0.method_942(field_6939.field_4243);
        field_6939.field_4243[1] += field_6939.field_4247;
        (
            ScreenSpace.method_2419 as ((arg0: Float32Array<ArrayBuffer>, arg1: unknown) => ReturnType<typeof ScreenSpace.method_2419>) &
                typeof ScreenSpace.method_2419
        )(field_6939.field_4243, arg0.method_1641());
        if (!ScreenSpace.method_2420(field_6939.field_4243)) {
            continue;
        }
        field_6939.x = field_6937.x + ((field_6939.field_4243[0] + 1) * field_6937.w) / 2;
        field_6939.y = field_6937.y + ((field_6939.field_4243[1] + 1) * field_6937.field_1253) / 2;
        field_6939.x += (
            field_6930.getGraphicsDefaults() as ({ method_3852: (arg0: number) => number } | { method_3853: (arg0: number) => number }) & {
                method_3852: (arg0: number) => number;
            }
        ).method_3852(var2);
        field_6939.y += (
            field_6930.getGraphicsDefaults() as ({ method_3852: (arg0: number) => number } | { method_3853: (arg0: number) => number }) & {
                method_3853: (arg0: number) => number;
            }
        ).method_3853(var2);
        field_6939.field_4248 = (
            field_6939 as typeof field_6939 & {
                field_4245: {
                    method_2010: (arg0: {
                        // 831 obf: bootstrap._mit
                        field_1543: {
                            method_1067: (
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
                            method_1072: (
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
                                    | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                                    | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_4245.method_2010(field_6932);
        if (field_6939.field_4248 !== null) {
            (field_6939 as typeof field_6939 & { field_4248: { method_417: () => void } }).field_4248.method_417();
        }
        field_6939.field_4249 = (
            field_6939 as typeof field_6939 & {
                field_4245: {
                    method_2011: (arg0: {
                        // 831 obf: bootstrap._mit
                        field_1543: {
                            method_1067: (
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
                            method_1072: (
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
                                    | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                                    | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_4245.method_2011(field_6932);
        if (field_6939.field_4249 !== null) {
            (field_6939 as typeof field_6939 & { field_4249: { method_417: () => void } }).field_4249.method_417();
        }
        field_6939.field_4250 = (
            field_6939 as typeof field_6939 & {
                field_4245: {
                    method_2012: (arg0: {
                        // 831 obf: bootstrap._mit
                        field_1543: {
                            method_1067: (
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
                            method_1072: (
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
                                    | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                                    | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_4245.method_2012(field_6932);
        if (field_6939.field_4250 !== null) {
            (field_6939 as typeof field_6939 & { field_4250: { method_417: () => void } }).field_4250.method_417();
        }
        field_6939.field_4251 = (
            field_6939 as typeof field_6939 & {
                field_4245: {
                    method_2013: (arg0: {
                        // 831 obf: bootstrap._mit
                        field_1543: {
                            method_1067: (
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
                            method_1072: (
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
                                    | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                                    | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_4245.method_2013(field_6932);
        if (field_6939.field_4251 !== null) {
            (field_6939 as typeof field_6939 & { field_4251: { method_417: () => void } }).field_4251.method_417();
        }
        field_6939.field_4252 = (field_6939.field_4245 as HitmarkType).method_2003();
        if (field_6939.field_4252 === -1) {
            field_6939.field_4252 = (HardCodedSprites.field_2179.field_2180 as { field_1267: unknown }).field_1267;
        }
        field_6939.field_4253 = FontProvider.method_1406((field_6939 as typeof field_6939 & { field_4252: number }).field_4252);
        field_6939.field_4254 = null;
        field_6939.field_4255 = null;
        field_6939.field_4256 = null;
        field_6939.field_4257 = null;
        field_6939.field_4258 = null;
        if (field_6939.field_4246 !== null) {
            field_6939.field_4254 = (
                field_6939 as typeof field_6939 & {
                    field_4246: {
                        method_2010: (arg0: {
                            // 831 obf: bootstrap._mit
                            field_1543: {
                                method_1067: (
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
                                method_1072: (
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
                                        | {
                                              method_417: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_418: () => void;
                                          }
                                        | {
                                              method_417: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_418: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_4246.method_2010(field_6932);
            if (field_6939.field_4254 !== null) {
                (field_6939 as typeof field_6939 & { field_4254: { method_417: () => void } }).field_4254.method_417();
            }
            field_6939.field_4255 = (
                field_6939 as typeof field_6939 & {
                    field_4246: {
                        method_2011: (arg0: {
                            // 831 obf: bootstrap._mit
                            field_1543: {
                                method_1067: (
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
                                method_1072: (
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
                                        | {
                                              method_417: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_418: () => void;
                                          }
                                        | {
                                              method_417: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_418: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_4246.method_2011(field_6932);
            if (field_6939.field_4255 !== null) {
                (field_6939 as typeof field_6939 & { field_4255: { method_417: () => void } }).field_4255.method_417();
            }
            field_6939.field_4256 = (
                field_6939 as typeof field_6939 & {
                    field_4246: {
                        method_2012: (arg0: {
                            // 831 obf: bootstrap._mit
                            field_1543: {
                                method_1067: (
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
                                method_1072: (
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
                                        | {
                                              method_417: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_418: () => void;
                                          }
                                        | {
                                              method_417: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_418: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_4246.method_2012(field_6932);
            if (field_6939.field_4256 !== null) {
                (field_6939 as typeof field_6939 & { field_4256: { method_417: () => void } }).field_4256.method_417();
            }
            field_6939.field_4257 = (
                field_6939 as typeof field_6939 & {
                    field_4246: {
                        method_2013: (arg0: {
                            // 831 obf: bootstrap._mit
                            field_1543: {
                                method_1067: (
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
                                method_1072: (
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
                                        | {
                                              method_417: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_418: () => void;
                                          }
                                        | {
                                              method_417: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_418: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_4246.method_2013(field_6932);
            if (field_6939.field_4257 !== null) {
                (field_6939 as typeof field_6939 & { field_4257: { method_417: () => void } }).field_4257.method_417();
            }
            field_6939.field_4259 = (field_6939.field_4246 as HitmarkType).method_2003();
            if (field_6939.field_4259 === -1) {
                field_6939.field_4259 = (HardCodedSprites.field_2179.field_2180 as { field_1267: unknown }).field_1267;
            }
            field_6939.field_4258 = FontProvider.method_1406((field_6939 as typeof field_6939 & { field_4259: number }).field_4259);
        }
        field_6939.field_4260 = null;
        field_6939.field_4261 = 0;
        field_6939.field_4262 = null;
        field_6939.field_4263 = 0;
        if (field_6939.field_4253 !== null) {
            field_6939.field_4260 = (
                field_6939 as typeof field_6939 & { field_4245: { method_1409: (arg0: unknown) => unknown } }
            ).field_4245.method_1409((var3.getParam as () => unknown)());
            field_6939.field_4261 = (
                FontRenderer.method_1398 as ((
                    arg0: string,
                    arg1: {
                        method_1385: () => {
                            method_1393: (arg0: unknown) => unknown;
                            method_1394: (arg0: unknown, arg1: unknown) => unknown;
                        };
                    }
                ) => number) &
                    typeof FontRenderer.method_1398
            )(
                (field_6939 as typeof field_6939 & { field_4260: string }).field_4260,
                (
                    field_6939 as typeof field_6939 & {
                        field_4253: {
                            method_1385: () => {
                                method_1393: (arg0: unknown) => unknown;
                                method_1394: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        };
                    }
                ).field_4253
            );
        }
        if (field_6939.field_4258 != null) {
            field_6939.field_4262 = (
                field_6939 as typeof field_6939 & { field_4246: { method_1409: (arg0: unknown) => unknown } }
            ).field_4246.method_1409((var3.method_1600 as () => unknown)());
            field_6939.field_4263 = (
                FontRenderer.method_1398 as ((
                    arg0: string,
                    arg1: {
                        method_1385: () => {
                            method_1393: (arg0: unknown) => unknown;
                            method_1394: (arg0: unknown, arg1: unknown) => unknown;
                        };
                    }
                ) => number) &
                    typeof FontRenderer.method_1398
            )(
                (field_6939 as typeof field_6939 & { field_4262: string }).field_4262,
                (
                    field_6939 as typeof field_6939 & {
                        field_4258: {
                            method_1385: () => {
                                method_1393: (arg0: unknown) => unknown;
                                method_1394: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        };
                    }
                ).field_4258
            );
        }
        field_6939.field_4264 = 0;
        field_6939.field_4265 = 0;
        if (field_6939.field_4249 !== null) {
            field_6939.field_4264 = Math.ceil(
                field_6939.field_4261 / (field_6939 as typeof field_6939 & { field_4249: { getWidth: () => number } }).field_4249.getWidth()
            );
        }
        if (field_6939.field_4255 !== null) {
            field_6939.field_4265 = Math.ceil(
                field_6939.field_4263 / (field_6939 as typeof field_6939 & { field_4255: { getWidth: () => number } }).field_4255.getWidth()
            );
        }
        field_6939.width = 0;
        field_6939.field_4266 = field_6939.width;
        if (field_6939.field_4248 !== null) {
            field_6939.width += (field_6939 as typeof field_6939 & { field_4248: { getWidth: () => number } }).field_4248.getWidth();
        }
        field_6939.width += HitmarkConstants.field_2142;
        field_6939.field_4267 = field_6939.width;
        if (field_6939.field_4250 !== null) {
            field_6939.width += (field_6939 as typeof field_6939 & { field_4250: { getWidth: () => number } }).field_4250.getWidth();
        }
        field_6939.field_4268 = field_6939.width;
        field_6939.field_4269 = field_6939.width;
        field_6939.field_4269 += field_6939.field_4261 / 2;
        if (field_6939.field_4249 !== null) {
            field_6939.field_4270 =
                (field_6939 as typeof field_6939 & { field_4249: { getWidth: () => number } }).field_4249.getWidth() *
                field_6939.field_4264;
            field_6939.width += field_6939.field_4270;
        } else {
            field_6939.width += field_6939.field_4261;
        }
        field_6939.field_4271 = field_6939.width;
        if (field_6939.field_4251 !== null) {
            field_6939.width += (field_6939 as typeof field_6939 & { field_4251: { getWidth: () => number } }).field_4251.getWidth();
        }
        const var4 = (field_6939.field_4245 as HitmarkType).method_2008();
        field_6939.field_4267 += var4;
        field_6939.field_4268 += var4;
        field_6939.field_4271 += var4;
        field_6939.field_4272 = (field_6939.field_4245 as HitmarkType).method_2009();
        field_6939.field_4273 = 0;
        field_6939.field_4274 = 0;
        field_6939.field_4275 = 0;
        field_6939.field_4276 = 0;
        field_6939.field_4277 = 0;
        field_6939.field_4278 = 0;
        if (field_6939.field_4246 !== null) {
            field_6939.width += HitmarkConstants.field_2142;
            field_6939.field_4273 = field_6939.width;
            if (field_6939.field_4254 !== null) {
                field_6939.width += (field_6939 as typeof field_6939 & { field_4254: { getWidth: () => number } }).field_4254.getWidth();
            }
            field_6939.width += HitmarkConstants.field_2142;
            field_6939.field_4274 = field_6939.width;
            if (field_6939.field_4256 !== null) {
                field_6939.width += (field_6939 as typeof field_6939 & { field_4256: { getWidth: () => number } }).field_4256.getWidth();
            }
            field_6939.field_4275 = field_6939.width;
            field_6939.field_4278 = field_6939.width;
            field_6939.field_4278 += field_6939.field_4263 / 2;
            if (field_6939.field_4255 !== null) {
                field_6939.field_4270 =
                    (field_6939 as typeof field_6939 & { field_4255: { getWidth: () => number } }).field_4255.getWidth() *
                    field_6939.field_4265;
                field_6939.width += field_6939.field_4270;
            } else {
                field_6939.width += field_6939.field_4263;
            }
            field_6939.field_4276 = field_6939.width;
            if (field_6939.field_4257 !== null) {
                field_6939.width += (field_6939 as typeof field_6939 & { field_4257: { getWidth: () => number } }).field_4257.getWidth();
            }
            const var5 = (field_6939.field_4246 as HitmarkType).method_2008();
            field_6939.field_4274 += var5;
            field_6939.field_4275 += var5;
            field_6939.field_4276 += var5;
            field_6939.field_4277 = (field_6939.field_4246 as HitmarkType).method_2009();
        }
        field_6939.field_4279 = (var3.method_1598 as () => number)() - arg1;
        field_6939.field_4280 =
            (field_6939.field_4245 as HitmarkType).method_2004() -
            ((field_6939.field_4245 as HitmarkType).method_2004() * field_6939.field_4279) /
                (field_6939 as typeof field_6939 & { field_4245: { method_1604: () => number } }).field_4245.method_1604();
        field_6939.field_4281 =
            (field_6939.field_4245 as HitmarkType).method_2005() +
            ((field_6939.field_4245 as HitmarkType).method_2005() * field_6939.field_4279) /
                (field_6939 as typeof field_6939 & { field_4245: { method_1604: () => number } }).field_4245.method_1604();
        field_6939.field_4282 = field_6939.x - (field_6939.width >> 1) + field_6939.field_4280;
        field_6939.field_4283 = field_6939.y + HitmarkConstants.field_2143 + field_6939.field_4281;
        field_6939.field_4284 = field_6939.field_4283 + HitmarkConstants.field_2144 + (field_6939.field_4245 as HitmarkType).method_2007();
        field_6939.field_4285 = 0;
        if (field_6939.field_4246 !== null) {
            field_6939.field_4285 =
                field_6939.field_4283 + HitmarkConstants.field_2144 + (field_6939.field_4246 as HitmarkType).method_2007();
        }
        field_6939.alpha = 255;
        if ((field_6939.field_4245 as HitmarkType).method_2006() >= 0) {
            field_6939.alpha =
                (field_6939.field_4279 * 255) /
                ((field_6939 as typeof field_6939 & { duration: number }).duration - (field_6939.field_4245 as HitmarkType).method_2006());
            if (field_6939.alpha > 255) {
                field_6939.alpha = 255;
            }
            if (field_6939.alpha < 0) {
                field_6939.alpha = 0;
            }
        }
        field_6939.field_4286 = field_6939.alpha + 0xffffff00;
        let var6 = 0;
        if (field_6939.field_4248 !== null) {
            var6 = (field_6939 as typeof field_6939 & { field_4248: { getWidth: () => number } }).field_4248.getWidth();
            field_6932.field_1543.method_1072(
                field_6939.field_4282 + field_6939.field_4266,
                field_6939.field_4283,
                field_6939.field_4282 + field_6939.field_4266 + var6,
                field_6939.field_4283 +
                    (field_6939 as typeof field_6939 & { field_4248: { getHeight: () => number } }).field_4248.getHeight(),
                field_6939.field_4286,
                0,
                0,
                1,
                1,
                (
                    field_6939 as typeof field_6939 & {
                        field_4248:
                            | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                            | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                            | null;
                    }
                ).field_4248,
                false
            );
            (field_6939 as typeof field_6939 & { field_4248: { method_418: () => void } }).field_4248.method_418();
        }
        if (field_6939.field_4250 !== null) {
            field_6932.field_1543.method_1072(
                field_6939.field_4282 + field_6939.field_4267,
                var6 > 0
                    ? field_6939.field_4283 -
                          ((field_6939 as typeof field_6939 & { field_4250: { getHeight: () => number } }).field_4250.getHeight() / 2 -
                              var6 / 2)
                    : field_6939.field_4283,
                field_6939.field_4282 +
                    field_6939.field_4267 +
                    (field_6939 as typeof field_6939 & { field_4250: { getWidth: () => number } }).field_4250.getWidth() +
                    (field_6939 as typeof field_6939 & { backgroundOffsetX: number }).backgroundOffsetX,
                field_6939.field_4283 +
                    field_6939.field_4272 +
                    (field_6939 as typeof field_6939 & { field_4250: { getHeight: () => number } }).field_4250.getHeight(),
                field_6939.field_4286,
                0,
                0,
                1,
                1,
                (
                    field_6939 as typeof field_6939 & {
                        field_4250:
                            | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                            | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                            | null;
                    }
                ).field_4250,
                false
            );
            (field_6939 as typeof field_6939 & { field_4250: { method_418: () => void } }).field_4250.method_418();
        }
        if (field_6939.field_4249 !== null) {
            for (let var7 = 0; var7 < field_6939.field_4264; var7++) {
                field_6932.field_1543.method_1072(
                    field_6939.field_4282 +
                        field_6939.field_4268 +
                        var7 * (field_6939 as typeof field_6939 & { field_4249: { getWidth: () => number } }).field_4249.getWidth(),
                    var6 > 0
                        ? field_6939.field_4283 -
                              ((field_6939 as typeof field_6939 & { field_4249: { getHeight: () => number } }).field_4249.getHeight() / 2 -
                                  var6 / 2)
                        : field_6939.field_4283,
                    field_6939.field_4282 +
                        field_6939.field_4268 +
                        (var7 + 1) * (field_6939 as typeof field_6939 & { field_4249: { getWidth: () => number } }).field_4249.getWidth(),
                    field_6939.field_4283 +
                        field_6939.field_4272 +
                        (field_6939 as typeof field_6939 & { field_4249: { getHeight: () => number } }).field_4249.getHeight(),
                    field_6939.field_4286,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_6939 as typeof field_6939 & {
                            field_4249:
                                | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                                | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                                | null;
                        }
                    ).field_4249,
                    false
                );
            }
            (field_6939 as typeof field_6939 & { field_4249: { method_418: () => void } }).field_4249.method_418();
        }
        if (field_6939.field_4251 !== null) {
            field_6932.field_1543.method_1072(
                field_6939.field_4282 + field_6939.field_4271,
                var6 > 0
                    ? field_6939.field_4283 -
                          ((field_6939 as typeof field_6939 & { field_4251: { getHeight: () => number } }).field_4251.getHeight() / 2 -
                              var6 / 2)
                    : field_6939.field_4283,
                field_6939.field_4282 +
                    field_6939.field_4271 +
                    (field_6939 as typeof field_6939 & { field_4251: { getWidth: () => number } }).field_4251.getWidth(),
                field_6939.field_4283 +
                    field_6939.field_4272 +
                    (field_6939 as typeof field_6939 & { field_4251: { getHeight: () => number } }).field_4251.getHeight(),
                field_6939.field_4286,
                0,
                0,
                1,
                1,
                (
                    field_6939 as typeof field_6939 & {
                        field_4251:
                            | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                            | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                            | null;
                    }
                ).field_4251,
                false
            );
            (field_6939 as typeof field_6939 & { field_4251: { method_418: () => void } }).field_4251.method_418();
        }
        if (field_6939.field_4253 !== null) {
            let var8 = 0;
            if (field_6939.field_4248 !== null) {
                var8 = field_6939.field_4283 - field_6939.field_4284;
            }
            (
                FontRenderer.method_1395 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_1385: () => { method_1386: () => unknown };
                        method_1387: () => unknown;
                        method_1388: (arg0: number) => unknown;
                        method_1389: (
                            arg0: number,
                            arg1: number
                        ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                        method_1390: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof FontRenderer.method_1395
            )(
                (field_6939 as typeof field_6939 & { field_4260: string }).field_4260,
                field_6939.field_4282 + field_6939.field_4269,
                field_6939.field_4284 + var8,
                (
                    field_6939 as typeof field_6939 & {
                        field_4253: {
                            method_1385: () => { method_1386: () => unknown };
                            method_1387: () => unknown;
                            method_1388: (arg0: number) => unknown;
                            method_1389: (
                                arg0: number,
                                arg1: number
                            ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                            method_1390: (arg0: number) => { left: number; top: number };
                        };
                    }
                ).field_4253,
                0,
                TextAlignment.field_873,
                ((field_6939.field_4245 as HitmarkType).method_502() << 8) | field_6939.alpha
            );
        }
        if (field_6939.field_4246 !== null) {
            let var9 = 0;
            if (field_6939.field_4254 !== null) {
                var9 = (field_6939 as typeof field_6939 & { field_4254: { getWidth: () => number } }).field_4254.getWidth();
                field_6932.field_1543.method_1072(
                    field_6939.field_4282 + field_6939.field_4273,
                    field_6939.field_4283,
                    field_6939.field_4282 + field_6939.field_4273 + var9,
                    field_6939.field_4283 +
                        (field_6939 as typeof field_6939 & { field_4254: { getHeight: () => number } }).field_4254.getHeight(),
                    field_6939.field_4286,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_6939 as typeof field_6939 & {
                            field_4254:
                                | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                                | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                                | null;
                        }
                    ).field_4254,
                    false
                );
                (field_6939 as typeof field_6939 & { field_4254: { method_418: () => void } }).field_4254.method_418();
            }
            if (field_6939.field_4256 !== null) {
                field_6932.field_1543.method_1072(
                    field_6939.field_4282 + field_6939.field_4274,
                    var9 > 0
                        ? field_6939.field_4283 -
                              ((field_6939 as typeof field_6939 & { field_4256: { getHeight: () => number } }).field_4256.getHeight() / 2 -
                                  (field_6939 as typeof field_6939 & { field_4254: { getHeight: () => number } }).field_4254.getHeight() /
                                      2)
                        : field_6939.field_4283,
                    field_6939.field_4282 + field_6939.field_4274 + var9,
                    field_6939.field_4283 +
                        field_6939.field_4277 +
                        (field_6939 as typeof field_6939 & { field_4256: { getHeight: () => number } }).field_4256.getHeight(),
                    field_6939.field_4286,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_6939 as typeof field_6939 & {
                            field_4256:
                                | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                                | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                                | null;
                        }
                    ).field_4256,
                    false
                );
                (field_6939 as typeof field_6939 & { field_4256: { method_418: () => void } }).field_4256.method_418();
            }
            if (field_6939.field_4255 !== null) {
                for (let var10 = 0; var10 < field_6939.field_4265; var10++) {
                    field_6932.field_1543.method_1072(
                        field_6939.field_4282 +
                            field_6939.field_4275 +
                            var10 * (field_6939 as typeof field_6939 & { field_4255: { getWidth: () => number } }).field_4255.getWidth(),
                        var9 > 0
                            ? field_6939.field_4283 -
                                  ((field_6939 as typeof field_6939 & { field_4255: { getHeight: () => number } }).field_4255.getHeight() /
                                      2 -
                                      var9 / 2)
                            : field_6939.field_4283,
                        field_6939.field_4282 +
                            field_6939.field_4275 +
                            (var10 + 1) *
                                (field_6939 as typeof field_6939 & { field_4255: { getWidth: () => number } }).field_4255.getWidth(),
                        field_6939.field_4283 +
                            field_6939.field_4277 +
                            (field_6939 as typeof field_6939 & { field_4255: { getHeight: () => number } }).field_4255.getHeight(),
                        field_6939.field_4286,
                        0,
                        0,
                        1,
                        1,
                        (
                            field_6939 as typeof field_6939 & {
                                field_4255:
                                    | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                                    | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                                    | null;
                            }
                        ).field_4255,
                        false
                    );
                }
                (field_6939 as typeof field_6939 & { field_4255: { method_418: () => void } }).field_4255.method_418();
            }
            if (field_6939.field_4257 !== null) {
                field_6932.field_1543.method_1072(
                    field_6939.field_4282 + field_6939.field_4276,
                    var9 > 0
                        ? field_6939.field_4283 -
                              ((field_6939 as typeof field_6939 & { field_4257: { getHeight: () => number } }).field_4257.getHeight() / 2 -
                                  var9 / 2)
                        : field_6939.field_4283,
                    field_6939.field_4282 +
                        field_6939.field_4276 +
                        (field_6939 as typeof field_6939 & { field_4257: { getWidth: () => number } }).field_4257.getWidth(),
                    field_6939.field_4283 +
                        field_6939.field_4277 +
                        (field_6939 as typeof field_6939 & { field_4257: { getHeight: () => number } }).field_4257.getHeight(),
                    field_6939.field_4286,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_6939 as typeof field_6939 & {
                            field_4257:
                                | { method_417: () => void; getWidth: () => number; getHeight: () => number; method_418: () => void }
                                | { method_417: () => void; getHeight: () => number; getWidth: () => number; method_418: () => void }
                                | null;
                        }
                    ).field_4257,
                    false
                );
                (field_6939 as typeof field_6939 & { field_4257: { method_418: () => void } }).field_4257.method_418();
            }
            if (field_6939.field_4258 !== null) {
                let var11 = 0;
                if (field_6939.field_4254 !== null) {
                    var11 = field_6939.field_4283 - field_6939.field_4285;
                }
                (
                    FontRenderer.method_1395 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3: {
                            method_1385: () => { method_1386: () => unknown };
                            method_1387: () => unknown;
                            method_1388: (arg0: number) => unknown;
                            method_1389: (
                                arg0: number,
                                arg1: number
                            ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                            method_1390: (arg0: number) => { left: number; top: number };
                        },
                        arg4: number,
                        arg5: number,
                        arg6: number
                    ) => void) &
                        typeof FontRenderer.method_1395
                )(
                    (field_6939 as typeof field_6939 & { field_4262: string }).field_4262,
                    field_6939.field_4282 + field_6939.field_4278,
                    field_6939.field_4285 - var11,
                    (
                        field_6939 as typeof field_6939 & {
                            field_4258: {
                                method_1385: () => { method_1386: () => unknown };
                                method_1387: () => unknown;
                                method_1388: (arg0: number) => unknown;
                                method_1389: (
                                    arg0: number,
                                    arg1: number
                                ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                                method_1390: (arg0: number) => { left: number; top: number };
                            };
                        }
                    ).field_4258,
                    0,
                    TextAlignment.field_873,
                    ((field_6939.field_4246 as HitmarkType).method_502() << 8) | field_6939.alpha
                );
            }
        }
    }
};

// 831 obf: bootstrap.bvb.e
const method_5235 = (arg0: PlayerEntity, arg1: number): boolean => {
    let var1: number;

    if (!arg0.method_1760().method_1613()) {
        return true;
    }
    const var2 = arg0.method_1760().method_1611();
    if (!var2[0]) {
        return true;
    }
    if (!method_5231(arg0)) {
        return false;
    }
    for (let var3 = 0; var3 < var2.length; var3++) {
        if (var2[var3] === undefined) {
            return true;
        }
        const var4 = (var2 as { getFirst: () => unknown }[])[var3].getFirst();
        const var5 = (var4 as { method_1163: () => HeadbarType }).method_1163();
        let var6 = -1;
        let var7 = -1;
        const selector = arg0.method_1753();
        if (selector === PlayerGroupMembershipStatus.field_2121) {
            var6 = var5.method_3229();
            var7 = var5.method_3228();
        } else if (selector === PlayerGroupMembershipStatus.field_2122) {
            var6 = var5.method_3231();
            var7 = var5.method_3230();
        } else if (selector === PlayerGroupMembershipStatus.field_2120) {
            var6 = var5.method_3227();
            var7 = var5.method_3226();
        }
        let var8: {
            // 831 obf: bootstrap._khq
            method_417: () => void;

            // 831 obf: bootstrap._ele
            getHeight: () => number;

            // 831 obf: bootstrap._eld
            getWidth: () => number;

            // 831 obf: bootstrap._khr
            method_418: () => void;
        } | null = null;
        let var9: {
            // 831 obf: bootstrap._khq
            method_417: () => void;

            // 831 obf: bootstrap._ele
            getHeight: () => number;

            // 831 obf: bootstrap._eld
            getWidth: () => number;

            // 831 obf: bootstrap._khr
            method_418: () => void;
        } | null = null;
        if (var6 !== -1) {
            var8 = (
                var5 as {
                    method_2416: (
                        arg0: {
                            // 831 obf: bootstrap._mit
                            field_1543: {
                                method_1067: (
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
                                method_1072: (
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
                                        | {
                                              method_417: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_418: () => void;
                                          }
                                        | {
                                              method_417: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_418: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        },
                        arg1: number
                    ) => {
                        // 831 obf: bootstrap._khq
                        method_417: () => void;

                        // 831 obf: bootstrap._ele
                        getHeight: () => number;

                        // 831 obf: bootstrap._eld
                        getWidth: () => number;

                        // 831 obf: bootstrap._khr
                        method_418: () => void;
                    } | null;
                }
            ).method_2416(field_6932, var6);
            if (var8 !== null && var8 !== undefined) {
                var8.method_417();
            }
        }
        if (var7 !== -1) {
            var9 = (
                var5 as {
                    method_2416: (
                        arg0: {
                            // 831 obf: bootstrap._mit
                            field_1543: {
                                method_1067: (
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
                                method_1072: (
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
                                        | {
                                              method_417: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_418: () => void;
                                          }
                                        | {
                                              method_417: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_418: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        },
                        arg1: number
                    ) => {
                        // 831 obf: bootstrap._khq
                        method_417: () => void;

                        // 831 obf: bootstrap._ele
                        getHeight: () => number;

                        // 831 obf: bootstrap._eld
                        getWidth: () => number;

                        // 831 obf: bootstrap._khr
                        method_418: () => void;
                    } | null;
                }
            ).method_2416(field_6932, var7);
            if (var9 !== null && var9 !== undefined) {
                var9.method_417();
            }
        }
        if (var8 === null || var9 === null) {
            continue;
        }
        let var10 = 255;
        let var11 = 0xffffffff;
        const var12 = arg1 - (var4 as { method_1601: () => number }).method_1601();

        const var13 = (var9.getWidth() * (var4 as { method_1603: () => number }).method_1603()) / 255;
        if ((var4 as { method_1604: () => number }).method_1604() > var12) {
            const var14 = var5.method_3225() === 0 ? 0 : Math.floor(var12 / var5.method_3225()) * var5.method_3225();
            const var15 = (var9.getWidth() * (var4 as { method_1602: () => number }).method_1602()) / 255;
            var1 = var15 + ((var13 - var15) * var14) / (var4 as { method_1604: () => number }).method_1604();
        } else {
            var1 = var13;
            const var16 = (var4 as { method_1604: () => number }).method_1604() + var5.method_1620() - var12;
            if (var5.method_2006() >= 0) {
                var10 = (var16 * 256) / (var5.method_1620() - var5.method_2006());
                if (var10 > 255) {
                    var10 = 255;
                }
                if (var10 < 0) {
                    var10 = 0;
                }
                var11 = var10 + 0xffffff00;
            }
        }
        if ((var4 as { method_1603: () => number }).method_1603() > 0 && var1 < 2) {
            var1 = 2;
        }
        const var17 = var8.getHeight();
        const var18 = field_6934.x - var8.getWidth() / 2;
        field_6934.y -= var17;
        field_6932.field_1543.method_1072(
            var18,
            field_6934.y,
            var18 + var8.getWidth(),
            field_6934.y + var8.getHeight(),
            var11,
            0,
            0,
            1,
            1,
            var8,
            false
        );
        var8.method_418();
        field_6932.field_1543.method_1072(
            var18,
            field_6934.y,
            var18 + var1,
            field_6934.y + var9.getHeight(),
            var11,
            0,
            0,
            1,
            1,
            var9,
            false
        );
        var9.method_418();
        field_6934.y -= HeadbarConstants.field_3653;
    }
    return true;
};

// 831 obf: bootstrap.bvb.r
const method_5236 = (
    arg0: {
        method_1762: () => {
            method_1409: () => string;
            mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_1385: () => unknown }, arg4: number) => void;
        };
        method_942: (arg0: Float32Array) => void;
        method_1672: () => number;
        method_1641: () => unknown;
    },
    arg1: number
): boolean => {
    if (!method_5231(arg0)) {
        return false;
    }
    const var1 = arg0.method_1762();
    if (field_6940 !== undefined) {
        field_6934.y -= field_6940 + 2;
    }
    if (var1 === undefined) {
        return true;
    }
    const var2 = (HardCodedSprites.field_2179.field_2182 as { field_1267: number }).field_1267;
    if (var2 === -1) {
        return true;
    }
    const var3 = field_6929.field_2884.method_1406(var2);
    if (var3 === null) {
        return true;
    }
    field_6942.x = field_6934.x;
    field_6942.y = field_6934.y + 4;
    field_6942.width =
        (FontRenderer.method_1398 as ((arg0: string, arg1: typeof var3, arg2: null) => number) & typeof FontRenderer.method_1398)(
            var1.method_1409(),
            var3,
            null
        ) / 2;
    (field_6942.rect as { method_1916: (arg0: { method_990: () => unknown[] }) => unknown; method_990: () => number[] } | Rect) = (
        Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
    )({
        minPoint: [
            field_6942.x - field_6942.width,
            field_6942.y -
                (var3.method_1385() as ({ method_1386: unknown } | { method_1392: unknown }) & { method_1392: () => number }).method_1392()
        ],
        maxPoint: [
            field_6942.x + field_6942.width,
            field_6942.y +
                (var3.method_1385() as ({ method_1386: unknown } | { method_1392: unknown }) & { method_1386: () => number }).method_1386()
        ]
    });
    let var4 = true;
    while (var4) {
        var4 = false;
        for (let var5 = 0; var5 < field_6941.length; var5++) {
            if (field_6942.rect.method_1916(field_6941[var5])) {
                field_6942.y =
                    field_6941[var5].method_990()[1] +
                    (
                        var3.method_1385() as ({ method_1386: unknown } | { method_1392: unknown }) & { method_1392: () => number }
                    ).method_1392() +
                    2;
                (field_6942.rect as
                    { method_1916: (arg0: { method_990: () => unknown[] }) => unknown; method_990: () => number[] } | Rect) = (
                    Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
                )({
                    minPoint: [
                        field_6942.x - field_6942.width,
                        field_6942.y -
                            (
                                var3.method_1385() as ({ method_1386: unknown } | { method_1392: unknown }) & { method_1392: () => number }
                            ).method_1392()
                    ],
                    maxPoint: [
                        field_6942.x + field_6942.width,
                        field_6942.y +
                            (
                                var3.method_1385() as ({ method_1386: unknown } | { method_1392: unknown }) & { method_1386: () => number }
                            ).method_1386()
                    ]
                });
                if (field_6942.y > field_6937.y + field_6937.field_1253) {
                    return true;
                }
                var4 = true;
            }
        }
    }
    field_6941[field_6941.length] = field_6942.rect;
    var1.mainDraw(
        field_6942.x,
        field_6942.y -
            (var3.method_1385() as ({ method_1386: unknown } | { method_1392: unknown }) & { method_1392: () => number }).method_1392(),
        field_6942.width,
        var3,
        arg1
    );
    return true;
};

// 831 obf: bootstrap.bvb.G
method_5227 = (arg0) => {
    field_6933 = false;
    if (!method_5231(arg0)) {
        return;
    }
    const var1 = arg0.method_3977();
    if (var1 === undefined || !var1.method_3974()) {
        return;
    }
    arg0.method_1782(field_6938);
    const var2 = field_6938.pack();
    if (field_6943[var2] === undefined) {
        field_6943[var2] = 1;
    } else {
        field_6943[var2]++;
    }
    const var3 =
        1 +
        field_6934.x +
        var1.field_4241 * Math.floor((field_6943[var2] - 1) / 4) +
        (var1.field_4242 * Math.floor((field_6943[var2] - 1) / 4) - 1);
    const var4 =
        1 + field_6934.y + var1.field_4241 * ((field_6943[var2] - 1) % 4) + (var1.field_4242 * Math.floor((field_6943[var2] - 1) % 4) - 1);
    var1.setPosition(var3, var4);
    (field_6946[field_6945++] as
        | {
              field_4244: number;
              icon: {
                  method_942: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  field_4241: number;
                  method_3975: () => { method_814: () => { method_791: unknown; method_767: unknown } } | { method_798: () => unknown };
              };
              method_2252: unknown;
          }
        | {
              icon: {
                  method_3974: () => unknown;
                  field_4241: number;
                  field_4242: number;
                  setPosition: (arg0: number, arg1: number) => void;
                  method_3976: () => unknown;
                  method_942: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  method_3975: () => { method_814: () => unknown } | { method_798: () => unknown };
              };
              field_4244: number;
              method_2252: unknown;
          }) = {
        icon: var1,
        field_4244: var2,
        method_2252: arg0.method_1767()
    };
    if (var1.method_3976()) {
        field_6929.field_3685.method_3757(arg0);
    }
};

// 831 obf: bootstrap.bvb.j
method_5228 = (): void => {
    for (let var1 = 0; var1 < field_6945; var1++) {
        const var2 = field_6946[var1].field_4244;
        const var3 = field_6946[var1].icon;
        if (field_6943[var2] === undefined || field_6943[var2] <= 1) {
            continue;
        }
        if (!field_6946[var1].method_2252) {
            field_6932.field_1543.method_1063(
                (var3.method_942() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: number }).x - 1,
                (var3.method_942() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: number }).y - 1,
                var3.field_4241 + 2,
                var3.field_4241 + 2,
                0xffff00ff,
                true
            );
        }
        const var4 = (
            var3.method_3975() as ({ method_814: () => { method_791: unknown; method_767: unknown } } | { method_798: () => unknown }) & {
                method_814: () => SpriteAtlasManager;
            }
        ).method_814();
        const var5 = (var4 as { method_791: (arg0: unknown) => unknown }).method_791(
            (
                var3.method_3975() as (
                    { method_814: () => { method_791: unknown; method_767: unknown } } | { method_798: () => unknown }
                ) & { method_798: () => unknown }
            ).method_798()
        );
        field_6932.field_1543.method_1067(
            (var3.method_942() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: unknown }).x,
            (var3.method_942() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: unknown }).y,
            var3.field_4241,
            var3.field_4241,
            0xffffffff,
            (var5 as { field_1094: unknown }).field_1094,
            (var5 as { field_1095: unknown }).field_1095,
            (var5 as { field_1096: unknown }).field_1096,
            (var5 as { field_1097: unknown }).field_1097,
            (var4 as { method_767: () => unknown }).method_767(),
            false
        );
    }
};
