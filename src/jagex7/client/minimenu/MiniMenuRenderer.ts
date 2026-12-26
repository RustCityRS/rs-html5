import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { MiniMenuGroup } from './MiniMenuGroup';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';

// 822 obf: bootstrap.dw
export interface MiniMenuRenderer {
    // 822 obf: bootstrap.dw._yk
    method_3534: () => number;

    // 822 obf: bootstrap.dw._yl
    method_3535: (arg0: number) => void;

    // 822 obf: bootstrap.dw._yn
    method_763: () => unknown;

    // 822 obf: bootstrap.dw._yr
    method_3536: () => number;

    // 822 obf: bootstrap.dw._yt
    method_3537: () => number;

    // 822 obf: bootstrap.dw._yv
    method_3538: (arg0: number) => void;

    // 822 obf: bootstrap.dw._yw
    method_3539: () => number;

    // 822 obf: bootstrap.dw._yx
    method_3540: (arg0: number) => void;

    // 822 obf: bootstrap.dw._za
    method_3541: () => number;

    // 822 obf: bootstrap.dw._zb
    method_3542: (arg0: number) => void;

    // 822 obf: bootstrap.dw._zc
    method_3543: () => number;

    // 822 obf: bootstrap.dw._ze
    method_3544: (arg0: number) => void;

    // 822 obf: bootstrap.dw._zf
    method_3545: () => number;

    // 822 obf: bootstrap.dw._zg
    method_3546: () => void;

    // 822 obf: bootstrap.dw._zi
    method_783: () => {
        // 822 obf: bootstrap._yn
        method_763: () => unknown;
    } | null;

    // 822 obf: bootstrap.dw._zl
    method_3547: (
        arg0: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: {
            // 822 obf: bootstrap._qcx
            method_3531: () => boolean;

            // 822 obf: bootstrap._qdj
            method_3532: () => unknown[];

            // 822 obf: bootstrap._qcy
            method_3533: () => unknown;
        },
        arg7: number,
        arg8: number
    ) => undefined;

    // 822 obf: bootstrap.dw._zs
    method_3548: (arg0: string, arg1: number, arg2: number, arg3: { method_763: () => unknown } | null, arg4: number) => void;

    // 822 obf: bootstrap.dw._zm
    method_3549: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_3531: () => boolean; method_3532: () => unknown[]; method_3533: () => boolean }[],
        arg5: number,
        arg6: unknown
    ) => undefined;

    // 822 obf: bootstrap.dw._zq
    method_3550: (
        arg0: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: number,
        arg6: { method_3551: () => unknown },
        arg7: number,
        arg8: number
    ) => void;
}

// 822 obf: bootstrap.dw.a
// 822 obf: bootstrap.dw
export const MiniMenuRenderer = (arg0?: {
    // 822 obf: bootstrap._bi
    field_236: {
        field_844: {
            method_1206: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_1210: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void;
            method_760: (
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
    // 822 obf: bootstrap._cng
    field_3362: {
        method_3529: (arg0: {
            // 822 obf: bootstrap._qcx
            method_3531: () => boolean;

            // 822 obf: bootstrap._qdj
            method_3532: () => unknown[];

            // 822 obf: bootstrap._qcy
            method_3533: () => unknown;
        }) => string;
        method_3530: (arg0: unknown) => {
            field_837: { method_569: () => SpriteAtlasManager; method_554: () => unknown };
            field_541: { left: number; field_609: number };
            width: number;
            height: number;
        };
        field_2491: string;
    };
    // 822 obf: bootstrap._ckz
    field_2579: { method_783: (arg0: number) => unknown };
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('759 ');
    }

    const var1 = arg0;
    const var2 = var1.field_236.field_844;
    const var3 = var1.field_3362;
    const var4 = 31;
    const var5 = 31;
    let var6 = -1;

    let var7: {
        // 822 obf: bootstrap._yn
        method_763: () => unknown;
    } | null = null;

    let var8 = 0;

    let var9 = 3;

    let var10 = 13;

    let var11 = var4;

    let var12 = 22;

    const var13 = {
        // 822 obf: bootstrap.dw._yk
        method_3534(): number {
            return var6;
        },

        // 822 obf: bootstrap.dw._yl
        method_3535(arg0: number): void {
            var6 = arg0;
        },

        // 822 obf: bootstrap.dw._yn
        method_763() {
            return var7!.method_763();
        },

        // 822 obf: bootstrap.dw._yr
        method_3536(): number {
            return var8;
        },

        // 822 obf: bootstrap.dw._yt
        method_3537(): number {
            return var9;
        },

        // 822 obf: bootstrap.dw._yv
        method_3538(arg0: number): void {
            var9 = arg0;
        },

        // 822 obf: bootstrap.dw._yw
        method_3539(): number {
            return var10;
        },

        // 822 obf: bootstrap.dw._yx
        method_3540(arg0: number): void {
            var10 = arg0;
        },

        // 822 obf: bootstrap.dw._za
        method_3541(): number {
            return var11;
        },

        // 822 obf: bootstrap.dw._zb
        method_3542(arg0: number): void {
            var11 = arg0;
        },

        // 822 obf: bootstrap.dw._zc
        method_3543(): number {
            return var12;
        },

        // 822 obf: bootstrap.dw._ze
        method_3544(arg0: number): void {
            var12 = arg0;
        },

        // 822 obf: bootstrap.dw._zf
        method_3545(): number {
            return var4;
        },

        // 822 obf: bootstrap.dw._zg
        method_3546(): void {
            const var1 = var7!.method_763();
            var8 = (var1 as { method_764: () => number }).method_764() + (var1 as { method_770: () => number }).method_770();
        },

        method_783() {
            if (var7 === null) {
                if (var6 === -1) {
                    var6 = (HardCodedSprites.field_1746.field_1749 as { field_614: number }).field_614;
                    if (var6 === -1) {
                        return null;
                    }
                }
                var7 = var1.field_2579.method_783(var6) as {
                    // 822 obf: bootstrap._yn
                    method_763: () => unknown;
                } | null;
                if (var7 === null) {
                    return null;
                }
                var14();
            }
            return var7;
        },

        method_3547(arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6, arg7: number, arg8: number) {
            if (arg0.x > arg1 && arg0.x < arg1 + arg3 && arg0.y > arg5 - var9 && arg0.y < arg5 + var10 && arg6.method_3531()) {
                arg7 = arg8;
            }
            const var1 = arg6.method_3532();
            let var2_2 = var3.method_3529(arg6);
            var13.method_3548(var2_2, arg1 + 3, arg5, var7, arg7);
            if (var1 !== null) {
                var2_2 += ' ';
                for (let var3_2 = 0; var3_2 < var1.length; var3_2++) {
                    const var4 = var3.method_3530(var1[var3_2]);
                    if (var4 === null) {
                        continue;
                    }
                    const var5 = var4.field_837.method_569() as {
                        // 822 obf: bootstrap._pob
                        method_403: (arg0: unknown) => unknown;

                        // 822 obf: bootstrap._pnt
                        method_180: () => Texture2D;
                    };
                    const var6 = var5.method_403(var4.field_837.method_554()) as {
                        // 822 obf: bootstrap._gjn
                        field_534: unknown;
                        // 822 obf: bootstrap._gjp
                        field_535: unknown;
                        // 822 obf: bootstrap._gjr
                        field_536: unknown;
                        // 822 obf: bootstrap._gjt
                        field_537: unknown;
                        // 822 obf: bootstrap._pom
                        field_545: unknown;
                        // 822 obf: bootstrap._pon
                        field_546: unknown;
                    };
                    var2.method_760(
                        arg1 +
                            5 +
                            (
                                FontRenderer.method_776 as ((
                                    arg0: string,
                                    arg1: {
                                        method_763: () => {
                                            method_771: (arg0: unknown) => unknown;
                                            method_772: (arg0: unknown, arg1: unknown) => unknown;
                                        };
                                    }
                                ) => number) &
                                    typeof FontRenderer.method_776
                            )(
                                var2_2,
                                var7 as {
                                    method_763: () => {
                                        method_771: (arg0: unknown) => unknown;
                                        method_772: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) +
                            var4.field_541.left,
                        arg5,
                        var4.width,
                        var4.height,
                        0xffffffff,
                        var6.field_534,
                        var6.field_535,
                        var6.field_536,
                        var6.field_537,
                        var5.method_180(),
                        false
                    );
                    arg1 +=
                        var4.field_541.left +
                        var4.width +
                        var4.field_541.field_609 +
                        3 +
                        (
                            FontRenderer.method_776 as ((
                                arg0: string,
                                arg1: {
                                    method_763: () => {
                                        method_771: (arg0: unknown) => unknown;
                                        method_772: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_776
                        )(
                            ' ',
                            var7 as {
                                method_763: () => {
                                    method_771: (arg0: unknown) => unknown;
                                    method_772: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        );
                }
            }
            if (arg6.method_3533()) {
                const var7_2 = HardCodedSprites.method_1834(
                    HardCodedSprites.field_1746.otherLevel as {
                        field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                        field_614: number;
                    }
                );
                if (var7_2 === null || var7_2.length === 0) {
                    return;
                }
                const var8: {
                    // 822 obf: bootstrap._pob
                    method_403: (arg0: unknown) => unknown;

                    // 822 obf: bootstrap._pnt
                    method_180: () => Texture2D;
                } = (
                    var7_2[0].field_837 as {
                        method_569: () => {
                            // 822 obf: bootstrap._pob
                            method_403: (arg0: unknown) => unknown;

                            // 822 obf: bootstrap._pnt
                            method_180: () => Texture2D;
                        };
                    }
                ).method_569();
                const var9_2 = var8.method_403((var7_2[0].field_837 as { method_554: () => unknown }).method_554()) as {
                    // 822 obf: bootstrap._gjn
                    field_534: unknown;
                    // 822 obf: bootstrap._gjp
                    field_535: unknown;
                    // 822 obf: bootstrap._gjr
                    field_536: unknown;
                    // 822 obf: bootstrap._gjt
                    field_537: unknown;
                    // 822 obf: bootstrap._pom
                    field_545: unknown;
                    // 822 obf: bootstrap._pon
                    field_546: unknown;
                };
                var2.method_760(
                    arg1 +
                        5 +
                        (
                            FontRenderer.method_776 as ((
                                arg0: string,
                                arg1: {
                                    method_763: () => {
                                        method_771: (arg0: unknown) => unknown;
                                        method_772: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_776
                        )(
                            var2_2,
                            var7 as {
                                method_763: () => {
                                    method_771: (arg0: unknown) => unknown;
                                    method_772: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        ),
                    arg5 - (var7!.method_763() as { method_764: () => number }).method_764(),
                    var9_2.field_545,
                    var9_2.field_546,
                    0xffffffff,
                    var9_2.field_534,
                    var9_2.field_535,
                    var9_2.field_536,
                    var9_2.field_537,
                    var8.method_180(),
                    false
                );
            }
        },

        // 822 obf: bootstrap.dw._zm
        method_3549(
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: { method_3531: () => boolean; method_3532: () => unknown[]; method_3533: () => unknown }[],
            arg5: number,
            arg6: unknown
        ) {
            var15();
            if (var7 === null) {
                return;
            }
            const var1 = 0x5d5447ff;
            method_7917(arg0, arg1, arg2, arg3, var1, 255);
            (
                FontRenderer.method_773 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof var7,
                    arg4: undefined,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof FontRenderer.method_773
            )(var3.field_2491, arg0 + 3, arg1 + 2, var7, undefined, TextAlignment.field_528, var1);
            const var2 = Mouse.method_989();
            if (!arg6) {
                let var3_2 = arg1 + var13.method_3545() - (var7.method_763() as { method_764: () => number }).method_764() + 2;
                for (let var4 = 0; var4 < arg5; var4++) {
                    var17(Mouse.method_989(), arg0, arg1, arg2, arg3, var3_2, arg4[var4], 0xffffffff, 0xffff00ff);
                    var3_2 += var13.method_3536();
                }
            }
        },

        // 822 obf: bootstrap.dw._zq
        method_3550(
            arg0: {
                // 822 obf: bootstrap.x
                x: number;
                // 822 obf: bootstrap.y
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
            const var1 = arg6.method_3551() + '<col=ffffff>  >';
            var13.method_3548(var1, arg1 + 3, arg5, var7, arg7);
        },

        // 822 obf: bootstrap.dw._zs
        method_3548(arg0: string, arg1: number, arg2: number, arg3: { method_763: () => unknown } | null, arg4: number): void {
            (
                FontRenderer.method_773 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_763: () => { method_764: () => unknown };
                        method_765: () => unknown;
                        method_766: (arg0: number) => unknown;
                        method_767: (
                            arg0: number,
                            arg1: number
                        ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                        method_768: (arg0: number) => { left: number; top: number };
                    },
                    arg4: undefined,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_773
            )(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    method_763: () => { method_764: () => unknown };
                    method_765: () => unknown;
                    method_766: (arg0: number) => unknown;
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                    method_768: (arg0: number) => { left: number; top: number };
                },
                undefined,
                TextAlignment.field_528,
                arg4,
                255
            );
        }
    } as MiniMenuRenderer;

    const var14 = var13.method_3546;

    const var15 = var13.method_783;
    const method_7917 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
        var2.method_1206(arg0, arg1, arg2, arg3, arg4, (arg4 & 255) === 255);
        const var1 = (arg5 & 255) === 255;
        var2.method_1206(arg0 + 1, arg1 + 1, arg2 - 2, 16, arg5, var1);
        var2.method_1210(arg0 + 1, arg1 + 18, arg2 - 2, arg3 - 19, 1, arg5, var1);
    };

    const var17 = var13.method_3547;

    return var13;
};
