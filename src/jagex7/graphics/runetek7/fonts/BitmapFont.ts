import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_122 } from '../../../unidentified/class_122';
import { RGBAImage } from '../../../image/RGBAImage';

// 855 obf: bootstrap.brm
export interface BitmapFont {
    // 855 obf: bootstrap.brm._iwk
    method_1180: (arg0: number) => unknown;

    // 855 obf: bootstrap.brm._iwm
    method_1179: () => number;

    // 855 obf: bootstrap.brm._yl
    method_1177: () => {} | null;

    // 855 obf: bootstrap.brm._iwn
    method_1181: (arg0: number, arg1: number) => { field_144: number; field_146: number; field_145: number; field_147: number };

    // 855 obf: bootstrap.brm._iwp
    method_1182: (arg0: number) => { top: unknown; field_157: unknown; left: unknown; field_156: unknown };
}

// 855 obf: bootstrap.brm.a
const field_6371 = 0xffffffff;

// 855 obf: bootstrap.brm.b
// 855 obf: bootstrap.brm
export const BitmapFont = (arg0: {
    // 855 obf: bootstrap._inh
    field_3709: number;
    // 855 obf: bootstrap._ini
    field_3710: {
        getWidth: () => number;
        getHeight: () => number;
        getRGBA: () => unknown;
        method_133: () => { top: unknown; field_157: unknown; left: unknown; field_156: unknown };
    }[];
    // 855 obf: bootstrap._ink
    field_3711: class_122;
    // 855 obf: bootstrap._inm
    field_3712: boolean;
}) => {
    let var1: number;

    let var2 = false;
    let var3:
        | {
              method_490: (arg0: boolean) => unknown;
              method_491: () => {
                  method_114: () => unknown;
                  method_120: (arg0: unknown) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
              };
              method_204: () => unknown;
          }[]
        | undefined = undefined;
    const var4: Record<number, unknown> = {};

    let var5 = -1;

    let var6 = -1;
    let var7: class_122 | null = null;

    let var8: { field_144: number; field_146: number; field_145: number; field_147: number }[][] | null = null;

    let var9: { top: unknown; field_157: unknown; left: unknown; field_156: unknown }[] | null = null;
    const var10: BitmapFont = {
        // 855 obf: bootstrap.brm._iwk
        method_1180(arg0: number) {
            if (!var2) {
                arg0 = field_6371;
            }
            method_7947(arg0);
            if (var4[arg0] === undefined) {
                return null;
            } else {
                return var4[arg0];
            }
        },

        // 855 obf: bootstrap.brm._iwm
        method_1179(): number {
            return var5;
        },

        // 855 obf: bootstrap.brm._yl
        method_1177() {
            return var7;
        },

        // 855 obf: bootstrap.brm._iwn
        method_1181(arg0: number, arg1: number) {
            if (!var2) {
                arg0 = field_6371;
            }
            return var8![arg0][arg1];
        },

        // 855 obf: bootstrap.brm._iwp
        method_1182(arg0: number) {
            return var9![arg0];
        }
    };
    let var11: Uint32Array | undefined;
    const method_7947 = (arg0: number): void => {
        if (!var2) {
            arg0 = field_6371;
        }
        if (var3![arg0] === undefined) {
            const var1_2 = var5 * var6;
            const var2_2 = new Uint8Array(var1_2 * var1_2 * 4);
            const var3_2 = new Uint8Array(var11!.buffer);
            const var4_2 = (arg0 >> 24) & 255;
            const var5_2 = (arg0 >> 16) & 255;
            const var6_2 = (arg0 >> 8) & 255;
            const var7 = arg0 & 255;
            for (let var8_2 = 0; var8_2 < var3_2.length; var8_2 += 4) {
                var2_2[var8_2] = (var3_2[var8_2] * var4_2) / 255;
                var2_2[var8_2 + 1] = (var3_2[var8_2 + 1] * var5_2) / 255;
                var2_2[var8_2 + 2] = (var3_2[var8_2 + 2] * var6_2) / 255;
                var2_2[var8_2 + 3] = (var3_2[var8_2 + 3] * var7) / 255;
            }
            var3![arg0] = RGBAImage.method_213(var2_2.buffer, var1_2, var1_2, 0) as {
                method_490: (arg0: boolean) => unknown;
                method_491: () => {
                    method_114: () => unknown;
                    method_120: (arg0: unknown) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                };
                method_204: () => unknown;
            };
        }
        if (var3![arg0].method_490(true)) {
            const var9 = var3![arg0].method_491();
            var4[arg0] = var9.method_114();
            const var10 = var9.method_120(var3![arg0].method_204());
            const var11_2 = var10.field_144;
            const var12 = var10.field_146;
            const var13 = (var10.field_145 as number) - (var11_2 as number);
            const var14 = (var10.field_147 as number) - (var12 as number);
            var8![arg0] = new Array<{ field_144: number; field_146: number; field_145: number; field_147: number }>(var1);
            for (let var15 = 0; var15 < var1; var15++) {
                var8![arg0][var15] = {
                    field_144: (var11_2 as number) + var13 * ((var15 % var6) / var6),
                    field_146: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6),
                    field_145: (var11_2 as number) + var13 * ((var15 % var6) / var6 + 1 / var6),
                    field_147: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6 + 1 / var6)
                };
            }
        }
    };
    if (arg0.field_3709 !== undefined && arg0.field_3710 !== undefined && arg0.field_3711 !== undefined && arg0.field_3712 !== undefined) {
        var6 = arg0.field_3709;
        var7 = arg0.field_3711;
        var2 = arg0.field_3712;
        var1 = var6 * var6;
        for (let var13 = 0; var13 < var1; var13++) {
            const var14: {
                // 855 obf: bootstrap._ehq
                getWidth: () => number;

                // 855 obf: bootstrap._ehs
                getHeight: () => number;

                // 855 obf: bootstrap._bch
                getRGBA: () => unknown;

                // 855 obf: bootstrap._gdy
                method_133: () => { top: unknown; field_157: unknown; left: unknown; field_156: unknown };
            } = arg0.field_3710[var13];
            if (var14.getWidth() > var5) {
                var5 = var14.getWidth();
            }
            if (var14.getHeight() > var5) {
                var5 = var14.getHeight();
            }
        }
        const var15 = var5 * var6;
        var11 = new Uint32Array(var15 * var15);
        var8 = [];
        var9 = new Array<{ top: unknown; field_157: unknown; left: unknown; field_156: unknown }>(var1);
        for (let var16 = 0; var16 < var1; var16++) {
            const var17: {
                // 855 obf: bootstrap._ehq
                getWidth: () => number;

                // 855 obf: bootstrap._ehs
                getHeight: () => number;

                // 855 obf: bootstrap._bch
                getRGBA: () => unknown;

                // 855 obf: bootstrap._gdy
                method_133: () => { top: unknown; field_157: unknown; left: unknown; field_156: unknown };
            } = arg0.field_3710[var16];
            const var18 = new Uint32Array(var17.getRGBA() as Iterable<number>);
            const var19 = var17.getWidth();
            const var20 = var17.getHeight();
            const var21 = (var16 % var6) * var5;
            const var22 = Math.floor(var16 / var6) * var5;
            for (let var23 = 0; var23 < var19; var23++) {
                for (let var24 = 0; var24 < var20; var24++) {
                    const var25 = var18[var24 * var19 + var23];
                    var11[(var22 + var24) * var15 + var21 + var23] = var25;
                }
            }
            const var26 = var17.method_133();
            var9[var16] = {
                top: var26.top,
                field_157: var26.field_157,
                left: var26.left,
                field_156: var26.field_156
            };
        }
        (var3 as
            | {
                  method_490: (arg0: boolean) => unknown;
                  method_491: () => SpriteAtlasManager;
                  method_204: () => unknown;
              }[]
            | Record<
                  number,
                  {
                      method_490: (arg0: boolean) => unknown;
                      method_491: () => SpriteAtlasManager;
                      method_204: () => unknown;
                  }
              >
            | undefined) = {};
        var3![field_6371] = RGBAImage.method_213(var11.buffer as ArrayBuffer, var15, var15, 0) as {
            method_490: (arg0: boolean) => unknown;
            method_491: () => {
                method_114: () => unknown;
                method_120: (arg0: unknown) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
            };
            method_204: () => unknown;
        };
        method_7947(field_6371);
        if (!var2) {
            var11 = undefined;
        }
    } else {
        throw new Error('1086 ');
    }
    return var10;
};
