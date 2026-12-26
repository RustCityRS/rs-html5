import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_65 } from '../../../unidentified/class_65';
import { RGBAImage } from '../../../image/RGBAImage';

// 783 obf: bootstrap.bge
export interface BitmapFont {
    // 783 obf: bootstrap.bge._ilt
    method_775: (arg0: number) => unknown;

    // 783 obf: bootstrap.bge._ilu
    method_774: () => number;

    // 783 obf: bootstrap.bge._yi
    method_772: () => {} | null;

    // 783 obf: bootstrap.bge._ilv
    method_776: (arg0: number, arg1: number) => { field_907: number; field_908: number; field_909: number; field_910: number };

    // 783 obf: bootstrap.bge._ilw
    method_777: (arg0: number) => { top: unknown; field_57: unknown; left: unknown; field_56: unknown };
}

// 783 obf: bootstrap.bge.a
const field_5539 = 0xffffffff;

// 783 obf: bootstrap.bge.b
// 783 obf: bootstrap.bge
export const BitmapFont = (arg0: {
    // 783 obf: bootstrap._ica
    field_2691: number;
    // 783 obf: bootstrap._icb
    field_2692: {
        getWidth: () => number;
        getHeight: () => number;
        getRGBA: () => unknown;
        method_39: () => { top: unknown; field_57: unknown; left: unknown; field_56: unknown };
    }[];
    // 783 obf: bootstrap._icc
    field_2693: class_65;
    // 783 obf: bootstrap._ice
    field_2694: boolean;
}) => {
    let var1: number;

    let var2 = false;
    let var3:
        | {
              method_922: (arg0: boolean) => unknown;
              method_783: () => {
                  method_749: () => unknown;
                  method_755: (arg0: unknown) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
              };
              method_784: () => unknown;
          }[]
        | undefined = undefined;
    const var4: Record<number, unknown> = {};

    let var5 = -1;

    let var6 = -1;
    let var7: class_65 | null = null;

    let var8: { field_907: number; field_908: number; field_909: number; field_910: number }[][] | null = null;

    let var9: { top: unknown; field_57: unknown; left: unknown; field_56: unknown }[] | null = null;
    const var10: BitmapFont = {
        // 783 obf: bootstrap.bge._ilt
        method_775(arg0: number) {
            if (!var2) {
                arg0 = field_5539;
            }
            method_7580(arg0);
            if (var4[arg0] === undefined) {
                return null;
            } else {
                return var4[arg0];
            }
        },

        // 783 obf: bootstrap.bge._ilu
        method_774(): number {
            return var5;
        },

        // 783 obf: bootstrap.bge._yi
        method_772() {
            return var7;
        },

        // 783 obf: bootstrap.bge._ilv
        method_776(arg0: number, arg1: number) {
            if (!var2) {
                arg0 = field_5539;
            }
            return var8![arg0][arg1];
        },

        // 783 obf: bootstrap.bge._ilw
        method_777(arg0: number) {
            return var9![arg0];
        }
    };
    let var11: Uint32Array | undefined;
    const method_7580 = (arg0: number): void => {
        if (!var2) {
            arg0 = field_5539;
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
            var3![arg0] = RGBAImage.method_914(var2_2.buffer, var1_2, var1_2, 0) as {
                method_922: (arg0: boolean) => unknown;
                method_783: () => {
                    method_749: () => unknown;
                    method_755: (arg0: unknown) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                };
                method_784: () => unknown;
            };
        }
        if (var3![arg0].method_922(true)) {
            const var9 = var3![arg0].method_783();
            var4[arg0] = var9.method_749();
            const var10 = var9.method_755(var3![arg0].method_784());
            const var11_2 = var10.field_907;
            const var12 = var10.field_908;
            const var13 = (var10.field_909 as number) - (var11_2 as number);
            const var14 = (var10.field_910 as number) - (var12 as number);
            var8![arg0] = new Array<{ field_907: number; field_908: number; field_909: number; field_910: number }>(var1);
            for (let var15 = 0; var15 < var1; var15++) {
                var8![arg0][var15] = {
                    field_907: (var11_2 as number) + var13 * ((var15 % var6) / var6),
                    field_908: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6),
                    field_909: (var11_2 as number) + var13 * ((var15 % var6) / var6 + 1 / var6),
                    field_910: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6 + 1 / var6)
                };
            }
        }
    };
    if (arg0.field_2691 !== undefined && arg0.field_2692 !== undefined && arg0.field_2693 !== undefined && arg0.field_2694 !== undefined) {
        var6 = arg0.field_2691;
        var7 = arg0.field_2693;
        var2 = arg0.field_2694;
        var1 = var6 * var6;
        for (let var13 = 0; var13 < var1; var13++) {
            const var14: {
                // 783 obf: bootstrap._efr
                getWidth: () => number;

                // 783 obf: bootstrap._eft
                getHeight: () => number;

                // 783 obf: bootstrap._bcc
                getRGBA: () => unknown;

                // 783 obf: bootstrap._fzm
                method_39: () => { top: unknown; field_57: unknown; left: unknown; field_56: unknown };
            } = arg0.field_2692[var13];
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
        var9 = new Array<{ top: unknown; field_57: unknown; left: unknown; field_56: unknown }>(var1);
        for (let var16 = 0; var16 < var1; var16++) {
            const var17: {
                // 783 obf: bootstrap._efr
                getWidth: () => number;

                // 783 obf: bootstrap._eft
                getHeight: () => number;

                // 783 obf: bootstrap._bcc
                getRGBA: () => unknown;

                // 783 obf: bootstrap._fzm
                method_39: () => { top: unknown; field_57: unknown; left: unknown; field_56: unknown };
            } = arg0.field_2692[var16];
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
            const var26 = var17.method_39();
            var9[var16] = {
                top: var26.top,
                field_57: var26.field_57,
                left: var26.left,
                field_56: var26.field_56
            };
        }
        (var3 as
            | {
                  method_922: (arg0: boolean) => unknown;
                  method_783: () => SpriteAtlasManager;
                  method_784: () => unknown;
              }[]
            | Record<
                  number,
                  {
                      method_922: (arg0: boolean) => unknown;
                      method_783: () => SpriteAtlasManager;
                      method_784: () => unknown;
                  }
              >
            | undefined) = {};
        var3![field_5539] = RGBAImage.method_914(var11.buffer as ArrayBuffer, var15, var15, 0) as {
            method_922: (arg0: boolean) => unknown;
            method_783: () => {
                method_749: () => unknown;
                method_755: (arg0: unknown) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
            };
            method_784: () => unknown;
        };
        method_7580(field_5539);
        if (!var2) {
            var11 = undefined;
        }
    } else {
        throw new Error('1185 ');
    }
    return var10;
};
