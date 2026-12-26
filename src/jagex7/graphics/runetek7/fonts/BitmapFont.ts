import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_113 } from '../../../unidentified/class_113';
import { RGBAImage } from '../../../image/RGBAImage';

// 780 obf: bootstrap.bsj
export interface BitmapFont {
    // 780 obf: bootstrap.bsj._imb
    method_232: (arg0: number) => unknown;

    // 780 obf: bootstrap.bsj._imc
    method_231: () => number;

    // 780 obf: bootstrap.bsj._yl
    method_229: () => {} | null;

    // 780 obf: bootstrap.bsj._ime
    method_233: (arg0: number, arg1: number) => { field_461: number; field_462: number; field_463: number; field_464: number };

    // 780 obf: bootstrap.bsj._imh
    method_234: (arg0: number) => { top: unknown; field_831: unknown; left: unknown; field_830: unknown };
}

// 780 obf: bootstrap.bsj.a
const field_5708 = 0xffffffff;

// 780 obf: bootstrap.bsj.b
// 780 obf: bootstrap.bsj
export const BitmapFont = (arg0: {
    // 780 obf: bootstrap._icv
    field_3160: number;
    // 780 obf: bootstrap._icx
    field_3161: {
        getWidth: () => number;
        getHeight: () => number;
        getRGBA: () => unknown;
        method_583: () => { top: unknown; field_831: unknown; left: unknown; field_830: unknown };
    }[];
    // 780 obf: bootstrap._icy
    field_3162: class_113;
    // 780 obf: bootstrap._icz
    field_3163: boolean;
}) => {
    let var1: number;

    let var2 = false;
    let var3:
        | {
              method_933: (arg0: boolean) => unknown;
              method_240: () => {
                  method_242: () => unknown;
                  method_241: (arg0: unknown) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
              };
              method_243: () => unknown;
          }[]
        | undefined = undefined;
    const var4: Record<number, unknown> = {};

    let var5 = -1;

    let var6 = -1;
    let var7: class_113 | null = null;

    let var8: { field_461: number; field_462: number; field_463: number; field_464: number }[][] | null = null;

    let var9: { top: unknown; field_831: unknown; left: unknown; field_830: unknown }[] | null = null;
    const var10: BitmapFont = {
        // 780 obf: bootstrap.bsj._imb
        method_232(arg0: number) {
            if (!var2) {
                arg0 = field_5708;
            }
            method_7651(arg0);
            if (var4[arg0] === undefined) {
                return null;
            } else {
                return var4[arg0];
            }
        },

        // 780 obf: bootstrap.bsj._imc
        method_231(): number {
            return var5;
        },

        // 780 obf: bootstrap.bsj._yl
        method_229() {
            return var7;
        },

        // 780 obf: bootstrap.bsj._ime
        method_233(arg0: number, arg1: number) {
            if (!var2) {
                arg0 = field_5708;
            }
            return var8![arg0][arg1];
        },

        // 780 obf: bootstrap.bsj._imh
        method_234(arg0: number) {
            return var9![arg0];
        }
    };
    let var11: Uint32Array | undefined;
    const method_7651 = (arg0: number): void => {
        if (!var2) {
            arg0 = field_5708;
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
            var3![arg0] = RGBAImage.method_925(var2_2.buffer, var1_2, var1_2, 0) as {
                method_933: (arg0: boolean) => unknown;
                method_240: () => {
                    method_242: () => unknown;
                    method_241: (arg0: unknown) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                };
                method_243: () => unknown;
            };
        }
        if (var3![arg0].method_933(true)) {
            const var9 = var3![arg0].method_240();
            var4[arg0] = var9.method_242();
            const var10 = var9.method_241(var3![arg0].method_243());
            const var11_2 = var10.field_461;
            const var12 = var10.field_462;
            const var13 = (var10.field_463 as number) - (var11_2 as number);
            const var14 = (var10.field_464 as number) - (var12 as number);
            var8![arg0] = new Array<{ field_461: number; field_462: number; field_463: number; field_464: number }>(var1);
            for (let var15 = 0; var15 < var1; var15++) {
                var8![arg0][var15] = {
                    field_461: (var11_2 as number) + var13 * ((var15 % var6) / var6),
                    field_462: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6),
                    field_463: (var11_2 as number) + var13 * ((var15 % var6) / var6 + 1 / var6),
                    field_464: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6 + 1 / var6)
                };
            }
        }
    };
    if (arg0.field_3160 !== undefined && arg0.field_3161 !== undefined && arg0.field_3162 !== undefined && arg0.field_3163 !== undefined) {
        var6 = arg0.field_3160;
        var7 = arg0.field_3162;
        var2 = arg0.field_3163;
        var1 = var6 * var6;
        for (let var13 = 0; var13 < var1; var13++) {
            const var14: {
                // 780 obf: bootstrap._ege
                getWidth: () => number;

                // 780 obf: bootstrap._egg
                getHeight: () => number;

                // 780 obf: bootstrap._bcn
                getRGBA: () => unknown;

                // 780 obf: bootstrap._fzt
                method_583: () => { top: unknown; field_831: unknown; left: unknown; field_830: unknown };
            } = arg0.field_3161[var13];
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
        var9 = new Array<{ top: unknown; field_831: unknown; left: unknown; field_830: unknown }>(var1);
        for (let var16 = 0; var16 < var1; var16++) {
            const var17: {
                // 780 obf: bootstrap._ege
                getWidth: () => number;

                // 780 obf: bootstrap._egg
                getHeight: () => number;

                // 780 obf: bootstrap._bcn
                getRGBA: () => unknown;

                // 780 obf: bootstrap._fzt
                method_583: () => { top: unknown; field_831: unknown; left: unknown; field_830: unknown };
            } = arg0.field_3161[var16];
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
            const var26 = var17.method_583();
            var9[var16] = {
                top: var26.top,
                field_831: var26.field_831,
                left: var26.left,
                field_830: var26.field_830
            };
        }
        (var3 as
            | {
                  method_933: (arg0: boolean) => unknown;
                  method_240: () => SpriteAtlasManager;
                  method_243: () => unknown;
              }[]
            | Record<
                  number,
                  {
                      method_933: (arg0: boolean) => unknown;
                      method_240: () => SpriteAtlasManager;
                      method_243: () => unknown;
                  }
              >
            | undefined) = {};
        var3![field_5708] = RGBAImage.method_925(var11.buffer as ArrayBuffer, var15, var15, 0) as {
            method_933: (arg0: boolean) => unknown;
            method_240: () => {
                method_242: () => unknown;
                method_241: (arg0: unknown) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
            };
            method_243: () => unknown;
        };
        method_7651(field_5708);
        if (!var2) {
            var11 = undefined;
        }
    } else {
        throw new Error('909 ');
    }
    return var10;
};
