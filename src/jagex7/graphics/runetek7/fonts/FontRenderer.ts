import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_104 } from '../../../unidentified/class_104';
import type { class_113 } from '../../../unidentified/class_113';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { TextAlignment } from './TextAlignment';

// 780 obf: bootstrap.wm.u
let method_3945: (
    arg0: string,
    arg1: {
        // 780 obf: bootstrap._yl
        method_229: () => { method_237: (arg0: number) => number; method_238: (arg0: number, arg1: number) => number };
    },
    arg2?: {
        field_465: { method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown }; method_243: () => unknown };
        width: number;
        height: number;
    }[]
) => number;
// 780 obf: bootstrap.wm.a
let method_3946: (arg0: string) => number;
// 780 obf: bootstrap.wm.G
let method_3947: (arg0: string, arg1: number, arg2: number) => number;
// 780 obf: bootstrap.wm.f
let method_3948: (
    arg0: string,
    arg1: {
        // 780 obf: bootstrap._yl
        method_229: () => { method_237: (arg0: number) => number; method_238: (arg0: number, arg1: number) => number };
    },
    arg2: unknown,
    arg3: { field_465: { method_240: () => { method_241: unknown; method_242: unknown }; method_243: () => unknown }; width: number }[],
    arg4: boolean
) => string[];
// 780 obf: bootstrap.wm.q
let method_3949: (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_465: { method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown }; method_243: () => unknown };
        width: number;
        height: number;
    }[]
) => string;
// 780 obf: bootstrap.wm.p
let field_4238: {
    // 780 obf: bootstrap._oeb
    field_466: number;
    // 780 obf: bootstrap._oes
    field_467: number;
    // 780 obf: bootstrap._oet
    field_468: number;
    // 780 obf: bootstrap._bpj
    materialRgba: number;
    // 780 obf: bootstrap._oev
    field_469: number;
    // 780 obf: bootstrap._oew
    field_470: number;
    // 780 obf: bootstrap._oey
    field_471: number;
};
// 780 obf: bootstrap.wm.C
let method_3950: (arg0: number, arg1: number) => void;
// 780 obf: bootstrap.wm.A
let method_3951: (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3: {
        // 780 obf: bootstrap._yl
        method_229: () =>
            | { method_235: () => number; method_238: (arg0: number, arg1: number) => number; method_237: (arg0: number) => number }
            | { method_230: () => number };

        // 780 obf: bootstrap._imc
        method_231: () => unknown;

        // 780 obf: bootstrap._imb
        method_232: (arg0: number) => unknown;

        // 780 obf: bootstrap._ime
        method_233: (arg0: number, arg1: number) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };

        // 780 obf: bootstrap._imh
        method_234: (arg0: number) => { left: number; top: number };
    },
    arg4?: {
        field_465: { method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown }; method_243: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?: {
        // 780 obf: bootstrap.x
        x: number[];
        // 780 obf: bootstrap.y
        y: number[];
    }
) => void;

// 780 obf: bootstrap.wm.t
let field_4239: {
    // 780 obf: bootstrap._lhm
    method_226: (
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

    // 780 obf: bootstrap._lhq
    method_227: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;

    // 780 obf: bootstrap._lhs
    method_228: (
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
// 780 obf: bootstrap.wm.v
const field_4240 = '<'.charCodeAt(0);
// 780 obf: bootstrap.wm.s
const field_4241 = '>'.charCodeAt(0);
// 780 obf: bootstrap.wm.b
const field_4242 = ' '.charCodeAt(0);
// 780 obf: bootstrap.wm.i
const field_4243 = '\xA0'.charCodeAt(0);
// 780 obf: bootstrap.wm.j
const field_4244 = '­'.charCodeAt(0);
// 780 obf: bootstrap.wm.h
const field_4245 = '×'.charCodeAt(0);
// 780 obf: bootstrap.wm.F
const field_4246 = '€'.charCodeAt(0);
// 780 obf: bootstrap.wm.n
const field_4247 = '©'.charCodeAt(0);
// 780 obf: bootstrap.wm.D
const field_4248 = '®'.charCodeAt(0);
// 780 obf: bootstrap.wm.g
const field_4249 = '-'.charCodeAt(0);

// 780 obf: bootstrap.wm.u
method_3945 = (
    arg0: string,
    arg1,
    arg2?: {
        field_465: { method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown }; method_243: () => unknown };
        width: number;
        height: number;
    }[]
): number => {
    const var1 = arg1.method_229();
    let var2 = -1;
    let var3 = -1;
    let var4 = 0;
    const var5 = arg0.length;
    for (let var6 = 0; var6 < var5; var6++) {
        let var7 = CP1252.method_220(arg0.charCodeAt(var6));
        if (var7 === field_4240) {
            var2 = var6;
            continue;
        }
        if (var7 === field_4241 && var2 != -1) {
            const var8 = arg0.substring(var2 + 1, var6);
            var2 = -1;
            var7 = method_3946(var8);
            if (var7 !== -1) {
            } else if (var8.substring(0, 4) === 'img=' && arg2 !== undefined && arg2 !== null) {
                const var9 = var8.substring(4);
                if (+var9 > arg2.length) {
                    continue;
                }
                const var10 = (arg2 as typeof arg2 & Record<string, unknown>)[var9];
                if (var10 === undefined || (var10 as typeof var10 & { field_465: unknown }).field_465 === undefined || (var10 as typeof var10 & { field_465: unknown }).field_465 === null) {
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
            var4 += var1.method_237(var7);
            var4 += var1.method_238(var7, var3);
            var3 = var7;
        }
    }
    return var4;
};

// 780 obf: bootstrap.wm.a
method_3946 = (arg0: string): number => {
    let var1 = -1;
    if (arg0 === 'lt') {
        var1 = field_4240;
    } else if (arg0 === 'gt') {
        var1 = field_4241;
    } else if (arg0 === 'nbsp') {
        var1 = field_4243;
    } else if (arg0 === 'shy') {
        var1 = field_4244;
    } else if (arg0 === 'times') {
        var1 = field_4245;
    } else if (arg0 === 'euro') {
        var1 = field_4246;
    } else if (arg0 === 'copy') {
        var1 = field_4247;
    } else if (arg0 === 'reg') {
        var1 = field_4248;
    }

    return var1;
};

// 780 obf: bootstrap.wm.G
method_3947 = (arg0: string, arg1: number, arg2: number) => {
    let var1 = 0;
    let var2 = false;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        const var4 = arg0.charCodeAt(var3);
        if (var4 === field_4240) {
            var2 = true;
        } else if (var4 === field_4241) {
            var2 = false;
        } else if (!var2 && var4 === field_4242) {
            var1++;
        }
    }
    if (var1 > 0) {
        return (arg2 - arg1) / var1;
    } else {
        return 0;
    }
};

// 780 obf: bootstrap.wm.f
method_3948 = (
    arg0: string,
    arg1,
    arg2: unknown,
    arg3: { field_465: { method_240: () => { method_241: unknown; method_242: unknown }; method_243: () => unknown }; width: number }[],
    arg4: boolean
) => {
    let var1: number;

    const var2 = arg1.method_229();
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
        let var13 = CP1252.method_220(arg0.charCodeAt(var12));
        let var14 = 0;

        if (var13 === field_4240) {
            var8 = var12;
            continue;
        }
        if (var8 !== -1) {
            if (var13 !== field_4241) {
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
                var14 += var2.method_237(field_4240);
                var14 += var2.method_238(field_4240, var9);
                var9 = field_4240;
            } else if (var15 === 'gt') {
                var14 += var2.method_237(field_4241);
                var14 += var2.method_238(field_4241, var9);
                var9 = field_4241;
            } else if (var15 === 'nbsp') {
                var14 += var2.method_237(field_4243);
                var14 += var2.method_238(field_4243, var9);
                var9 = field_4243;
            } else if (var15 === 'shy') {
                var14 += var2.method_237(field_4244);
                var14 += var2.method_238(field_4244, var9);
                var9 = field_4244;
            } else if (var15 === 'times') {
                var14 += var2.method_237(field_4245);
                var14 += var2.method_238(field_4245, var9);
                var9 = field_4245;
            } else if (var15 === 'euro') {
                var14 += var2.method_237(field_4246);
                var14 += var2.method_238(field_4246, var9);
                var9 = field_4246;
            } else if (var15 === 'copy') {
                var14 += var2.method_237(field_4247);
                var14 += var2.method_238(field_4247, var9);
                var9 = field_4247;
            } else if (var15 === 'reg') {
                var14 += var2.method_237(field_4248);
                var14 += var2.method_238(field_4248, var9);
                var9 = field_4248;
            } else if (var15.substring(0, var15.length) === 'img=' && arg3 !== undefined && arg3 !== null) {
                const var16 = var15.substring(4);
                if (+var16 > arg3.length) {
                    continue;
                }
                const var17 = (arg3 as typeof arg3 & Record<string, unknown>)[var16];
                if (var17 === undefined || (var17 as typeof var17 & { field_465: unknown }).field_465 === undefined || (var17 as typeof var17 & { field_465: unknown }).field_465 === null) {
                    continue;
                }
                var14 += (var17 as typeof var17 & { width: number }).width;
                var9 = -1;
            }

            var13 = -1;
        } else {
            var1 = var12;
            var14 += var2.method_237(var13);
            var14 += var2.method_238(var13, var9);
            var9 = var13;
        }
        if (var14 > 0) {
            var3 += var14;
            if (arg2 !== undefined) {
                if (var13 === field_4242) {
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
                if (var13 === field_4249) {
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

// 780 obf: bootstrap.wm.q
method_3949 = (
    arg0: string,
    arg1?: unknown,
    arg2?: {
        field_465: { method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown }; method_243: () => unknown };
        width: number;
        height: number;
    }[]
): string => arg0;
// 780 obf: bootstrap.wm.p
field_4238 = {} as {
    // 780 obf: bootstrap._oeb
    field_466: number;
    // 780 obf: bootstrap._oes
    field_467: number;
    // 780 obf: bootstrap._oet
    field_468: number;
    // 780 obf: bootstrap._bpj
    materialRgba: number;
    // 780 obf: bootstrap._oev
    field_469: number;
    // 780 obf: bootstrap._oew
    field_470: number;
    // 780 obf: bootstrap._oey
    field_471: number;
};

// 780 obf: bootstrap.wm.C
method_3950 = (arg0: number, arg1: number): void => {
    field_4238.field_467 = -1;
    field_4238.field_468 = -1;
    field_4238.materialRgba = field_4238.field_469 = arg0;
    field_4238.field_466 = 0;
    if (arg1 === -1) {
        arg1 = 0;
    }
    field_4238.field_470 = field_4238.field_471 = arg1;
};

// 780 obf: bootstrap.wm.d
const method_3956 = (arg0: string): void => {
    try {
        if (arg0.indexOf('col=') === 0) {
            field_4238.materialRgba = (field_4238.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === '/col') {
            field_4238.materialRgba = (field_4238.materialRgba & 255) | (field_4238.field_469 & 0xffffff00);
        } else if (arg0.indexOf('argb=') === 0) {
            const var1 = parseInt(arg0.substr(5), 16);
            field_4238.materialRgba = ((var1 & 0xffffff) << 8) | ((var1 & 0xff000000) >> 24);
        } else if (arg0 === '/argb') {
            field_4238.materialRgba = field_4238.field_469;
        } else if (arg0.indexOf('str=') === 0) {
            field_4238.field_467 = (field_4238.materialRgba & 255) | ((parseInt(arg0.substr(4), 16) & 0xffffff) << 8);
        } else if (arg0 === 'str') {
            field_4238.field_467 = (field_4238.materialRgba & 255) | 0x80000000;
        } else if (arg0 === '/str') {
            field_4238.field_467 = -1;
        } else if (arg0.indexOf('u=') === 0) {
            field_4238.field_468 = (field_4238.materialRgba & 255) | ((parseInt(arg0.substr(2), 16) & 0xffffff) << 8);
        } else if (arg0 === 'u') {
            field_4238.field_468 = field_4238.materialRgba & 255;
        } else if (arg0 === '/u') {
            field_4238.field_468 = -1;
        }

        if (arg0.toLowerCase() === 'shad=-1') {
            field_4238.field_470 = 0;
        } else if (arg0.indexOf('shad=') === 0) {
            field_4238.field_470 = (field_4238.materialRgba & 255) | ((parseInt(arg0.substr(5), 16) & 0xffffff) << 8);
        } else if (arg0 === 'shad') {
            field_4238.field_470 = field_4238.materialRgba & 255;
        } else if (arg0 === '/shad') {
            field_4238.field_470 = field_4238.field_471;
        }

        if (arg0 === 'br') {
            method_3950(field_4238.field_469, field_4238.field_471);
        }
    } catch ($ex) {}
};

// 780 obf: bootstrap.wm.A
method_3951 = (
    arg0: string,
    arg1: number,
    arg2: number,
    arg3,
    arg4?: {
        field_465: { method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown }; method_243: () => unknown };
        height: number;
        width: number;
    }[],
    arg5?
): void => {
    const var1 = arg3.method_229();
    arg2 -= (var1 as typeof var1 & { method_235: () => number }).method_235();
    const var2 = arg3.method_231();
    let var3 = arg3.method_232(field_4238.materialRgba);
    let var4: unknown;
    if (field_4238.field_470 !== undefined) {
        var4 = arg3.method_232(field_4238.field_470);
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
        let var8 = CP1252.method_220(arg0.charCodeAt(var7));
        let var9 = arg1;
        let var10 = arg2;
        if (var8 === field_4240) {
            var5 = var7;
            continue;
        }
        if (var8 === field_4241 && var5 != -1) {
            const var11 = arg0.substring(var5 + 1, var7);
            var5 = -1;
            var8 = method_3946(var11);
            if (var8 !== -1) {
            } else if (var11.substring(0, 4) === 'img=' && arg4 !== null && arg4 !== undefined) {
                const var12 = var11.substring(4);
                if (+var12 > arg4.length) {
                    continue;
                }
                const var13 = (arg4 as typeof arg4 & Record<string, unknown>)[var12];
                if (var13 === undefined || (var13 as typeof var13 & { field_465: unknown }).field_465 === undefined || (var13 as typeof var13 & { field_465: unknown }).field_465 === null) {
                    continue;
                }
                if (arg5 !== undefined) {
                    var9 += arg5.x[var7];
                    var10 += arg5.y[var7];
                }
                const var14 = (var13 as typeof var13 & { field_465: { method_240: () => SpriteAtlasManager } }).field_465.method_240();
                const var15 = (var14 as { method_241: (arg0: unknown) => unknown }).method_241(
                    (var13 as typeof var13 & { field_465: { method_243: () => unknown } }).field_465.method_243()
                );
                field_4239.method_226(
                    var9,
                    var10 +
                        (
                            arg3.method_229() as (
                                | {
                                      method_235: () => number;
                                      method_238: (arg0: number, arg1: number) => number;
                                      method_237: (arg0: number) => number;
                                  }
                                | { method_230: () => number }
                            ) & { method_230: () => number }
                        ).method_230() -
                        (var13 as typeof var13 & { height: number }).height,
                    (var13 as typeof var13 & { width: number }).width,
                    (var13 as typeof var13 & { height: number }).height,
                    0xffffffff,
                    (var15 as { field_461: unknown }).field_461,
                    (var15 as { field_462: unknown }).field_462,
                    (var15 as { field_463: unknown }).field_463,
                    (var15 as { field_464: unknown }).field_464,
                    var14.method_242(),
                    false
                );
                arg1 += (var13 as typeof var13 & { width: number }).width;
                continue;
            } else {
                method_3956(var11);
                var3 = arg3.method_232(field_4238.materialRgba);
                if (field_4238.field_470 !== undefined) {
                    var4 = arg3.method_232(field_4238.field_470);
                }
                continue;
            }
        }
        if (var5 === -1) {
            const var16 = (var1 as typeof var1 & { method_238: (arg0: number, arg1: number) => number }).method_238(var8, var6);
            arg1 += var16;
            var9 += var16;
            if (arg5 !== undefined) {
                var9 += arg5.x[var7];
                var10 += arg5.y[var7];
            }
            if (var8 !== field_4242) {
                if (field_4238.field_470 !== undefined) {
                    (
                        method_3957 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3_2: number,
                            arg4: typeof arg3,
                            arg5: typeof var4
                        ) => void) &
                            typeof method_3957
                    )(var8, var9 + 1, var10 + 1, field_4238.field_470, arg3, var4);
                }
                (
                    method_3957 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3_2: number,
                        arg4: typeof arg3,
                        arg5: typeof var3
                    ) => void) &
                        typeof method_3957
                )(var8, var9, var10, field_4238.materialRgba, arg3, var3);
            } else if (field_4238.field_466 > 0) {
                arg1 += field_4238.field_466;
            }

            const var17 = (var1 as typeof var1 & { method_237: (arg0: number) => number }).method_237(var8);
            if (field_4238.field_467 !== -1) {
                field_4239.method_227(
                    var9,
                    var10 + Math.floor((var1 as typeof var1 & { method_235: () => number }).method_235() * 0.6),
                    var17,
                    1,
                    field_4238.field_467,
                    (field_4238.field_467 & 255) !== 255
                );
            }
            if (field_4238.field_468 !== -1) {
                field_4239.method_227(
                    var9,
                    var10 + (var1 as typeof var1 & { method_235: () => number }).method_235() + 1,
                    var17,
                    1,
                    field_4238.field_468,
                    (field_4238.field_468 & 255) !== 255
                );
            }
            arg1 += var17;
            var6 = var8;
        }
    }
};

// 780 obf: bootstrap.wm.E
const method_3957 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: {
        method_233: (arg0: number, arg1: number) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
        method_234: (arg0: number) => { left: number; top: number };
        method_231: () => number;
    },
    arg5: unknown
): void => {
    const var1 = arg4.method_233(arg3, arg0);
    const var2 = arg4.method_234(arg0);
    const var3 = arg4.method_231();
    field_4239.method_228(
        arg1 + var2.left,
        arg2 + var2.top,
        arg1 + var2.left + var3,
        arg2 + var2.top + var3,
        arg3,
        var1.field_461,
        var1.field_462,
        var1.field_463,
        var1.field_464,
        arg5,
        false
    );
};

// 780 obf: bootstrap.wm.y
// 780 obf: bootstrap.wm
export class FontRenderer {
    private constructor() {}

    // 780 obf: bootstrap.wm._bi
    static method_7(arg0: class_104): void {
        field_4239 = arg0;
    }

    // 780 obf: bootstrap.wm._oed
    static method_239(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 780 obf: bootstrap._yl
            method_229: () => { method_230: () => number };

            // 780 obf: bootstrap._imc
            method_231: () => unknown;

            // 780 obf: bootstrap._imb
            method_232: (arg0: number) => unknown;

            // 780 obf: bootstrap._ime
            method_233: (arg0: number, arg1: number) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };

            // 780 obf: bootstrap._imh
            method_234: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7?: number,
        arg8?: {
            field_465: {
                method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown };
                method_243: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_3950(arg6, arg7!);
        arg2 += arg3.method_229().method_230();
        if (arg5 === TextAlignment.field_457) {
            method_3951(arg0, arg1, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_458) {
            const var1 = (method_3945 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_3945)(
                arg0,
                arg3,
                arg8
            );
            method_3951(arg0, arg1 - Math.floor(var1 / 2), arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_459) {
            const var2 = (method_3945 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_3945)(
                arg0,
                arg3,
                arg8
            );
            method_3951(arg0, arg1 - var2, arg2, arg3, arg8, undefined);
        } else if (arg5 === TextAlignment.field_460) {
            const var3 = (method_3945 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_3945)(
                arg0,
                arg3,
                arg8
            );
            field_4238.field_466 = method_3947(arg0, var3, arg4);
            method_3951(arg0, arg1, arg2, arg3, arg8, undefined);
        } else {
            throw new Error('1273 ' + arg5);
        }
    }

    // 780 obf: bootstrap.wm._oeg
    static method_244(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 780 obf: bootstrap._yl
            method_229: () => class_113;

            // 780 obf: bootstrap._imc
            method_231: () => unknown;

            // 780 obf: bootstrap._imb
            method_232: (arg0: number) => unknown;

            // 780 obf: bootstrap._ime
            method_233: (arg0: number, arg1: number) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };

            // 780 obf: bootstrap._imh
            method_234: (arg0: number) => { left: number; top: number };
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
            field_465: {
                method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown };
                method_243: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg13?: unknown
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_3950(arg10, arg11);
        const var1 = arg3.method_229();
        if (arg8 === 0) {
            arg8 = var1.method_235();
        }
        let var2: number | undefined;
        if (arg5 < var1.method_230() + var1.method_236() + arg8 && arg5 < arg8 + arg8) {
            var2 = undefined;
        } else {
            var2 = arg4;
        }
        let var3 = (
            method_3948 as ((arg0: string, arg1: typeof arg3, arg2: typeof var2, arg3_2: typeof arg12, arg4: boolean) => string[]) &
                typeof method_3948
        )(arg0, arg3, var2, arg12, true);
        if (arg9 === undefined) {
            arg9 = Math.floor(arg5 / arg8);
            if (arg9 <= 0) {
                arg9 = 1;
            }
        }
        if (arg9 > 0 && var3.length > arg9) {
            var3 = var3.slice(0, arg9);
            var3[var3.length - 1] = method_3949(var3[var3.length - 1], arg4, arg12);
        }
        let var4 = 0;
        if (arg7 === TextAlignment.field_460 && var3.length === 1) {
            arg7 = TextAlignment.field_458;
        }
        if (arg7 === TextAlignment.field_457) {
            var4 = arg2 + var1.method_230();
        } else if (arg7 === TextAlignment.field_458) {
            var4 = arg2 + var1.method_230() + Math.floor((arg5 - var1.method_230() - var1.method_236() - (var3.length - 1) * arg8) / 2);
        } else if (arg7 === TextAlignment.field_459) {
            var4 = arg2 + arg5 - var1.method_236() - (var3.length - 1) * arg8;
        } else if (arg7 === TextAlignment.field_460) {
            let var5 = Math.floor((arg5 - var1.method_230() - var1.method_236() - (var3.length - 1) * arg8) / (var3.length + 1));
            if (var5 < 0) {
                var5 = 0;
            }
            var4 = arg2 + var1.method_230() + var5;
            arg8 += var5;
        }

        for (let var6 = 0; var6 < var3.length; var6++) {
            if (arg6 === TextAlignment.field_457) {
                method_3951(var3[var6], arg1, var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_458) {
                const var7 = (method_3945 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_3945)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_3951(var3[var6], arg1 + Math.floor((arg4 - var7) / 2), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_459) {
                const var8 = (method_3945 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_3945)(
                    var3[var6],
                    arg3,
                    arg12
                );
                method_3951(var3[var6], arg1 + (arg4 - var8), var4, arg3, arg12, undefined);
            } else if (arg6 === TextAlignment.field_460) {
                if (var6 === var3.length - 1) {
                    field_4238.field_466 = 0;
                    method_3951(var3[var6], arg1, var4, arg3, arg12, undefined);
                } else {
                    const var9 = (method_3945 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg12) => number) & typeof method_3945)(
                        var3[var6],
                        arg3,
                        arg12
                    );
                    field_4238.field_466 = method_3947(var3[var6], var9, arg4);
                    method_3951(var3[var6], arg1, var4, arg3, arg12, undefined);
                }
            } else {
                throw new Error('1274 ');
            }

            var4 += arg8;
        }
    }

    // 780 obf: bootstrap.wm._oei
    static method_245(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 780 obf: bootstrap._yl
            method_229: () => unknown;

            // 780 obf: bootstrap._imc
            method_231: () => unknown;

            // 780 obf: bootstrap._imb
            method_232: (arg0: number) => unknown;

            // 780 obf: bootstrap._ime
            method_233: (arg0: number, arg1: number) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };

            // 780 obf: bootstrap._imh
            method_234: (arg0: number) => { left: number; top: number };
        },
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: {
            field_465: {
                method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown };
                method_243: () => unknown;
            };
            width: number;
            height: number;
        }[],
        arg9: unknown,
        arg10: {
            // 780 obf: bootstrap.x
            x: number[];
            // 780 obf: bootstrap.y
            y: number[];
        }
    ): void {
        if (arg0.length === 0) {
            return;
        }
        method_3950(arg6, arg7);
        if (arg5 === TextAlignment.field_457) {
            method_3951(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 780 obf: bootstrap._yl
                    method_229: () =>
                        | {
                              method_235: () => number;
                              method_238: (arg0: number, arg1: number) => number;
                              method_237: (arg0: number) => number;
                          }
                        | { method_230: () => number };

                    // 780 obf: bootstrap._imc
                    method_231: () => unknown;

                    // 780 obf: bootstrap._imb
                    method_232: (arg0: number) => unknown;

                    // 780 obf: bootstrap._ime
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };

                    // 780 obf: bootstrap._imh
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_458) {
            const var1: unknown = arg3.method_229();
            const var2 = (method_3945 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_3945)(
                arg0,
                arg3,
                arg8
            );
            method_3951(
                arg0,
                arg1 - Math.floor(var2 / 2),
                arg2,
                arg3 as {
                    // 780 obf: bootstrap._yl
                    method_229: () =>
                        | {
                              method_235: () => number;
                              method_238: (arg0: number, arg1: number) => number;
                              method_237: (arg0: number) => number;
                          }
                        | { method_230: () => number };

                    // 780 obf: bootstrap._imc
                    method_231: () => unknown;

                    // 780 obf: bootstrap._imb
                    method_232: (arg0: number) => unknown;

                    // 780 obf: bootstrap._ime
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };

                    // 780 obf: bootstrap._imh
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_459) {
            const var3: unknown = arg3.method_229();
            const var4 = (method_3945 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_3945)(
                arg0,
                arg3,
                arg8
            );
            method_3951(
                arg0,
                arg1 - var4,
                arg2,
                arg3 as {
                    // 780 obf: bootstrap._yl
                    method_229: () =>
                        | {
                              method_235: () => number;
                              method_238: (arg0: number, arg1: number) => number;
                              method_237: (arg0: number) => number;
                          }
                        | { method_230: () => number };

                    // 780 obf: bootstrap._imc
                    method_231: () => unknown;

                    // 780 obf: bootstrap._imb
                    method_232: (arg0: number) => unknown;

                    // 780 obf: bootstrap._ime
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };

                    // 780 obf: bootstrap._imh
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else if (arg5 === TextAlignment.field_460) {
            const var5: unknown = arg3.method_229();
            const var6 = (method_3945 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg8) => number) & typeof method_3945)(
                arg0,
                arg3,
                arg8
            );
            field_4238.field_466 = method_3947(arg0, var6, arg4);
            method_3951(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    // 780 obf: bootstrap._yl
                    method_229: () =>
                        | {
                              method_235: () => number;
                              method_238: (arg0: number, arg1: number) => number;
                              method_237: (arg0: number) => number;
                          }
                        | { method_230: () => number };

                    // 780 obf: bootstrap._imc
                    method_231: () => unknown;

                    // 780 obf: bootstrap._imb
                    method_232: (arg0: number) => unknown;

                    // 780 obf: bootstrap._ime
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };

                    // 780 obf: bootstrap._imh
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg8,
                arg10
            );
        } else {
            throw new Error('1275 ' + arg5);
        }
    }

    // 780 obf: bootstrap.wm._oek
    static readonly method_246: (
        arg0: string,
        arg1: {
            // 780 obf: bootstrap._yl
            method_229: () => { method_237: (arg0: number) => number; method_238: (arg0: number, arg1: number) => number };
        },
        arg2?: {
            field_465: {
                method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown };
                method_243: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ) => number = method_3945;

    // 780 obf: bootstrap.wm._oem
    // 780 obf: bootstrap.wm.r
    static method_247(
        arg0: string,
        arg1: number,
        arg2: {
            // 780 obf: bootstrap._yl
            method_229: () => { method_237: (arg0: number) => number; method_238: (arg0: number, arg1: number) => number };
        },
        arg3: { field_465: { method_240: () => { method_241: unknown; method_242: unknown }; method_243: () => unknown }; width: number }[]
    ): number {
        return method_3948(arg0, arg2, arg1, arg3, true).length;
    }

    // 780 obf: bootstrap.wm._oeo
    // 780 obf: bootstrap.wm.o
    static method_248(
        arg0: string,
        arg1: number | undefined,
        arg2: number,
        arg3: {
            // 780 obf: bootstrap._yl
            method_229: () => class_113;
        },
        arg4: { field_465: { method_240: () => { method_241: unknown; method_242: unknown }; method_243: () => unknown }; width: number }[]
    ): number {
        const var1 = arg3.method_229();
        if (arg2 === 0) {
            arg2 = var1.method_235();
        }
        const var2 = (
            method_3948 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg4, arg4_2: boolean) => string[]) &
                typeof method_3948
        )(arg0, arg3, arg1, arg4, true).length;
        const var3 = (var2 - 1) * arg2;
        return var1.method_230() + var3 + var1.method_236();
    }

    // 780 obf: bootstrap.wm._oep
    // 780 obf: bootstrap.wm.m
    static method_249(
        arg0: string,
        arg1: number | undefined,
        arg2: {
            // 780 obf: bootstrap._yl
            method_229: () => { method_237: (arg0: number) => number; method_238: (arg0: number, arg1: number) => number };
        },
        arg3: {
            field_465: {
                method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown };
                method_243: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = method_3948(arg0, arg2, arg1, arg3, true);
        let var2 = 0;
        for (let var3 = 0; var3 < var1.length; var3++) {
            const var4 = method_3945(var1[var3], arg2, arg3);
            if (var4 > var2) {
                var2 = var4;
            }
        }
        return var2;
    }

    // 780 obf: bootstrap.wm._oeq
    // 780 obf: bootstrap.wm.k
    static method_250(arg0: string): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0.length; var2++) {
            const var3 = arg0.charCodeAt(var2);
            if (var3 === field_4240) {
                var1 += '<lt>';
            } else if (var3 === field_4241) {
                var1 += '<gt>';
            } else {
                var1 += arg0.charAt(var2);
            }
        }
        return var1;
    }

    // 780 obf: bootstrap.wm._ofa
    // 780 obf: bootstrap.wm.e
    static method_251(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 780 obf: bootstrap._yl
            method_229: () => class_113;
        },
        arg4: number,
        arg5: {
            field_465: {
                method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown };
                method_243: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number[] | undefined {
        const var1 = arg3.method_229();
        if (arg4 <= 0) {
            return [0, var1.method_230() + arg2];
        }
        if (arg4 > arg0.length) {
            arg4 = arg0.length;
        }
        if (arg2 === 0) {
            arg2 = var1.method_235();
        }
        const var2 = (
            method_3948 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg5, arg4: boolean) => string[]) &
                typeof method_3948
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
                const var8 = (method_3945 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg5) => number) & typeof method_3945)(
                    var7,
                    arg3,
                    arg5
                );
                const var9 = var1.method_230() + var5 * arg2;
                return [var8, var9];
            }
            var4 += var6;
            var5++;
        }
    }

    // 780 obf: bootstrap.wm._ofb
    // 780 obf: bootstrap.wm.c
    static method_252(
        arg0: string,
        arg1: unknown,
        arg2: number,
        arg3: {
            // 780 obf: bootstrap._yl
            method_229: () => { method_235: () => number };
        },
        arg4: number,
        arg5: number,
        arg6: {
            field_465: {
                method_240: () => { method_241: (arg0: unknown) => unknown; method_242: () => unknown };
                method_243: () => unknown;
            };
            width: number;
            height: number;
        }[]
    ): number {
        const var1 = arg3.method_229();
        if (arg2 === 0) {
            arg2 = var1.method_235();
        }
        const var2 = (
            method_3948 as ((arg0: string, arg1_2: typeof arg3, arg2: typeof arg1, arg3_2: typeof arg6, arg4: boolean) => string[]) &
                typeof method_3948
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
            var7 = (method_3945 as ((arg0: string, arg1: typeof arg3, arg2: typeof arg6) => number) & typeof method_3945)(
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
