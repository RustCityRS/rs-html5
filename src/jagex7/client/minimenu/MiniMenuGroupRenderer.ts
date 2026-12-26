import type { ClientDraw2D } from '../draw/ClientDraw2D';
import type { LinkedList } from '../../datastructure/LinkedList';
import type { MiniMenu } from './MiniMenu';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { MiniMenuRenderer } from './MiniMenuRenderer';

// 854 obf: bootstrap.vt.a
// 854 obf: bootstrap.vt
export const MiniMenuGroupRenderer = (arg0?: {
    // 854 obf: bootstrap._bi
    field_261: {
        field_1369: typeof ClientDraw2D;
    };
    // 854 obf: bootstrap._cnw
    field_2344: typeof MiniMenu;
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('1278 ');
    }
    const var1 = arg0;
    const var2 = var1.field_261.field_1369;
    const var3 = var1.field_2344;
    const var4 = (MiniMenuRenderer as ((arg0: typeof var1) => MiniMenuRenderer) & typeof MiniMenuRenderer)(var1) as MiniMenuRenderer & {
        method_3655: (arg0: number) => void;
        method_3656: (arg0: number) => void;
        method_3657: (arg0: number) => void;
        method_3658: (arg0: number) => void;
        method_3660: (arg0: number) => void;
        method_3659: (arg0: number) => void;
        method_3662: (arg0: number) => void;
        method_3661: (arg0: number) => void;
        method_3663: (arg0: number) => void;
        method_3664: (arg0: number) => void;
        method_3665: (arg0: number) => void;
    };
    const var5 = 20;
    let var6 = 0;
    var4.method_3655 = (arg0: number): void => {
        var6 = arg0;
    };
    let var7 = 0;
    var4.method_3656 = (arg0: number): void => {
        var7 = arg0;
    };
    let var8 = 0;
    var4.method_3657 = (arg0: number): void => {
        var8 = arg0;
    };
    let var9 = 0;
    var4.method_3658 = (arg0: number): void => {
        var9 = arg0;
    };
    let var10 = -1;
    var4.method_3660 = (arg0: number): void => {
        var10 = arg0;
    };
    let var11: {
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap._cfg
        field_1378: { method_586: () => unknown; method_571: () => unknown };
        // 854 obf: bootstrap.height
        height: number;
    } | null = null;
    let var12 = -1;
    var4.method_3659 = (arg0: number): void => {
        var12 = arg0;
    };
    let var13: {
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap._cfg
        field_1378: { method_586: () => unknown; method_571: () => unknown };
        // 854 obf: bootstrap.height
        height: number;
    } | null = null;
    let var14 = -1;
    var4.method_3662 = (arg0: number): void => {
        var14 = arg0;
    };
    let var15: {
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap._cfg
        field_1378: { method_586: () => unknown; method_571: () => unknown };
        // 854 obf: bootstrap.height
        height: number;
    } | null = null;
    let var16 = -1;
    var4.method_3661 = (arg0: number): void => {
        var16 = arg0;
    };
    let var17: {
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap._cfg
        field_1378: { method_586: () => unknown; method_571: () => unknown };
        // 854 obf: bootstrap.height
        height: number;
    } | null = null;
    let var18 = -1;
    var4.method_3663 = (arg0: number): void => {
        var18 = arg0;
    };
    let var19: {
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap._cfg
        field_1378: { method_586: () => unknown; method_571: () => unknown };
        // 854 obf: bootstrap.height
        height: number;
    } | null = null;
    let var20 = 0;
    var4.method_3664 = (arg0: number): void => {
        var20 = arg0;
    };
    let var21 = 0;
    var4.method_3665 = (arg0: number): void => {
        var21 = arg0;
    };

    var4.method_3240 = (): number => var5 + var4.method_3232();
    var4.method_3239(26);
    const var22 = var4.method_3241;
    (var4.method_3241 as (() => void) | ((arg0: unknown) => void)) = (arg0: unknown): void => {
        (var22 as ((arg0_2: typeof arg0) => void) & typeof var22)(arg0);
        var4.method_3233((var4.method_1320() as { method_99: () => number }).method_99() + 1);
        var4.method_3235((var4.method_1320() as { method_100: () => number }).method_100());
        var4.method_3237(20 + var4.method_3232());
        var3.method_3984();
    };

    const method_8026 = (arg0: number) => {
        const var1 = HardCodedSprites.method_2106(arg0, false);
        if (var1 === null) {
            return null;
        } else {
            return var1[0];
        }
    };

    const method_8027 = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_1320: () => unknown },
        arg5: string
    ): void => {
        let var1 = 255 - var7;
        if (var1 < 0) {
            var1 = 0;
        }
        const var2_2 = var1 | (var6 << 8);
        const var3 = arg4.method_1320();
        if (var13 === null) {
            var13 = method_8026(var12) as {
                // 854 obf: bootstrap.width
                width: number;
                // 854 obf: bootstrap._cfg
                field_1378: { method_586: () => unknown; method_571: () => unknown };
                // 854 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var11 === null) {
            var11 = method_8026(var10) as {
                // 854 obf: bootstrap.width
                width: number;
                // 854 obf: bootstrap._cfg
                field_1378: { method_586: () => unknown; method_571: () => unknown };
                // 854 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var13 === null || var11 === null) {
            var2.method_1244(arg0, arg1, arg2, var5, var2_2, var1 === 255);
        } else {
            const var4 = (arg2 - var11.width * 2) / var13.width;
            let var5_2 = var13.field_1378.method_586();
            let var6_2 = (var5_2 as { method_564: (arg0: unknown) => unknown }).method_564(var13.field_1378.method_571());
            for (let var7_2 = 0; var7_2 < var4; var7_2++) {
                var2.method_1248(
                    arg0 + var11.width + var7_2 * var13.width,
                    arg1,
                    var13.width,
                    var13.height,
                    0xffffffff,
                    (var6_2 as { field_570: unknown }).field_570,
                    (var6_2 as { field_571: unknown }).field_571,
                    (var6_2 as { field_572: unknown }).field_572,
                    (var6_2 as { field_573: unknown }).field_573,
                    (var5_2 as { method_558: () => unknown }).method_558(),
                    false
                );
            }
            var5_2 = var11.field_1378.method_586();
            var6_2 = (var5_2 as { method_564: (arg0: unknown) => unknown }).method_564(var11.field_1378.method_571());
            var2.method_1248(
                arg0,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_570: unknown }).field_570,
                (var6_2 as { field_571: unknown }).field_571,
                (var6_2 as { field_572: unknown }).field_572,
                (var6_2 as { field_573: unknown }).field_573,
                (var5_2 as { method_558: () => unknown }).method_558(),
                false
            );
            var2.method_1248(
                arg0 + arg2 - var11.width,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_572: unknown }).field_572,
                (var6_2 as { field_571: unknown }).field_571,
                (var6_2 as { field_570: unknown }).field_570,
                (var6_2 as { field_573: unknown }).field_573,
                (var5_2 as { method_558: () => unknown }).method_558(),
                false
            );
        }
        (
            FontRenderer.method_1325 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1320: () => { method_99: () => unknown };
                    method_1321: () => unknown;
                    method_1322: (arg0: number) => unknown;
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                arg4: undefined,
                arg5: number,
                arg6: number
            ) => void) &
                typeof FontRenderer.method_1325
        )(
            arg5,
            arg0 + 3,
            arg1 + 4,
            arg4 as {
                method_1320: () => { method_99: () => unknown };
                method_1321: () => unknown;
                method_1322: (arg0: number) => unknown;
                method_1323: (
                    arg0: number,
                    arg1: number
                ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                method_1324: (arg0: number) => { left: number; top: number };
            },
            undefined,
            TextAlignment.field_1370,
            (var20 << 8) | 255
        );
        var2.method_1244(arg0, arg1 + var5, arg2, arg3 - var5, var2_2, var1 === 255);
    };

    const method_8028 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
        if (var17 === null) {
            var17 = method_8026(var16) as {
                // 854 obf: bootstrap.width
                width: number;
                // 854 obf: bootstrap._cfg
                field_1378: { method_586: () => unknown; method_571: () => unknown };
                // 854 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var15 === null) {
            var15 = method_8026(var14) as {
                // 854 obf: bootstrap.width
                width: number;
                // 854 obf: bootstrap._cfg
                field_1378: { method_586: () => unknown; method_571: () => unknown };
                // 854 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var19 === null) {
            var19 = method_8026(var18) as {
                // 854 obf: bootstrap.width
                width: number;
                // 854 obf: bootstrap._cfg
                field_1378: { method_586: () => unknown; method_571: () => unknown };
                // 854 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var17 !== null && var15 !== null && var19 !== null) {
            const var1 = (arg2 - var19.width * 2) / var17.width;
            let var2_2 = var17.field_1378.method_586();
            let var3 = (var2_2 as { method_564: (arg0: unknown) => unknown }).method_564(var17.field_1378.method_571());
            for (let var4 = 0; var4 < var1; var4++) {
                var2.method_1248(
                    arg0 + var19.width + var4 * var17.width,
                    arg1 + arg3 - var17.height,
                    var17.width,
                    var17.height,
                    0xffffffff,
                    (var3 as { field_570: unknown }).field_570,
                    (var3 as { field_571: unknown }).field_571,
                    (var3 as { field_572: unknown }).field_572,
                    (var3 as { field_573: unknown }).field_573,
                    (var2_2 as { method_558: () => unknown }).method_558(),
                    false
                );
            }
            const var5_2 = (arg3 - var5 - var19.height) / var15.height;
            var2_2 = var15.field_1378.method_586();
            var3 = (var2_2 as { method_564: (arg0: unknown) => unknown }).method_564(var15.field_1378.method_571());
            for (let var6 = 0; var6 < var5_2; var6++) {
                var2.method_1248(
                    arg0,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_570: unknown }).field_570,
                    (var3 as { field_571: unknown }).field_571,
                    (var3 as { field_572: unknown }).field_572,
                    (var3 as { field_573: unknown }).field_573,
                    (var2_2 as { method_558: () => unknown }).method_558(),
                    false
                );
                var2.method_1248(
                    arg0 + arg2 - var15.width,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_572: unknown }).field_572,
                    (var3 as { field_571: unknown }).field_571,
                    (var3 as { field_570: unknown }).field_570,
                    (var3 as { field_573: unknown }).field_573,
                    (var2_2 as { method_558: () => unknown }).method_558(),
                    false
                );
            }
            var2_2 = var19.field_1378.method_586();
            var3 = (var2_2 as { method_564: (arg0: unknown) => unknown }).method_564(var19.field_1378.method_571());
            var2.method_1248(
                arg0,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_570: unknown }).field_570,
                (var3 as { field_571: unknown }).field_571,
                (var3 as { field_572: unknown }).field_572,
                (var3 as { field_573: unknown }).field_573,
                (var2_2 as { method_558: () => unknown }).method_558(),
                false
            );
            var2.method_1248(
                arg0 + arg2 - var19.width,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_572: unknown }).field_572,
                (var3 as { field_571: unknown }).field_571,
                (var3 as { field_570: unknown }).field_570,
                (var3 as { field_573: unknown }).field_573,
                (var2_2 as { method_558: () => unknown }).method_558(),
                false
            );
        }
    };

    (var4.method_3244 as
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_3227: () => boolean; method_3228: () => unknown[]; method_3229: () => unknown }[],
              arg5: number,
              arg6: unknown
          ) => undefined)
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_3227: () => boolean }[],
              arg5: number,
              arg6: unknown,
              arg7: number,
              arg8: number,
              arg9: number,
              arg10: number,
              arg11: {
                  // 854 obf: bootstrap._npy
                  method_3246: () => string;

                  // 854 obf: bootstrap._npz
                  method_3986: () => number;
                  // 854 obf: bootstrap._npw
                  field_4146: LinkedList;
              },
              arg12: { method_517: () => unknown; method_518: () => unknown },
              arg13: number
          ) => void)) = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_3227: () => boolean }[],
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
        const var1 = var4.method_1336();
        if (var1 === null) {
            return;
        }
        const var2_2 = var1.method_1320();
        method_8027(arg0, arg1, arg2, arg3, var1, var3.field_2146);
        let var3_2 = 255 - var9;
        if (var3_2 < 0) {
            var3_2 = 0;
        }
        const var4_2 = var3_2 | (var8 << 8);
        const var5 = Mouse.method_1107();
        if (!arg6) {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var6 = var3.method_3985(var5, arg5, arg1);
                if (var6 != -1 && arg4[var6].method_3227()) {
                    const var7 = arg1 + var4.method_3240() + (arg5 - 1 - var6) * var4.method_3231();
                    var2.method_1244(arg0, var7, arg2, var4.method_3231(), var4_2, var3_2 === 255);
                }
            }
        } else {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var8_2 = var3.method_3985(var5, arg13, arg1);
                const var9_2 = arg1 + var4.method_3240() + (arg13 - 1 - var8_2) * var4.method_3231();
                if (var8_2 !== -1) {
                    var2.method_1244(arg0, var9_2, arg2, var4.method_3231(), var4_2, var3_2 === 255);
                }
            }
            if (arg11 !== undefined) {
                method_8027(arg7, arg8, arg9, arg10, var1, arg11.method_3246());
                if (var5.x > arg7 && var5.x < arg7 + arg9) {
                    const var10 = var3.method_3985(var5, arg11.method_3986(), arg8);
                    const var11 = arg8 + var4.method_3240() + (arg11.method_3986() - 1 - var10) * var4.method_3231();
                    if (var10 !== -1) {
                        var2.method_1244(arg7, var11, arg9, var4.method_3231(), var4_2, var3_2 === 255);
                    }
                }
            }
        }
        method_8028(arg0, arg1, arg2, arg3);
        if (!arg6) {
            for (let var12 = 0; var12 < arg5; var12++) {
                const var13 = arg1 + var4.method_3240() + (arg5 - 1 - var12) * var4.method_3231();
                var4.method_3242(
                    var5,
                    arg0,
                    arg1,
                    arg2,
                    arg3 - 3,
                    var13,
                    arg4[var12] as { method_3227: () => boolean; method_3228: () => unknown[]; method_3229: () => unknown },
                    (var20 << 8) | 255,
                    (var21 << 8) | 255
                );
            }
        } else {
            let var14 = 0;
            for (let var15 = arg12.method_517(); var15 !== null; var15 = arg12.method_518()) {
                const var16 = arg1 + var4.method_3240() + var14++ * var4.method_3231();
                if ((var15 as typeof var15 & { method_3986: () => number }).method_3986() === 1) {
                    var4.method_3242(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        (
                            var15 as typeof var15 & {
                                field_4146: {
                                    method_517: () => {
                                        method_3227: () => boolean;
                                        method_3228: () => unknown[];
                                        method_3229: () => unknown;
                                    };
                                };
                            }
                        ).field_4146.method_517(),
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                } else {
                    var4.method_3245(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        var15 as { method_3246: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
            if (arg11 !== undefined) {
                method_8028(arg7, arg8, arg9, arg10);
                var14 = 0;
                for (let var17 = arg11.field_4146.method_517(); var17 !== null; var17 = arg11.field_4146.method_518()) {
                    const var18 = arg8 + var4.method_3240() + var14++ * var4.method_3231();
                    var4.method_3242(
                        var5,
                        arg7,
                        arg8,
                        arg9,
                        arg10 - 3,
                        var18,
                        var17 as { method_3227: () => boolean; method_3228: () => unknown[]; method_3229: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
        }
    };
    return var4;
};
