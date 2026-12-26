import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_130 } from '../../../unidentified/class_130';
import type { class_65 } from '../../../unidentified/class_65';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { TextAlignment } from './TextAlignment';

// 783 obf: bootstrap.bjr.h
let method_4191: (
    arg0: string,
    arg1: {
        // 783 obf: bootstrap._yi
        method_772: () => { method_780: (arg0: number) => number; method_781: (arg0: number, arg1: number) => number };
    },
    arg2?: {
        field_970: { method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown }; method_784: () => unknown };
        width: number;
        height: number;
    }[]
) => number;
// 783 obf: bootstrap.bjr.a
let method_4192: (arg0: string) => number;
// 783 obf: bootstrap.bjr.H
let method_4193: (arg0: string, arg1: number, arg2: number) => number;
// 783 obf: bootstrap.bjr.i
let method_4194: (
    arg0: string,
    arg1: {
        // 783 obf: bootstrap._yi
        method_772: () => { method_780: (arg0: number) => number; method_781: (arg0: number, arg1: number) => number };
    },
    arg2: unknown,
    arg3: { field_970: { method_783: () => { method_755: unknown; method_749: unknown }; method_784: () => unknown }; width: number }[],
    arg4: boolean
) => string[];
// 783 obf: bootstrap.bjr.v
let method_4195: (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_970: { method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown }; method_784: () => unknown };
        width: number;
        height: number;
    }[]
) => string;
// 783 obf: bootstrap.bjr.u
let field_4550: {
    // 783 obf: bootstrap._odi
    field_971: number;
    // 783 obf: bootstrap._ody
    field_972: number;
    // 783 obf: bootstrap._oea
    field_973: number;
    // 783 obf: bootstrap._bpf
    materialRgba: number;
    // 783 obf: bootstrap._oeb
    field_974: number;
    // 783 obf: bootstrap._oec
    field_975: number;
    // 783 obf: bootstrap._oee
    field_976: number;
};
// 783 obf: bootstrap.bjr.D
let method_4196: (arg0: number, arg1: number) => void;
// 783 obf: bootstrap.bjr.C
let method_4197: (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3: {
        // 783 obf: bootstrap._yi
        method_772: () =>
            | { method_778: () => number; method_781: (arg0: number, arg1: number) => number; method_780: (arg0: number) => number }
            | { method_773: () => number };

        // 783 obf: bootstrap._ilu
        method_774: () => unknown;

        // 783 obf: bootstrap._ilt
        method_775: (arg0: number) => unknown;

        // 783 obf: bootstrap._ilv
        method_776: (arg0: number, arg1: number) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };

        // 783 obf: bootstrap._ilw
        method_777: (arg0: number) => { left: number; top: number };
    },
    arg4?: {
        field_970: { method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown }; method_784: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?: {
        // 783 obf: bootstrap.x
        x: number[];
        // 783 obf: bootstrap.y
        y: number[];
    }
) => void;

// 783 obf: bootstrap.bjr.e
let field_4551: {
    // 783 obf: bootstrap._lhc
    method_769: (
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

    // 783 obf: bootstrap._lhg
    method_770: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;

    // 783 obf: bootstrap._lhi
    method_771: (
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
// 783 obf: bootstrap.bjr.y
const field_4552 = '<'.charCodeAt(0);
// 783 obf: bootstrap.bjr.x
const field_4553 = '>'.charCodeAt(0);
// 783 obf: bootstrap.bjr.f
const field_4554 = ' '.charCodeAt(0);
// 783 obf: bootstrap.bjr.r
const field_4555 = '\xA0'.charCodeAt(0);
// 783 obf: bootstrap.bjr.s
const field_4556 = '­'.charCodeAt(0);
// 783 obf: bootstrap.bjr.q
const field_4557 = '×'.charCodeAt(0);
// 783 obf: bootstrap.bjr.G
const field_4558 = '€'.charCodeAt(0);
// 783 obf: bootstrap.bjr.t
const field_4559 = '©'.charCodeAt(0);
// 783 obf: bootstrap.bjr.E
const field_4560 = '®'.charCodeAt(0);
// 783 obf: bootstrap.bjr.o
const field_4561 = '-'.charCodeAt(0);

// 783 obf: bootstrap.bjr.h
method_4191 = (
    arg0: string,
    arg1,
    arg2?: {
        field_970: { method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown }; method_784: () => unknown };
        width: number;
        height: number;
    }[]
): number => {
    const var1 = arg1.method_772();
    let var2 = -1;
    let var3 = -1;
    let var4 = 0;
    const var5 = arg0.length;
    for (let var6 = 0; var6 < var5; var6++) {
        let var7 = CP1252.method_441(arg0.charCodeAt(var6));
        if (var7 === field_4552) {
            var2 = var6;
            continue;
        }
        if (var7 === field_4553 && var2 != -1) {
            const var8 = arg0.substring(var2 + 1, var6);
            var2 = -1;
            var7 = method_4192(var8);
            if (var7 !== -1) {
            } else if (var8.substring(0, 4) === 'img=' && arg2 !== undefined && arg2 !== null) {
                const var9 = var8.substring(4);
                if (+var9 > arg2.length) {
                    continue;
                }
                const var10 = (arg2 as typeof arg2 & Record<string, unknown>)[var9];
                if (var10 === undefined || (var10 as typeof var10 & { field_970: unknown }).field_970 === undefined || (var10 as typeof var10 & { field_970: unknown }).field_970 === null) {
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
            var4 += var1.method_780(var7);
            var4 += var1.method_781(var7, var3);
            var3 = var7;
        }
    }
    return var4;
};

// 783 obf: bootstrap.bjr.a
method_4192 = (arg0: string): number => {
    let var1 = -1;
    if (arg0 === 'lt') {
        var1 = field_4552;
    } else if (arg0 === 'gt') {
        var1 = field_4553;
    } else if (arg0 === 'nbsp') {
        var1 = field_4555;
    } else if (arg0 === 'shy') {
        var1 = field_4556;
    } else if (arg0 === 'times') {
        var1 = field_4557;
    } else if (arg0 === 'euro') {
        var1 = field_4558;
    } else if (arg0 === 'copy') {
        var1 = field_4559;
    } else if (arg0 === 'reg') {
        var1 = field_4560;
    }

    return var1;
};

// 783 obf: bootstrap.bjr.H
method_4193 = (arg0: string, arg1: number, arg2: number) => {
    let var1 = 0;
    let var2 = false;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        const var4 = arg0.charCodeAt(var3);
        if (var4 === field_4552) {
            var2 = true;
        } else if (var4 === field_4553) {
            var2 = false;
        } else if (!var2 && var4 === field_4554) {
            var1++;
        }
    }
    if (var1 > 0) {
        return (arg2 - arg1) / var1;
    } else {
        return 0;
    }
};

// 783 obf: bootstrap.bjr.i
method_4194 = (
    arg0: string,
    arg1,
    arg2: unknown,
    arg3: { field_970: { method_783: () => { method_755: unknown; method_749: unknown }; method_784: () => unknown }; width: number }[],
    arg4: boolean
) => {
    let var1: number;

    const var2 = arg1.method_772();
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
        let var13 = CP1252.method_441(arg0.charCodeAt(var12));
        let var14 = 0;

        if (var13 === field_4552) {
            var8 = var12;
            continue;
        }
        if (var8 !== -1) {
            if (var13 !== field_4553) {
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
                var14 += var2.method_780(field_4552);
                var14 += var2.method_781(field_4552, var9);
                var9 = field_4552;
            } else if (var15 === 'gt') {
                var14 += var2.method_780(field_4553);
                var14 += var2.method_781(field_4553, var9);
                var9 = field_4553;
            } else if (var15 === 'nbsp') {
                var14 += var2.method_780(field_4555);
                var14 += var2.method_781(field_4555, var9);
                var9 = field_4555;
            } else if (var15 === 'shy') {
                var14 += var2.method_780(field_4556);
                var14 += var2.method_781(field_4556, var9);
                var9 = field_4556;
            } else if (var15 === 'times') {
                var14 += var2.method_780(field_4557);
                var14 += var2.method_781(field_4557, var9);
                var9 = field_4557;
            } else if (var15 === 'euro') {
                var14 += var2.method_780(field_4558);
                var14 += var2.method_781(field_4558, var9);
                var9 = field_4558;
            } else if (var15 === 'copy') {
                var14 += var2.method_780(field_4559);
                var14 += var2.method_781(field_4559, var9);
                var9 = field_4559;
            } else if (var15 === 'reg') {
                var14 += var2.method_780(field_4560);
                var14 += var2.method_781(field_4560, var9);
                var9 = field_4560;
            } else if (var15.substring(0, var15.length) === 'img=' && arg3 !== undefined && arg3 !== null) {
                const var16 = var15.substring(4);
                if (+var16 > arg3.length) {
                    continue;
                }
                const var17 = (arg3 as typeof arg3 & Record<string, unknown>)[var16];
                if (var17 === undefined || (var17 as typeof var17 & { field_970: unknown }).field_970 === undefined || (var17 as typeof var17 & { field_970: unknown }).field_970 === null) {
                    continue;
                }
                var14 += (var17 as typeof var17 & { width: number }).width;
                var9 = -1;
            }

            var13 = -1;
        } else {
            var1 = var12;
            var14 += var2.method_780(var13);
            var14 += var2.method_781(var13, var9);
            var9 = var13;
        }
        if (var14 > 0) {
            var3 += var14;
            if (arg2 !== undefined) {
                if (var13 === field_4554) {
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
                if (var13 === field_4561) {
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

// 783 obf: bootstrap.bjr.v
method_4195 = (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_970: { method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown }; method_784: () => unknown };
        width: number;
        height: number;
    }[]
): string => arg0;
// 783 obf: bootstrap.bjr.u
field_4550 = {} as {
    // 783 obf: bootstrap._odi
    field_971: number;
    // 783 obf: bootstrap._ody
    field_972: number;
    // 783 obf: bootstrap._oea
    field_973: number;
    // 783 obf: bootstrap._bpf
    materialRgba: number;
    // 783 obf: bootstrap._oeb
    field_974: number;
    // 783 obf: bootstrap._oec
    field_975: number;
    // 783 obf: bootstrap._oee
    field_976: number;
};

// 783 obf: bootstrap.bjr.D
method_4196 = (arg0: number, arg1: number): void => {
    field_4550.field_972 = -1;
    field_4550.field_973 = -1;
    field_4550.materialRgba = field_4550.field_974 = arg0;
    field_4550.field_971 = 0;
    if (arg1 === -1) {
        arg1 = 0;
    }
    field_4550.field_975 = field_4550.field_976 = arg1;
};

// 783 obf: bootstrap.bjr.m
const method_4202 = (arg0: string): void => {
    try {
        if (arg0.indexOf('col=') === 0) {
            field_4550.materialRgba = (field_4550.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === '/col') {
            field_4550.materialRgba = (field_4550.materialRgba & 255) | (field_4550.field_974 & 0xffffff00);
        } else if (arg0.indexOf('argb=') === 0) {
            const var1 = parseInt(arg0.substr(5), 16);
            field_4550.materialRgba = ((var1 & 0xffffff) << 8) | ((var1 & 0xff000000) >> 24);
        } else if (arg0 === '/argb') {
            field_4550.materialRgba = field_4550.field_974;
        } else if (arg0.indexOf('str=') === 0) {
            field_4550.field_972 = (field_4550.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === 'str') {
            field_4550.field_972 = (field_4550.materialRgba & 255) | 0x80000000;
        } else if (arg0 === '/str') {
            field_4550.field_972 = -1;
        } else if (arg0.indexOf('u=') === 0) {
            field_4550.field_973 = (field_4550.materialRgba & 255) | ((parseInt(arg0.substr(2), 16) & 0xffffff) << 8);
        } else if (arg0 === 'u') {
            field_4550.field_973 = field_4550.materialRgba & 255;
        } else if (arg0 === '/u') {
            field_4550.field_973 = -1;
        }

        if (arg0.toLowerCase() === 'shad=-1') {
            field_4550.field_975 = 0;
        } else if (arg0.indexOf('shad=') === 0) {
            field_4550.field_975 = (field_4550.materialRgba & 255) | ((parseInt(arg0.substr(5), 16) & 0xffffff) << 8);
        } else if (arg0 === 'shad') {
            field_4550.field_975 = field_4550.materialRgba & 255;
        } else if (arg0 === '/shad') {
            field_4550.field_975 = field_4550.field_976;
        }

        if (arg0 === 'br') {
            method_4196(field_4550.field_974, field_4550.field_976);
        }
    } catch ($ex) {}
};

// 783 obf: bootstrap.bjr.C
method_4197 = (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3,
    arg4?: {
        field_970: { method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown }; method_784: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?
): void => {
    const var1 = arg3.method_772();
    arg2 -= (var1 as typeof var1 & { method_778: () => number }).method_778();
    const var2 = arg3.method_774();
    let var3 = arg3.method_775(field_4550.materialRgba);
    let var4: unknown;
    if (field_4550.field_975 !== undefined) {
        var4 = arg3.method_775(field_4550.field_975);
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
        let var8 = CP1252.method_441(arg0.charCodeAt(var7));
        let var9 = arg1;
        let var10 = arg2;
        if (var8 === field_4552) {
            var5 = var7;
            continue;
        }
        if (var8 === field_4553 && var5 != -1) {
            const var11 = arg0.substring(var5 + 1, var7);
            var5 = -1;
            var8 = method_4192(var11);
            if (var8 !== -1) {
            } else if (var11.substring(0, 4) === 'img=' && arg4 !== null && arg4 !== undefined) {
                const var12 = var11.substring(4);
                if (+var12 > arg4.length) {
                    continue;
                }
                const var13 = (arg4 as typeof arg4 & Record<string, unknown>)[var12];
                if (var13 === undefined || (var13 as typeof var13 & { field_970: unknown }).field_970 === undefined || (var13 as typeof var13 & { field_970: unknown }).field_970 === null) {
                    continue;
                }
                if (arg5 !== undefined) {
                    var9 += arg5.x[var7];
                    var10 += arg5.y[var7];
                }
                const var14 = (var13 as typeof var13 & { field_970: { method_783: () => SpriteAtlasManager } }).field_970.method_783();
                const var15 = (var14 as { method_755: (arg0: unknown) => unknown }).method_755(
                    (var13 as typeof var13 & { field_970: { method_784: () => unknown } }).field_970.method_784()
                );
                field_4551.method_769(
                    var9,
                    var10 +
                        (
                            arg3.method_772() as (
                                | {
                                      method_778: () => number;
                                      method_781: (arg0: number, arg1: number) => number;
                                      method_780: (arg0: number) => number;
                                  }
                                | { method_773: () => number }
                            ) & { method_773: () => number }
                        ).method_773() -
                        (var13 as typeof var13 & { height: number }).height,
                    (var13 as typeof var13 & { width: number }).width,
                    (var13 as typeof var13 & { height: number }).height,
                    0xffffffff,
                    (var15 as { field_907: unknown }).field_907,
                    (var15 as { field_908: unknown }).field_908,
                    (var15 as { field_909: unknown }).field_909,
                    (var15 as { field_910: unknown }).field_910,
                    var14.method_749(),
                    false
                );
                arg1 += (var13 as typeof var13 & { width: number }).width;
                continue;
            } else {
                method_4202(var11);
                var3 = arg3.method_775(field_4550.materialRgba);
                if (field_4550.field_975 !== undefined) {
                    var4 = arg3.method_775(field_4550.field_975);
                }
                continue;
            }
        }
        if (var5 === -1) {
            const var16 = (var1 as typeof var1 & { method_781: (arg0: number, arg1: number) => number }).method_781(var8, var6);
            arg1 += var16;
            var9 += var16;
            if (arg5 !== undefined) {
                var9 += arg5.x[var7];
                var10 += arg5.y[var7];
            }
            if (var8 !== field_4554) {
                if (field_4550.field_975 !== undefined) {
                    (
                        method_4203 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3_2: number,
                            arg4: typeof arg3,
                            arg5: typeof var4
                        ) => void) &
                            typeof method_4203
                    )(var8, var9 + 1, var10 + 1, field_4550.field_975, arg3, var4);
                }
                (
                    method_4203 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3_2: number,
                        arg4: typeof arg3,
                        arg5: typeof var3
                    ) => void) &
                        typeof method_4203
                )(var8, var9, var10, field_4550.materialRgba, arg3, var3);
            } else if (field_4550.field_971 > 0) {
                arg1 += field_4550.field_971;
            }

            const var17 = (var1 as typeof var1 & { method_780: (arg0: number) => number }).method_780(var8);
            if (field_4550.field_972 !== -1) {
                field_4551.method_770(
                    var9,
                    var10 + Math.floor((var1 as typeof var1 & { method_778: () => number }).method_778() * 0.6),
                    var17,
                    1,
                    field_4550.field_972,
                    (field_4550.field_972 & 255) !== 255
                );
            }
            if (field_4550.field_973 !== -1) {
                field_4551.method_770(
                    var9,
                    var10 + (var1 as typeof var1 & { method_778: () => number }).method_778() + 1,
                    var17,
                    1,
                    field_4550.field_973,
                    (field_4550.field_973 & 255) !== 255
                );
            }
            arg1 += var17;
            var6 = var8;
        }
    }
};

// 783 obf: bootstrap.bjr.F
const method_4203 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: {
        method_776: (arg0: number, arg1: number) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
        method_777: (arg0: number) => { left: number; top: number };
        method_774: () => number;
    },
    arg5: unknown
): void => {
    const var1 = arg4.method_776(arg3, arg0);
    const var2 = arg4.method_777(arg0);
    const var3 = arg4.method_774();
    field_4551.method_771(
        arg1 + var2.left,
        arg2 + var2.top,
        arg1 + var2.left + var3,
        arg2 + var2.top + var3,
        arg3,
        var1.field_907,
        var1.field_908,
        var1.field_909,
        var1.field_910,
        arg5,
        false
    );
};

// 783 obf: bootstrap.bjr.z
// 783 obf: bootstrap.bjr
export class FontRenderer {
    private constructor() {}

    // 783 obf: bootstrap.bjr._bg
    static method_1(arg0: class_130): void {
        field_4551 = arg0;
    }

    // 783 obf: bootstrap.bjr._odk
    static method_782(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 783 obf: bootstrap._yi
            method_772: () => { method_773: () => number };

            // 783 obf: bootstrap._ilu
            method_774: () => unknown;

            // 783 obf: bootstrap._ilt
            method_775: (arg0: number) => unknown;

            // 783 obf: bootstrap._ilv
            method_776: (arg0: number, arg1: number) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };

            // 783 obf: bootstrap._ilw
            method_777: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7?: number,
        arg8?: {
            field_970: {
                method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown };
                method_784: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4196(arg6, arg7!);
        arg2 += arg3.method_772().method_773();
        if (arg5 === TextAlignment.field_966) {
            method_4197(arg0, arg1, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_967) {
            const var1 = (method_4191 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4191)(
                arg0,
                arg3,
                arg8
            );
            method_4197(arg0, arg1 - Math.floor(var1 / 2), arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_968) {
            const var2 = (method_4191 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4191)(
                arg0,
                arg3,
                arg8
            );
            method_4197(arg0, arg1 - var2, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_969) {
            const var3 = (method_4191 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4191)(
                arg0,
                arg3,
                arg8
            );
            field_4550.field_971 = method_4193(arg0, var3, arg4);
            method_4197(arg0, arg1, arg2, arg3, arg8, undefined);
        } else {
            throw new Error('1557 ' + arg5);
        }
    }

    // 783 obf: bootstrap.bjr._odo
    static method_785(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 783 obf: bootstrap._yi
            method_772: () => class_65;

            // 783 obf: bootstrap._ilu
            method_774: () => unknown;

            // 783 obf: bootstrap._ilt
            method_775: (arg0: number) => unknown;

            // 783 obf: bootstrap._ilv
            method_776: (arg0: number, arg1: number) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };

            // 783 obf: bootstrap._ilw
            method_777: (arg0: number) => { left: number; top: number };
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
            field_970: {
                method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown };
                method_784: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg13?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4196(arg10, arg11);
        const var1 = arg3.method_772();
        if (arg8 === 0) {
            arg8 = var1.method_778();
        }
        let var2: number | undefined;
        if (arg5 < var1.method_773() + var1.method_779() + arg8 && arg5 < arg8 + arg8) {
            var2 = undefined;
        } else {
            var2 = arg4;
        }
        let var3 = (
            method_4194 as ((arg0: string, arg1: typeof arg3, arg2: typeof var2, arg3_2: typeof arg12, arg4: boolean) => string[]) &
                typeof method_4194
        )(arg0, arg3, var2, arg12, true);
        if (arg9 === undefined) {
            arg9 = Math.floor(arg5 / arg8);
            if (arg9 <= 0) {
                arg9 = 1;
            }
        }
        if (arg9 > 0 && var3.length > arg9) {
            var3 = var3.slice(0, arg9);
            var3[var3.length - 1] = method_4195(var3[var3.length - 1], arg4, arg12);
        }
        let var4 = 0;
        if (arg7 === TextAlignment.field_969 && var3.length === 1) {
            arg7 = TextAlignment.field_967;
        }
        if (arg7 === TextAlignment.field_966) {
            var4 = arg2 + var1.method_773();
        } else if (arg7 === TextAlignment.field_967) {
            var4 = arg2 + var1.method_773() + Math.floor((arg5 - var1.method_773() - var1.method_779() - (var3.length - 1) * arg8) / 2);
        } else if (arg7 === TextAlignment.field_968) {
            var4 = arg2 + arg5 - var1.method_779() - (var3.length - 1) * arg8;
        } else if (arg7 === TextAlignment.field_969) {
            let var5 = Math.floor((arg5 - var1.method_773() - var1.method_779() - (var3.length - 1) * arg8) / (var3.length + 1));
            if (var5 < 0) {
                var5 = 0;
            }
            var4 = arg2 + var1.method_773() + var5;
            arg8 += var5;
        }

        for (let var6 = 0; var6 < var3.length; var6++) {
            if (arg6 === TextAlignment.field_966) {
                method_4197(var3[var6], arg1, var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_967) {
                const var7 = (method_4191 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4191)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_4197(var3[var6], arg1 + Math.floor((arg4 - var7) / 2), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_968) {
                const var8 = (method_4191 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4191)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_4197(var3[var6], arg1 + (arg4 - var8), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_969) {
                if (var6 === var3.length - 1) {
                    field_4550.field_971 = 0;
                    method_4197(var3[var6], arg1, var4, arg3, arg12, undefined);
                } else {
                    const var9 = (method_4191 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4191)(
                        var3[var6],
                        arg3,
                        arg12
                    );
                    field_4550.field_971 = method_4193(var3[var6], var9, arg4);
                    method_4197(var3[var6], arg1, var4, arg3, arg12, undefined);
                }
            } else {
                throw new Error('1558 ');
            }

            var4 += arg8;
        }
    }

    // 783 obf: bootstrap.bjr._odp
    static method_786(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 783 obf: bootstrap._yi
            method_772: () => unknown;

            // 783 obf: bootstrap._ilu
            method_774: () => unknown;

            // 783 obf: bootstrap._ilt
            method_775: (arg0: number) => unknown;

            // 783 obf: bootstrap._ilv
            method_776: (arg0: number, arg1: number) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };

            // 783 obf: bootstrap._ilw
            method_777: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            field_970: {
                method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown };
                method_784: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9: unknown,
        arg10: {
            // 783 obf: bootstrap.x
            x: number[];
            // 783 obf: bootstrap.y
            y: number[];
        }
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4196(arg6, arg7);
        if (arg5 === TextAlignment.field_966) {
            method_4197(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 783 obf: bootstrap._yi
                    method_772: () =>
                        | {
                              method_778: () => number;
                              method_781: (arg0: number, arg1: number) => number;
                              method_780: (arg0: number) => number;
                          }
                        | { method_773: () => number };

                    // 783 obf: bootstrap._ilu
                    method_774: () => unknown;

                    // 783 obf: bootstrap._ilt
                    method_775: (arg0: number) => unknown;

                    // 783 obf: bootstrap._ilv
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };

                    // 783 obf: bootstrap._ilw
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_967) {
            const var1: unknown = arg3.method_772();
            const var2 = (method_4191 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4191)(
                arg0,
                arg3,
                arg8
            );
            method_4197(
                arg0,
                arg1 - Math.floor(var2 / 2),
                arg2,
                arg3 as {
                    // 783 obf: bootstrap._yi
                    method_772: () =>
                        | {
                              method_778: () => number;
                              method_781: (arg0: number, arg1: number) => number;
                              method_780: (arg0: number) => number;
                          }
                        | { method_773: () => number };

                    // 783 obf: bootstrap._ilu
                    method_774: () => unknown;

                    // 783 obf: bootstrap._ilt
                    method_775: (arg0: number) => unknown;

                    // 783 obf: bootstrap._ilv
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };

                    // 783 obf: bootstrap._ilw
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_968) {
            const var3: unknown = arg3.method_772();
            const var4 = (method_4191 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4191)(
                arg0,
                arg3,
                arg8
            );
            method_4197(
                arg0,
                arg1 - var4,
                arg2,
                arg3 as {
                    // 783 obf: bootstrap._yi
                    method_772: () =>
                        | {
                              method_778: () => number;
                              method_781: (arg0: number, arg1: number) => number;
                              method_780: (arg0: number) => number;
                          }
                        | { method_773: () => number };

                    // 783 obf: bootstrap._ilu
                    method_774: () => unknown;

                    // 783 obf: bootstrap._ilt
                    method_775: (arg0: number) => unknown;

                    // 783 obf: bootstrap._ilv
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };

                    // 783 obf: bootstrap._ilw
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_969) {
            const var5: unknown = arg3.method_772();
            const var6 = (method_4191 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4191)(
                arg0,
                arg3,
                arg8
            );
            field_4550.field_971 = method_4193(arg0, var6, arg4);
            method_4197(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 783 obf: bootstrap._yi
                    method_772: () =>
                        | {
                              method_778: () => number;
                              method_781: (arg0: number, arg1: number) => number;
                              method_780: (arg0: number) => number;
                          }
                        | { method_773: () => number };

                    // 783 obf: bootstrap._ilu
                    method_774: () => unknown;

                    // 783 obf: bootstrap._ilt
                    method_775: (arg0: number) => unknown;

                    // 783 obf: bootstrap._ilv
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };

                    // 783 obf: bootstrap._ilw
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else {
            throw new Error('1559 ' + arg5);
        }
    }

    // 783 obf: bootstrap.bjr._odr
    static readonly method_787: (
        arg0: string,
        arg1: {
            // 783 obf: bootstrap._yi
            method_772: () => { method_780: (arg0: number) => number; method_781: (arg0: number, arg1: number) => number };
        },
        arg2?: {
            field_970: {
                method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown };
                method_784: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ) => number = method_4191;

    // 783 obf: bootstrap.bjr._odt
    // 783 obf: bootstrap.bjr.g
    static method_788(
        arg0: string,
        arg1: number,
        arg2: {
            // 783 obf: bootstrap._yi
            method_772: () => { method_780: (arg0: number) => number; method_781: (arg0: number, arg1: number) => number };
        },
        arg3: { field_970: { method_783: () => { method_755: unknown; method_749: unknown }; method_784: () => unknown }; width: number }[]
    ): number {
        return method_4194(arg0, arg2, arg1, arg3, true).length;
    }

    // 783 obf: bootstrap.bjr._odu
    // 783 obf: bootstrap.bjr.d
    static method_789(
        arg0: string,
        arg1: number | undefined,
        arg2: number,
        arg3: {
            // 783 obf: bootstrap._yi
            method_772: () => class_65;
        },
        arg4: { field_970: { method_783: () => { method_755: unknown; method_749: unknown }; method_784: () => unknown }; width: number }[]
    ): number {
        const var1 = arg3.method_772();
        if (arg2 === 0) {
            arg2 = var1.method_778();
        }
        const var2 = (
            method_4194 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg4, arg4_2: boolean) => string[]) &
                typeof method_4194
        )(arg0, arg3, arg1, arg4, true).length;
        const var3 = (var2 - 1) * arg2;
        return var1.method_773() + var3 + var1.method_779();
    }

    // 783 obf: bootstrap.bjr._odv
    // 783 obf: bootstrap.bjr.c
    static method_790(
        arg0: string,
        arg1: number | undefined,
        arg2: {
            // 783 obf: bootstrap._yi
            method_772: () => { method_780: (arg0: number) => number; method_781: (arg0: number, arg1: number) => number };
        },
        arg3: {
            field_970: {
                method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown };
                method_784: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = method_4194(arg0, arg2, arg1, arg3, true);
        let var2 = 0;
        for (let var3 = 0; var3 < var1.length; var3++) {
            const var4 = method_4191(var1[var3], arg2, arg3);
            if (var4 > var2) {
                var2 = var4;
            }
        }
        return var2;
    }

    // 783 obf: bootstrap.bjr._odx
    // 783 obf: bootstrap.bjr.b
    static method_791(arg0: string): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charCodeAt(var2);
            if (var3 === field_4552) {
                var1 += '<lt>';
            } else if (var3 === field_4553) {
                var1 += '<gt>';
            } else {
                var1 += arg0.charAt(var2);
            }
        }
        return var1;
    }

    // 783 obf: bootstrap.bjr._oef
    // 783 obf: bootstrap.bjr.B
    static method_792(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 783 obf: bootstrap._yi
            method_772: () => class_65;
        },
        arg4: number,
        arg5: {
            field_970: {
                method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown };
                method_784: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number[] | undefined {
        const var1 = arg3.method_772();
        if (arg4 <= 0) {
            return [0, var1.method_773() + arg2];
        }
        if (arg4 > arg0.length) {
            arg4 = arg0.length;
        }
        if (arg2 === 0) {
            arg2 = var1.method_778();
        }
        const var2 = (
            method_4194 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg5, arg4: boolean) => string[]) &
                typeof method_4194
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
                const var8 = (method_4191 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg5) => number) & typeof method_4191)(
                    var7,
                    arg3,
                    arg5
                );
                const var9 = var1.method_773() + var5 * arg2;
                return [var8, var9];
            }
            var4 += var6;
            var5++;
        }
    }

    // 783 obf: bootstrap.bjr._oeg
    // 783 obf: bootstrap.bjr.A
    static method_793(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 783 obf: bootstrap._yi
            method_772: () => { method_778: () => number };
        },
        arg4: number,
        arg5: number,
        arg6: {
            field_970: {
                method_783: () => { method_755: (arg0: unknown) => unknown; method_749: () => unknown };
                method_784: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = arg3.method_772();
        if (arg2 === 0) {
            arg2 = var1.method_778();
        }
        const var2 = (
            method_4194 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg6, arg4: boolean) => string[]) &
                typeof method_4194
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
            var7 = (method_4191 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg6) => number) & typeof method_4191)(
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
