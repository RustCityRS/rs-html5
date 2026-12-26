import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { MiniMenuGroup } from './MiniMenuGroup';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';

// 855 obf: bootstrap.ea
export interface MiniMenuRenderer {
    // 855 obf: bootstrap.ea._yi
    method_1201: () => number;

    // 855 obf: bootstrap.ea._yk
    method_1202: (arg0: number) => void;

    // 855 obf: bootstrap.ea._yl
    method_1177: () => unknown;

    // 855 obf: bootstrap.ea._ym
    method_1203: () => number;

    // 855 obf: bootstrap.ea._yo
    method_1204: () => number;

    // 855 obf: bootstrap.ea._yr
    method_1205: (arg0: number) => void;

    // 855 obf: bootstrap.ea._yt
    method_1206: () => number;

    // 855 obf: bootstrap.ea._yu
    method_1207: (arg0: number) => void;

    // 855 obf: bootstrap.ea._yv
    method_1208: () => number;

    // 855 obf: bootstrap.ea._yx
    method_1209: (arg0: number) => void;

    // 855 obf: bootstrap.ea._za
    method_1210: () => number;

    // 855 obf: bootstrap.ea._zb
    method_1211: (arg0: number) => void;

    // 855 obf: bootstrap.ea._zf
    method_1212: () => number;

    // 855 obf: bootstrap.ea._zh
    method_1213: () => void;

    // 855 obf: bootstrap.ea._zk
    method_1200: () => {
        // 855 obf: bootstrap._yl
        method_1177: () => unknown;
    } | null;

    // 855 obf: bootstrap.ea._zm
    method_1214: (
        arg0: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: {
            // 855 obf: bootstrap._qma
            method_1135: () => boolean;

            // 855 obf: bootstrap._qmj
            method_1142: () => unknown[];

            // 855 obf: bootstrap._qmb
            method_1136: () => unknown;
        },
        arg7: number,
        arg8: number
    ) => undefined;

    // 855 obf: bootstrap.ea._zs
    method_1215: (arg0: string, arg1: number, arg2: number, arg3: { method_1177: () => unknown } | null, arg4: number) => void;

    // 855 obf: bootstrap.ea._zp
    method_1216: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_1135: () => boolean; method_1142: () => unknown[]; method_1136: () => boolean }[],
        arg5: number,
        arg6: unknown
    ) => undefined;

    // 855 obf: bootstrap.ea._zq
    method_1217: (
        arg0: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: number,
        arg6: { method_1174: () => unknown },
        arg7: number,
        arg8: number
    ) => void;
}

// 855 obf: bootstrap.ea.a
// 855 obf: bootstrap.ea
export const MiniMenuRenderer = (arg0?: {
    // 855 obf: bootstrap._bi
    field_129: {
        field_1107: {
            method_469: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_474: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => void;
            method_473: (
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
    // 855 obf: bootstrap._cmy
    field_1582: {
        method_1198: (arg0: {
            // 855 obf: bootstrap._qma
            method_1135: () => boolean;

            // 855 obf: bootstrap._qmj
            method_1142: () => unknown[];

            // 855 obf: bootstrap._qmb
            method_1136: () => unknown;
        }) => string;
        method_1199: (arg0: unknown) => {
            field_1323: { method_491: () => SpriteAtlasManager; method_204: () => unknown };
            field_138: { left: number; field_156: number };
            width: number;
            height: number;
        };
        field_1266: string;
    };
    // 855 obf: bootstrap._cku
    field_1601: { method_1200: (arg0: number) => unknown };
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('807 ');
    }

    const var1 = arg0;
    const var2 = var1.field_129.field_1107;
    const var3 = var1.field_1582;
    const var4 = 31;
    const var5 = 31;
    let var6 = -1;

    let var7: {
        // 855 obf: bootstrap._yl
        method_1177: () => unknown;
    } | null = null;

    let var8 = 0;

    let var9 = 3;

    let var10 = 13;

    let var11 = var4;

    let var12 = 22;

    const var13 = {
        // 855 obf: bootstrap.ea._yi
        method_1201(): number {
            return var6;
        },

        // 855 obf: bootstrap.ea._yk
        method_1202(arg0: number): void {
            var6 = arg0;
        },

        // 855 obf: bootstrap.ea._yl
        method_1177() {
            return var7!.method_1177();
        },

        // 855 obf: bootstrap.ea._ym
        method_1203(): number {
            return var8;
        },

        // 855 obf: bootstrap.ea._yo
        method_1204(): number {
            return var9;
        },

        // 855 obf: bootstrap.ea._yr
        method_1205(arg0: number): void {
            var9 = arg0;
        },

        // 855 obf: bootstrap.ea._yt
        method_1206(): number {
            return var10;
        },

        // 855 obf: bootstrap.ea._yu
        method_1207(arg0: number): void {
            var10 = arg0;
        },

        // 855 obf: bootstrap.ea._yv
        method_1208(): number {
            return var11;
        },

        // 855 obf: bootstrap.ea._yx
        method_1209(arg0: number): void {
            var11 = arg0;
        },

        // 855 obf: bootstrap.ea._za
        method_1210(): number {
            return var12;
        },

        // 855 obf: bootstrap.ea._zb
        method_1211(arg0: number): void {
            var12 = arg0;
        },

        // 855 obf: bootstrap.ea._zf
        method_1212(): number {
            return var4;
        },

        // 855 obf: bootstrap.ea._zh
        method_1213(): void {
            const var1 = var7!.method_1177();
            var8 = (var1 as { method_1178: () => number }).method_1178() + (var1 as { method_1184: () => number }).method_1184();
        },

        method_1200() {
            if (var7 === null) {
                if (var6 === -1) {
                    var6 = HardCodedSprites.field_1324.field_1327.field_330;
                    if (var6 === -1) {
                        return null;
                    }
                }
                var7 = var1.field_1601.method_1200(var6) as {
                    // 855 obf: bootstrap._yl
                    method_1177: () => unknown;
                } | null;
                if (var7 === null) {
                    return null;
                }
                var14();
            }
            return var7;
        },

        method_1214(arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6, arg7: number, arg8: number) {
            if (arg0.x > arg1 && arg0.x < arg1 + arg3 && arg0.y > arg5 - var9 && arg0.y < arg5 + var10 && arg6.method_1135()) {
                arg7 = arg8;
            }
            const var1 = arg6.method_1142();
            let var2_2 = var3.method_1198(arg6);
            var13.method_1215(var2_2, arg1 + 3, arg5, var7, arg7);
            if (var1 !== null) {
                var2_2 += ' ';
                for (let var3_2 = 0; var3_2 < var1.length; var3_2++) {
                    const var4 = var3.method_1199(var1[var3_2]);
                    if (var4 === null) {
                        continue;
                    }
                    const var5 = var4.field_1323.method_491() as {
                        // 855 obf: bootstrap._pxd
                        method_120: (arg0: unknown) => unknown;

                        // 855 obf: bootstrap._pwv
                        method_114: () => Texture2D;
                    };
                    const var6 = var5.method_120(var4.field_1323.method_204()) as {
                        // 855 obf: bootstrap._gih
                        field_144: unknown;
                        // 855 obf: bootstrap._gij
                        field_146: unknown;
                        // 855 obf: bootstrap._gil
                        field_145: unknown;
                        // 855 obf: bootstrap._gin
                        field_147: unknown;
                        // 855 obf: bootstrap._pxo
                        field_142: unknown;
                        // 855 obf: bootstrap._pxq
                        field_143: unknown;
                    };
                    var2.method_473(
                        arg1 +
                            5 +
                            (
                                FontRenderer.method_1190 as ((
                                    arg0: string,
                                    arg1: {
                                        method_1177: () => {
                                            method_1185: (arg0: unknown) => unknown;
                                            method_1186: (arg0: unknown, arg1: unknown) => unknown;
                                        };
                                    }
                                ) => number) &
                                    typeof FontRenderer.method_1190
                            )(
                                var2_2,
                                var7 as {
                                    method_1177: () => {
                                        method_1185: (arg0: unknown) => unknown;
                                        method_1186: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) +
                            var4.field_138.left,
                        arg5,
                        var4.width,
                        var4.height,
                        0xffffffff,
                        var6.field_144,
                        var6.field_146,
                        var6.field_145,
                        var6.field_147,
                        var5.method_114(),
                        false
                    );
                    arg1 +=
                        var4.field_138.left +
                        var4.width +
                        var4.field_138.field_156 +
                        3 +
                        (
                            FontRenderer.method_1190 as ((
                                arg0: string,
                                arg1: {
                                    method_1177: () => {
                                        method_1185: (arg0: unknown) => unknown;
                                        method_1186: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_1190
                        )(
                            ' ',
                            var7 as {
                                method_1177: () => {
                                    method_1185: (arg0: unknown) => unknown;
                                    method_1186: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        );
                }
            }
            if (arg6.method_1136()) {
                const var7_2 = HardCodedSprites.method_1125(
                    HardCodedSprites.field_1324.otherLevel as {
                        field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                        field_330: number;
                    }
                );
                if (var7_2 === null || var7_2.length === 0) {
                    return;
                }
                const var8: {
                    // 855 obf: bootstrap._pxd
                    method_120: (arg0: unknown) => unknown;

                    // 855 obf: bootstrap._pwv
                    method_114: () => Texture2D;
                } = (
                    var7_2[0].field_1323 as {
                        method_491: () => {
                            // 855 obf: bootstrap._pxd
                            method_120: (arg0: unknown) => unknown;

                            // 855 obf: bootstrap._pwv
                            method_114: () => Texture2D;
                        };
                    }
                ).method_491();
                const var9_2 = var8.method_120((var7_2[0].field_1323 as { method_204: () => unknown }).method_204()) as {
                    // 855 obf: bootstrap._gih
                    field_144: unknown;
                    // 855 obf: bootstrap._gij
                    field_146: unknown;
                    // 855 obf: bootstrap._gil
                    field_145: unknown;
                    // 855 obf: bootstrap._gin
                    field_147: unknown;
                    // 855 obf: bootstrap._pxo
                    field_142: unknown;
                    // 855 obf: bootstrap._pxq
                    field_143: unknown;
                };
                var2.method_473(
                    arg1 +
                        5 +
                        (
                            FontRenderer.method_1190 as ((
                                arg0: string,
                                arg1: {
                                    method_1177: () => {
                                        method_1185: (arg0: unknown) => unknown;
                                        method_1186: (arg0: unknown, arg1: unknown) => unknown;
                                    };
                                }
                            ) => number) &
                                typeof FontRenderer.method_1190
                        )(
                            var2_2,
                            var7 as {
                                method_1177: () => {
                                    method_1185: (arg0: unknown) => unknown;
                                    method_1186: (arg0: unknown, arg1: unknown) => unknown;
                                };
                            }
                        ),
                    arg5 - (var7!.method_1177() as { method_1178: () => number }).method_1178(),
                    var9_2.field_142,
                    var9_2.field_143,
                    0xffffffff,
                    var9_2.field_144,
                    var9_2.field_146,
                    var9_2.field_145,
                    var9_2.field_147,
                    var8.method_114(),
                    false
                );
            }
        },

        // 855 obf: bootstrap.ea._zp
        method_1216(
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: { method_1135: () => boolean; method_1142: () => unknown[]; method_1136: () => unknown }[],
            arg5: number,
            arg6: unknown
        ) {
            var15();
            if (var7 === null) {
                return;
            }
            const var1 = 0x5d5447ff;
            method_7639(arg0, arg1, arg2, arg3, var1, 255);
            (
                FontRenderer.method_1187 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof var7,
                    arg4: undefined,
                    arg5: number,
                    arg6: number
                ) => void) &
                    typeof FontRenderer.method_1187
            )(var3.field_1266, arg0 + 3, arg1 + 2, var7, undefined, TextAlignment.field_1318, var1);
            const var2 = Mouse.method_222();
            if (!arg6) {
                let var3_2 = arg1 + var13.method_1212() - (var7.method_1177() as { method_1178: () => number }).method_1178() + 2;
                for (let var4 = 0; var4 < arg5; var4++) {
                    var17(Mouse.method_222(), arg0, arg1, arg2, arg3, var3_2, arg4[var4], 0xffffffff, 0xffff00ff);
                    var3_2 += var13.method_1203();
                }
            }
        },

        // 855 obf: bootstrap.ea._zq
        method_1217(
            arg0: {
                // 855 obf: bootstrap.x
                x: number;
                // 855 obf: bootstrap.y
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
            const var1 = arg6.method_1174() + '<col=ffffff>  >';
            var13.method_1215(var1, arg1 + 3, arg5, var7, arg7);
        },

        // 855 obf: bootstrap.ea._zs
        method_1215(arg0: string, arg1: number, arg2: number, arg3: { method_1177: () => unknown } | null, arg4: number): void {
            (
                FontRenderer.method_1187 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_1177: () => { method_1178: () => unknown };
                        method_1179: () => unknown;
                        method_1180: (arg0: number) => unknown;
                        method_1181: (
                            arg0: number,
                            arg1: number
                        ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                        method_1182: (arg0: number) => { left: number; top: number };
                    },
                    arg4: undefined,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_1187
            )(
                arg0,
                arg1,
                arg2,
                arg3 as {
                    method_1177: () => { method_1178: () => unknown };
                    method_1179: () => unknown;
                    method_1180: (arg0: number) => unknown;
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                undefined,
                TextAlignment.field_1318,
                arg4,
                255
            );
        }
    } as MiniMenuRenderer;

    const var14 = var13.method_1213;

    const var15 = var13.method_1200;
    const method_7639 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void => {
        var2.method_469(arg0, arg1, arg2, arg3, arg4, (arg4 & 255) === 255);
        const var1 = (arg5 & 255) === 255;
        var2.method_469(arg0 + 1, arg1 + 1, arg2 - 2, 16, arg5, var1);
        var2.method_474(arg0 + 1, arg1 + 18, arg2 - 2, arg3 - 19, 1, arg5, var1);
    };

    const var17 = var13.method_1214;

    return var13;
};
