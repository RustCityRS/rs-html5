import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_105 } from '../../../unidentified/class_105';
import type { class_21 } from '../../../unidentified/class_21';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { TextAlignment } from './TextAlignment';

// 822 obf: bootstrap.bag.b
let method_4260: (
    arg0: string,
    arg1: {
        // 822 obf: bootstrap._yn
        method_763: () => { method_771: (arg0: number) => number; method_772: (arg0: number, arg1: number) => number };
    },
    arg2?: {
        field_837: { method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown }; method_554: () => unknown };
        width: number;
        height: number;
    }[]
) => number;
// 822 obf: bootstrap.bag.a
let method_4261: (arg0: string) => number;
// 822 obf: bootstrap.bag.H
let method_4262: (arg0: string, arg1: number, arg2: number) => number;
// 822 obf: bootstrap.bag.h
let method_4263: (
    arg0: string,
    arg1: {
        // 822 obf: bootstrap._yn
        method_763: () => { method_771: (arg0: number) => number; method_772: (arg0: number, arg1: number) => number };
    },
    arg2: unknown,
    arg3: { field_837: { method_569: () => { method_403: unknown; method_180: unknown }; method_554: () => unknown }; width: number }[],
    arg4: boolean
) => string[];
// 822 obf: bootstrap.bag.s
let method_4264: (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_837: { method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown }; method_554: () => unknown };
        width: number;
        height: number;
    }[]
) => string;
// 822 obf: bootstrap.bag.r
let field_4664: {
    // 822 obf: bootstrap._ord
    field_838: number;
    // 822 obf: bootstrap._orv
    field_839: number;
    // 822 obf: bootstrap._orx
    field_840: number;
    // 822 obf: bootstrap._bpl
    materialRgba: number;
    // 822 obf: bootstrap._ory
    field_841: number;
    // 822 obf: bootstrap._osa
    field_842: number;
    // 822 obf: bootstrap._osb
    field_843: number;
};
// 822 obf: bootstrap.bag.A
let method_4265: (arg0: number, arg1: number) => void;
// 822 obf: bootstrap.bag.y
let method_4266: (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3: {
        // 822 obf: bootstrap._yn
        method_763: () =>
            | { method_769: () => number; method_772: (arg0: number, arg1: number) => number; method_771: (arg0: number) => number }
            | { method_764: () => number };

        // 822 obf: bootstrap._isz
        method_765: () => unknown;

        // 822 obf: bootstrap._isx
        method_766: (arg0: number) => unknown;

        // 822 obf: bootstrap._ita
        method_767: (arg0: number, arg1: number) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };

        // 822 obf: bootstrap._itb
        method_768: (arg0: number) => { left: number; top: number };
    },
    arg4?: {
        field_837: { method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown }; method_554: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?: {
        // 822 obf: bootstrap.x
        x: number[];
        // 822 obf: bootstrap.y
        y: number[];
    }
) => void;

// 822 obf: bootstrap.bag.z
let field_4665: {
    // 822 obf: bootstrap._lqe
    method_760: (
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

    // 822 obf: bootstrap._lqi
    method_761: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;

    // 822 obf: bootstrap._lqj
    method_762: (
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
// 822 obf: bootstrap.bag.u
const field_4666 = '<'.charCodeAt(0);
// 822 obf: bootstrap.bag.t
const field_4667 = '>'.charCodeAt(0);
// 822 obf: bootstrap.bag.d
const field_4668 = ' '.charCodeAt(0);
// 822 obf: bootstrap.bag.k
const field_4669 = '\xA0'.charCodeAt(0);
// 822 obf: bootstrap.bag.m
const field_4670 = '­'.charCodeAt(0);
// 822 obf: bootstrap.bag.j
const field_4671 = '×'.charCodeAt(0);
// 822 obf: bootstrap.bag.G
const field_4672 = '€'.charCodeAt(0);
// 822 obf: bootstrap.bag.n
const field_4673 = '©'.charCodeAt(0);
// 822 obf: bootstrap.bag.C
const field_4674 = '®'.charCodeAt(0);
// 822 obf: bootstrap.bag.i
const field_4675 = '-'.charCodeAt(0);

// 822 obf: bootstrap.bag.b
method_4260 = (
    arg0: string,
    arg1,
    arg2?: {
        field_837: { method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown }; method_554: () => unknown };
        width: number;
        height: number;
    }[]
): number => {
    const var1 = arg1.method_763();
    let var2 = -1;
    let var3 = -1;
    let var4 = 0;
    const var5 = arg0.length;
    for (let var6 = 0; var6 < var5; var6++) {
        let var7 = CP1252.method_372(arg0.charCodeAt(var6));
        if (var7 === field_4666) {
            var2 = var6;
            continue;
        }
        if (var7 === field_4667 && var2 != -1) {
            const var8 = arg0.substring(var2 + 1, var6);
            var2 = -1;
            var7 = method_4261(var8);
            if (var7 !== -1) {
            } else if (var8.substring(0, 4) === 'img=' && arg2 !== undefined && arg2 !== null) {
                const var9 = var8.substring(4);
                if (+var9 > arg2.length) {
                    continue;
                }
                const var10 = (arg2 as typeof arg2 & Record<string, unknown>)[var9];
                if (var10 === undefined || (var10 as typeof var10 & { field_837: unknown }).field_837 === undefined || (var10 as typeof var10 & { field_837: unknown }).field_837 === null) {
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
            var4 += var1.method_771(var7);
            var4 += var1.method_772(var7, var3);
            var3 = var7;
        }
    }
    return var4;
};

// 822 obf: bootstrap.bag.a
method_4261 = (arg0: string): number => {
    let var1 = -1;
    if (arg0 === 'lt') {
        var1 = field_4666;
    } else if (arg0 === 'gt') {
        var1 = field_4667;
    } else if (arg0 === 'nbsp') {
        var1 = field_4669;
    } else if (arg0 === 'shy') {
        var1 = field_4670;
    } else if (arg0 === 'times') {
        var1 = field_4671;
    } else if (arg0 === 'euro') {
        var1 = field_4672;
    } else if (arg0 === 'copy') {
        var1 = field_4673;
    } else if (arg0 === 'reg') {
        var1 = field_4674;
    }

    return var1;
};

// 822 obf: bootstrap.bag.H
method_4262 = (arg0: string, arg1: number, arg2: number) => {
    let var1 = 0;
    let var2 = false;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        const var4 = arg0.charCodeAt(var3);
        if (var4 === field_4666) {
            var2 = true;
        } else if (var4 === field_4667) {
            var2 = false;
        } else if (!var2 && var4 === field_4668) {
            var1++;
        }
    }
    if (var1 > 0) {
        return (arg2 - arg1) / var1;
    } else {
        return 0;
    }
};

// 822 obf: bootstrap.bag.h
method_4263 = (
    arg0: string,
    arg1,
    arg2: unknown,
    arg3: { field_837: { method_569: () => { method_403: unknown; method_180: unknown }; method_554: () => unknown }; width: number }[],
    arg4: boolean
) => {
    let var1: number;

    const var2 = arg1.method_763();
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
        let var13 = CP1252.method_372(arg0.charCodeAt(var12));
        let var14 = 0;

        if (var13 === field_4666) {
            var8 = var12;
            continue;
        }
        if (var8 !== -1) {
            if (var13 !== field_4667) {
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
                var14 += var2.method_771(field_4666);
                var14 += var2.method_772(field_4666, var9);
                var9 = field_4666;
            } else if (var15 === 'gt') {
                var14 += var2.method_771(field_4667);
                var14 += var2.method_772(field_4667, var9);
                var9 = field_4667;
            } else if (var15 === 'nbsp') {
                var14 += var2.method_771(field_4669);
                var14 += var2.method_772(field_4669, var9);
                var9 = field_4669;
            } else if (var15 === 'shy') {
                var14 += var2.method_771(field_4670);
                var14 += var2.method_772(field_4670, var9);
                var9 = field_4670;
            } else if (var15 === 'times') {
                var14 += var2.method_771(field_4671);
                var14 += var2.method_772(field_4671, var9);
                var9 = field_4671;
            } else if (var15 === 'euro') {
                var14 += var2.method_771(field_4672);
                var14 += var2.method_772(field_4672, var9);
                var9 = field_4672;
            } else if (var15 === 'copy') {
                var14 += var2.method_771(field_4673);
                var14 += var2.method_772(field_4673, var9);
                var9 = field_4673;
            } else if (var15 === 'reg') {
                var14 += var2.method_771(field_4674);
                var14 += var2.method_772(field_4674, var9);
                var9 = field_4674;
            } else if (var15.substring(0, var15.length) === 'img=' && arg3 !== undefined && arg3 !== null) {
                const var16 = var15.substring(4);
                if (+var16 > arg3.length) {
                    continue;
                }
                const var17 = (arg3 as typeof arg3 & Record<string, unknown>)[var16];
                if (var17 === undefined || (var17 as typeof var17 & { field_837: unknown }).field_837 === undefined || (var17 as typeof var17 & { field_837: unknown }).field_837 === null) {
                    continue;
                }
                var14 += (var17 as typeof var17 & { width: number }).width;
                var9 = -1;
            }

            var13 = -1;
        } else {
            var1 = var12;
            var14 += var2.method_771(var13);
            var14 += var2.method_772(var13, var9);
            var9 = var13;
        }
        if (var14 > 0) {
            var3 += var14;
            if (arg2 !== undefined) {
                if (var13 === field_4668) {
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
                if (var13 === field_4675) {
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

// 822 obf: bootstrap.bag.s
method_4264 = (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_837: { method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown }; method_554: () => unknown };
        width: number;
        height: number;
    }[]
): string => arg0;
// 822 obf: bootstrap.bag.r
field_4664 = {} as {
    // 822 obf: bootstrap._ord
    field_838: number;
    // 822 obf: bootstrap._orv
    field_839: number;
    // 822 obf: bootstrap._orx
    field_840: number;
    // 822 obf: bootstrap._bpl
    materialRgba: number;
    // 822 obf: bootstrap._ory
    field_841: number;
    // 822 obf: bootstrap._osa
    field_842: number;
    // 822 obf: bootstrap._osb
    field_843: number;
};

// 822 obf: bootstrap.bag.A
method_4265 = (arg0: number, arg1: number): void => {
    field_4664.field_839 = -1;
    field_4664.field_840 = -1;
    field_4664.materialRgba = field_4664.field_841 = arg0;
    field_4664.field_838 = 0;
    if (arg1 === -1) {
        arg1 = 0;
    }
    field_4664.field_842 = field_4664.field_843 = arg1;
};

// 822 obf: bootstrap.bag.x
const method_4271 = (arg0: string): void => {
    try {
        if (arg0.indexOf('col=') === 0) {
            field_4664.materialRgba = (field_4664.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === '/col') {
            field_4664.materialRgba = (field_4664.materialRgba & 255) | (field_4664.field_841 & 0xffffff00);
        } else if (arg0.indexOf('argb=') === 0) {
            const var1 = parseInt(arg0.substr(5), 16);
            field_4664.materialRgba = ((var1 & 0xffffff) << 8) | ((var1 & 0xff000000) >> 24);
        } else if (arg0 === '/argb') {
            field_4664.materialRgba = field_4664.field_841;
        } else if (arg0.indexOf('str=') === 0) {
            field_4664.field_839 = (field_4664.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === 'str') {
            field_4664.field_839 = (field_4664.materialRgba & 255) | 0x80000000;
        } else if (arg0 === '/str') {
            field_4664.field_839 = -1;
        } else if (arg0.indexOf('u=') === 0) {
            field_4664.field_840 = (field_4664.materialRgba & 255) | ((parseInt(arg0.substr(2), 16) & 0xffffff) << 8);
        } else if (arg0 === 'u') {
            field_4664.field_840 = field_4664.materialRgba & 255;
        } else if (arg0 === '/u') {
            field_4664.field_840 = -1;
        }

        if (arg0.toLowerCase() === 'shad=-1') {
            field_4664.field_842 = 0;
        } else if (arg0.indexOf('shad=') === 0) {
            field_4664.field_842 = (field_4664.materialRgba & 255) | ((parseInt(arg0.substr(5), 16) & 0xffffff) << 8);
        } else if (arg0 === 'shad') {
            field_4664.field_842 = field_4664.materialRgba & 255;
        } else if (arg0 === '/shad') {
            field_4664.field_842 = field_4664.field_843;
        }

        if (arg0 === 'br') {
            method_4265(field_4664.field_841, field_4664.field_843);
        }
    } catch ($ex) {}
};

// 822 obf: bootstrap.bag.y
method_4266 = (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3,
    arg4?: {
        field_837: { method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown }; method_554: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?
): void => {
    const var1 = arg3.method_763();
    arg2 -= (var1 as typeof var1 & { method_769: () => number }).method_769();
    const var2 = arg3.method_765();
    let var3 = arg3.method_766(field_4664.materialRgba);
    let var4: unknown;
    if (field_4664.field_842 !== undefined) {
        var4 = arg3.method_766(field_4664.field_842);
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
        let var8 = CP1252.method_372(arg0.charCodeAt(var7));
        let var9 = arg1;
        let var10 = arg2;
        if (var8 === field_4666) {
            var5 = var7;
            continue;
        }
        if (var8 === field_4667 && var5 != -1) {
            const var11 = arg0.substring(var5 + 1, var7);
            var5 = -1;
            var8 = method_4261(var11);
            if (var8 !== -1) {
            } else if (var11.substring(0, 4) === 'img=' && arg4 !== null && arg4 !== undefined) {
                const var12 = var11.substring(4);
                if (+var12 > arg4.length) {
                    continue;
                }
                const var13 = (arg4 as typeof arg4 & Record<string, unknown>)[var12];
                if (var13 === undefined || (var13 as typeof var13 & { field_837: unknown }).field_837 === undefined || (var13 as typeof var13 & { field_837: unknown }).field_837 === null) {
                    continue;
                }
                if (arg5 !== undefined) {
                    var9 += arg5.x[var7];
                    var10 += arg5.y[var7];
                }
                const var14 = (var13 as typeof var13 & { field_837: { method_569: () => SpriteAtlasManager } }).field_837.method_569();
                const var15 = (var14 as { method_403: (arg0: unknown) => unknown }).method_403(
                    (var13 as typeof var13 & { field_837: { method_554: () => unknown } }).field_837.method_554()
                );
                field_4665.method_760(
                    var9,
                    var10 +
                        (
                            arg3.method_763() as (
                                | {
                                      method_769: () => number;
                                      method_772: (arg0: number, arg1: number) => number;
                                      method_771: (arg0: number) => number;
                                  }
                                | { method_764: () => number }
                            ) & { method_764: () => number }
                        ).method_764() -
                        (var13 as typeof var13 & { height: number }).height,
                    (var13 as typeof var13 & { width: number }).width,
                    (var13 as typeof var13 & { height: number }).height,
                    0xffffffff,
                    (var15 as { field_534: unknown }).field_534,
                    (var15 as { field_535: unknown }).field_535,
                    (var15 as { field_536: unknown }).field_536,
                    (var15 as { field_537: unknown }).field_537,
                    var14.method_180(),
                    false
                );
                arg1 += (var13 as typeof var13 & { width: number }).width;
                continue;
            } else {
                method_4271(var11);
                var3 = arg3.method_766(field_4664.materialRgba);
                if (field_4664.field_842 !== undefined) {
                    var4 = arg3.method_766(field_4664.field_842);
                }
                continue;
            }
        }
        if (var5 === -1) {
            const var16 = (var1 as typeof var1 & { method_772: (arg0: number, arg1: number) => number }).method_772(var8, var6);
            arg1 += var16;
            var9 += var16;
            if (arg5 !== undefined) {
                var9 += arg5.x[var7];
                var10 += arg5.y[var7];
            }
            if (var8 !== field_4668) {
                if (field_4664.field_842 !== undefined) {
                    (
                        method_4272 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3_2: number,
                            arg4: typeof arg3,
                            arg5: typeof var4
                        ) => void) &
                            typeof method_4272
                    )(var8, var9 + 1, var10 + 1, field_4664.field_842, arg3, var4);
                }
                (
                    method_4272 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3_2: number,
                        arg4: typeof arg3,
                        arg5: typeof var3
                    ) => void) &
                        typeof method_4272
                )(var8, var9, var10, field_4664.materialRgba, arg3, var3);
            } else if (field_4664.field_838 > 0) {
                arg1 += field_4664.field_838;
            }

            const var17 = (var1 as typeof var1 & { method_771: (arg0: number) => number }).method_771(var8);
            if (field_4664.field_839 !== -1) {
                field_4665.method_761(
                    var9,
                    var10 + Math.floor((var1 as typeof var1 & { method_769: () => number }).method_769() * 0.6),
                    var17,
                    1,
                    field_4664.field_839,
                    (field_4664.field_839 & 255) !== 255
                );
            }
            if (field_4664.field_840 !== -1) {
                field_4665.method_761(
                    var9,
                    var10 + (var1 as typeof var1 & { method_769: () => number }).method_769() + 1,
                    var17,
                    1,
                    field_4664.field_840,
                    (field_4664.field_840 & 255) !== 255
                );
            }
            arg1 += var17;
            var6 = var8;
        }
    }
};

// 822 obf: bootstrap.bag.D
const method_4272 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: {
        method_767: (arg0: number, arg1: number) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
        method_768: (arg0: number) => { left: number; top: number };
        method_765: () => number;
    },
    arg5: unknown
): void => {
    const var1 = arg4.method_767(arg3, arg0);
    const var2 = arg4.method_768(arg0);
    const var3 = arg4.method_765();
    field_4665.method_762(
        arg1 + var2.left,
        arg2 + var2.top,
        arg1 + var2.left + var3,
        arg2 + var2.top + var3,
        arg3,
        var1.field_534,
        var1.field_535,
        var1.field_536,
        var1.field_537,
        arg5,
        false
    );
};

// 822 obf: bootstrap.bag.v
// 822 obf: bootstrap.bag
export class FontRenderer {
    private constructor() {}

    // 822 obf: bootstrap.bag._bg
    static method_1(arg0: class_105): void {
        field_4665 = arg0;
    }

    // 822 obf: bootstrap.bag._orf
    static method_773(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 822 obf: bootstrap._yn
            method_763: () => { method_764: () => number };

            // 822 obf: bootstrap._isz
            method_765: () => unknown;

            // 822 obf: bootstrap._isx
            method_766: (arg0: number) => unknown;

            // 822 obf: bootstrap._ita
            method_767: (arg0: number, arg1: number) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };

            // 822 obf: bootstrap._itb
            method_768: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7?: number,
        arg8?: {
            field_837: {
                method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown };
                method_554: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4265(arg6, arg7!);
        arg2 += arg3.method_763().method_764();
        if (arg5 === TextAlignment.field_528) {
            method_4266(arg0, arg1, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_529) {
            const var1 = (method_4260 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4260)(
                arg0,
                arg3,
                arg8
            );
            method_4266(arg0, arg1 - Math.floor(var1 / 2), arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_530) {
            const var2 = (method_4260 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4260)(
                arg0,
                arg3,
                arg8
            );
            method_4266(arg0, arg1 - var2, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_531) {
            const var3 = (method_4260 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4260)(
                arg0,
                arg3,
                arg8
            );
            field_4664.field_838 = method_4262(arg0, var3, arg4);
            method_4266(arg0, arg1, arg2, arg3, arg8, undefined);
        } else {
            throw new Error('1407 ' + arg5);
        }
    }

    // 822 obf: bootstrap.bag._ori
    static method_774(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 822 obf: bootstrap._yn
            method_763: () => class_21;

            // 822 obf: bootstrap._isz
            method_765: () => unknown;

            // 822 obf: bootstrap._isx
            method_766: (arg0: number) => unknown;

            // 822 obf: bootstrap._ita
            method_767: (arg0: number, arg1: number) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };

            // 822 obf: bootstrap._itb
            method_768: (arg0: number) => { left: number; top: number };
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
            field_837: {
                method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown };
                method_554: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg13?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4265(arg10, arg11);
        const var1 = arg3.method_763();
        if (arg8 === 0) {
            arg8 = var1.method_769();
        }
        let var2: number | undefined;
        if (arg5 < var1.method_764() + var1.method_770() + arg8 && arg5 < arg8 + arg8) {
            var2 = undefined;
        } else {
            var2 = arg4;
        }
        let var3 = (
            method_4263 as ((arg0: string, arg1: typeof arg3, arg2: typeof var2, arg3_2: typeof arg12, arg4: boolean) => string[]) &
                typeof method_4263
        )(arg0, arg3, var2, arg12, true);
        if (arg9 === undefined) {
            arg9 = Math.floor(arg5 / arg8);
            if (arg9 <= 0) {
                arg9 = 1;
            }
        }
        if (arg9 > 0 && var3.length > arg9) {
            var3 = var3.slice(0, arg9);
            var3[var3.length - 1] = method_4264(var3[var3.length - 1], arg4, arg12);
        }
        let var4 = 0;
        if (arg7 === TextAlignment.field_531 && var3.length === 1) {
            arg7 = TextAlignment.field_529;
        }
        if (arg7 === TextAlignment.field_528) {
            var4 = arg2 + var1.method_764();
        } else if (arg7 === TextAlignment.field_529) {
            var4 = arg2 + var1.method_764() + Math.floor((arg5 - var1.method_764() - var1.method_770() - (var3.length - 1) * arg8) / 2);
        } else if (arg7 === TextAlignment.field_530) {
            var4 = arg2 + arg5 - var1.method_770() - (var3.length - 1) * arg8;
        } else if (arg7 === TextAlignment.field_531) {
            let var5 = Math.floor((arg5 - var1.method_764() - var1.method_770() - (var3.length - 1) * arg8) / (var3.length + 1));
            if (var5 < 0) {
                var5 = 0;
            }
            var4 = arg2 + var1.method_764() + var5;
            arg8 += var5;
        }

        for (let var6 = 0; var6 < var3.length; var6++) {
            if (arg6 === TextAlignment.field_528) {
                method_4266(var3[var6], arg1, var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_529) {
                const var7 = (method_4260 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4260)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_4266(var3[var6], arg1 + Math.floor((arg4 - var7) / 2), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_530) {
                const var8 = (method_4260 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4260)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_4266(var3[var6], arg1 + (arg4 - var8), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_531) {
                if (var6 === var3.length - 1) {
                    field_4664.field_838 = 0;
                    method_4266(var3[var6], arg1, var4, arg3, arg12, undefined);
                } else {
                    const var9 = (method_4260 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_4260)(
                        var3[var6],
                        arg3,
                        arg12
                    );
                    field_4664.field_838 = method_4262(var3[var6], var9, arg4);
                    method_4266(var3[var6], arg1, var4, arg3, arg12, undefined);
                }
            } else {
                throw new Error('1408 ');
            }

            var4 += arg8;
        }
    }

    // 822 obf: bootstrap.bag._ork
    static method_775(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 822 obf: bootstrap._yn
            method_763: () => unknown;

            // 822 obf: bootstrap._isz
            method_765: () => unknown;

            // 822 obf: bootstrap._isx
            method_766: (arg0: number) => unknown;

            // 822 obf: bootstrap._ita
            method_767: (arg0: number, arg1: number) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };

            // 822 obf: bootstrap._itb
            method_768: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            field_837: {
                method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown };
                method_554: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9: unknown,
        arg10: {
            // 822 obf: bootstrap.x
            x: number[];
            // 822 obf: bootstrap.y
            y: number[];
        }
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_4265(arg6, arg7);
        if (arg5 === TextAlignment.field_528) {
            method_4266(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 822 obf: bootstrap._yn
                    method_763: () =>
                        | {
                              method_769: () => number;
                              method_772: (arg0: number, arg1: number) => number;
                              method_771: (arg0: number) => number;
                          }
                        | { method_764: () => number };

                    // 822 obf: bootstrap._isz
                    method_765: () => unknown;

                    // 822 obf: bootstrap._isx
                    method_766: (arg0: number) => unknown;

                    // 822 obf: bootstrap._ita
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };

                    // 822 obf: bootstrap._itb
                    method_768: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_529) {
            const var1: unknown = arg3.method_763();
            const var2 = (method_4260 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4260)(
                arg0,
                arg3,
                arg8
            );
            method_4266(
                arg0,
                arg1 - Math.floor(var2 / 2),
                arg2,
                arg3 as {
                    // 822 obf: bootstrap._yn
                    method_763: () =>
                        | {
                              method_769: () => number;
                              method_772: (arg0: number, arg1: number) => number;
                              method_771: (arg0: number) => number;
                          }
                        | { method_764: () => number };

                    // 822 obf: bootstrap._isz
                    method_765: () => unknown;

                    // 822 obf: bootstrap._isx
                    method_766: (arg0: number) => unknown;

                    // 822 obf: bootstrap._ita
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };

                    // 822 obf: bootstrap._itb
                    method_768: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_530) {
            const var3: unknown = arg3.method_763();
            const var4 = (method_4260 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4260)(
                arg0,
                arg3,
                arg8
            );
            method_4266(
                arg0,
                arg1 - var4,
                arg2,
                arg3 as {
                    // 822 obf: bootstrap._yn
                    method_763: () =>
                        | {
                              method_769: () => number;
                              method_772: (arg0: number, arg1: number) => number;
                              method_771: (arg0: number) => number;
                          }
                        | { method_764: () => number };

                    // 822 obf: bootstrap._isz
                    method_765: () => unknown;

                    // 822 obf: bootstrap._isx
                    method_766: (arg0: number) => unknown;

                    // 822 obf: bootstrap._ita
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };

                    // 822 obf: bootstrap._itb
                    method_768: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_531) {
            const var5: unknown = arg3.method_763();
            const var6 = (method_4260 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_4260)(
                arg0,
                arg3,
                arg8
            );
            field_4664.field_838 = method_4262(arg0, var6, arg4);
            method_4266(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 822 obf: bootstrap._yn
                    method_763: () =>
                        | {
                              method_769: () => number;
                              method_772: (arg0: number, arg1: number) => number;
                              method_771: (arg0: number) => number;
                          }
                        | { method_764: () => number };

                    // 822 obf: bootstrap._isz
                    method_765: () => unknown;

                    // 822 obf: bootstrap._isx
                    method_766: (arg0: number) => unknown;

                    // 822 obf: bootstrap._ita
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };

                    // 822 obf: bootstrap._itb
                    method_768: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else {
            throw new Error('1409 ' + arg5);
        }
    }

    // 822 obf: bootstrap.bag._orm
    static readonly method_776: (
        arg0: string,
        arg1: {
            // 822 obf: bootstrap._yn
            method_763: () => { method_771: (arg0: number) => number; method_772: (arg0: number, arg1: number) => number };
        },
        arg2?: {
            field_837: {
                method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown };
                method_554: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ) => number = method_4260;

    // 822 obf: bootstrap.bag._oro
    // 822 obf: bootstrap.bag.I
    static method_777(
        arg0: string,
        arg1: number,
        arg2: {
            // 822 obf: bootstrap._yn
            method_763: () => { method_771: (arg0: number) => number; method_772: (arg0: number, arg1: number) => number };
        },
        arg3: { field_837: { method_569: () => { method_403: unknown; method_180: unknown }; method_554: () => unknown }; width: number }[]
    ): number {
        return method_4263(arg0, arg2, arg1, arg3, true).length;
    }

    // 822 obf: bootstrap.bag._orq
    // 822 obf: bootstrap.bag.F
    static method_778(
        arg0: string,
        arg1: number | undefined,
        arg2: number,
        arg3: {
            // 822 obf: bootstrap._yn
            method_763: () => class_21;
        },
        arg4: { field_837: { method_569: () => { method_403: unknown; method_180: unknown }; method_554: () => unknown }; width: number }[]
    ): number {
        const var1 = arg3.method_763();
        if (arg2 === 0) {
            arg2 = var1.method_769();
        }
        const var2 = (
            method_4263 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg4, arg4_2: boolean) => string[]) &
                typeof method_4263
        )(arg0, arg3, arg1, arg4, true).length;
        const var3 = (var2 - 1) * arg2;
        return var1.method_764() + var3 + var1.method_770();
    }

    // 822 obf: bootstrap.bag._ors
    // 822 obf: bootstrap.bag.E
    static method_779(
        arg0: string,
        arg1: number | undefined,
        arg2: {
            // 822 obf: bootstrap._yn
            method_763: () => { method_771: (arg0: number) => number; method_772: (arg0: number, arg1: number) => number };
        },
        arg3: {
            field_837: {
                method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown };
                method_554: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = method_4263(arg0, arg2, arg1, arg3, true);
        let var2 = 0;
        for (let var3 = 0; var3 < var1.length; var3++) {
            const var4 = method_4260(var1[var3], arg2, arg3);
            if (var4 > var2) {
                var2 = var4;
            }
        }
        return var2;
    }

    // 822 obf: bootstrap.bag._ort
    // 822 obf: bootstrap.bag.B
    static method_780(arg0: string): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charCodeAt(var2);
            if (var3 === field_4666) {
                var1 += '<lt>';
            } else if (var3 === field_4667) {
                var1 += '<gt>';
            } else {
                var1 += arg0.charAt(var2);
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.bag._osc
    // 822 obf: bootstrap.bag.q
    static method_781(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 822 obf: bootstrap._yn
            method_763: () => class_21;
        },
        arg4: number,
        arg5: {
            field_837: {
                method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown };
                method_554: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number[] | undefined {
        const var1 = arg3.method_763();
        if (arg4 <= 0) {
            return [0, var1.method_764() + arg2];
        }
        if (arg4 > arg0.length) {
            arg4 = arg0.length;
        }
        if (arg2 === 0) {
            arg2 = var1.method_769();
        }
        const var2 = (
            method_4263 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg5, arg4: boolean) => string[]) &
                typeof method_4263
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
                const var8 = (method_4260 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg5) => number) & typeof method_4260)(
                    var7,
                    arg3,
                    arg5
                );
                const var9 = var1.method_764() + var5 * arg2;
                return [var8, var9];
            }
            var4 += var6;
            var5++;
        }
    }

    // 822 obf: bootstrap.bag._osd
    // 822 obf: bootstrap.bag.o
    static method_782(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 822 obf: bootstrap._yn
            method_763: () => { method_769: () => number };
        },
        arg4: number,
        arg5: number,
        arg6: {
            field_837: {
                method_569: () => { method_403: (arg0: unknown) => unknown; method_180: () => unknown };
                method_554: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = arg3.method_763();
        if (arg2 === 0) {
            arg2 = var1.method_769();
        }
        const var2 = (
            method_4263 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg6, arg4: boolean) => string[]) &
                typeof method_4263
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
            var7 = (method_4260 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg6) => number) & typeof method_4260)(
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
