import type { ClientDraw2D } from '../draw/ClientDraw2D';
import type { LinkedList } from '../../datastructure/LinkedList';
import type { MiniMenu } from './MiniMenu';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { MiniMenuRenderer } from './MiniMenuRenderer';

// 855 obf: bootstrap.bei.a
// 855 obf: bootstrap.bei
export const MiniMenuGroupRenderer = (arg0?: {
    // 855 obf: bootstrap._bi
    field_129: {
        field_1107: typeof ClientDraw2D;
    };
    // 855 obf: bootstrap._cmy
    field_1582: typeof MiniMenu;
}) => {
    if (arg0 === undefined || arg0 === null) {
        throw new Error('1069 ');
    }
    const var1 = arg0;
    const var2 = var1.field_129.field_1107;
    const var3 = var1.field_1582;
    const var4 = (MiniMenuRenderer as ((arg0: typeof var1) => MiniMenuRenderer) & typeof MiniMenuRenderer)(var1) as MiniMenuRenderer & {
        method_1220: (arg0: number) => void;
        method_1221: (arg0: number) => void;
        method_1222: (arg0: number) => void;
        method_1223: (arg0: number) => void;
        method_1224: (arg0: number) => void;
        method_1225: (arg0: number) => void;
        method_1226: (arg0: number) => void;
        method_1227: (arg0: number) => void;
        method_1228: (arg0: number) => void;
        method_1229: (arg0: number) => void;
        method_1230: (arg0: number) => void;
    };
    const var5 = 20;
    let var6 = 0;
    var4.method_1220 = (arg0: number): void => {
        var6 = arg0;
    };
    let var7 = 0;
    var4.method_1221 = (arg0: number): void => {
        var7 = arg0;
    };
    let var8 = 0;
    var4.method_1222 = (arg0: number): void => {
        var8 = arg0;
    };
    let var9 = 0;
    var4.method_1223 = (arg0: number): void => {
        var9 = arg0;
    };
    let var10 = -1;
    var4.method_1224 = (arg0: number): void => {
        var10 = arg0;
    };
    let var11: {
        // 855 obf: bootstrap.width
        width: number;
        // 855 obf: bootstrap._cey
        field_1323: { method_491: () => unknown; method_204: () => unknown };
        // 855 obf: bootstrap.height
        height: number;
    } | null = null;
    let var12 = -1;
    var4.method_1225 = (arg0: number): void => {
        var12 = arg0;
    };
    let var13: {
        // 855 obf: bootstrap.width
        width: number;
        // 855 obf: bootstrap._cey
        field_1323: { method_491: () => unknown; method_204: () => unknown };
        // 855 obf: bootstrap.height
        height: number;
    } | null = null;
    let var14 = -1;
    var4.method_1226 = (arg0: number): void => {
        var14 = arg0;
    };
    let var15: {
        // 855 obf: bootstrap.width
        width: number;
        // 855 obf: bootstrap._cey
        field_1323: { method_491: () => unknown; method_204: () => unknown };
        // 855 obf: bootstrap.height
        height: number;
    } | null = null;
    let var16 = -1;
    var4.method_1227 = (arg0: number): void => {
        var16 = arg0;
    };
    let var17: {
        // 855 obf: bootstrap.width
        width: number;
        // 855 obf: bootstrap._cey
        field_1323: { method_491: () => unknown; method_204: () => unknown };
        // 855 obf: bootstrap.height
        height: number;
    } | null = null;
    let var18 = -1;
    var4.method_1228 = (arg0: number): void => {
        var18 = arg0;
    };
    let var19: {
        // 855 obf: bootstrap.width
        width: number;
        // 855 obf: bootstrap._cey
        field_1323: { method_491: () => unknown; method_204: () => unknown };
        // 855 obf: bootstrap.height
        height: number;
    } | null = null;
    let var20 = 0;
    var4.method_1229 = (arg0: number): void => {
        var20 = arg0;
    };
    let var21 = 0;
    var4.method_1230 = (arg0: number): void => {
        var21 = arg0;
    };

    var4.method_1212 = (): number => var5 + var4.method_1204();
    var4.method_1211(26);
    const var22 = var4.method_1213;
    (var4.method_1213 as (() => void) | ((arg0: unknown) => void)) = (arg0: unknown): void => {
        (var22 as ((arg0_2: typeof arg0) => void) & typeof var22)(arg0);
        var4.method_1205((var4.method_1177() as { method_1178: () => number }).method_1178() + 1);
        var4.method_1207((var4.method_1177() as { method_1184: () => number }).method_1184());
        var4.method_1209(20 + var4.method_1204());
        var3.method_1218();
    };

    const method_7640 = (arg0: number) => {
        const var1 = HardCodedSprites.method_1126(arg0, false);
        if (var1 === null) {
            return null;
        } else {
            return var1[0];
        }
    };

    const method_7641 = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_1177: () => unknown },
        arg5: string
    ): void => {
        let var1 = 255 - var7;
        if (var1 < 0) {
            var1 = 0;
        }
        const var2_2 = var1 | (var6 << 8);
        const var3 = arg4.method_1177();
        if (var13 === null) {
            var13 = method_7640(var12) as {
                // 855 obf: bootstrap.width
                width: number;
                // 855 obf: bootstrap._cey
                field_1323: { method_491: () => unknown; method_204: () => unknown };
                // 855 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var11 === null) {
            var11 = method_7640(var10) as {
                // 855 obf: bootstrap.width
                width: number;
                // 855 obf: bootstrap._cey
                field_1323: { method_491: () => unknown; method_204: () => unknown };
                // 855 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var13 === null || var11 === null) {
            var2.method_469(arg0, arg1, arg2, var5, var2_2, var1 === 255);
        } else {
            const var4 = (arg2 - var11.width * 2) / var13.width;
            let var5_2 = var13.field_1323.method_491();
            let var6_2 = (var5_2 as { method_120: (arg0: unknown) => unknown }).method_120(var13.field_1323.method_204());
            for (let var7_2 = 0; var7_2 < var4; var7_2++) {
                var2.method_473(
                    arg0 + var11.width + var7_2 * var13.width,
                    arg1,
                    var13.width,
                    var13.height,
                    0xffffffff,
                    (var6_2 as { field_144: unknown }).field_144,
                    (var6_2 as { field_146: unknown }).field_146,
                    (var6_2 as { field_145: unknown }).field_145,
                    (var6_2 as { field_147: unknown }).field_147,
                    (var5_2 as { method_114: () => unknown }).method_114(),
                    false
                );
            }
            var5_2 = var11.field_1323.method_491();
            var6_2 = (var5_2 as { method_120: (arg0: unknown) => unknown }).method_120(var11.field_1323.method_204());
            var2.method_473(
                arg0,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_144: unknown }).field_144,
                (var6_2 as { field_146: unknown }).field_146,
                (var6_2 as { field_145: unknown }).field_145,
                (var6_2 as { field_147: unknown }).field_147,
                (var5_2 as { method_114: () => unknown }).method_114(),
                false
            );
            var2.method_473(
                arg0 + arg2 - var11.width,
                arg1,
                var11.width,
                var11.height,
                0xffffffff,
                (var6_2 as { field_145: unknown }).field_145,
                (var6_2 as { field_146: unknown }).field_146,
                (var6_2 as { field_144: unknown }).field_144,
                (var6_2 as { field_147: unknown }).field_147,
                (var5_2 as { method_114: () => unknown }).method_114(),
                false
            );
        }
        (
            FontRenderer.method_1187 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: typeof arg4,
                arg4_2: undefined,
                arg5: number,
                arg6: number
            ) => void) &
                typeof FontRenderer.method_1187
        )(arg5, arg0 + 3, arg1 + 4, arg4, undefined, TextAlignment.field_1318, (var20 << 8) | 255);
        var2.method_469(arg0, arg1 + var5, arg2, arg3 - var5, var2_2, var1 === 255);
    };

    const method_7642 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
        if (var17 === null) {
            var17 = method_7640(var16) as {
                // 855 obf: bootstrap.width
                width: number;
                // 855 obf: bootstrap._cey
                field_1323: { method_491: () => unknown; method_204: () => unknown };
                // 855 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var15 === null) {
            var15 = method_7640(var14) as {
                // 855 obf: bootstrap.width
                width: number;
                // 855 obf: bootstrap._cey
                field_1323: { method_491: () => unknown; method_204: () => unknown };
                // 855 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var19 === null) {
            var19 = method_7640(var18) as {
                // 855 obf: bootstrap.width
                width: number;
                // 855 obf: bootstrap._cey
                field_1323: { method_491: () => unknown; method_204: () => unknown };
                // 855 obf: bootstrap.height
                height: number;
            } | null;
        }
        if (var17 !== null && var15 !== null && var19 !== null) {
            const var1 = (arg2 - var19.width * 2) / var17.width;
            let var2_2 = var17.field_1323.method_491();
            let var3 = (var2_2 as { method_120: (arg0: unknown) => unknown }).method_120(var17.field_1323.method_204());
            for (let var4 = 0; var4 < var1; var4++) {
                var2.method_473(
                    arg0 + var19.width + var4 * var17.width,
                    arg1 + arg3 - var17.height,
                    var17.width,
                    var17.height,
                    0xffffffff,
                    (var3 as { field_144: unknown }).field_144,
                    (var3 as { field_146: unknown }).field_146,
                    (var3 as { field_145: unknown }).field_145,
                    (var3 as { field_147: unknown }).field_147,
                    (var2_2 as { method_114: () => unknown }).method_114(),
                    false
                );
            }
            const var5_2 = (arg3 - var5 - var19.height) / var15.height;
            var2_2 = var15.field_1323.method_491();
            var3 = (var2_2 as { method_120: (arg0: unknown) => unknown }).method_120(var15.field_1323.method_204());
            for (let var6 = 0; var6 < var5_2; var6++) {
                var2.method_473(
                    arg0,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_144: unknown }).field_144,
                    (var3 as { field_146: unknown }).field_146,
                    (var3 as { field_145: unknown }).field_145,
                    (var3 as { field_147: unknown }).field_147,
                    (var2_2 as { method_114: () => unknown }).method_114(),
                    false
                );
                var2.method_473(
                    arg0 + arg2 - var15.width,
                    arg1 + var5 + var6 * var15.height,
                    var15.width,
                    var15.height,
                    0xffffffff,
                    (var3 as { field_145: unknown }).field_145,
                    (var3 as { field_146: unknown }).field_146,
                    (var3 as { field_144: unknown }).field_144,
                    (var3 as { field_147: unknown }).field_147,
                    (var2_2 as { method_114: () => unknown }).method_114(),
                    false
                );
            }
            var2_2 = var19.field_1323.method_491();
            var3 = (var2_2 as { method_120: (arg0: unknown) => unknown }).method_120(var19.field_1323.method_204());
            var2.method_473(
                arg0,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_144: unknown }).field_144,
                (var3 as { field_146: unknown }).field_146,
                (var3 as { field_145: unknown }).field_145,
                (var3 as { field_147: unknown }).field_147,
                (var2_2 as { method_114: () => unknown }).method_114(),
                false
            );
            var2.method_473(
                arg0 + arg2 - var19.width,
                arg1 + arg3 - var19.height,
                var19.width,
                var19.height,
                0xffffffff,
                (var3 as { field_145: unknown }).field_145,
                (var3 as { field_146: unknown }).field_146,
                (var3 as { field_144: unknown }).field_144,
                (var3 as { field_147: unknown }).field_147,
                (var2_2 as { method_114: () => unknown }).method_114(),
                false
            );
        }
    };

    (var4.method_1216 as
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_1135: () => boolean; method_1142: () => unknown[]; method_1136: () => unknown }[],
              arg5: number,
              arg6: unknown
          ) => undefined)
        | ((
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4: { method_1135: () => boolean }[],
              arg5: number,
              arg6: unknown,
              arg7: number,
              arg8: number,
              arg9: number,
              arg10: number,
              arg11: {
                  // 855 obf: bootstrap._npz
                  method_1174: () => string;

                  // 855 obf: bootstrap._nqa
                  method_1175: () => number;
                  // 855 obf: bootstrap._npw
                  field_1588: LinkedList;
              },
              arg12: { getFirst: () => unknown; getNext: () => unknown },
              arg13: number
          ) => void)) = (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: { method_1135: () => boolean }[],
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
        const var1 = var4.method_1200();
        if (var1 === null) {
            return;
        }
        const var2_2 = var1.method_1177();
        method_7641(arg0, arg1, arg2, arg3, var1, var3.field_1266);
        let var3_2 = 255 - var9;
        if (var3_2 < 0) {
            var3_2 = 0;
        }
        const var4_2 = var3_2 | (var8 << 8);
        const var5 = Mouse.method_222();
        if (!arg6) {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var6 = var3.method_1219(var5, arg5, arg1);
                if (var6 != -1 && arg4[var6].method_1135()) {
                    const var7 = arg1 + var4.method_1212() + (arg5 - 1 - var6) * var4.method_1203();
                    var2.method_469(arg0, var7, arg2, var4.method_1203(), var4_2, var3_2 === 255);
                }
            }
        } else {
            if (var5.x > arg0 && var5.x < arg0 + arg2) {
                const var8_2 = var3.method_1219(var5, arg13, arg1);
                const var9_2 = arg1 + var4.method_1212() + (arg13 - 1 - var8_2) * var4.method_1203();
                if (var8_2 !== -1) {
                    var2.method_469(arg0, var9_2, arg2, var4.method_1203(), var4_2, var3_2 === 255);
                }
            }
            if (arg11 !== undefined) {
                method_7641(arg7, arg8, arg9, arg10, var1, arg11.method_1174());
                if (var5.x > arg7 && var5.x < arg7 + arg9) {
                    const var10 = var3.method_1219(var5, arg11.method_1175(), arg8);
                    const var11 = arg8 + var4.method_1212() + (arg11.method_1175() - 1 - var10) * var4.method_1203();
                    if (var10 !== -1) {
                        var2.method_469(arg7, var11, arg9, var4.method_1203(), var4_2, var3_2 === 255);
                    }
                }
            }
        }
        method_7642(arg0, arg1, arg2, arg3);
        if (!arg6) {
            for (let var12 = 0; var12 < arg5; var12++) {
                const var13 = arg1 + var4.method_1212() + (arg5 - 1 - var12) * var4.method_1203();
                var4.method_1214(
                    var5,
                    arg0,
                    arg1,
                    arg2,
                    arg3 - 3,
                    var13,
                    arg4[var12] as { method_1135: () => boolean; method_1142: () => unknown[]; method_1136: () => unknown },
                    (var20 << 8) | 255,
                    (var21 << 8) | 255
                );
            }
        } else {
            let var14 = 0;
            for (let var15 = arg12.getFirst(); var15 !== null; var15 = arg12.getNext()) {
                const var16 = arg1 + var4.method_1212() + var14++ * var4.method_1203();
                if ((var15 as typeof var15 & { method_1175: () => number }).method_1175() === 1) {
                    var4.method_1214(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        (
                            var15 as typeof var15 & {
                                field_1588: {
                                    getFirst: () => {
                                        method_1135: () => boolean;
                                        method_1142: () => unknown[];
                                        method_1136: () => unknown;
                                    };
                                };
                            }
                        ).field_1588.getFirst(),
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                } else {
                    var4.method_1217(
                        var5,
                        arg0,
                        arg1,
                        arg2,
                        arg3 - 3,
                        var16,
                        var15 as { method_1174: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
            if (arg11 !== undefined) {
                method_7642(arg7, arg8, arg9, arg10);
                var14 = 0;
                for (let var17 = arg11.field_1588.getFirst(); var17 !== null; var17 = arg11.field_1588.getNext()) {
                    const var18 = arg8 + var4.method_1212() + var14++ * var4.method_1203();
                    var4.method_1214(
                        var5,
                        arg7,
                        arg8,
                        arg9,
                        arg10 - 3,
                        var18,
                        var17 as { method_1135: () => boolean; method_1142: () => unknown[]; method_1136: () => unknown },
                        (var20 << 8) | 255,
                        (var21 << 8) | 255
                    );
                }
            }
        }
    };
    return var4;
};
