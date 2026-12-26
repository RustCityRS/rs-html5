import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { MiniMenuGroup } from './MiniMenuGroup';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';

// 783 obf: bootstrap.bnh
export interface MiniMenuRenderer {
    // 783 obf: bootstrap.bnh._yf
    method_1932: () => number;

    // 783 obf: bootstrap.bnh._yh
    method_3624: (arg0: number) => void;

    // 783 obf: bootstrap.bnh._yi
    method_772: () => unknown;

    // 783 obf: bootstrap.bnh._yk
    method_3686: () => number;

    // 783 obf: bootstrap.bnh._yl
    method_3687: () => number;

    // 783 obf: bootstrap.bnh._yn
    method_3688: (arg0: number) => void;

    // 783 obf: bootstrap.bnh._yo
    method_3689: () => number;

    // 783 obf: bootstrap.bnh._yq
    method_3690: (arg0: number) => void;

    // 783 obf: bootstrap.bnh._yr
    method_3691: () => number;

    // 783 obf: bootstrap.bnh._yt
    method_3692: (arg0: number) => void;

    // 783 obf: bootstrap.bnh._yv
    method_3693: () => number;

    // 783 obf: bootstrap.bnh._yw
    method_3694: (arg0: number) => void;

    // 783 obf: bootstrap.bnh._yx
    method_3695: () => number;

    // 783 obf: bootstrap.bnh._za
    method_3696: () => void;

    // 783 obf: bootstrap.bnh._zb
    method_1144: () => {
        // 783 obf: bootstrap._yi
        method_772: () => unknown;
    } | null;

    // 783 obf: bootstrap.bnh._ze
    method_3697: (
        arg0: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: {
            // 783 obf: bootstrap._plw
            method_3683: () => boolean;

            // 783 obf: bootstrap._pmf
            method_3684: () => unknown[];

            // 783 obf: bootstrap._ply
            method_3685: () => unknown;
        },
        arg7: number,
        arg8: number
    ) => undefined;

    // 783 obf: bootstrap.bnh._zi
    method_3698: (arg0: string, arg1: number, arg2: number, arg3: { method_772: () => unknown } | null, arg4: number) => void;

    // 783 obf: bootstrap.bnh._zf
    method_3699: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_3683: () => boolean; method_3684: () => unknown[]; method_3685: () => boolean }[],
        arg5: number,
        arg6: unknown
    ) => undefined;

    // 783 obf: bootstrap.bnh._zh
    method_3700: (
        arg0: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: number,
        arg6: { method_3701: () => unknown },
        arg7: number,
        arg8: number
    ) => void;
}

// 783 obf: bootstrap.bnh.a
// 783 obf: bootstrap.bnh
export const MiniMenuRenderer = (arg0?: {
    // 783 obf: bootstrap._bh
    field_159: {
        field_215: {
            method_35: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_1465: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void;
            method_769: (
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
    // 783 obf: bootstrap._ckf
    field_2703: {
        method_3681: (arg0: {
            // 783 obf: bootstrap._plw
            method_3683: () => boolean;

            // 783 obf: bootstrap._pmf
            method_3684: () => unknown[];

            // 783 obf: bootstrap._ply
            method_3685: () => unknown;
        }) => string;
        method_3682: (arg0: unknown) => {
            field_970: { method_783: () => SpriteAtlasManager; method_784: () => unknown };
            field_941: { left: number; field_56: number };
            width: number;
            height: number;
        };
        field_2007: string;
    };
    // 783 obf: bootstrap._cjx
    field_2677: { method_1144: (arg0: number) => unknown };
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('926 ');
    }

    const var1 = arg0;
    const var2 = var1.field_159.field_215;
    const var3 = var1.field_2703;
    const var4 = 31;
    const var5 = 31;
    let var6 = -1;

    let var7: {
        // 783 obf: bootstrap._yi
        method_772: () => unknown;
    } | null = null;

    let var8 = 0;

    let var9 = 3;

    let var10 = 13;

    let var11 = var4;

    let var12 = 22;

    const var13 = {
        // 783 obf: bootstrap.bnh._yf
        method_1932(): number {
            return var6;
        },

        // 783 obf: bootstrap.bnh._yh
        method_3624(arg0: number): void {
            var6 = arg0;
        },

        // 783 obf: bootstrap.bnh._yi
        method_772() {
            return var7!.method_772();
        },

        // 783 obf: bootstrap.bnh._yk
        method_3686(): number {
            return var8;
        },

        // 783 obf: bootstrap.bnh._yl
        method_3687(): number {
            return var9;
        },

        // 783 obf: bootstrap.bnh._yn
        method_3688(arg0: number): void {
            var9 = arg0;
        },

        // 783 obf: bootstrap.bnh._yo
        method_3689(): number {
            return var10;
        },

        // 783 obf: bootstrap.bnh._yq
        method_3690(arg0: number): void {
            var10 = arg0;
        },

        // 783 obf: bootstrap.bnh._yr
        method_3691(): number {
            return var11;
        },

        // 783 obf: bootstrap.bnh._yt
        method_3692(arg0: number): void {
            var11 = arg0;
        },

        // 783 obf: bootstrap.bnh._yv
        method_3693(): number {
            return var12;
        },

        // 783 obf: bootstrap.bnh._yw
        method_3694(arg0: number): void {
            var12 = arg0;
        },

        // 783 obf: bootstrap.bnh._yx
        method_3695(): number {
            return var4;
        },

        // 783 obf: bootstrap.bnh._za
        method_3696(): void {
            const var1 = var7!.method_772();
            var8 = (var1 as { method_773: () => number }).method_773() + (var1 as { method_779: () => number }).method_779();
        },

        method_1144() {
            if (var7 === null) {
                if (var6 === -1) {
                    var6 = (HardCodedSprites.field_2635.field_2638 as { field_634: number }).field_634;
                    if (var6 === -1) {
                        return null;
                    }
                }
                var7 = var1.field_2677.method_1144(var6) as {
                    // 783 obf: bootstrap._yi
                    method_772: () => unknown;
                } | null;
                if (var7 === null) {
                    return null;
                }
                var14();
            }
            return var7;
        },

        method_3697(arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6, arg7: number, arg8: number) {
            if (arg0.x > arg1 && arg0.x < arg1 + arg3 && arg0.y > arg5 - var9 && arg0.y < arg5 + var10 && arg6.method_3683()) {
                arg7 = arg8;
            }
            const var1 = arg6.method_3684();
            let var2_2 = var3.method_3681(arg6);
            var13.method_3698(var2_2, arg1 + 3, arg5, var7, arg7);
            if (var1 !== null) {
                var2_2 += ' ';
                for (let var3_2 = 0; var3_2 < var1.length; var3_2++) {
                    const var4 = var3.method_3682(var1[var3_2]);
                    if (var4 === null) {
                        continue;
                    }
                    const var5 = var4.field_970.method_783() as {
                        // 783 obf: bootstrap._oyp
                        method_755: (arg0: unknown) => unknown;

                        // 783 obf: bootstrap._oye
                        method_749: () => Texture2D;
                    };
                    const var6 = var5.method_755(var4.field_970.method_784()) as {
                        // 783 obf: bootstrap._gcm
                        field_907: unknown;
                        // 783 obf: bootstrap._gcn
                        field_908: unknown;
                        // 783 obf: bootstrap._gco
                        field_909: unknown;
                        // 783 obf: bootstrap._gcq
                        field_910: unknown;
                        // 783 obf: bootstrap._oza
                        field_945: unknown;
                        // 783 obf: bootstrap._ozc
                        field_946: unknown;
                    };
                    var2.method_769(
                        arg1 +
                            5 +
                            (
                                FontRenderer.method_787 as ((
                                    arg0: string,
                                    arg1: {
                                        method_772: () => {
                                            method_780: (arg0: unknown) => unknown;
                                            method_781: (arg0: unknown, arg1: unknown) => unknown;
                                        };
                                    }
                                ) => number) &
                                    typeof FontRenderer.method_787
                            )(
                                var2_2,
                                var7 as {
                                    method_772: () => {
                                        method_780: (arg0: unknown) => unknown;
                                        method_781: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) +
                            var4.field_941.left,
                        arg5,
                        var4.width,
                        var4.height,
                        0xffffffff,
                        var6.field_907,
                        var6.field_908,
                        var6.field_909,
                        var6.field_910,
                        var5.method_749(),
                        false
                    );
                    arg1 +=
                        var4.field_941.left +
                        var4.width +
                        var4.field_941.field_56 +
                        3 +
                        (
                            FontRenderer.method_787 as ((
                                arg0: string,
                                arg1: {
                                    method_772: () => {
                                        method_780: (arg0: unknown) => unknown;
                                        method_781: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_787
                        )(
                            ' ',
                            var7 as {
                                method_772: () => {
                                    method_780: (arg0: unknown) => unknown;
                                    method_781: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        );
                }
            }
            if (arg6.method_3685()) {
                const var7_2 = HardCodedSprites.method_2169(
                    HardCodedSprites.field_2635.otherLevel as {
                        field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                        field_634: unknown;
                    }
                );
                if (var7_2 === null || var7_2.length === 0) {
                    return;
                }
                const var8: {
                    // 783 obf: bootstrap._oyp
                    method_755: (arg0: unknown) => unknown;

                    // 783 obf: bootstrap._oye
                    method_749: () => Texture2D;
                } = (
                    var7_2[0].field_970 as {
                        method_783: () => {
                            // 783 obf: bootstrap._oyp
                            method_755: (arg0: unknown) => unknown;

                            // 783 obf: bootstrap._oye
                            method_749: () => Texture2D;
                        };
                    }
                ).method_783();
                const var9_2 = var8.method_755((var7_2[0].field_970 as { method_784: () => unknown }).method_784()) as {
                    // 783 obf: bootstrap._gcm
                    field_907: unknown;
                    // 783 obf: bootstrap._gcn
                    field_908: unknown;
                    // 783 obf: bootstrap._gco
                    field_909: unknown;
                    // 783 obf: bootstrap._gcq
                    field_910: unknown;
                    // 783 obf: bootstrap._oza
                    field_945: unknown;
                    // 783 obf: bootstrap._ozc
                    field_946: unknown;
                };
                var2.method_769(
                    arg1 +
                        5 +
                        (
                            FontRenderer.method_787 as ((
                                arg0: string,
                                arg1: {
                                    method_772: () => {
                                        method_780: (arg0: unknown) => unknown;
                                        method_781: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_787
                        )(
                            var2_2,
                            var7 as {
                                method_772: () => {
                                    method_780: (arg0: unknown) => unknown;
                                    method_781: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        ),
                    arg5 - (var7!.method_772() as { method_773: () => number }).method_773(),
                    var9_2.field_945,
                    var9_2.field_946,
                    0xffffffff,
                    var9_2.field_907,
                    var9_2.field_908,
                    var9_2.field_909,
                    var9_2.field_910,
                    var8.method_749(),
                    false
                );
            }
        },

        // 783 obf: bootstrap.bnh._zf
        method_3699(
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: { method_3683: () => boolean; method_3684: () => unknown[]; method_3685: () => unknown }[],
            arg5: number,
            arg6: unknown
        ) {
            var15();
            if (var7 === null) {
                return;
            }
            const var1 = 0x5d5447ff;
            method_7711(arg0, arg1, arg2, arg3, var1, 255);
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
                var3.field_2007,
                arg0 + 3,
                arg1 + 2,
                var7 as {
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
                var1
            );
            const var2 = Mouse.method_332();
            if (!arg6) {
                let var3_2 = arg1 + var13.method_3695() - (var7.method_772() as { method_773: () => number }).method_773() + 2;
                for (let var4 = 0; var4 < arg5; var4++) {
                    var17(Mouse.method_332(), arg0, arg1, arg2, arg3, var3_2, arg4[var4], 0xffffffff, 0xffff00ff);
                    var3_2 += var13.method_3686();
                }
            }
        },

        // 783 obf: bootstrap.bnh._zh
        method_3700(
            arg0: {
                // 783 obf: bootstrap.x
                x: number;
                // 783 obf: bootstrap.y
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
            const var1 = arg6.method_3701() + '<col=ffffff>  >';
            var13.method_3698(var1, arg1 + 3, arg5, var7, arg7);
        },

        // 783 obf: bootstrap.bnh._zi
        method_3698(arg0: string, arg1: number, arg2: number, arg3: { method_772: () => unknown } | null, arg4: number): void {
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
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_782
            )(
                arg0,
                arg1,
                arg2,
                arg3 as {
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
                arg4,
                255
            );
        }
    } as MiniMenuRenderer;

    const var14 = var13.method_3696;

    const var15 = var13.method_1144;
    const method_7711 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
        var2.method_35(arg0, arg1, arg2, arg3, arg4, (arg4 & 255) === 255);
        const var1 = (arg5 & 255) === 255;
        var2.method_35(arg0 + 1, arg1 + 1, arg2 - 2, 16, arg5, var1);
        var2.method_1465(arg0 + 1, arg1 + 18, arg2 - 2, arg3 - 19, 1, arg5, var1);
    };

    const var17 = var13.method_3697;

    return var13;
};
