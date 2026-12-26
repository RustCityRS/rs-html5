import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { MiniMenuGroup } from './MiniMenuGroup';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';

// 789 obf: bootstrap.xq
export interface MiniMenuRenderer {
    // 789 obf: bootstrap.xq._xs
    method_2661: () => number;

    // 789 obf: bootstrap.xq._xu
    method_3562: (arg0: number) => void;

    // 789 obf: bootstrap.xq._xw
    method_813: () => unknown;

    // 789 obf: bootstrap.xq._yb
    method_3819: () => number;

    // 789 obf: bootstrap.xq._yd
    method_3820: () => number;

    // 789 obf: bootstrap.xq._yf
    method_3821: (arg0: number) => void;

    // 789 obf: bootstrap.xq._yg
    method_3822: () => number;

    // 789 obf: bootstrap.xq._yi
    method_3823: (arg0: number) => void;

    // 789 obf: bootstrap.xq._yk
    method_3824: () => number;

    // 789 obf: bootstrap.xq._ym
    method_3825: (arg0: number) => void;

    // 789 obf: bootstrap.xq._yo
    method_3826: () => number;

    // 789 obf: bootstrap.xq._yq
    method_3827: (arg0: number) => void;

    // 789 obf: bootstrap.xq._yt
    method_3828: () => number;

    // 789 obf: bootstrap.xq._yv
    method_3829: () => void;

    // 789 obf: bootstrap.xq._yw
    method_924: () => {
        // 789 obf: bootstrap._xw
        method_813: () => unknown;
    } | null;

    // 789 obf: bootstrap.xq._za
    method_3830: (
        arg0: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: {
            // 789 obf: bootstrap._puc
            method_3659: () => boolean;

            // 789 obf: bootstrap._pul
            method_3665: () => unknown[];

            // 789 obf: bootstrap._pue
            method_3660: () => unknown;
        },
        arg7: number,
        arg8: number
    ) => undefined;

    // 789 obf: bootstrap.xq._zf
    method_3831: (arg0: string, arg1: number, arg2: number, arg3: { method_813: () => unknown } | null, arg4: number) => void;

    // 789 obf: bootstrap.xq._zc
    method_3832: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_3659: () => boolean; method_3665: () => unknown[]; method_3660: () => boolean }[],
        arg5: number,
        arg6: unknown
    ) => undefined;

    // 789 obf: bootstrap.xq._ze
    method_3833: (
        arg0: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: number,
        arg6: { method_3577: () => unknown },
        arg7: number,
        arg8: number
    ) => void;
}

// 789 obf: bootstrap.xq.a
// 789 obf: bootstrap.xq
export const MiniMenuRenderer = (arg0?: {
    // 789 obf: bootstrap._bj
    field_259: {
        field_928: {
            method_1191: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_1195: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void;
            method_810: (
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
    // 789 obf: bootstrap._cmv
    field_3076: {
        method_3817: (arg0: {
            // 789 obf: bootstrap._puc
            method_3659: () => boolean;

            // 789 obf: bootstrap._pul
            method_3665: () => unknown[];

            // 789 obf: bootstrap._pue
            method_3660: () => unknown;
        }) => string;
        method_3818: (arg0: unknown) => {
            field_855: { method_824: () => SpriteAtlasManager; method_249: () => unknown };
            field_313: { left: number; field_308: number };
            width: number;
            height: number;
        };
        field_2893: string;
    };
    // 789 obf: bootstrap._ckp
    field_1964: { method_924: (arg0: number) => unknown };
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('464 ');
    }

    const var1 = arg0;
    const var2 = var1.field_259.field_928;
    const var3 = var1.field_3076;
    const var4 = 31;
    const var5 = 31;
    let var6 = -1;

    let var7: {
        // 789 obf: bootstrap._xw
        method_813: () => unknown;
    } | null = null;

    let var8 = 0;

    let var9 = 3;

    let var10 = 13;

    let var11 = var4;

    let var12 = 22;

    const var13 = {
        // 789 obf: bootstrap.xq._xs
        method_2661(): number {
            return var6;
        },

        // 789 obf: bootstrap.xq._xu
        method_3562(arg0: number): void {
            var6 = arg0;
        },

        // 789 obf: bootstrap.xq._xw
        method_813() {
            return var7!.method_813();
        },

        // 789 obf: bootstrap.xq._yb
        method_3819(): number {
            return var8;
        },

        // 789 obf: bootstrap.xq._yd
        method_3820(): number {
            return var9;
        },

        // 789 obf: bootstrap.xq._yf
        method_3821(arg0: number): void {
            var9 = arg0;
        },

        // 789 obf: bootstrap.xq._yg
        method_3822(): number {
            return var10;
        },

        // 789 obf: bootstrap.xq._yi
        method_3823(arg0: number): void {
            var10 = arg0;
        },

        // 789 obf: bootstrap.xq._yk
        method_3824(): number {
            return var11;
        },

        // 789 obf: bootstrap.xq._ym
        method_3825(arg0: number): void {
            var11 = arg0;
        },

        // 789 obf: bootstrap.xq._yo
        method_3826(): number {
            return var12;
        },

        // 789 obf: bootstrap.xq._yq
        method_3827(arg0: number): void {
            var12 = arg0;
        },

        // 789 obf: bootstrap.xq._yt
        method_3828(): number {
            return var4;
        },

        // 789 obf: bootstrap.xq._yv
        method_3829(): void {
            const var1 = var7!.method_813();
            var8 = (var1 as { method_814: () => number }).method_814() + (var1 as { method_820: () => number }).method_820();
        },

        method_924() {
            if (var7 === null) {
                if (var6 === -1) {
                    var6 = (HardCodedSprites.field_1498.field_1501 as { field_480: number }).field_480;
                    if (var6 === -1) {
                        return null;
                    }
                }
                var7 = var1.field_1964.method_924(var6) as {
                    // 789 obf: bootstrap._xw
                    method_813: () => unknown;
                } | null;
                if (var7 === null) {
                    return null;
                }
                var14();
            }
            return var7;
        },

        method_3830(arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6, arg7: number, arg8: number) {
            if (arg0.x > arg1 && arg0.x < arg1 + arg3 && arg0.y > arg5 - var9 && arg0.y < arg5 + var10 && arg6.method_3659()) {
                arg7 = arg8;
            }
            const var1 = arg6.method_3665();
            let var2_2 = var3.method_3817(arg6);
            var13.method_3831(var2_2, arg1 + 3, arg5, var7, arg7);
            if (var1 !== null) {
                var2_2 += ' ';
                for (let var3_2 = 0; var3_2 < var1.length; var3_2++) {
                    const var4 = var3.method_3818(var1[var3_2]);
                    if (var4 === null) {
                        continue;
                    }
                    const var5 = var4.field_855.method_824() as {
                        // 789 obf: bootstrap._pge
                        method_237: (arg0: unknown) => unknown;

                        // 789 obf: bootstrap._pfv
                        method_195: () => Texture2D;
                    };
                    const var6 = var5.method_237(var4.field_855.method_249()) as {
                        // 789 obf: bootstrap._gfr
                        field_319: unknown;
                        // 789 obf: bootstrap._gft
                        field_321: unknown;
                        // 789 obf: bootstrap._gfv
                        field_320: unknown;
                        // 789 obf: bootstrap._gfw
                        field_322: unknown;
                        // 789 obf: bootstrap._pgo
                        field_317: unknown;
                        // 789 obf: bootstrap._pgp
                        field_318: unknown;
                    };
                    var2.method_810(
                        arg1 +
                            5 +
                            (
                                FontRenderer.method_827 as ((
                                    arg0: string,
                                    arg1: {
                                        method_813: () => {
                                            method_821: (arg0: unknown) => unknown;
                                            method_822: (arg0: unknown, arg1: unknown) => unknown;
                                        };
                                    }
                                ) => number) &
                                    typeof FontRenderer.method_827
                            )(
                                var2_2,
                                var7 as {
                                    method_813: () => {
                                        method_821: (arg0: unknown) => unknown;
                                        method_822: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) +
                            var4.field_313.left,
                        arg5,
                        var4.width,
                        var4.height,
                        0xffffffff,
                        var6.field_319,
                        var6.field_321,
                        var6.field_320,
                        var6.field_322,
                        var5.method_195(),
                        false
                    );
                    arg1 +=
                        var4.field_313.left +
                        var4.width +
                        var4.field_313.field_308 +
                        3 +
                        (
                            FontRenderer.method_827 as ((
                                arg0: string,
                                arg1: {
                                    method_813: () => {
                                        method_821: (arg0: unknown) => unknown;
                                        method_822: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_827
                        )(
                            ' ',
                            var7 as {
                                method_813: () => {
                                    method_821: (arg0: unknown) => unknown;
                                    method_822: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        );
                }
            }
            if (arg6.method_3660()) {
                const var7_2 = HardCodedSprites.method_1481(
                    HardCodedSprites.field_1498.otherLevel as {
                        field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                        field_480: number;
                    }
                );
                if (var7_2 === null || var7_2.length === 0) {
                    return;
                }
                const var8: {
                    // 789 obf: bootstrap._pge
                    method_237: (arg0: unknown) => unknown;

                    // 789 obf: bootstrap._pfv
                    method_195: () => Texture2D;
                } = (
                    var7_2[0].field_855 as {
                        method_824: () => {
                            // 789 obf: bootstrap._pge
                            method_237: (arg0: unknown) => unknown;

                            // 789 obf: bootstrap._pfv
                            method_195: () => Texture2D;
                        };
                    }
                ).method_824();
                const var9_2 = var8.method_237((var7_2[0].field_855 as { method_249: () => unknown }).method_249()) as {
                    // 789 obf: bootstrap._gfr
                    field_319: unknown;
                    // 789 obf: bootstrap._gft
                    field_321: unknown;
                    // 789 obf: bootstrap._gfv
                    field_320: unknown;
                    // 789 obf: bootstrap._gfw
                    field_322: unknown;
                    // 789 obf: bootstrap._pgo
                    field_317: unknown;
                    // 789 obf: bootstrap._pgp
                    field_318: unknown;
                };
                var2.method_810(
                    arg1 +
                        5 +
                        (
                            FontRenderer.method_827 as ((
                                arg0: string,
                                arg1: {
                                    method_813: () => {
                                        method_821: (arg0: unknown) => unknown;
                                        method_822: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_827
                        )(
                            var2_2,
                            var7 as {
                                method_813: () => {
                                    method_821: (arg0: unknown) => unknown;
                                    method_822: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        ),
                    arg5 - (var7!.method_813() as { method_814: () => number }).method_814(),
                    var9_2.field_317,
                    var9_2.field_318,
                    0xffffffff,
                    var9_2.field_319,
                    var9_2.field_321,
                    var9_2.field_320,
                    var9_2.field_322,
                    var8.method_195(),
                    false
                );
            }
        },

        // 789 obf: bootstrap.xq._zc
        method_3832(
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: { method_3659: () => boolean; method_3665: () => unknown[]; method_3660: () => unknown }[],
            arg5: number,
            arg6: unknown
        ) {
            var15();
            if (var7 === null) {
                return;
            }
            const var1 = 0x5d5447ff;
            method_7868(arg0, arg1, arg2, arg3, var1, 255);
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
                var3.field_2893,
                arg0 + 3,
                arg1 + 2,
                var7 as {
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
                var1
            );
            const var2 = Mouse.method_720();
            if (!arg6) {
                let var3_2 = arg1 + var13.method_3828() - (var7.method_813() as { method_814: () => number }).method_814() + 2;
                for (let var4 = 0; var4 < arg5; var4++) {
                    var17(Mouse.method_720(), arg0, arg1, arg2, arg3, var3_2, arg4[var4], 0xffffffff, 0xffff00ff);
                    var3_2 += var13.method_3819();
                }
            }
        },

        // 789 obf: bootstrap.xq._ze
        method_3833(
            arg0: {
                // 789 obf: bootstrap.x
                x: number;
                // 789 obf: bootstrap.y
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
            const var1 = arg6.method_3577() + '<col=ffffff>  >';
            var13.method_3831(var1, arg1 + 3, arg5, var7, arg7);
        },

        // 789 obf: bootstrap.xq._zf
        method_3831(arg0: string, arg1: number, arg2: number, arg3: { method_813: () => unknown } | null, arg4: number): void {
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
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_823
            )(
                arg0,
                arg1,
                arg2,
                arg3 as {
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
                arg4,
                255
            );
        }
    } as MiniMenuRenderer;

    const var14 = var13.method_3829;

    const var15 = var13.method_924;
    const method_7868 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
        var2.method_1191(arg0, arg1, arg2, arg3, arg4, (arg4 & 255) === 255);
        const var1 = (arg5 & 255) === 255;
        var2.method_1191(arg0 + 1, arg1 + 1, arg2 - 2, 16, arg5, var1);
        var2.method_1195(arg0 + 1, arg1 + 18, arg2 - 2, arg3 - 19, 1, arg5, var1);
    };

    const var17 = var13.method_3830;

    return var13;
};
