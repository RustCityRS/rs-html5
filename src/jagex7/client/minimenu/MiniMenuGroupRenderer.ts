import type { ClientDraw2D } from '../draw/ClientDraw2D';
import type { LinkedList } from '../../datastructure/LinkedList';
import type { MiniMenu } from './MiniMenu';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { MiniMenuRenderer } from './MiniMenuRenderer';

// 822 obf: bootstrap.cag.a
// 822 obf: bootstrap.cag
export const MiniMenuGroupRenderer = (arg0?: {
    // 822 obf: bootstrap._bi
    field_236: {
        field_844: typeof ClientDraw2D;
    };
    // 822 obf: bootstrap._cng
    field_3362: typeof MiniMenu;
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('1014 ');
    }
    const var1 = arg0;
    const var2 = var1.field_236.field_844;
    const var3 = var1.field_3362;
    const var4 = (MiniMenuRenderer as ((arg0: typeof var1) => MiniMenuRenderer) & typeof MiniMenuRenderer)(var1) as MiniMenuRenderer & {
        method_3635: (arg0: number) => void;
        method_3636: (arg0: number) => void;
        method_3637: (arg0: number) => void;
        method_3638: (arg0: number) => void;
        method_3640: (arg0: number) => void;
        method_3639: (arg0: number) => void;
        method_3642: (arg0: number) => void;
        method_3641: (arg0: number) => void;
        method_3643: (arg0: number) => void;
        method_3644: (arg0: number) => void;
        method_3645: (arg0: number) => void;
    };
    const var5 = 20;
    let var6 = 0;
    var4.method_3635 = (arg0: number): void => {
        var6 = arg0;
    };
    let var7 = 0;
    var4.method_3636 = (arg0: number): void => {
        var7 = arg0;
    };
    let var8 = 0;
    var4.method_3637 = (arg0: number): void => {
        var8 = arg0;
    };
    let var9 = 0;
    var4.method_3638 = (arg0: number): void => {
        var9 = arg0;
    };
    let var10 = -1;
    var4.method_3640 = (arg0: number): void => {
        var10 = arg0;
    };
    let var11: {
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap._cez
        field_837: { method_569: () => unknown; method_554: () => unknown };
        // 822 obf: bootstrap.height
        height: number;
    } | null = null;
    let var12 = -1;
    var4.method_3639 = (arg0: number): void => {
        var12 = arg0;
    };
    let var13: {
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap._cez
        field_837: { method_569: () => unknown; method_554: () => unknown };
        // 822 obf: bootstrap.height
        height: number;
    } | null = null;
    let var14 = -1;
    var4.method_3642 = (arg0: number): void => {
        var14 = arg0;
    };
    let var15: {
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap._cez
        field_837: { method_569: () => unknown; method_554: () => unknown };
        // 822 obf: bootstrap.height
        height: number;
    } | null = null;
    let var16 = -1;
    var4.method_3641 = (arg0: number): void => {
        var16 = arg0;
    };
    let var17: {
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap._cez
        field_837: { method_569: () => unknown; method_554: () => unknown };
        // 822 obf: bootstrap.height
        height: number;
    } | null = null;
    let var18 = -1;
    var4.method_3643 = (arg0: number): void => {
        var18 = arg0;
    };
    let var19: {
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap._cez
        field_837: { method_569: () => unknown; method_554: () => unknown };
        // 822 obf: bootstrap.height
        height: number;
    } | null = null;
    let var20 = 0;
    var4.method_3644 = (arg0: number): void => {
        var20 = arg0;
    };
    let var21 = 0;
    var4.method_3645 = (arg0: number): void => {
        var21 = arg0;
    };

    var4.method_3545 = (): number => var5 + var4.method_3537();
    var4.method_3544(26);
    const var22 = var4.method_3546;
    (var4.method_3546 as (() => void) | ((arg0: unknown) => void)) = (arg0: unknown): void => {
        (var22 as ((arg0_2: typeof arg0) => void) & typeof var22)(arg0);
        var4.method_3538((var4.method_763() as { method_764: () => number }).method_764() + 1);
        var4.method_3540((var4.method_763() as { method_770: () => number }).method_770());
        var4.method_3542(20 + var4.method_3537());
        var3.method_3692();
    };

    const method_7940 = (arg0: number) => {
        const var1 = HardCodedSprites.method_1835(arg0, false);
        if (var1 === null) {
            return null;
        } else {
            return var1[0];
        }
    };

    const method_7941 = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_763: () => unknown },
        arg5: string
    ): void => {
        let var1 = 255 - var7;
        if (var1 < 0) {
            var1 = 0;
        }
        const var2_2 = var1 | (var6 << 8);
        const var3 = arg4.method_763();
        if (var13 === null) {
            var13 = method_7940(var12) as {
                // 822 obf: bootstrap.width
                width: number;
                // 822 obf: bootstrap._cez
                field_837: { method_569: () => unknown; method_554: () => unknown };
                // 822 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var11 === null) {
            var11 = method_7940(var10) as {
                // 822 obf: bootstrap.width
                width: number;
                // 822 obf: bootstrap._cez
                field_837: { method_569: () => unknown; method_554: () => unknown };
                // 822 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var13 === null || var11 === null) {
            var2.method_1206(arg0, arg1, arg2, var5, var2_2, var1 === 255);
        } else {
            const var4 = (arg2 - var11.width * 2) / var13.width;
            let var5_2 = var13.field_837.method_569();
            let var6_2 = (var5_2 as { method_403: (arg0: unknown) => unknown }).method_403(var13.field_837.method_554());
            for (let var7_2 = 0; var7_2 < var4; var7_2++) {
                var2.method_760(
                    arg0 + var11.width + var7_2 * var13.width,
                    arg1,
                    var13.width,
                    var13.height,
                    0xffffffff,
                    (var6_2 as { field_534: unknown }).field_534,
                    (var6_2 as { field_535: unknown }).field_535,
                    (var6_2 as { field_536: unknown }).field_536,
                    (var6_2 as { field_537: unknown }).field_537,
                    (var5_2 as { method_180: () => unknown }).method_180(),
                    false
                );
            }
            var5_2 = var11.field_837.method_569();
            var6_2 = (var5_2 as { method_403: (arg0: unknown) => unknown }).method_403(var11.field_837.method_554());
            var2.method_760(
                arg0,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_534: unknown }).field_534,
                (var6_2 as { field_535: unknown }).field_535,
                (var6_2 as { field_536: unknown }).field_536,
                (var6_2 as { field_537: unknown }).field_537,
                (var5_2 as { method_180: () => unknown }).method_180(),
                false
            );
            var2.method_760(
                arg0 + arg2 - var11.width,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_536: unknown }).field_536,
                (var6_2 as { field_535: unknown }).field_535,
                (var6_2 as { field_534: unknown }).field_534,
                (var6_2 as { field_537: unknown }).field_537,
                (var5_2 as { method_180: () => unknown }).method_180(),
                false
            );
        }
        (
            FontRenderer.method_773 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: typeof arg4,
                arg4_2: undefined,
                arg5: number,
                arg6: number
            ) => void) &
                typeof FontRenderer.method_773
        )(arg5, arg0 + 3, arg1 + 4, arg4, undefined, TextAlignment.field_528, (var20 << 8) | 255);
        var2.method_1206(arg0, arg1 + var5, arg2, arg3 - var5, var2_2, var1 === 255);
    };

    const method_7942 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
        if (var17 === null) {
            var17 = method_7940(var16) as {
                // 822 obf: bootstrap.width
                width: number;
                // 822 obf: bootstrap._cez
                field_837: { method_569: () => unknown; method_554: () => unknown };
                // 822 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var15 === null) {
            var15 = method_7940(var14) as {
                // 822 obf: bootstrap.width
                width: number;
                // 822 obf: bootstrap._cez
                field_837: { method_569: () => unknown; method_554: () => unknown };
                // 822 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var19 === null) {
            var19 = method_7940(var18) as {
                // 822 obf: bootstrap.width
                width: number;
                // 822 obf: bootstrap._cez
                field_837: { method_569: () => unknown; method_554: () => unknown };
                // 822 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var17 !== null && var15 !== null && var19 !== null) {
            const var1 = (arg2 - var19.width * 2) / var17.width;
            let var2_2 = var17.field_837.method_569();
            let var3 = (var2_2 as { method_403: (arg0: unknown) => unknown }).method_403(var17.field_837.method_554());
            for (let var4 = 0; var4 < var1; var4++) {
                var2.method_760(
                    arg0 + var19.width + var4 * var17.width,
                    arg1 + arg3 - var17.height,
                    var17.width,
                    var17.height,
                    0xffffffff,
                    (var3 as { field_534: unknown }).field_534,
                    (var3 as { field_535: unknown }).field_535,
                    (var3 as { field_536: unknown }).field_536,
                    (var3 as { field_537: unknown }).field_537,
                    (var2_2 as { method_180: () => unknown }).method_180(),
                    false
                );
            }
            const var5_2 = (arg3 - var5 - var19.height) / var15.height;
            var2_2 = var15.field_837.method_569();
            var3 = (var2_2 as { method_403: (arg0: unknown) => unknown }).method_403(var15.field_837.method_554());
            for (let var6 = 0; var6 < var5_2; var6++) {
                var2.method_760(
                    arg0,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_534: unknown }).field_534,
                    (var3 as { field_535: unknown }).field_535,
                    (var3 as { field_536: unknown }).field_536,
                    (var3 as { field_537: unknown }).field_537,
                    (var2_2 as { method_180: () => unknown }).method_180(),
                    false
                );
                var2.method_760(
                    arg0 + arg2 - var15.width,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_536: unknown }).field_536,
                    (var3 as { field_535: unknown }).field_535,
                    (var3 as { field_534: unknown }).field_534,
                    (var3 as { field_537: unknown }).field_537,
                    (var2_2 as { method_180: () => unknown }).method_180(),
                    false
                );
            }
            var2_2 = var19.field_837.method_569();
            var3 = (var2_2 as { method_403: (arg0: unknown) => unknown }).method_403(var19.field_837.method_554());
            var2.method_760(
                arg0,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_534: unknown }).field_534,
                (var3 as { field_535: unknown }).field_535,
                (var3 as { field_536: unknown }).field_536,
                (var3 as { field_537: unknown }).field_537,
                (var2_2 as { method_180: () => unknown }).method_180(),
                false
            );
            var2.method_760(
                arg0 + arg2 - var19.width,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_536: unknown }).field_536,
                (var3 as { field_535: unknown }).field_535,
                (var3 as { field_534: unknown }).field_534,
                (var3 as { field_537: unknown }).field_537,
                (var2_2 as { method_180: () => unknown }).method_180(),
                false
            );
        }
    };

    (var4.method_3549 as
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_3531: () => boolean; method_3532: () => unknown[]; method_3533: () => unknown }[],
              arg5: number,
              arg6: unknown
          ) => undefined)
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_3531: () => boolean }[],
              arg5: number,
              arg6: unknown,
              arg7: number,
              arg8: number,
              arg9: number,
              arg10: number,
              arg11: {
                  // 822 obf: bootstrap._nlb
                  method_3551: () => string;

                  // 822 obf: bootstrap._nlc
                  method_3684: () => number;
                  // 822 obf: bootstrap._nkx
                  field_3741: LinkedList;
              },
              arg12: { method_474: () => unknown; method_475: () => unknown },
              arg13: number
          ) => void)) = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_3531: () => boolean }[],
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
        const var1 = var4.method_783();
        if (var1 === null) {
            return;
        }
        const var2_2 = var1.method_763();
        method_7941(arg0, arg1, arg2, arg3, var1, var3.field_2491);
        let var3_2 = 255 - var9;
        if (var3_2 < 0) {
            var3_2 = 0;
        }
        const var4_2 = var3_2 | (var8 << 8);
        const var5 = Mouse.method_989();
        if (!arg6) {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var6 = var3.method_3693(var5, arg5, arg1);
                if (var6 != -1 && arg4[var6].method_3531()) {
                    const var7 = arg1 + var4.method_3545() + (arg5 - 1 - var6) * var4.method_3536();
                    var2.method_1206(arg0, var7, arg2, var4.method_3536(), var4_2, var3_2 === 255);
                }
            }
        } else {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var8_2 = var3.method_3693(var5, arg13, arg1);
                const var9_2 = arg1 + var4.method_3545() + (arg13 - 1 - var8_2) * var4.method_3536();
                if (var8_2 !== -1) {
                    var2.method_1206(arg0, var9_2, arg2, var4.method_3536(), var4_2, var3_2 === 255);
                }
            }
            if (arg11 !== undefined) {
                method_7941(arg7, arg8, arg9, arg10, var1, arg11.method_3551());
                if (var5.x > arg7 && var5.x < arg7 + arg9) {
                    const var10 = var3.method_3693(var5, arg11.method_3684(), arg8);
                    const var11 = arg8 + var4.method_3545() + (arg11.method_3684() - 1 - var10) * var4.method_3536();
                    if (var10 !== -1) {
                        var2.method_1206(arg7, var11, arg9, var4.method_3536(), var4_2, var3_2 === 255);
                    }
                }
            }
        }
        method_7942(arg0, arg1, arg2, arg3);
        if (!arg6) {
            for (let var12 = 0; var12 < arg5; var12++) {
                const var13 = arg1 + var4.method_3545() + (arg5 - 1 - var12) * var4.method_3536();
                var4.method_3547(
                    var5,
                    arg0,
                    arg1,
                    arg2,
                    arg3 - 3,
                    var13,
                    arg4[var12] as { method_3531: () => boolean; method_3532: () => unknown[]; method_3533: () => unknown },
                    (var20 << 8) | 255,
                    (var21 << 8) | 255
                );
            }
        } else {
            let var14 = 0;
            for (let var15 = arg12.method_474(); var15 !== null; var15 = arg12.method_475()) {
                const var16 = arg1 + var4.method_3545() + var14++ * var4.method_3536();
                if ((var15 as typeof var15 & { method_3684: () => number }).method_3684() === 1) {
                    var4.method_3547(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        (
                            var15 as typeof var15 & {
                                field_3741: {
                                    method_474: () => {
                                        method_3531: () => boolean;
                                        method_3532: () => unknown[];
                                        method_3533: () => unknown;
                                    };
                                };
                            }
                        ).field_3741.method_474(),
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                } else {
                    var4.method_3550(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        var15 as { method_3551: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
            if (arg11 !== undefined) {
                method_7942(arg7, arg8, arg9, arg10);
                var14 = 0;
                for (let var17 = arg11.field_3741.method_474(); var17 !== null; var17 = arg11.field_3741.method_475()) {
                    const var18 = arg8 + var4.method_3545() + var14++ * var4.method_3536();
                    var4.method_3547(
                        var5,
                        arg7,
                        arg8,
                        arg9,
                        arg10 - 3,
                        var18,
                        var17 as { method_3531: () => boolean; method_3532: () => unknown[]; method_3533: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
        }
    };
    return var4;
};
