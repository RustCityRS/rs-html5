import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { GUIBase } from '../gui/GUIBase';
import type { FontMetrics } from './FontMetrics';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { TextAlignment } from './TextAlignment';

// 858 obf: bootstrap.oj.s
let method_3215: (
    arg0: string,
    arg1: {
        // 858 obf: bootstrap._yo
        method_883: () => { method_891: (arg0: number) => number; method_892: (arg0: number, arg1: number) => number };
    },
    arg2?: {
        field_923: { method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown }; method_394: () => unknown };
        width: number;
        height: number;
    }[]
) => number;
// 858 obf: bootstrap.oj.b
let method_3216: (arg0: string) => number;
// 858 obf: bootstrap.oj.J
let method_3217: (arg0: string, arg1: number, arg2: number) => number;
// 858 obf: bootstrap.oj.e
let method_3218: (
    arg0: string,
    arg1: {
        // 858 obf: bootstrap._yo
        method_883: () => { method_891: (arg0: number) => number; method_892: (arg0: number, arg1: number) => number };
    },
    arg2: unknown,
    arg3: { field_923: { method_409: () => { method_321: unknown; method_315: unknown }; method_394: () => unknown }; width: number }[],
    arg4: boolean
) => string[];
// 858 obf: bootstrap.oj.y
let method_3219: (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_923: { method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown }; method_394: () => unknown };
        width: number;
        height: number;
    }[]
) => string;
// 858 obf: bootstrap.oj.x
let field_3211: {
    // 858 obf: bootstrap._oyb
    field_924: number;
    // 858 obf: bootstrap._oyr
    field_925: number;
    // 858 obf: bootstrap._oyt
    field_926: number;
    // 858 obf: bootstrap._bqf
    materialRgba: number;
    // 858 obf: bootstrap._oyv
    field_927: number;
    // 858 obf: bootstrap._oyw
    field_928: number;
    // 858 obf: bootstrap._oyy
    field_929: number;
};
// 858 obf: bootstrap.oj.F
let method_3220: (arg0: number, arg1: number) => void;
// 858 obf: bootstrap.oj.E
let method_3221: (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3: {
        // 858 obf: bootstrap._yo
        method_883: () =>
            | { method_889: () => number; method_892: (arg0: number, arg1: number) => number; method_891: (arg0: number) => number }
            | { method_884: () => number };

        // 858 obf: bootstrap._iwh
        method_885: () => unknown;

        // 858 obf: bootstrap._iwf
        method_886: (arg0: number) => unknown;

        // 858 obf: bootstrap._iwj
        method_887: (arg0: number, arg1: number) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };

        // 858 obf: bootstrap._iwl
        method_888: (arg0: number) => { left: number; top: number };
    },
    arg4?: {
        field_923: { method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown }; method_394: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?: {
        // 858 obf: bootstrap.x
        x: number[];
        // 858 obf: bootstrap.y
        y: number[];
    }
) => void;

// 858 obf: bootstrap.oj.C
let field_3212: {
    // 858 obf: bootstrap._luw
    method_880: (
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

    // 858 obf: bootstrap._luz
    method_881: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;

    // 858 obf: bootstrap._lvb
    method_882: (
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
// 858 obf: bootstrap.oj.B
const field_3213 = '<'.charCodeAt(0);
// 858 obf: bootstrap.oj.A
const field_3214 = '>'.charCodeAt(0);
// 858 obf: bootstrap.oj.c
const field_3215 = ' '.charCodeAt(0);
// 858 obf: bootstrap.oj.n
const field_3216 = '\xA0'.charCodeAt(0);
// 858 obf: bootstrap.oj.q
const field_3217 = '­'.charCodeAt(0);
// 858 obf: bootstrap.oj.m
const field_3218 = '×'.charCodeAt(0);
// 858 obf: bootstrap.oj.I
const field_3219 = '€'.charCodeAt(0);
// 858 obf: bootstrap.oj.v
const field_3220 = '©'.charCodeAt(0);
// 858 obf: bootstrap.oj.G
const field_3221 = '®'.charCodeAt(0);
// 858 obf: bootstrap.oj.h
const field_3222 = '-'.charCodeAt(0);

// 858 obf: bootstrap.oj.s
method_3215 = (
    arg0: string,
    arg1,
    arg2?: {
        field_923: { method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown }; method_394: () => unknown };
        width: number;
        height: number;
    }[]
): number => {
    const var1 = arg1.method_883();
    let var2 = -1;
    let var3 = -1;
    let var4 = 0;
    const var5 = arg0.length;
    for (let var6 = 0; var6 < var5; var6++) {
        let var7 = CP1252.method_18(arg0.charCodeAt(var6));
        if (var7 === field_3213) {
            var2 = var6;
            continue;
        }
        if (var7 === field_3214 && var2 != -1) {
            const var8 = arg0.substring(var2 + 1, var6);
            var2 = -1;
            var7 = method_3216(var8);
            if (var7 !== -1) {
            } else if (var8.substring(0, 4) === 'img=' && arg2 !== undefined && arg2 !== null) {
                const var9 = var8.substring(4);
                if (+var9 > arg2.length) {
                    continue;
                }
                const var10 = (arg2 as typeof arg2 & Record<string, unknown>)[var9];
                if (var10 === undefined || (var10 as typeof var10 & { field_923: unknown }).field_923 === undefined || (var10 as typeof var10 & { field_923: unknown }).field_923 === null) {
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
            var4 += var1.method_891(var7);
            var4 += var1.method_892(var7, var3);
            var3 = var7;
        }
    }
    return var4;
};

// 858 obf: bootstrap.oj.b
method_3216 = (arg0: string): number => {
    let var1 = -1;
    if (arg0 === 'lt') {
        var1 = field_3213;
    } else if (arg0 === 'gt') {
        var1 = field_3214;
    } else if (arg0 === 'nbsp') {
        var1 = field_3216;
    } else if (arg0 === 'shy') {
        var1 = field_3217;
    } else if (arg0 === 'times') {
        var1 = field_3218;
    } else if (arg0 === 'euro') {
        var1 = field_3219;
    } else if (arg0 === 'copy') {
        var1 = field_3220;
    } else if (arg0 === 'reg') {
        var1 = field_3221;
    }

    return var1;
};

// 858 obf: bootstrap.oj.J
method_3217 = (arg0: string, arg1: number, arg2: number) => {
    let var1 = 0;
    let var2 = false;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        const var4 = arg0.charCodeAt(var3);
        if (var4 === field_3213) {
            var2 = true;
        } else if (var4 === field_3214) {
            var2 = false;
        } else if (!var2 && var4 === field_3215) {
            var1++;
        }
    }
    if (var1 > 0) {
        return (arg2 - arg1) / var1;
    } else {
        return 0;
    }
};

// 858 obf: bootstrap.oj.e
method_3218 = (
    arg0: string,
    arg1,
    arg2: unknown,
    arg3: { field_923: { method_409: () => { method_321: unknown; method_315: unknown }; method_394: () => unknown }; width: number }[],
    arg4: boolean
) => {
    let var1: number;

    const var2 = arg1.method_883();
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
        let var13 = CP1252.method_18(arg0.charCodeAt(var12));
        let var14 = 0;

        if (var13 === field_3213) {
            var8 = var12;
            continue;
        }
        if (var8 !== -1) {
            if (var13 !== field_3214) {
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
                var14 += var2.method_891(field_3213);
                var14 += var2.method_892(field_3213, var9);
                var9 = field_3213;
            } else if (var15 === 'gt') {
                var14 += var2.method_891(field_3214);
                var14 += var2.method_892(field_3214, var9);
                var9 = field_3214;
            } else if (var15 === 'nbsp') {
                var14 += var2.method_891(field_3216);
                var14 += var2.method_892(field_3216, var9);
                var9 = field_3216;
            } else if (var15 === 'shy') {
                var14 += var2.method_891(field_3217);
                var14 += var2.method_892(field_3217, var9);
                var9 = field_3217;
            } else if (var15 === 'times') {
                var14 += var2.method_891(field_3218);
                var14 += var2.method_892(field_3218, var9);
                var9 = field_3218;
            } else if (var15 === 'euro') {
                var14 += var2.method_891(field_3219);
                var14 += var2.method_892(field_3219, var9);
                var9 = field_3219;
            } else if (var15 === 'copy') {
                var14 += var2.method_891(field_3220);
                var14 += var2.method_892(field_3220, var9);
                var9 = field_3220;
            } else if (var15 === 'reg') {
                var14 += var2.method_891(field_3221);
                var14 += var2.method_892(field_3221, var9);
                var9 = field_3221;
            } else if (var15.substring(0, var15.length) === 'img=' && arg3 !== undefined && arg3 !== null) {
                const var16 = var15.substring(4);
                if (+var16 > arg3.length) {
                    continue;
                }
                const var17 = (arg3 as typeof arg3 & Record<string, unknown>)[var16];
                if (var17 === undefined || (var17 as typeof var17 & { field_923: unknown }).field_923 === undefined || (var17 as typeof var17 & { field_923: unknown }).field_923 === null) {
                    continue;
                }
                var14 += (var17 as typeof var17 & { width: number }).width;
                var9 = -1;
            }

            var13 = -1;
        } else {
            var1 = var12;
            var14 += var2.method_891(var13);
            var14 += var2.method_892(var13, var9);
            var9 = var13;
        }
        if (var14 > 0) {
            var3 += var14;
            if (arg2 !== undefined) {
                if (var13 === field_3215) {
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
                if (var13 === field_3222) {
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

// 858 obf: bootstrap.oj.y
method_3219 = (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_923: { method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown }; method_394: () => unknown };
        width: number;
        height: number;
    }[]
): string => arg0;
// 858 obf: bootstrap.oj.x
field_3211 = {} as {
    // 858 obf: bootstrap._oyb
    field_924: number;
    // 858 obf: bootstrap._oyr
    field_925: number;
    // 858 obf: bootstrap._oyt
    field_926: number;
    // 858 obf: bootstrap._bqf
    materialRgba: number;
    // 858 obf: bootstrap._oyv
    field_927: number;
    // 858 obf: bootstrap._oyw
    field_928: number;
    // 858 obf: bootstrap._oyy
    field_929: number;
};

// 858 obf: bootstrap.oj.F
method_3220 = (arg0: number, arg1: number): void => {
    field_3211.field_925 = -1;
    field_3211.field_926 = -1;
    field_3211.materialRgba = field_3211.field_927 = arg0;
    field_3211.field_924 = 0;
    if (arg1 === -1) {
        arg1 = 0;
    }
    field_3211.field_928 = field_3211.field_929 = arg1;
};

// 858 obf: bootstrap.oj.g
const method_3227 = (arg0: string): void => {
    try {
        if (arg0.indexOf('col=') === 0) {
            field_3211.materialRgba = (field_3211.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === '/col') {
            field_3211.materialRgba = (field_3211.materialRgba & 255) | (field_3211.field_927 & 0xffffff00);
        } else if (arg0.indexOf('argb=') === 0) {
            const var1 = parseInt(arg0.substr(5), 16);
            field_3211.materialRgba = ((var1 & 0xffffff) << 8) | ((var1 & 0xff000000) >> 24);
        } else if (arg0 === '/argb') {
            field_3211.materialRgba = field_3211.field_927;
        } else if (arg0.indexOf('str=') === 0) {
            field_3211.field_925 = (field_3211.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === 'str') {
            field_3211.field_925 = (field_3211.materialRgba & 255) | 0x80000000;
        } else if (arg0 === '/str') {
            field_3211.field_925 = -1;
        } else if (arg0.indexOf('u=') === 0) {
            field_3211.field_926 = (field_3211.materialRgba & 255) | ((parseInt(arg0.substr(2), 16) & 0xffffff) << 8);
        } else if (arg0 === 'u') {
            field_3211.field_926 = field_3211.materialRgba & 255;
        } else if (arg0 === '/u') {
            field_3211.field_926 = -1;
        }

        if (arg0.toLowerCase() === 'shad=-1') {
            field_3211.field_928 = 0;
        } else if (arg0.indexOf('shad=') === 0) {
            field_3211.field_928 = (field_3211.materialRgba & 255) | ((parseInt(arg0.substr(5), 16) & 0xffffff) << 8);
        } else if (arg0 === 'shad') {
            field_3211.field_928 = field_3211.materialRgba & 255;
        } else if (arg0 === '/shad') {
            field_3211.field_928 = field_3211.field_929;
        }

        if (arg0 === 'br') {
            method_3220(field_3211.field_927, field_3211.field_929);
        }
    } catch ($ex) {}
};

// 858 obf: bootstrap.oj.E
method_3221 = (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3,
    arg4?: {
        field_923: { method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown }; method_394: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?
): void => {
    const var1 = arg3.method_883();
    arg2 -= (var1 as typeof var1 & { method_889: () => number }).method_889();
    const var2 = arg3.method_885();
    let var3 = arg3.method_886(field_3211.materialRgba);
    let var4: unknown;
    if (field_3211.field_928 !== undefined) {
        var4 = arg3.method_886(field_3211.field_928);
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
        let var8 = CP1252.method_18(arg0.charCodeAt(var7));
        let var9 = arg1;
        let var10 = arg2;
        if (var8 === field_3213) {
            var5 = var7;
            continue;
        }
        if (var8 === field_3214 && var5 != -1) {
            const var11 = arg0.substring(var5 + 1, var7);
            var5 = -1;
            var8 = method_3216(var11);
            if (var8 !== -1) {
            } else if (var11.substring(0, 4) === 'img=' && arg4 !== null && arg4 !== undefined) {
                const var12 = var11.substring(4);
                if (+var12 > arg4.length) {
                    continue;
                }
                const var13 = (arg4 as typeof arg4 & Record<string, unknown>)[var12];
                if (var13 === undefined || (var13 as typeof var13 & { field_923: unknown }).field_923 === undefined || (var13 as typeof var13 & { field_923: unknown }).field_923 === null) {
                    continue;
                }
                if (arg5 !== undefined) {
                    var9 += arg5.x[var7];
                    var10 += arg5.y[var7];
                }
                const var14 = (var13 as typeof var13 & { field_923: { method_409: () => SpriteAtlasManager } }).field_923.method_409();
                const var15 = (var14 as { method_321: (arg0: unknown) => unknown }).method_321(
                    (var13 as typeof var13 & { field_923: { method_394: () => unknown } }).field_923.method_394()
                );
                field_3212.method_880(
                    var9,
                    var10 +
                        (
                            arg3.method_883() as (
                                | {
                                      method_889: () => number;
                                      method_892: (arg0: number, arg1: number) => number;
                                      method_891: (arg0: number) => number;
                                  }
                                | { method_884: () => number }
                            ) & { method_884: () => number }
                        ).method_884() -
                        (var13 as typeof var13 & { height: number }).height,
                    (var13 as typeof var13 & { width: number }).width,
                    (var13 as typeof var13 & { height: number }).height,
                    0xffffffff,
                    (var15 as { field_314: unknown }).field_314,
                    (var15 as { field_315: unknown }).field_315,
                    (var15 as { field_316: unknown }).field_316,
                    (var15 as { field_317: unknown }).field_317,
                    var14.method_315(),
                    false
                );
                arg1 += (var13 as typeof var13 & { width: number }).width;
                continue;
            } else {
                method_3227(var11);
                var3 = arg3.method_886(field_3211.materialRgba);
                if (field_3211.field_928 !== undefined) {
                    var4 = arg3.method_886(field_3211.field_928);
                }
                continue;
            }
        }
        if (var5 === -1) {
            const var16 = (var1 as typeof var1 & { method_892: (arg0: number, arg1: number) => number }).method_892(var8, var6);
            arg1 += var16;
            var9 += var16;
            if (arg5 !== undefined) {
                var9 += arg5.x[var7];
                var10 += arg5.y[var7];
            }
            if (var8 !== field_3215) {
                if (field_3211.field_928 !== undefined) {
                    (
                        method_3228 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3_2: number,
                            arg4: typeof arg3,
                            arg5: typeof var4
                        ) => void) &
                            typeof method_3228
                    )(var8, var9 + 1, var10 + 1, field_3211.field_928, arg3, var4);
                }
                (
                    method_3228 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3_2: number,
                        arg4: typeof arg3,
                        arg5: typeof var3
                    ) => void) &
                        typeof method_3228
                )(var8, var9, var10, field_3211.materialRgba, arg3, var3);
            } else if (field_3211.field_924 > 0) {
                arg1 += field_3211.field_924;
            }

            const var17 = (var1 as typeof var1 & { method_891: (arg0: number) => number }).method_891(var8);
            if (field_3211.field_925 !== -1) {
                field_3212.method_881(
                    var9,
                    var10 + Math.floor((var1 as typeof var1 & { method_889: () => number }).method_889() * 0.6),
                    var17,
                    1,
                    field_3211.field_925,
                    (field_3211.field_925 & 255) !== 255
                );
            }
            if (field_3211.field_926 !== -1) {
                field_3212.method_881(
                    var9,
                    var10 + (var1 as typeof var1 & { method_889: () => number }).method_889() + 1,
                    var17,
                    1,
                    field_3211.field_926,
                    (field_3211.field_926 & 255) !== 255
                );
            }
            arg1 += var17;
            var6 = var8;
        }
    }
};

// 858 obf: bootstrap.oj.H
const method_3228 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: {
        method_887: (arg0: number, arg1: number) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
        method_888: (arg0: number) => { left: number; top: number };
        method_885: () => number;
    },
    arg5: unknown
): void => {
    const var1 = arg4.method_887(arg3, arg0);
    const var2 = arg4.method_888(arg0);
    const var3 = arg4.method_885();
    field_3212.method_882(
        arg1 + var2.left,
        arg2 + var2.top,
        arg1 + var2.left + var3,
        arg2 + var2.top + var3,
        arg3,
        var1.field_314,
        var1.field_315,
        var1.field_316,
        var1.field_317,
        arg5,
        false
    );
};

// 858 obf: bootstrap.oj.D
// 858 obf: bootstrap.oj
export class FontRenderer {
    private constructor() {}

    // 858 obf: bootstrap.oj._bf
    static method_7(arg0: GUIBase): void {
        field_3212 = arg0;
    }

    // 858 obf: bootstrap.oj._oyd
    static method_893(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 858 obf: bootstrap._yo
            method_883: () => { method_884: () => number };

            // 858 obf: bootstrap._iwh
            method_885: () => unknown;

            // 858 obf: bootstrap._iwf
            method_886: (arg0: number) => unknown;

            // 858 obf: bootstrap._iwj
            method_887: (arg0: number, arg1: number) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };

            // 858 obf: bootstrap._iwl
            method_888: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7?: number,
        arg8?: {
            field_923: {
                method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown };
                method_394: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_3220(arg6, arg7!);
        arg2 += arg3.method_883().method_884();
        if (arg5 === TextAlignment.field_919) {
            method_3221(arg0, arg1, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_920) {
            const var1 = (method_3215 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_3215)(
                arg0,
                arg3,
                arg8
            );
            method_3221(arg0, arg1 - Math.floor(var1 / 2), arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_921) {
            const var2 = (method_3215 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_3215)(
                arg0,
                arg3,
                arg8
            );
            method_3221(arg0, arg1 - var2, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_922) {
            const var3 = (method_3215 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_3215)(
                arg0,
                arg3,
                arg8
            );
            field_3211.field_924 = method_3217(arg0, var3, arg4);
            method_3221(arg0, arg1, arg2, arg3, arg8, undefined);
        } else {
            throw new Error('1539 ' + arg5);
        }
    }

    // 858 obf: bootstrap.oj._oyg
    static method_894(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 858 obf: bootstrap._yo
            method_883: () => FontMetrics;

            // 858 obf: bootstrap._iwh
            method_885: () => unknown;

            // 858 obf: bootstrap._iwf
            method_886: (arg0: number) => unknown;

            // 858 obf: bootstrap._iwj
            method_887: (arg0: number, arg1: number) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };

            // 858 obf: bootstrap._iwl
            method_888: (arg0: number) => { left: number; top: number };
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
            field_923: {
                method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown };
                method_394: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg13?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_3220(arg10, arg11);
        const var1 = arg3.method_883();
        if (arg8 === 0) {
            arg8 = var1.method_889();
        }
        let var2: number | undefined;
        if (arg5 < var1.method_884() + var1.method_890() + arg8 && arg5 < arg8 + arg8) {
            var2 = undefined;
        } else {
            var2 = arg4;
        }
        let var3 = (
            method_3218 as ((arg0: string, arg1: typeof arg3, arg2: typeof var2, arg3_2: typeof arg12, arg4: boolean) => string[]) &
                typeof method_3218
        )(arg0, arg3, var2, arg12, true);
        if (arg9 === undefined) {
            arg9 = Math.floor(arg5 / arg8);
            if (arg9 <= 0) {
                arg9 = 1;
            }
        }
        if (arg9 > 0 && var3.length > arg9) {
            var3 = var3.slice(0, arg9);
            var3[var3.length - 1] = method_3219(var3[var3.length - 1], arg4, arg12);
        }
        let var4 = 0;
        if (arg7 === TextAlignment.field_922 && var3.length === 1) {
            arg7 = TextAlignment.field_920;
        }
        if (arg7 === TextAlignment.field_919) {
            var4 = arg2 + var1.method_884();
        } else if (arg7 === TextAlignment.field_920) {
            var4 = arg2 + var1.method_884() + Math.floor((arg5 - var1.method_884() - var1.method_890() - (var3.length - 1) * arg8) / 2);
        } else if (arg7 === TextAlignment.field_921) {
            var4 = arg2 + arg5 - var1.method_890() - (var3.length - 1) * arg8;
        } else if (arg7 === TextAlignment.field_922) {
            let var5 = Math.floor((arg5 - var1.method_884() - var1.method_890() - (var3.length - 1) * arg8) / (var3.length + 1));
            if (var5 < 0) {
                var5 = 0;
            }
            var4 = arg2 + var1.method_884() + var5;
            arg8 += var5;
        }

        for (let var6 = 0; var6 < var3.length; var6++) {
            if (arg6 === TextAlignment.field_919) {
                method_3221(var3[var6], arg1, var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_920) {
                const var7 = (method_3215 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_3215)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_3221(var3[var6], arg1 + Math.floor((arg4 - var7) / 2), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_921) {
                const var8 = (method_3215 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_3215)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_3221(var3[var6], arg1 + (arg4 - var8), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_922) {
                if (var6 === var3.length - 1) {
                    field_3211.field_924 = 0;
                    method_3221(var3[var6], arg1, var4, arg3, arg12, undefined);
                } else {
                    const var9 = (method_3215 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_3215)(
                        var3[var6],
                        arg3,
                        arg12
                    );
                    field_3211.field_924 = method_3217(var3[var6], var9, arg4);
                    method_3221(var3[var6], arg1, var4, arg3, arg12, undefined);
                }
            } else {
                throw new Error('1540 ');
            }

            var4 += arg8;
        }
    }

    // 858 obf: bootstrap.oj._oyi
    static method_895(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 858 obf: bootstrap._yo
            method_883: () => unknown;

            // 858 obf: bootstrap._iwh
            method_885: () => unknown;

            // 858 obf: bootstrap._iwf
            method_886: (arg0: number) => unknown;

            // 858 obf: bootstrap._iwj
            method_887: (arg0: number, arg1: number) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };

            // 858 obf: bootstrap._iwl
            method_888: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            field_923: {
                method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown };
                method_394: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9: unknown,
        arg10: {
            // 858 obf: bootstrap.x
            x: number[];
            // 858 obf: bootstrap.y
            y: number[];
        }
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_3220(arg6, arg7);
        if (arg5 === TextAlignment.field_919) {
            method_3221(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 858 obf: bootstrap._yo
                    method_883: () =>
                        | {
                              method_889: () => number;
                              method_892: (arg0: number, arg1: number) => number;
                              method_891: (arg0: number) => number;
                          }
                        | { method_884: () => number };

                    // 858 obf: bootstrap._iwh
                    method_885: () => unknown;

                    // 858 obf: bootstrap._iwf
                    method_886: (arg0: number) => unknown;

                    // 858 obf: bootstrap._iwj
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };

                    // 858 obf: bootstrap._iwl
                    method_888: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_920) {
            const var1: unknown = arg3.method_883();
            const var2 = (method_3215 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_3215)(
                arg0,
                arg3,
                arg8
            );
            method_3221(
                arg0,
                arg1 - Math.floor(var2 / 2),
                arg2,
                arg3 as {
                    // 858 obf: bootstrap._yo
                    method_883: () =>
                        | {
                              method_889: () => number;
                              method_892: (arg0: number, arg1: number) => number;
                              method_891: (arg0: number) => number;
                          }
                        | { method_884: () => number };

                    // 858 obf: bootstrap._iwh
                    method_885: () => unknown;

                    // 858 obf: bootstrap._iwf
                    method_886: (arg0: number) => unknown;

                    // 858 obf: bootstrap._iwj
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };

                    // 858 obf: bootstrap._iwl
                    method_888: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_921) {
            const var3: unknown = arg3.method_883();
            const var4 = (method_3215 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_3215)(
                arg0,
                arg3,
                arg8
            );
            method_3221(
                arg0,
                arg1 - var4,
                arg2,
                arg3 as {
                    // 858 obf: bootstrap._yo
                    method_883: () =>
                        | {
                              method_889: () => number;
                              method_892: (arg0: number, arg1: number) => number;
                              method_891: (arg0: number) => number;
                          }
                        | { method_884: () => number };

                    // 858 obf: bootstrap._iwh
                    method_885: () => unknown;

                    // 858 obf: bootstrap._iwf
                    method_886: (arg0: number) => unknown;

                    // 858 obf: bootstrap._iwj
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };

                    // 858 obf: bootstrap._iwl
                    method_888: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_922) {
            const var5: unknown = arg3.method_883();
            const var6 = (method_3215 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_3215)(
                arg0,
                arg3,
                arg8
            );
            field_3211.field_924 = method_3217(arg0, var6, arg4);
            method_3221(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 858 obf: bootstrap._yo
                    method_883: () =>
                        | {
                              method_889: () => number;
                              method_892: (arg0: number, arg1: number) => number;
                              method_891: (arg0: number) => number;
                          }
                        | { method_884: () => number };

                    // 858 obf: bootstrap._iwh
                    method_885: () => unknown;

                    // 858 obf: bootstrap._iwf
                    method_886: (arg0: number) => unknown;

                    // 858 obf: bootstrap._iwj
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };

                    // 858 obf: bootstrap._iwl
                    method_888: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else {
            throw new Error('1541 ' + arg5);
        }
    }

    // 858 obf: bootstrap.oj._oyj
    static readonly method_896: (
        arg0: string,
        arg1: {
            // 858 obf: bootstrap._yo
            method_883: () => { method_891: (arg0: number) => number; method_892: (arg0: number, arg1: number) => number };
        },
        arg2?: {
            field_923: {
                method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown };
                method_394: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ) => number = method_3215;

    // 858 obf: bootstrap.oj._oyk
    // 858 obf: bootstrap.oj.r
    static method_897(
        arg0: string,
        arg1: number,
        arg2: {
            // 858 obf: bootstrap._yo
            method_883: () => { method_891: (arg0: number) => number; method_892: (arg0: number, arg1: number) => number };
        },
        arg3: { field_923: { method_409: () => { method_321: unknown; method_315: unknown }; method_394: () => unknown }; width: number }[]
    ): number {
        return method_3218(arg0, arg2, arg1, arg3, true).length;
    }

    // 858 obf: bootstrap.oj._oym
    // 858 obf: bootstrap.oj.o
    static method_898(
        arg0: string,
        arg1: number,
        arg2: {
            // 858 obf: bootstrap._yo
            method_883: () => { method_891: (arg0: number) => number; method_892: (arg0: number, arg1: number) => number };
        },
        arg3: { field_923: { method_409: () => { method_321: unknown; method_315: unknown }; method_394: () => unknown }; width: number }[],
        arg4: number
    ): string | undefined {
        const var1 = method_3218(arg0, arg2, arg1, arg3, true);
        if (arg4 >= 0 && arg4 < var1.length) {
            return var1[arg4];
        }
        return undefined;
    }

    // 858 obf: bootstrap.oj._oyo
    // 858 obf: bootstrap.oj.k
    static method_899(
        arg0: string,
        arg1: number | undefined,
        arg2: number,
        arg3: {
            // 858 obf: bootstrap._yo
            method_883: () => FontMetrics;
        },
        arg4: { field_923: { method_409: () => { method_321: unknown; method_315: unknown }; method_394: () => unknown }; width: number }[]
    ): number {
        const var1 = arg3.method_883();
        if (arg2 === 0) {
            arg2 = var1.method_889();
        }
        const var2 = (
            method_3218 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg4, arg4_2: boolean) => string[]) &
                typeof method_3218
        )(arg0, arg3, arg1, arg4, true).length;
        const var3 = (var2 - 1) * arg2;
        return var1.method_884() + var3 + var1.method_890();
    }

    // 858 obf: bootstrap.oj._oyp
    // 858 obf: bootstrap.oj.j
    static method_900(
        arg0: string,
        arg1: number | undefined,
        arg2: {
            // 858 obf: bootstrap._yo
            method_883: () => { method_891: (arg0: number) => number; method_892: (arg0: number, arg1: number) => number };
        },
        arg3: {
            field_923: {
                method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown };
                method_394: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = method_3218(arg0, arg2, arg1, arg3, true);
        let var2 = 0;
        for (let var3 = 0; var3 < var1.length; var3++) {
            const var4 = method_3215(var1[var3], arg2, arg3);
            if (var4 > var2) {
                var2 = var4;
            }
        }
        return var2;
    }

    // 858 obf: bootstrap.oj._oyq
    // 858 obf: bootstrap.oj.i
    static method_901(arg0: string): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charCodeAt(var2);
            if (var3 === field_3213) {
                var1 += '<lt>';
            } else if (var3 === field_3214) {
                var1 += '<gt>';
            } else {
                var1 += arg0.charAt(var2);
            }
        }
        return var1;
    }

    // 858 obf: bootstrap.oj._oyz
    // 858 obf: bootstrap.oj.d
    static method_902(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 858 obf: bootstrap._yo
            method_883: () => FontMetrics;
        },
        arg4: number,
        arg5: {
            field_923: {
                method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown };
                method_394: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number[] | undefined {
        const var1 = arg3.method_883();
        if (arg4 <= 0) {
            return [0, var1.method_884() + arg2];
        }
        if (arg4 > arg0.length) {
            arg4 = arg0.length;
        }
        if (arg2 === 0) {
            arg2 = var1.method_889();
        }
        const var2 = (
            method_3218 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg5, arg4: boolean) => string[]) &
                typeof method_3218
        )(arg0, arg3, arg1, arg5, false);
        const var3 = var2.length;
        let var4 = 0;
        let var5 = 0;
        while (var5 < var3) {
            const var6 = var2[var5].length;
            if (var6 + var4 > arg4 || (var5 === var3 - 1 && arg4 === arg0.length)) {
                let var7 = arg0.substring(var4, arg4);
                if ((var7 as string & { hasSuffix(value: string): boolean }).hasSuffix('<br>')) {
                    var7 = '';
                    var4 += var6;
                    var5++;
                }
                const var8 = (method_3215 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg5) => number) & typeof method_3215)(
                    var7,
                    arg3,
                    arg5
                );
                const var9 = var1.method_884() + var5 * arg2;
                return [var8, var9];
            }
            var4 += var6;
            var5++;
        }
    }

    // 858 obf: bootstrap.oj._oza
    // 858 obf: bootstrap.oj.a
    static method_903(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 858 obf: bootstrap._yo
            method_883: () => { method_889: () => number };
        },
        arg4: number,
        arg5: number,
        arg6: {
            field_923: {
                method_409: () => { method_321: (arg0: unknown) => unknown; method_315: () => unknown };
                method_394: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = arg3.method_883();
        if (arg2 === 0) {
            arg2 = var1.method_889();
        }
        const var2 = (
            method_3218 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg6, arg4: boolean) => string[]) &
                typeof method_3218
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
            var7 = (method_3215 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg6) => number) & typeof method_3215)(
                var4.substring(0, ++var5),
                arg3,
                arg6
            );
        }
        if (var5 == var4.length && (var4 as string & { hasSuffix(value: string): boolean }).hasSuffix('<br>')) {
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
