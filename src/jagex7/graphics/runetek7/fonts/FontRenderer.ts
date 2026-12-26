import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_3 } from '../../../unidentified/class_3';
import type { class_131 } from '../../../unidentified/class_131';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { TextAlignment } from './TextAlignment';

// 831 obf: bootstrap.bxg.i
let method_4546: (
    arg0: string,
    arg1: {
        // 831 obf: bootstrap._zi
        method_1385: () => { method_1393: (arg0: number) => number; method_1394: (arg0: number, arg1: number) => number };
    },
    arg2?: {
        field_1838: { method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown }; method_798: () => unknown };
        width: number;
        height: number;
    }[]
) => number;
// 831 obf: bootstrap.bxg.a
let method_4547: (arg0: string) => number;
// 831 obf: bootstrap.bxg.I
let method_4548: (arg0: string, arg1: number, arg2: number) => number;
// 831 obf: bootstrap.bxg.g
let method_4549: (
    arg0: string,
    arg1: {
        // 831 obf: bootstrap._zi
        method_1385: () => { method_1393: (arg0: number) => number; method_1394: (arg0: number, arg1: number) => number };
    },
    arg2: unknown,
    arg3: { field_1838: { method_814: () => { method_791: unknown; method_767: unknown }; method_798: () => unknown }; width: number }[],
    arg4: boolean
) => string[];
// 831 obf: bootstrap.bxg.u
let method_4550: (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_1838: { method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown }; method_798: () => unknown };
        width: number;
        height: number;
    }[]
) => string;
// 831 obf: bootstrap.bxg.t
let field_5321: {
    // 831 obf: bootstrap._oyn
    field_1839: number;
    // 831 obf: bootstrap._oze
    field_1840: number;
    // 831 obf: bootstrap._ozf
    field_1841: number;
    // 831 obf: bootstrap._bqn
    materialRgba: number;
    // 831 obf: bootstrap._ozh
    field_1842: number;
    // 831 obf: bootstrap._ozi
    field_1843: number;
    // 831 obf: bootstrap._ozj
    field_1844: number;
};
// 831 obf: bootstrap.bxg.D
let method_4551: (arg0: number, arg1: number) => void;
// 831 obf: bootstrap.bxg.B
let method_4552: (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3: {
        // 831 obf: bootstrap._zi
        method_1385: () =>
            | { method_1391: () => number; method_1394: (arg0: number, arg1: number) => number; method_1393: (arg0: number) => number }
            | { method_1386: () => number };

        // 831 obf: bootstrap._iyq
        method_1387: () => unknown;

        // 831 obf: bootstrap._iyp
        method_1388: (arg0: number) => unknown;

        // 831 obf: bootstrap._iys
        method_1389: (arg0: number, arg1: number) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };

        // 831 obf: bootstrap._iyu
        method_1390: (arg0: number) => { left: number; top: number };
    },
    arg4?: {
        field_1838: { method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown }; method_798: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?: {
        // 831 obf: bootstrap.x
        x: number[];
        // 831 obf: bootstrap.y
        y: number[];
    }
) => void;

// 831 obf: bootstrap.bxg.z
let field_5322: {
    // 831 obf: bootstrap._lwc
    method_1067: (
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

    // 831 obf: bootstrap._lwh
    method_1070: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;

    // 831 obf: bootstrap._lwj
    method_1072: (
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
// 831 obf: bootstrap.bxg.x
const field_5323 = '<'.charCodeAt(0);
// 831 obf: bootstrap.bxg.v
const field_5324 = '>'.charCodeAt(0);
// 831 obf: bootstrap.bxg.d
const field_5325 = ' '.charCodeAt(0);
// 831 obf: bootstrap.bxg.q
const field_5326 = '\xA0'.charCodeAt(0);
// 831 obf: bootstrap.bxg.r
const field_5327 = '­'.charCodeAt(0);
// 831 obf: bootstrap.bxg.o
const field_5328 = '×'.charCodeAt(0);
// 831 obf: bootstrap.bxg.H
const field_5329 = '€'.charCodeAt(0);
// 831 obf: bootstrap.bxg.s
const field_5330 = '©'.charCodeAt(0);
// 831 obf: bootstrap.bxg.E
const field_5331 = '®'.charCodeAt(0);
// 831 obf: bootstrap.bxg.m
const field_5332 = '-'.charCodeAt(0);

// 831 obf: bootstrap.bxg.i
method_4546 = (
    arg0: string,
    arg1,
    arg2?: {
        field_1838: { method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown }; method_798: () => unknown };
        width: number;
        height: number;
    }[]
): number => {
    const var1 = arg1.method_1385();
    let var2 = -1;
    let var3 = -1;
    let var4 = 0;
    const var5 = arg0.length;
    for (let var6 = 0; var6 < var5; var6++) {
        let var7 = CP1252.method_197(arg0.charCodeAt(var6));
        if (var7 === field_5323) {
            var2 = var6;
            continue;
        }
        if (var7 === field_5324 && var2 != -1) {
            const var8 = arg0.substring(var2 + 1, var6);
            var2 = -1;
            var7 = method_4547(var8);
            if (var7 !== -1) {
            } else if (var8.substring(0, 4) === 'img=' && arg2 !== undefined && arg2 !== null) {
                const var9 = var8.substring(4);
                if (+var9 > arg2.length) {
                    continue;
                }
                const var10 = (arg2 as typeof arg2 & Record<string, unknown>)[var9];
                if (var10 === undefined || (var10 as typeof var10 & { field_1838: unknown }).field_1838 === undefined || (var10 as typeof var10 & { field_1838: unknown }).field_1838 === null) {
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
            var4 += var1.method_1393(var7);
            var4 += var1.method_1394(var7, var3);
            var3 = var7;
        }
    }
    return var4;
};

// 831 obf: bootstrap.bxg.a
method_4547 = (arg0: string): number => {
    let var1 = -1;
    if (arg0 === 'lt') {
        var1 = field_5323;
    } else if (arg0 === 'gt') {
        var1 = field_5324;
    } else if (arg0 === 'nbsp') {
        var1 = field_5326;
    } else if (arg0 === 'shy') {
        var1 = field_5327;
    } else if (arg0 === 'times') {
        var1 = field_5328;
    } else if (arg0 === 'euro') {
        var1 = field_5329;
    } else if (arg0 === 'copy') {
        var1 = field_5330;
    } else if (arg0 === 'reg') {
        var1 = field_5331;
    }

    return var1;
};

// 831 obf: bootstrap.bxg.I
method_4548 = (arg0: string, arg1: number, arg2: number) => {
    let var1 = 0;
    let var2 = false;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        const var4 = arg0.charCodeAt(var3);
        if (var4 === field_5323) {
            var2 = true;
        } else if (var4 === field_5324) {
            var2 = false;
        } else if (!var2 && var4 === field_5325) {
            var1++;
        }
    }
    if (var1 > 0) {
        return (arg2 - arg1) / var1;
    } else {
        return 0;
    }
};

// 831 obf: bootstrap.bxg.g
method_4549 = (
    arg0: string,
    arg1,
    arg2: unknown,
    arg3: { field_1838: { method_814: () => { method_791: unknown; method_767: unknown }; method_798: () => unknown }; width: number }[],
    arg4: boolean
) => {
    let var1: number;

    const var2 = arg1.method_1385();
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
        let var13 = CP1252.method_197(arg0.charCodeAt(var12));
        let var14 = 0;

        if (var13 === field_5323) {
            var8 = var12;
            continue;
        }
        if (var8 !== -1) {
            if (var13 !== field_5324) {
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
                var14 += var2.method_1393(field_5323);
                var14 += var2.method_1394(field_5323, var9);
                var9 = field_5323;
            } else if (var15 === 'gt') {
                var14 += var2.method_1393(field_5324);
                var14 += var2.method_1394(field_5324, var9);
                var9 = field_5324;
            } else if (var15 === 'nbsp') {
                var14 += var2.method_1393(field_5326);
                var14 += var2.method_1394(field_5326, var9);
                var9 = field_5326;
            } else if (var15 === 'shy') {
                var14 += var2.method_1393(field_5327);
                var14 += var2.method_1394(field_5327, var9);
                var9 = field_5327;
            } else if (var15 === 'times') {
                var14 += var2.method_1393(field_5328);
                var14 += var2.method_1394(field_5328, var9);
                var9 = field_5328;
            } else if (var15 === 'euro') {
                var14 += var2.method_1393(field_5329);
                var14 += var2.method_1394(field_5329, var9);
                var9 = field_5329;
            } else if (var15 === 'copy') {
                var14 += var2.method_1393(field_5330);
                var14 += var2.method_1394(field_5330, var9);
                var9 = field_5330;
            } else if (var15 === 'reg') {
                var14 += var2.method_1393(field_5331);
                var14 += var2.method_1394(field_5331, var9);
                var9 = field_5331;
            } else if (var15.substring(0, var15.length) === 'img=' && arg3 !== undefined && arg3 !== null) {
                const var16 = var15.substring(4);
                if (+var16 > arg3.length) {
                    continue;
                }
                const var17 = (arg3 as typeof arg3 & Record<string, unknown>)[var16];
                if (var17 === undefined || (var17 as typeof var17 & { field_1838: unknown }).field_1838 === undefined || (var17 as typeof var17 & { field_1838: unknown }).field_1838 === null) {
                    continue;
                }
                var14 += (var17 as typeof var17 & { width: number }).width;
                var9 = -1;
            }

            var13 = -1;
        } else {
            var1 = var12;
            var14 += var2.method_1393(var13);
            var14 += var2.method_1394(var13, var9);
            var9 = var13;
        }
        if (var14 > 0) {
            var3 += var14;
            if (arg2 !== undefined) {
                if (var13 === field_5325) {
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
                if (var13 === field_5332) {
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

// 831 obf: bootstrap.bxg.u
method_4550 = (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_1838: { method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown }; method_798: () => unknown };
        width: number;
        height: number;
    }[]
): string => arg0;
// 831 obf: bootstrap.bxg.t
field_5321 = {} as {
    // 831 obf: bootstrap._oyn
    field_1839: number;
    // 831 obf: bootstrap._oze
    field_1840: number;
    // 831 obf: bootstrap._ozf
    field_1841: number;
    // 831 obf: bootstrap._bqn
    materialRgba: number;
    // 831 obf: bootstrap._ozh
    field_1842: number;
    // 831 obf: bootstrap._ozi
    field_1843: number;
    // 831 obf: bootstrap._ozj
    field_1844: number;
};

// 831 obf: bootstrap.bxg.D
method_4551 = (arg0: number, arg1: number): void => {
    field_5321.field_1840 = -1;
    field_5321.field_1841 = -1;
    field_5321.materialRgba = field_5321.field_1842 = arg0;
    field_5321.field_1839 = 0;
    if (arg1 === -1) {
        arg1 = 0;
    }
    field_5321.field_1843 = field_5321.field_1844 = arg1;
};

// 831 obf: bootstrap.bxg.c
const method_4558 = (arg0: string): void => {
    try {
        if (arg0.indexOf('col=') === 0) {
            field_5321.materialRgba = (field_5321.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === '/col') {
            field_5321.materialRgba = (field_5321.materialRgba & 255) | (field_5321.field_1842 & 0xffffff00);
        } else if (arg0.indexOf('argb=') === 0) {
            const var1 = parseInt(arg0.substr(5), 16);
            field_5321.materialRgba = ((var1 & 0xffffff) << 8) | ((var1 & 0xff000000) >> 24);
        } else if (arg0 === '/argb') {
            field_5321.materialRgba = field_5321.field_1842;
        } else if (arg0.indexOf('str=') === 0) {
            field_5321.field_1840 = (field_5321.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === 'str') {
            field_5321.field_1840 = (field_5321.materialRgba & 255) | 0x80000000;
        } else if (arg0 === '/str') {
            field_5321.field_1840 = -1;
        } else if (arg0.indexOf('u=') === 0) {
            field_5321.field_1841 = (field_5321.materialRgba & 255) | ((parseInt(arg0.substr(2), 16) & 0xffffff) << 8);
        } else if (arg0 === 'u') {
            field_5321.field_1841 = field_5321.materialRgba & 255;
        } else if (arg0 === '/u') {
            field_5321.field_1841 = -1;
        }

        if (arg0.toLowerCase() === 'shad=-1') {
            field_5321.field_1843 = 0;
        } else if (arg0.indexOf('shad=') === 0) {
            field_5321.field_1843 = (field_5321.materialRgba & 255) | ((parseInt(arg0.substr(5), 16) & 0xffffff) << 8);
        } else if (arg0 === 'shad') {
            field_5321.field_1843 = field_5321.materialRgba & 255;
        } else if (arg0 === '/shad') {
            field_5321.field_1843 = field_5321.field_1844;
        }

        if (arg0 === 'br') {
            method_4551(field_5321.field_1842, field_5321.field_1844);
        }
    } catch ($ex) {}
};

// 831 obf: bootstrap.bxg.B
method_4552 = (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3,
    arg4?: {
        field_1838: { method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown }; method_798: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?
): void => {
    const var1 = arg3.method_1385();
    arg2 -= (var1 as typeof var1 & { method_1391: () => number }).method_1391();
    const var2 = arg3.method_1387();
    let var3 = arg3.method_1388(field_5321.materialRgba);
    let var4: unknown;
    if (field_5321.field_1843 !== undefined) {
        var4 = arg3.method_1388(field_5321.field_1843);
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
        let var8 = CP1252.method_197(arg0.charCodeAt(var7));
        let var9 = arg1;
        let var10 = arg2;
        if (var8 === field_5323) {
            var5 = var7;
            continue;
        }
        if (var8 === field_5324 && var5 != -1) {
            const var11 = arg0.substring(var5 + 1, var7);
            var5 = -1;
            var8 = method_4547(var11);
            if (var8 !== -1) {
            } else if (var11.substring(0, 4) === 'img=' && arg4 !== null && arg4 !== undefined) {
                const var12 = var11.substring(4);
                if (+var12 > arg4.length) {
                    continue;
                }
                const var13 = (arg4 as typeof arg4 & Record<string, unknown>)[var12];
                if (var13 === undefined || (var13 as typeof var13 & { field_1838: unknown }).field_1838 === undefined || (var13 as typeof var13 & { field_1838: unknown }).field_1838 === null) {
                    continue;
                }
                if (arg5 !== undefined) {
                    var9 += arg5.x[var7];
                    var10 += arg5.y[var7];
                }
                const var14 = (var13 as typeof var13 & { field_1838: { method_814: () => SpriteAtlasManager } }).field_1838.method_814();
                const var15 = (var14 as { method_791: (arg0: unknown) => unknown }).method_791(
                    (var13 as typeof var13 & { field_1838: { method_798: () => unknown } }).field_1838.method_798()
                );
                field_5322.method_1067(
                    var9,
                    var10 +
                        (
                            arg3.method_1385() as (
                                | {
                                      method_1391: () => number;
                                      method_1394: (arg0: number, arg1: number) => number;
                                      method_1393: (arg0: number) => number;
                                  }
                                | { method_1386: () => number }
                            ) & { method_1386: () => number }
                        ).method_1386() -
                        (var13 as typeof var13 & { height: number }).height,
                    (var13 as typeof var13 & { width: number }).width,
                    (var13 as typeof var13 & { height: number }).height,
                    0xffffffff,
                    (var15 as { field_1094: unknown }).field_1094,
                    (var15 as { field_1095: unknown }).field_1095,
                    (var15 as { field_1096: unknown }).field_1096,
                    (var15 as { field_1097: unknown }).field_1097,
                    var14.method_767(),
                    false
                );
                arg1 += (var13 as typeof var13 & { width: number }).width;
                continue;
            } else {
                method_4558(var11);
                var3 = arg3.method_1388(field_5321.materialRgba);
                if (field_5321.field_1843 !== undefined) {
                    var4 = arg3.method_1388(field_5321.field_1843);
                }
                continue;
            }
        }
        if (var5 === -1) {
            const var16 = (var1 as typeof var1 & { method_1394: (arg0: number, arg1: number) => number }).method_1394(var8, var6);
            arg1 += var16;
            var9 += var16;
            if (arg5 !== undefined) {
                var9 += arg5.x[var7];
                var10 += arg5.y[var7];
            }
            if (var8 !== field_5325) {
                if (field_5321.field_1843 !== undefined) {
                    (
                        method_4559 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3_2: number,
                            arg4: typeof arg3,
                            arg5: typeof var4
                        ) => void) &
                            typeof method_4559
                    )(var8, var9 + 1, var10 + 1, field_5321.field_1843, arg3, var4);
                }
                (
                    method_4559 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3_2: number,
                        arg4: typeof arg3,
                        arg5: typeof var3
                    ) => void) &
                        typeof method_4559
                )(var8, var9, var10, field_5321.materialRgba, arg3, var3);
            } else if (field_5321.field_1839 > 0) {
                arg1 += field_5321.field_1839;
            }

            const var17 = (var1 as typeof var1 & { method_1393: (arg0: number) => number }).method_1393(var8);
            if (field_5321.field_1840 !== -1) {
                field_5322.method_1070(
                    var9,
                    var10 + Math.floor((var1 as typeof var1 & { method_1391: () => number }).method_1391() * 0.6),
                    var17,
                    1,
                    field_5321.field_1840,
                    (field_5321.field_1840 & 255) !== 255
                );
            }
            if (field_5321.field_1841 !== -1) {
                field_5322.method_1070(
                    var9,
                    var10 + (var1 as typeof var1 & { method_1391: () => number }).method_1391() + 1,
                    var17,
                    1,
                    field_5321.field_1841,
                    (field_5321.field_1841 & 255) !== 255
                );
            }
            arg1 += var17;
            var6 = var8;
        }
    }
};

// 831 obf: bootstrap.bxg.F
const method_4559 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: {
        method_1389: (arg0: number, arg1: number) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
        method_1390: (arg0: number) => { left: number; top: number };
        method_1387: () => number;
    },
    arg5: unknown
): void => {
    const var1 = arg4.method_1389(arg3, arg0);
    const var2 = arg4.method_1390(arg0);
    const var3 = arg4.method_1387();
    field_5322.method_1072(
        arg1 + var2.left,
        arg2 + var2.top,
        arg1 + var2.left + var3,
        arg2 + var2.top + var3,
        arg3,
        var1.field_1094,
        var1.field_1095,
        var1.field_1096,
        var1.field_1097,
        arg5,
        false
    );
};

// 831 obf: bootstrap.bxg.y
// 831 obf: bootstrap.bxg
export class FontRenderer {
    private constructor() {}

    // 831 obf: bootstrap.bxg._bg
    static method_21(arg0: class_3): void {
        field_5322 = arg0;
    }

    // 831 obf: bootstrap.bxg._oyo
    static method_1395(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 831 obf: bootstrap._zi
            method_1385: () => { method_1386: () => number };

            // 831 obf: bootstrap._iyq
            method_1387: () => unknown;

            // 831 obf: bootstrap._iyp
            method_1388: (arg0: number) => unknown;

            // 831 obf: bootstrap._iys
            method_1389: (
                arg0: number,
                arg1: number
            ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };

            // 831 obf: bootstrap._iyu
            method_1390: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7?: number,
        arg8?: {
            field_1838: {
                method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown };
                method_798: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4551(arg6, arg7!);
        arg2 += arg3.method_1385().method_1386();
        if (arg5 === TextAlignment.field_872) {
            method_4552(arg0, arg1, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_873) {
            const var1 = (method_4546 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4546)(
                arg0,
                arg3,
                arg8
            );
            method_4552(arg0, arg1 - Math.floor(var1 / 2), arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_874) {
            const var2 = (method_4546 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4546)(
                arg0,
                arg3,
                arg8
            );
            method_4552(arg0, arg1 - var2, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_875) {
            const var3 = (method_4546 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4546)(
                arg0,
                arg3,
                arg8
            );
            field_5321.field_1839 = method_4548(arg0, var3, arg4);
            method_4552(arg0, arg1, arg2, arg3, arg8, undefined);
        } else {
            throw new Error('670 ' + arg5);
        }
    }

    // 831 obf: bootstrap.bxg._oyr
    static method_1396(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 831 obf: bootstrap._zi
            method_1385: () => class_131;

            // 831 obf: bootstrap._iyq
            method_1387: () => unknown;

            // 831 obf: bootstrap._iyp
            method_1388: (arg0: number) => unknown;

            // 831 obf: bootstrap._iys
            method_1389: (
                arg0: number,
                arg1: number
            ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };

            // 831 obf: bootstrap._iyu
            method_1390: (arg0: number) => { left: number; top: number };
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
            field_1838: {
                method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown };
                method_798: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg13?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4551(arg10, arg11);
        const var1 = arg3.method_1385();
        if (arg8 === 0) {
            arg8 = var1.method_1391();
        }
        let var2: number | undefined;
        if (arg5 < var1.method_1386() + var1.method_1392() + arg8 && arg5 < arg8 + arg8) {
            var2 = undefined;
        } else {
            var2 = arg4;
        }
        let var3 = (
            method_4549 as ((arg0: string, arg1: typeof arg3, arg2: typeof var2, arg3_2: typeof arg12, arg4: boolean) => string[]) &
                typeof method_4549
        )(arg0, arg3, var2, arg12, true);
        if (arg9 === undefined) {
            arg9 = Math.floor(arg5 / arg8);
            if (arg9 <= 0) {
                arg9 = 1;
            }
        }
        if (arg9 > 0 && var3.length > arg9) {
            var3 = var3.slice(0, arg9);
            var3[var3.length - 1] = method_4550(var3[var3.length - 1], arg4, arg12);
        }
        let var4 = 0;
        if (arg7 === TextAlignment.field_875 && var3.length === 1) {
            arg7 = TextAlignment.field_873;
        }
        if (arg7 === TextAlignment.field_872) {
            var4 = arg2 + var1.method_1386();
        } else if (arg7 === TextAlignment.field_873) {
            var4 = arg2 + var1.method_1386() + Math.floor((arg5 - var1.method_1386() - var1.method_1392() - (var3.length - 1) * arg8) / 2);
        } else if (arg7 === TextAlignment.field_874) {
            var4 = arg2 + arg5 - var1.method_1392() - (var3.length - 1) * arg8;
        } else if (arg7 === TextAlignment.field_875) {
            let var5 = Math.floor((arg5 - var1.method_1386() - var1.method_1392() - (var3.length - 1) * arg8) / (var3.length + 1));
            if (var5 < 0) {
                var5 = 0;
            }
            var4 = arg2 + var1.method_1386() + var5;
            arg8 += var5;
        }

        for (let var6 = 0; var6 < var3.length; var6++) {
            if (arg6 === TextAlignment.field_872) {
                method_4552(var3[var6], arg1, var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_873) {
                const var7 = (method_4546 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4546)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_4552(var3[var6], arg1 + Math.floor((arg4 - var7) / 2), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_874) {
                const var8 = (method_4546 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4546)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_4552(var3[var6], arg1 + (arg4 - var8), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_875) {
                if (var6 === var3.length - 1) {
                    field_5321.field_1839 = 0;
                    method_4552(var3[var6], arg1, var4, arg3, arg12, undefined);
                } else {
                    const var9 = (method_4546 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4546)(
                        var3[var6],
                        arg3,
                        arg12
                    );
                    field_5321.field_1839 = method_4548(var3[var6], var9, arg4);
                    method_4552(var3[var6], arg1, var4, arg3, arg12, undefined);
                }
            } else {
                throw new Error('671 ');
            }

            var4 += arg8;
        }
    }

    // 831 obf: bootstrap.bxg._oyt
    static method_1397(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 831 obf: bootstrap._zi
            method_1385: () => unknown;

            // 831 obf: bootstrap._iyq
            method_1387: () => unknown;

            // 831 obf: bootstrap._iyp
            method_1388: (arg0: number) => unknown;

            // 831 obf: bootstrap._iys
            method_1389: (
                arg0: number,
                arg1: number
            ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };

            // 831 obf: bootstrap._iyu
            method_1390: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            field_1838: {
                method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown };
                method_798: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9: unknown,
        arg10: {
            // 831 obf: bootstrap.x
            x: number[];
            // 831 obf: bootstrap.y
            y: number[];
        }
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4551(arg6, arg7);
        if (arg5 === TextAlignment.field_872) {
            method_4552(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 831 obf: bootstrap._zi
                    method_1385: () =>
                        | {
                              method_1391: () => number;
                              method_1394: (arg0: number, arg1: number) => number;
                              method_1393: (arg0: number) => number;
                          }
                        | { method_1386: () => number };

                    // 831 obf: bootstrap._iyq
                    method_1387: () => unknown;

                    // 831 obf: bootstrap._iyp
                    method_1388: (arg0: number) => unknown;

                    // 831 obf: bootstrap._iys
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };

                    // 831 obf: bootstrap._iyu
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_873) {
            const var1: unknown = arg3.method_1385();
            const var2 = (method_4546 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4546)(
                arg0,
                arg3,
                arg8
            );
            method_4552(
                arg0,
                arg1 - Math.floor(var2 / 2),
                arg2,
                arg3 as {
                    // 831 obf: bootstrap._zi
                    method_1385: () =>
                        | {
                              method_1391: () => number;
                              method_1394: (arg0: number, arg1: number) => number;
                              method_1393: (arg0: number) => number;
                          }
                        | { method_1386: () => number };

                    // 831 obf: bootstrap._iyq
                    method_1387: () => unknown;

                    // 831 obf: bootstrap._iyp
                    method_1388: (arg0: number) => unknown;

                    // 831 obf: bootstrap._iys
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };

                    // 831 obf: bootstrap._iyu
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_874) {
            const var3: unknown = arg3.method_1385();
            const var4 = (method_4546 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4546)(
                arg0,
                arg3,
                arg8
            );
            method_4552(
                arg0,
                arg1 - var4,
                arg2,
                arg3 as {
                    // 831 obf: bootstrap._zi
                    method_1385: () =>
                        | {
                              method_1391: () => number;
                              method_1394: (arg0: number, arg1: number) => number;
                              method_1393: (arg0: number) => number;
                          }
                        | { method_1386: () => number };

                    // 831 obf: bootstrap._iyq
                    method_1387: () => unknown;

                    // 831 obf: bootstrap._iyp
                    method_1388: (arg0: number) => unknown;

                    // 831 obf: bootstrap._iys
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };

                    // 831 obf: bootstrap._iyu
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_875) {
            const var5: unknown = arg3.method_1385();
            const var6 = (method_4546 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4546)(
                arg0,
                arg3,
                arg8
            );
            field_5321.field_1839 = method_4548(arg0, var6, arg4);
            method_4552(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 831 obf: bootstrap._zi
                    method_1385: () =>
                        | {
                              method_1391: () => number;
                              method_1394: (arg0: number, arg1: number) => number;
                              method_1393: (arg0: number) => number;
                          }
                        | { method_1386: () => number };

                    // 831 obf: bootstrap._iyq
                    method_1387: () => unknown;

                    // 831 obf: bootstrap._iyp
                    method_1388: (arg0: number) => unknown;

                    // 831 obf: bootstrap._iys
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };

                    // 831 obf: bootstrap._iyu
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else {
            throw new Error('672 ' + arg5);
        }
    }

    // 831 obf: bootstrap.bxg._oyv
    static readonly method_1398: (
        arg0: string,
        arg1: {
            // 831 obf: bootstrap._zi
            method_1385: () => { method_1393: (arg0: number) => number; method_1394: (arg0: number, arg1: number) => number };
        },
        arg2?: {
            field_1838: {
                method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown };
                method_798: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ) => number = method_4546;

    // 831 obf: bootstrap.bxg._oyw
    // 831 obf: bootstrap.bxg.h
    static method_1399(
        arg0: string,
        arg1: number,
        arg2: {
            // 831 obf: bootstrap._zi
            method_1385: () => { method_1393: (arg0: number) => number; method_1394: (arg0: number, arg1: number) => number };
        },
        arg3: { field_1838: { method_814: () => { method_791: unknown; method_767: unknown }; method_798: () => unknown }; width: number }[]
    ): number {
        return method_4549(arg0, arg2, arg1, arg3, true).length;
    }

    // 831 obf: bootstrap.bxg._oyy
    // 831 obf: bootstrap.bxg.e
    static method_1400(
        arg0: string,
        arg1: number,
        arg2: {
            // 831 obf: bootstrap._zi
            method_1385: () => { method_1393: (arg0: number) => number; method_1394: (arg0: number, arg1: number) => number };
        },
        arg3: {
            field_1838: { method_814: () => { method_791: unknown; method_767: unknown }; method_798: () => unknown };
            width: number;
        }[],
        arg4: number
    ): string | undefined {
        const var1 = method_4549(arg0, arg2, arg1, arg3, true);
        if (arg4 >= 0 && arg4 < var1.length) {
            return var1[arg4];
        }
        return undefined;
    }

    // 831 obf: bootstrap.bxg._oza
    // 831 obf: bootstrap.bxg.b
    static method_1401(
        arg0: string,
        arg1: number | undefined,
        arg2: number,
        arg3: {
            // 831 obf: bootstrap._zi
            method_1385: () => class_131;
        },
        arg4: { field_1838: { method_814: () => { method_791: unknown; method_767: unknown }; method_798: () => unknown }; width: number }[]
    ): number {
        const var1 = arg3.method_1385();
        if (arg2 === 0) {
            arg2 = var1.method_1391();
        }
        const var2 = (
            method_4549 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg4, arg4_2: boolean) => string[]) &
                typeof method_4549
        )(arg0, arg3, arg1, arg4, true).length;
        const var3 = (var2 - 1) * arg2;
        return var1.method_1386() + var3 + var1.method_1392();
    }

    // 831 obf: bootstrap.bxg._ozc
    // 831 obf: bootstrap.bxg.J
    static method_1402(
        arg0: string,
        arg1: number | undefined,
        arg2: {
            // 831 obf: bootstrap._zi
            method_1385: () => { method_1393: (arg0: number) => number; method_1394: (arg0: number, arg1: number) => number };
        },
        arg3: {
            field_1838: {
                method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown };
                method_798: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = method_4549(arg0, arg2, arg1, arg3, true);
        let var2 = 0;
        for (let var3 = 0; var3 < var1.length; var3++) {
            const var4 = method_4546(var1[var3], arg2, arg3);
            if (var4 > var2) {
                var2 = var4;
            }
        }
        return var2;
    }

    // 831 obf: bootstrap.bxg._ozd
    // 831 obf: bootstrap.bxg.G
    static method_1403(arg0: string): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charCodeAt(var2);
            if (var3 === field_5323) {
                var1 += '<lt>';
            } else if (var3 === field_5324) {
                var1 += '<gt>';
            } else {
                var1 += arg0.charAt(var2);
            }
        }
        return var1;
    }

    // 831 obf: bootstrap.bxg._ozk
    // 831 obf: bootstrap.bxg.C
    static method_1404(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 831 obf: bootstrap._zi
            method_1385: () => class_131;
        },
        arg4: number,
        arg5: {
            field_1838: {
                method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown };
                method_798: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number[] | undefined {
        const var1 = arg3.method_1385();
        if (arg4 <= 0) {
            return [0, var1.method_1386() + arg2];
        }
        if (arg4 > arg0.length) {
            arg4 = arg0.length;
        }
        if (arg2 === 0) {
            arg2 = var1.method_1391();
        }
        const var2 = (
            method_4549 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg5, arg4: boolean) => string[]) &
                typeof method_4549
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
                const var8 = (method_4546 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg5) => number) & typeof method_4546)(
                    var7,
                    arg3,
                    arg5
                );
                const var9 = var1.method_1386() + var5 * arg2;
                return [var8, var9];
            }
            var4 += var6;
            var5++;
        }
    }

    // 831 obf: bootstrap.bxg._ozm
    // 831 obf: bootstrap.bxg.A
    static method_1405(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 831 obf: bootstrap._zi
            method_1385: () => { method_1391: () => number };
        },
        arg4: number,
        arg5: number,
        arg6: {
            field_1838: {
                method_814: () => { method_791: (arg0: unknown) => unknown; method_767: () => unknown };
                method_798: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = arg3.method_1385();
        if (arg2 === 0) {
            arg2 = var1.method_1391();
        }
        const var2 = (
            method_4549 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg6, arg4: boolean) => string[]) &
                typeof method_4549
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
            var7 = (method_4546 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg6) => number) & typeof method_4546)(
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
