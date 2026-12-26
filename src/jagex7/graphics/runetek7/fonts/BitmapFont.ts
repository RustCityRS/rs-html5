import type { SpriteAtlasManager } from '../materials/sprites/SpriteAtlasManager';
import type { class_14 } from '../../../unidentified/class_14';
import { RGBAImage } from '../../../image/RGBAImage';

// 854 obf: bootstrap.tc
export interface BitmapFont {
    // 854 obf: bootstrap.tc._iwi
    method_1322: (arg0: number) => unknown;

    // 854 obf: bootstrap.tc._iwj
    method_1321: () => number;

    // 854 obf: bootstrap.tc._yu
    method_1320: () => {} | null;

    // 854 obf: bootstrap.tc._iwk
    method_1323: (arg0: number, arg1: number) => { field_570: number; field_571: number; field_572: number; field_573: number };

    // 854 obf: bootstrap.tc._iwm
    method_1324: (arg0: number) => { top: unknown; field_685: unknown; left: unknown; field_684: unknown };
}

// 854 obf: bootstrap.tc.a
const field_5733 = 0xffffffff;

// 854 obf: bootstrap.tc.b
// 854 obf: bootstrap.tc
export const BitmapFont = (arg0: {
    // 854 obf: bootstrap._inf
    field_2316: number;
    // 854 obf: bootstrap._inh
    field_2317: {
        getWidth: () => number;
        getHeight: () => number;
        getRGBA: () => unknown;
        method_548: () => { top: unknown; field_685: unknown; left: unknown; field_684: unknown };
    }[];
    // 854 obf: bootstrap._inj
    field_2318: class_14;
    // 854 obf: bootstrap._ink
    field_2319: boolean;
}) => {
    let var1: number;

    let var2 = false;
    let var3:
        | {
              method_588: (arg0: boolean) => unknown;
              method_586: () => {
                  method_558: () => unknown;
                  method_564: (arg0: unknown) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
              };
              method_571: () => unknown;
          }[]
        | undefined = undefined;
    const var4: Record<number, unknown> = {};

    let var5 = -1;

    let var6 = -1;
    let var7: class_14 | null = null;

    let var8: { field_570: number; field_571: number; field_572: number; field_573: number }[][] | null = null;

    let var9: { top: unknown; field_685: unknown; left: unknown; field_684: unknown }[] | null = null;
    const var10: BitmapFont = {
        // 854 obf: bootstrap.tc._iwi
        method_1322(arg0: number) {
            if (!var2) {
                arg0 = field_5733;
            }
            method_7835(arg0);
            if (var4[arg0] === undefined) {
                return null;
            } else {
                return var4[arg0];
            }
        },

        // 854 obf: bootstrap.tc._iwj
        method_1321(): number {
            return var5;
        },

        // 854 obf: bootstrap.tc._yu
        method_1320() {
            return var7;
        },

        // 854 obf: bootstrap.tc._iwk
        method_1323(arg0: number, arg1: number) {
            if (!var2) {
                arg0 = field_5733;
            }
            return var8![arg0][arg1];
        },

        // 854 obf: bootstrap.tc._iwm
        method_1324(arg0: number) {
            return var9![arg0];
        }
    };
    let var11: Uint32Array | undefined;
    const method_7835 = (arg0: number): void => {
        if (!var2) {
            arg0 = field_5733;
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
            var3![arg0] = RGBAImage.method_580(var2_2.buffer, var1_2, var1_2, 0) as {
                method_588: (arg0: boolean) => unknown;
                method_586: () => {
                    method_558: () => unknown;
                    method_564: (arg0: unknown) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                };
                method_571: () => unknown;
            };
        }
        if (var3![arg0].method_588(true)) {
            const var9 = var3![arg0].method_586();
            var4[arg0] = var9.method_558();
            const var10 = var9.method_564(var3![arg0].method_571());
            const var11_2 = var10.field_570;
            const var12 = var10.field_571;
            const var13 = (var10.field_572 as number) - (var11_2 as number);
            const var14 = (var10.field_573 as number) - (var12 as number);
            var8![arg0] = new Array<{ field_570: number; field_571: number; field_572: number; field_573: number }>(var1);
            for (let var15 = 0; var15 < var1; var15++) {
                var8![arg0][var15] = {
                    field_570: (var11_2 as number) + var13 * ((var15 % var6) / var6),
                    field_571: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6),
                    field_572: (var11_2 as number) + var13 * ((var15 % var6) / var6 + 1 / var6),
                    field_573: (var12 as number) + var14 * (Math.floor((var1 - var15 - 1) / var6) / var6 + 1 / var6)
                };
            }
        }
    };
    if (arg0.field_2316 !== undefined && arg0.field_2317 !== undefined && arg0.field_2318 !== undefined && arg0.field_2319 !== undefined) {
        var6 = arg0.field_2316;
        var7 = arg0.field_2318;
        var2 = arg0.field_2319;
        var1 = var6 * var6;
        for (let var13 = 0; var13 < var1; var13++) {
            const var14: {
                // 854 obf: bootstrap._eil
                getWidth: () => number;

                // 854 obf: bootstrap._eim
                getHeight: () => number;

                // 854 obf: bootstrap._bcl
                getRGBA: () => unknown;

                // 854 obf: bootstrap._gdz
                method_548: () => { top: unknown; field_685: unknown; left: unknown; field_684: unknown };
            } = arg0.field_2317[var13];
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
        var9 = new Array<{ top: unknown; field_685: unknown; left: unknown; field_684: unknown }>(var1);
        for (let var16 = 0; var16 < var1; var16++) {
            const var17: {
                // 854 obf: bootstrap._eil
                getWidth: () => number;

                // 854 obf: bootstrap._eim
                getHeight: () => number;

                // 854 obf: bootstrap._bcl
                getRGBA: () => unknown;

                // 854 obf: bootstrap._gdz
                method_548: () => { top: unknown; field_685: unknown; left: unknown; field_684: unknown };
            } = arg0.field_2317[var16];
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
            const var26 = var17.method_548();
            var9[var16] = {
                top: var26.top,
                field_685: var26.field_685,
                left: var26.left,
                field_684: var26.field_684
            };
        }
        (var3 as
            | {
                  method_588: (arg0: boolean) => unknown;
                  method_586: () => SpriteAtlasManager;
                  method_571: () => unknown;
              }[]
            | Record<
                  number,
                  {
                      method_588: (arg0: boolean) => unknown;
                      method_586: () => SpriteAtlasManager;
                      method_571: () => unknown;
                  }
              >
            | undefined) = {};
        var3![field_5733] = RGBAImage.method_580(var11.buffer as ArrayBuffer, var15, var15, 0) as {
            method_588: (arg0: boolean) => unknown;
            method_586: () => {
                method_558: () => unknown;
                method_564: (arg0: unknown) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
            };
            method_571: () => unknown;
        };
        method_7835(field_5733);
        if (!var2) {
            var11 = undefined;
        }
    } else {
        throw new Error('1295 ');
    }
    return var10;
};
