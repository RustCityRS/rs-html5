import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_131 } from '../../../unidentified/class_131';
import { RGBAImage } from '../../../image/RGBAImage';

// 831 obf: bootstrap.gn
export interface BitmapFont {
    // 831 obf: bootstrap.gn._iyp
    method_1388: (arg0: number) => unknown;

    // 831 obf: bootstrap.gn._iyq
    method_1387: () => number;

    // 831 obf: bootstrap.gn._zi
    method_1385: () => {} | null;

    // 831 obf: bootstrap.gn._iys
    method_1389: (arg0: number, arg1: number) => { field_1094: number; field_1095: number; field_1096: number; field_1097: number };

    // 831 obf: bootstrap.gn._iyu
    method_1390: (arg0: number) => { top: unknown; field_857: unknown; left: unknown; field_856: unknown };
}

// 831 obf: bootstrap.gn.a
const field_5878 = 0xffffffff;

// 831 obf: bootstrap.gn.b
// 831 obf: bootstrap.gn
export const BitmapFont = (arg0: {
    // 831 obf: bootstrap._ipf
    field_2879: number;
    // 831 obf: bootstrap._ipg
    field_2880: {
        getWidth: () => number;
        getHeight: () => number;
        getRGBA: () => unknown;
        method_162: () => { top: unknown; field_857: unknown; left: unknown; field_856: unknown };
    }[];
    // 831 obf: bootstrap._ipi
    field_2881: class_131;
    // 831 obf: bootstrap._ipj
    field_2882: boolean;
}) => {
    let var1: number;

    let var2 = false;
    let var3:
        | {
              method_816: (arg0: boolean) => unknown;
              method_814: () => {
                  method_767: () => unknown;
                  method_791: (arg0: unknown) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
              };
              method_798: () => unknown;
          }[]
        | undefined = undefined;
    const var4: Record<number, unknown> = {};

    let var5 = -1;

    let var6 = -1;
    let var7: class_131 | null = null;

    let var8: { field_1094: number; field_1095: number; field_1096: number; field_1097: number }[][] | null = null;

    let var9: { top: unknown; field_857: unknown; left: unknown; field_856: unknown }[] | null = null;
    const var10: BitmapFont = {
        // 831 obf: bootstrap.gn._iyp
        method_1388(arg0: number) {
            if (!var2) {
                arg0 = field_5878;
            }
            method_7858(arg0);
            if (var4[arg0] === undefined) {
                return null;
            } else {
                return var4[arg0];
            }
        },

        // 831 obf: bootstrap.gn._iyq
        method_1387(): number {
            return var5;
        },

        // 831 obf: bootstrap.gn._zi
        method_1385() {
            return var7;
        },

        // 831 obf: bootstrap.gn._iys
        method_1389(arg0: number, arg1: number) {
            if (!var2) {
                arg0 = field_5878;
            }
            return var8![arg0][arg1];
        },

        // 831 obf: bootstrap.gn._iyu
        method_1390(arg0: number) {
            return var9![arg0];
        }
    };
    let var11: Uint32Array | undefined;
    const method_7858 = (arg0: number): void => {
        if (!var2) {
            arg0 = field_5878;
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
            var3![arg0] = RGBAImage.method_807(var2_2.buffer, var1_2, var1_2, 0) as {
                method_816: (arg0: boolean) => unknown;
                method_814: () => {
                    method_767: () => unknown;
                    method_791: (arg0: unknown) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                };
                method_798: () => unknown;
            };
        }
        if (var3![arg0].method_816(true)) {
            const var9 = var3![arg0].method_814();
            var4[arg0] = var9.method_767();
            const var10 = var9.method_791(var3![arg0].method_798());
            const var11_2 = var10.field_1094;
            const var12 = var10.field_1095;
            const var13 = (var10.field_1096 as number) - (var11_2 as number);
            const var14 = (var10.field_1097 as number) - (var12 as number);
            var8![arg0] = new Array<{ field_1094: number; field_1095: number; field_1096: number; field_1097: number }>(var1);
            for (let var15 = 0; var15 < var1; var15++) {
                var8![arg0][var15] = {
                    field_1094: (var11_2 as number) + var13 * ((var15 % var6) / var6),
                    field_1095: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6),
                    field_1096: (var11_2 as number) + var13 * ((var15 % var6) / var6 + 1 / var6),
                    field_1097: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6 + 1 / var6)
                };
            }
        }
    };
    if (arg0.field_2879 !== undefined && arg0.field_2880 !== undefined && arg0.field_2881 !== undefined && arg0.field_2882 !== undefined) {
        var6 = arg0.field_2879;
        var7 = arg0.field_2881;
        var2 = arg0.field_2882;
        var1 = var6 * var6;
        for (let var13 = 0; var13 < var1; var13++) {
            const var14: {
                // 831 obf: bootstrap._eld
                getWidth: () => number;

                // 831 obf: bootstrap._ele
                getHeight: () => number;

                // 831 obf: bootstrap._bdb
                getRGBA: () => unknown;

                // 831 obf: bootstrap._ggj
                method_162: () => { top: unknown; field_857: unknown; left: unknown; field_856: unknown };
            } = arg0.field_2880[var13];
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
        var9 = new Array<{ top: unknown; field_857: unknown; left: unknown; field_856: unknown }>(var1);
        for (let var16 = 0; var16 < var1; var16++) {
            const var17: {
                // 831 obf: bootstrap._eld
                getWidth: () => number;

                // 831 obf: bootstrap._ele
                getHeight: () => number;

                // 831 obf: bootstrap._bdb
                getRGBA: () => unknown;

                // 831 obf: bootstrap._ggj
                method_162: () => { top: unknown; field_857: unknown; left: unknown; field_856: unknown };
            } = arg0.field_2880[var16];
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
            const var26 = var17.method_162();
            var9[var16] = {
                top: var26.top,
                field_857: var26.field_857,
                left: var26.left,
                field_856: var26.field_856
            };
        }
        (var3 as
            | {
                  method_816: (arg0: boolean) => unknown;
                  method_814: () => SpriteAtlasManager;
                  method_798: () => unknown;
              }[]
            | Record<
                  number,
                  {
                      method_816: (arg0: boolean) => unknown;
                      method_814: () => SpriteAtlasManager;
                      method_798: () => unknown;
                  }
              >
            | undefined) = {};
        var3![field_5878] = RGBAImage.method_807(var11.buffer as ArrayBuffer, var15, var15, 0) as {
            method_816: (arg0: boolean) => unknown;
            method_814: () => {
                method_767: () => unknown;
                method_791: (arg0: unknown) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
            };
            method_798: () => unknown;
        };
        method_7858(field_5878);
        if (!var2) {
            var11 = undefined;
        }
    } else {
        throw new Error('294 ');
    }
    return var10;
};
