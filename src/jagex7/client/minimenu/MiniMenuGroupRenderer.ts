import type { ClientDraw2D } from '../draw/ClientDraw2D';
import type { LinkedList } from '../../datastructure/LinkedList';
import type { MiniMenu } from './MiniMenu';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { MiniMenuRenderer } from './MiniMenuRenderer';

// 783 obf: bootstrap.dq.a
// 783 obf: bootstrap.dq
export const MiniMenuGroupRenderer = (arg0?: {
    // 783 obf: bootstrap._bh
    field_159: {
        field_215: typeof ClientDraw2D;
    };
    // 783 obf: bootstrap._ckf
    field_2703: typeof MiniMenu;
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('1168 ');
    }
    const var1 = arg0;
    const var2 = var1.field_159.field_215;
    const var3 = var1.field_2703;
    const var4 = (MiniMenuRenderer as ((arg0: typeof var1) => MiniMenuRenderer) & typeof MiniMenuRenderer)(var1) as MiniMenuRenderer & {
        method_3613: (arg0: number) => void;
        method_3614: (arg0: number) => void;
        method_3615: (arg0: number) => void;
        method_3616: (arg0: number) => void;
        method_3618: (arg0: number) => void;
        method_3617: (arg0: number) => void;
        method_3620: (arg0: number) => void;
        method_3619: (arg0: number) => void;
        method_3621: (arg0: number) => void;
        method_3622: (arg0: number) => void;
        method_3623: (arg0: number) => void;
    };
    const var5 = 20;
    let var6 = 0;
    var4.method_3613 = (arg0: number): void => {
        var6 = arg0;
    };
    let var7 = 0;
    var4.method_3614 = (arg0: number): void => {
        var7 = arg0;
    };
    let var8 = 0;
    var4.method_3615 = (arg0: number): void => {
        var8 = arg0;
    };
    let var9 = 0;
    var4.method_3616 = (arg0: number): void => {
        var9 = arg0;
    };
    let var10 = -1;
    var4.method_3618 = (arg0: number): void => {
        var10 = arg0;
    };
    let var11: {
        // 783 obf: bootstrap.width
        width: number;
        // 783 obf: bootstrap._cet
        field_970: { method_783: () => unknown; method_784: () => unknown };
        // 783 obf: bootstrap.height
        height: number;
    } | null = null;
    let var12 = -1;
    var4.method_3617 = (arg0: number): void => {
        var12 = arg0;
    };
    let var13: {
        // 783 obf: bootstrap.width
        width: number;
        // 783 obf: bootstrap._cet
        field_970: { method_783: () => unknown; method_784: () => unknown };
        // 783 obf: bootstrap.height
        height: number;
    } | null = null;
    let var14 = -1;
    var4.method_3620 = (arg0: number): void => {
        var14 = arg0;
    };
    let var15: {
        // 783 obf: bootstrap.width
        width: number;
        // 783 obf: bootstrap._cet
        field_970: { method_783: () => unknown; method_784: () => unknown };
        // 783 obf: bootstrap.height
        height: number;
    } | null = null;
    let var16 = -1;
    var4.method_3619 = (arg0: number): void => {
        var16 = arg0;
    };
    let var17: {
        // 783 obf: bootstrap.width
        width: number;
        // 783 obf: bootstrap._cet
        field_970: { method_783: () => unknown; method_784: () => unknown };
        // 783 obf: bootstrap.height
        height: number;
    } | null = null;
    let var18 = -1;
    var4.method_3621 = (arg0: number): void => {
        var18 = arg0;
    };
    let var19: {
        // 783 obf: bootstrap.width
        width: number;
        // 783 obf: bootstrap._cet
        field_970: { method_783: () => unknown; method_784: () => unknown };
        // 783 obf: bootstrap.height
        height: number;
    } | null = null;
    let var20 = 0;
    var4.method_3622 = (arg0: number): void => {
        var20 = arg0;
    };
    let var21 = 0;
    var4.method_3623 = (arg0: number): void => {
        var21 = arg0;
    };

    var4.method_3695 = (): number => var5 + var4.method_3687();
    var4.method_3694(26);
    const var22 = var4.method_3696;
    (var4.method_3696 as (() => void) | ((arg0: unknown) => void)) = (arg0: unknown): void => {
        (var22 as ((arg0_2: typeof arg0) => void) & typeof var22)(arg0);
        var4.method_3688((var4.method_772() as { method_773: () => number }).method_773() + 1);
        var4.method_3690((var4.method_772() as { method_779: () => number }).method_779());
        var4.method_3692(20 + var4.method_3687());
        var3.method_3702();
    };

    const method_7712 = (arg0: number) => {
        const var1 = HardCodedSprites.method_2170(arg0);
        if (var1 === null) {
            return null;
        } else {
            return var1[0];
        }
    };

    const method_7713 = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_772: () => unknown },
        arg5: string
    ): void => {
        let var1 = 255 - var7;
        if (var1 < 0) {
            var1 = 0;
        }
        const var2_2 = var1 | (var6 << 8);
        const var3 = arg4.method_772();
        if (var13 === null) {
            var13 = method_7712(var12) as {
                // 783 obf: bootstrap.width
                width: number;
                // 783 obf: bootstrap._cet
                field_970: { method_783: () => unknown; method_784: () => unknown };
                // 783 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var11 === null) {
            var11 = method_7712(var10) as {
                // 783 obf: bootstrap.width
                width: number;
                // 783 obf: bootstrap._cet
                field_970: { method_783: () => unknown; method_784: () => unknown };
                // 783 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var13 === null || var11 === null) {
            var2.method_35(arg0, arg1, arg2, var5, var2_2, var1 === 255);
        } else {
            const var4 = (arg2 - var11.width * 2) / var13.width;
            let var5_2 = var13.field_970.method_783();
            let var6_2 = (var5_2 as { method_755: (arg0: unknown) => unknown }).method_755(var13.field_970.method_784());
            for (let var7_2 = 0; var7_2 < var4; var7_2++) {
                var2.method_769(
                    arg0 + var11.width + var7_2 * var13.width,
                    arg1,
                    var13.width,
                    var13.height,
                    0xffffffff,
                    (var6_2 as { field_907: unknown }).field_907,
                    (var6_2 as { field_908: unknown }).field_908,
                    (var6_2 as { field_909: unknown }).field_909,
                    (var6_2 as { field_910: unknown }).field_910,
                    (var5_2 as { method_749: () => unknown }).method_749(),
                    false
                );
            }
            var5_2 = var11.field_970.method_783();
            var6_2 = (var5_2 as { method_755: (arg0: unknown) => unknown }).method_755(var11.field_970.method_784());
            var2.method_769(
                arg0,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_907: unknown }).field_907,
                (var6_2 as { field_908: unknown }).field_908,
                (var6_2 as { field_909: unknown }).field_909,
                (var6_2 as { field_910: unknown }).field_910,
                (var5_2 as { method_749: () => unknown }).method_749(),
                false
            );
            var2.method_769(
                arg0 + arg2 - var11.width,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_909: unknown }).field_909,
                (var6_2 as { field_908: unknown }).field_908,
                (var6_2 as { field_907: unknown }).field_907,
                (var6_2 as { field_910: unknown }).field_910,
                (var5_2 as { method_749: () => unknown }).method_749(),
                false
            );
        }
        (
            FontRenderer.method_782 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_772: () => { method_773: () => unknown };
                    method_774: () => unknown;
                    method_775: (arg0: number) => unknown;
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg4: undefined,
                arg5: number,
                arg6: number
            ) => void) &
                typeof FontRenderer.method_782
        )(
            arg5,
            arg0 + 3,
            arg1 + 4,
            arg4 as {
                method_772: () => { method_773: () => unknown };
                method_774: () => unknown;
                method_775: (arg0: number) => unknown;
                method_776: (
                    arg0: number,
                    arg1: number
                ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                method_777: (arg0: number) => { left: number; top: number };
            },
            undefined,
            TextAlignment.field_966,
            (var20 << 8) | 255
        );
        var2.method_35(arg0, arg1 + var5, arg2, arg3 - var5, var2_2, var1 === 255);
    };

    const method_7714 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
        if (var17 === null) {
            var17 = method_7712(var16) as {
                // 783 obf: bootstrap.width
                width: number;
                // 783 obf: bootstrap._cet
                field_970: { method_783: () => unknown; method_784: () => unknown };
                // 783 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var15 === null) {
            var15 = method_7712(var14) as {
                // 783 obf: bootstrap.width
                width: number;
                // 783 obf: bootstrap._cet
                field_970: { method_783: () => unknown; method_784: () => unknown };
                // 783 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var19 === null) {
            var19 = method_7712(var18) as {
                // 783 obf: bootstrap.width
                width: number;
                // 783 obf: bootstrap._cet
                field_970: { method_783: () => unknown; method_784: () => unknown };
                // 783 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var17 !== null && var15 !== null && var19 !== null) {
            const var1 = (arg2 - var19.width * 2) / var17.width;
            let var2_2 = var17.field_970.method_783();
            let var3 = (var2_2 as { method_755: (arg0: unknown) => unknown }).method_755(var17.field_970.method_784());
            for (let var4 = 0; var4 < var1; var4++) {
                var2.method_769(
                    arg0 + var19.width + var4 * var17.width,
                    arg1 + arg3 - var17.height,
                    var17.width,
                    var17.height,
                    0xffffffff,
                    (var3 as { field_907: unknown }).field_907,
                    (var3 as { field_908: unknown }).field_908,
                    (var3 as { field_909: unknown }).field_909,
                    (var3 as { field_910: unknown }).field_910,
                    (var2_2 as { method_749: () => unknown }).method_749(),
                    false
                );
            }
            const var5_2 = (arg3 - var5 - var19.height) / var15.height;
            var2_2 = var15.field_970.method_783();
            var3 = (var2_2 as { method_755: (arg0: unknown) => unknown }).method_755(var15.field_970.method_784());
            for (let var6 = 0; var6 < var5_2; var6++) {
                var2.method_769(
                    arg0,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_907: unknown }).field_907,
                    (var3 as { field_908: unknown }).field_908,
                    (var3 as { field_909: unknown }).field_909,
                    (var3 as { field_910: unknown }).field_910,
                    (var2_2 as { method_749: () => unknown }).method_749(),
                    false
                );
                var2.method_769(
                    arg0 + arg2 - var15.width,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_909: unknown }).field_909,
                    (var3 as { field_908: unknown }).field_908,
                    (var3 as { field_907: unknown }).field_907,
                    (var3 as { field_910: unknown }).field_910,
                    (var2_2 as { method_749: () => unknown }).method_749(),
                    false
                );
            }
            var2_2 = var19.field_970.method_783();
            var3 = (var2_2 as { method_755: (arg0: unknown) => unknown }).method_755(var19.field_970.method_784());
            var2.method_769(
                arg0,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_907: unknown }).field_907,
                (var3 as { field_908: unknown }).field_908,
                (var3 as { field_909: unknown }).field_909,
                (var3 as { field_910: unknown }).field_910,
                (var2_2 as { method_749: () => unknown }).method_749(),
                false
            );
            var2.method_769(
                arg0 + arg2 - var19.width,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_909: unknown }).field_909,
                (var3 as { field_908: unknown }).field_908,
                (var3 as { field_907: unknown }).field_907,
                (var3 as { field_910: unknown }).field_910,
                (var2_2 as { method_749: () => unknown }).method_749(),
                false
            );
        }
    };

    (var4.method_3699 as
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_3683: () => boolean; method_3684: () => unknown[]; method_3685: () => unknown }[],
              arg5: number,
              arg6: unknown
          ) => undefined)
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_3683: () => boolean }[],
              arg5: number,
              arg6: unknown,
              arg7: number,
              arg8: number,
              arg9: number,
              arg10: number,
              arg11: {
                  // 783 obf: bootstrap._mvs
                  method_3701: () => string;

                  // 783 obf: bootstrap._mvt
                  method_3704: () => number;
                  // 783 obf: bootstrap._mvo
                  field_3773: LinkedList;
              },
              arg12: { method_386: () => unknown; method_387: () => unknown },
              arg13: number
          ) => void)) = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_3683: () => boolean }[],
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
        const var1 = var4.method_1144();
        if (var1 === null) {
            return;
        }
        const var2_2 = var1.method_772();
        method_7713(arg0, arg1, arg2, arg3, var1, var3.field_2007);
        let var3_2 = 255 - var9;
        if (var3_2 < 0) {
            var3_2 = 0;
        }
        const var4_2 = var3_2 | (var8 << 8);
        const var5 = Mouse.method_332();
        if (!arg6) {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var6 = var3.method_3703(var5, arg5, arg1);
                if (var6 != -1 && arg4[var6].method_3683()) {
                    const var7 = arg1 + var4.method_3695() + (arg5 - 1 - var6) * var4.method_3686();
                    var2.method_35(arg0, var7, arg2, var4.method_3686(), var4_2, var3_2 === 255);
                }
            }
        } else {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var8_2 = var3.method_3703(var5, arg13, arg1);
                const var9_2 = arg1 + var4.method_3695() + (arg13 - 1 - var8_2) * var4.method_3686();
                if (var8_2 !== -1) {
                    var2.method_35(arg0, var9_2, arg2, var4.method_3686(), var4_2, var3_2 === 255);
                }
            }
            if (arg11 !== undefined) {
                method_7713(arg7, arg8, arg9, arg10, var1, arg11.method_3701());
                if (var5.x > arg7 && var5.x < arg7 + arg9) {
                    const var10 = var3.method_3703(var5, arg11.method_3704(), arg8);
                    const var11 = arg8 + var4.method_3695() + (arg11.method_3704() - 1 - var10) * var4.method_3686();
                    if (var10 !== -1) {
                        var2.method_35(arg7, var11, arg9, var4.method_3686(), var4_2, var3_2 === 255);
                    }
                }
            }
        }
        method_7714(arg0, arg1, arg2, arg3);
        if (!arg6) {
            for (let var12 = 0; var12 < arg5; var12++) {
                const var13 = arg1 + var4.method_3695() + (arg5 - 1 - var12) * var4.method_3686();
                var4.method_3697(
                    var5,
                    arg0,
                    arg1,
                    arg2,
                    arg3 - 3,
                    var13,
                    arg4[var12] as { method_3683: () => boolean; method_3684: () => unknown[]; method_3685: () => unknown },
                    (var20 << 8) | 255,
                    (var21 << 8) | 255
                );
            }
        } else {
            let var14 = 0;
            for (let var15 = arg12.method_386(); var15 !== null; var15 = arg12.method_387()) {
                const var16 = arg1 + var4.method_3695() + var14++ * var4.method_3686();
                if ((var15 as typeof var15 & { method_3704: () => number }).method_3704() === 1) {
                    var4.method_3697(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        (
                            var15 as typeof var15 & {
                                field_3773: {
                                    method_386: () => {
                                        method_3683: () => boolean;
                                        method_3684: () => unknown[];
                                        method_3685: () => unknown;
                                    };
                                };
                            }
                        ).field_3773.method_386(),
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                } else {
                    var4.method_3700(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        var15 as { method_3701: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
            if (arg11 !== undefined) {
                method_7714(arg7, arg8, arg9, arg10);
                var14 = 0;
                for (let var17 = arg11.field_3773.method_386(); var17 !== null; var17 = arg11.field_3773.method_387()) {
                    const var18 = arg8 + var4.method_3695() + var14++ * var4.method_3686();
                    var4.method_3697(
                        var5,
                        arg7,
                        arg8,
                        arg9,
                        arg10 - 3,
                        var18,
                        var17 as { method_3683: () => boolean; method_3684: () => unknown[]; method_3685: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
        }
    };
    return var4;
};
