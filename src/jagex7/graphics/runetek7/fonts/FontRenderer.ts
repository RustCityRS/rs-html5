import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_84 } from '../../../unidentified/class_84';
import type { class_122 } from '../../../unidentified/class_122';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { TextAlignment } from './TextAlignment';

// 855 obf: bootstrap.bbb.B
let method_4462: (
    arg0: string,
    arg1: {
        // 855 obf: bootstrap._yl
        method_1177: () => { method_1185: (arg0: number) => number; method_1186: (arg0: number, arg1: number) => number };
    },
    arg2?: {
        field_1323: { method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown }; method_204: () => unknown };
        width: number;
        height: number;
    }[]
) => number;
// 855 obf: bootstrap.bbb.a
let method_4463: (arg0: string) => number;
// 855 obf: bootstrap.bbb.J
let method_4464: (arg0: string, arg1: number, arg2: number) => number;
// 855 obf: bootstrap.bbb.d
let method_4465: (
    arg0: string,
    arg1: {
        // 855 obf: bootstrap._yl
        method_1177: () => { method_1185: (arg0: number) => number; method_1186: (arg0: number, arg1: number) => number };
    },
    arg2: unknown,
    arg3: { field_1323: { method_491: () => { method_120: unknown; method_114: unknown }; method_204: () => unknown }; width: number }[],
    arg4: boolean
) => string[];
// 855 obf: bootstrap.bbb.o
let method_4466: (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_1323: { method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown }; method_204: () => unknown };
        width: number;
        height: number;
    }[]
) => string;
// 855 obf: bootstrap.bbb.n
let field_5187: {
    // 855 obf: bootstrap._oze
    field_1595: number;
    // 855 obf: bootstrap._ozt
    field_1596: number;
    // 855 obf: bootstrap._ozu
    field_1597: number;
    // 855 obf: bootstrap._bpn
    materialRgba: number;
    // 855 obf: bootstrap._ozv
    field_1598: number;
    // 855 obf: bootstrap._ozw
    field_1599: number;
    // 855 obf: bootstrap._ozy
    field_1600: number;
};
// 855 obf: bootstrap.bbb.E
let method_4467: (arg0: number, arg1: number) => void;
// 855 obf: bootstrap.bbb.A
let method_4468: (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3: {
        // 855 obf: bootstrap._yl
        method_1177: () =>
            | { method_1183: () => number; method_1186: (arg0: number, arg1: number) => number; method_1185: (arg0: number) => number }
            | { method_1178: () => number };

        // 855 obf: bootstrap._iwm
        method_1179: () => unknown;

        // 855 obf: bootstrap._iwk
        method_1180: (arg0: number) => unknown;

        // 855 obf: bootstrap._iwn
        method_1181: (arg0: number, arg1: number) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };

        // 855 obf: bootstrap._iwp
        method_1182: (arg0: number) => { left: number; top: number };
    },
    arg4?: {
        field_1323: { method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown }; method_204: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?: {
        // 855 obf: bootstrap.x
        x: number[];
        // 855 obf: bootstrap.y
        y: number[];
    }
) => void;

// 855 obf: bootstrap.bbb.j
let field_5188: {
    // 855 obf: bootstrap._lve
    method_473: (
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

    // 855 obf: bootstrap._lvh
    method_476: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;

    // 855 obf: bootstrap._lvi
    method_478: (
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
// 855 obf: bootstrap.bbb.t
const field_5189 = '<'.charCodeAt(0);
// 855 obf: bootstrap.bbb.q
const field_5190 = '>'.charCodeAt(0);
// 855 obf: bootstrap.bbb.c
const field_5191 = ' '.charCodeAt(0);
// 855 obf: bootstrap.bbb.h
const field_5192 = '\xA0'.charCodeAt(0);
// 855 obf: bootstrap.bbb.i
const field_5193 = '­'.charCodeAt(0);
// 855 obf: bootstrap.bbb.g
const field_5194 = '×'.charCodeAt(0);
// 855 obf: bootstrap.bbb.I
const field_5195 = '€'.charCodeAt(0);
// 855 obf: bootstrap.bbb.m
const field_5196 = '©'.charCodeAt(0);
// 855 obf: bootstrap.bbb.F
const field_5197 = '®'.charCodeAt(0);
// 855 obf: bootstrap.bbb.e
const field_5198 = '-'.charCodeAt(0);

// 855 obf: bootstrap.bbb.B
method_4462 = (
    arg0: string,
    arg1,
    arg2?: {
        field_1323: { method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown }; method_204: () => unknown };
        width: number;
        height: number;
    }[]
): number => {
    const var1 = arg1.method_1177();
    let var2 = -1;
    let var3 = -1;
    let var4 = 0;
    const var5 = arg0.length;
    for (let var6 = 0; var6 < var5; var6++) {
        let var7 = CP1252.method_622(arg0.charCodeAt(var6));
        if (var7 === field_5189) {
            var2 = var6;
            continue;
        }
        if (var7 === field_5190 && var2 != -1) {
            const var8 = arg0.substring(var2 + 1, var6);
            var2 = -1;
            var7 = method_4463(var8);
            if (var7 !== -1) {
            } else if (var8.substring(0, 4) === 'img=' && arg2 !== undefined && arg2 !== null) {
                const var9 = var8.substring(4);
                if (+var9 > arg2.length) {
                    continue;
                }
                const var10 = (arg2 as typeof arg2 & Record<string, unknown>)[var9];
                if (var10 === undefined || (var10 as typeof var10 & { field_1323: unknown }).field_1323 === undefined || (var10 as typeof var10 & { field_1323: unknown }).field_1323 === null) {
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
            var4 += var1.method_1185(var7);
            var4 += var1.method_1186(var7, var3);
            var3 = var7;
        }
    }
    return var4;
};

// 855 obf: bootstrap.bbb.a
method_4463 = (arg0: string): number => {
    let var1 = -1;
    if (arg0 === 'lt') {
        var1 = field_5189;
    } else if (arg0 === 'gt') {
        var1 = field_5190;
    } else if (arg0 === 'nbsp') {
        var1 = field_5192;
    } else if (arg0 === 'shy') {
        var1 = field_5193;
    } else if (arg0 === 'times') {
        var1 = field_5194;
    } else if (arg0 === 'euro') {
        var1 = field_5195;
    } else if (arg0 === 'copy') {
        var1 = field_5196;
    } else if (arg0 === 'reg') {
        var1 = field_5197;
    }

    return var1;
};

// 855 obf: bootstrap.bbb.J
method_4464 = (arg0: string, arg1: number, arg2: number) => {
    let var1 = 0;
    let var2 = false;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        const var4 = arg0.charCodeAt(var3);
        if (var4 === field_5189) {
            var2 = true;
        } else if (var4 === field_5190) {
            var2 = false;
        } else if (!var2 && var4 === field_5191) {
            var1++;
        }
    }
    if (var1 > 0) {
        return (arg2 - arg1) / var1;
    } else {
        return 0;
    }
};

// 855 obf: bootstrap.bbb.d
method_4465 = (
    arg0: string,
    arg1,
    arg2: unknown,
    arg3: { field_1323: { method_491: () => { method_120: unknown; method_114: unknown }; method_204: () => unknown }; width: number }[],
    arg4: boolean
) => {
    let var1: number;

    const var2 = arg1.method_1177();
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
        let var13 = CP1252.method_622(arg0.charCodeAt(var12));
        let var14 = 0;

        if (var13 === field_5189) {
            var8 = var12;
            continue;
        }
        if (var8 !== -1) {
            if (var13 !== field_5190) {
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
                var14 += var2.method_1185(field_5189);
                var14 += var2.method_1186(field_5189, var9);
                var9 = field_5189;
            } else if (var15 === 'gt') {
                var14 += var2.method_1185(field_5190);
                var14 += var2.method_1186(field_5190, var9);
                var9 = field_5190;
            } else if (var15 === 'nbsp') {
                var14 += var2.method_1185(field_5192);
                var14 += var2.method_1186(field_5192, var9);
                var9 = field_5192;
            } else if (var15 === 'shy') {
                var14 += var2.method_1185(field_5193);
                var14 += var2.method_1186(field_5193, var9);
                var9 = field_5193;
            } else if (var15 === 'times') {
                var14 += var2.method_1185(field_5194);
                var14 += var2.method_1186(field_5194, var9);
                var9 = field_5194;
            } else if (var15 === 'euro') {
                var14 += var2.method_1185(field_5195);
                var14 += var2.method_1186(field_5195, var9);
                var9 = field_5195;
            } else if (var15 === 'copy') {
                var14 += var2.method_1185(field_5196);
                var14 += var2.method_1186(field_5196, var9);
                var9 = field_5196;
            } else if (var15 === 'reg') {
                var14 += var2.method_1185(field_5197);
                var14 += var2.method_1186(field_5197, var9);
                var9 = field_5197;
            } else if (var15.substring(0, var15.length) === 'img=' && arg3 !== undefined && arg3 !== null) {
                const var16 = var15.substring(4);
                if (+var16 > arg3.length) {
                    continue;
                }
                const var17 = (arg3 as typeof arg3 & Record<string, unknown>)[var16];
                if (var17 === undefined || (var17 as typeof var17 & { field_1323: unknown }).field_1323 === undefined || (var17 as typeof var17 & { field_1323: unknown }).field_1323 === null) {
                    continue;
                }
                var14 += (var17 as typeof var17 & { width: number }).width;
                var9 = -1;
            }

            var13 = -1;
        } else {
            var1 = var12;
            var14 += var2.method_1185(var13);
            var14 += var2.method_1186(var13, var9);
            var9 = var13;
        }
        if (var14 > 0) {
            var3 += var14;
            if (arg2 !== undefined) {
                if (var13 === field_5191) {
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
                if (var13 === field_5198) {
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

// 855 obf: bootstrap.bbb.o
method_4466 = (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_1323: { method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown }; method_204: () => unknown };
        width: number;
        height: number;
    }[]
): string => arg0;
// 855 obf: bootstrap.bbb.n
field_5187 = {} as {
    // 855 obf: bootstrap._oze
    field_1595: number;
    // 855 obf: bootstrap._ozt
    field_1596: number;
    // 855 obf: bootstrap._ozu
    field_1597: number;
    // 855 obf: bootstrap._bpn
    materialRgba: number;
    // 855 obf: bootstrap._ozv
    field_1598: number;
    // 855 obf: bootstrap._ozw
    field_1599: number;
    // 855 obf: bootstrap._ozy
    field_1600: number;
};

// 855 obf: bootstrap.bbb.E
method_4467 = (arg0: number, arg1: number): void => {
    field_5187.field_1596 = -1;
    field_5187.field_1597 = -1;
    field_5187.materialRgba = field_5187.field_1598 = arg0;
    field_5187.field_1595 = 0;
    if (arg1 === -1) {
        arg1 = 0;
    }
    field_5187.field_1599 = field_5187.field_1600 = arg1;
};

// 855 obf: bootstrap.bbb.r
const method_4474 = (arg0: string): void => {
    try {
        if (arg0.indexOf('col=') === 0) {
            field_5187.materialRgba = (field_5187.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === '/col') {
            field_5187.materialRgba = (field_5187.materialRgba & 255) | (field_5187.field_1598 & 0xffffff00);
        } else if (arg0.indexOf('argb=') === 0) {
            const var1 = parseInt(arg0.substr(5), 16);
            field_5187.materialRgba = ((var1 & 0xffffff) << 8) | ((var1 & 0xff000000) >> 24);
        } else if (arg0 === '/argb') {
            field_5187.materialRgba = field_5187.field_1598;
        } else if (arg0.indexOf('str=') === 0) {
            field_5187.field_1596 = (field_5187.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === 'str') {
            field_5187.field_1596 = (field_5187.materialRgba & 255) | 0x80000000;
        } else if (arg0 === '/str') {
            field_5187.field_1596 = -1;
        } else if (arg0.indexOf('u=') === 0) {
            field_5187.field_1597 = (field_5187.materialRgba & 255) | ((parseInt(arg0.substr(2), 16) & 0xffffff) << 8);
        } else if (arg0 === 'u') {
            field_5187.field_1597 = field_5187.materialRgba & 255;
        } else if (arg0 === '/u') {
            field_5187.field_1597 = -1;
        }

        if (arg0.toLowerCase() === 'shad=-1') {
            field_5187.field_1599 = 0;
        } else if (arg0.indexOf('shad=') === 0) {
            field_5187.field_1599 = (field_5187.materialRgba & 255) | ((parseInt(arg0.substr(5), 16) & 0xffffff) << 8);
        } else if (arg0 === 'shad') {
            field_5187.field_1599 = field_5187.materialRgba & 255;
        } else if (arg0 === '/shad') {
            field_5187.field_1599 = field_5187.field_1600;
        }

        if (arg0 === 'br') {
            method_4467(field_5187.field_1598, field_5187.field_1600);
        }
    } catch ($ex) {}
};

// 855 obf: bootstrap.bbb.A
method_4468 = (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3,
    arg4?: {
        field_1323: { method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown }; method_204: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?
): void => {
    const var1 = arg3.method_1177();
    arg2 -= (var1 as typeof var1 & { method_1183: () => number }).method_1183();
    const var2 = arg3.method_1179();
    let var3 = arg3.method_1180(field_5187.materialRgba);
    let var4: unknown;
    if (field_5187.field_1599 !== undefined) {
        var4 = arg3.method_1180(field_5187.field_1599);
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
        let var8 = CP1252.method_622(arg0.charCodeAt(var7));
        let var9 = arg1;
        let var10 = arg2;
        if (var8 === field_5189) {
            var5 = var7;
            continue;
        }
        if (var8 === field_5190 && var5 != -1) {
            const var11 = arg0.substring(var5 + 1, var7);
            var5 = -1;
            var8 = method_4463(var11);
            if (var8 !== -1) {
            } else if (var11.substring(0, 4) === 'img=' && arg4 !== null && arg4 !== undefined) {
                const var12 = var11.substring(4);
                if (+var12 > arg4.length) {
                    continue;
                }
                const var13 = (arg4 as typeof arg4 & Record<string, unknown>)[var12];
                if (var13 === undefined || (var13 as typeof var13 & { field_1323: unknown }).field_1323 === undefined || (var13 as typeof var13 & { field_1323: unknown }).field_1323 === null) {
                    continue;
                }
                if (arg5 !== undefined) {
                    var9 += arg5.x[var7];
                    var10 += arg5.y[var7];
                }
                const var14 = (var13 as typeof var13 & { field_1323: { method_491: () => SpriteAtlasManager } }).field_1323.method_491();
                const var15 = (var14 as { method_120: (arg0: unknown) => unknown }).method_120(
                    (var13 as typeof var13 & { field_1323: { method_204: () => unknown } }).field_1323.method_204()
                );
                field_5188.method_473(
                    var9,
                    var10 +
                        (
                            arg3.method_1177() as (
                                | {
                                      method_1183: () => number;
                                      method_1186: (arg0: number, arg1: number) => number;
                                      method_1185: (arg0: number) => number;
                                  }
                                | { method_1178: () => number }
                            ) & { method_1178: () => number }
                        ).method_1178() -
                        (var13 as typeof var13 & { height: number }).height,
                    (var13 as typeof var13 & { width: number }).width,
                    (var13 as typeof var13 & { height: number }).height,
                    0xffffffff,
                    (var15 as { field_144: unknown }).field_144,
                    (var15 as { field_146: unknown }).field_146,
                    (var15 as { field_145: unknown }).field_145,
                    (var15 as { field_147: unknown }).field_147,
                    var14.method_114(),
                    false
                );
                arg1 += (var13 as typeof var13 & { width: number }).width;
                continue;
            } else {
                method_4474(var11);
                var3 = arg3.method_1180(field_5187.materialRgba);
                if (field_5187.field_1599 !== undefined) {
                    var4 = arg3.method_1180(field_5187.field_1599);
                }
                continue;
            }
        }
        if (var5 === -1) {
            const var16 = (var1 as typeof var1 & { method_1186: (arg0: number, arg1: number) => number }).method_1186(var8, var6);
            arg1 += var16;
            var9 += var16;
            if (arg5 !== undefined) {
                var9 += arg5.x[var7];
                var10 += arg5.y[var7];
            }
            if (var8 !== field_5191) {
                if (field_5187.field_1599 !== undefined) {
                    (
                        method_4475 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3_2: number,
                            arg4: typeof arg3,
                            arg5: typeof var4
                        ) => void) &
                            typeof method_4475
                    )(var8, var9 + 1, var10 + 1, field_5187.field_1599, arg3, var4);
                }
                (
                    method_4475 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3_2: number,
                        arg4: typeof arg3,
                        arg5: typeof var3
                    ) => void) &
                        typeof method_4475
                )(var8, var9, var10, field_5187.materialRgba, arg3, var3);
            } else if (field_5187.field_1595 > 0) {
                arg1 += field_5187.field_1595;
            }

            const var17 = (var1 as typeof var1 & { method_1185: (arg0: number) => number }).method_1185(var8);
            if (field_5187.field_1596 !== -1) {
                field_5188.method_476(
                    var9,
                    var10 + Math.floor((var1 as typeof var1 & { method_1183: () => number }).method_1183() * 0.6),
                    var17,
                    1,
                    field_5187.field_1596,
                    (field_5187.field_1596 & 255) !== 255
                );
            }
            if (field_5187.field_1597 !== -1) {
                field_5188.method_476(
                    var9,
                    var10 + (var1 as typeof var1 & { method_1183: () => number }).method_1183() + 1,
                    var17,
                    1,
                    field_5187.field_1597,
                    (field_5187.field_1597 & 255) !== 255
                );
            }
            arg1 += var17;
            var6 = var8;
        }
    }
};

// 855 obf: bootstrap.bbb.G
const method_4475 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: {
        method_1181: (arg0: number, arg1: number) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
        method_1182: (arg0: number) => { left: number; top: number };
        method_1179: () => number;
    },
    arg5: unknown
): void => {
    const var1 = arg4.method_1181(arg3, arg0);
    const var2 = arg4.method_1182(arg0);
    const var3 = arg4.method_1179();
    field_5188.method_478(
        arg1 + var2.left,
        arg2 + var2.top,
        arg1 + var2.left + var3,
        arg2 + var2.top + var3,
        arg3,
        var1.field_144,
        var1.field_146,
        var1.field_145,
        var1.field_147,
        arg5,
        false
    );
};

// 855 obf: bootstrap.bbb.x
// 855 obf: bootstrap.bbb
export class FontRenderer {
    private constructor() {}

    // 855 obf: bootstrap.bbb._bg
    static method_1(arg0: class_84): void {
        field_5188 = arg0;
    }

    // 855 obf: bootstrap.bbb._ozf
    static method_1187(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 855 obf: bootstrap._yl
            method_1177: () => { method_1178: () => number };

            // 855 obf: bootstrap._iwm
            method_1179: () => unknown;

            // 855 obf: bootstrap._iwk
            method_1180: (arg0: number) => unknown;

            // 855 obf: bootstrap._iwn
            method_1181: (arg0: number, arg1: number) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };

            // 855 obf: bootstrap._iwp
            method_1182: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7?: number,
        arg8?: {
            field_1323: {
                method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown };
                method_204: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4467(arg6, arg7!);
        arg2 += arg3.method_1177().method_1178();
        if (arg5 === TextAlignment.field_1318) {
            method_4468(arg0, arg1, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_1319) {
            const var1 = (method_4462 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4462)(
                arg0,
                arg3,
                arg8
            );
            method_4468(arg0, arg1 - Math.floor(var1 / 2), arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_1320) {
            const var2 = (method_4462 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4462)(
                arg0,
                arg3,
                arg8
            );
            method_4468(arg0, arg1 - var2, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_1321) {
            const var3 = (method_4462 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4462)(
                arg0,
                arg3,
                arg8
            );
            field_5187.field_1595 = method_4464(arg0, var3, arg4);
            method_4468(arg0, arg1, arg2, arg3, arg8, undefined);
        } else {
            throw new Error('1466 ' + arg5);
        }
    }

    // 855 obf: bootstrap.bbb._ozj
    static method_1188(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 855 obf: bootstrap._yl
            method_1177: () => class_122;

            // 855 obf: bootstrap._iwm
            method_1179: () => unknown;

            // 855 obf: bootstrap._iwk
            method_1180: (arg0: number) => unknown;

            // 855 obf: bootstrap._iwn
            method_1181: (arg0: number, arg1: number) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };

            // 855 obf: bootstrap._iwp
            method_1182: (arg0: number) => { left: number; top: number };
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
            field_1323: {
                method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown };
                method_204: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg13?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4467(arg10, arg11);
        const var1 = arg3.method_1177();
        if (arg8 === 0) {
            arg8 = var1.method_1183();
        }
        let var2: number | undefined;
        if (arg5 < var1.method_1178() + var1.method_1184() + arg8 && arg5 < arg8 + arg8) {
            var2 = undefined;
        } else {
            var2 = arg4;
        }
        let var3 = (
            method_4465 as ((arg0: string, arg1: typeof arg3, arg2: typeof var2, arg3_2: typeof arg12, arg4: boolean) => string[]) &
                typeof method_4465
        )(arg0, arg3, var2, arg12, true);
        if (arg9 === undefined) {
            arg9 = Math.floor(arg5 / arg8);
            if (arg9 <= 0) {
                arg9 = 1;
            }
        }
        if (arg9 > 0 && var3.length > arg9) {
            var3 = var3.slice(0, arg9);
            var3[var3.length - 1] = method_4466(var3[var3.length - 1], arg4, arg12);
        }
        let var4 = 0;
        if (arg7 === TextAlignment.field_1321 && var3.length === 1) {
            arg7 = TextAlignment.field_1319;
        }
        if (arg7 === TextAlignment.field_1318) {
            var4 = arg2 + var1.method_1178();
        } else if (arg7 === TextAlignment.field_1319) {
            var4 = arg2 + var1.method_1178() + Math.floor((arg5 - var1.method_1178() - var1.method_1184() - (var3.length - 1) * arg8) / 2);
        } else if (arg7 === TextAlignment.field_1320) {
            var4 = arg2 + arg5 - var1.method_1184() - (var3.length - 1) * arg8;
        } else if (arg7 === TextAlignment.field_1321) {
            let var5 = Math.floor((arg5 - var1.method_1178() - var1.method_1184() - (var3.length - 1) * arg8) / (var3.length + 1));
            if (var5 < 0) {
                var5 = 0;
            }
            var4 = arg2 + var1.method_1178() + var5;
            arg8 += var5;
        }

        for (let var6 = 0; var6 < var3.length; var6++) {
            if (arg6 === TextAlignment.field_1318) {
                method_4468(var3[var6], arg1, var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_1319) {
                const var7 = (method_4462 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4462)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_4468(var3[var6], arg1 + Math.floor((arg4 - var7) / 2), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_1320) {
                const var8 = (method_4462 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4462)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_4468(var3[var6], arg1 + (arg4 - var8), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_1321) {
                if (var6 === var3.length - 1) {
                    field_5187.field_1595 = 0;
                    method_4468(var3[var6], arg1, var4, arg3, arg12, undefined);
                } else {
                    const var9 = (method_4462 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4462)(
                        var3[var6],
                        arg3,
                        arg12
                    );
                    field_5187.field_1595 = method_4464(var3[var6], var9, arg4);
                    method_4468(var3[var6], arg1, var4, arg3, arg12, undefined);
                }
            } else {
                throw new Error('1467 ');
            }

            var4 += arg8;
        }
    }

    // 855 obf: bootstrap.bbb._ozl
    static method_1189(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 855 obf: bootstrap._yl
            method_1177: () => unknown;

            // 855 obf: bootstrap._iwm
            method_1179: () => unknown;

            // 855 obf: bootstrap._iwk
            method_1180: (arg0: number) => unknown;

            // 855 obf: bootstrap._iwn
            method_1181: (arg0: number, arg1: number) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };

            // 855 obf: bootstrap._iwp
            method_1182: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            field_1323: {
                method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown };
                method_204: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9: unknown,
        arg10: {
            // 855 obf: bootstrap.x
            x: number[];
            // 855 obf: bootstrap.y
            y: number[];
        }
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4467(arg6, arg7);
        if (arg5 === TextAlignment.field_1318) {
            method_4468(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 855 obf: bootstrap._yl
                    method_1177: () =>
                        | {
                              method_1183: () => number;
                              method_1186: (arg0: number, arg1: number) => number;
                              method_1185: (arg0: number) => number;
                          }
                        | { method_1178: () => number };

                    // 855 obf: bootstrap._iwm
                    method_1179: () => unknown;

                    // 855 obf: bootstrap._iwk
                    method_1180: (arg0: number) => unknown;

                    // 855 obf: bootstrap._iwn
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };

                    // 855 obf: bootstrap._iwp
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_1319) {
            const var1: unknown = arg3.method_1177();
            const var2 = (method_4462 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4462)(
                arg0,
                arg3,
                arg8
            );
            method_4468(
                arg0,
                arg1 - Math.floor(var2 / 2),
                arg2,
                arg3 as {
                    // 855 obf: bootstrap._yl
                    method_1177: () =>
                        | {
                              method_1183: () => number;
                              method_1186: (arg0: number, arg1: number) => number;
                              method_1185: (arg0: number) => number;
                          }
                        | { method_1178: () => number };

                    // 855 obf: bootstrap._iwm
                    method_1179: () => unknown;

                    // 855 obf: bootstrap._iwk
                    method_1180: (arg0: number) => unknown;

                    // 855 obf: bootstrap._iwn
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };

                    // 855 obf: bootstrap._iwp
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_1320) {
            const var3: unknown = arg3.method_1177();
            const var4 = (method_4462 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4462)(
                arg0,
                arg3,
                arg8
            );
            method_4468(
                arg0,
                arg1 - var4,
                arg2,
                arg3 as {
                    // 855 obf: bootstrap._yl
                    method_1177: () =>
                        | {
                              method_1183: () => number;
                              method_1186: (arg0: number, arg1: number) => number;
                              method_1185: (arg0: number) => number;
                          }
                        | { method_1178: () => number };

                    // 855 obf: bootstrap._iwm
                    method_1179: () => unknown;

                    // 855 obf: bootstrap._iwk
                    method_1180: (arg0: number) => unknown;

                    // 855 obf: bootstrap._iwn
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };

                    // 855 obf: bootstrap._iwp
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_1321) {
            const var5: unknown = arg3.method_1177();
            const var6 = (method_4462 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4462)(
                arg0,
                arg3,
                arg8
            );
            field_5187.field_1595 = method_4464(arg0, var6, arg4);
            method_4468(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 855 obf: bootstrap._yl
                    method_1177: () =>
                        | {
                              method_1183: () => number;
                              method_1186: (arg0: number, arg1: number) => number;
                              method_1185: (arg0: number) => number;
                          }
                        | { method_1178: () => number };

                    // 855 obf: bootstrap._iwm
                    method_1179: () => unknown;

                    // 855 obf: bootstrap._iwk
                    method_1180: (arg0: number) => unknown;

                    // 855 obf: bootstrap._iwn
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };

                    // 855 obf: bootstrap._iwp
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else {
            throw new Error('1468 ' + arg5);
        }
    }

    // 855 obf: bootstrap.bbb._ozm
    static readonly method_1190: (
        arg0: string,
        arg1: {
            // 855 obf: bootstrap._yl
            method_1177: () => { method_1185: (arg0: number) => number; method_1186: (arg0: number, arg1: number) => number };
        },
        arg2?: {
            field_1323: {
                method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown };
                method_204: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ) => number = method_4462;

    // 855 obf: bootstrap.bbb._ozn
    // 855 obf: bootstrap.bbb.z
    static method_1191(
        arg0: string,
        arg1: number,
        arg2: {
            // 855 obf: bootstrap._yl
            method_1177: () => { method_1185: (arg0: number) => number; method_1186: (arg0: number, arg1: number) => number };
        },
        arg3: { field_1323: { method_491: () => { method_120: unknown; method_114: unknown }; method_204: () => unknown }; width: number }[]
    ): number {
        return method_4465(arg0, arg2, arg1, arg3, true).length;
    }

    // 855 obf: bootstrap.bbb._ozo
    // 855 obf: bootstrap.bbb.y
    static method_1192(
        arg0: string,
        arg1: number,
        arg2: {
            // 855 obf: bootstrap._yl
            method_1177: () => { method_1185: (arg0: number) => number; method_1186: (arg0: number, arg1: number) => number };
        },
        arg3: {
            field_1323: { method_491: () => { method_120: unknown; method_114: unknown }; method_204: () => unknown };
            width: number;
        }[],
        arg4: number
    ): string | undefined {
        const var1 = method_4465(arg0, arg2, arg1, arg3, true);
        if (arg4 >= 0 && arg4 < var1.length) {
            return var1[arg4];
        }
        return undefined;
    }

    // 855 obf: bootstrap.bbb._ozp
    // 855 obf: bootstrap.bbb.v
    static method_1193(
        arg0: string,
        arg1: number | undefined,
        arg2: number,
        arg3: {
            // 855 obf: bootstrap._yl
            method_1177: () => class_122;
        },
        arg4: { field_1323: { method_491: () => { method_120: unknown; method_114: unknown }; method_204: () => unknown }; width: number }[]
    ): number {
        const var1 = arg3.method_1177();
        if (arg2 === 0) {
            arg2 = var1.method_1183();
        }
        const var2 = (
            method_4465 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg4, arg4_2: boolean) => string[]) &
                typeof method_4465
        )(arg0, arg3, arg1, arg4, true).length;
        const var3 = (var2 - 1) * arg2;
        return var1.method_1178() + var3 + var1.method_1184();
    }

    // 855 obf: bootstrap.bbb._ozq
    // 855 obf: bootstrap.bbb.u
    static method_1194(
        arg0: string,
        arg1: number | undefined,
        arg2: {
            // 855 obf: bootstrap._yl
            method_1177: () => { method_1185: (arg0: number) => number; method_1186: (arg0: number, arg1: number) => number };
        },
        arg3: {
            field_1323: {
                method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown };
                method_204: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = method_4465(arg0, arg2, arg1, arg3, true);
        let var2 = 0;
        for (let var3 = 0; var3 < var1.length; var3++) {
            const var4 = method_4462(var1[var3], arg2, arg3);
            if (var4 > var2) {
                var2 = var4;
            }
        }
        return var2;
    }

    // 855 obf: bootstrap.bbb._ozr
    // 855 obf: bootstrap.bbb.s
    static method_1195(arg0: string): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charCodeAt(var2);
            if (var3 === field_5189) {
                var1 += '<lt>';
            } else if (var3 === field_5190) {
                var1 += '<gt>';
            } else {
                var1 += arg0.charAt(var2);
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.bbb._ozz
    // 855 obf: bootstrap.bbb.k
    static method_1196(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 855 obf: bootstrap._yl
            method_1177: () => class_122;
        },
        arg4: number,
        arg5: {
            field_1323: {
                method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown };
                method_204: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number[] | undefined {
        const var1 = arg3.method_1177();
        if (arg4 <= 0) {
            return [0, var1.method_1178() + arg2];
        }
        if (arg4 > arg0.length) {
            arg4 = arg0.length;
        }
        if (arg2 === 0) {
            arg2 = var1.method_1183();
        }
        const var2 = (
            method_4465 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg5, arg4: boolean) => string[]) &
                typeof method_4465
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
                const var8 = (method_4462 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg5) => number) & typeof method_4462)(
                    var7,
                    arg3,
                    arg5
                );
                const var9 = var1.method_1178() + var5 * arg2;
                return [var8, var9];
            }
            var4 += var6;
            var5++;
        }
    }

    // 855 obf: bootstrap.bbb._paa
    // 855 obf: bootstrap.bbb.b
    static method_1197(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 855 obf: bootstrap._yl
            method_1177: () => { method_1183: () => number };
        },
        arg4: number,
        arg5: number,
        arg6: {
            field_1323: {
                method_491: () => { method_120: (arg0: unknown) => unknown; method_114: () => unknown };
                method_204: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = arg3.method_1177();
        if (arg2 === 0) {
            arg2 = var1.method_1183();
        }
        const var2 = (
            method_4465 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg6, arg4: boolean) => string[]) &
                typeof method_4465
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
            var7 = (method_4462 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg6) => number) & typeof method_4462)(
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
