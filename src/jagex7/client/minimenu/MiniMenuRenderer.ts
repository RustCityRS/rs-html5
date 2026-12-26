import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { MiniMenuGroup } from './MiniMenuGroup';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';

// 780 obf: bootstrap.re
export interface MiniMenuRenderer {
    // 780 obf: bootstrap.re._yi
    method_2137: () => number;

    // 780 obf: bootstrap.re._yk
    method_3768: (arg0: number) => void;

    // 780 obf: bootstrap.re._yl
    method_229: () => unknown;

    // 780 obf: bootstrap.re._ym
    method_3831: () => number;

    // 780 obf: bootstrap.re._yn
    method_3832: () => number;

    // 780 obf: bootstrap.re._yr
    method_3833: (arg0: number) => void;

    // 780 obf: bootstrap.re._yt
    method_3834: () => number;

    // 780 obf: bootstrap.re._yu
    method_3835: (arg0: number) => void;

    // 780 obf: bootstrap.re._yw
    method_3836: () => number;

    // 780 obf: bootstrap.re._za
    method_3837: (arg0: number) => void;

    // 780 obf: bootstrap.re._zb
    method_3838: () => number;

    // 780 obf: bootstrap.re._zf
    method_3839: (arg0: number) => void;

    // 780 obf: bootstrap.re._zg
    method_3840: () => number;

    // 780 obf: bootstrap.re._zh
    method_3841: () => void;

    // 780 obf: bootstrap.re._zi
    method_765: () => {
        // 780 obf: bootstrap._yl
        method_229: () => unknown;
    } | null;

    // 780 obf: bootstrap.re._zl
    method_3842: (
        arg0: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: {
            // 780 obf: bootstrap._plz
            method_3593: () => boolean;

            // 780 obf: bootstrap._pmi
            method_3600: () => unknown[];

            // 780 obf: bootstrap._pma
            method_3594: () => unknown;
        },
        arg7: number,
        arg8: number
    ) => undefined;

    // 780 obf: bootstrap.re._zr
    method_3843: (arg0: string, arg1: number, arg2: number, arg3: { method_229: () => unknown } | null, arg4: number) => void;

    // 780 obf: bootstrap.re._zm
    method_3844: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_3593: () => boolean; method_3600: () => unknown[]; method_3594: () => boolean }[],
        arg5: number,
        arg6: unknown
    ) => undefined;

    // 780 obf: bootstrap.re._zp
    method_3845: (
        arg0: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: number,
        arg6: { method_3824: () => unknown },
        arg7: number,
        arg8: number
    ) => void;
}

// 780 obf: bootstrap.re.a
// 780 obf: bootstrap.re
export const MiniMenuRenderer = (arg0?: {
    // 780 obf: bootstrap._bk
    field_266: {
        field_927: {
            method_1217: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_1221: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void;
            method_226: (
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
    // 780 obf: bootstrap._ckq
    field_3047: {
        method_3829: (arg0: {
            // 780 obf: bootstrap._plz
            method_3593: () => boolean;

            // 780 obf: bootstrap._pmi
            method_3600: () => unknown[];

            // 780 obf: bootstrap._pma
            method_3594: () => unknown;
        }) => string;
        method_3830: (arg0: unknown) => {
            field_465: { method_240: () => SpriteAtlasManager; method_243: () => unknown };
            field_1053: { left: number; field_830: number };
            width: number;
            height: number;
        };
        field_2487: string;
    };
    // 780 obf: bootstrap._cki
    field_3046: { method_765: (arg0: number) => unknown };
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('650 ');
    }

    const var1 = arg0;
    const var2 = var1.field_266.field_927;
    const var3 = var1.field_3047;
    const var4 = 31;
    const var5 = 31;
    let var6 = -1;

    let var7: {
        // 780 obf: bootstrap._yl
        method_229: () => unknown;
    } | null = null;

    let var8 = 0;

    let var9 = 3;

    let var10 = 13;

    let var11 = var4;

    let var12 = 22;

    const var13 = {
        // 780 obf: bootstrap.re._yi
        method_2137(): number {
            return var6;
        },

        // 780 obf: bootstrap.re._yk
        method_3768(arg0: number): void {
            var6 = arg0;
        },

        // 780 obf: bootstrap.re._yl
        method_229() {
            return var7!.method_229();
        },

        // 780 obf: bootstrap.re._ym
        method_3831(): number {
            return var8;
        },

        // 780 obf: bootstrap.re._yn
        method_3832(): number {
            return var9;
        },

        // 780 obf: bootstrap.re._yr
        method_3833(arg0: number): void {
            var9 = arg0;
        },

        // 780 obf: bootstrap.re._yt
        method_3834(): number {
            return var10;
        },

        // 780 obf: bootstrap.re._yu
        method_3835(arg0: number): void {
            var10 = arg0;
        },

        // 780 obf: bootstrap.re._yw
        method_3836(): number {
            return var11;
        },

        // 780 obf: bootstrap.re._za
        method_3837(arg0: number): void {
            var11 = arg0;
        },

        // 780 obf: bootstrap.re._zb
        method_3838(): number {
            return var12;
        },

        // 780 obf: bootstrap.re._zf
        method_3839(arg0: number): void {
            var12 = arg0;
        },

        // 780 obf: bootstrap.re._zg
        method_3840(): number {
            return var4;
        },

        // 780 obf: bootstrap.re._zh
        method_3841(): void {
            const var1 = var7!.method_229();
            var8 = (var1 as { method_230: () => number }).method_230() + (var1 as { method_236: () => number }).method_236();
        },

        method_765() {
            if (var7 === null) {
                if (var6 === -1) {
                    var6 = (HardCodedSprites.field_3032.field_3035 as { field_327: number }).field_327;
                    if (var6 === -1) {
                        return null;
                    }
                }
                var7 = var1.field_3046.method_765(var6) as {
                    // 780 obf: bootstrap._yl
                    method_229: () => unknown;
                } | null;
                if (var7 === null) {
                    return null;
                }
                var14();
            }
            return var7;
        },

        method_3842(arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6, arg7: number, arg8: number) {
            if (arg0.x > arg1 && arg0.x < arg1 + arg3 && arg0.y > arg5 - var9 && arg0.y < arg5 + var10 && arg6.method_3593()) {
                arg7 = arg8;
            }
            const var1 = arg6.method_3600();
            let var2_2 = var3.method_3829(arg6);
            var13.method_3843(var2_2, arg1 + 3, arg5, var7, arg7);
            if (var1 !== null) {
                var2_2 += ' ';
                for (let var3_2 = 0; var3_2 < var1.length; var3_2++) {
                    const var4 = var3.method_3830(var1[var3_2]);
                    if (var4 === null) {
                        continue;
                    }
                    const var5 = var4.field_465.method_240() as {
                        // 780 obf: bootstrap._ozf
                        method_241: (arg0: unknown) => unknown;

                        // 780 obf: bootstrap._oyw
                        method_242: () => Texture2D;
                    };
                    const var6 = var5.method_241(var4.field_465.method_243()) as {
                        // 780 obf: bootstrap._gco
                        field_461: unknown;
                        // 780 obf: bootstrap._gcp
                        field_462: unknown;
                        // 780 obf: bootstrap._gcq
                        field_463: unknown;
                        // 780 obf: bootstrap._gcr
                        field_464: unknown;
                        // 780 obf: bootstrap._ozn
                        field_1057: unknown;
                        // 780 obf: bootstrap._ozp
                        field_1058: unknown;
                    };
                    var2.method_226(
                        arg1 +
                            5 +
                            (
                                FontRenderer.method_246 as ((
                                    arg0: string,
                                    arg1: {
                                        method_229: () => {
                                            method_237: (arg0: unknown) => unknown;
                                            method_238: (arg0: unknown, arg1: unknown) => unknown;
                                        };
                                    }
                                ) => number) &
                                    typeof FontRenderer.method_246
                            )(
                                var2_2,
                                var7 as {
                                    method_229: () => {
                                        method_237: (arg0: unknown) => unknown;
                                        method_238: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) +
                            var4.field_1053.left,
                        arg5,
                        var4.width,
                        var4.height,
                        0xffffffff,
                        var6.field_461,
                        var6.field_462,
                        var6.field_463,
                        var6.field_464,
                        var5.method_242(),
                        false
                    );
                    arg1 +=
                        var4.field_1053.left +
                        var4.width +
                        var4.field_1053.field_830 +
                        3 +
                        (
                            FontRenderer.method_246 as ((
                                arg0: string,
                                arg1: {
                                    method_229: () => {
                                        method_237: (arg0: unknown) => unknown;
                                        method_238: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_246
                        )(
                            ' ',
                            var7 as {
                                method_229: () => {
                                    method_237: (arg0: unknown) => unknown;
                                    method_238: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        );
                }
            }
            if (arg6.method_3594()) {
                const var7_2 = HardCodedSprites.method_2586(
                    HardCodedSprites.field_3032.otherLevel as {
                        field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                        field_327: unknown;
                    }
                );
                if (var7_2 === null || var7_2.length === 0) {
                    return;
                }
                const var8: {
                    // 780 obf: bootstrap._ozf
                    method_241: (arg0: unknown) => unknown;

                    // 780 obf: bootstrap._oyw
                    method_242: () => Texture2D;
                } = (
                    var7_2[0].field_465 as {
                        method_240: () => {
                            // 780 obf: bootstrap._ozf
                            method_241: (arg0: unknown) => unknown;

                            // 780 obf: bootstrap._oyw
                            method_242: () => Texture2D;
                        };
                    }
                ).method_240();
                const var9_2 = var8.method_241((var7_2[0].field_465 as { method_243: () => unknown }).method_243()) as {
                    // 780 obf: bootstrap._gco
                    field_461: unknown;
                    // 780 obf: bootstrap._gcp
                    field_462: unknown;
                    // 780 obf: bootstrap._gcq
                    field_463: unknown;
                    // 780 obf: bootstrap._gcr
                    field_464: unknown;
                    // 780 obf: bootstrap._ozn
                    field_1057: unknown;
                    // 780 obf: bootstrap._ozp
                    field_1058: unknown;
                };
                var2.method_226(
                    arg1 +
                        5 +
                        (
                            FontRenderer.method_246 as ((
                                arg0: string,
                                arg1: {
                                    method_229: () => {
                                        method_237: (arg0: unknown) => unknown;
                                        method_238: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_246
                        )(
                            var2_2,
                            var7 as {
                                method_229: () => {
                                    method_237: (arg0: unknown) => unknown;
                                    method_238: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        ),
                    arg5 - (var7!.method_229() as { method_230: () => number }).method_230(),
                    var9_2.field_1057,
                    var9_2.field_1058,
                    0xffffffff,
                    var9_2.field_461,
                    var9_2.field_462,
                    var9_2.field_463,
                    var9_2.field_464,
                    var8.method_242(),
                    false
                );
            }
        },

        // 780 obf: bootstrap.re._zm
        method_3844(
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: { method_3593: () => boolean; method_3600: () => unknown[]; method_3594: () => unknown }[],
            arg5: number,
            arg6: unknown
        ) {
            var15();
            if (var7 === null) {
                return;
            }
            const var1 = 0x5d5447ff;
            method_7734(arg0, arg1, arg2, arg3, var1, 255);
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
                var3.field_2487,
                arg0 + 3,
                arg1 + 2,
                var7 as {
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
                var1
            );
            const var2 = Mouse.method_399();
            if (!arg6) {
                let var3_2 = arg1 + var13.method_3840() - (var7.method_229() as { method_230: () => number }).method_230() + 2;
                for (let var4 = 0; var4 < arg5; var4++) {
                    var17(Mouse.method_399(), arg0, arg1, arg2, arg3, var3_2, arg4[var4], 0xffffffff, 0xffff00ff);
                    var3_2 += var13.method_3831();
                }
            }
        },

        // 780 obf: bootstrap.re._zp
        method_3845(
            arg0: {
                // 780 obf: bootstrap.x
                x: number;
                // 780 obf: bootstrap.y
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
            const var1 = arg6.method_3824() + '<col=ffffff>  >';
            var13.method_3843(var1, arg1 + 3, arg5, var7, arg7);
        },

        // 780 obf: bootstrap.re._zr
        method_3843(arg0: string, arg1: number, arg2: number, arg3: { method_229: () => unknown } | null, arg4: number): void {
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
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_239
            )(
                arg0,
                arg1,
                arg2,
                arg3 as {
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
                arg4,
                255
            );
        }
    } as MiniMenuRenderer;

    const var14 = var13.method_3841;

    const var15 = var13.method_765;
    const method_7734 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
        var2.method_1217(arg0, arg1, arg2, arg3, arg4, (arg4 & 255) === 255);
        const var1 = (arg5 & 255) === 255;
        var2.method_1217(arg0 + 1, arg1 + 1, arg2 - 2, 16, arg5, var1);
        var2.method_1221(arg0 + 1, arg1 + 18, arg2 - 2, arg3 - 19, 1, arg5, var1);
    };

    const var17 = var13.method_3842;

    return var13;
};
