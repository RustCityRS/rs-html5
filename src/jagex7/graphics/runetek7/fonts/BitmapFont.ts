import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_70 } from '../../../unidentified/class_70';
import { RGBAImage } from '../../../image/RGBAImage';

// 789 obf: bootstrap.ev
export interface BitmapFont {
    // 789 obf: bootstrap.ev._inw
    method_816: (arg0: number) => unknown;

    // 789 obf: bootstrap.ev._inx
    method_815: () => number;

    // 789 obf: bootstrap.ev._xw
    method_813: () => {} | null;

    // 789 obf: bootstrap.ev._iny
    method_817: (arg0: number, arg1: number) => { field_319: number; field_321: number; field_320: number; field_322: number };

    // 789 obf: bootstrap.ev._ioa
    method_818: (arg0: number) => { top: unknown; field_309: unknown; left: unknown; field_308: unknown };
}

// 789 obf: bootstrap.ev.a
const field_5298 = 0xffffffff;

// 789 obf: bootstrap.ev.b
// 789 obf: bootstrap.ev
export const BitmapFont = (arg0: {
    // 789 obf: bootstrap._iej
    field_1820: number;
    // 789 obf: bootstrap._iel
    field_1821: {
        getWidth: () => number;
        getHeight: () => number;
        getRGBA: () => unknown;
        method_225: () => { top: unknown; field_309: unknown; left: unknown; field_308: unknown };
    }[];
    // 789 obf: bootstrap._iem
    field_1822: class_70;
    // 789 obf: bootstrap._ieo
    field_1823: boolean;
}) => {
    let var1: number;

    let var2 = false;
    let var3:
        | {
              method_857: (arg0: boolean) => unknown;
              method_824: () => {
                  method_195: () => unknown;
                  method_237: (arg0: unknown) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
              };
              method_249: () => unknown;
          }[]
        | undefined = undefined;
    const var4: Record<number, unknown> = {};

    let var5 = -1;

    let var6 = -1;
    let var7: class_70 | null = null;

    let var8: { field_319: number; field_321: number; field_320: number; field_322: number }[][] | null = null;

    let var9: { top: unknown; field_309: unknown; left: unknown; field_308: unknown }[] | null = null;
    const var10: BitmapFont = {
        // 789 obf: bootstrap.ev._inw
        method_816(arg0: number) {
            if (!var2) {
                arg0 = field_5298;
            }
            method_7682(arg0);
            if (var4[arg0] === undefined) {
                return null;
            } else {
                return var4[arg0];
            }
        },

        // 789 obf: bootstrap.ev._inx
        method_815(): number {
            return var5;
        },

        // 789 obf: bootstrap.ev._xw
        method_813() {
            return var7;
        },

        // 789 obf: bootstrap.ev._iny
        method_817(arg0: number, arg1: number) {
            if (!var2) {
                arg0 = field_5298;
            }
            return var8![arg0][arg1];
        },

        // 789 obf: bootstrap.ev._ioa
        method_818(arg0: number) {
            return var9![arg0];
        }
    };
    let var11: Uint32Array | undefined;
    const method_7682 = (arg0: number): void => {
        if (!var2) {
            arg0 = field_5298;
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
            var3![arg0] = RGBAImage.method_258(var2_2.buffer, var1_2, var1_2, 0) as {
                method_857: (arg0: boolean) => unknown;
                method_824: () => {
                    method_195: () => unknown;
                    method_237: (arg0: unknown) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                };
                method_249: () => unknown;
            };
        }
        if (var3![arg0].method_857(true)) {
            const var9 = var3![arg0].method_824();
            var4[arg0] = var9.method_195();
            const var10 = var9.method_237(var3![arg0].method_249());
            const var11_2 = var10.field_319;
            const var12 = var10.field_321;
            const var13 = (var10.field_320 as number) - (var11_2 as number);
            const var14 = (var10.field_322 as number) - (var12 as number);
            var8![arg0] = new Array<{ field_319: number; field_321: number; field_320: number; field_322: number }>(var1);
            for (let var15 = 0; var15 < var1; var15++) {
                var8![arg0][var15] = {
                    field_319: (var11_2 as number) + var13 * ((var15 % var6) / var6),
                    field_321: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6),
                    field_320: (var11_2 as number) + var13 * ((var15 % var6) / var6 + 1 / var6),
                    field_322: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6 + 1 / var6)
                };
            }
        }
    };
    if (arg0.field_1820 !== undefined && arg0.field_1821 !== undefined && arg0.field_1822 !== undefined && arg0.field_1823 !== undefined) {
        var6 = arg0.field_1820;
        var7 = arg0.field_1822;
        var2 = arg0.field_1823;
        var1 = var6 * var6;
        for (let var13 = 0; var13 < var1; var13++) {
            const var14: {
                // 789 obf: bootstrap._eif
                getWidth: () => number;

                // 789 obf: bootstrap._eih
                getHeight: () => number;

                // 789 obf: bootstrap._bbx
                getRGBA: () => unknown;

                // 789 obf: bootstrap._gcp
                method_225: () => { top: unknown; field_309: unknown; left: unknown; field_308: unknown };
            } = arg0.field_1821[var13];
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
        var9 = new Array<{ top: unknown; field_309: unknown; left: unknown; field_308: unknown }>(var1);
        for (let var16 = 0; var16 < var1; var16++) {
            const var17: {
                // 789 obf: bootstrap._eif
                getWidth: () => number;

                // 789 obf: bootstrap._eih
                getHeight: () => number;

                // 789 obf: bootstrap._bbx
                getRGBA: () => unknown;

                // 789 obf: bootstrap._gcp
                method_225: () => { top: unknown; field_309: unknown; left: unknown; field_308: unknown };
            } = arg0.field_1821[var16];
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
            const var26 = var17.method_225();
            var9[var16] = {
                top: var26.top,
                field_309: var26.field_309,
                left: var26.left,
                field_308: var26.field_308
            };
        }
        (var3 as
            | {
                  method_857: (arg0: boolean) => unknown;
                  method_824: () => SpriteAtlasManager;
                  method_249: () => unknown;
              }[]
            | Record<
                  number,
                  {
                      method_857: (arg0: boolean) => unknown;
                      method_824: () => SpriteAtlasManager;
                      method_249: () => unknown;
                  }
              >
            | undefined) = {};
        var3![field_5298] = RGBAImage.method_258(var11.buffer as ArrayBuffer, var15, var15, 0) as {
            method_857: (arg0: boolean) => unknown;
            method_824: () => {
                method_195: () => unknown;
                method_237: (arg0: unknown) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
            };
            method_249: () => unknown;
        };
        method_7682(field_5298);
        if (!var2) {
            var11 = undefined;
        }
    } else {
        throw new Error('723 ');
    }
    return var10;
};
