import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { FontMetrics } from './FontMetrics';
import { RGBAImage } from '../../../image/RGBAImage';

// 858 obf: bootstrap.bqf
export interface BitmapFont {
    // 858 obf: bootstrap.bqf._iwf
    method_886: (arg0: number) => unknown;

    // 858 obf: bootstrap.bqf._iwh
    method_885: () => number;

    // 858 obf: bootstrap.bqf._yo
    method_883: () => {} | null;

    // 858 obf: bootstrap.bqf._iwj
    method_887: (arg0: number, arg1: number) => { field_314: number; field_315: number; field_316: number; field_317: number };

    // 858 obf: bootstrap.bqf._iwl
    method_888: (arg0: number) => { top: unknown; bottom: unknown; left: unknown; right: unknown };
}

// 858 obf: bootstrap.bqf.a
const field_4253 = 0xffffffff;

// 858 obf: bootstrap.bqf.b
// 858 obf: bootstrap.bqf
export const BitmapFont = (arg0: {
    // 858 obf: bootstrap._imw
    field_1915: number;
    // 858 obf: bootstrap._imx
    field_1916: {
        getWidth: () => number;
        getHeight: () => number;
        getRGBA: () => unknown;
        method_287: () => { top: unknown; bottom: unknown; left: unknown; right: unknown };
    }[];
    // 858 obf: bootstrap._imz
    field_1917: FontMetrics;
    // 858 obf: bootstrap._inb
    field_1918: boolean;
}) => {
    let var1: number;

    let var2 = false;
    let var3:
        | {
              method_410: (arg0: boolean) => unknown;
              method_409: () => {
                  method_315: () => unknown;
                  method_321: (arg0: unknown) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
              };
              method_394: () => unknown;
          }[]
        | undefined = undefined;
    const var4: Record<number, unknown> = {};

    let var5 = -1;

    let var6 = -1;
    let var7: FontMetrics | null = null;

    let var8: { field_314: number; field_315: number; field_316: number; field_317: number }[][] | null = null;

    let var9: { top: unknown; bottom: unknown; left: unknown; right: unknown }[] | null = null;
    const var10: BitmapFont = {
        // 858 obf: bootstrap.bqf._iwf
        method_886(arg0: number) {
            if (!var2) {
                arg0 = field_4253;
            }
            method_6639(arg0);
            if (var4[arg0] === undefined) {
                return null;
            } else {
                return var4[arg0];
            }
        },

        // 858 obf: bootstrap.bqf._iwh
        method_885(): number {
            return var5;
        },

        // 858 obf: bootstrap.bqf._yo
        method_883() {
            return var7;
        },

        // 858 obf: bootstrap.bqf._iwj
        method_887(arg0: number, arg1: number) {
            if (!var2) {
                arg0 = field_4253;
            }
            return var8![arg0][arg1];
        },

        // 858 obf: bootstrap.bqf._iwl
        method_888(arg0: number) {
            return var9![arg0];
        }
    };
    let var11: Uint32Array | undefined;
    const method_6639 = (arg0: number): void => {
        if (!var2) {
            arg0 = field_4253;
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
            var3![arg0] = RGBAImage.method_403(var2_2.buffer, var1_2, var1_2, 0) as {
                method_410: (arg0: boolean) => unknown;
                method_409: () => {
                    method_315: () => unknown;
                    method_321: (arg0: unknown) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                };
                method_394: () => unknown;
            };
        }
        if (var3![arg0].method_410(true)) {
            const var9 = var3![arg0].method_409();
            var4[arg0] = var9.method_315();
            const var10 = var9.method_321(var3![arg0].method_394());
            const var11_2 = var10.field_314;
            const var12 = var10.field_315;
            const var13 = (var10.field_316 as number) - (var11_2 as number);
            const var14 = (var10.field_317 as number) - (var12 as number);
            var8![arg0] = new Array<{ field_314: number; field_315: number; field_316: number; field_317: number }>(var1);
            for (let var15 = 0; var15 < var1; var15++) {
                var8![arg0][var15] = {
                    field_314: (var11_2 as number) + var13 * ((var15 % var6) / var6),
                    field_315: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6),
                    field_316: (var11_2 as number) + var13 * ((var15 % var6) / var6 + 1 / var6),
                    field_317: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6 + 1 / var6)
                };
            }
        }
    };
    if (arg0.field_1915 !== undefined && arg0.field_1916 !== undefined && arg0.field_1917 !== undefined && arg0.field_1918 !== undefined) {
        var6 = arg0.field_1915;
        var7 = arg0.field_1917;
        var2 = arg0.field_1918;
        var1 = var6 * var6;
        for (let var13 = 0; var13 < var1; var13++) {
            const var14: {
                // 858 obf: bootstrap._eie
                getWidth: () => number;

                // 858 obf: bootstrap._eig
                getHeight: () => number;

                // 858 obf: bootstrap._bco
                getRGBA: () => unknown;

                // 858 obf: bootstrap._gcz
                method_287: () => { top: unknown; bottom: unknown; left: unknown; right: unknown };
            } = arg0.field_1916[var13];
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
        var9 = new Array<{ top: unknown; bottom: unknown; left: unknown; right: unknown }>(var1);
        for (let var16 = 0; var16 < var1; var16++) {
            const var17: {
                // 858 obf: bootstrap._eie
                getWidth: () => number;

                // 858 obf: bootstrap._eig
                getHeight: () => number;

                // 858 obf: bootstrap._bco
                getRGBA: () => unknown;

                // 858 obf: bootstrap._gcz
                method_287: () => { top: unknown; bottom: unknown; left: unknown; right: unknown };
            } = arg0.field_1916[var16];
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
            const var26 = var17.method_287();
            var9[var16] = {
                top: var26.top,
                bottom: var26.bottom,
                left: var26.left,
                right: var26.right
            };
        }
        (var3 as
            | {
                  method_410: (arg0: boolean) => unknown;
                  method_409: () => SpriteAtlasManager;
                  method_394: () => unknown;
              }[]
            | Record<
                  number,
                  {
                      method_410: (arg0: boolean) => unknown;
                      method_409: () => SpriteAtlasManager;
                      method_394: () => unknown;
                  }
              >
            | undefined) = {};
        var3![field_4253] = RGBAImage.method_403(var11.buffer as ArrayBuffer, var15, var15, 0) as {
            method_410: (arg0: boolean) => unknown;
            method_409: () => {
                method_315: () => unknown;
                method_321: (arg0: unknown) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
            };
            method_394: () => unknown;
        };
        method_6639(field_4253);
        if (!var2) {
            var11 = undefined;
        }
    } else {
        throw new Error('1159 ');
    }
    return var10;
};
