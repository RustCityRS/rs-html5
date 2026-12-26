import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_68 } from '../../../unidentified/class_68';
import type { class_14 } from '../../../unidentified/class_14';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { TextAlignment } from './TextAlignment';

// 854 obf: bootstrap.blx.q
let method_4556: (
    arg0: string,
    arg1: {
        // 854 obf: bootstrap._yu
        method_1320: () => { method_102: (arg0: number) => number; method_101: (arg0: number, arg1: number) => number };
    },
    arg2?: {
        field_1378: { method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown }; method_571: () => unknown };
        width: number;
        height: number;
    }[]
) => number;
// 854 obf: bootstrap.blx.a
let method_4557: (arg0: string) => number;
// 854 obf: bootstrap.blx.I
let method_4558: (arg0: string, arg1: number, arg2: number) => number;
// 854 obf: bootstrap.blx.c
let method_4559: (
    arg0: string,
    arg1: {
        // 854 obf: bootstrap._yu
        method_1320: () => { method_102: (arg0: number) => number; method_101: (arg0: number, arg1: number) => number };
    },
    arg2: unknown,
    arg3: { field_1378: { method_586: () => { method_564: unknown; method_558: unknown }; method_571: () => unknown }; width: number }[],
    arg4: boolean
) => string[];
// 854 obf: bootstrap.blx.v
let method_4560: (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_1378: { method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown }; method_571: () => unknown };
        width: number;
        height: number;
    }[]
) => string;
// 854 obf: bootstrap.blx.u
let field_5231: {
    // 854 obf: bootstrap._oxy
    field_1379: number;
    // 854 obf: bootstrap._oyt
    field_1380: number;
    // 854 obf: bootstrap._oyu
    field_1381: number;
    // 854 obf: bootstrap._bpt
    materialRgba: number;
    // 854 obf: bootstrap._oyw
    field_1382: number;
    // 854 obf: bootstrap._oyx
    field_1383: number;
    // 854 obf: bootstrap._oyz
    field_1384: number;
};
// 854 obf: bootstrap.blx.D
let method_4561: (arg0: number, arg1: number) => void;
// 854 obf: bootstrap.blx.C
let method_4562: (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3: {
        // 854 obf: bootstrap._yu
        method_1320: () =>
            | { method_98: () => number; method_101: (arg0: number, arg1: number) => number; method_102: (arg0: number) => number }
            | { method_99: () => number };

        // 854 obf: bootstrap._iwj
        method_1321: () => unknown;

        // 854 obf: bootstrap._iwi
        method_1322: (arg0: number) => unknown;

        // 854 obf: bootstrap._iwk
        method_1323: (arg0: number, arg1: number) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };

        // 854 obf: bootstrap._iwm
        method_1324: (arg0: number) => { left: number; top: number };
    },
    arg4?: {
        field_1378: { method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown }; method_571: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?: {
        // 854 obf: bootstrap.x
        x: number[];
        // 854 obf: bootstrap.y
        y: number[];
    }
) => void;

// 854 obf: bootstrap.blx.x
let field_5232: {
    // 854 obf: bootstrap._lvk
    method_1248: (
        arg0: number,
        arg1: number,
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

    // 854 obf: bootstrap._lvo
    method_1251: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;

    // 854 obf: bootstrap._lvp
    method_1253: (
        arg0: number,
        arg1: number,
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
};
// 854 obf: bootstrap.blx.z
const field_5233 = '<'.charCodeAt(0);
// 854 obf: bootstrap.blx.y
const field_5234 = '>'.charCodeAt(0);
// 854 obf: bootstrap.blx.b
const field_5235 = ' '.charCodeAt(0);
// 854 obf: bootstrap.blx.k
const field_5236 = '\xA0'.charCodeAt(0);
// 854 obf: bootstrap.blx.n
const field_5237 = '­'.charCodeAt(0);
// 854 obf: bootstrap.blx.j
const field_5238 = '×'.charCodeAt(0);
// 854 obf: bootstrap.blx.G
const field_5239 = '€'.charCodeAt(0);
// 854 obf: bootstrap.blx.s
const field_5240 = '©'.charCodeAt(0);
// 854 obf: bootstrap.blx.E
const field_5241 = '®'.charCodeAt(0);
// 854 obf: bootstrap.blx.e
const field_5242 = '-'.charCodeAt(0);

// 854 obf: bootstrap.blx.q
method_4556 = (
    arg0: string,
    arg1,
    arg2?: {
        field_1378: { method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown }; method_571: () => unknown };
        width: number;
        height: number;
    }[]
): number => {
    const var1 = arg1.method_1320();
    let var2 = -1;
    let var3 = -1;
    let var4 = 0;
    const var5 = arg0.length;
    for (let var6 = 0; var6 < var5; var6++) {
        let var7 = CP1252.method_136(arg0.charCodeAt(var6));
        if (var7 === field_5233) {
            var2 = var6;
            continue;
        }
        if (var7 === field_5234 && var2 != -1) {
            const var8 = arg0.substring(var2 + 1, var6);
            var2 = -1;
            var7 = method_4557(var8);
            if (var7 !== -1) {
            } else if (var8.substring(0, 4) === 'img=' && arg2 !== undefined && arg2 !== null) {
                const var9 = var8.substring(4);
                if (+var9 > arg2.length) {
                    continue;
                }
                const var10 = (arg2 as typeof arg2 & Record<string, unknown>)[var9];
                if (var10 === undefined || (var10 as typeof var10 & { field_1378: unknown }).field_1378 === undefined || (var10 as typeof var10 & { field_1378: unknown }).field_1378 === null) {
                    continue;
                }
                var4 += (var10 as typeof var10 & { width: number }).width;
                var3 = -1;
                continue;
            } else {
                continue;
            }
        }
        if (var2 == -1) {
            var4 += var1.method_102(var7);
            var4 += var1.method_101(var7, var3);
            var3 = var7;
        }
    }
    return var4;
};

// 854 obf: bootstrap.blx.a
method_4557 = (arg0: string): number => {
    let var1 = -1;
    if (arg0 === 'lt') {
        var1 = field_5233;
    } else if (arg0 === 'gt') {
        var1 = field_5234;
    } else if (arg0 === 'nbsp') {
        var1 = field_5236;
    } else if (arg0 === 'shy') {
        var1 = field_5237;
    } else if (arg0 === 'times') {
        var1 = field_5238;
    } else if (arg0 === 'euro') {
        var1 = field_5239;
    } else if (arg0 === 'copy') {
        var1 = field_5240;
    } else if (arg0 === 'reg') {
        var1 = field_5241;
    }

    return var1;
};

// 854 obf: bootstrap.blx.I
method_4558 = (arg0: string, arg1: number, arg2: number) => {
    let var1 = 0;
    let var2 = false;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        const var4 = arg0.charCodeAt(var3);
        if (var4 === field_5233) {
            var2 = true;
        } else if (var4 === field_5234) {
            var2 = false;
        } else if (!var2 && var4 === field_5235) {
            var1++;
        }
    }
    if (var1 > 0) {
        return (arg2 - arg1) / var1;
    } else {
        return 0;
    }
};

// 854 obf: bootstrap.blx.c
method_4559 = (
    arg0: string,
    arg1,
    arg2: unknown,
    arg3: { field_1378: { method_586: () => { method_564: unknown; method_558: unknown }; method_571: () => unknown }; width: number }[],
    arg4: boolean
) => {
    let var1: number;

    const var2 = arg1.method_1320();
    let var3 = 0;
    let var4 = 0;
    let var5 = -1;
    let var6 = 0;
    let var7 = 0;
    let var8 = -1;
    let var9 = -1;
    let var10 = 0;
    const var11 = new Array<string>(0);
    for (let var12 = 0; var12 < arg0.length; var12++) {
        let var13 = CP1252.method_136(arg0.charCodeAt(var12));
        let var14 = 0;

        if (var13 === field_5233) {
            var8 = var12;
            continue;
        }
        if (var8 !== -1) {
            if (var13 !== field_5234) {
                continue;
            }
            var1 = var8;
            const var15 = arg0.substring(var8 + 1, var12);
            var8 = -1;
            if (var15 === 'br') {
                var11[var10] = arg0.substring(var4, var12 + 1);
                var10++;
                var4 = var12 + 1;
                var3 = 0;
                var5 = -1;
                var9 = -1;
                continue;
            } else if (var15 === 'lt') {
                var14 += var2.method_102(field_5233);
                var14 += var2.method_101(field_5233, var9);
                var9 = field_5233;
            } else if (var15 === 'gt') {
                var14 += var2.method_102(field_5234);
                var14 += var2.method_101(field_5234, var9);
                var9 = field_5234;
            } else if (var15 === 'nbsp') {
                var14 += var2.method_102(field_5236);
                var14 += var2.method_101(field_5236, var9);
                var9 = field_5236;
            } else if (var15 === 'shy') {
                var14 += var2.method_102(field_5237);
                var14 += var2.method_101(field_5237, var9);
                var9 = field_5237;
            } else if (var15 === 'times') {
                var14 += var2.method_102(field_5238);
                var14 += var2.method_101(field_5238, var9);
                var9 = field_5238;
            } else if (var15 === 'euro') {
                var14 += var2.method_102(field_5239);
                var14 += var2.method_101(field_5239, var9);
                var9 = field_5239;
            } else if (var15 === 'copy') {
                var14 += var2.method_102(field_5240);
                var14 += var2.method_101(field_5240, var9);
                var9 = field_5240;
            } else if (var15 === 'reg') {
                var14 += var2.method_102(field_5241);
                var14 += var2.method_101(field_5241, var9);
                var9 = field_5241;
            } else if (var15.substring(0, var15.length) === 'img=' && arg3 !== undefined && arg3 !== null) {
                const var16 = var15.substring(4);
                if (+var16 > arg3.length) {
                    continue;
                }
                const var17 = (arg3 as typeof arg3 & Record<string, unknown>)[var16];
                if (var17 === undefined || (var17 as typeof var17 & { field_1378: unknown }).field_1378 === undefined || (var17 as typeof var17 & { field_1378: unknown }).field_1378 === null) {
                    continue;
                }
                var14 += (var17 as typeof var17 & { width: number }).width;
                var9 = -1;
            }

            var13 = -1;
        } else {
            var1 = var12;
            var14 += var2.method_102(var13);
            var14 += var2.method_101(var13, var9);
            var9 = var13;
        }
        if (var14 > 0) {
            var3 += var14;
            if (arg2 !== undefined) {
                if (var13 === field_5235) {
                    var5 = var12;
                    var6 = var3;
                    if (arg4) {
                        var7 = 1;
                    } else {
                        var7 = 0;
                    }
                }
                if (var3 > (arg2 as number)) {
                    if (var5 >= 0) {
                        var11[var10] = arg0.substring(var4, var5 + 1 - var7);
                        var10++;
                        var4 = var5 + 1;
                        var5 = -1;
                        var3 -= var6;
                        var9 = -1;
                    } else {
                        var11[var10] = arg0.substring(var4, var1);
                        var10++;
                        var4 = var1;
                        var5 = -1;
                        var3 = var14;
                        var9 = -1;
                    }
                }
                if (var13 === field_5242) {
                    var5 = var12;
                    var6 = var3;
                    var7 = 0;
                }
            }
        }
    }
    if (arg0.length > var4) {
        var11[var10] = arg0.substring(var4, arg0.length);
        var10++;
    }
    return var11;
};

// 854 obf: bootstrap.blx.v
method_4560 = (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_1378: { method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown }; method_571: () => unknown };
        width: number;
        height: number;
    }[]
): string => arg0;
// 854 obf: bootstrap.blx.u
field_5231 = {} as {
    // 854 obf: bootstrap._oxy
    field_1379: number;
    // 854 obf: bootstrap._oyt
    field_1380: number;
    // 854 obf: bootstrap._oyu
    field_1381: number;
    // 854 obf: bootstrap._bpt
    materialRgba: number;
    // 854 obf: bootstrap._oyw
    field_1382: number;
    // 854 obf: bootstrap._oyx
    field_1383: number;
    // 854 obf: bootstrap._oyz
    field_1384: number;
};

// 854 obf: bootstrap.blx.D
method_4561 = (arg0: number, arg1: number): void => {
    field_5231.field_1380 = -1;
    field_5231.field_1381 = -1;
    field_5231.materialRgba = field_5231.field_1382 = arg0;
    field_5231.field_1379 = 0;
    if (arg1 === -1) {
        arg1 = 0;
    }
    field_5231.field_1383 = field_5231.field_1384 = arg1;
};

// 854 obf: bootstrap.blx.g
const method_4568 = (arg0: string): void => {
    try {
        if (arg0.indexOf('col=') === 0) {
            field_5231.materialRgba = (field_5231.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === '/col') {
            field_5231.materialRgba = (field_5231.materialRgba & 255) | (field_5231.field_1382 & 0xffffff00);
        } else if (arg0.indexOf('argb=') === 0) {
            const var1 = parseInt(arg0.substr(5), 16);
            field_5231.materialRgba = ((var1 & 0xffffff) << 8) | ((var1 & 0xff000000) >> 24);
        } else if (arg0 === '/argb') {
            field_5231.materialRgba = field_5231.field_1382;
        } else if (arg0.indexOf('str=') === 0) {
            field_5231.field_1380 = (field_5231.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === 'str') {
            field_5231.field_1380 = (field_5231.materialRgba & 255) | 0x80000000;
        } else if (arg0 === '/str') {
            field_5231.field_1380 = -1;
        } else if (arg0.indexOf('u=') === 0) {
            field_5231.field_1381 = (field_5231.materialRgba & 255) | ((parseInt(arg0.substr(2), 16) & 0xffffff) << 8);
        } else if (arg0 === 'u') {
            field_5231.field_1381 = field_5231.materialRgba & 255;
        } else if (arg0 === '/u') {
            field_5231.field_1381 = -1;
        }

        if (arg0.toLowerCase() === 'shad=-1') {
            field_5231.field_1383 = 0;
        } else if (arg0.indexOf('shad=') === 0) {
            field_5231.field_1383 = (field_5231.materialRgba & 255) | ((parseInt(arg0.substr(5), 16) & 0xffffff) << 8);
        } else if (arg0 === 'shad') {
            field_5231.field_1383 = field_5231.materialRgba & 255;
        } else if (arg0 === '/shad') {
            field_5231.field_1383 = field_5231.field_1384;
        }

        if (arg0 === 'br') {
            method_4561(field_5231.field_1382, field_5231.field_1384);
        }
    } catch ($ex) {}
};

// 854 obf: bootstrap.blx.C
method_4562 = (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3,
    arg4?: {
        field_1378: { method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown }; method_571: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?
): void => {
    const var1 = arg3.method_1320();
    arg2 -= (var1 as typeof var1 & { method_98: () => number }).method_98();
    const var2 = arg3.method_1321();
    let var3 = arg3.method_1322(field_5231.materialRgba);
    let var4: unknown;
    if (field_5231.field_1383 !== undefined) {
        var4 = arg3.method_1322(field_5231.field_1383);
    }
    let var5 = -1;
    let var6 = -1;
    if (arg5 !== undefined) {
        if (arg5.x === undefined || arg5.y === undefined) {
            arg5 = undefined;
        } else if (arg5.x.length < arg0.length) {
            arg5 = undefined;
        } else if (arg5.y.length < arg0.length) {
            arg5 = undefined;
        }
    }
    for (let var7 = 0; var7 < arg0.length; var7++) {
        let var8 = CP1252.method_136(arg0.charCodeAt(var7));
        let var9 = arg1;
        let var10 = arg2;
        if (var8 === field_5233) {
            var5 = var7;
            continue;
        }
        if (var8 === field_5234 && var5 != -1) {
            const var11 = arg0.substring(var5 + 1, var7);
            var5 = -1;
            var8 = method_4557(var11);
            if (var8 !== -1) {
            } else if (var11.substring(0, 4) === 'img=' && arg4 !== null && arg4 !== undefined) {
                const var12 = var11.substring(4);
                if (+var12 > arg4.length) {
                    continue;
                }
                const var13 = (arg4 as typeof arg4 & Record<string, unknown>)[var12];
                if (var13 === undefined || (var13 as typeof var13 & { field_1378: unknown }).field_1378 === undefined || (var13 as typeof var13 & { field_1378: unknown }).field_1378 === null) {
                    continue;
                }
                if (arg5 !== undefined) {
                    var9 += arg5.x[var7];
                    var10 += arg5.y[var7];
                }
                const var14 = (var13 as typeof var13 & { field_1378: { method_586: () => SpriteAtlasManager } }).field_1378.method_586();
                const var15 = (var14 as { method_564: (arg0: unknown) => unknown }).method_564(
                    (var13 as typeof var13 & { field_1378: { method_571: () => unknown } }).field_1378.method_571()
                );
                field_5232.method_1248(
                    var9,
                    var10 +
                        (
                            arg3.method_1320() as (
                                | {
                                      method_98: () => number;
                                      method_101: (arg0: number, arg1: number) => number;
                                      method_102: (arg0: number) => number;
                                  }
                                | { method_99: () => number }
                            ) & { method_99: () => number }
                        ).method_99() -
                        (var13 as typeof var13 & { height: number }).height,
                    (var13 as typeof var13 & { width: number }).width,
                    (var13 as typeof var13 & { height: number }).height,
                    0xffffffff,
                    (var15 as { field_570: unknown }).field_570,
                    (var15 as { field_571: unknown }).field_571,
                    (var15 as { field_572: unknown }).field_572,
                    (var15 as { field_573: unknown }).field_573,
                    var14.method_558(),
                    false
                );
                arg1 += (var13 as typeof var13 & { width: number }).width;
                continue;
            } else {
                method_4568(var11);
                var3 = arg3.method_1322(field_5231.materialRgba);
                if (field_5231.field_1383 !== undefined) {
                    var4 = arg3.method_1322(field_5231.field_1383);
                }
                continue;
            }
        }
        if (var5 === -1) {
            const var16 = (var1 as typeof var1 & { method_101: (arg0: number, arg1: number) => number }).method_101(var8, var6);
            arg1 += var16;
            var9 += var16;
            if (arg5 !== undefined) {
                var9 += arg5.x[var7];
                var10 += arg5.y[var7];
            }
            if (var8 !== field_5235) {
                if (field_5231.field_1383 !== undefined) {
                    (
                        method_4569 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3_2: number,
                            arg4: typeof arg3,
                            arg5: typeof var4
                        ) => void) &
                            typeof method_4569
                    )(var8, var9 + 1, var10 + 1, field_5231.field_1383, arg3, var4);
                }
                (
                    method_4569 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3_2: number,
                        arg4: typeof arg3,
                        arg5: typeof var3
                    ) => void) &
                        typeof method_4569
                )(var8, var9, var10, field_5231.materialRgba, arg3, var3);
            } else if (field_5231.field_1379 > 0) {
                arg1 += field_5231.field_1379;
            }

            const var17 = (var1 as typeof var1 & { method_102: (arg0: number) => number }).method_102(var8);
            if (field_5231.field_1380 !== -1) {
                field_5232.method_1251(
                    var9,
                    var10 + Math.floor((var1 as typeof var1 & { method_98: () => number }).method_98() * 0.6),
                    var17,
                    1,
                    field_5231.field_1380,
                    (field_5231.field_1380 & 255) !== 255
                );
            }
            if (field_5231.field_1381 !== -1) {
                field_5232.method_1251(
                    var9,
                    var10 + (var1 as typeof var1 & { method_98: () => number }).method_98() + 1,
                    var17,
                    1,
                    field_5231.field_1381,
                    (field_5231.field_1381 & 255) !== 255
                );
            }
            arg1 += var17;
            var6 = var8;
        }
    }
};

// 854 obf: bootstrap.blx.F
const method_4569 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: {
        method_1323: (arg0: number, arg1: number) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
        method_1324: (arg0: number) => { left: number; top: number };
        method_1321: () => number;
    },
    arg5: unknown
): void => {
    const var1 = arg4.method_1323(arg3, arg0);
    const var2 = arg4.method_1324(arg0);
    const var3 = arg4.method_1321();
    field_5232.method_1253(
        arg1 + var2.left,
        arg2 + var2.top,
        arg1 + var2.left + var3,
        arg2 + var2.top + var3,
        arg3,
        var1.field_570,
        var1.field_571,
        var1.field_572,
        var1.field_573,
        arg5,
        false
    );
};

// 854 obf: bootstrap.blx.B
// 854 obf: bootstrap.blx
export class FontRenderer {
    private constructor() {}

    // 854 obf: bootstrap.blx._bg
    static method_1(arg0: class_68): void {
        field_5232 = arg0;
    }

    // 854 obf: bootstrap.blx._oya
    static method_1325(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 854 obf: bootstrap._yu
            method_1320: () => { method_99: () => number };

            // 854 obf: bootstrap._iwj
            method_1321: () => unknown;

            // 854 obf: bootstrap._iwi
            method_1322: (arg0: number) => unknown;

            // 854 obf: bootstrap._iwk
            method_1323: (arg0: number, arg1: number) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };

            // 854 obf: bootstrap._iwm
            method_1324: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7?: number,
        arg8?: {
            field_1378: {
                method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown };
                method_571: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4561(arg6, arg7!);
        arg2 += arg3.method_1320().method_99();
        if (arg5 === TextAlignment.field_1370) {
            method_4562(arg0, arg1, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_1371) {
            const var1 = (method_4556 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4556)(
                arg0,
                arg3,
                arg8
            );
            method_4562(arg0, arg1 - Math.floor(var1 / 2), arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_1372) {
            const var2 = (method_4556 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4556)(
                arg0,
                arg3,
                arg8
            );
            method_4562(arg0, arg1 - var2, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_1373) {
            const var3 = (method_4556 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4556)(
                arg0,
                arg3,
                arg8
            );
            field_5231.field_1379 = method_4558(arg0, var3, arg4);
            method_4562(arg0, arg1, arg2, arg3, arg8, undefined);
        } else {
            throw new Error('1675 ' + arg5);
        }
    }

    // 854 obf: bootstrap.blx._oye
    static method_1326(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 854 obf: bootstrap._yu
            method_1320: () => class_14;

            // 854 obf: bootstrap._iwj
            method_1321: () => unknown;

            // 854 obf: bootstrap._iwi
            method_1322: (arg0: number) => unknown;

            // 854 obf: bootstrap._iwk
            method_1323: (arg0: number, arg1: number) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };

            // 854 obf: bootstrap._iwm
            method_1324: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: number,
        arg9: number,
        arg10: number,
        arg11: number,
        arg12: {
            field_1378: {
                method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown };
                method_571: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg13?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4561(arg10, arg11);
        const var1 = arg3.method_1320();
        if (arg8 === 0) {
            arg8 = var1.method_98();
        }
        let var2: number | undefined;
        if (arg5 < var1.method_99() + var1.method_100() + arg8 && arg5 < arg8 + arg8) {
            var2 = undefined;
        } else {
            var2 = arg4;
        }
        let var3 = (
            method_4559 as ((arg0: string, arg1: typeof arg3, arg2: typeof var2, arg3_2: typeof arg12, arg4: boolean) => string[]) &
                typeof method_4559
        )(arg0, arg3, var2, arg12, true);
        if (arg9 === undefined) {
            arg9 = Math.floor(arg5 / arg8);
            if (arg9 <= 0) {
                arg9 = 1;
            }
        }
        if (arg9 > 0 && var3.length > arg9) {
            var3 = var3.slice(0, arg9);
            var3[var3.length - 1] = method_4560(var3[var3.length - 1], arg4, arg12);
        }
        let var4 = 0;
        if (arg7 === TextAlignment.field_1373 && var3.length === 1) {
            arg7 = TextAlignment.field_1371;
        }
        if (arg7 === TextAlignment.field_1370) {
            var4 = arg2 + var1.method_99();
        } else if (arg7 === TextAlignment.field_1371) {
            var4 = arg2 + var1.method_99() + Math.floor((arg5 - var1.method_99() - var1.method_100() - (var3.length - 1) * arg8) / 2);
        } else if (arg7 === TextAlignment.field_1372) {
            var4 = arg2 + arg5 - var1.method_100() - (var3.length - 1) * arg8;
        } else if (arg7 === TextAlignment.field_1373) {
            let var5 = Math.floor((arg5 - var1.method_99() - var1.method_100() - (var3.length - 1) * arg8) / (var3.length + 1));
            if (var5 < 0) {
                var5 = 0;
            }
            var4 = arg2 + var1.method_99() + var5;
            arg8 += var5;
        }

        for (let var6 = 0; var6 < var3.length; var6++) {
            if (arg6 === TextAlignment.field_1370) {
                method_4562(var3[var6], arg1, var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_1371) {
                const var7 = (method_4556 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4556)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_4562(var3[var6], arg1 + Math.floor((arg4 - var7) / 2), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_1372) {
                const var8 = (method_4556 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4556)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_4562(var3[var6], arg1 + (arg4 - var8), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_1373) {
                if (var6 === var3.length - 1) {
                    field_5231.field_1379 = 0;
                    method_4562(var3[var6], arg1, var4, arg3, arg12, undefined);
                } else {
                    const var9 = (method_4556 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4556)(
                        var3[var6],
                        arg3,
                        arg12
                    );
                    field_5231.field_1379 = method_4558(var3[var6], var9, arg4);
                    method_4562(var3[var6], arg1, var4, arg3, arg12, undefined);
                }
            } else {
                throw new Error('1676 ');
            }

            var4 += arg8;
        }
    }

    // 854 obf: bootstrap.blx._oyg
    static method_1327(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 854 obf: bootstrap._yu
            method_1320: () => unknown;

            // 854 obf: bootstrap._iwj
            method_1321: () => unknown;

            // 854 obf: bootstrap._iwi
            method_1322: (arg0: number) => unknown;

            // 854 obf: bootstrap._iwk
            method_1323: (arg0: number, arg1: number) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };

            // 854 obf: bootstrap._iwm
            method_1324: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            field_1378: {
                method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown };
                method_571: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9: unknown,
        arg10: {
            // 854 obf: bootstrap.x
            x: number[];
            // 854 obf: bootstrap.y
            y: number[];
        }
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4561(arg6, arg7);
        if (arg5 === TextAlignment.field_1370) {
            method_4562(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 854 obf: bootstrap._yu
                    method_1320: () =>
                        | {
                              method_98: () => number;
                              method_101: (arg0: number, arg1: number) => number;
                              method_102: (arg0: number) => number;
                          }
                        | { method_99: () => number };

                    // 854 obf: bootstrap._iwj
                    method_1321: () => unknown;

                    // 854 obf: bootstrap._iwi
                    method_1322: (arg0: number) => unknown;

                    // 854 obf: bootstrap._iwk
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };

                    // 854 obf: bootstrap._iwm
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_1371) {
            const var1: unknown = arg3.method_1320();
            const var2 = (method_4556 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4556)(
                arg0,
                arg3,
                arg8
            );
            method_4562(
                arg0,
                arg1 - Math.floor(var2 / 2),
                arg2,
                arg3 as {
                    // 854 obf: bootstrap._yu
                    method_1320: () =>
                        | {
                              method_98: () => number;
                              method_101: (arg0: number, arg1: number) => number;
                              method_102: (arg0: number) => number;
                          }
                        | { method_99: () => number };

                    // 854 obf: bootstrap._iwj
                    method_1321: () => unknown;

                    // 854 obf: bootstrap._iwi
                    method_1322: (arg0: number) => unknown;

                    // 854 obf: bootstrap._iwk
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };

                    // 854 obf: bootstrap._iwm
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_1372) {
            const var3: unknown = arg3.method_1320();
            const var4 = (method_4556 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4556)(
                arg0,
                arg3,
                arg8
            );
            method_4562(
                arg0,
                arg1 - var4,
                arg2,
                arg3 as {
                    // 854 obf: bootstrap._yu
                    method_1320: () =>
                        | {
                              method_98: () => number;
                              method_101: (arg0: number, arg1: number) => number;
                              method_102: (arg0: number) => number;
                          }
                        | { method_99: () => number };

                    // 854 obf: bootstrap._iwj
                    method_1321: () => unknown;

                    // 854 obf: bootstrap._iwi
                    method_1322: (arg0: number) => unknown;

                    // 854 obf: bootstrap._iwk
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };

                    // 854 obf: bootstrap._iwm
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_1373) {
            const var5: unknown = arg3.method_1320();
            const var6 = (method_4556 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4556)(
                arg0,
                arg3,
                arg8
            );
            field_5231.field_1379 = method_4558(arg0, var6, arg4);
            method_4562(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 854 obf: bootstrap._yu
                    method_1320: () =>
                        | {
                              method_98: () => number;
                              method_101: (arg0: number, arg1: number) => number;
                              method_102: (arg0: number) => number;
                          }
                        | { method_99: () => number };

                    // 854 obf: bootstrap._iwj
                    method_1321: () => unknown;

                    // 854 obf: bootstrap._iwi
                    method_1322: (arg0: number) => unknown;

                    // 854 obf: bootstrap._iwk
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };

                    // 854 obf: bootstrap._iwm
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else {
            throw new Error('1677 ' + arg5);
        }
    }

    // 854 obf: bootstrap.blx._oyi
    static readonly method_1328: (
        arg0: string,
        arg1: {
            // 854 obf: bootstrap._yu
            method_1320: () => { method_102: (arg0: number) => number; method_101: (arg0: number, arg1: number) => number };
        },
        arg2?: {
            field_1378: {
                method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown };
                method_571: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ) => number = method_4556;

    // 854 obf: bootstrap.blx._oyj
    // 854 obf: bootstrap.blx.o
    static method_1329(
        arg0: string,
        arg1: number,
        arg2: {
            // 854 obf: bootstrap._yu
            method_1320: () => { method_102: (arg0: number) => number; method_101: (arg0: number, arg1: number) => number };
        },
        arg3: { field_1378: { method_586: () => { method_564: unknown; method_558: unknown }; method_571: () => unknown }; width: number }[]
    ): number {
        return method_4559(arg0, arg2, arg1, arg3, true).length;
    }

    // 854 obf: bootstrap.blx._oyl
    // 854 obf: bootstrap.blx.m
    static method_1330(
        arg0: string,
        arg1: number,
        arg2: {
            // 854 obf: bootstrap._yu
            method_1320: () => { method_102: (arg0: number) => number; method_101: (arg0: number, arg1: number) => number };
        },
        arg3: {
            field_1378: { method_586: () => { method_564: unknown; method_558: unknown }; method_571: () => unknown };
            width: number;
        }[],
        arg4: number
    ): string | undefined {
        const var1 = method_4559(arg0, arg2, arg1, arg3, true);
        if (arg4 >= 0 && arg4 < var1.length) {
            return var1[arg4];
        }
        return undefined;
    }

    // 854 obf: bootstrap.blx._oyn
    // 854 obf: bootstrap.blx.i
    static method_1331(
        arg0: string,
        arg1: number | undefined,
        arg2: number,
        arg3: {
            // 854 obf: bootstrap._yu
            method_1320: () => class_14;
        },
        arg4: { field_1378: { method_586: () => { method_564: unknown; method_558: unknown }; method_571: () => unknown }; width: number }[]
    ): number {
        const var1 = arg3.method_1320();
        if (arg2 === 0) {
            arg2 = var1.method_98();
        }
        const var2 = (
            method_4559 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg4, arg4_2: boolean) => string[]) &
                typeof method_4559
        )(arg0, arg3, arg1, arg4, true).length;
        const var3 = (var2 - 1) * arg2;
        return var1.method_99() + var3 + var1.method_100();
    }

    // 854 obf: bootstrap.blx._oyp
    // 854 obf: bootstrap.blx.h
    static method_1332(
        arg0: string,
        arg1: number | undefined,
        arg2: {
            // 854 obf: bootstrap._yu
            method_1320: () => { method_102: (arg0: number) => number; method_101: (arg0: number, arg1: number) => number };
        },
        arg3: {
            field_1378: {
                method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown };
                method_571: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = method_4559(arg0, arg2, arg1, arg3, true);
        let var2 = 0;
        for (let var3 = 0; var3 < var1.length; var3++) {
            const var4 = method_4556(var1[var3], arg2, arg3);
            if (var4 > var2) {
                var2 = var4;
            }
        }
        return var2;
    }

    // 854 obf: bootstrap.blx._oyr
    // 854 obf: bootstrap.blx.d
    static method_1333(arg0: string): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charCodeAt(var2);
            if (var3 === field_5233) {
                var1 += '<lt>';
            } else if (var3 === field_5234) {
                var1 += '<gt>';
            } else {
                var1 += arg0.charAt(var2);
            }
        }
        return var1;
    }

    // 854 obf: bootstrap.blx._ozb
    // 854 obf: bootstrap.blx.J
    static method_1334(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 854 obf: bootstrap._yu
            method_1320: () => class_14;
        },
        arg4: number,
        arg5: {
            field_1378: {
                method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown };
                method_571: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number[] | undefined {
        const var1 = arg3.method_1320();
        if (arg4 <= 0) {
            return [0, var1.method_99() + arg2];
        }
        if (arg4 > arg0.length) {
            arg4 = arg0.length;
        }
        if (arg2 === 0) {
            arg2 = var1.method_98();
        }
        const var2 = (
            method_4559 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg5, arg4: boolean) => string[]) &
                typeof method_4559
        )(arg0, arg3, arg1, arg5, false);
        const var3 = var2.length;
        let var4 = 0;
        let var5 = 0;
        while (var5 < var3) {
            const var6 = var2[var5].length;
            if (var6 + var4 > arg4 || (var5 === var3 - 1 && arg4 === arg0.length)) {
                let var7 = arg0.substring(var4, arg4);
                if ((var7 as string & { method_18(value: string): boolean }).method_18('<br>')) {
                    var7 = '';
                    var4 += var6;
                    var5++;
                }
                const var8 = (method_4556 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg5) => number) & typeof method_4556)(
                    var7,
                    arg3,
                    arg5
                );
                const var9 = var1.method_99() + var5 * arg2;
                return [var8, var9];
            }
            var4 += var6;
            var5++;
        }
    }

    // 854 obf: bootstrap.blx._ozc
    // 854 obf: bootstrap.blx.H
    static method_1335(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 854 obf: bootstrap._yu
            method_1320: () => { method_98: () => number };
        },
        arg4: number,
        arg5: number,
        arg6: {
            field_1378: {
                method_586: () => { method_564: (arg0: unknown) => unknown; method_558: () => unknown };
                method_571: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = arg3.method_1320();
        if (arg2 === 0) {
            arg2 = var1.method_98();
        }
        const var2 = (
            method_4559 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg6, arg4: boolean) => string[]) &
                typeof method_4559
        )(arg0, arg3, arg1, arg6, false);
        const var3 = var2.length;
        if (var3 === 0) {
            return 0;
        }
        if (arg5 < 0) {
            arg5 = 0;
        }
        arg5 = Math.round(arg5 / arg2);
        if (arg5 >= var3) {
            arg5 = var3 - 1;
        }
        const var4 = var2[arg5];
        let var5 = 0;
        let var6 = 0;
        let var7 = 0;
        while (var7 < arg4 && var5 < var4.length) {
            var6 = var7;
            var7 = (method_4556 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg6) => number) & typeof method_4556)(
                var4.substring(0, ++var5),
                arg3,
                arg6
            );
        }
        if (var5 == var4.length && (var4 as string & { method_18(value: string): boolean }).method_18('<br>')) {
            var5 -= 4;
        }
        if (arg4 - var6 < var7 - arg4) {
            var5--;
        }
        for (let var8 = 0; var8 < arg5; var8++) {
            var5 += var2[var8].length;
        }
        return var5;
    }
}
