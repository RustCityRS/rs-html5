import type { ClientDraw2D } from '../draw/ClientDraw2D';
import type { LinkedList } from '../../datastructure/LinkedList';
import type { MiniMenu } from './MiniMenu';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { MiniMenuRenderer } from './MiniMenuRenderer';

// 780 obf: bootstrap.bvi.a
// 780 obf: bootstrap.bvi
export const MiniMenuGroupRenderer = (arg0?: {
    // 780 obf: bootstrap._bk
    field_266: {
        field_927: typeof ClientDraw2D;
    };
    // 780 obf: bootstrap._ckq
    field_3047: typeof MiniMenu;
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('892 ');
    }
    const var1 = arg0;
    const var2 = var1.field_266.field_927;
    const var3 = var1.field_3047;
    const var4 = (MiniMenuRenderer as ((arg0: typeof var1) => MiniMenuRenderer) & typeof MiniMenuRenderer)(var1) as MiniMenuRenderer & {
        method_3757: (arg0: number) => void;
        method_3758: (arg0: number) => void;
        method_3759: (arg0: number) => void;
        method_3760: (arg0: number) => void;
        method_3762: (arg0: number) => void;
        method_3761: (arg0: number) => void;
        method_3764: (arg0: number) => void;
        method_3763: (arg0: number) => void;
        method_3765: (arg0: number) => void;
        method_3766: (arg0: number) => void;
        method_3767: (arg0: number) => void;
    };
    const var5 = 20;
    let var6 = 0;
    var4.method_3757 = (arg0: number): void => {
        var6 = arg0;
    };
    let var7 = 0;
    var4.method_3758 = (arg0: number): void => {
        var7 = arg0;
    };
    let var8 = 0;
    var4.method_3759 = (arg0: number): void => {
        var8 = arg0;
    };
    let var9 = 0;
    var4.method_3760 = (arg0: number): void => {
        var9 = arg0;
    };
    let var10 = -1;
    var4.method_3762 = (arg0: number): void => {
        var10 = arg0;
    };
    let var11: {
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap._cfc
        field_465: { method_240: () => unknown; method_243: () => unknown };
        // 780 obf: bootstrap.height
        height: number;
    } | null = null;
    let var12 = -1;
    var4.method_3761 = (arg0: number): void => {
        var12 = arg0;
    };
    let var13: {
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap._cfc
        field_465: { method_240: () => unknown; method_243: () => unknown };
        // 780 obf: bootstrap.height
        height: number;
    } | null = null;
    let var14 = -1;
    var4.method_3764 = (arg0: number): void => {
        var14 = arg0;
    };
    let var15: {
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap._cfc
        field_465: { method_240: () => unknown; method_243: () => unknown };
        // 780 obf: bootstrap.height
        height: number;
    } | null = null;
    let var16 = -1;
    var4.method_3763 = (arg0: number): void => {
        var16 = arg0;
    };
    let var17: {
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap._cfc
        field_465: { method_240: () => unknown; method_243: () => unknown };
        // 780 obf: bootstrap.height
        height: number;
    } | null = null;
    let var18 = -1;
    var4.method_3765 = (arg0: number): void => {
        var18 = arg0;
    };
    let var19: {
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap._cfc
        field_465: { method_240: () => unknown; method_243: () => unknown };
        // 780 obf: bootstrap.height
        height: number;
    } | null = null;
    let var20 = 0;
    var4.method_3766 = (arg0: number): void => {
        var20 = arg0;
    };
    let var21 = 0;
    var4.method_3767 = (arg0: number): void => {
        var21 = arg0;
    };

    var4.method_3840 = (): number => var5 + var4.method_3832();
    var4.method_3839(26);
    const var22 = var4.method_3841;
    (var4.method_3841 as (() => void) | ((arg0: unknown) => void)) = (arg0: unknown): void => {
        (var22 as ((arg0_2: typeof arg0) => void) & typeof var22)(arg0);
        var4.method_3833((var4.method_229() as { method_230: () => number }).method_230() + 1);
        var4.method_3835((var4.method_229() as { method_236: () => number }).method_236());
        var4.method_3837(20 + var4.method_3832());
        var3.method_3846();
    };

    const method_7735 = (arg0: number) => {
        const var1 = HardCodedSprites.method_2587(arg0);
        if (var1 === null) {
            return null;
        } else {
            return var1[0];
        }
    };

    const method_7736 = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_229: () => unknown },
        arg5: string
    ): void => {
        let var1 = 255 - var7;
        if (var1 < 0) {
            var1 = 0;
        }
        const var2_2 = var1 | (var6 << 8);
        const var3 = arg4.method_229();
        if (var13 === null) {
            var13 = method_7735(var12) as {
                // 780 obf: bootstrap.width
                width: number;
                // 780 obf: bootstrap._cfc
                field_465: { method_240: () => unknown; method_243: () => unknown };
                // 780 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var11 === null) {
            var11 = method_7735(var10) as {
                // 780 obf: bootstrap.width
                width: number;
                // 780 obf: bootstrap._cfc
                field_465: { method_240: () => unknown; method_243: () => unknown };
                // 780 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var13 === null || var11 === null) {
            var2.method_1217(arg0, arg1, arg2, var5, var2_2, var1 === 255);
        } else {
            const var4 = (arg2 - var11.width * 2) / var13.width;
            let var5_2 = var13.field_465.method_240();
            let var6_2 = (var5_2 as { method_241: (arg0: unknown) => unknown }).method_241(var13.field_465.method_243());
            for (let var7_2 = 0; var7_2 < var4; var7_2++) {
                var2.method_226(
                    arg0 + var11.width + var7_2 * var13.width,
                    arg1,
                    var13.width,
                    var13.height,
                    0xffffffff,
                    (var6_2 as { field_461: unknown }).field_461,
                    (var6_2 as { field_462: unknown }).field_462,
                    (var6_2 as { field_463: unknown }).field_463,
                    (var6_2 as { field_464: unknown }).field_464,
                    (var5_2 as { method_242: () => unknown }).method_242(),
                    false
                );
            }
            var5_2 = var11.field_465.method_240();
            var6_2 = (var5_2 as { method_241: (arg0: unknown) => unknown }).method_241(var11.field_465.method_243());
            var2.method_226(
                arg0,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_461: unknown }).field_461,
                (var6_2 as { field_462: unknown }).field_462,
                (var6_2 as { field_463: unknown }).field_463,
                (var6_2 as { field_464: unknown }).field_464,
                (var5_2 as { method_242: () => unknown }).method_242(),
                false
            );
            var2.method_226(
                arg0 + arg2 - var11.width,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_463: unknown }).field_463,
                (var6_2 as { field_462: unknown }).field_462,
                (var6_2 as { field_461: unknown }).field_461,
                (var6_2 as { field_464: unknown }).field_464,
                (var5_2 as { method_242: () => unknown }).method_242(),
                false
            );
        }
        (
            FontRenderer.method_239 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_229: () => { method_230: () => unknown };
                    method_231: () => unknown;
                    method_232: (arg0: number) => unknown;
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg4: undefined,
                arg5: number,
                arg6: number
            ) => void) &
                typeof FontRenderer.method_239
        )(
            arg5,
            arg0 + 3,
            arg1 + 4,
            arg4 as {
                method_229: () => { method_230: () => unknown };
                method_231: () => unknown;
                method_232: (arg0: number) => unknown;
                method_233: (
                    arg0: number,
                    arg1: number
                ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                method_234: (arg0: number) => { left: number; top: number };
            },
            undefined,
            TextAlignment.field_457,
            (var20 << 8) | 255
        );
        var2.method_1217(arg0, arg1 + var5, arg2, arg3 - var5, var2_2, var1 === 255);
    };

    const method_7737 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
        if (var17 === null) {
            var17 = method_7735(var16) as {
                // 780 obf: bootstrap.width
                width: number;
                // 780 obf: bootstrap._cfc
                field_465: { method_240: () => unknown; method_243: () => unknown };
                // 780 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var15 === null) {
            var15 = method_7735(var14) as {
                // 780 obf: bootstrap.width
                width: number;
                // 780 obf: bootstrap._cfc
                field_465: { method_240: () => unknown; method_243: () => unknown };
                // 780 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var19 === null) {
            var19 = method_7735(var18) as {
                // 780 obf: bootstrap.width
                width: number;
                // 780 obf: bootstrap._cfc
                field_465: { method_240: () => unknown; method_243: () => unknown };
                // 780 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var17 !== null && var15 !== null && var19 !== null) {
            const var1 = (arg2 - var19.width * 2) / var17.width;
            let var2_2 = var17.field_465.method_240();
            let var3 = (var2_2 as { method_241: (arg0: unknown) => unknown }).method_241(var17.field_465.method_243());
            for (let var4 = 0; var4 < var1; var4++) {
                var2.method_226(
                    arg0 + var19.width + var4 * var17.width,
                    arg1 + arg3 - var17.height,
                    var17.width,
                    var17.height,
                    0xffffffff,
                    (var3 as { field_461: unknown }).field_461,
                    (var3 as { field_462: unknown }).field_462,
                    (var3 as { field_463: unknown }).field_463,
                    (var3 as { field_464: unknown }).field_464,
                    (var2_2 as { method_242: () => unknown }).method_242(),
                    false
                );
            }
            const var5_2 = (arg3 - var5 - var19.height) / var15.height;
            var2_2 = var15.field_465.method_240();
            var3 = (var2_2 as { method_241: (arg0: unknown) => unknown }).method_241(var15.field_465.method_243());
            for (let var6 = 0; var6 < var5_2; var6++) {
                var2.method_226(
                    arg0,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_461: unknown }).field_461,
                    (var3 as { field_462: unknown }).field_462,
                    (var3 as { field_463: unknown }).field_463,
                    (var3 as { field_464: unknown }).field_464,
                    (var2_2 as { method_242: () => unknown }).method_242(),
                    false
                );
                var2.method_226(
                    arg0 + arg2 - var15.width,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_463: unknown }).field_463,
                    (var3 as { field_462: unknown }).field_462,
                    (var3 as { field_461: unknown }).field_461,
                    (var3 as { field_464: unknown }).field_464,
                    (var2_2 as { method_242: () => unknown }).method_242(),
                    false
                );
            }
            var2_2 = var19.field_465.method_240();
            var3 = (var2_2 as { method_241: (arg0: unknown) => unknown }).method_241(var19.field_465.method_243());
            var2.method_226(
                arg0,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_461: unknown }).field_461,
                (var3 as { field_462: unknown }).field_462,
                (var3 as { field_463: unknown }).field_463,
                (var3 as { field_464: unknown }).field_464,
                (var2_2 as { method_242: () => unknown }).method_242(),
                false
            );
            var2.method_226(
                arg0 + arg2 - var19.width,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_463: unknown }).field_463,
                (var3 as { field_462: unknown }).field_462,
                (var3 as { field_461: unknown }).field_461,
                (var3 as { field_464: unknown }).field_464,
                (var2_2 as { method_242: () => unknown }).method_242(),
                false
            );
        }
    };

    (var4.method_3844 as
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_3593: () => boolean; method_3600: () => unknown[]; method_3594: () => unknown }[],
              arg5: number,
              arg6: unknown
          ) => undefined)
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_3593: () => boolean }[],
              arg5: number,
              arg6: unknown,
              arg7: number,
              arg8: number,
              arg9: number,
              arg10: number,
              arg11: {
                  // 780 obf: bootstrap._mwk
                  method_3824: () => string;

                  // 780 obf: bootstrap._mwl
                  method_3825: () => number;
                  // 780 obf: bootstrap._mwh
                  field_4086: LinkedList;
              },
              arg12: { method_382: () => unknown; method_383: () => unknown },
              arg13: number
          ) => void)) = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_3593: () => boolean }[],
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
        const var1 = var4.method_765();
        if (var1 === null) {
            return;
        }
        const var2_2 = var1.method_229();
        method_7736(arg0, arg1, arg2, arg3, var1, var3.field_2487);
        let var3_2 = 255 - var9;
        if (var3_2 < 0) {
            var3_2 = 0;
        }
        const var4_2 = var3_2 | (var8 << 8);
        const var5 = Mouse.method_399();
        if (!arg6) {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var6 = var3.method_3847(var5, arg5, arg1);
                if (var6 != -1 && arg4[var6].method_3593()) {
                    const var7 = arg1 + var4.method_3840() + (arg5 - 1 - var6) * var4.method_3831();
                    var2.method_1217(arg0, var7, arg2, var4.method_3831(), var4_2, var3_2 === 255);
                }
            }
        } else {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var8_2 = var3.method_3847(var5, arg13, arg1);
                const var9_2 = arg1 + var4.method_3840() + (arg13 - 1 - var8_2) * var4.method_3831();
                if (var8_2 !== -1) {
                    var2.method_1217(arg0, var9_2, arg2, var4.method_3831(), var4_2, var3_2 === 255);
                }
            }
            if (arg11 !== undefined) {
                method_7736(arg7, arg8, arg9, arg10, var1, arg11.method_3824());
                if (var5.x > arg7 && var5.x < arg7 + arg9) {
                    const var10 = var3.method_3847(var5, arg11.method_3825(), arg8);
                    const var11 = arg8 + var4.method_3840() + (arg11.method_3825() - 1 - var10) * var4.method_3831();
                    if (var10 !== -1) {
                        var2.method_1217(arg7, var11, arg9, var4.method_3831(), var4_2, var3_2 === 255);
                    }
                }
            }
        }
        method_7737(arg0, arg1, arg2, arg3);
        if (!arg6) {
            for (let var12 = 0; var12 < arg5; var12++) {
                const var13 = arg1 + var4.method_3840() + (arg5 - 1 - var12) * var4.method_3831();
                var4.method_3842(
                    var5,
                    arg0,
                    arg1,
                    arg2,
                    arg3 - 3,
                    var13,
                    arg4[var12] as { method_3593: () => boolean; method_3600: () => unknown[]; method_3594: () => unknown },
                    (var20 << 8) | 255,
                    (var21 << 8) | 255
                );
            }
        } else {
            let var14 = 0;
            for (let var15 = arg12.method_382(); var15 !== null; var15 = arg12.method_383()) {
                const var16 = arg1 + var4.method_3840() + var14++ * var4.method_3831();
                if ((var15 as typeof var15 & { method_3825: () => number }).method_3825() === 1) {
                    var4.method_3842(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        (
                            var15 as typeof var15 & {
                                field_4086: {
                                    method_382: () => {
                                        method_3593: () => boolean;
                                        method_3600: () => unknown[];
                                        method_3594: () => unknown;
                                    };
                                };
                            }
                        ).field_4086.method_382(),
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                } else {
                    var4.method_3845(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        var15 as { method_3824: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
            if (arg11 !== undefined) {
                method_7737(arg7, arg8, arg9, arg10);
                var14 = 0;
                for (let var17 = arg11.field_4086.method_382(); var17 !== null; var17 = arg11.field_4086.method_383()) {
                    const var18 = arg8 + var4.method_3840() + var14++ * var4.method_3831();
                    var4.method_3842(
                        var5,
                        arg7,
                        arg8,
                        arg9,
                        arg10 - 3,
                        var18,
                        var17 as { method_3593: () => boolean; method_3600: () => unknown[]; method_3594: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
        }
    };
    return var4;
};
