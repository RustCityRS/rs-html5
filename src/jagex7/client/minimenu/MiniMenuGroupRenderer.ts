import type { ClientDraw2D } from '../draw/ClientDraw2D';
import type { LinkedList } from '../../datastructure/LinkedList';
import type { MiniMenu } from './MiniMenu';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { MiniMenuRenderer } from './MiniMenuRenderer';

// 789 obf: bootstrap.it.a
// 789 obf: bootstrap.it
export const MiniMenuGroupRenderer = (arg0?: {
    // 789 obf: bootstrap._bj
    field_259: {
        field_928: typeof ClientDraw2D;
    };
    // 789 obf: bootstrap._cmv
    field_3076: typeof MiniMenu;
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('706 ');
    }
    const var1 = arg0;
    const var2 = var1.field_259.field_928;
    const var3 = var1.field_3076;
    const var4 = (MiniMenuRenderer as ((arg0: typeof var1) => MiniMenuRenderer) & typeof MiniMenuRenderer)(var1) as MiniMenuRenderer & {
        method_3551: (arg0: number) => void;
        method_3552: (arg0: number) => void;
        method_3553: (arg0: number) => void;
        method_3554: (arg0: number) => void;
        method_3556: (arg0: number) => void;
        method_3555: (arg0: number) => void;
        method_3558: (arg0: number) => void;
        method_3557: (arg0: number) => void;
        method_3559: (arg0: number) => void;
        method_3560: (arg0: number) => void;
        method_3561: (arg0: number) => void;
    };
    const var5 = 20;
    let var6 = 0;
    var4.method_3551 = (arg0: number): void => {
        var6 = arg0;
    };
    let var7 = 0;
    var4.method_3552 = (arg0: number): void => {
        var7 = arg0;
    };
    let var8 = 0;
    var4.method_3553 = (arg0: number): void => {
        var8 = arg0;
    };
    let var9 = 0;
    var4.method_3554 = (arg0: number): void => {
        var9 = arg0;
    };
    let var10 = -1;
    var4.method_3556 = (arg0: number): void => {
        var10 = arg0;
    };
    let var11: {
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap._cfh
        field_855: { method_824: () => unknown; method_249: () => unknown };
        // 789 obf: bootstrap.height
        height: number;
    } | null = null;
    let var12 = -1;
    var4.method_3555 = (arg0: number): void => {
        var12 = arg0;
    };
    let var13: {
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap._cfh
        field_855: { method_824: () => unknown; method_249: () => unknown };
        // 789 obf: bootstrap.height
        height: number;
    } | null = null;
    let var14 = -1;
    var4.method_3558 = (arg0: number): void => {
        var14 = arg0;
    };
    let var15: {
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap._cfh
        field_855: { method_824: () => unknown; method_249: () => unknown };
        // 789 obf: bootstrap.height
        height: number;
    } | null = null;
    let var16 = -1;
    var4.method_3557 = (arg0: number): void => {
        var16 = arg0;
    };
    let var17: {
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap._cfh
        field_855: { method_824: () => unknown; method_249: () => unknown };
        // 789 obf: bootstrap.height
        height: number;
    } | null = null;
    let var18 = -1;
    var4.method_3559 = (arg0: number): void => {
        var18 = arg0;
    };
    let var19: {
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap._cfh
        field_855: { method_824: () => unknown; method_249: () => unknown };
        // 789 obf: bootstrap.height
        height: number;
    } | null = null;
    let var20 = 0;
    var4.method_3560 = (arg0: number): void => {
        var20 = arg0;
    };
    let var21 = 0;
    var4.method_3561 = (arg0: number): void => {
        var21 = arg0;
    };

    var4.method_3828 = (): number => var5 + var4.method_3820();
    var4.method_3827(26);
    const var22 = var4.method_3829;
    (var4.method_3829 as (() => void) | ((arg0: unknown) => void)) = (arg0: unknown): void => {
        (var22 as ((arg0_2: typeof arg0) => void) & typeof var22)(arg0);
        var4.method_3821((var4.method_813() as { method_814: () => number }).method_814() + 1);
        var4.method_3823((var4.method_813() as { method_820: () => number }).method_820());
        var4.method_3825(20 + var4.method_3820());
        var3.method_3834();
    };

    const method_7869 = (arg0: number) => {
        const var1 = HardCodedSprites.method_1482(arg0, false);
        if (var1 === null) {
            return null;
        } else {
            return var1[0];
        }
    };

    const method_7870 = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_813: () => unknown },
        arg5: string
    ): void => {
        let var1 = 255 - var7;
        if (var1 < 0) {
            var1 = 0;
        }
        const var2_2 = var1 | (var6 << 8);
        const var3 = arg4.method_813();
        if (var13 === null) {
            var13 = method_7869(var12) as {
                // 789 obf: bootstrap.width
                width: number;
                // 789 obf: bootstrap._cfh
                field_855: { method_824: () => unknown; method_249: () => unknown };
                // 789 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var11 === null) {
            var11 = method_7869(var10) as {
                // 789 obf: bootstrap.width
                width: number;
                // 789 obf: bootstrap._cfh
                field_855: { method_824: () => unknown; method_249: () => unknown };
                // 789 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var13 === null || var11 === null) {
            var2.method_1191(arg0, arg1, arg2, var5, var2_2, var1 === 255);
        } else {
            const var4 = (arg2 - var11.width * 2) / var13.width;
            let var5_2 = var13.field_855.method_824();
            let var6_2 = (var5_2 as { method_237: (arg0: unknown) => unknown }).method_237(var13.field_855.method_249());
            for (let var7_2 = 0; var7_2 < var4; var7_2++) {
                var2.method_810(
                    arg0 + var11.width + var7_2 * var13.width,
                    arg1,
                    var13.width,
                    var13.height,
                    0xffffffff,
                    (var6_2 as { field_319: unknown }).field_319,
                    (var6_2 as { field_321: unknown }).field_321,
                    (var6_2 as { field_320: unknown }).field_320,
                    (var6_2 as { field_322: unknown }).field_322,
                    (var5_2 as { method_195: () => unknown }).method_195(),
                    false
                );
            }
            var5_2 = var11.field_855.method_824();
            var6_2 = (var5_2 as { method_237: (arg0: unknown) => unknown }).method_237(var11.field_855.method_249());
            var2.method_810(
                arg0,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_319: unknown }).field_319,
                (var6_2 as { field_321: unknown }).field_321,
                (var6_2 as { field_320: unknown }).field_320,
                (var6_2 as { field_322: unknown }).field_322,
                (var5_2 as { method_195: () => unknown }).method_195(),
                false
            );
            var2.method_810(
                arg0 + arg2 - var11.width,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_320: unknown }).field_320,
                (var6_2 as { field_321: unknown }).field_321,
                (var6_2 as { field_319: unknown }).field_319,
                (var6_2 as { field_322: unknown }).field_322,
                (var5_2 as { method_195: () => unknown }).method_195(),
                false
            );
        }
        (
            FontRenderer.method_823 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_813: () => { method_814: () => unknown };
                    method_815: () => unknown;
                    method_816: (arg0: number) => unknown;
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg4: undefined,
                arg5: number,
                arg6: number
            ) => void) &
                typeof FontRenderer.method_823
        )(
            arg5,
            arg0 + 3,
            arg1 + 4,
            arg4 as {
                method_813: () => { method_814: () => unknown };
                method_815: () => unknown;
                method_816: (arg0: number) => unknown;
                method_817: (
                    arg0: number,
                    arg1: number
                ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                method_818: (arg0: number) => { left: number; top: number };
            },
            undefined,
            TextAlignment.field_578,
            (var20 << 8) | 255
        );
        var2.method_1191(arg0, arg1 + var5, arg2, arg3 - var5, var2_2, var1 === 255);
    };

    const method_7871 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
        if (var17 === null) {
            var17 = method_7869(var16) as {
                // 789 obf: bootstrap.width
                width: number;
                // 789 obf: bootstrap._cfh
                field_855: { method_824: () => unknown; method_249: () => unknown };
                // 789 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var15 === null) {
            var15 = method_7869(var14) as {
                // 789 obf: bootstrap.width
                width: number;
                // 789 obf: bootstrap._cfh
                field_855: { method_824: () => unknown; method_249: () => unknown };
                // 789 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var19 === null) {
            var19 = method_7869(var18) as {
                // 789 obf: bootstrap.width
                width: number;
                // 789 obf: bootstrap._cfh
                field_855: { method_824: () => unknown; method_249: () => unknown };
                // 789 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var17 !== null && var15 !== null && var19 !== null) {
            const var1 = (arg2 - var19.width * 2) / var17.width;
            let var2_2 = var17.field_855.method_824();
            let var3 = (var2_2 as { method_237: (arg0: unknown) => unknown }).method_237(var17.field_855.method_249());
            for (let var4 = 0; var4 < var1; var4++) {
                var2.method_810(
                    arg0 + var19.width + var4 * var17.width,
                    arg1 + arg3 - var17.height,
                    var17.width,
                    var17.height,
                    0xffffffff,
                    (var3 as { field_319: unknown }).field_319,
                    (var3 as { field_321: unknown }).field_321,
                    (var3 as { field_320: unknown }).field_320,
                    (var3 as { field_322: unknown }).field_322,
                    (var2_2 as { method_195: () => unknown }).method_195(),
                    false
                );
            }
            const var5_2 = (arg3 - var5 - var19.height) / var15.height;
            var2_2 = var15.field_855.method_824();
            var3 = (var2_2 as { method_237: (arg0: unknown) => unknown }).method_237(var15.field_855.method_249());
            for (let var6 = 0; var6 < var5_2; var6++) {
                var2.method_810(
                    arg0,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_319: unknown }).field_319,
                    (var3 as { field_321: unknown }).field_321,
                    (var3 as { field_320: unknown }).field_320,
                    (var3 as { field_322: unknown }).field_322,
                    (var2_2 as { method_195: () => unknown }).method_195(),
                    false
                );
                var2.method_810(
                    arg0 + arg2 - var15.width,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_320: unknown }).field_320,
                    (var3 as { field_321: unknown }).field_321,
                    (var3 as { field_319: unknown }).field_319,
                    (var3 as { field_322: unknown }).field_322,
                    (var2_2 as { method_195: () => unknown }).method_195(),
                    false
                );
            }
            var2_2 = var19.field_855.method_824();
            var3 = (var2_2 as { method_237: (arg0: unknown) => unknown }).method_237(var19.field_855.method_249());
            var2.method_810(
                arg0,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_319: unknown }).field_319,
                (var3 as { field_321: unknown }).field_321,
                (var3 as { field_320: unknown }).field_320,
                (var3 as { field_322: unknown }).field_322,
                (var2_2 as { method_195: () => unknown }).method_195(),
                false
            );
            var2.method_810(
                arg0 + arg2 - var19.width,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_320: unknown }).field_320,
                (var3 as { field_321: unknown }).field_321,
                (var3 as { field_319: unknown }).field_319,
                (var3 as { field_322: unknown }).field_322,
                (var2_2 as { method_195: () => unknown }).method_195(),
                false
            );
        }
    };

    (var4.method_3832 as
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_3659: () => boolean; method_3665: () => unknown[]; method_3660: () => unknown }[],
              arg5: number,
              arg6: unknown
          ) => undefined)
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_3659: () => boolean }[],
              arg5: number,
              arg6: unknown,
              arg7: number,
              arg8: number,
              arg9: number,
              arg10: number,
              arg11: {
                  // 789 obf: bootstrap._ndm
                  method_3577: () => string;

                  // 789 obf: bootstrap._ndn
                  method_3578: () => number;
                  // 789 obf: bootstrap._ndk
                  field_3820: LinkedList;
              },
              arg12: { method_150: () => unknown; method_151: () => unknown },
              arg13: number
          ) => void)) = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_3659: () => boolean }[],
        arg5: number,
        arg6: unknown,
        arg7: number,
        arg8: number,
        arg9: number,
        arg10: number,
        arg11,
        arg12,
        arg13: number
    ) => {
        const var1 = var4.method_924();
        if (var1 === null) {
            return;
        }
        const var2_2 = var1.method_813();
        method_7870(arg0, arg1, arg2, arg3, var1, var3.field_2893);
        let var3_2 = 255 - var9;
        if (var3_2 < 0) {
            var3_2 = 0;
        }
        const var4_2 = var3_2 | (var8 << 8);
        const var5 = Mouse.method_720();
        if (!arg6) {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var6 = var3.method_3835(var5, arg5, arg1);
                if (var6 != -1 && arg4[var6].method_3659()) {
                    const var7 = arg1 + var4.method_3828() + (arg5 - 1 - var6) * var4.method_3819();
                    var2.method_1191(arg0, var7, arg2, var4.method_3819(), var4_2, var3_2 === 255);
                }
            }
        } else {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var8_2 = var3.method_3835(var5, arg13, arg1);
                const var9_2 = arg1 + var4.method_3828() + (arg13 - 1 - var8_2) * var4.method_3819();
                if (var8_2 !== -1) {
                    var2.method_1191(arg0, var9_2, arg2, var4.method_3819(), var4_2, var3_2 === 255);
                }
            }
            if (arg11 !== undefined) {
                method_7870(arg7, arg8, arg9, arg10, var1, arg11.method_3577());
                if (var5.x > arg7 && var5.x < arg7 + arg9) {
                    const var10 = var3.method_3835(var5, arg11.method_3578(), arg8);
                    const var11 = arg8 + var4.method_3828() + (arg11.method_3578() - 1 - var10) * var4.method_3819();
                    if (var10 !== -1) {
                        var2.method_1191(arg7, var11, arg9, var4.method_3819(), var4_2, var3_2 === 255);
                    }
                }
            }
        }
        method_7871(arg0, arg1, arg2, arg3);
        if (!arg6) {
            for (let var12 = 0; var12 < arg5; var12++) {
                const var13 = arg1 + var4.method_3828() + (arg5 - 1 - var12) * var4.method_3819();
                var4.method_3830(
                    var5,
                    arg0,
                    arg1,
                    arg2,
                    arg3 - 3,
                    var13,
                    arg4[var12] as { method_3659: () => boolean; method_3665: () => unknown[]; method_3660: () => unknown },
                    (var20 << 8) | 255,
                    (var21 << 8) | 255
                );
            }
        } else {
            let var14 = 0;
            for (let var15 = arg12.method_150(); var15 !== null; var15 = arg12.method_151()) {
                const var16 = arg1 + var4.method_3828() + var14++ * var4.method_3819();
                if ((var15 as typeof var15 & { method_3578: () => number }).method_3578() === 1) {
                    var4.method_3830(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        (
                            var15 as typeof var15 & {
                                field_3820: {
                                    method_150: () => {
                                        method_3659: () => boolean;
                                        method_3665: () => unknown[];
                                        method_3660: () => unknown;
                                    };
                                };
                            }
                        ).field_3820.method_150(),
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                } else {
                    var4.method_3833(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        var15 as { method_3577: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
            if (arg11 !== undefined) {
                method_7871(arg7, arg8, arg9, arg10);
                var14 = 0;
                for (let var17 = arg11.field_3820.method_150(); var17 !== null; var17 = arg11.field_3820.method_151()) {
                    const var18 = arg8 + var4.method_3828() + var14++ * var4.method_3819();
                    var4.method_3830(
                        var5,
                        arg7,
                        arg8,
                        arg9,
                        arg10 - 3,
                        var18,
                        var17 as { method_3659: () => boolean; method_3665: () => unknown[]; method_3660: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
        }
    };
    return var4;
};
