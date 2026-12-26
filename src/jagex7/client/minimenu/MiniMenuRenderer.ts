import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { MiniMenuGroup } from './MiniMenuGroup';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';

// 858 obf: bootstrap.byx
export interface MiniMenuRenderer {
    // 858 obf: bootstrap.byx._yl
    getDamageFont: () => number;

    // 858 obf: bootstrap.byx._ym
    method_2562: (arg0: number) => void;

    // 858 obf: bootstrap.byx._yo
    method_883: () => unknown;

    // 858 obf: bootstrap.byx._yq
    method_2626: () => number;

    // 858 obf: bootstrap.byx._yr
    method_2627: () => number;

    // 858 obf: bootstrap.byx._yt
    method_2628: (arg0: number) => void;

    // 858 obf: bootstrap.byx._yu
    method_2629: () => number;

    // 858 obf: bootstrap.byx._yw
    method_2630: (arg0: number) => void;

    // 858 obf: bootstrap.byx._za
    method_2631: () => number;

    // 858 obf: bootstrap.byx._zc
    method_2632: (arg0: number) => void;

    // 858 obf: bootstrap.byx._ze
    method_2633: () => number;

    // 858 obf: bootstrap.byx._zg
    method_2634: (arg0: number) => void;

    // 858 obf: bootstrap.byx._zi
    method_2635: () => number;

    // 858 obf: bootstrap.byx._zk
    method_2636: () => void;

    // 858 obf: bootstrap.byx._zm
    method_904: () => {
        // 858 obf: bootstrap._yo
        method_883: () => unknown;
    } | null;

    // 858 obf: bootstrap.byx._zq
    method_2637: (
        arg0: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: {
            // 858 obf: bootstrap._qlb
            method_2623: () => boolean;

            // 858 obf: bootstrap._qlk
            method_2624: () => unknown[];

            // 858 obf: bootstrap._qlc
            method_2625: () => unknown;
        },
        arg7: number,
        arg8: number
    ) => undefined;

    // 858 obf: bootstrap.byx._zv
    method_2638: (arg0: string, arg1: number, arg2: number, arg3: { method_883: () => unknown } | null, arg4: number) => void;

    // 858 obf: bootstrap.byx._zs
    method_2639: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_2623: () => boolean; method_2624: () => unknown[]; method_2625: () => boolean }[],
        arg5: number,
        arg6: unknown
    ) => undefined;

    // 858 obf: bootstrap.byx._zt
    method_2640: (
        arg0: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: number,
        arg6: { method_2641: () => unknown },
        arg7: number,
        arg8: number
    ) => void;
}

// 858 obf: bootstrap.byx.a
// 858 obf: bootstrap.byx
export const MiniMenuRenderer = (arg0?: {
    // 858 obf: bootstrap._bg
    field_33: {
        field_930: {
            method_979: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_983: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void;
            method_880: (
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
    // 858 obf: bootstrap._cof
    miniMenu: {
        method_2621: (arg0: {
            // 858 obf: bootstrap._qlb
            method_2623: () => boolean;

            // 858 obf: bootstrap._qlk
            method_2624: () => unknown[];

            // 858 obf: bootstrap._qlc
            method_2625: () => unknown;
        }) => string;
        method_2622: (arg0: unknown) => {
            field_923: { method_409: () => SpriteAtlasManager; method_394: () => unknown };
            field_402: { left: number; right: number };
            width: number;
            height: number;
        };
        _CHOOSE_OPTION: string;
    };
    // 858 obf: bootstrap._cmh
    field_1582: { method_904: (arg0: number) => unknown };
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('880 ');
    }

    const var1 = arg0;
    const var2 = var1.field_33.field_930;
    const var3 = var1.miniMenu;
    const var4 = 31;
    const var5 = 31;
    let var6 = -1;

    let var7: {
        // 858 obf: bootstrap._yo
        method_883: () => unknown;
    } | null = null;

    let var8 = 0;

    let var9 = 3;

    let var10 = 13;

    let var11 = var4;

    let var12 = 22;

    const var13 = {
        // 858 obf: bootstrap.byx._yl
        getDamageFont(): number {
            return var6;
        },

        // 858 obf: bootstrap.byx._ym
        method_2562(arg0: number): void {
            var6 = arg0;
        },

        // 858 obf: bootstrap.byx._yo
        method_883() {
            return var7!.method_883();
        },

        // 858 obf: bootstrap.byx._yq
        method_2626(): number {
            return var8;
        },

        // 858 obf: bootstrap.byx._yr
        method_2627(): number {
            return var9;
        },

        // 858 obf: bootstrap.byx._yt
        method_2628(arg0: number): void {
            var9 = arg0;
        },

        // 858 obf: bootstrap.byx._yu
        method_2629(): number {
            return var10;
        },

        // 858 obf: bootstrap.byx._yw
        method_2630(arg0: number): void {
            var10 = arg0;
        },

        // 858 obf: bootstrap.byx._za
        method_2631(): number {
            return var11;
        },

        // 858 obf: bootstrap.byx._zc
        method_2632(arg0: number): void {
            var11 = arg0;
        },

        // 858 obf: bootstrap.byx._ze
        method_2633(): number {
            return var12;
        },

        // 858 obf: bootstrap.byx._zg
        method_2634(arg0: number): void {
            var12 = arg0;
        },

        // 858 obf: bootstrap.byx._zi
        method_2635(): number {
            return var4;
        },

        // 858 obf: bootstrap.byx._zk
        method_2636(): void {
            const var1 = var7!.method_883();
            var8 = (var1 as { method_884: () => number }).method_884() + (var1 as { method_890: () => number }).method_890();
        },

        method_904() {
            if (var7 === null) {
                if (var6 === -1) {
                    var6 = HardCodedSprites.field_1435.field_1438.groupId;
                    if (var6 === -1) {
                        return null;
                    }
                }
                var7 = var1.field_1582.method_904(var6) as {
                    // 858 obf: bootstrap._yo
                    method_883: () => unknown;
                } | null;
                if (var7 === null) {
                    return null;
                }
                var14();
            }
            return var7;
        },

        method_2637(arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6, arg7: number, arg8: number) {
            if (arg0.x > arg1 && arg0.x < arg1 + arg3 && arg0.y > arg5 - var9 && arg0.y < arg5 + var10 && arg6.method_2623()) {
                arg7 = arg8;
            }
            const var1 = arg6.method_2624();
            let var2_2 = var3.method_2621(arg6);
            var13.method_2638(var2_2, arg1 + 3, arg5, var7, arg7);
            if (var1 !== null) {
                var2_2 += ' ';
                for (let var3_2 = 0; var3_2 < var1.length; var3_2++) {
                    const var4 = var3.method_2622(var1[var3_2]);
                    if (var4 === null) {
                        continue;
                    }
                    const var5 = var4.field_923.method_409() as {
                        // 858 obf: bootstrap._pwd
                        method_321: (arg0: unknown) => unknown;

                        // 858 obf: bootstrap._pvu
                        method_315: () => Texture2D;
                    };
                    const var6 = var5.method_321(var4.field_923.method_394()) as {
                        // 858 obf: bootstrap._ghh
                        field_314: unknown;
                        // 858 obf: bootstrap._ghi
                        field_315: unknown;
                        // 858 obf: bootstrap._ghj
                        field_316: unknown;
                        // 858 obf: bootstrap._ghl
                        field_317: unknown;
                        // 858 obf: bootstrap._pwn
                        field_406: unknown;
                        // 858 obf: bootstrap._pwp
                        field_407: unknown;
                    };
                    var2.method_880(
                        arg1 +
                            5 +
                            (
                                FontRenderer.method_896 as ((
                                    arg0: string,
                                    arg1: {
                                        method_883: () => {
                                            method_891: (arg0: unknown) => unknown;
                                            method_892: (arg0: unknown, arg1: unknown) => unknown;
                                        };
                                    }
                                ) => number) &
                                    typeof FontRenderer.method_896
                            )(
                                var2_2,
                                var7 as {
                                    method_883: () => {
                                        method_891: (arg0: unknown) => unknown;
                                        method_892: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) +
                            var4.field_402.left,
                        arg5,
                        var4.width,
                        var4.height,
                        0xffffffff,
                        var6.field_314,
                        var6.field_315,
                        var6.field_316,
                        var6.field_317,
                        var5.method_315(),
                        false
                    );
                    arg1 +=
                        var4.field_402.left +
                        var4.width +
                        var4.field_402.right +
                        3 +
                        (
                            FontRenderer.method_896 as ((
                                arg0: string,
                                arg1: {
                                    method_883: () => {
                                        method_891: (arg0: unknown) => unknown;
                                        method_892: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_896
                        )(
                            ' ',
                            var7 as {
                                method_883: () => {
                                    method_891: (arg0: unknown) => unknown;
                                    method_892: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        );
                }
            }
            if (arg6.method_2625()) {
                const var7_2 = HardCodedSprites.method_1434(
                    HardCodedSprites.field_1435.otherLevel as {
                        field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                        groupId: number;
                    }
                );
                if (var7_2 === null || var7_2.length === 0) {
                    return;
                }
                const var8: {
                    // 858 obf: bootstrap._pwd
                    method_321: (arg0: unknown) => unknown;

                    // 858 obf: bootstrap._pvu
                    method_315: () => Texture2D;
                } = (
                    var7_2[0].field_923 as {
                        method_409: () => {
                            // 858 obf: bootstrap._pwd
                            method_321: (arg0: unknown) => unknown;

                            // 858 obf: bootstrap._pvu
                            method_315: () => Texture2D;
                        };
                    }
                ).method_409();
                const var9_2 = var8.method_321((var7_2[0].field_923 as { method_394: () => unknown }).method_394()) as {
                    // 858 obf: bootstrap._ghh
                    field_314: unknown;
                    // 858 obf: bootstrap._ghi
                    field_315: unknown;
                    // 858 obf: bootstrap._ghj
                    field_316: unknown;
                    // 858 obf: bootstrap._ghl
                    field_317: unknown;
                    // 858 obf: bootstrap._pwn
                    field_406: unknown;
                    // 858 obf: bootstrap._pwp
                    field_407: unknown;
                };
                var2.method_880(
                    arg1 +
                        5 +
                        (
                            FontRenderer.method_896 as ((
                                arg0: string,
                                arg1: {
                                    method_883: () => {
                                        method_891: (arg0: unknown) => unknown;
                                        method_892: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_896
                        )(
                            var2_2,
                            var7 as {
                                method_883: () => {
                                    method_891: (arg0: unknown) => unknown;
                                    method_892: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        ),
                    arg5 - (var7!.method_883() as { method_884: () => number }).method_884(),
                    var9_2.field_406,
                    var9_2.field_407,
                    0xffffffff,
                    var9_2.field_314,
                    var9_2.field_315,
                    var9_2.field_316,
                    var9_2.field_317,
                    var8.method_315(),
                    false
                );
            }
        },

        // 858 obf: bootstrap.byx._zs
        method_2639(
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: { method_2623: () => boolean; method_2624: () => unknown[]; method_2625: () => unknown }[],
            arg5: number,
            arg6: unknown
        ) {
            var15();
            if (var7 === null) {
                return;
            }
            const var1 = 0x5d5447ff;
            method_6662(arg0, arg1, arg2, arg3, var1, 255);
            (
                FontRenderer.method_893 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof var7,
                    arg4: undefined,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof FontRenderer.method_893
            )(var3._CHOOSE_OPTION, arg0 + 3, arg1 + 2, var7, undefined, TextAlignment.field_919, var1);
            const var2 = Mouse.method_856();
            if (!arg6) {
                let var3_2 = arg1 + var13.method_2635() - (var7.method_883() as { method_884: () => number }).method_884() + 2;
                for (let var4 = 0; var4 < arg5; var4++) {
                    var17(Mouse.method_856(), arg0, arg1, arg2, arg3, var3_2, arg4[var4], 0xffffffff, 0xffff00ff);
                    var3_2 += var13.method_2626();
                }
            }
        },

        // 858 obf: bootstrap.byx._zt
        method_2640(
            arg0: {
                // 858 obf: bootstrap.x
                x: number;
                // 858 obf: bootstrap.y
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
            const var1 = arg6.method_2641() + '<col=ffffff>  >';
            var13.method_2638(var1, arg1 + 3, arg5, var7, arg7);
        },

        // 858 obf: bootstrap.byx._zv
        method_2638(arg0: string, arg1: number, arg2: number, arg3: { method_883: () => unknown } | null, arg4: number): void {
            (
                FontRenderer.method_893 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_883: () => { method_884: () => unknown };
                        method_885: () => unknown;
                        method_886: (arg0: number) => unknown;
                        method_887: (
                            arg0: number,
                            arg1: number
                        ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                        method_888: (arg0: number) => { left: number; top: number };
                    },
                    arg4: undefined,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_893
            )(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    method_883: () => { method_884: () => unknown };
                    method_885: () => unknown;
                    method_886: (arg0: number) => unknown;
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                    method_888: (arg0: number) => { left: number; top: number };
                },
                undefined,
                TextAlignment.field_919,
                arg4,
                255
            );
        }
    } as MiniMenuRenderer;

    const var14 = var13.method_2636;

    const var15 = var13.method_904;
    const method_6662 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
        var2.method_979(arg0, arg1, arg2, arg3, arg4, (arg4 & 255) === 255);
        const var1 = (arg5 & 255) === 255;
        var2.method_979(arg0 + 1, arg1 + 1, arg2 - 2, 16, arg5, var1);
        var2.method_983(arg0 + 1, arg1 + 18, arg2 - 2, arg3 - 19, 1, arg5, var1);
    };

    const var17 = var13.method_2637;

    return var13;
};
