import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { MiniMenuGroup } from './MiniMenuGroup';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';

// 831 obf: bootstrap.btx
export interface MiniMenuRenderer {
    // 831 obf: bootstrap.btx._zf
    method_2003: () => number;

    // 831 obf: bootstrap.btx._zh
    method_3313: (arg0: number) => void;

    // 831 obf: bootstrap.btx._zi
    method_1385: () => unknown;

    // 831 obf: bootstrap.btx._zk
    method_3314: () => number;

    // 831 obf: bootstrap.btx._zl
    method_3315: () => number;

    // 831 obf: bootstrap.btx._zm
    method_3316: (arg0: number) => void;

    // 831 obf: bootstrap.btx._zp
    method_3317: () => number;

    // 831 obf: bootstrap.btx._zq
    method_3318: (arg0: number) => void;

    // 831 obf: bootstrap.btx._zr
    method_3319: () => number;

    // 831 obf: bootstrap.btx._zs
    method_3320: (arg0: number) => void;

    // 831 obf: bootstrap.btx._zu
    method_3321: () => number;

    // 831 obf: bootstrap.btx._zv
    method_3322: (arg0: number) => void;

    // 831 obf: bootstrap.btx._zw
    method_3323: () => number;

    // 831 obf: bootstrap.btx._zx
    method_3324: () => void;

    // 831 obf: bootstrap.btx._baa
    method_1406: () => {
        // 831 obf: bootstrap._zi
        method_1385: () => unknown;
    } | null;

    // 831 obf: bootstrap.btx._bac
    method_3325: (
        arg0: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: {
            // 831 obf: bootstrap._qkf
            method_3310: () => boolean;

            // 831 obf: bootstrap._qks
            method_3311: () => unknown[];

            // 831 obf: bootstrap._qkh
            method_3312: () => unknown;
        },
        arg7: number,
        arg8: number
    ) => undefined;

    // 831 obf: bootstrap.btx._bai
    method_3326: (arg0: string, arg1: number, arg2: number, arg3: { method_1385: () => unknown } | null, arg4: number) => void;

    // 831 obf: bootstrap.btx._bae
    method_3327: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_3310: () => boolean; method_3311: () => unknown[]; method_3312: () => boolean }[],
        arg5: number,
        arg6: unknown
    ) => undefined;

    // 831 obf: bootstrap.btx._bag
    method_3328: (
        arg0: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: number,
        arg6: { method_3329: () => unknown },
        arg7: number,
        arg8: number
    ) => void;
}

// 831 obf: bootstrap.btx.a
// 831 obf: bootstrap.btx
export const MiniMenuRenderer = (arg0?: {
    // 831 obf: bootstrap._bh
    field_936: {
        field_1543: {
            method_1063: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_1068: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void;
            method_1067: (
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
    // 831 obf: bootstrap._cnx
    field_3685: {
        method_3308: (arg0: {
            // 831 obf: bootstrap._qkf
            method_3310: () => boolean;

            // 831 obf: bootstrap._qks
            method_3311: () => unknown[];

            // 831 obf: bootstrap._qkh
            method_3312: () => unknown;
        }) => string;
        method_3309: (arg0: unknown) => {
            field_1838: { method_814: () => SpriteAtlasManager; method_798: () => unknown };
            field_1256: { left: number; field_856: number };
            width: number;
            height: number;
        };
        field_2634: string;
    };
    // 831 obf: bootstrap._cls
    field_2884: { method_1406: (arg0: number) => unknown };
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('21 ');
    }

    const var1 = arg0;
    const var2 = var1.field_936.field_1543;
    const var3 = var1.field_3685;
    const var4 = 31;
    const var5 = 31;
    let var6 = -1;

    let var7: {
        // 831 obf: bootstrap._zi
        method_1385: () => unknown;
    } | null = null;

    let var8 = 0;

    let var9 = 3;

    let var10 = 13;

    let var11 = var4;

    let var12 = 22;

    const var13 = {
        // 831 obf: bootstrap.btx._zf
        method_2003(): number {
            return var6;
        },

        // 831 obf: bootstrap.btx._zh
        method_3313(arg0: number): void {
            var6 = arg0;
        },

        // 831 obf: bootstrap.btx._zi
        method_1385() {
            return var7!.method_1385();
        },

        // 831 obf: bootstrap.btx._zk
        method_3314(): number {
            return var8;
        },

        // 831 obf: bootstrap.btx._zl
        method_3315(): number {
            return var9;
        },

        // 831 obf: bootstrap.btx._zm
        method_3316(arg0: number): void {
            var9 = arg0;
        },

        // 831 obf: bootstrap.btx._zp
        method_3317(): number {
            return var10;
        },

        // 831 obf: bootstrap.btx._zq
        method_3318(arg0: number): void {
            var10 = arg0;
        },

        // 831 obf: bootstrap.btx._zr
        method_3319(): number {
            return var11;
        },

        // 831 obf: bootstrap.btx._zs
        method_3320(arg0: number): void {
            var11 = arg0;
        },

        // 831 obf: bootstrap.btx._zu
        method_3321(): number {
            return var12;
        },

        // 831 obf: bootstrap.btx._zv
        method_3322(arg0: number): void {
            var12 = arg0;
        },

        // 831 obf: bootstrap.btx._zw
        method_3323(): number {
            return var4;
        },

        // 831 obf: bootstrap.btx._zx
        method_3324(): void {
            const var1 = var7!.method_1385();
            var8 = (var1 as { method_1386: () => number }).method_1386() + (var1 as { method_1392: () => number }).method_1392();
        },

        method_1406() {
            if (var7 === null) {
                if (var6 === -1) {
                    var6 = (HardCodedSprites.field_2179.field_2182 as { field_1267: number }).field_1267;
                    if (var6 === -1) {
                        return null;
                    }
                }
                var7 = var1.field_2884.method_1406(var6) as {
                    // 831 obf: bootstrap._zi
                    method_1385: () => unknown;
                } | null;
                if (var7 === null) {
                    return null;
                }
                var14();
            }
            return var7;
        },

        method_3325(arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6, arg7: number, arg8: number) {
            if (arg0.x > arg1 && arg0.x < arg1 + arg3 && arg0.y > arg5 - var9 && arg0.y < arg5 + var10 && arg6.method_3310()) {
                arg7 = arg8;
            }
            const var1 = arg6.method_3311();
            let var2_2 = var3.method_3308(arg6);
            var13.method_3326(var2_2, arg1 + 3, arg5, var7, arg7);
            if (var1 !== null) {
                var2_2 += ' ';
                for (let var3_2 = 0; var3_2 < var1.length; var3_2++) {
                    const var4 = var3.method_3309(var1[var3_2]);
                    if (var4 === null) {
                        continue;
                    }
                    const var5 = var4.field_1838.method_814() as {
                        // 831 obf: bootstrap._pvh
                        method_791: (arg0: unknown) => unknown;

                        // 831 obf: bootstrap._pva
                        method_767: () => Texture2D;
                    };
                    const var6 = var5.method_791(var4.field_1838.method_798()) as {
                        // 831 obf: bootstrap._gko
                        field_1094: unknown;
                        // 831 obf: bootstrap._gkp
                        field_1095: unknown;
                        // 831 obf: bootstrap._gkq
                        field_1096: unknown;
                        // 831 obf: bootstrap._gkr
                        field_1097: unknown;
                        // 831 obf: bootstrap._pvq
                        field_1260: unknown;
                        // 831 obf: bootstrap._pvr
                        field_1261: unknown;
                    };
                    var2.method_1067(
                        arg1 +
                            5 +
                            (
                                FontRenderer.method_1398 as ((
                                    arg0: string,
                                    arg1: {
                                        method_1385: () => {
                                            method_1393: (arg0: unknown) => unknown;
                                            method_1394: (arg0: unknown, arg1: unknown) => unknown;
                                        };
                                    }
                                ) => number) &
                                    typeof FontRenderer.method_1398
                            )(
                                var2_2,
                                var7 as {
                                    method_1385: () => {
                                        method_1393: (arg0: unknown) => unknown;
                                        method_1394: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) +
                            var4.field_1256.left,
                        arg5,
                        var4.width,
                        var4.height,
                        0xffffffff,
                        var6.field_1094,
                        var6.field_1095,
                        var6.field_1096,
                        var6.field_1097,
                        var5.method_767(),
                        false
                    );
                    arg1 +=
                        var4.field_1256.left +
                        var4.width +
                        var4.field_1256.field_856 +
                        3 +
                        (
                            FontRenderer.method_1398 as ((
                                arg0: string,
                                arg1: {
                                    method_1385: () => {
                                        method_1393: (arg0: unknown) => unknown;
                                        method_1394: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_1398
                        )(
                            ' ',
                            var7 as {
                                method_1385: () => {
                                    method_1393: (arg0: unknown) => unknown;
                                    method_1394: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        );
                }
            }
            if (arg6.method_3312()) {
                const var7_2 = HardCodedSprites.method_1700(
                    HardCodedSprites.field_2179.otherLevel as {
                        field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                        field_1267: number;
                    }
                );
                if (var7_2 === null || var7_2.length === 0) {
                    return;
                }
                const var8: {
                    // 831 obf: bootstrap._pvh
                    method_791: (arg0: unknown) => unknown;

                    // 831 obf: bootstrap._pva
                    method_767: () => Texture2D;
                } = (
                    var7_2[0].field_1838 as {
                        method_814: () => {
                            // 831 obf: bootstrap._pvh
                            method_791: (arg0: unknown) => unknown;

                            // 831 obf: bootstrap._pva
                            method_767: () => Texture2D;
                        };
                    }
                ).method_814();
                const var9_2 = var8.method_791((var7_2[0].field_1838 as { method_798: () => unknown }).method_798()) as {
                    // 831 obf: bootstrap._gko
                    field_1094: unknown;
                    // 831 obf: bootstrap._gkp
                    field_1095: unknown;
                    // 831 obf: bootstrap._gkq
                    field_1096: unknown;
                    // 831 obf: bootstrap._gkr
                    field_1097: unknown;
                    // 831 obf: bootstrap._pvq
                    field_1260: unknown;
                    // 831 obf: bootstrap._pvr
                    field_1261: unknown;
                };
                var2.method_1067(
                    arg1 +
                        5 +
                        (
                            FontRenderer.method_1398 as ((
                                arg0: string,
                                arg1: {
                                    method_1385: () => {
                                        method_1393: (arg0: unknown) => unknown;
                                        method_1394: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_1398
                        )(
                            var2_2,
                            var7 as {
                                method_1385: () => {
                                    method_1393: (arg0: unknown) => unknown;
                                    method_1394: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        ),
                    arg5 - (var7!.method_1385() as { method_1386: () => number }).method_1386(),
                    var9_2.field_1260,
                    var9_2.field_1261,
                    0xffffffff,
                    var9_2.field_1094,
                    var9_2.field_1095,
                    var9_2.field_1096,
                    var9_2.field_1097,
                    var8.method_767(),
                    false
                );
            }
        },

        // 831 obf: bootstrap.btx._bae
        method_3327(
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: { method_3310: () => boolean; method_3311: () => unknown[]; method_3312: () => unknown }[],
            arg5: number,
            arg6: unknown
        ) {
            var15();
            if (var7 === null) {
                return;
            }
            const var1 = 0x5d5447ff;
            method_7922(arg0, arg1, arg2, arg3, var1, 255);
            (
                FontRenderer.method_1395 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof var7,
                    arg4: undefined,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof FontRenderer.method_1395
            )(var3.field_2634, arg0 + 3, arg1 + 2, var7, undefined, TextAlignment.field_872, var1);
            const var2 = Mouse.method_109();
            if (!arg6) {
                let var3_2 = arg1 + var13.method_3323() - (var7.method_1385() as { method_1386: () => number }).method_1386() + 2;
                for (let var4 = 0; var4 < arg5; var4++) {
                    var17(Mouse.method_109(), arg0, arg1, arg2, arg3, var3_2, arg4[var4], 0xffffffff, 0xffff00ff);
                    var3_2 += var13.method_3314();
                }
            }
        },

        // 831 obf: bootstrap.btx._bag
        method_3328(
            arg0: {
                // 831 obf: bootstrap.x
                x: number;
                // 831 obf: bootstrap.y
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
            const var1 = arg6.method_3329() + '<col=ffffff>  >';
            var13.method_3326(var1, arg1 + 3, arg5, var7, arg7);
        },

        // 831 obf: bootstrap.btx._bai
        method_3326(arg0: string, arg1: number, arg2: number, arg3: { method_1385: () => unknown } | null, arg4: number): void {
            (
                FontRenderer.method_1395 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_1385: () => { method_1386: () => unknown };
                        method_1387: () => unknown;
                        method_1388: (arg0: number) => unknown;
                        method_1389: (
                            arg0: number,
                            arg1: number
                        ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                        method_1390: (arg0: number) => { left: number; top: number };
                    },
                    arg4: undefined,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_1395
            )(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    method_1385: () => { method_1386: () => unknown };
                    method_1387: () => unknown;
                    method_1388: (arg0: number) => unknown;
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                undefined,
                TextAlignment.field_872,
                arg4,
                255
            );
        }
    } as MiniMenuRenderer;

    const var14 = var13.method_3324;

    const var15 = var13.method_1406;
    const method_7922 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
        var2.method_1063(arg0, arg1, arg2, arg3, arg4, (arg4 & 255) === 255);
        const var1 = (arg5 & 255) === 255;
        var2.method_1063(arg0 + 1, arg1 + 1, arg2 - 2, 16, arg5, var1);
        var2.method_1068(arg0 + 1, arg1 + 18, arg2 - 2, arg3 - 19, 1, arg5, var1);
    };

    const var17 = var13.method_3325;

    return var13;
};
