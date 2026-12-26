import type { ClientDraw2D } from '../draw/ClientDraw2D';
import type { LinkedList } from '../../datastructure/LinkedList';
import type { MiniMenu } from './MiniMenu';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { MiniMenuRenderer } from './MiniMenuRenderer';

// 858 obf: bootstrap.bkk.a
// 858 obf: bootstrap.bkk
export const MiniMenuGroupRenderer = (arg0?: {
    // 858 obf: bootstrap._bg
    field_33: {
        field_930: typeof ClientDraw2D;
    };
    // 858 obf: bootstrap._cof
    miniMenu: typeof MiniMenu;
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('1142 ');
    }
    const var1 = arg0;
    const var2 = var1.field_33.field_930;
    const var3 = var1.miniMenu;
    const var4 = (MiniMenuRenderer as ((arg0: typeof var1) => MiniMenuRenderer) & typeof MiniMenuRenderer)(var1) as MiniMenuRenderer & {
        method_2551: (arg0: number) => void;
        method_2552: (arg0: number) => void;
        method_2553: (arg0: number) => void;
        method_2554: (arg0: number) => void;
        method_2556: (arg0: number) => void;
        method_2555: (arg0: number) => void;
        method_2558: (arg0: number) => void;
        method_2557: (arg0: number) => void;
        method_2559: (arg0: number) => void;
        method_2560: (arg0: number) => void;
        method_2561: (arg0: number) => void;
    };
    const var5 = 20;
    let var6 = 0;
    var4.method_2551 = (arg0: number): void => {
        var6 = arg0;
    };
    let var7 = 0;
    var4.method_2552 = (arg0: number): void => {
        var7 = arg0;
    };
    let var8 = 0;
    var4.method_2553 = (arg0: number): void => {
        var8 = arg0;
    };
    let var9 = 0;
    var4.method_2554 = (arg0: number): void => {
        var9 = arg0;
    };
    let var10 = -1;
    var4.method_2556 = (arg0: number): void => {
        var10 = arg0;
    };
    let var11: {
        // 858 obf: bootstrap.width
        width: number;
        // 858 obf: bootstrap._cgg
        field_923: { method_409: () => unknown; method_394: () => unknown };
        // 858 obf: bootstrap.height
        height: number;
    } | null = null;
    let var12 = -1;
    var4.method_2555 = (arg0: number): void => {
        var12 = arg0;
    };
    let var13: {
        // 858 obf: bootstrap.width
        width: number;
        // 858 obf: bootstrap._cgg
        field_923: { method_409: () => unknown; method_394: () => unknown };
        // 858 obf: bootstrap.height
        height: number;
    } | null = null;
    let var14 = -1;
    var4.method_2558 = (arg0: number): void => {
        var14 = arg0;
    };
    let var15: {
        // 858 obf: bootstrap.width
        width: number;
        // 858 obf: bootstrap._cgg
        field_923: { method_409: () => unknown; method_394: () => unknown };
        // 858 obf: bootstrap.height
        height: number;
    } | null = null;
    let var16 = -1;
    var4.method_2557 = (arg0: number): void => {
        var16 = arg0;
    };
    let var17: {
        // 858 obf: bootstrap.width
        width: number;
        // 858 obf: bootstrap._cgg
        field_923: { method_409: () => unknown; method_394: () => unknown };
        // 858 obf: bootstrap.height
        height: number;
    } | null = null;
    let var18 = -1;
    var4.method_2559 = (arg0: number): void => {
        var18 = arg0;
    };
    let var19: {
        // 858 obf: bootstrap.width
        width: number;
        // 858 obf: bootstrap._cgg
        field_923: { method_409: () => unknown; method_394: () => unknown };
        // 858 obf: bootstrap.height
        height: number;
    } | null = null;
    let var20 = 0;
    var4.method_2560 = (arg0: number): void => {
        var20 = arg0;
    };
    let var21 = 0;
    var4.method_2561 = (arg0: number): void => {
        var21 = arg0;
    };

    var4.method_2635 = (): number => var5 + var4.method_2627();
    var4.method_2634(26);
    const var22 = var4.method_2636;
    (var4.method_2636 as (() => void) | ((arg0: unknown) => void)) = (arg0: unknown): void => {
        (var22 as ((arg0_2: typeof arg0) => void) & typeof var22)(arg0);
        var4.method_2628((var4.method_883() as { method_884: () => number }).method_884() + 1);
        var4.method_2630((var4.method_883() as { method_890: () => number }).method_890());
        var4.method_2632(20 + var4.method_2627());
        var3.method_2646();
    };

    const method_6663 = (arg0: number) => {
        const var1 = HardCodedSprites.getSpriteFromGroupID(arg0, false);
        if (var1 === null) {
            return null;
        } else {
            return var1[0];
        }
    };

    const method_6664 = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_883: () => unknown },
        arg5: string
    ): void => {
        let var1 = 255 - var7;
        if (var1 < 0) {
            var1 = 0;
        }
        const var2_2 = var1 | (var6 << 8);
        const var3 = arg4.method_883();
        if (var13 === null) {
            var13 = method_6663(var12) as {
                // 858 obf: bootstrap.width
                width: number;
                // 858 obf: bootstrap._cgg
                field_923: { method_409: () => unknown; method_394: () => unknown };
                // 858 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var11 === null) {
            var11 = method_6663(var10) as {
                // 858 obf: bootstrap.width
                width: number;
                // 858 obf: bootstrap._cgg
                field_923: { method_409: () => unknown; method_394: () => unknown };
                // 858 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var13 === null || var11 === null) {
            var2.method_979(arg0, arg1, arg2, var5, var2_2, var1 === 255);
        } else {
            const var4 = (arg2 - var11.width * 2) / var13.width;
            let var5_2 = var13.field_923.method_409();
            let var6_2 = (var5_2 as { method_321: (arg0: unknown) => unknown }).method_321(var13.field_923.method_394());
            for (let var7_2 = 0; var7_2 < var4; var7_2++) {
                var2.method_880(
                    arg0 + var11.width + var7_2 * var13.width,
                    arg1,
                    var13.width,
                    var13.height,
                    0xffffffff,
                    (var6_2 as { field_314: unknown }).field_314,
                    (var6_2 as { field_315: unknown }).field_315,
                    (var6_2 as { field_316: unknown }).field_316,
                    (var6_2 as { field_317: unknown }).field_317,
                    (var5_2 as { method_315: () => unknown }).method_315(),
                    false
                );
            }
            var5_2 = var11.field_923.method_409();
            var6_2 = (var5_2 as { method_321: (arg0: unknown) => unknown }).method_321(var11.field_923.method_394());
            var2.method_880(
                arg0,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_314: unknown }).field_314,
                (var6_2 as { field_315: unknown }).field_315,
                (var6_2 as { field_316: unknown }).field_316,
                (var6_2 as { field_317: unknown }).field_317,
                (var5_2 as { method_315: () => unknown }).method_315(),
                false
            );
            var2.method_880(
                arg0 + arg2 - var11.width,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_316: unknown }).field_316,
                (var6_2 as { field_315: unknown }).field_315,
                (var6_2 as { field_314: unknown }).field_314,
                (var6_2 as { field_317: unknown }).field_317,
                (var5_2 as { method_315: () => unknown }).method_315(),
                false
            );
        }
        (
            FontRenderer.method_893 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: typeof arg4,
                arg4_2: undefined,
                arg5: number,
                arg6: number
            ) => void) &
                typeof FontRenderer.method_893
        )(arg5, arg0 + 3, arg1 + 4, arg4, undefined, TextAlignment.field_919, (var20 << 8) | 255);
        var2.method_979(arg0, arg1 + var5, arg2, arg3 - var5, var2_2, var1 === 255);
    };

    const method_6665 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
        if (var17 === null) {
            var17 = method_6663(var16) as {
                // 858 obf: bootstrap.width
                width: number;
                // 858 obf: bootstrap._cgg
                field_923: { method_409: () => unknown; method_394: () => unknown };
                // 858 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var15 === null) {
            var15 = method_6663(var14) as {
                // 858 obf: bootstrap.width
                width: number;
                // 858 obf: bootstrap._cgg
                field_923: { method_409: () => unknown; method_394: () => unknown };
                // 858 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var19 === null) {
            var19 = method_6663(var18) as {
                // 858 obf: bootstrap.width
                width: number;
                // 858 obf: bootstrap._cgg
                field_923: { method_409: () => unknown; method_394: () => unknown };
                // 858 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var17 !== null && var15 !== null && var19 !== null) {
            const var1 = (arg2 - var19.width * 2) / var17.width;
            let var2_2 = var17.field_923.method_409();
            let var3 = (var2_2 as { method_321: (arg0: unknown) => unknown }).method_321(var17.field_923.method_394());
            for (let var4 = 0; var4 < var1; var4++) {
                var2.method_880(
                    arg0 + var19.width + var4 * var17.width,
                    arg1 + arg3 - var17.height,
                    var17.width,
                    var17.height,
                    0xffffffff,
                    (var3 as { field_314: unknown }).field_314,
                    (var3 as { field_315: unknown }).field_315,
                    (var3 as { field_316: unknown }).field_316,
                    (var3 as { field_317: unknown }).field_317,
                    (var2_2 as { method_315: () => unknown }).method_315(),
                    false
                );
            }
            const var5_2 = (arg3 - var5 - var19.height) / var15.height;
            var2_2 = var15.field_923.method_409();
            var3 = (var2_2 as { method_321: (arg0: unknown) => unknown }).method_321(var15.field_923.method_394());
            for (let var6 = 0; var6 < var5_2; var6++) {
                var2.method_880(
                    arg0,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_314: unknown }).field_314,
                    (var3 as { field_315: unknown }).field_315,
                    (var3 as { field_316: unknown }).field_316,
                    (var3 as { field_317: unknown }).field_317,
                    (var2_2 as { method_315: () => unknown }).method_315(),
                    false
                );
                var2.method_880(
                    arg0 + arg2 - var15.width,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_316: unknown }).field_316,
                    (var3 as { field_315: unknown }).field_315,
                    (var3 as { field_314: unknown }).field_314,
                    (var3 as { field_317: unknown }).field_317,
                    (var2_2 as { method_315: () => unknown }).method_315(),
                    false
                );
            }
            var2_2 = var19.field_923.method_409();
            var3 = (var2_2 as { method_321: (arg0: unknown) => unknown }).method_321(var19.field_923.method_394());
            var2.method_880(
                arg0,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_314: unknown }).field_314,
                (var3 as { field_315: unknown }).field_315,
                (var3 as { field_316: unknown }).field_316,
                (var3 as { field_317: unknown }).field_317,
                (var2_2 as { method_315: () => unknown }).method_315(),
                false
            );
            var2.method_880(
                arg0 + arg2 - var19.width,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_316: unknown }).field_316,
                (var3 as { field_315: unknown }).field_315,
                (var3 as { field_314: unknown }).field_314,
                (var3 as { field_317: unknown }).field_317,
                (var2_2 as { method_315: () => unknown }).method_315(),
                false
            );
        }
    };

    (var4.method_2639 as
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_2623: () => boolean; method_2624: () => unknown[]; method_2625: () => unknown }[],
              arg5: number,
              arg6: unknown
          ) => undefined)
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_2623: () => boolean }[],
              arg5: number,
              arg6: unknown,
              arg7: number,
              arg8: number,
              arg9: number,
              arg10: number,
              arg11: {
                  // 858 obf: bootstrap._npv
                  method_2641: () => string;

                  // 858 obf: bootstrap._npx
                  method_2645: () => number;
                  // 858 obf: bootstrap._nps
                  field_2154: LinkedList;
              },
              arg12: { getFirst: () => unknown; getNext: () => unknown },
              arg13: number
          ) => void)) = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_2623: () => boolean }[],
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
        const var1 = var4.method_904();
        if (var1 === null) {
            return;
        }
        const var2_2 = var1.method_883();
        method_6664(arg0, arg1, arg2, arg3, var1, var3._CHOOSE_OPTION);
        let var3_2 = 255 - var9;
        if (var3_2 < 0) {
            var3_2 = 0;
        }
        const var4_2 = var3_2 | (var8 << 8);
        const var5 = Mouse.method_856();
        if (!arg6) {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var6 = var3.method_2647(var5, arg5, arg1);
                if (var6 != -1 && arg4[var6].method_2623()) {
                    const var7 = arg1 + var4.method_2635() + (arg5 - 1 - var6) * var4.method_2626();
                    var2.method_979(arg0, var7, arg2, var4.method_2626(), var4_2, var3_2 === 255);
                }
            }
        } else {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var8_2 = var3.method_2647(var5, arg13, arg1);
                const var9_2 = arg1 + var4.method_2635() + (arg13 - 1 - var8_2) * var4.method_2626();
                if (var8_2 !== -1) {
                    var2.method_979(arg0, var9_2, arg2, var4.method_2626(), var4_2, var3_2 === 255);
                }
            }
            if (arg11 !== undefined) {
                method_6664(arg7, arg8, arg9, arg10, var1, arg11.method_2641());
                if (var5.x > arg7 && var5.x < arg7 + arg9) {
                    const var10 = var3.method_2647(var5, arg11.method_2645(), arg8);
                    const var11 = arg8 + var4.method_2635() + (arg11.method_2645() - 1 - var10) * var4.method_2626();
                    if (var10 !== -1) {
                        var2.method_979(arg7, var11, arg9, var4.method_2626(), var4_2, var3_2 === 255);
                    }
                }
            }
        }
        method_6665(arg0, arg1, arg2, arg3);
        if (!arg6) {
            for (let var12 = 0; var12 < arg5; var12++) {
                const var13 = arg1 + var4.method_2635() + (arg5 - 1 - var12) * var4.method_2626();
                var4.method_2637(
                    var5,
                    arg0,
                    arg1,
                    arg2,
                    arg3 - 3,
                    var13,
                    arg4[var12] as { method_2623: () => boolean; method_2624: () => unknown[]; method_2625: () => unknown },
                    (var20 << 8) | 255,
                    (var21 << 8) | 255
                );
            }
        } else {
            let var14 = 0;
            for (let var15 = arg12.getFirst(); var15 !== null; var15 = arg12.getNext()) {
                const var16 = arg1 + var4.method_2635() + var14++ * var4.method_2626();
                if ((var15 as typeof var15 & { method_2645: () => number }).method_2645() === 1) {
                    var4.method_2637(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        (
                            var15 as typeof var15 & {
                                field_2154: {
                                    getFirst: () => {
                                        method_2623: () => boolean;
                                        method_2624: () => unknown[];
                                        method_2625: () => unknown;
                                    };
                                };
                            }
                        ).field_2154.getFirst(),
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                } else {
                    var4.method_2640(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        var15 as { method_2641: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
            if (arg11 !== undefined) {
                method_6665(arg7, arg8, arg9, arg10);
                var14 = 0;
                for (let var17 = arg11.field_2154.getFirst(); var17 !== null; var17 = arg11.field_2154.getNext()) {
                    const var18 = arg8 + var4.method_2635() + var14++ * var4.method_2626();
                    var4.method_2637(
                        var5,
                        arg7,
                        arg8,
                        arg9,
                        arg10 - 3,
                        var18,
                        var17 as { method_2623: () => boolean; method_2624: () => unknown[]; method_2625: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
        }
    };
    return var4;
};
