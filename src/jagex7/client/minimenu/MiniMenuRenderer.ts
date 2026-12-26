import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { MiniMenuGroup } from './MiniMenuGroup';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';

// 854 obf: bootstrap.bdv
export interface MiniMenuRenderer {
    // 854 obf: bootstrap.bdv._yn
    method_2130: () => number;

    // 854 obf: bootstrap.bdv._yr
    method_3230: (arg0: number) => void;

    // 854 obf: bootstrap.bdv._yu
    method_1320: () => unknown;

    // 854 obf: bootstrap.bdv._yw
    method_3231: () => number;

    // 854 obf: bootstrap.bdv._yx
    method_3232: () => number;

    // 854 obf: bootstrap.bdv._za
    method_3233: (arg0: number) => void;

    // 854 obf: bootstrap.bdv._zc
    method_3234: () => number;

    // 854 obf: bootstrap.bdv._ze
    method_3235: (arg0: number) => void;

    // 854 obf: bootstrap.bdv._zf
    method_3236: () => number;

    // 854 obf: bootstrap.bdv._zg
    method_3237: (arg0: number) => void;

    // 854 obf: bootstrap.bdv._zh
    method_3238: () => number;

    // 854 obf: bootstrap.bdv._zl
    method_3239: (arg0: number) => void;

    // 854 obf: bootstrap.bdv._zp
    method_3240: () => number;

    // 854 obf: bootstrap.bdv._zq
    method_3241: () => void;

    // 854 obf: bootstrap.bdv._zs
    method_1336: () => {
        // 854 obf: bootstrap._yu
        method_1320: () => unknown;
    } | null;

    // 854 obf: bootstrap.bdv._zt
    method_3242: (
        arg0: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: {
            // 854 obf: bootstrap._qly
            method_3227: () => boolean;

            // 854 obf: bootstrap._qmi
            method_3228: () => unknown[];

            // 854 obf: bootstrap._qlz
            method_3229: () => unknown;
        },
        arg7: number,
        arg8: number
    ) => undefined;

    // 854 obf: bootstrap.bdv._zx
    method_3243: (arg0: string, arg1: number, arg2: number, arg3: { method_1320: () => unknown } | null, arg4: number) => void;

    // 854 obf: bootstrap.bdv._zu
    method_3244: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_3227: () => boolean; method_3228: () => unknown[]; method_3229: () => boolean }[],
        arg5: number,
        arg6: unknown
    ) => undefined;

    // 854 obf: bootstrap.bdv._zw
    method_3245: (
        arg0: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: number,
        arg6: { method_3246: () => unknown },
        arg7: number,
        arg8: number
    ) => void;
}

// 854 obf: bootstrap.bdv.a
// 854 obf: bootstrap.bdv
export const MiniMenuRenderer = (arg0?: {
    // 854 obf: bootstrap._bi
    field_261: {
        field_1369: {
            method_1244: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_1249: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void;
            method_1248: (
                arg0: number,
                arg1: number,
                arg2: unknown,
                arg3: unknown,
                arg4: number,
                arg5: unknown,
                arg6: unknown,
                arg7: unknown,
                arg8: unknown,
                arg9: unknown,
                arg10: boolean
            ) => void;
        };
    };
    // 854 obf: bootstrap._cnw
    field_2344: {
        method_3225: (arg0: {
            // 854 obf: bootstrap._qly
            method_3227: () => boolean;

            // 854 obf: bootstrap._qmi
            method_3228: () => unknown[];

            // 854 obf: bootstrap._qlz
            method_3229: () => unknown;
        }) => string;
        method_3226: (arg0: unknown) => {
            field_1378: { method_586: () => SpriteAtlasManager; method_571: () => unknown };
            field_689: { left: number; field_684: number };
            width: number;
            height: number;
        };
        field_2146: string;
    };
    // 854 obf: bootstrap._clm
    field_2343: { method_1336: (arg0: number) => unknown };
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('1016 ');
    }

    const var1 = arg0;
    const var2 = var1.field_261.field_1369;
    const var3 = var1.field_2344;
    const var4 = 31;
    const var5 = 31;
    let var6 = -1;

    let var7: {
        // 854 obf: bootstrap._yu
        method_1320: () => unknown;
    } | null = null;

    let var8 = 0;

    let var9 = 3;

    let var10 = 13;

    let var11 = var4;

    let var12 = 22;

    const var13 = {
        // 854 obf: bootstrap.bdv._yn
        method_2130(): number {
            return var6;
        },

        // 854 obf: bootstrap.bdv._yr
        method_3230(arg0: number): void {
            var6 = arg0;
        },

        // 854 obf: bootstrap.bdv._yu
        method_1320() {
            return var7!.method_1320();
        },

        // 854 obf: bootstrap.bdv._yw
        method_3231(): number {
            return var8;
        },

        // 854 obf: bootstrap.bdv._yx
        method_3232(): number {
            return var9;
        },

        // 854 obf: bootstrap.bdv._za
        method_3233(arg0: number): void {
            var9 = arg0;
        },

        // 854 obf: bootstrap.bdv._zc
        method_3234(): number {
            return var10;
        },

        // 854 obf: bootstrap.bdv._ze
        method_3235(arg0: number): void {
            var10 = arg0;
        },

        // 854 obf: bootstrap.bdv._zf
        method_3236(): number {
            return var11;
        },

        // 854 obf: bootstrap.bdv._zg
        method_3237(arg0: number): void {
            var11 = arg0;
        },

        // 854 obf: bootstrap.bdv._zh
        method_3238(): number {
            return var12;
        },

        // 854 obf: bootstrap.bdv._zl
        method_3239(arg0: number): void {
            var12 = arg0;
        },

        // 854 obf: bootstrap.bdv._zp
        method_3240(): number {
            return var4;
        },

        // 854 obf: bootstrap.bdv._zq
        method_3241(): void {
            const var1 = var7!.method_1320();
            var8 = (var1 as { method_99: () => number }).method_99() + (var1 as { method_100: () => number }).method_100();
        },

        method_1336() {
            if (var7 === null) {
                if (var6 === -1) {
                    var6 = HardCodedSprites.field_2330.field_2333.field_587;
                    if (var6 === -1) {
                        return null;
                    }
                }
                var7 = var1.field_2343.method_1336(var6) as {
                    // 854 obf: bootstrap._yu
                    method_1320: () => unknown;
                } | null;
                if (var7 === null) {
                    return null;
                }
                var14();
            }
            return var7;
        },

        method_3242(arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6, arg7: number, arg8: number) {
            if (arg0.x > arg1 && arg0.x < arg1 + arg3 && arg0.y > arg5 - var9 && arg0.y < arg5 + var10 && arg6.method_3227()) {
                arg7 = arg8;
            }
            const var1 = arg6.method_3228();
            let var2_2 = var3.method_3225(arg6);
            var13.method_3243(var2_2, arg1 + 3, arg5, var7, arg7);
            if (var1 !== null) {
                var2_2 += ' ';
                for (let var3_2 = 0; var3_2 < var1.length; var3_2++) {
                    const var4 = var3.method_3226(var1[var3_2]);
                    if (var4 === null) {
                        continue;
                    }
                    const var5 = var4.field_1378.method_586() as {
                        // 854 obf: bootstrap._pws
                        method_564: (arg0: unknown) => unknown;

                        // 854 obf: bootstrap._pwk
                        method_558: () => Texture2D;
                    };
                    const var6 = var5.method_564(var4.field_1378.method_571()) as {
                        // 854 obf: bootstrap._gin
                        field_570: unknown;
                        // 854 obf: bootstrap._gip
                        field_571: unknown;
                        // 854 obf: bootstrap._gir
                        field_572: unknown;
                        // 854 obf: bootstrap._gis
                        field_573: unknown;
                        // 854 obf: bootstrap._pxd
                        field_693: unknown;
                        // 854 obf: bootstrap._pxe
                        field_694: unknown;
                    };
                    var2.method_1248(
                        arg1 +
                            5 +
                            (
                                FontRenderer.method_1328 as ((
                                    arg0: string,
                                    arg1: {
                                        method_1320: () => {
                                            method_102: (arg0: unknown) => unknown;
                                            method_101: (arg0: unknown, arg1: unknown) => unknown;
                                        };
                                    }
                                ) => number) &
                                    typeof FontRenderer.method_1328
                            )(
                                var2_2,
                                var7 as {
                                    method_1320: () => {
                                        method_102: (arg0: unknown) => unknown;
                                        method_101: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) +
                            var4.field_689.left,
                        arg5,
                        var4.width,
                        var4.height,
                        0xffffffff,
                        var6.field_570,
                        var6.field_571,
                        var6.field_572,
                        var6.field_573,
                        var5.method_558(),
                        false
                    );
                    arg1 +=
                        var4.field_689.left +
                        var4.width +
                        var4.field_689.field_684 +
                        3 +
                        (
                            FontRenderer.method_1328 as ((
                                arg0: string,
                                arg1: {
                                    method_1320: () => {
                                        method_102: (arg0: unknown) => unknown;
                                        method_101: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_1328
                        )(
                            ' ',
                            var7 as {
                                method_1320: () => {
                                    method_102: (arg0: unknown) => unknown;
                                    method_101: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        );
                }
            }
            if (arg6.method_3229()) {
                const var7_2 = HardCodedSprites.method_2105(
                    HardCodedSprites.field_2330.otherLevel as {
                        field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                        field_587: number;
                    }
                );
                if (var7_2 === null || var7_2.length === 0) {
                    return;
                }
                const var8: {
                    // 854 obf: bootstrap._pws
                    method_564: (arg0: unknown) => unknown;

                    // 854 obf: bootstrap._pwk
                    method_558: () => Texture2D;
                } = (
                    var7_2[0].field_1378 as {
                        method_586: () => {
                            // 854 obf: bootstrap._pws
                            method_564: (arg0: unknown) => unknown;

                            // 854 obf: bootstrap._pwk
                            method_558: () => Texture2D;
                        };
                    }
                ).method_586();
                const var9_2 = var8.method_564((var7_2[0].field_1378 as { method_571: () => unknown }).method_571()) as {
                    // 854 obf: bootstrap._gin
                    field_570: unknown;
                    // 854 obf: bootstrap._gip
                    field_571: unknown;
                    // 854 obf: bootstrap._gir
                    field_572: unknown;
                    // 854 obf: bootstrap._gis
                    field_573: unknown;
                    // 854 obf: bootstrap._pxd
                    field_693: unknown;
                    // 854 obf: bootstrap._pxe
                    field_694: unknown;
                };
                var2.method_1248(
                    arg1 +
                        5 +
                        (
                            FontRenderer.method_1328 as ((
                                arg0: string,
                                arg1: {
                                    method_1320: () => {
                                        method_102: (arg0: unknown) => unknown;
                                        method_101: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_1328
                        )(
                            var2_2,
                            var7 as {
                                method_1320: () => {
                                    method_102: (arg0: unknown) => unknown;
                                    method_101: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        ),
                    arg5 - (var7!.method_1320() as { method_99: () => number }).method_99(),
                    var9_2.field_693,
                    var9_2.field_694,
                    0xffffffff,
                    var9_2.field_570,
                    var9_2.field_571,
                    var9_2.field_572,
                    var9_2.field_573,
                    var8.method_558(),
                    false
                );
            }
        },

        // 854 obf: bootstrap.bdv._zu
        method_3244(
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: { method_3227: () => boolean; method_3228: () => unknown[]; method_3229: () => unknown }[],
            arg5: number,
            arg6: unknown
        ) {
            var15();
            if (var7 === null) {
                return;
            }
            const var1 = 0x5d5447ff;
            method_7894(arg0, arg1, arg2, arg3, var1, 255);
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
                var3.field_2146,
                arg0 + 3,
                arg1 + 2,
                var7 as {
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
                var1
            );
            const var2 = Mouse.method_1107();
            if (!arg6) {
                let var3_2 = arg1 + var13.method_3240() - (var7.method_1320() as { method_99: () => number }).method_99() + 2;
                for (let var4 = 0; var4 < arg5; var4++) {
                    var17(Mouse.method_1107(), arg0, arg1, arg2, arg3, var3_2, arg4[var4], 0xffffffff, 0xffff00ff);
                    var3_2 += var13.method_3231();
                }
            }
        },

        // 854 obf: bootstrap.bdv._zw
        method_3245(
            arg0: {
                // 854 obf: bootstrap.x
                x: number;
                // 854 obf: bootstrap.y
                y: number;
            },
            arg1: number,
            arg2: unknown,
            arg3: number,
            arg4: unknown,
            arg5: number,
            arg6: MiniMenuGroup,
            arg7: number,
            arg8: number
        ): void {
            if (arg0.x > arg1 && arg0.x < arg1 + arg3 && arg0.y > arg5 - var9 && arg0.y < arg5 + var10) {
                arg7 = arg8;
            }
            const var1 = arg6.method_3246() + '<col=ffffff>  >';
            var13.method_3243(var1, arg1 + 3, arg5, var7, arg7);
        },

        // 854 obf: bootstrap.bdv._zx
        method_3243(arg0: string, arg1: number, arg2: number, arg3: { method_1320: () => unknown } | null, arg4: number): void {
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
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_1325
            )(
                arg0,
                arg1,
                arg2,
                arg3 as {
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
                arg4,
                255
            );
        }
    } as MiniMenuRenderer;

    const var14 = var13.method_3241;

    const var15 = var13.method_1336;
    const method_7894 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
        var2.method_1244(arg0, arg1, arg2, arg3, arg4, (arg4 & 255) === 255);
        const var1 = (arg5 & 255) === 255;
        var2.method_1244(arg0 + 1, arg1 + 1, arg2 - 2, 16, arg5, var1);
        var2.method_1249(arg0 + 1, arg1 + 18, arg2 - 2, arg3 - 19, 1, arg5, var1);
    };

    const var17 = var13.method_3242;

    return var13;
};
