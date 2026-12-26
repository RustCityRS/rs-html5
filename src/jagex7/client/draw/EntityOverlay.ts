import type { HitmarkType } from '../../game/runetek5/config/hitmarktype/HitmarkType';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { HeadbarType } from '../../game/runetek5/config/headbartype/HeadbarType';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_1 } from '../../unidentified/class_1';
import type { class_105 } from '../../unidentified/class_105';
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

// 822 obf: bootstrap.cae.q
let method_5330: (arg0: {
    method_2978: () => unknown;
    method_1817: () => boolean;
    method_1768: () => { field_837: class_1 }[];
    method_347: (arg0: Float32Array) => void;
    method_1665: () => number;
    method_1634: () => unknown;
    method_1759: () => {
        method_1684: () => { getID: unknown; method_1676: unknown; method_1677: unknown; getParam: unknown; method_1678: unknown }[];
    };
    method_1752: () => unknown;
    method_1761: () => {
        method_790: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_763: () => unknown }, arg4: number) => void;
    };
}) => void;
// 822 obf: bootstrap.cae.D
let method_5331: (arg0: {
    method_1817: () => boolean;
    method_1768: () => { field_837: class_1 }[];
    method_347: (arg0: Float32Array) => void;
    method_1665: () => number;
    method_1634: () => unknown;
    method_1759: () => {
        method_1684: () => { getID: unknown; method_1676: unknown; method_1677: unknown; getParam: unknown; method_1678: unknown }[];
    };
    method_1752: () => unknown;
    method_1761: () => {
        method_790: () => string;
        mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_763: () => unknown }, arg4: number) => void;
    };
}) => void;
// 822 obf: bootstrap.cae.G
let method_5332: (arg0: {
    method_3466: () => {
        method_3454: () => unknown;
        field_3526: number;
        field_3527: number;
        setPosition: (arg0: number, arg1: number) => void;
        method_3456: () => boolean;
        method_347: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        method_3455: () => { method_569: () => unknown } | { method_554: () => unknown };
    };
    method_1781: (arg0: CoordGrid) => void;
    method_1766: () => unknown;
    method_347: (arg0: Float32Array) => void;
    method_1665: () => number;
    method_1634: () => unknown;
}) => void;
// 822 obf: bootstrap.cae.k
let method_5333: () => void;

// 822 obf: bootstrap.cae.u
let field_6894: {
    // 822 obf: bootstrap._bwx
    field_1612: {
        method_1681: () => number;
        getGraphicsDefaults: () => { method_2326: (arg0: number) => number } | { method_2327: (arg0: number) => number };
    };
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;
    // 822 obf: bootstrap._bi
    field_236: {
        field_844: class_105;
    };
    // 822 obf: bootstrap._oe
    field_1591: {
        method_2966: (
            arg0:
                | ((arg0: {
                      method_3466: () => unknown;
                      method_1781: (arg0: unknown) => unknown;
                      method_1766: () => unknown;
                      method_347: (arg0: unknown) => unknown;
                      method_1665: () => unknown;
                      method_1634: () => unknown;
                  }) => undefined)
                | ((arg0: {
                      method_2978: () => unknown;
                      method_1817: () => unknown;
                      method_1768: () => unknown;
                      method_347: (arg0: unknown) => unknown;
                      method_1665: () => unknown;
                      method_1634: () => unknown;
                      method_1759: () => unknown;
                      method_1752: () => unknown;
                      method_1761: () => unknown;
                  }) => undefined)
        ) => void;
    };
    // 822 obf: bootstrap._cnc
    field_1592: {
        method_2967: (arg0: (arg0: PlayerEntity) => undefined) => void;
    };
    // 822 obf: bootstrap._ckz
    field_2579: {
        method_783: (
            arg0: number
        ) =>
            | { method_763: () => { method_764: unknown } | { method_770: unknown } }
            | { method_763: () => { method_770: unknown } | { method_764: unknown } };
    };
    // 822 obf: bootstrap._cng
    field_3362: {
        method_3701: (arg0: {
            method_3466: () => {
                method_3454: unknown;
                field_3526: unknown;
                field_3527: unknown;
                setPosition: unknown;
                method_3456: unknown;
                method_347: unknown;
                method_3455: unknown;
            };
            method_1781: (arg0: CoordGrid) => void;
            method_1766: () => unknown;
            method_347: (arg0: Float32Array) => void;
            method_1665: () => number;
            method_1634: () => unknown;
        }) => void;
    };
};
// 822 obf: bootstrap.cae.e
let field_6895: {
    // 822 obf: bootstrap._caa
    method_1681: () => number;

    // 822 obf: bootstrap._cab
    getGraphicsDefaults: () => { method_2326: (arg0: number) => number } | { method_2327: (arg0: number) => number };
};
// 822 obf: bootstrap.cae.F
let field_6896: {
    // 822 obf: bootstrap._eqe
    method_1505: (arg0: number, arg1: unknown) => unknown;
};
// 822 obf: bootstrap.cae.v
let field_6897: {
    // 822 obf: bootstrap._mcp
    field_844: {
        method_760: (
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
        method_762: (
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
                | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                | null,
            arg10: boolean
        ) => void;
        method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
    };
};
// 822 obf: bootstrap.cae.E
let field_6898 = false;
// 822 obf: bootstrap.cae.o
const field_6899 = {
    // 822 obf: bootstrap.cae.x
    x: 0,
    // 822 obf: bootstrap.cae.y
    y: 0
};
// 822 obf: bootstrap.cae.c
const field_6900 = new Float32Array(3);
// 822 obf: bootstrap.cae.i
const field_6901 = mat4.method_225();
// 822 obf: bootstrap.cae.h
const field_6902 = {
    // 822 obf: bootstrap.cae.x
    x: 0,
    // 822 obf: bootstrap.cae.y
    y: 0,
    // 822 obf: bootstrap.cae.w
    w: 0,
    // 822 obf: bootstrap.cae._bwt
    field_538: 0
};
// 822 obf: bootstrap.cae.d
const field_6903 = new CoordGrid();
// 822 obf: bootstrap.cae.s
const field_6904: {
    field_4197: Float32Array<ArrayBuffer>;
    field_406: number[] | Float32Array<ArrayBufferLike>;
    field_4201?: number;
    x?: number;
    y?: number;
    field_4215?: number;
    field_4217?: number;
    field_4218?: number;
    field_4219?: number;
    width?: number;
    field_4220?: number;
    field_4221?: number;
    field_4222?: number;
    field_4223?: number;
    field_4224?: number;
    field_4225?: number;
    field_4227?: number;
    field_4228?: number;
    field_4229?: number;
    field_4230?: number;
    field_4232?: number;
    field_4233?: number;
    field_4234?: number;
    field_4235?: number;
    field_4236?: number;
    field_4237?: number;
    field_4238?: number;
    field_4239?: number;
    alpha?: number;
    field_4240?: number;
    field_4199?: unknown;
    field_4200?: unknown;
    duration?: unknown;
    field_4202?: unknown;
    field_4203?: unknown;
    field_4204?: unknown;
    field_4205?: unknown;
    field_4206?: unknown;
    field_4207?: unknown;
    field_4208?: unknown;
    field_4209?: unknown;
    field_4210?: unknown;
    field_4211?: unknown;
    field_4212?: unknown;
    field_4213?: unknown;
    field_4214?: unknown;
    field_4216?: unknown;
    field_4226?: number;
    field_4231?: number;
} = {
    // 822 obf: bootstrap.cae._bwv
    field_4197: new Float32Array(3),
    // 822 obf: bootstrap.cae._bww
    field_406: mat4.method_225()
};
// 822 obf: bootstrap.cae.I
let field_6905: number | undefined = undefined;
// 822 obf: bootstrap.cae.B
let field_6906: { method_620: () => number[] }[] = [];
// 822 obf: bootstrap.cae.z
const field_6907 = {
    // 822 obf: bootstrap.cae._bwv
    field_4197: new Float32Array(3),
    // 822 obf: bootstrap.cae._bww
    field_406: mat4.method_225()
} as {
    // 822 obf: bootstrap._bwv
    field_4197: Float32Array;
    // 822 obf: bootstrap._bww
    field_406: unknown;
    // 822 obf: bootstrap.x
    x: number;
    // 822 obf: bootstrap.y
    y: number;
    // 822 obf: bootstrap.width
    width: number;
    // 822 obf: bootstrap.rect
    rect: { method_3251: (arg0: { method_620: () => unknown[] }) => unknown; method_620: () => number[] };
};
// 822 obf: bootstrap.cae.C
let field_6908: number[] = [];
// 822 obf: bootstrap.cae.y
const field_6909 = 256;
// 822 obf: bootstrap.cae.a
let field_6910 = 0;
// 822 obf: bootstrap.cae.r
const field_6911 = new Array<{
    field_4198: number;
    icon: {
        method_347: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
        field_3526: number;
        method_3455: () => { method_569: () => { method_403: unknown; method_180: unknown } } | { method_554: () => unknown };
    };
    method_1966: unknown;
}>(field_6909);

// 822 obf: bootstrap.cae.x
// 822 obf: bootstrap.cae
export class EntityOverlay {
    private constructor() {}

    // 822 obf: bootstrap.cae.A
    // 822 obf: bootstrap.cae._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bwx
        field_1612: {
            method_1681: () => number;
            getGraphicsDefaults: () => { method_2326: (arg0: number) => number } | { method_2327: (arg0: number) => number };
        };
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
        // 822 obf: bootstrap._bi
        field_236: {
            field_844: class_105;
        };
        // 822 obf: bootstrap._oe
        field_1591: {
            method_2966: (
                arg0:
                    | ((arg0: {
                          method_3466: () => unknown;
                          method_1781: (arg0: unknown) => unknown;
                          method_1766: () => unknown;
                          method_347: (arg0: unknown) => unknown;
                          method_1665: () => unknown;
                          method_1634: () => unknown;
                      }) => undefined)
                    | ((arg0: {
                          method_2978: () => unknown;
                          method_1817: () => unknown;
                          method_1768: () => unknown;
                          method_347: (arg0: unknown) => unknown;
                          method_1665: () => unknown;
                          method_1634: () => unknown;
                          method_1759: () => unknown;
                          method_1752: () => unknown;
                          method_1761: () => unknown;
                      }) => undefined)
            ) => void;
        };
        // 822 obf: bootstrap._cnc
        field_1592: {
            method_2967: (arg0: (arg0: PlayerEntity) => undefined) => void;
        };
        // 822 obf: bootstrap._ckz
        field_2579: {
            method_783: (
                arg0: number
            ) =>
                | { method_763: () => { method_764: unknown } | { method_770: unknown } }
                | { method_763: () => { method_770: unknown } | { method_764: unknown } };
        };
        // 822 obf: bootstrap._cng
        field_3362: {
            method_3701: (arg0: {
                method_3466: () => {
                    method_3454: unknown;
                    field_3526: unknown;
                    field_3527: unknown;
                    setPosition: unknown;
                    method_3456: unknown;
                    method_347: unknown;
                    method_3455: unknown;
                };
                method_1781: (arg0: CoordGrid) => void;
                method_1766: () => unknown;
                method_347: (arg0: Float32Array) => void;
                method_1665: () => number;
                method_1634: () => unknown;
            }) => void;
        };
    }): void {
        field_6894 = arg0;
        field_6895 = field_6894.field_1612;
        field_6896 = field_6894.field_1488;
        field_6897 = field_6894.field_236;
    }

    // 822 obf: bootstrap.cae._rt
    static method_196(arg0?: unknown): void {
        if (field_6908.length > 0) {
            field_6908 = [];
        }
        field_6910 = 0;
        (field_6894.field_1591.method_2966 as ((arg0: typeof method_5332) => void) & typeof field_6894.field_1591.method_2966)(method_5332);
    }

    // 822 obf: bootstrap.cae.n
    // 822 obf: bootstrap.cae._jf
    static mainDraw(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
            // 822 obf: bootstrap.w
            w: number;
            // 822 obf: bootstrap._bwt
            field_538: number;
        }
    ): void {
        field_6902.x = arg2.x;
        field_6902.y = arg2.y;
        field_6902.w = arg2.w;
        field_6902.field_538 = arg2.field_538;
        (field_6894.field_1591.method_2966 as ((arg0: typeof method_5330) => void) & typeof field_6894.field_1591.method_2966)(method_5330);
        method_5333();
        (field_6894.field_1592.method_2967 as ((arg0: typeof method_5331) => void) & typeof field_6894.field_1592.method_2967)(method_5331);
        field_6906 = [];
    }
}

// 822 obf: bootstrap.cae.q
method_5330 = (arg0) => {
    const var1 = arg0.method_2978();
    if (var1 === null || var1 === undefined) {
        return;
    }
    method_5331(arg0);
};

// 822 obf: bootstrap.cae.b
const method_5336 = (arg0: {
    method_347: (arg0: Float32Array) => void;
    method_1665: () => number;
    method_1634: () => unknown;
}): boolean => {
    if (field_6898) {
        if (field_6899.y <= 0) {
            return false;
        } else {
            return true;
        }
    }
    arg0.method_347(field_6900);
    field_6900[1] += arg0.method_1665();
    (
        ScreenSpace.method_2213 as ((arg0: typeof field_6900, arg1: unknown) => ReturnType<typeof ScreenSpace.method_2213>) &
            typeof ScreenSpace.method_2213
    )(field_6900, arg0.method_1634());
    if (!ScreenSpace.method_2214(field_6900)) {
        return false;
    }
    field_6899.x = field_6902.x + ((field_6900[0] + 1) * field_6902.w) / 2;
    field_6899.y = field_6902.y + ((field_6900[1] + 1) * field_6902.field_538) / 2;
    field_6898 = true;
    return true;
};

// 822 obf: bootstrap.cae.D
method_5331 = (arg0) => {
    if (field_6905 === undefined) {
        const var1 = (HardCodedSprites.field_1746.field_1749 as { field_614: number }).field_614;
        if (var1 !== -1) {
            const var2 = field_6894.field_2579.method_783(var1);
            if (var2 !== null) {
                field_6905 =
                    (var2.method_763() as ({ method_764: unknown } | { method_770: unknown }) & { method_764: () => number }).method_764() +
                    (var2.method_763() as ({ method_764: unknown } | { method_770: unknown }) & { method_770: () => number }).method_770();
            }
        }
    }
    field_6898 = false;
    const var3 = field_6895.method_1681();
    method_5339(arg0, var3);
    if (!method_5341(arg0, var3) || !(method_5340 as ((arg0_2: typeof arg0, arg1: number) => boolean) & typeof method_5340)(arg0, var3) || !method_5337(arg0)) {
        return;
    }
};

// 822 obf: bootstrap.cae.j
const method_5337 = (arg0: {
    method_1817: () => boolean;
    method_1768: () => { field_837: { method_569: () => unknown; method_554: () => unknown } }[];
    method_347: (arg0: Float32Array) => void;
    method_1665: () => number;
    method_1634: () => unknown;
}): boolean => {
    if (arg0.method_1817 !== undefined && arg0.method_1817() === true) {
        return true;
    }
    const var1 = arg0.method_1768();
    if (var1 === null) {
        return true;
    }
    if (!method_5336(arg0)) {
        return false;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        if (var1[var2] !== undefined && var1[var2] !== null) {
            field_6899.y -=
                method_5338(
                    var1[var2] as {
                        // 822 obf: bootstrap._cez
                        field_837: {
                            method_569: () => {
                                method_403: (arg0: unknown) => {
                                    field_545: number;
                                    field_546: number;
                                    field_534: unknown;
                                    field_535: unknown;
                                    field_536: unknown;
                                    field_537: unknown;
                                };
                                method_180: () => unknown;
                            };
                            method_554: () => unknown;
                        };
                    },
                    field_6899.x,
                    field_6899.y
                ) + 2;
        }
    }
    return true;
};

// 822 obf: bootstrap.cae.m
const method_5338 = (
    arg0: {
        // 822 obf: bootstrap._cez
        field_837: {
            method_569: () => {
                method_403: (arg0: unknown) => {
                    field_545: number;
                    field_546: number;
                    field_534: unknown;
                    field_535: unknown;
                    field_536: unknown;
                    field_537: unknown;
                };
                method_180: () => unknown;
            };
            method_554: () => unknown;
        };
    },
    arg1: number,
    arg2: number
): number => {
    const var1 = arg0.field_837.method_569();
    const var2 = var1.method_403(arg0.field_837.method_554());

    field_6897.field_844.method_760(
        arg1 - var2.field_545 / 2,
        arg2 - var2.field_546,
        var2.field_545,
        var2.field_546,
        0xffffffff,
        var2.field_534,
        var2.field_535,
        var2.field_536,
        var2.field_537,
        var1.method_180(),
        false
    );
    return var2.field_546;
};

// 822 obf: bootstrap.cae.H
const method_5339 = (
    arg0: {
        method_1759: () => {
            method_1684: () => { getID: unknown; method_1676: unknown; method_1677: unknown; getParam: unknown; method_1678: unknown }[];
        };
        method_1665: () => number;
        method_347: (arg0: Float32Array) => void;
        method_1634: () => unknown;
    },
    arg1: number
): void => {
    const var1 = arg0.method_1759().method_1684();
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 === undefined) {
            continue;
        }
        field_6904.field_4199 = null;
        field_6904.field_4200 = null;
        field_6904.duration = 0;
        if ((var3.getID as () => number)() >= 0) {
            if ((var3.method_1676 as () => number)() <= arg1) {
                continue;
            }
            field_6904.field_4199 = field_6896.method_1505(Js5ConfigGroup_.field_644.field_614, (var3.getID as () => unknown)());
            if (field_6904.field_4199 === null) {
                continue;
            }
            if ((field_6904.field_4199 as HitmarkType).method_3866()) {
                field_6904.field_4199 = (field_6904.field_4199 as HitmarkType).method_3867();
                if (field_6904.field_4199 === null) {
                    continue;
                }
            }
            field_6904.duration = (field_6904.field_4199 as HitmarkType).method_1621();
        }
        if ((var3.method_1677 as () => number)() >= 0) {
            field_6904.field_4200 = field_6896.method_1505(Js5ConfigGroup_.field_644.field_614, (var3.method_1677 as () => unknown)());
            if (field_6904.field_4200 === null) {
                continue;
            }
            if ((field_6904.field_4200 as HitmarkType).method_3866()) {
                field_6904.field_4200 = (field_6904.field_4200 as HitmarkType).method_3867();
                if (field_6904.field_4200 === null) {
                    continue;
                }
            }
        }
        if (field_6904.field_4199 === null || (var3.method_1676 as () => number)() - (field_6904 as typeof field_6904 & { duration: number }).duration > arg1) {
            continue;
        }
        field_6904.field_4201 = arg0.method_1665();
        arg0.method_347(field_6904.field_4197);
        field_6904.field_4197[1] += field_6904.field_4201;
        (
            ScreenSpace.method_2213 as ((arg0: Float32Array<ArrayBuffer>, arg1: unknown) => ReturnType<typeof ScreenSpace.method_2213>) &
                typeof ScreenSpace.method_2213
        )(field_6904.field_4197, arg0.method_1634());
        if (!ScreenSpace.method_2214(field_6904.field_4197)) {
            continue;
        }
        field_6904.x = field_6902.x + ((field_6904.field_4197[0] + 1) * field_6902.w) / 2;
        field_6904.y = field_6902.y + ((field_6904.field_4197[1] + 1) * field_6902.field_538) / 2;
        field_6904.x += (
            field_6895.getGraphicsDefaults() as ({ method_2326: (arg0: number) => number } | { method_2327: (arg0: number) => number }) & {
                method_2326: (arg0: number) => number;
            }
        ).method_2326(var2);
        field_6904.y += (
            field_6895.getGraphicsDefaults() as ({ method_2326: (arg0: number) => number } | { method_2327: (arg0: number) => number }) & {
                method_2327: (arg0: number) => number;
            }
        ).method_2327(var2);
        field_6904.field_4202 = (
            field_6904 as typeof field_6904 & {
                field_4199: {
                    method_3862: (arg0: {
                        // 822 obf: bootstrap._mcp
                        field_844: {
                            method_760: (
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
                            method_762: (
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
                                    | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                                    | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_4199.method_3862(field_6897);
        if (field_6904.field_4202 !== null) {
            (field_6904 as typeof field_6904 & { field_4202: { method_155: () => void } }).field_4202.method_155();
        }
        field_6904.field_4203 = (
            field_6904 as typeof field_6904 & {
                field_4199: {
                    method_3863: (arg0: {
                        // 822 obf: bootstrap._mcp
                        field_844: {
                            method_760: (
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
                            method_762: (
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
                                    | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                                    | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_4199.method_3863(field_6897);
        if (field_6904.field_4203 !== null) {
            (field_6904 as typeof field_6904 & { field_4203: { method_155: () => void } }).field_4203.method_155();
        }
        field_6904.field_4204 = (
            field_6904 as typeof field_6904 & {
                field_4199: {
                    method_3864: (arg0: {
                        // 822 obf: bootstrap._mcp
                        field_844: {
                            method_760: (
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
                            method_762: (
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
                                    | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                                    | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_4199.method_3864(field_6897);
        if (field_6904.field_4204 !== null) {
            (field_6904 as typeof field_6904 & { field_4204: { method_155: () => void } }).field_4204.method_155();
        }
        field_6904.field_4205 = (
            field_6904 as typeof field_6904 & {
                field_4199: {
                    method_3865: (arg0: {
                        // 822 obf: bootstrap._mcp
                        field_844: {
                            method_760: (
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
                            method_762: (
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
                                    | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                                    | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                                    | null,
                                arg10: boolean
                            ) => void;
                            method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                        };
                    }) => unknown;
                };
            }
        ).field_4199.method_3865(field_6897);
        if (field_6904.field_4205 !== null) {
            (field_6904 as typeof field_6904 & { field_4205: { method_155: () => void } }).field_4205.method_155();
        }
        field_6904.field_4206 = (field_6904.field_4199 as HitmarkType).method_3534();
        if (field_6904.field_4206 === -1) {
            field_6904.field_4206 = (HardCodedSprites.field_1746.field_1747 as { field_614: unknown }).field_614;
        }
        field_6904.field_4207 = FontProvider.method_783((field_6904 as typeof field_6904 & { field_4206: number }).field_4206);
        field_6904.field_4208 = null;
        field_6904.field_4209 = null;
        field_6904.field_4210 = null;
        field_6904.field_4211 = null;
        field_6904.field_4212 = null;
        if (field_6904.field_4200 !== null) {
            field_6904.field_4208 = (
                field_6904 as typeof field_6904 & {
                    field_4200: {
                        method_3862: (arg0: {
                            // 822 obf: bootstrap._mcp
                            field_844: {
                                method_760: (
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
                                method_762: (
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
                                              method_155: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_156: () => void;
                                          }
                                        | {
                                              method_155: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_156: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_4200.method_3862(field_6897);
            if (field_6904.field_4208 !== null) {
                (field_6904 as typeof field_6904 & { field_4208: { method_155: () => void } }).field_4208.method_155();
            }
            field_6904.field_4209 = (
                field_6904 as typeof field_6904 & {
                    field_4200: {
                        method_3863: (arg0: {
                            // 822 obf: bootstrap._mcp
                            field_844: {
                                method_760: (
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
                                method_762: (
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
                                              method_155: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_156: () => void;
                                          }
                                        | {
                                              method_155: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_156: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_4200.method_3863(field_6897);
            if (field_6904.field_4209 !== null) {
                (field_6904 as typeof field_6904 & { field_4209: { method_155: () => void } }).field_4209.method_155();
            }
            field_6904.field_4210 = (
                field_6904 as typeof field_6904 & {
                    field_4200: {
                        method_3864: (arg0: {
                            // 822 obf: bootstrap._mcp
                            field_844: {
                                method_760: (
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
                                method_762: (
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
                                              method_155: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_156: () => void;
                                          }
                                        | {
                                              method_155: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_156: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_4200.method_3864(field_6897);
            if (field_6904.field_4210 !== null) {
                (field_6904 as typeof field_6904 & { field_4210: { method_155: () => void } }).field_4210.method_155();
            }
            field_6904.field_4211 = (
                field_6904 as typeof field_6904 & {
                    field_4200: {
                        method_3865: (arg0: {
                            // 822 obf: bootstrap._mcp
                            field_844: {
                                method_760: (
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
                                method_762: (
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
                                              method_155: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_156: () => void;
                                          }
                                        | {
                                              method_155: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_156: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        }) => unknown;
                    };
                }
            ).field_4200.method_3865(field_6897);
            if (field_6904.field_4211 !== null) {
                (field_6904 as typeof field_6904 & { field_4211: { method_155: () => void } }).field_4211.method_155();
            }
            field_6904.field_4213 = (field_6904.field_4200 as HitmarkType).method_3534();
            if (field_6904.field_4213 === -1) {
                field_6904.field_4213 = (HardCodedSprites.field_1746.field_1747 as { field_614: unknown }).field_614;
            }
            field_6904.field_4212 = FontProvider.method_783((field_6904 as typeof field_6904 & { field_4213: number }).field_4213);
        }
        field_6904.field_4214 = null;
        field_6904.field_4215 = 0;
        field_6904.field_4216 = null;
        field_6904.field_4217 = 0;
        if (field_6904.field_4207 !== null) {
            field_6904.field_4214 = (
                field_6904 as typeof field_6904 & { field_4199: { method_790: (arg0: unknown) => unknown } }
            ).field_4199.method_790((var3.getParam as () => unknown)());
            field_6904.field_4215 = (
                FontRenderer.method_776 as ((
                    arg0: string,
                    arg1: {
                        method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    typeof FontRenderer.method_776
            )(
                (field_6904 as typeof field_6904 & { field_4214: string }).field_4214,
                (
                    field_6904 as typeof field_6904 & {
                        field_4207: {
                            method_763: () => {
                                method_771: (arg0: unknown) => unknown;
                                method_772: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        };
                    }
                ).field_4207
            );
        }
        if (field_6904.field_4212 != null) {
            field_6904.field_4216 = (
                field_6904 as typeof field_6904 & { field_4200: { method_790: (arg0: unknown) => unknown } }
            ).field_4200.method_790((var3.method_1678 as () => unknown)());
            field_6904.field_4217 = (
                FontRenderer.method_776 as ((
                    arg0: string,
                    arg1: {
                        method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown };
                    }
                ) => number) &
                    typeof FontRenderer.method_776
            )(
                (field_6904 as typeof field_6904 & { field_4216: string }).field_4216,
                (
                    field_6904 as typeof field_6904 & {
                        field_4212: {
                            method_763: () => {
                                method_771: (arg0: unknown) => unknown;
                                method_772: (arg0: unknown, arg1: unknown) => unknown;
                            };
                        };
                    }
                ).field_4212
            );
        }
        field_6904.field_4218 = 0;
        field_6904.field_4219 = 0;
        if (field_6904.field_4203 !== null) {
            field_6904.field_4218 = Math.ceil(
                field_6904.field_4215 / (field_6904 as typeof field_6904 & { field_4203: { getWidth: () => number } }).field_4203.getWidth()
            );
        }
        if (field_6904.field_4209 !== null) {
            field_6904.field_4219 = Math.ceil(
                field_6904.field_4217 / (field_6904 as typeof field_6904 & { field_4209: { getWidth: () => number } }).field_4209.getWidth()
            );
        }
        field_6904.width = 0;
        field_6904.field_4220 = field_6904.width;
        if (field_6904.field_4202 !== null) {
            field_6904.width += (field_6904 as typeof field_6904 & { field_4202: { getWidth: () => number } }).field_4202.getWidth();
        }
        field_6904.width += HitmarkConstants.field_1633;
        field_6904.field_4221 = field_6904.width;
        if (field_6904.field_4204 !== null) {
            field_6904.width += (field_6904 as typeof field_6904 & { field_4204: { getWidth: () => number } }).field_4204.getWidth();
        }
        field_6904.field_4222 = field_6904.width;
        field_6904.field_4223 = field_6904.width;
        field_6904.field_4223 += field_6904.field_4215 / 2;
        if (field_6904.field_4203 !== null) {
            field_6904.field_4224 =
                (field_6904 as typeof field_6904 & { field_4203: { getWidth: () => number } }).field_4203.getWidth() *
                field_6904.field_4218;
            field_6904.width += field_6904.field_4224;
        } else {
            field_6904.width += field_6904.field_4215;
        }
        field_6904.field_4225 = field_6904.width;
        if (field_6904.field_4205 !== null) {
            field_6904.width += (field_6904 as typeof field_6904 & { field_4205: { getWidth: () => number } }).field_4205.getWidth();
        }
        const var4 = (field_6904.field_4199 as HitmarkType).method_3860();
        field_6904.field_4221 += var4;
        field_6904.field_4222 += var4;
        field_6904.field_4225 += var4;
        field_6904.field_4226 = (field_6904.field_4199 as HitmarkType).method_3861();
        field_6904.field_4227 = 0;
        field_6904.field_4228 = 0;
        field_6904.field_4229 = 0;
        field_6904.field_4230 = 0;
        field_6904.field_4231 = 0;
        field_6904.field_4232 = 0;
        if (field_6904.field_4200 !== null) {
            field_6904.width += HitmarkConstants.field_1633;
            field_6904.field_4227 = field_6904.width;
            if (field_6904.field_4208 !== null) {
                field_6904.width += (field_6904 as typeof field_6904 & { field_4208: { getWidth: () => number } }).field_4208.getWidth();
            }
            field_6904.width += HitmarkConstants.field_1633;
            field_6904.field_4228 = field_6904.width;
            if (field_6904.field_4210 !== null) {
                field_6904.width += (field_6904 as typeof field_6904 & { field_4210: { getWidth: () => number } }).field_4210.getWidth();
            }
            field_6904.field_4229 = field_6904.width;
            field_6904.field_4232 = field_6904.width;
            field_6904.field_4232 += field_6904.field_4217 / 2;
            if (field_6904.field_4209 !== null) {
                field_6904.field_4224 =
                    (field_6904 as typeof field_6904 & { field_4209: { getWidth: () => number } }).field_4209.getWidth() *
                    field_6904.field_4219;
                field_6904.width += field_6904.field_4224;
            } else {
                field_6904.width += field_6904.field_4217;
            }
            field_6904.field_4230 = field_6904.width;
            if (field_6904.field_4211 !== null) {
                field_6904.width += (field_6904 as typeof field_6904 & { field_4211: { getWidth: () => number } }).field_4211.getWidth();
            }
            const var5 = (field_6904.field_4200 as HitmarkType).method_3860();
            field_6904.field_4228 += var5;
            field_6904.field_4229 += var5;
            field_6904.field_4230 += var5;
            field_6904.field_4231 = (field_6904.field_4200 as HitmarkType).method_3861();
        }
        field_6904.field_4233 = (var3.method_1676 as () => number)() - arg1;
        field_6904.field_4234 =
            (field_6904.field_4199 as HitmarkType).method_3857() -
            ((field_6904.field_4199 as HitmarkType).method_3857() * field_6904.field_4233) /
                (field_6904 as typeof field_6904 & { field_4199: { method_1621: () => number } }).field_4199.method_1621();
        field_6904.field_4235 =
            (field_6904.field_4199 as HitmarkType).method_3858() +
            ((field_6904.field_4199 as HitmarkType).method_3858() * field_6904.field_4233) /
                (field_6904 as typeof field_6904 & { field_4199: { method_1621: () => number } }).field_4199.method_1621();
        field_6904.field_4236 = field_6904.x - (field_6904.width >> 1) + field_6904.field_4234;
        field_6904.field_4237 = field_6904.y + HitmarkConstants.field_1634 + field_6904.field_4235;
        field_6904.field_4238 = field_6904.field_4237 + HitmarkConstants.field_1635 + (field_6904.field_4199 as HitmarkType).method_3859();
        field_6904.field_4239 = 0;
        if (field_6904.field_4200 !== null) {
            field_6904.field_4239 =
                field_6904.field_4237 + HitmarkConstants.field_1635 + (field_6904.field_4200 as HitmarkType).method_3859();
        }
        field_6904.alpha = 255;
        if ((field_6904.field_4199 as HitmarkType).method_3784() >= 0) {
            field_6904.alpha =
                (field_6904.field_4233 * 255) /
                ((field_6904 as typeof field_6904 & { duration: number }).duration - (field_6904.field_4199 as HitmarkType).method_3784());
            if (field_6904.alpha > 255) {
                field_6904.alpha = 255;
            }
            if (field_6904.alpha < 0) {
                field_6904.alpha = 0;
            }
        }
        field_6904.field_4240 = field_6904.alpha + 0xffffff00;
        let var6 = 0;
        if (field_6904.field_4202 !== null) {
            var6 = (field_6904 as typeof field_6904 & { field_4202: { getWidth: () => number } }).field_4202.getWidth();
            field_6897.field_844.method_762(
                field_6904.field_4236 + field_6904.field_4220,
                field_6904.field_4237,
                field_6904.field_4236 + field_6904.field_4220 + var6,
                field_6904.field_4237 +
                    (field_6904 as typeof field_6904 & { field_4202: { getHeight: () => number } }).field_4202.getHeight(),
                field_6904.field_4240,
                0,
                0,
                1,
                1,
                (
                    field_6904 as typeof field_6904 & {
                        field_4202:
                            | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                            | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                            | null;
                    }
                ).field_4202,
                false
            );
            (field_6904 as typeof field_6904 & { field_4202: { method_156: () => void } }).field_4202.method_156();
        }
        if (field_6904.field_4204 !== null) {
            field_6897.field_844.method_762(
                field_6904.field_4236 + field_6904.field_4221,
                var6 > 0
                    ? field_6904.field_4237 -
                          ((field_6904 as typeof field_6904 & { field_4204: { getHeight: () => number } }).field_4204.getHeight() / 2 -
                              var6 / 2)
                    : field_6904.field_4237,
                field_6904.field_4236 +
                    field_6904.field_4221 +
                    (field_6904 as typeof field_6904 & { field_4204: { getWidth: () => number } }).field_4204.getWidth() +
                    (field_6904 as typeof field_6904 & { backgroundOffsetX: number }).backgroundOffsetX,
                field_6904.field_4237 +
                    field_6904.field_4226 +
                    (field_6904 as typeof field_6904 & { field_4204: { getHeight: () => number } }).field_4204.getHeight(),
                field_6904.field_4240,
                0,
                0,
                1,
                1,
                (
                    field_6904 as typeof field_6904 & {
                        field_4204:
                            | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                            | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                            | null;
                    }
                ).field_4204,
                false
            );
            (field_6904 as typeof field_6904 & { field_4204: { method_156: () => void } }).field_4204.method_156();
        }
        if (field_6904.field_4203 !== null) {
            for (let var7 = 0; var7 < field_6904.field_4218; var7++) {
                field_6897.field_844.method_762(
                    field_6904.field_4236 +
                        field_6904.field_4222 +
                        var7 * (field_6904 as typeof field_6904 & { field_4203: { getWidth: () => number } }).field_4203.getWidth(),
                    var6 > 0
                        ? field_6904.field_4237 -
                              ((field_6904 as typeof field_6904 & { field_4203: { getHeight: () => number } }).field_4203.getHeight() / 2 -
                                  var6 / 2)
                        : field_6904.field_4237,
                    field_6904.field_4236 +
                        field_6904.field_4222 +
                        (var7 + 1) * (field_6904 as typeof field_6904 & { field_4203: { getWidth: () => number } }).field_4203.getWidth(),
                    field_6904.field_4237 +
                        field_6904.field_4226 +
                        (field_6904 as typeof field_6904 & { field_4203: { getHeight: () => number } }).field_4203.getHeight(),
                    field_6904.field_4240,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_6904 as typeof field_6904 & {
                            field_4203:
                                | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                                | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                                | null;
                        }
                    ).field_4203,
                    false
                );
            }
            (field_6904 as typeof field_6904 & { field_4203: { method_156: () => void } }).field_4203.method_156();
        }
        if (field_6904.field_4205 !== null) {
            field_6897.field_844.method_762(
                field_6904.field_4236 + field_6904.field_4225,
                var6 > 0
                    ? field_6904.field_4237 -
                          ((field_6904 as typeof field_6904 & { field_4205: { getHeight: () => number } }).field_4205.getHeight() / 2 -
                              var6 / 2)
                    : field_6904.field_4237,
                field_6904.field_4236 +
                    field_6904.field_4225 +
                    (field_6904 as typeof field_6904 & { field_4205: { getWidth: () => number } }).field_4205.getWidth(),
                field_6904.field_4237 +
                    field_6904.field_4226 +
                    (field_6904 as typeof field_6904 & { field_4205: { getHeight: () => number } }).field_4205.getHeight(),
                field_6904.field_4240,
                0,
                0,
                1,
                1,
                (
                    field_6904 as typeof field_6904 & {
                        field_4205:
                            | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                            | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                            | null;
                    }
                ).field_4205,
                false
            );
            (field_6904 as typeof field_6904 & { field_4205: { method_156: () => void } }).field_4205.method_156();
        }
        if (field_6904.field_4207 !== null) {
            let var8 = 0;
            if (field_6904.field_4202 !== null) {
                var8 = field_6904.field_4237 - field_6904.field_4238;
            }
            (
                FontRenderer.method_773 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_763: () => { method_764: () => unknown };
                        method_765: () => unknown;
                        method_766: (arg0: number) => unknown;
                        method_767: (
                            arg0: number,
                            arg1: number
                        ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                        method_768: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof FontRenderer.method_773
            )(
                (field_6904 as typeof field_6904 & { field_4214: string }).field_4214,
                field_6904.field_4236 + field_6904.field_4223,
                field_6904.field_4238 + var8,
                (
                    field_6904 as typeof field_6904 & {
                        field_4207: {
                            method_763: () => { method_764: () => unknown };
                            method_765: () => unknown;
                            method_766: (arg0: number) => unknown;
                            method_767: (
                                arg0: number,
                                arg1: number
                            ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                            method_768: (arg0: number) => { left: number; top: number };
                        };
                    }
                ).field_4207,
                0,
                TextAlignment.field_529,
                ((field_6904.field_4199 as HitmarkType).method_519() << 8) | field_6904.alpha
            );
        }
        if (field_6904.field_4200 !== null) {
            let var9 = 0;
            if (field_6904.field_4208 !== null) {
                var9 = (field_6904 as typeof field_6904 & { field_4208: { getWidth: () => number } }).field_4208.getWidth();
                field_6897.field_844.method_762(
                    field_6904.field_4236 + field_6904.field_4227,
                    field_6904.field_4237,
                    field_6904.field_4236 + field_6904.field_4227 + var9,
                    field_6904.field_4237 +
                        (field_6904 as typeof field_6904 & { field_4208: { getHeight: () => number } }).field_4208.getHeight(),
                    field_6904.field_4240,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_6904 as typeof field_6904 & {
                            field_4208:
                                | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                                | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                                | null;
                        }
                    ).field_4208,
                    false
                );
                (field_6904 as typeof field_6904 & { field_4208: { method_156: () => void } }).field_4208.method_156();
            }
            if (field_6904.field_4210 !== null) {
                field_6897.field_844.method_762(
                    field_6904.field_4236 + field_6904.field_4228,
                    var9 > 0
                        ? field_6904.field_4237 -
                              ((field_6904 as typeof field_6904 & { field_4210: { getHeight: () => number } }).field_4210.getHeight() / 2 -
                                  (field_6904 as typeof field_6904 & { field_4208: { getHeight: () => number } }).field_4208.getHeight() /
                                      2)
                        : field_6904.field_4237,
                    field_6904.field_4236 + field_6904.field_4228 + var9,
                    field_6904.field_4237 +
                        field_6904.field_4231 +
                        (field_6904 as typeof field_6904 & { field_4210: { getHeight: () => number } }).field_4210.getHeight(),
                    field_6904.field_4240,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_6904 as typeof field_6904 & {
                            field_4210:
                                | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                                | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                                | null;
                        }
                    ).field_4210,
                    false
                );
                (field_6904 as typeof field_6904 & { field_4210: { method_156: () => void } }).field_4210.method_156();
            }
            if (field_6904.field_4209 !== null) {
                for (let var10 = 0; var10 < field_6904.field_4219; var10++) {
                    field_6897.field_844.method_762(
                        field_6904.field_4236 +
                            field_6904.field_4229 +
                            var10 * (field_6904 as typeof field_6904 & { field_4209: { getWidth: () => number } }).field_4209.getWidth(),
                        var9 > 0
                            ? field_6904.field_4237 -
                                  ((field_6904 as typeof field_6904 & { field_4209: { getHeight: () => number } }).field_4209.getHeight() /
                                      2 -
                                      var9 / 2)
                            : field_6904.field_4237,
                        field_6904.field_4236 +
                            field_6904.field_4229 +
                            (var10 + 1) *
                                (field_6904 as typeof field_6904 & { field_4209: { getWidth: () => number } }).field_4209.getWidth(),
                        field_6904.field_4237 +
                            field_6904.field_4231 +
                            (field_6904 as typeof field_6904 & { field_4209: { getHeight: () => number } }).field_4209.getHeight(),
                        field_6904.field_4240,
                        0,
                        0,
                        1,
                        1,
                        (
                            field_6904 as typeof field_6904 & {
                                field_4209:
                                    | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                                    | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                                    | null;
                            }
                        ).field_4209,
                        false
                    );
                }
                (field_6904 as typeof field_6904 & { field_4209: { method_156: () => void } }).field_4209.method_156();
            }
            if (field_6904.field_4211 !== null) {
                field_6897.field_844.method_762(
                    field_6904.field_4236 + field_6904.field_4230,
                    var9 > 0
                        ? field_6904.field_4237 -
                              ((field_6904 as typeof field_6904 & { field_4211: { getHeight: () => number } }).field_4211.getHeight() / 2 -
                                  var9 / 2)
                        : field_6904.field_4237,
                    field_6904.field_4236 +
                        field_6904.field_4230 +
                        (field_6904 as typeof field_6904 & { field_4211: { getWidth: () => number } }).field_4211.getWidth(),
                    field_6904.field_4237 +
                        field_6904.field_4231 +
                        (field_6904 as typeof field_6904 & { field_4211: { getHeight: () => number } }).field_4211.getHeight(),
                    field_6904.field_4240,
                    0,
                    0,
                    1,
                    1,
                    (
                        field_6904 as typeof field_6904 & {
                            field_4211:
                                | { method_155: () => void; getWidth: () => number; getHeight: () => number; method_156: () => void }
                                | { method_155: () => void; getHeight: () => number; getWidth: () => number; method_156: () => void }
                                | null;
                        }
                    ).field_4211,
                    false
                );
                (field_6904 as typeof field_6904 & { field_4211: { method_156: () => void } }).field_4211.method_156();
            }
            if (field_6904.field_4212 !== null) {
                let var11 = 0;
                if (field_6904.field_4208 !== null) {
                    var11 = field_6904.field_4237 - field_6904.field_4239;
                }
                (
                    FontRenderer.method_773 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3: {
                            method_763: () => { method_764: () => unknown };
                            method_765: () => unknown;
                            method_766: (arg0: number) => unknown;
                            method_767: (
                                arg0: number,
                                arg1: number
                            ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                            method_768: (arg0: number) => { left: number; top: number };
                        },
                        arg4: number,
                        arg5: number,
                        arg6: number
                    ) => void) &
                        typeof FontRenderer.method_773
                )(
                    (field_6904 as typeof field_6904 & { field_4216: string }).field_4216,
                    field_6904.field_4236 + field_6904.field_4232,
                    field_6904.field_4239 - var11,
                    (
                        field_6904 as typeof field_6904 & {
                            field_4212: {
                                method_763: () => { method_764: () => unknown };
                                method_765: () => unknown;
                                method_766: (arg0: number) => unknown;
                                method_767: (
                                    arg0: number,
                                    arg1: number
                                ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                                method_768: (arg0: number) => { left: number; top: number };
                            };
                        }
                    ).field_4212,
                    0,
                    TextAlignment.field_529,
                    ((field_6904.field_4200 as HitmarkType).method_519() << 8) | field_6904.alpha
                );
            }
        }
    }
};

// 822 obf: bootstrap.cae.g
const method_5340 = (arg0: PlayerEntity, arg1: number): boolean => {
    let var1: number;

    if (!arg0.method_1759().method_1687()) {
        return true;
    }
    const var2 = arg0.method_1759().method_1685();
    if (!var2[0]) {
        return true;
    }
    if (!method_5336(arg0)) {
        return false;
    }
    for (let var3 = 0; var3 < var2.length; var3++) {
        if (var2[var3] === undefined) {
            return true;
        }
        const var4 = (var2 as { method_474: () => unknown }[])[var3].method_474();
        const var5 = (var4 as { method_24: () => HeadbarType }).method_24();
        let var6 = -1;
        let var7 = -1;
        const selector = arg0.method_1752();
        if (selector === PlayerGroupMembershipStatus.field_1637) {
            var6 = var5.method_3789();
            var7 = var5.method_3788();
        } else if (selector === PlayerGroupMembershipStatus.field_1638) {
            var6 = var5.method_3791();
            var7 = var5.method_3790();
        } else if (selector === PlayerGroupMembershipStatus.field_1636) {
            var6 = var5.method_3787();
            var7 = var5.method_3786();
        }
        let var8: {
            // 822 obf: bootstrap._kbw
            method_155: () => void;

            // 822 obf: bootstrap._ekw
            getHeight: () => number;

            // 822 obf: bootstrap._eku
            getWidth: () => number;

            // 822 obf: bootstrap._kby
            method_156: () => void;
        } | null = null;
        let var9: {
            // 822 obf: bootstrap._kbw
            method_155: () => void;

            // 822 obf: bootstrap._ekw
            getHeight: () => number;

            // 822 obf: bootstrap._eku
            getWidth: () => number;

            // 822 obf: bootstrap._kby
            method_156: () => void;
        } | null = null;
        if (var6 !== -1) {
            var8 = (
                var5 as {
                    method_2392: (
                        arg0: {
                            // 822 obf: bootstrap._mcp
                            field_844: {
                                method_760: (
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
                                method_762: (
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
                                              method_155: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_156: () => void;
                                          }
                                        | {
                                              method_155: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_156: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        },
                        arg1: number
                    ) => {
                        // 822 obf: bootstrap._kbw
                        method_155: () => void;

                        // 822 obf: bootstrap._ekw
                        getHeight: () => number;

                        // 822 obf: bootstrap._eku
                        getWidth: () => number;

                        // 822 obf: bootstrap._kby
                        method_156: () => void;
                    } | null;
                }
            ).method_2392(field_6897, var6);
            if (var8 !== null && var8 !== undefined) {
                var8.method_155();
            }
        }
        if (var7 !== -1) {
            var9 = (
                var5 as {
                    method_2392: (
                        arg0: {
                            // 822 obf: bootstrap._mcp
                            field_844: {
                                method_760: (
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
                                method_762: (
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
                                              method_155: () => void;
                                              getWidth: () => number;
                                              getHeight: () => number;
                                              method_156: () => void;
                                          }
                                        | {
                                              method_155: () => void;
                                              getHeight: () => number;
                                              getWidth: () => number;
                                              method_156: () => void;
                                          }
                                        | null,
                                    arg10: boolean
                                ) => void;
                                method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                            };
                        },
                        arg1: number
                    ) => {
                        // 822 obf: bootstrap._kbw
                        method_155: () => void;

                        // 822 obf: bootstrap._ekw
                        getHeight: () => number;

                        // 822 obf: bootstrap._eku
                        getWidth: () => number;

                        // 822 obf: bootstrap._kby
                        method_156: () => void;
                    } | null;
                }
            ).method_2392(field_6897, var7);
            if (var9 !== null && var9 !== undefined) {
                var9.method_155();
            }
        }
        if (var8 === null || var9 === null) {
            continue;
        }
        let var10 = 255;
        let var11 = 0xffffffff;
        const var12 = arg1 - (var4 as { method_1618: () => number }).method_1618();

        const var13 = (var9.getWidth() * (var4 as { method_1620: () => number }).method_1620()) / 255;
        if ((var4 as { method_1621: () => number }).method_1621() > var12) {
            const var14 = var5.method_3785() === 0 ? 0 : Math.floor(var12 / var5.method_3785()) * var5.method_3785();
            const var15 = (var9.getWidth() * (var4 as { method_1619: () => number }).method_1619()) / 255;
            var1 = var15 + ((var13 - var15) * var14) / (var4 as { method_1621: () => number }).method_1621();
        } else {
            var1 = var13;
            const var16 = (var4 as { method_1621: () => number }).method_1621() + var5.method_1694() - var12;
            if (var5.method_3784() >= 0) {
                var10 = (var16 * 256) / (var5.method_1694() - var5.method_3784());
                if (var10 > 255) {
                    var10 = 255;
                }
                if (var10 < 0) {
                    var10 = 0;
                }
                var11 = var10 + 0xffffff00;
            }
        }
        if ((var4 as { method_1620: () => number }).method_1620() > 0 && var1 < 2) {
            var1 = 2;
        }
        const var17 = var8.getHeight();
        const var18 = field_6899.x - var8.getWidth() / 2;
        field_6899.y -= var17;
        field_6897.field_844.method_762(
            var18,
            field_6899.y,
            var18 + var8.getWidth(),
            field_6899.y + var8.getHeight(),
            var11,
            0,
            0,
            1,
            1,
            var8,
            false
        );
        var8.method_156();
        field_6897.field_844.method_762(var18, field_6899.y, var18 + var1, field_6899.y + var9.getHeight(), var11, 0, 0, 1, 1, var9, false);
        var9.method_156();
        field_6899.y -= HeadbarConstants.field_3644;
    }
    return true;
};

// 822 obf: bootstrap.cae.t
const method_5341 = (
    arg0: {
        method_1761: () => {
            method_790: () => string;
            mainDraw: (arg0: number, arg1: number, arg2: number, arg3: { method_763: () => unknown }, arg4: number) => void;
        };
        method_347: (arg0: Float32Array) => void;
        method_1665: () => number;
        method_1634: () => unknown;
    },
    arg1: number
): boolean => {
    if (!method_5336(arg0)) {
        return false;
    }
    const var1 = arg0.method_1761();
    if (field_6905 !== undefined) {
        field_6899.y -= field_6905 + 2;
    }
    if (var1 === undefined) {
        return true;
    }
    const var2 = (HardCodedSprites.field_1746.field_1749 as { field_614: number }).field_614;
    if (var2 === -1) {
        return true;
    }
    const var3 = field_6894.field_2579.method_783(var2);
    if (var3 === null) {
        return true;
    }
    field_6907.x = field_6899.x;
    field_6907.y = field_6899.y + 4;
    field_6907.width =
        (FontRenderer.method_776 as ((arg0: string, arg1: typeof var3, arg2: null) => number) & typeof FontRenderer.method_776)(
            var1.method_790(),
            var3,
            null
        ) / 2;
    (field_6907.rect as { method_3251: (arg0: { method_620: () => unknown[] }) => unknown; method_620: () => number[] } | Rect) = (
        Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
    )({
        minPoint: [
            field_6907.x - field_6907.width,
            field_6907.y -
                (var3.method_763() as ({ method_764: unknown } | { method_770: unknown }) & { method_770: () => number }).method_770()
        ],
        maxPoint: [
            field_6907.x + field_6907.width,
            field_6907.y +
                (var3.method_763() as ({ method_764: unknown } | { method_770: unknown }) & { method_764: () => number }).method_764()
        ]
    });
    let var4 = true;
    while (var4) {
        var4 = false;
        for (let var5 = 0; var5 < field_6906.length; var5++) {
            if (field_6907.rect.method_3251(field_6906[var5])) {
                field_6907.y =
                    field_6906[var5].method_620()[1] +
                    (var3.method_763() as ({ method_764: unknown } | { method_770: unknown }) & { method_770: () => number }).method_770() +
                    2;
                (field_6907.rect as
                    { method_3251: (arg0: { method_620: () => unknown[] }) => unknown; method_620: () => number[] } | Rect) = (
                    Rect as ((arg0: { minPoint: number[]; maxPoint: number[] }) => Rect) & typeof Rect
                )({
                    minPoint: [
                        field_6907.x - field_6907.width,
                        field_6907.y -
                            (
                                var3.method_763() as ({ method_764: unknown } | { method_770: unknown }) & { method_770: () => number }
                            ).method_770()
                    ],
                    maxPoint: [
                        field_6907.x + field_6907.width,
                        field_6907.y +
                            (
                                var3.method_763() as ({ method_764: unknown } | { method_770: unknown }) & { method_764: () => number }
                            ).method_764()
                    ]
                });
                if (field_6907.y > field_6902.y + field_6902.field_538) {
                    return true;
                }
                var4 = true;
            }
        }
    }
    field_6906[field_6906.length] = field_6907.rect;
    var1.mainDraw(
        field_6907.x,
        field_6907.y -
            (var3.method_763() as ({ method_764: unknown } | { method_770: unknown }) & { method_770: () => number }).method_770(),
        field_6907.width,
        var3,
        arg1
    );
    return true;
};

// 822 obf: bootstrap.cae.G
method_5332 = (arg0) => {
    field_6898 = false;
    if (!method_5336(arg0)) {
        return;
    }
    const var1 = arg0.method_3466();
    if (var1 === undefined || !var1.method_3454()) {
        return;
    }
    arg0.method_1781(field_6903);
    const var2 = field_6903.pack();
    if (field_6908[var2] === undefined) {
        field_6908[var2] = 1;
    } else {
        field_6908[var2]++;
    }
    const var3 =
        1 +
        field_6899.x +
        var1.field_3526 * Math.floor((field_6908[var2] - 1) / 4) +
        (var1.field_3527 * Math.floor((field_6908[var2] - 1) / 4) - 1);
    const var4 =
        1 + field_6899.y + var1.field_3526 * ((field_6908[var2] - 1) % 4) + (var1.field_3527 * Math.floor((field_6908[var2] - 1) % 4) - 1);
    var1.setPosition(var3, var4);
    (field_6911[field_6910++] as
        | {
              field_4198: number;
              icon: {
                  method_347: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  field_3526: number;
                  method_3455: () => { method_569: () => { method_403: unknown; method_180: unknown } } | { method_554: () => unknown };
              };
              method_1966: unknown;
          }
        | {
              icon: {
                  method_3454: () => unknown;
                  field_3526: number;
                  field_3527: number;
                  setPosition: (arg0: number, arg1: number) => void;
                  method_3456: () => unknown;
                  method_347: () => { x: number } | { y: number } | { x: unknown } | { y: unknown };
                  method_3455: () => { method_569: () => unknown } | { method_554: () => unknown };
              };
              field_4198: number;
              method_1966: unknown;
          }) = {
        icon: var1,
        field_4198: var2,
        method_1966: arg0.method_1766()
    };
    if (var1.method_3456()) {
        field_6894.field_3362.method_3701(arg0);
    }
};

// 822 obf: bootstrap.cae.k
method_5333 = (): void => {
    for (let var1 = 0; var1 < field_6910; var1++) {
        const var2 = field_6911[var1].field_4198;
        const var3 = field_6911[var1].icon;
        if (field_6908[var2] === undefined || field_6908[var2] <= 1) {
            continue;
        }
        if (!field_6911[var1].method_1966) {
            field_6897.field_844.method_1206(
                (var3.method_347() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: number }).x - 1,
                (var3.method_347() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: number }).y - 1,
                var3.field_3526 + 2,
                var3.field_3526 + 2,
                0xffff00ff,
                true
            );
        }
        const var4 = (
            var3.method_3455() as ({ method_569: () => { method_403: unknown; method_180: unknown } } | { method_554: () => unknown }) & {
                method_569: () => SpriteAtlasManager;
            }
        ).method_569();
        const var5 = (var4 as { method_403: (arg0: unknown) => unknown }).method_403(
            (
                var3.method_3455() as (
                    { method_569: () => { method_403: unknown; method_180: unknown } } | { method_554: () => unknown }
                ) & { method_554: () => unknown }
            ).method_554()
        );
        field_6897.field_844.method_760(
            (var3.method_347() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { x: unknown }).x,
            (var3.method_347() as ({ x: number } | { y: number } | { x: unknown } | { y: unknown }) & { y: unknown }).y,
            var3.field_3526,
            var3.field_3526,
            0xffffffff,
            (var5 as { field_534: unknown }).field_534,
            (var5 as { field_535: unknown }).field_535,
            (var5 as { field_536: unknown }).field_536,
            (var5 as { field_537: unknown }).field_537,
            (var4 as { method_180: () => unknown }).method_180(),
            false
        );
    }
};
