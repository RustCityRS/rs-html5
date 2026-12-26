import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_131 } from '../../../unidentified/class_131';
import type { class_70 } from '../../../unidentified/class_70';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { TextAlignment } from './TextAlignment';

// 789 obf: bootstrap.tg.A
let method_4261: (
    arg0: string,
    arg1: {
        // 789 obf: bootstrap._xw
        method_813: () => { method_821: (arg0: number) => number; method_822: (arg0: number, arg1: number) => number };
    },
    arg2?: {
        field_855: { method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown }; method_249: () => unknown };
        width: number;
        height: number;
    }[]
) => number;
// 789 obf: bootstrap.tg.a
let method_4262: (arg0: string) => number;
// 789 obf: bootstrap.tg.H
let method_4263: (arg0: string, arg1: number, arg2: number) => number;
// 789 obf: bootstrap.tg.e
let method_4264: (
    arg0: string,
    arg1: {
        // 789 obf: bootstrap._xw
        method_813: () => { method_821: (arg0: number) => number; method_822: (arg0: number, arg1: number) => number };
    },
    arg2: unknown,
    arg3: { field_855: { method_824: () => { method_237: unknown; method_195: unknown }; method_249: () => unknown }; width: number }[],
    arg4: boolean
) => string[];
// 789 obf: bootstrap.tg.o
let method_4265: (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_855: { method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown }; method_249: () => unknown };
        width: number;
        height: number;
    }[]
) => string;
// 789 obf: bootstrap.tg.n
let field_4678: {
    // 789 obf: bootstrap._ojw
    field_856: number;
    // 789 obf: bootstrap._okl
    field_857: number;
    // 789 obf: bootstrap._okm
    field_858: number;
    // 789 obf: bootstrap._bpl
    materialRgba: number;
    // 789 obf: bootstrap._okn
    field_859: number;
    // 789 obf: bootstrap._okp
    field_860: number;
    // 789 obf: bootstrap._okr
    field_861: number;
};
// 789 obf: bootstrap.tg.B
let method_4266: (arg0: number, arg1: number) => void;
// 789 obf: bootstrap.tg.x
let method_4267: (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3: {
        // 789 obf: bootstrap._xw
        method_813: () =>
            | { method_819: () => number; method_822: (arg0: number, arg1: number) => number; method_821: (arg0: number) => number }
            | { method_814: () => number };

        // 789 obf: bootstrap._inx
        method_815: () => unknown;

        // 789 obf: bootstrap._inw
        method_816: (arg0: number) => unknown;

        // 789 obf: bootstrap._iny
        method_817: (arg0: number, arg1: number) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };

        // 789 obf: bootstrap._ioa
        method_818: (arg0: number) => { left: number; top: number };
    },
    arg4?: {
        field_855: { method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown }; method_249: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?: {
        // 789 obf: bootstrap.x
        x: number[];
        // 789 obf: bootstrap.y
        y: number[];
    }
) => void;

// 789 obf: bootstrap.tg.s
let field_4679: {
    // 789 obf: bootstrap._lln
    method_810: (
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

    // 789 obf: bootstrap._lls
    method_811: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;

    // 789 obf: bootstrap._llu
    method_812: (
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
// 789 obf: bootstrap.tg.r
const field_4680 = '<'.charCodeAt(0);
// 789 obf: bootstrap.tg.q
const field_4681 = '>'.charCodeAt(0);
// 789 obf: bootstrap.tg.c
const field_4682 = ' '.charCodeAt(0);
// 789 obf: bootstrap.tg.h
const field_4683 = '\xA0'.charCodeAt(0);
// 789 obf: bootstrap.tg.i
const field_4684 = '­'.charCodeAt(0);
// 789 obf: bootstrap.tg.g
const field_4685 = '×'.charCodeAt(0);
// 789 obf: bootstrap.tg.G
const field_4686 = '€'.charCodeAt(0);
// 789 obf: bootstrap.tg.m
const field_4687 = '©'.charCodeAt(0);
// 789 obf: bootstrap.tg.D
const field_4688 = '®'.charCodeAt(0);
// 789 obf: bootstrap.tg.f
const field_4689 = '-'.charCodeAt(0);

// 789 obf: bootstrap.tg.A
method_4261 = (
    arg0: string,
    arg1,
    arg2?: {
        field_855: { method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown }; method_249: () => unknown };
        width: number;
        height: number;
    }[]
): number => {
    const var1 = arg1.method_813();
    let var2 = -1;
    let var3 = -1;
    let var4 = 0;
    const var5 = arg0.length;
    for (let var6 = 0; var6 < var5; var6++) {
        let var7 = CP1252.method_265(arg0.charCodeAt(var6));
        if (var7 === field_4680) {
            var2 = var6;
            continue;
        }
        if (var7 === field_4681 && var2 != -1) {
            const var8 = arg0.substring(var2 + 1, var6);
            var2 = -1;
            var7 = method_4262(var8);
            if (var7 !== -1) {
            } else if (var8.substring(0, 4) === 'img=' && arg2 !== undefined && arg2 !== null) {
                const var9 = var8.substring(4);
                if (+var9 > arg2.length) {
                    continue;
                }
                const var10 = (arg2 as typeof arg2 & Record<string, unknown>)[var9];
                if (var10 === undefined || (var10 as typeof var10 & { field_855: unknown }).field_855 === undefined || (var10 as typeof var10 & { field_855: unknown }).field_855 === null) {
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
            var4 += var1.method_821(var7);
            var4 += var1.method_822(var7, var3);
            var3 = var7;
        }
    }
    return var4;
};

// 789 obf: bootstrap.tg.a
method_4262 = (arg0: string): number => {
    let var1 = -1;
    if (arg0 === 'lt') {
        var1 = field_4680;
    } else if (arg0 === 'gt') {
        var1 = field_4681;
    } else if (arg0 === 'nbsp') {
        var1 = field_4683;
    } else if (arg0 === 'shy') {
        var1 = field_4684;
    } else if (arg0 === 'times') {
        var1 = field_4685;
    } else if (arg0 === 'euro') {
        var1 = field_4686;
    } else if (arg0 === 'copy') {
        var1 = field_4687;
    } else if (arg0 === 'reg') {
        var1 = field_4688;
    }

    return var1;
};

// 789 obf: bootstrap.tg.H
method_4263 = (arg0: string, arg1: number, arg2: number) => {
    let var1 = 0;
    let var2 = false;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        const var4 = arg0.charCodeAt(var3);
        if (var4 === field_4680) {
            var2 = true;
        } else if (var4 === field_4681) {
            var2 = false;
        } else if (!var2 && var4 === field_4682) {
            var1++;
        }
    }
    if (var1 > 0) {
        return (arg2 - arg1) / var1;
    } else {
        return 0;
    }
};

// 789 obf: bootstrap.tg.e
method_4264 = (
    arg0: string,
    arg1,
    arg2: unknown,
    arg3: { field_855: { method_824: () => { method_237: unknown; method_195: unknown }; method_249: () => unknown }; width: number }[],
    arg4: boolean
) => {
    let var1: number;

    const var2 = arg1.method_813();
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
        let var13 = CP1252.method_265(arg0.charCodeAt(var12));
        let var14 = 0;

        if (var13 === field_4680) {
            var8 = var12;
            continue;
        }
        if (var8 !== -1) {
            if (var13 !== field_4681) {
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
                var14 += var2.method_821(field_4680);
                var14 += var2.method_822(field_4680, var9);
                var9 = field_4680;
            } else if (var15 === 'gt') {
                var14 += var2.method_821(field_4681);
                var14 += var2.method_822(field_4681, var9);
                var9 = field_4681;
            } else if (var15 === 'nbsp') {
                var14 += var2.method_821(field_4683);
                var14 += var2.method_822(field_4683, var9);
                var9 = field_4683;
            } else if (var15 === 'shy') {
                var14 += var2.method_821(field_4684);
                var14 += var2.method_822(field_4684, var9);
                var9 = field_4684;
            } else if (var15 === 'times') {
                var14 += var2.method_821(field_4685);
                var14 += var2.method_822(field_4685, var9);
                var9 = field_4685;
            } else if (var15 === 'euro') {
                var14 += var2.method_821(field_4686);
                var14 += var2.method_822(field_4686, var9);
                var9 = field_4686;
            } else if (var15 === 'copy') {
                var14 += var2.method_821(field_4687);
                var14 += var2.method_822(field_4687, var9);
                var9 = field_4687;
            } else if (var15 === 'reg') {
                var14 += var2.method_821(field_4688);
                var14 += var2.method_822(field_4688, var9);
                var9 = field_4688;
            } else if (var15.substring(0, var15.length) === 'img=' && arg3 !== undefined && arg3 !== null) {
                const var16 = var15.substring(4);
                if (+var16 > arg3.length) {
                    continue;
                }
                const var17 = (arg3 as typeof arg3 & Record<string, unknown>)[var16];
                if (var17 === undefined || (var17 as typeof var17 & { field_855: unknown }).field_855 === undefined || (var17 as typeof var17 & { field_855: unknown }).field_855 === null) {
                    continue;
                }
                var14 += (var17 as typeof var17 & { width: number }).width;
                var9 = -1;
            }

            var13 = -1;
        } else {
            var1 = var12;
            var14 += var2.method_821(var13);
            var14 += var2.method_822(var13, var9);
            var9 = var13;
        }
        if (var14 > 0) {
            var3 += var14;
            if (arg2 !== undefined) {
                if (var13 === field_4682) {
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
                if (var13 === field_4689) {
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

// 789 obf: bootstrap.tg.o
method_4265 = (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_855: { method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown }; method_249: () => unknown };
        width: number;
        height: number;
    }[]
): string => arg0;
// 789 obf: bootstrap.tg.n
field_4678 = {} as {
    // 789 obf: bootstrap._ojw
    field_856: number;
    // 789 obf: bootstrap._okl
    field_857: number;
    // 789 obf: bootstrap._okm
    field_858: number;
    // 789 obf: bootstrap._bpl
    materialRgba: number;
    // 789 obf: bootstrap._okn
    field_859: number;
    // 789 obf: bootstrap._okp
    field_860: number;
    // 789 obf: bootstrap._okr
    field_861: number;
};

// 789 obf: bootstrap.tg.B
method_4266 = (arg0: number, arg1: number): void => {
    field_4678.field_857 = -1;
    field_4678.field_858 = -1;
    field_4678.materialRgba = field_4678.field_859 = arg0;
    field_4678.field_856 = 0;
    if (arg1 === -1) {
        arg1 = 0;
    }
    field_4678.field_860 = field_4678.field_861 = arg1;
};

// 789 obf: bootstrap.tg.d
const method_4272 = (arg0: string): void => {
    try {
        if (arg0.indexOf('col=') === 0) {
            field_4678.materialRgba = (field_4678.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === '/col') {
            field_4678.materialRgba = (field_4678.materialRgba & 255) | (field_4678.field_859 & 0xffffff00);
        } else if (arg0.indexOf('argb=') === 0) {
            const var1 = parseInt(arg0.substr(5), 16);
            field_4678.materialRgba = ((var1 & 0xffffff) << 8) | ((var1 & 0xff000000) >> 24);
        } else if (arg0 === '/argb') {
            field_4678.materialRgba = field_4678.field_859;
        } else if (arg0.indexOf('str=') === 0) {
            field_4678.field_857 = (field_4678.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === 'str') {
            field_4678.field_857 = (field_4678.materialRgba & 255) | 0x80000000;
        } else if (arg0 === '/str') {
            field_4678.field_857 = -1;
        } else if (arg0.indexOf('u=') === 0) {
            field_4678.field_858 = (field_4678.materialRgba & 255) | ((parseInt(arg0.substr(2), 16) & 0xffffff) << 8);
        } else if (arg0 === 'u') {
            field_4678.field_858 = field_4678.materialRgba & 255;
        } else if (arg0 === '/u') {
            field_4678.field_858 = -1;
        }

        if (arg0.toLowerCase() === 'shad=-1') {
            field_4678.field_860 = 0;
        } else if (arg0.indexOf('shad=') === 0) {
            field_4678.field_860 = (field_4678.materialRgba & 255) | ((parseInt(arg0.substr(5), 16) & 0xffffff) << 8);
        } else if (arg0 === 'shad') {
            field_4678.field_860 = field_4678.materialRgba & 255;
        } else if (arg0 === '/shad') {
            field_4678.field_860 = field_4678.field_861;
        }

        if (arg0 === 'br') {
            method_4266(field_4678.field_859, field_4678.field_861);
        }
    } catch ($ex) {}
};

// 789 obf: bootstrap.tg.x
method_4267 = (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3,
    arg4?: {
        field_855: { method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown }; method_249: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?
): void => {
    const var1 = arg3.method_813();
    arg2 -= (var1 as typeof var1 & { method_819: () => number }).method_819();
    const var2 = arg3.method_815();
    let var3 = arg3.method_816(field_4678.materialRgba);
    let var4: unknown;
    if (field_4678.field_860 !== undefined) {
        var4 = arg3.method_816(field_4678.field_860);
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
        let var8 = CP1252.method_265(arg0.charCodeAt(var7));
        let var9 = arg1;
        let var10 = arg2;
        if (var8 === field_4680) {
            var5 = var7;
            continue;
        }
        if (var8 === field_4681 && var5 != -1) {
            const var11 = arg0.substring(var5 + 1, var7);
            var5 = -1;
            var8 = method_4262(var11);
            if (var8 !== -1) {
            } else if (var11.substring(0, 4) === 'img=' && arg4 !== null && arg4 !== undefined) {
                const var12 = var11.substring(4);
                if (+var12 > arg4.length) {
                    continue;
                }
                const var13 = (arg4 as typeof arg4 & Record<string, unknown>)[var12];
                if (var13 === undefined || (var13 as typeof var13 & { field_855: unknown }).field_855 === undefined || (var13 as typeof var13 & { field_855: unknown }).field_855 === null) {
                    continue;
                }
                if (arg5 !== undefined) {
                    var9 += arg5.x[var7];
                    var10 += arg5.y[var7];
                }
                const var14 = (var13 as typeof var13 & { field_855: { method_824: () => SpriteAtlasManager } }).field_855.method_824();
                const var15 = (var14 as { method_237: (arg0: unknown) => unknown }).method_237(
                    (var13 as typeof var13 & { field_855: { method_249: () => unknown } }).field_855.method_249()
                );
                field_4679.method_810(
                    var9,
                    var10 +
                        (
                            arg3.method_813() as (
                                | {
                                      method_819: () => number;
                                      method_822: (arg0: number, arg1: number) => number;
                                      method_821: (arg0: number) => number;
                                  }
                                | { method_814: () => number }
                            ) & { method_814: () => number }
                        ).method_814() -
                        (var13 as typeof var13 & { height: number }).height,
                    (var13 as typeof var13 & { width: number }).width,
                    (var13 as typeof var13 & { height: number }).height,
                    0xffffffff,
                    (var15 as { field_319: unknown }).field_319,
                    (var15 as { field_321: unknown }).field_321,
                    (var15 as { field_320: unknown }).field_320,
                    (var15 as { field_322: unknown }).field_322,
                    var14.method_195(),
                    false
                );
                arg1 += (var13 as typeof var13 & { width: number }).width;
                continue;
            } else {
                method_4272(var11);
                var3 = arg3.method_816(field_4678.materialRgba);
                if (field_4678.field_860 !== undefined) {
                    var4 = arg3.method_816(field_4678.field_860);
                }
                continue;
            }
        }
        if (var5 === -1) {
            const var16 = (var1 as typeof var1 & { method_822: (arg0: number, arg1: number) => number }).method_822(var8, var6);
            arg1 += var16;
            var9 += var16;
            if (arg5 !== undefined) {
                var9 += arg5.x[var7];
                var10 += arg5.y[var7];
            }
            if (var8 !== field_4682) {
                if (field_4678.field_860 !== undefined) {
                    (
                        method_4273 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3_2: number,
                            arg4: typeof arg3,
                            arg5: typeof var4
                        ) => void) &
                            typeof method_4273
                    )(var8, var9 + 1, var10 + 1, field_4678.field_860, arg3, var4);
                }
                (
                    method_4273 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3_2: number,
                        arg4: typeof arg3,
                        arg5: typeof var3
                    ) => void) &
                        typeof method_4273
                )(var8, var9, var10, field_4678.materialRgba, arg3, var3);
            } else if (field_4678.field_856 > 0) {
                arg1 += field_4678.field_856;
            }

            const var17 = (var1 as typeof var1 & { method_821: (arg0: number) => number }).method_821(var8);
            if (field_4678.field_857 !== -1) {
                field_4679.method_811(
                    var9,
                    var10 + Math.floor((var1 as typeof var1 & { method_819: () => number }).method_819() * 0.6),
                    var17,
                    1,
                    field_4678.field_857,
                    (field_4678.field_857 & 255) !== 255
                );
            }
            if (field_4678.field_858 !== -1) {
                field_4679.method_811(
                    var9,
                    var10 + (var1 as typeof var1 & { method_819: () => number }).method_819() + 1,
                    var17,
                    1,
                    field_4678.field_858,
                    (field_4678.field_858 & 255) !== 255
                );
            }
            arg1 += var17;
            var6 = var8;
        }
    }
};

// 789 obf: bootstrap.tg.F
const method_4273 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: {
        method_817: (arg0: number, arg1: number) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
        method_818: (arg0: number) => { left: number; top: number };
        method_815: () => number;
    },
    arg5: unknown
): void => {
    const var1 = arg4.method_817(arg3, arg0);
    const var2 = arg4.method_818(arg0);
    const var3 = arg4.method_815();
    field_4679.method_812(
        arg1 + var2.left,
        arg2 + var2.top,
        arg1 + var2.left + var3,
        arg2 + var2.top + var3,
        arg3,
        var1.field_319,
        var1.field_321,
        var1.field_320,
        var1.field_322,
        arg5,
        false
    );
};

// 789 obf: bootstrap.tg.u
// 789 obf: bootstrap.tg
export class FontRenderer {
    private constructor() {}

    // 789 obf: bootstrap.tg._bi
    static method_27(arg0: class_131): void {
        field_4679 = arg0;
    }

    // 789 obf: bootstrap.tg._ojy
    static method_823(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 789 obf: bootstrap._xw
            method_813: () => { method_814: () => number };

            // 789 obf: bootstrap._inx
            method_815: () => unknown;

            // 789 obf: bootstrap._inw
            method_816: (arg0: number) => unknown;

            // 789 obf: bootstrap._iny
            method_817: (arg0: number, arg1: number) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };

            // 789 obf: bootstrap._ioa
            method_818: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7?: number,
        arg8?: {
            field_855: {
                method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown };
                method_249: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4266(arg6, arg7!);
        arg2 += arg3.method_813().method_814();
        if (arg5 === TextAlignment.field_578) {
            method_4267(arg0, arg1, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_579) {
            const var1 = (method_4261 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4261)(
                arg0,
                arg3,
                arg8
            );
            method_4267(arg0, arg1 - Math.floor(var1 / 2), arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_580) {
            const var2 = (method_4261 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4261)(
                arg0,
                arg3,
                arg8
            );
            method_4267(arg0, arg1 - var2, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_581) {
            const var3 = (method_4261 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4261)(
                arg0,
                arg3,
                arg8
            );
            field_4678.field_856 = method_4263(arg0, var3, arg4);
            method_4267(arg0, arg1, arg2, arg3, arg8, undefined);
        } else {
            throw new Error('1097 ' + arg5);
        }
    }

    // 789 obf: bootstrap.tg._okb
    static method_825(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 789 obf: bootstrap._xw
            method_813: () => class_70;

            // 789 obf: bootstrap._inx
            method_815: () => unknown;

            // 789 obf: bootstrap._inw
            method_816: (arg0: number) => unknown;

            // 789 obf: bootstrap._iny
            method_817: (arg0: number, arg1: number) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };

            // 789 obf: bootstrap._ioa
            method_818: (arg0: number) => { left: number; top: number };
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
            field_855: {
                method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown };
                method_249: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg13?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4266(arg10, arg11);
        const var1 = arg3.method_813();
        if (arg8 === 0) {
            arg8 = var1.method_819();
        }
        let var2: number | undefined;
        if (arg5 < var1.method_814() + var1.method_820() + arg8 && arg5 < arg8 + arg8) {
            var2 = undefined;
        } else {
            var2 = arg4;
        }
        let var3 = (
            method_4264 as ((arg0: string, arg1: typeof arg3, arg2: typeof var2, arg3_2: typeof arg12, arg4: boolean) => string[]) &
                typeof method_4264
        )(arg0, arg3, var2, arg12, true);
        if (arg9 === undefined) {
            arg9 = Math.floor(arg5 / arg8);
            if (arg9 <= 0) {
                arg9 = 1;
            }
        }
        if (arg9 > 0 && var3.length > arg9) {
            var3 = var3.slice(0, arg9);
            var3[var3.length - 1] = method_4265(var3[var3.length - 1], arg4, arg12);
        }
        let var4 = 0;
        if (arg7 === TextAlignment.field_581 && var3.length === 1) {
            arg7 = TextAlignment.field_579;
        }
        if (arg7 === TextAlignment.field_578) {
            var4 = arg2 + var1.method_814();
        } else if (arg7 === TextAlignment.field_579) {
            var4 = arg2 + var1.method_814() + Math.floor((arg5 - var1.method_814() - var1.method_820() - (var3.length - 1) * arg8) / 2);
        } else if (arg7 === TextAlignment.field_580) {
            var4 = arg2 + arg5 - var1.method_820() - (var3.length - 1) * arg8;
        } else if (arg7 === TextAlignment.field_581) {
            let var5 = Math.floor((arg5 - var1.method_814() - var1.method_820() - (var3.length - 1) * arg8) / (var3.length + 1));
            if (var5 < 0) {
                var5 = 0;
            }
            var4 = arg2 + var1.method_814() + var5;
            arg8 += var5;
        }

        for (let var6 = 0; var6 < var3.length; var6++) {
            if (arg6 === TextAlignment.field_578) {
                method_4267(var3[var6], arg1, var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_579) {
                const var7 = (method_4261 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4261)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_4267(var3[var6], arg1 + Math.floor((arg4 - var7) / 2), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_580) {
                const var8 = (method_4261 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4261)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_4267(var3[var6], arg1 + (arg4 - var8), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_581) {
                if (var6 === var3.length - 1) {
                    field_4678.field_856 = 0;
                    method_4267(var3[var6], arg1, var4, arg3, arg12, undefined);
                } else {
                    const var9 = (method_4261 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4261)(
                        var3[var6],
                        arg3,
                        arg12
                    );
                    field_4678.field_856 = method_4263(var3[var6], var9, arg4);
                    method_4267(var3[var6], arg1, var4, arg3, arg12, undefined);
                }
            } else {
                throw new Error('1098 ');
            }

            var4 += arg8;
        }
    }

    // 789 obf: bootstrap.tg._okd
    static method_826(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 789 obf: bootstrap._xw
            method_813: () => unknown;

            // 789 obf: bootstrap._inx
            method_815: () => unknown;

            // 789 obf: bootstrap._inw
            method_816: (arg0: number) => unknown;

            // 789 obf: bootstrap._iny
            method_817: (arg0: number, arg1: number) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };

            // 789 obf: bootstrap._ioa
            method_818: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            field_855: {
                method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown };
                method_249: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9: unknown,
        arg10: {
            // 789 obf: bootstrap.x
            x: number[];
            // 789 obf: bootstrap.y
            y: number[];
        }
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4266(arg6, arg7);
        if (arg5 === TextAlignment.field_578) {
            method_4267(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 789 obf: bootstrap._xw
                    method_813: () =>
                        | {
                              method_819: () => number;
                              method_822: (arg0: number, arg1: number) => number;
                              method_821: (arg0: number) => number;
                          }
                        | { method_814: () => number };

                    // 789 obf: bootstrap._inx
                    method_815: () => unknown;

                    // 789 obf: bootstrap._inw
                    method_816: (arg0: number) => unknown;

                    // 789 obf: bootstrap._iny
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };

                    // 789 obf: bootstrap._ioa
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_579) {
            const var1: unknown = arg3.method_813();
            const var2 = (method_4261 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4261)(
                arg0,
                arg3,
                arg8
            );
            method_4267(
                arg0,
                arg1 - Math.floor(var2 / 2),
                arg2,
                arg3 as {
                    // 789 obf: bootstrap._xw
                    method_813: () =>
                        | {
                              method_819: () => number;
                              method_822: (arg0: number, arg1: number) => number;
                              method_821: (arg0: number) => number;
                          }
                        | { method_814: () => number };

                    // 789 obf: bootstrap._inx
                    method_815: () => unknown;

                    // 789 obf: bootstrap._inw
                    method_816: (arg0: number) => unknown;

                    // 789 obf: bootstrap._iny
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };

                    // 789 obf: bootstrap._ioa
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_580) {
            const var3: unknown = arg3.method_813();
            const var4 = (method_4261 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4261)(
                arg0,
                arg3,
                arg8
            );
            method_4267(
                arg0,
                arg1 - var4,
                arg2,
                arg3 as {
                    // 789 obf: bootstrap._xw
                    method_813: () =>
                        | {
                              method_819: () => number;
                              method_822: (arg0: number, arg1: number) => number;
                              method_821: (arg0: number) => number;
                          }
                        | { method_814: () => number };

                    // 789 obf: bootstrap._inx
                    method_815: () => unknown;

                    // 789 obf: bootstrap._inw
                    method_816: (arg0: number) => unknown;

                    // 789 obf: bootstrap._iny
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };

                    // 789 obf: bootstrap._ioa
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_581) {
            const var5: unknown = arg3.method_813();
            const var6 = (method_4261 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4261)(
                arg0,
                arg3,
                arg8
            );
            field_4678.field_856 = method_4263(arg0, var6, arg4);
            method_4267(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 789 obf: bootstrap._xw
                    method_813: () =>
                        | {
                              method_819: () => number;
                              method_822: (arg0: number, arg1: number) => number;
                              method_821: (arg0: number) => number;
                          }
                        | { method_814: () => number };

                    // 789 obf: bootstrap._inx
                    method_815: () => unknown;

                    // 789 obf: bootstrap._inw
                    method_816: (arg0: number) => unknown;

                    // 789 obf: bootstrap._iny
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };

                    // 789 obf: bootstrap._ioa
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else {
            throw new Error('1099 ' + arg5);
        }
    }

    // 789 obf: bootstrap.tg._oke
    static readonly method_827: (
        arg0: string,
        arg1: {
            // 789 obf: bootstrap._xw
            method_813: () => { method_821: (arg0: number) => number; method_822: (arg0: number, arg1: number) => number };
        },
        arg2?: {
            field_855: {
                method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown };
                method_249: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ) => number = method_4261;

    // 789 obf: bootstrap.tg._okf
    // 789 obf: bootstrap.tg.z
    static method_828(
        arg0: string,
        arg1: number,
        arg2: {
            // 789 obf: bootstrap._xw
            method_813: () => { method_821: (arg0: number) => number; method_822: (arg0: number, arg1: number) => number };
        },
        arg3: { field_855: { method_824: () => { method_237: unknown; method_195: unknown }; method_249: () => unknown }; width: number }[]
    ): number {
        return method_4264(arg0, arg2, arg1, arg3, true).length;
    }

    // 789 obf: bootstrap.tg._okh
    // 789 obf: bootstrap.tg.y
    static method_829(
        arg0: string,
        arg1: number | undefined,
        arg2: number,
        arg3: {
            // 789 obf: bootstrap._xw
            method_813: () => class_70;
        },
        arg4: { field_855: { method_824: () => { method_237: unknown; method_195: unknown }; method_249: () => unknown }; width: number }[]
    ): number {
        const var1 = arg3.method_813();
        if (arg2 === 0) {
            arg2 = var1.method_819();
        }
        const var2 = (
            method_4264 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg4, arg4_2: boolean) => string[]) &
                typeof method_4264
        )(arg0, arg3, arg1, arg4, true).length;
        const var3 = (var2 - 1) * arg2;
        return var1.method_814() + var3 + var1.method_820();
    }

    // 789 obf: bootstrap.tg._okj
    // 789 obf: bootstrap.tg.v
    static method_830(
        arg0: string,
        arg1: number | undefined,
        arg2: {
            // 789 obf: bootstrap._xw
            method_813: () => { method_821: (arg0: number) => number; method_822: (arg0: number, arg1: number) => number };
        },
        arg3: {
            field_855: {
                method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown };
                method_249: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = method_4264(arg0, arg2, arg1, arg3, true);
        let var2 = 0;
        for (let var3 = 0; var3 < var1.length; var3++) {
            const var4 = method_4261(var1[var3], arg2, arg3);
            if (var4 > var2) {
                var2 = var4;
            }
        }
        return var2;
    }

    // 789 obf: bootstrap.tg._okk
    // 789 obf: bootstrap.tg.t
    static method_831(arg0: string): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charCodeAt(var2);
            if (var3 === field_4680) {
                var1 += '<lt>';
            } else if (var3 === field_4681) {
                var1 += '<gt>';
            } else {
                var1 += arg0.charAt(var2);
            }
        }
        return var1;
    }

    // 789 obf: bootstrap.tg._oks
    // 789 obf: bootstrap.tg.k
    static method_832(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 789 obf: bootstrap._xw
            method_813: () => class_70;
        },
        arg4: number,
        arg5: {
            field_855: {
                method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown };
                method_249: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number[] | undefined {
        const var1 = arg3.method_813();
        if (arg4 <= 0) {
            return [0, var1.method_814() + arg2];
        }
        if (arg4 > arg0.length) {
            arg4 = arg0.length;
        }
        if (arg2 === 0) {
            arg2 = var1.method_819();
        }
        const var2 = (
            method_4264 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg5, arg4: boolean) => string[]) &
                typeof method_4264
        )(arg0, arg3, arg1, arg5, false);
        const var3 = var2.length;
        let var4 = 0;
        let var5 = 0;
        while (var5 < var3) {
            const var6 = var2[var5].length;
            if (var6 + var4 > arg4 || (var5 === var3 - 1 && arg4 === arg0.length)) {
                let var7 = arg0.substring(var4, arg4);
                if ((var7 as string & { method_38(value: string): boolean }).method_38('<br>')) {
                    var7 = '';
                    var4 += var6;
                    var5++;
                }
                const var8 = (method_4261 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg5) => number) & typeof method_4261)(
                    var7,
                    arg3,
                    arg5
                );
                const var9 = var1.method_814() + var5 * arg2;
                return [var8, var9];
            }
            var4 += var6;
            var5++;
        }
    }

    // 789 obf: bootstrap.tg._oku
    // 789 obf: bootstrap.tg.j
    static method_833(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 789 obf: bootstrap._xw
            method_813: () => { method_819: () => number };
        },
        arg4: number,
        arg5: number,
        arg6: {
            field_855: {
                method_824: () => { method_237: (arg0: unknown) => unknown; method_195: () => unknown };
                method_249: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = arg3.method_813();
        if (arg2 === 0) {
            arg2 = var1.method_819();
        }
        const var2 = (
            method_4264 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg6, arg4: boolean) => string[]) &
                typeof method_4264
        )(arg0, arg3, arg1, arg6, true);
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
            var7 = (method_4261 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg6) => number) & typeof method_4261)(
                var4.substring(0, ++var5),
                arg3,
                arg6
            );
        }
        if (var5 == var4.length && (var4 as string & { method_38(value: string): boolean }).method_38('<br>')) {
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
