import type { HitmarkType } from '../../game/runetek5/config/hitmarktype/HitmarkType';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { HeadbarType } from '../../game/runetek5/config/headbartype/HeadbarType';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_101 } from '../../unidentified/class_101';
import type { class_68 } from '../../unidentified/class_68';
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

// 854 obf: bootstrap.bwl.q
let method_4667: (arg0: {
    method_2114: () => unknown;
    method_2115: () => boolean;
    method_2116: () => { field_1378: class_101 }[];
    method_828: (arg0: Float32Array) => void;
    method_1482: () => number;
    method_1450: () => unknown;
    method_2117: () => {
        method_2122: () => { getID: unknown; method_1990: unknown; method_1991: unknown; getParam: unknown; method_1992: unknown }[];
    };
    method_2118: () => unknown;
    method_2119: () => {
        method_1339: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_1320: () => unknown }, arg4: number) => void;
    };
}) => void;
// 854 obf: bootstrap.bwl.E
let method_4668: (arg0: {
    method_2115: () => boolean;
    method_2116: () => { field_1378: class_101 }[];
    method_828: (arg0: Float32Array) => void;
    method_1482: () => number;
    method_1450: () => unknown;
    method_2117: () => {
        method_2122: () => { getID: unknown; method_1990: unknown; method_1991: unknown; getParam: unknown; method_1992: unknown }[];
    };
    method_2118: () => unknown;
    method_2119: () => {
        method_1339: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_1320: () => unknown }, arg4: number) => void;
    };
}) => void;
// 854 obf: bootstrap.bwl.H
let method_4669: (arg0: {
    method_2111: () => {
        method_2084: () => unknown;
        field_2321: number;
        field_2322: number;
        setPosition: (arg0: number, arg1: number) => void;
        method_2086: () => boolean;
        method_828: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        method_2085: () => { method_586: () => unknown } | { method_571: () => unknown };
    };
    method_2112: (arg0: CoordGrid) => void;
    method_2113: () => unknown;
    method_828: (arg0: Float32Array) => void;
    method_1482: () => number;
    method_1450: () => unknown;
}) => void;
// 854 obf: bootstrap.bwl.k
let method_4670: () => void;

// 854 obf: bootstrap.bwl.r
let field_5750: {
    // 854 obf: bootstrap._bwz
    field_2329: {
        method_2107: () => number;
        getGraphicsDefaults: () => { method_2108: (arg0: number) => number } | { method_2109: (arg0: number) => number };
    };
    // 854 obf: bootstrap._iv
    field_1662: typeof ConfigProvider;
    // 854 obf: bootstrap._bi
    field_261: {
        field_1369: class_68;
    };
    // 854 obf: bootstrap._oi
    field_2341: {
        method_2110: (
            arg0:
                | ((arg0: {
                      method_2111: () => unknown;
                      method_2112: (arg0: unknown) => unknown;
                      method_2113: () => unknown;
                      method_828: (arg0: unknown) => unknown;
                      method_1482: () => unknown;
                      method_1450: () => unknown;
                  }) => undefined)
                | ((arg0: {
                      method_2114: () => unknown;
                      method_2115: () => unknown;
                      method_2116: () => unknown;
                      method_828: (arg0: unknown) => unknown;
                      method_1482: () => unknown;
                      method_1450: () => unknown;
                      method_2117: () => unknown;
                      method_2118: () => unknown;
                      method_2119: () => unknown;
                  }) => undefined)
        ) => void;
    };
    // 854 obf: bootstrap._cns
    field_2342: {
        method_2120: (arg0: (arg0: PlayerEntity) => undefined) => void;
    };
    // 854 obf: bootstrap._clm
    field_2343: {
        method_1336: (
            arg0: number
        ) =>
            | { method_1320: () => { method_99: unknown } | { method_100: unknown } }
            | { method_1320: () => { method_100: unknown } | { method_99: unknown } };
    };
    // 854 obf: bootstrap._cnw
    field_2344: {
        method_2121: (arg0: {
            method_2111: () => {
                method_2084: unknown;
                field_2321: unknown;
                field_2322: unknown;
                setPosition: unknown;
                method_2086: unknown;
                method_828: unknown;
                method_2085: unknown;
            };
            method_2112: (arg0: CoordGrid) => void;
            method_2113: () => unknown;
            method_828: (arg0: Float32Array) => void;
            method_1482: () => number;
            method_1450: () => unknown;
        }) => void;
    };
};
// 854 obf: bootstrap.bwl.e
let field_5751: {
    // 854 obf: bootstrap._bzx
    method_2107: () => number;

    // 854 obf: bootstrap._bzz
    getGraphicsDefaults: () => { method_2108: (arg0: number) => number } | { method_2109: (arg0: number) => number };
};
// 854 obf: bootstrap.bwl.G
let field_5752: {
    // 854 obf: bootstrap._eog
    method_1522: (arg0: number, arg1: unknown) => unknown;
};
// 854 obf: bootstrap.bwl.x
let field_5753: {
    // 854 obf: bootstrap._mhi
    field_1369: {
        method_1248: (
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
        method_1253: (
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
                | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                | null,
            arg10: boolean
        ) => void;
        method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
    };
};
// 854 obf: bootstrap.bwl.F
let field_5754 = false;
// 854 obf: bootstrap.bwl.o
const field_5755 = {
    // 854 obf: bootstrap.bwl.x
    x: 0,
    // 854 obf: bootstrap.bwl.y
    y: 0
};
// 854 obf: bootstrap.bwl.c
const field_5756 = new Float32Array(3);
// 854 obf: bootstrap.bwl.i
const field_5757 = mat4.method_22();
// 854 obf: bootstrap.bwl.h
const field_5758 = {
    // 854 obf: bootstrap.bwl.x
    x: 0,
    // 854 obf: bootstrap.bwl.y
    y: 0,
    // 854 obf: bootstrap.bwl.w
    w: 0,
    // 854 obf: bootstrap.bwl._bwu
    field_686: 0
};
// 854 obf: bootstrap.bwl.d
const field_5759 = new CoordGrid();
// 854 obf: bootstrap.bwl.t
const field_5760: {
    field_2345: Float32Array<ArrayBuffer>;
    field_41: number[] | Float32Array<ArrayBufferLike>;
    field_2349?: number;
    x?: number;
    y?: number;
    field_2363?: number;
    field_2365?: number;
    field_2366?: number;
    field_2367?: number;
    width?: number;
    field_2368?: number;
    field_2369?: number;
    field_2370?: number;
    field_2371?: number;
    field_2372?: number;
    field_2373?: number;
    field_2375?: number;
    field_2376?: number;
    field_2377?: number;
    field_2378?: number;
    field_2380?: number;
    field_2381?: number;
    field_2382?: number;
    field_2383?: number;
    field_2384?: number;
    field_2385?: number;
    field_2386?: number;
    field_2387?: number;
    alpha?: number;
    field_2388?: number;
    field_2347?: unknown;
    field_2348?: unknown;
    duration?: unknown;
    field_2350?: unknown;
    field_2351?: unknown;
    field_2352?: unknown;
    field_2353?: unknown;
    field_2354?: number;
    field_2355?: unknown;
    field_2356?: unknown;
    field_2357?: unknown;
    field_2358?: unknown;
    field_2359?: unknown;
    field_2360?: unknown;
    field_2361?: number;
    field_2362?: unknown;
    field_2364?: unknown;
    field_2374?: number;
    field_2379?: number;
} = {
    // 854 obf: bootstrap.bwl._bww
    field_2345: new Float32Array(3),
    // 854 obf: bootstrap.bwl._bwx
    field_41: mat4.method_22()
};
// 854 obf: bootstrap.bwl.u
let field_5761: number | undefined = undefined;
// 854 obf: bootstrap.bwl.C
let field_5762: { method_60: () => number[] }[] = [];
// 854 obf: bootstrap.bwl.A
const field_5763 = {
    // 854 obf: bootstrap.bwl._bww
    field_2345: new Float32Array(3),
    // 854 obf: bootstrap.bwl._bwx
    field_41: mat4.method_22()
} as {
    // 854 obf: bootstrap._bww
    field_2345: Float32Array;
    // 854 obf: bootstrap._bwx
    field_41: unknown;
    // 854 obf: bootstrap.x
    x: number;
    // 854 obf: bootstrap.y
    y: number;
    // 854 obf: bootstrap.width
    width: number;
    // 854 obf: bootstrap.rect
    rect: { method_2088: (arg0: { method_60: () => unknown[] }) => unknown; method_60: () => number[] };
};
// 854 obf: bootstrap.bwl.D
let field_5764: number[] = [];
// 854 obf: bootstrap.bwl.z
const field_5765 = 256;
// 854 obf: bootstrap.bwl.a
let field_5766 = 0;
// 854 obf: bootstrap.bwl.s
const field_5767 = new Array<{
    field_2346: number;
    icon: {
        method_828: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        field_2321: number;
        method_2085: () => { method_586: () => { method_564: unknown; method_558: unknown } } | { method_571: () => unknown };
    };
    method_1551: unknown;
}>(field_5765);

// 854 obf: bootstrap.bwl.y
// 854 obf: bootstrap.bwl
export class EntityOverlay {
    private constructor() {}

    // 854 obf: bootstrap.bwl.B
    // 854 obf: bootstrap.bwl._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bwz
        field_2329: {
            method_2107: () => number;
            getGraphicsDefaults: () => { method_2108: (arg0: number) => number } | { method_2109: (arg0: number) => number };
        };
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
        // 854 obf: bootstrap._bi
        field_261: {
            field_1369: class_68;
        };
        // 854 obf: bootstrap._oi
        field_2341: {
            method_2110: (
                arg0:
                    | ((arg0: {
                          method_2111: () => unknown;
                          method_2112: (arg0: unknown) => unknown;
                          method_2113: () => unknown;
                          method_828: (arg0: unknown) => unknown;
                          method_1482: () => unknown;
                          method_1450: () => unknown;
                      }) => undefined)
                    | ((arg0: {
                          method_2114: () => unknown;
                          method_2115: () => unknown;
                          method_2116: () => unknown;
                          method_828: (arg0: unknown) => unknown;
                          method_1482: () => unknown;
                          method_1450: () => unknown;
                          method_2117: () => unknown;
                          method_2118: () => unknown;
                          method_2119: () => unknown;
                      }) => undefined)
            ) => void;
        };
        // 854 obf: bootstrap._cns
        field_2342: {
            method_2120: (arg0: (arg0: PlayerEntity) => undefined) => void;
        };
        // 854 obf: bootstrap._clm
        field_2343: {
            method_1336: (
                arg0: number
            ) =>
                | { method_1320: () => { method_99: unknown } | { method_100: unknown } }
                | { method_1320: () => { method_100: unknown } | { method_99: unknown } };
        };
        // 854 obf: bootstrap._cnw
        field_2344: {
            method_2121: (arg0: {
                method_2111: () => {
                    method_2084: unknown;
                    field_2321: unknown;
                    field_2322: unknown;
                    setPosition: unknown;
                    method_2086: unknown;
                    method_828: unknown;
                    method_2085: unknown;
                };
                method_2112: (arg0: CoordGrid) => void;
                method_2113: () => unknown;
                method_828: (arg0: Float32Array) => void;
                method_1482: () => number;
                method_1450: () => unknown;
            }) => void;
        };
    }): void {
        field_5750 = arg0;
        field_5751 = field_5750.field_2329;
        field_5752 = field_5750.field_1662;
        field_5753 = field_5750.field_261;
    }

    // 854 obf: bootstrap.bwl._rz
    static method_291(arg0?: unknown): void {
        if (field_5764.length > 0) {
            field_5764 = [];
        }
        field_5766 = 0;
        (field_5750.field_2341.method_2110 as ((arg0: typeof method_4669) => void) & typeof field_5750.field_2341.method_2110)(method_4669);
    }

    // 854 obf: bootstrap.bwl.m
    // 854 obf: bootstrap.bwl._jg
    static mainDraw(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
            // 854 obf: bootstrap.w
            w: number;
            // 854 obf: bootstrap._bwu
            field_686: number;
        }
    ): void {
        field_5758.x = arg2.x;
        field_5758.y = arg2.y;
        field_5758.w = arg2.w;
        field_5758.field_686 = arg2.field_686;
        (field_5750.field_2341.method_2110 as ((arg0: typeof method_4667) => void) & typeof field_5750.field_2341.method_2110)(method_4667);
        method_4670();
        (field_5750.field_2342.method_2120 as ((arg0: typeof method_4668) => void) & typeof field_5750.field_2342.method_2120)(method_4668);
        field_5762 = [];
    }
}

// 854 obf: bootstrap.bwl.q
method_4667 = (arg0) => {
    const var1 = arg0.method_2114();
    if (var1 === null || var1 === undefined) {
        return;
    }
    method_4668(arg0);
};

// 854 obf: bootstrap.bwl.b
const method_4673 = (arg0: {
    method_828: (arg0: Float32Array) => void;
    method_1482: () => number;
    method_1450: () => unknown;
}): boolean => {
    if (field_5754) {
        if (field_5755.y <= 0) {
            return false;
        } else {
            return true;
        }
    }
    arg0.method_828(field_5756);
    field_5756[1] += arg0.method_1482();
    (
        ScreenSpace.method_2089 as ((arg0: typeof field_5756, arg1: unknown) => ReturnType<typeof ScreenSpace.method_2089>) &
            typeof ScreenSpace.method_2089
    )(field_5756, arg0.method_1450());
    if (!ScreenSpace.method_2090(field_5756)) {
        return false;
    }
    field_5755.x = field_5758.x + ((field_5756[0] + 1) * field_5758.w) / 2;
    field_5755.y = field_5758.y + ((field_5756[1] + 1) * field_5758.field_686) / 2;
    field_5754 = true;
    return true;
};

// 854 obf: bootstrap.bwl.E
method_4668 = (arg0) => {
    if (field_5761 === undefined) {
        const var1 = HardCodedSprites.field_2330.field_2333.field_587;
        if (var1 !== -1) {
            const var2 = field_5750.field_2343.method_1336(var1);
            if (var2 !== null) {
                field_5761 =
                    (var2.method_1320() as ({ method_99: unknown } | { method_100: unknown }) & { method_99: () => number }).method_99() +
                    (var2.method_1320() as ({ method_99: unknown } | { method_100: unknown }) & { method_100: () => number }).method_100();
            }
        }
    }
    field_5754 = false;
    const var3 = field_5751.method_2107();
    method_4676(arg0, var3);
    if (!method_4678(arg0, var3) || !(method_4677 as ((arg0_2: typeof arg0, arg1: number) => boolean) & typeof method_4677)(arg0, var3) || !method_4674(arg0)) {
        return;
    }
};

// 854 obf: bootstrap.bwl.j
const method_4674 = (arg0: {
    method_2115: () => boolean;
    method_2116: () => { field_1378: { method_586: () => unknown; method_571: () => unknown } }[];
    method_828: (arg0: Float32Array) => void;
    method_1482: () => number;
    method_1450: () => unknown;
}): boolean => {
    if (arg0.method_2115 !== undefined && arg0.method_2115() === true) {
        return true;
    }
    const var1 = arg0.method_2116();
    if (var1 === null) {
        return true;
    }
    if (!method_4673(arg0)) {
        return false;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        if (var1[var2] !== undefined && var1[var2] !== null) {
            field_5755.y -=
                method_4675(
                    var1[var2] as {
                        // 854 obf: bootstrap._cfg
                        field_1378: {
                            method_586: () => {
                                method_564: (arg0: unknown) => {
                                    field_693: number;
                                    field_694: number;
                                    field_570: unknown;
                                    field_571: unknown;
                                    field_572: unknown;
                                    field_573: unknown;
                                };
                                method_558: () => unknown;
                            };
                            method_571: () => unknown;
                        };
                    },
                    field_5755.x,
                    field_5755.y
                ) + 2;
        }
    }
    return true;
};

// 854 obf: bootstrap.bwl.n
const method_4675 = (
    arg0: {
        // 854 obf: bootstrap._cfg
        field_1378: {
            method_586: () => {
                method_564: (arg0: unknown) => {
                    field_693: number;
                    field_694: number;
                    field_570: unknown;
                    field_571: unknown;
                    field_572: unknown;
                    field_573: unknown;
                };
                method_558: () => unknown;
            };
            method_571: () => unknown;
        };
    },
    arg1: number,
    arg2: number
): number => {
    const var1 = arg0.field_1378.method_586();
    const var2 = var1.method_564(arg0.field_1378.method_571());

    field_5753.field_1369.method_1248(
        arg1 - var2.field_693 / 2,
        arg2 - var2.field_694,
        var2.field_693,
        var2.field_694,
        0xffffffff,
        var2.field_570,
        var2.field_571,
        var2.field_572,
        var2.field_573,
        var1.method_558(),
        false
    );
    return var2.field_694;
};

// 854 obf: bootstrap.bwl.I
const method_4676 = (
    arg0: {
        method_2117: () => {
            method_2122: () => { getID: unknown; method_1990: unknown; method_1991: unknown; getParam: unknown; method_1992: unknown }[];
        };
        method_1482: () => number;
        method_828: (arg0: Float32Array) => void;
        method_1450: () => unknown;
    },
    arg1: number
): void => {
    const var1 = arg0.method_2117().method_2122();
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 === undefined) {
            continue;
        }
        field_5760.field_2347 = null;
        field_5760.field_2348 = null;
        field_5760.duration = 0;
        if ((var3.getID as () => number)() >= 0) {
            if ((var3.method_1990 as () => number)() <= arg1) {
                continue;
            }
            field_5760.field_2347 = field_5752.method_1522(Js5ConfigGroup_.field_617.field_587, (var3.getID as () => unknown)());
            if (field_5760.field_2347 === null) {
                continue;
            }
            if ((field_5760.field_2347 as HitmarkType).method_2123()) {
                field_5760.field_2347 = (field_5760.field_2347 as HitmarkType).method_2124();
                if (field_5760.field_2347 === null) {
                    continue;
                }
            }
            field_5760.duration = (field_5760.field_2347 as HitmarkType).method_2125();
        }
        if ((var3.method_1991 as () => number)() >= 0) {
            field_5760.field_2348 = field_5752.method_1522(Js5ConfigGroup_.field_617.field_587, (var3.method_1991 as () => unknown)());
            if (field_5760.field_2348 === null) {
                continue;
            }
            if ((field_5760.field_2348 as HitmarkType).method_2123()) {
                field_5760.field_2348 = (field_5760.field_2348 as HitmarkType).method_2124();
                if (field_5760.field_2348 === null) {
                    continue;
                }
            }
        }
        if (field_5760.field_2347 === null || (var3.method_1990 as () => number)() - (field_5760 as typeof field_5760 & { duration: number }).duration > arg1) {
            continue;
        }
        field_5760.field_2349 = arg0.method_1482();
        arg0.method_828(field_5760.field_2345);
        field_5760.field_2345[1] += field_5760.field_2349;
        (
            ScreenSpace.method_2089 as ((arg0: Float32Array<ArrayBuffer>, arg1: unknown) => ReturnType<typeof ScreenSpace.method_2089>) &
                typeof ScreenSpace.method_2089
        )(field_5760.field_2345, arg0.method_1450());
        if (!ScreenSpace.method_2090(field_5760.field_2345)) {
            continue;
        }
        field_5760.x = field_5758.x + ((field_5760.field_2345[0] + 1) * field_5758.w) / 2;
        field_5760.y = field_5758.y + ((field_5760.field_2345[1] + 1) * field_5758.field_686) / 2;
        field_5760.x += (
            field_5751.getGraphicsDefaults() as ({ method_2108: (arg0: number) => number } | { method_2109: (arg0: number) => number }) & {
                method_2108: (arg0: number) => number;
            }
        ).method_2108(var2);
        field_5760.y += (
            field_5751.getGraphicsDefaults() as ({ method_2108: (arg0: number) => number } | { method_2109: (arg0: number) => number }) & {
                method_2109: (arg0: number) => number;
            }
        ).method_2109(var2);
        field_5760.field_2350 = (
            field_5760 as typeof field_5760 & {
                field_2347: {
                    method_2126: (arg0: {
                        // 854 obf: bootstrap._mhi
                        field_1369: {
                            method_1248: (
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
                            method_1253: (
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
                                    | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                                    | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_2347.method_2126(field_5753);
        if (field_5760.field_2350 !== null) {
            (field_5760 as typeof field_5760 & { field_2350: { method_129: () => void } }).field_2350.method_129();
        }
        field_5760.field_2351 = (
            field_5760 as typeof field_5760 & {
                field_2347: {
                    method_2127: (arg0: {
                        // 854 obf: bootstrap._mhi
                        field_1369: {
                            method_1248: (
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
                            method_1253: (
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
                                    | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                                    | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_2347.method_2127(field_5753);
        if (field_5760.field_2351 !== null) {
            (field_5760 as typeof field_5760 & { field_2351: { method_129: () => void } }).field_2351.method_129();
        }
        field_5760.field_2352 = (
            field_5760 as typeof field_5760 & {
                field_2347: {
                    method_2128: (arg0: {
                        // 854 obf: bootstrap._mhi
                        field_1369: {
                            method_1248: (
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
                            method_1253: (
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
                                    | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                                    | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_2347.method_2128(field_5753);
        if (field_5760.field_2352 !== null) {
            (field_5760 as typeof field_5760 & { field_2352: { method_129: () => void } }).field_2352.method_129();
        }
        field_5760.field_2353 = (
            field_5760 as typeof field_5760 & {
                field_2347: {
                    method_2129: (arg0: {
                        // 854 obf: bootstrap._mhi
                        field_1369: {
                            method_1248: (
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
                            method_1253: (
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
                                    | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                                    | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_2347.method_2129(field_5753);
        if (field_5760.field_2353 !== null) {
            (field_5760 as typeof field_5760 & { field_2353: { method_129: () => void } }).field_2353.method_129();
        }
        field_5760.field_2354 = (field_5760.field_2347 as HitmarkType).method_2130();
        if (field_5760.field_2354 === -1) {
            field_5760.field_2354 = HardCodedSprites.field_2330.field_2331.field_587;
        }
        field_5760.field_2355 = FontProvider.method_1336(field_5760.field_2354);
        field_5760.field_2356 = null;
        field_5760.field_2357 = null;
        field_5760.field_2358 = null;
        field_5760.field_2359 = null;
        field_5760.field_2360 = null;
        if (field_5760.field_2348 !== null) {
            field_5760.field_2356 = (
                field_5760 as typeof field_5760 & {
                    field_2348: {
                        method_2126: (arg0: {
                            // 854 obf: bootstrap._mhi
                            field_1369: {
                                method_1248: (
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
                                method_1253: (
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
                                              method_129: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_128: () => void;
                                          }
                                        | {
                                              method_129: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_128: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_2348.method_2126(field_5753);
            if (field_5760.field_2356 !== null) {
                (field_5760 as typeof field_5760 & { field_2356: { method_129: () => void } }).field_2356.method_129();
            }
            field_5760.field_2357 = (
                field_5760 as typeof field_5760 & {
                    field_2348: {
                        method_2127: (arg0: {
                            // 854 obf: bootstrap._mhi
                            field_1369: {
                                method_1248: (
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
                                method_1253: (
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
                                              method_129: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_128: () => void;
                                          }
                                        | {
                                              method_129: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_128: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_2348.method_2127(field_5753);
            if (field_5760.field_2357 !== null) {
                (field_5760 as typeof field_5760 & { field_2357: { method_129: () => void } }).field_2357.method_129();
            }
            field_5760.field_2358 = (
                field_5760 as typeof field_5760 & {
                    field_2348: {
                        method_2128: (arg0: {
                            // 854 obf: bootstrap._mhi
                            field_1369: {
                                method_1248: (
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
                                method_1253: (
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
                                              method_129: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_128: () => void;
                                          }
                                        | {
                                              method_129: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_128: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_2348.method_2128(field_5753);
            if (field_5760.field_2358 !== null) {
                (field_5760 as typeof field_5760 & { field_2358: { method_129: () => void } }).field_2358.method_129();
            }
            field_5760.field_2359 = (
                field_5760 as typeof field_5760 & {
                    field_2348: {
                        method_2129: (arg0: {
                            // 854 obf: bootstrap._mhi
                            field_1369: {
                                method_1248: (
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
                                method_1253: (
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
                                              method_129: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_128: () => void;
                                          }
                                        | {
                                              method_129: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_128: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_2348.method_2129(field_5753);
            if (field_5760.field_2359 !== null) {
                (field_5760 as typeof field_5760 & { field_2359: { method_129: () => void } }).field_2359.method_129();
            }
            field_5760.field_2361 = (field_5760.field_2348 as HitmarkType).method_2130();
            if (field_5760.field_2361 === -1) {
                field_5760.field_2361 = HardCodedSprites.field_2330.field_2331.field_587;
            }
            field_5760.field_2360 = FontProvider.method_1336(field_5760.field_2361);
        }
        field_5760.field_2362 = null;
        field_5760.field_2363 = 0;
        field_5760.field_2364 = null;
        field_5760.field_2365 = 0;
        if (field_5760.field_2355 !== null) {
            field_5760.field_2362 = (
                field_5760 as typeof field_5760 & { field_2347: { method_1339: (arg0: unknown) => unknown } }
            ).field_2347.method_1339((var3.getParam as () => unknown)());
            field_5760.field_2363 = (
                FontRenderer.method_1328 as ((
                    arg0: string,
                    arg1: {
                        method_1320: () => {
                            method_102: (arg0: unknown) => unknown;
                            method_101: (arg0: unknown, arg1: unknown) => unknown;
                        };
                    }
                ) => number) &
                    typeof FontRenderer.method_1328
            )(
                (field_5760 as typeof field_5760 & { field_2362: string }).field_2362,
                (
                    field_5760 as typeof field_5760 & {
                        field_2355: {
                            method_1320: () => {
                                method_102: (arg0: unknown) => unknown;
                                method_101: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        };
                    }
                ).field_2355
            );
        }
        if (field_5760.field_2360 != null) {
            field_5760.field_2364 = (
                field_5760 as typeof field_5760 & { field_2348: { method_1339: (arg0: unknown) => unknown } }
            ).field_2348.method_1339((var3.method_1992 as () => unknown)());
            field_5760.field_2365 = (
                FontRenderer.method_1328 as ((
                    arg0: string,
                    arg1: {
                        method_1320: () => {
                            method_102: (arg0: unknown) => unknown;
                            method_101: (arg0: unknown, arg1: unknown) => unknown;
                        };
                    }
                ) => number) &
                    typeof FontRenderer.method_1328
            )(
                (field_5760 as typeof field_5760 & { field_2364: string }).field_2364,
                (
                    field_5760 as typeof field_5760 & {
                        field_2360: {
                            method_1320: () => {
                                method_102: (arg0: unknown) => unknown;
                                method_101: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        };
                    }
                ).field_2360
            );
        }
        field_5760.field_2366 = 0;
        field_5760.field_2367 = 0;
        if (field_5760.field_2351 !== null) {
            field_5760.field_2366 = Math.ceil(
                field_5760.field_2363 / (field_5760 as typeof field_5760 & { field_2351: { getWidth: () => number } }).field_2351.getWidth()
            );
        }
        if (field_5760.field_2357 !== null) {
            field_5760.field_2367 = Math.ceil(
                field_5760.field_2365 / (field_5760 as typeof field_5760 & { field_2357: { getWidth: () => number } }).field_2357.getWidth()
            );
        }
        field_5760.width = 0;
        field_5760.field_2368 = field_5760.width;
        if (field_5760.field_2350 !== null) {
            field_5760.width += (field_5760 as typeof field_5760 & { field_2350: { getWidth: () => number } }).field_2350.getWidth();
        }
        field_5760.width += HitmarkConstants.field_2313;
        field_5760.field_2369 = field_5760.width;
        if (field_5760.field_2352 !== null) {
            field_5760.width += (field_5760 as typeof field_5760 & { field_2352: { getWidth: () => number } }).field_2352.getWidth();
        }
        field_5760.field_2370 = field_5760.width;
        field_5760.field_2371 = field_5760.width;
        field_5760.field_2371 += field_5760.field_2363 / 2;
        if (field_5760.field_2351 !== null) {
            field_5760.field_2372 =
                (field_5760 as typeof field_5760 & { field_2351: { getWidth: () => number } }).field_2351.getWidth() *
                field_5760.field_2366;
            field_5760.width += field_5760.field_2372;
        } else {
            field_5760.width += field_5760.field_2363;
        }
        field_5760.field_2373 = field_5760.width;
        if (field_5760.field_2353 !== null) {
            field_5760.width += (field_5760 as typeof field_5760 & { field_2353: { getWidth: () => number } }).field_2353.getWidth();
        }
        const var4 = (field_5760.field_2347 as HitmarkType).method_2131();
        field_5760.field_2369 += var4;
        field_5760.field_2370 += var4;
        field_5760.field_2373 += var4;
        field_5760.field_2374 = (field_5760.field_2347 as HitmarkType).method_2132();
        field_5760.field_2375 = 0;
        field_5760.field_2376 = 0;
        field_5760.field_2377 = 0;
        field_5760.field_2378 = 0;
        field_5760.field_2379 = 0;
        field_5760.field_2380 = 0;
        if (field_5760.field_2348 !== null) {
            field_5760.width += HitmarkConstants.field_2313;
            field_5760.field_2375 = field_5760.width;
            if (field_5760.field_2356 !== null) {
                field_5760.width += (field_5760 as typeof field_5760 & { field_2356: { getWidth: () => number } }).field_2356.getWidth();
            }
            field_5760.width += HitmarkConstants.field_2313;
            field_5760.field_2376 = field_5760.width;
            if (field_5760.field_2358 !== null) {
                field_5760.width += (field_5760 as typeof field_5760 & { field_2358: { getWidth: () => number } }).field_2358.getWidth();
            }
            field_5760.field_2377 = field_5760.width;
            field_5760.field_2380 = field_5760.width;
            field_5760.field_2380 += field_5760.field_2365 / 2;
            if (field_5760.field_2357 !== null) {
                field_5760.field_2372 =
                    (field_5760 as typeof field_5760 & { field_2357: { getWidth: () => number } }).field_2357.getWidth() *
                    field_5760.field_2367;
                field_5760.width += field_5760.field_2372;
            } else {
                field_5760.width += field_5760.field_2365;
            }
            field_5760.field_2378 = field_5760.width;
            if (field_5760.field_2359 !== null) {
                field_5760.width += (field_5760 as typeof field_5760 & { field_2359: { getWidth: () => number } }).field_2359.getWidth();
            }
            const var5 = (field_5760.field_2348 as HitmarkType).method_2131();
            field_5760.field_2376 += var5;
            field_5760.field_2377 += var5;
            field_5760.field_2378 += var5;
            field_5760.field_2379 = (field_5760.field_2348 as HitmarkType).method_2132();
        }
        field_5760.field_2381 = (var3.method_1990 as () => number)() - arg1;
        field_5760.field_2382 =
            (field_5760.field_2347 as HitmarkType).method_2133() -
            ((field_5760.field_2347 as HitmarkType).method_2133() * field_5760.field_2381) /
                (field_5760 as typeof field_5760 & { field_2347: { method_2125: () => number } }).field_2347.method_2125();
        field_5760.field_2383 =
            (field_5760.field_2347 as HitmarkType).method_2134() +
            ((field_5760.field_2347 as HitmarkType).method_2134() * field_5760.field_2381) /
                (field_5760 as typeof field_5760 & { field_2347: { method_2125: () => number } }).field_2347.method_2125();
        field_5760.field_2384 = field_5760.x - (field_5760.width >> 1) + field_5760.field_2382;
        field_5760.field_2385 = field_5760.y + HitmarkConstants.field_2314 + field_5760.field_2383;
        field_5760.field_2386 = field_5760.field_2385 + HitmarkConstants.field_2315 + (field_5760.field_2347 as HitmarkType).method_2135();
        field_5760.field_2387 = 0;
        if (field_5760.field_2348 !== null) {
            field_5760.field_2387 =
                field_5760.field_2385 + HitmarkConstants.field_2315 + (field_5760.field_2348 as HitmarkType).method_2135();
        }
        field_5760.alpha = 255;
        if ((field_5760.field_2347 as HitmarkType).method_2136() >= 0) {
            field_5760.alpha =
                (field_5760.field_2381 * 255) /
                ((field_5760 as typeof field_5760 & { duration: number }).duration - (field_5760.field_2347 as HitmarkType).method_2136());
            if (field_5760.alpha > 255) {
                field_5760.alpha = 255;
            }
            if (field_5760.alpha < 0) {
                field_5760.alpha = 0;
            }
        }
        field_5760.field_2388 = field_5760.alpha + 0xffffff00;
        let var6 = 0;
        if (field_5760.field_2350 !== null) {
            var6 = (field_5760 as typeof field_5760 & { field_2350: { getWidth: () => number } }).field_2350.getWidth();
            field_5753.field_1369.method_1253(
                field_5760.field_2384 + field_5760.field_2368,
                field_5760.field_2385,
                field_5760.field_2384 + field_5760.field_2368 + var6,
                field_5760.field_2385 +
                    (field_5760 as typeof field_5760 & { field_2350: { getHeight: () => number } }).field_2350.getHeight(),
                field_5760.field_2388,
                0,
                0,
                1,
                1,
                (
                    field_5760 as typeof field_5760 & {
                        field_2350:
                            | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                            | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                            | null;
                    }
                ).field_2350,
                false
            );
            (field_5760 as typeof field_5760 & { field_2350: { method_128: () => void } }).field_2350.method_128();
        }
        if (field_5760.field_2352 !== null) {
            field_5753.field_1369.method_1253(
                field_5760.field_2384 + field_5760.field_2369,
                var6 > 0
                    ? field_5760.field_2385 -
                          ((field_5760 as typeof field_5760 & { field_2352: { getHeight: () => number } }).field_2352.getHeight() / 2 -
                              var6 / 2)
                    : field_5760.field_2385,
                field_5760.field_2384 +
                    field_5760.field_2369 +
                    (field_5760 as typeof field_5760 & { field_2352: { getWidth: () => number } }).field_2352.getWidth() +
                    (field_5760 as typeof field_5760 & { backgroundOffsetX: number }).backgroundOffsetX,
                field_5760.field_2385 +
                    field_5760.field_2374 +
                    (field_5760 as typeof field_5760 & { field_2352: { getHeight: () => number } }).field_2352.getHeight(),
                field_5760.field_2388,
                0,
                0,
                1,
                1,
                (
                    field_5760 as typeof field_5760 & {
                        field_2352:
                            | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                            | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                            | null;
                    }
                ).field_2352,
                false
            );
            (field_5760 as typeof field_5760 & { field_2352: { method_128: () => void } }).field_2352.method_128();
        }
        if (field_5760.field_2351 !== null) {
            for (let var7 = 0; var7 < field_5760.field_2366; var7++) {
                field_5753.field_1369.method_1253(
                    field_5760.field_2384 +
                        field_5760.field_2370 +
                        var7 * (field_5760 as typeof field_5760 & { field_2351: { getWidth: () => number } }).field_2351.getWidth(),
                    var6 > 0
                        ? field_5760.field_2385 -
                              ((field_5760 as typeof field_5760 & { field_2351: { getHeight: () => number } }).field_2351.getHeight() / 2 -
                                  var6 / 2)
                        : field_5760.field_2385,
                    field_5760.field_2384 +
                        field_5760.field_2370 +
                        (var7 + 1) * (field_5760 as typeof field_5760 & { field_2351: { getWidth: () => number } }).field_2351.getWidth(),
                    field_5760.field_2385 +
                        field_5760.field_2374 +
                        (field_5760 as typeof field_5760 & { field_2351: { getHeight: () => number } }).field_2351.getHeight(),
                    field_5760.field_2388,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_5760 as typeof field_5760 & {
                            field_2351:
                                | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                                | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                                | null;
                        }
                    ).field_2351,
                    false
                );
            }
            (field_5760 as typeof field_5760 & { field_2351: { method_128: () => void } }).field_2351.method_128();
        }
        if (field_5760.field_2353 !== null) {
            field_5753.field_1369.method_1253(
                field_5760.field_2384 + field_5760.field_2373,
                var6 > 0
                    ? field_5760.field_2385 -
                          ((field_5760 as typeof field_5760 & { field_2353: { getHeight: () => number } }).field_2353.getHeight() / 2 -
                              var6 / 2)
                    : field_5760.field_2385,
                field_5760.field_2384 +
                    field_5760.field_2373 +
                    (field_5760 as typeof field_5760 & { field_2353: { getWidth: () => number } }).field_2353.getWidth(),
                field_5760.field_2385 +
                    field_5760.field_2374 +
                    (field_5760 as typeof field_5760 & { field_2353: { getHeight: () => number } }).field_2353.getHeight(),
                field_5760.field_2388,
                0,
                0,
                1,
                1,
                (
                    field_5760 as typeof field_5760 & {
                        field_2353:
                            | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                            | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                            | null;
                    }
                ).field_2353,
                false
            );
            (field_5760 as typeof field_5760 & { field_2353: { method_128: () => void } }).field_2353.method_128();
        }
        if (field_5760.field_2355 !== null) {
            let var8 = 0;
            if (field_5760.field_2350 !== null) {
                var8 = field_5760.field_2385 - field_5760.field_2386;
            }
            (
                FontRenderer.method_1325 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_1320: () => { method_99: () => unknown };
                        method_1321: () => unknown;
                        method_1322: (arg0: number) => unknown;
                        method_1323: (
                            arg0: number,
                            arg1: number
                        ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                        method_1324: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof FontRenderer.method_1325
            )(
                (field_5760 as typeof field_5760 & { field_2362: string }).field_2362,
                field_5760.field_2384 + field_5760.field_2371,
                field_5760.field_2386 + var8,
                (
                    field_5760 as typeof field_5760 & {
                        field_2355: {
                            method_1320: () => { method_99: () => unknown };
                            method_1321: () => unknown;
                            method_1322: (arg0: number) => unknown;
                            method_1323: (
                                arg0: number,
                                arg1: number
                            ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                            method_1324: (arg0: number) => { left: number; top: number };
                        };
                    }
                ).field_2355,
                0,
                TextAlignment.field_1371,
                ((field_5760.field_2347 as HitmarkType).method_594() << 8) | field_5760.alpha
            );
        }
        if (field_5760.field_2348 !== null) {
            let var9 = 0;
            if (field_5760.field_2356 !== null) {
                var9 = (field_5760 as typeof field_5760 & { field_2356: { getWidth: () => number } }).field_2356.getWidth();
                field_5753.field_1369.method_1253(
                    field_5760.field_2384 + field_5760.field_2375,
                    field_5760.field_2385,
                    field_5760.field_2384 + field_5760.field_2375 + var9,
                    field_5760.field_2385 +
                        (field_5760 as typeof field_5760 & { field_2356: { getHeight: () => number } }).field_2356.getHeight(),
                    field_5760.field_2388,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_5760 as typeof field_5760 & {
                            field_2356:
                                | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                                | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                                | null;
                        }
                    ).field_2356,
                    false
                );
                (field_5760 as typeof field_5760 & { field_2356: { method_128: () => void } }).field_2356.method_128();
            }
            if (field_5760.field_2358 !== null) {
                field_5753.field_1369.method_1253(
                    field_5760.field_2384 + field_5760.field_2376,
                    var9 > 0
                        ? field_5760.field_2385 -
                              ((field_5760 as typeof field_5760 & { field_2358: { getHeight: () => number } }).field_2358.getHeight() / 2 -
                                  (field_5760 as typeof field_5760 & { field_2356: { getHeight: () => number } }).field_2356.getHeight() /
                                      2)
                        : field_5760.field_2385,
                    field_5760.field_2384 + field_5760.field_2376 + var9,
                    field_5760.field_2385 +
                        field_5760.field_2379 +
                        (field_5760 as typeof field_5760 & { field_2358: { getHeight: () => number } }).field_2358.getHeight(),
                    field_5760.field_2388,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_5760 as typeof field_5760 & {
                            field_2358:
                                | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                                | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                                | null;
                        }
                    ).field_2358,
                    false
                );
                (field_5760 as typeof field_5760 & { field_2358: { method_128: () => void } }).field_2358.method_128();
            }
            if (field_5760.field_2357 !== null) {
                for (let var10 = 0; var10 < field_5760.field_2367; var10++) {
                    field_5753.field_1369.method_1253(
                        field_5760.field_2384 +
                            field_5760.field_2377 +
                            var10 * (field_5760 as typeof field_5760 & { field_2357: { getWidth: () => number } }).field_2357.getWidth(),
                        var9 > 0
                            ? field_5760.field_2385 -
                                  ((field_5760 as typeof field_5760 & { field_2357: { getHeight: () => number } }).field_2357.getHeight() /
                                      2 -
                                      var9 / 2)
                            : field_5760.field_2385,
                        field_5760.field_2384 +
                            field_5760.field_2377 +
                            (var10 + 1) *
                                (field_5760 as typeof field_5760 & { field_2357: { getWidth: () => number } }).field_2357.getWidth(),
                        field_5760.field_2385 +
                            field_5760.field_2379 +
                            (field_5760 as typeof field_5760 & { field_2357: { getHeight: () => number } }).field_2357.getHeight(),
                        field_5760.field_2388,
                        0,
                        0,
                        1,
                        1,
                        (
                            field_5760 as typeof field_5760 & {
                                field_2357:
                                    | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                                    | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                                    | null;
                            }
                        ).field_2357,
                        false
                    );
                }
                (field_5760 as typeof field_5760 & { field_2357: { method_128: () => void } }).field_2357.method_128();
            }
            if (field_5760.field_2359 !== null) {
                field_5753.field_1369.method_1253(
                    field_5760.field_2384 + field_5760.field_2378,
                    var9 > 0
                        ? field_5760.field_2385 -
                              ((field_5760 as typeof field_5760 & { field_2359: { getHeight: () => number } }).field_2359.getHeight() / 2 -
                                  var9 / 2)
                        : field_5760.field_2385,
                    field_5760.field_2384 +
                        field_5760.field_2378 +
                        (field_5760 as typeof field_5760 & { field_2359: { getWidth: () => number } }).field_2359.getWidth(),
                    field_5760.field_2385 +
                        field_5760.field_2379 +
                        (field_5760 as typeof field_5760 & { field_2359: { getHeight: () => number } }).field_2359.getHeight(),
                    field_5760.field_2388,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_5760 as typeof field_5760 & {
                            field_2359:
                                | { method_129: () => void; getWidth: () => number; getHeight: () => number; method_128: () => void }
                                | { method_129: () => void; getHeight: () => number; getWidth: () => number; method_128: () => void }
                                | null;
                        }
                    ).field_2359,
                    false
                );
                (field_5760 as typeof field_5760 & { field_2359: { method_128: () => void } }).field_2359.method_128();
            }
            if (field_5760.field_2360 !== null) {
                let var11 = 0;
                if (field_5760.field_2356 !== null) {
                    var11 = field_5760.field_2385 - field_5760.field_2387;
                }
                (
                    FontRenderer.method_1325 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3: {
                            method_1320: () => { method_99: () => unknown };
                            method_1321: () => unknown;
                            method_1322: (arg0: number) => unknown;
                            method_1323: (
                                arg0: number,
                                arg1: number
                            ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                            method_1324: (arg0: number) => { left: number; top: number };
                        },
                        arg4: number,
                        arg5: number,
                        arg6: number
                    ) => void) &
                        typeof FontRenderer.method_1325
                )(
                    (field_5760 as typeof field_5760 & { field_2364: string }).field_2364,
                    field_5760.field_2384 + field_5760.field_2380,
                    field_5760.field_2387 - var11,
                    (
                        field_5760 as typeof field_5760 & {
                            field_2360: {
                                method_1320: () => { method_99: () => unknown };
                                method_1321: () => unknown;
                                method_1322: (arg0: number) => unknown;
                                method_1323: (
                                    arg0: number,
                                    arg1: number
                                ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                                method_1324: (arg0: number) => { left: number; top: number };
                            };
                        }
                    ).field_2360,
                    0,
                    TextAlignment.field_1371,
                    ((field_5760.field_2348 as HitmarkType).method_594() << 8) | field_5760.alpha
                );
            }
        }
    }
};

// 854 obf: bootstrap.bwl.g
const method_4677 = (arg0: PlayerEntity, arg1: number): boolean => {
    let var1: number;

    if (!arg0.method_2117().method_2137()) {
        return true;
    }
    const var2 = arg0.method_2117().method_2138();
    if (!var2[0]) {
        return true;
    }
    if (!method_4673(arg0)) {
        return false;
    }
    for (let var3 = 0; var3 < var2.length; var3++) {
        if (var2[var3] === undefined) {
            return true;
        }
        const var4 = (var2 as { method_517: () => unknown }[])[var3].method_517();
        const var5 = (var4 as { method_353: () => HeadbarType }).method_353();
        let var6 = -1;
        let var7 = -1;
        const selector = arg0.method_2118();
        if (selector === PlayerGroupMembershipStatus.field_2327) {
            var6 = var5.method_2139();
            var7 = var5.method_2140();
        } else if (selector === PlayerGroupMembershipStatus.field_2328) {
            var6 = var5.method_2141();
            var7 = var5.method_2142();
        } else if (selector === PlayerGroupMembershipStatus.field_2326) {
            var6 = var5.method_2143();
            var7 = var5.method_2144();
        }
        let var8: {
            // 854 obf: bootstrap._kfe
            method_129: () => void;

            // 854 obf: bootstrap._eim
            getHeight: () => number;

            // 854 obf: bootstrap._eil
            getWidth: () => number;

            // 854 obf: bootstrap._kfg
            method_128: () => void;
        } | null = null;
        let var9: {
            // 854 obf: bootstrap._kfe
            method_129: () => void;

            // 854 obf: bootstrap._eim
            getHeight: () => number;

            // 854 obf: bootstrap._eil
            getWidth: () => number;

            // 854 obf: bootstrap._kfg
            method_128: () => void;
        } | null = null;
        if (var6 !== -1) {
            var8 = (
                var5 as {
                    method_2145: (
                        arg0: {
                            // 854 obf: bootstrap._mhi
                            field_1369: {
                                method_1248: (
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
                                method_1253: (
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
                                              method_129: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_128: () => void;
                                          }
                                        | {
                                              method_129: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_128: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        },
                        arg1: number
                    ) => {
                        // 854 obf: bootstrap._kfe
                        method_129: () => void;

                        // 854 obf: bootstrap._eim
                        getHeight: () => number;

                        // 854 obf: bootstrap._eil
                        getWidth: () => number;

                        // 854 obf: bootstrap._kfg
                        method_128: () => void;
                    } | null;
                }
            ).method_2145(field_5753, var6);
            if (var8 !== null && var8 !== undefined) {
                var8.method_129();
            }
        }
        if (var7 !== -1) {
            var9 = (
                var5 as {
                    method_2145: (
                        arg0: {
                            // 854 obf: bootstrap._mhi
                            field_1369: {
                                method_1248: (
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
                                method_1253: (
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
                                              method_129: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_128: () => void;
                                          }
                                        | {
                                              method_129: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_128: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        },
                        arg1: number
                    ) => {
                        // 854 obf: bootstrap._kfe
                        method_129: () => void;

                        // 854 obf: bootstrap._eim
                        getHeight: () => number;

                        // 854 obf: bootstrap._eil
                        getWidth: () => number;

                        // 854 obf: bootstrap._kfg
                        method_128: () => void;
                    } | null;
                }
            ).method_2145(field_5753, var7);
            if (var9 !== null && var9 !== undefined) {
                var9.method_129();
            }
        }
        if (var8 === null || var9 === null) {
            continue;
        }
        let var10 = 255;
        let var11 = 0xffffffff;
        const var12 = arg1 - (var4 as { method_2146: () => number }).method_2146();

        const var13 = (var9.getWidth() * (var4 as { method_2147: () => number }).method_2147()) / 255;
        if ((var4 as { method_2125: () => number }).method_2125() > var12) {
            const var14 = var5.method_2148() === 0 ? 0 : Math.floor(var12 / var5.method_2148()) * var5.method_2148();
            const var15 = (var9.getWidth() * (var4 as { method_2149: () => number }).method_2149()) / 255;
            var1 = var15 + ((var13 - var15) * var14) / (var4 as { method_2125: () => number }).method_2125();
        } else {
            var1 = var13;
            const var16 = (var4 as { method_2125: () => number }).method_2125() + var5.method_2150() - var12;
            if (var5.method_2136() >= 0) {
                var10 = (var16 * 256) / (var5.method_2150() - var5.method_2136());
                if (var10 > 255) {
                    var10 = 255;
                }
                if (var10 < 0) {
                    var10 = 0;
                }
                var11 = var10 + 0xffffff00;
            }
        }
        if ((var4 as { method_2147: () => number }).method_2147() > 0 && var1 < 2) {
            var1 = 2;
        }
        const var17 = var8.getHeight();
        const var18 = field_5755.x - var8.getWidth() / 2;
        field_5755.y -= var17;
        field_5753.field_1369.method_1253(
            var18,
            field_5755.y,
            var18 + var8.getWidth(),
            field_5755.y + var8.getHeight(),
            var11,
            0,
            0,
            1,
            1,
            var8,
            false
        );
        var8.method_128();
        field_5753.field_1369.method_1253(
            var18,
            field_5755.y,
            var18 + var1,
            field_5755.y + var9.getHeight(),
            var11,
            0,
            0,
            1,
            1,
            var9,
            false
        );
        var9.method_128();
        field_5755.y -= HeadbarConstants.field_2325;
    }
    return true;
};

// 854 obf: bootstrap.bwl.v
const method_4678 = (
    arg0: {
        method_2119: () => {
            method_1339: () => string;
            mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_1320: () => unknown }, arg4: number) => void;
        };
        method_828: (arg0: Float32Array) => void;
        method_1482: () => number;
        method_1450: () => unknown;
    },
    arg1: number
): boolean => {
    if (!method_4673(arg0)) {
        return false;
    }
    const var1 = arg0.method_2119();
    if (field_5761 !== undefined) {
        field_5755.y -= field_5761 + 2;
    }
    if (var1 === undefined) {
        return true;
    }
    const var2 = HardCodedSprites.field_2330.field_2333.field_587;
    if (var2 === -1) {
        return true;
    }
    const var3 = field_5750.field_2343.method_1336(var2);
    if (var3 === null) {
        return true;
    }
    field_5763.x = field_5755.x;
    field_5763.y = field_5755.y + 4;
    field_5763.width =
        (FontRenderer.method_1328 as ((arg0: string, arg1: typeof var3, arg2: null) => number) & typeof FontRenderer.method_1328)(
            var1.method_1339(),
            var3,
            null
        ) / 2;
    (field_5763.rect as { method_2088: (arg0: { method_60: () => unknown[] }) => unknown; method_60: () => number[] } | Rect) = (
        Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
    )({
        minPoint: [
            field_5763.x - field_5763.width,
            field_5763.y -
                (var3.method_1320() as ({ method_99: unknown } | { method_100: unknown }) & { method_100: () => number }).method_100()
        ],
        maxPoint: [
            field_5763.x + field_5763.width,
            field_5763.y +
                (var3.method_1320() as ({ method_99: unknown } | { method_100: unknown }) & { method_99: () => number }).method_99()
        ]
    });
    let var4 = true;
    while (var4) {
        var4 = false;
        for (let var5 = 0; var5 < field_5762.length; var5++) {
            if (field_5763.rect.method_2088(field_5762[var5])) {
                field_5763.y =
                    field_5762[var5].method_60()[1] +
                    (var3.method_1320() as ({ method_99: unknown } | { method_100: unknown }) & { method_100: () => number }).method_100() +
                    2;
                (field_5763.rect as { method_2088: (arg0: { method_60: () => unknown[] }) => unknown; method_60: () => number[] } | Rect) =
                    (Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect)({
                        minPoint: [
                            field_5763.x - field_5763.width,
                            field_5763.y -
                                (
                                    var3.method_1320() as ({ method_99: unknown } | { method_100: unknown }) & { method_100: () => number }
                                ).method_100()
                        ],
                        maxPoint: [
                            field_5763.x + field_5763.width,
                            field_5763.y +
                                (
                                    var3.method_1320() as ({ method_99: unknown } | { method_100: unknown }) & { method_99: () => number }
                                ).method_99()
                        ]
                    });
                if (field_5763.y > field_5758.y + field_5758.field_686) {
                    return true;
                }
                var4 = true;
            }
        }
    }
    field_5762[field_5762.length] = field_5763.rect;
    var1.mainDraw(
        field_5763.x,
        field_5763.y -
            (var3.method_1320() as ({ method_99: unknown } | { method_100: unknown }) & { method_100: () => number }).method_100(),
        field_5763.width,
        var3,
        arg1
    );
    return true;
};

// 854 obf: bootstrap.bwl.H
method_4669 = (arg0) => {
    field_5754 = false;
    if (!method_4673(arg0)) {
        return;
    }
    const var1 = arg0.method_2111();
    if (var1 === undefined || !var1.method_2084()) {
        return;
    }
    arg0.method_2112(field_5759);
    const var2 = field_5759.pack();
    if (field_5764[var2] === undefined) {
        field_5764[var2] = 1;
    } else {
        field_5764[var2]++;
    }
    const var3 =
        1 +
        field_5755.x +
        var1.field_2321 * Math.floor((field_5764[var2] - 1) / 4) +
        (var1.field_2322 * Math.floor((field_5764[var2] - 1) / 4) - 1);
    const var4 =
        1 + field_5755.y + var1.field_2321 * ((field_5764[var2] - 1) % 4) + (var1.field_2322 * Math.floor((field_5764[var2] - 1) % 4) - 1);
    var1.setPosition(var3, var4);
    (field_5767[field_5766++] as
        | {
              field_2346: number;
              icon: {
                  method_828: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  field_2321: number;
                  method_2085: () => { method_586: () => { method_564: unknown; method_558: unknown } } | { method_571: () => unknown };
              };
              method_1551: unknown;
          }
        | {
              icon: {
                  method_2084: () => unknown;
                  field_2321: number;
                  field_2322: number;
                  setPosition: (arg0: number, arg1: number) => void;
                  method_2086: () => unknown;
                  method_828: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  method_2085: () => { method_586: () => unknown } | { method_571: () => unknown };
              };
              field_2346: number;
              method_1551: unknown;
          }) = {
        icon: var1,
        field_2346: var2,
        method_1551: arg0.method_2113()
    };
    if (var1.method_2086()) {
        field_5750.field_2344.method_2121(arg0);
    }
};

// 854 obf: bootstrap.bwl.k
method_4670 = (): void => {
    for (let var1 = 0; var1 < field_5766; var1++) {
        const var2 = field_5767[var1].field_2346;
        const var3 = field_5767[var1].icon;
        if (field_5764[var2] === undefined || field_5764[var2] <= 1) {
            continue;
        }
        if (!field_5767[var1].method_1551) {
            field_5753.field_1369.method_1244(
                (var3.method_828() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: number }).x - 1,
                (var3.method_828() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: number }).y - 1,
                var3.field_2321 + 2,
                var3.field_2321 + 2,
                0xffff00ff,
                true
            );
        }
        const var4 = (
            var3.method_2085() as ({ method_586: () => { method_564: unknown; method_558: unknown } } | { method_571: () => unknown }) & {
                method_586: () => SpriteAtlasManager;
            }
        ).method_586();
        const var5 = (var4 as { method_564: (arg0: unknown) => unknown }).method_564(
            (
                var3.method_2085() as (
                    { method_586: () => { method_564: unknown; method_558: unknown } } | { method_571: () => unknown }
                ) & { method_571: () => unknown }
            ).method_571()
        );
        field_5753.field_1369.method_1248(
            (var3.method_828() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: unknown }).x,
            (var3.method_828() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: unknown }).y,
            var3.field_2321,
            var3.field_2321,
            0xffffffff,
            (var5 as { field_570: unknown }).field_570,
            (var5 as { field_571: unknown }).field_571,
            (var5 as { field_572: unknown }).field_572,
            (var5 as { field_573: unknown }).field_573,
            (var4 as { method_558: () => unknown }).method_558(),
            false
        );
    }
};
