import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_21 } from '../../../unidentified/class_21';
import { RGBAImage } from '../../../image/RGBAImage';

// 822 obf: bootstrap.bxx
export interface BitmapFont {
    // 822 obf: bootstrap.bxx._isx
    method_766: (arg0: number) => unknown;

    // 822 obf: bootstrap.bxx._isz
    method_765: () => number;

    // 822 obf: bootstrap.bxx._yn
    method_763: () => {} | null;

    // 822 obf: bootstrap.bxx._ita
    method_767: (arg0: number, arg1: number) => { field_534: number; field_535: number; field_536: number; field_537: number };

    // 822 obf: bootstrap.bxx._itb
    method_768: (arg0: number) => { top: unknown; field_610: unknown; left: unknown; field_609: unknown };
}

// 822 obf: bootstrap.bxx.a
const field_5851 = 0xffffffff;

// 822 obf: bootstrap.bxx.b
// 822 obf: bootstrap.bxx
export const BitmapFont = (arg0: {
    // 822 obf: bootstrap._ijm
    field_2914: number;
    // 822 obf: bootstrap._ijn
    field_2915: {
        getWidth: () => number;
        getHeight: () => number;
        getRGBA: () => unknown;
        method_488: () => { top: unknown; field_610: unknown; left: unknown; field_609: unknown };
    }[];
    // 822 obf: bootstrap._ijo
    field_2916: class_21;
    // 822 obf: bootstrap._ijp
    field_2917: boolean;
}) => {
    let var1: number;

    let var2 = false;
    let var3:
        | {
              method_571: (arg0: boolean) => unknown;
              method_569: () => {
                  method_180: () => unknown;
                  method_403: (arg0: unknown) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
              };
              method_554: () => unknown;
          }[]
        | undefined = undefined;
    const var4: Record<number, unknown> = {};

    let var5 = -1;

    let var6 = -1;
    let var7: class_21 | null = null;

    let var8: { field_534: number; field_535: number; field_536: number; field_537: number }[][] | null = null;

    let var9: { top: unknown; field_610: unknown; left: unknown; field_609: unknown }[] | null = null;
    const var10: BitmapFont = {
        // 822 obf: bootstrap.bxx._isx
        method_766(arg0: number) {
            if (!var2) {
                arg0 = field_5851;
            }
            method_7872(arg0);
            if (var4[arg0] === undefined) {
                return null;
            } else {
                return var4[arg0];
            }
        },

        // 822 obf: bootstrap.bxx._isz
        method_765(): number {
            return var5;
        },

        // 822 obf: bootstrap.bxx._yn
        method_763() {
            return var7;
        },

        // 822 obf: bootstrap.bxx._ita
        method_767(arg0: number, arg1: number) {
            if (!var2) {
                arg0 = field_5851;
            }
            return var8![arg0][arg1];
        },

        // 822 obf: bootstrap.bxx._itb
        method_768(arg0: number) {
            return var9![arg0];
        }
    };
    let var11: Uint32Array | undefined;
    const method_7872 = (arg0: number): void => {
        if (!var2) {
            arg0 = field_5851;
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
            var3![arg0] = RGBAImage.method_563(var2_2.buffer, var1_2, var1_2, 0) as {
                method_571: (arg0: boolean) => unknown;
                method_569: () => {
                    method_180: () => unknown;
                    method_403: (arg0: unknown) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                };
                method_554: () => unknown;
            };
        }
        if (var3![arg0].method_571(true)) {
            const var9 = var3![arg0].method_569();
            var4[arg0] = var9.method_180();
            const var10 = var9.method_403(var3![arg0].method_554());
            const var11_2 = var10.field_534;
            const var12 = var10.field_535;
            const var13 = (var10.field_536 as number) - (var11_2 as number);
            const var14 = (var10.field_537 as number) - (var12 as number);
            var8![arg0] = new Array<{ field_534: number; field_535: number; field_536: number; field_537: number }>(var1);
            for (let var15 = 0; var15 < var1; var15++) {
                var8![arg0][var15] = {
                    field_534: (var11_2 as number) + var13 * ((var15 % var6) / var6),
                    field_535: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6),
                    field_536: (var11_2 as number) + var13 * ((var15 % var6) / var6 + 1 / var6),
                    field_537: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6 + 1 / var6)
                };
            }
        }
    };
    if (arg0.field_2914 !== undefined && arg0.field_2915 !== undefined && arg0.field_2916 !== undefined && arg0.field_2917 !== undefined) {
        var6 = arg0.field_2914;
        var7 = arg0.field_2916;
        var2 = arg0.field_2917;
        var1 = var6 * var6;
        for (let var13 = 0; var13 < var1; var13++) {
            const var14: {
                // 822 obf: bootstrap._eku
                getWidth: () => number;

                // 822 obf: bootstrap._ekw
                getHeight: () => number;

                // 822 obf: bootstrap._bcs
                getRGBA: () => unknown;

                // 822 obf: bootstrap._gfh
                method_488: () => { top: unknown; field_610: unknown; left: unknown; field_609: unknown };
            } = arg0.field_2915[var13];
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
        var9 = new Array<{ top: unknown; field_610: unknown; left: unknown; field_609: unknown }>(var1);
        for (let var16 = 0; var16 < var1; var16++) {
            const var17: {
                // 822 obf: bootstrap._eku
                getWidth: () => number;

                // 822 obf: bootstrap._ekw
                getHeight: () => number;

                // 822 obf: bootstrap._bcs
                getRGBA: () => unknown;

                // 822 obf: bootstrap._gfh
                method_488: () => { top: unknown; field_610: unknown; left: unknown; field_609: unknown };
            } = arg0.field_2915[var16];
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
            const var26 = var17.method_488();
            var9[var16] = {
                top: var26.top,
                field_610: var26.field_610,
                left: var26.left,
                field_609: var26.field_609
            };
        }
        (var3 as
            | {
                  method_571: (arg0: boolean) => unknown;
                  method_569: () => SpriteAtlasManager;
                  method_554: () => unknown;
              }[]
            | Record<
                  number,
                  {
                      method_571: (arg0: boolean) => unknown;
                      method_569: () => SpriteAtlasManager;
                      method_554: () => unknown;
                  }
              >
            | undefined) = {};
        var3![field_5851] = RGBAImage.method_563(var11.buffer as ArrayBuffer, var15, var15, 0) as {
            method_571: (arg0: boolean) => unknown;
            method_569: () => {
                method_180: () => unknown;
                method_403: (arg0: unknown) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
            };
            method_554: () => unknown;
        };
        method_7872(field_5851);
        if (!var2) {
            var11 = undefined;
        }
    } else {
        throw new Error('1031 ');
    }
    return var10;
};
