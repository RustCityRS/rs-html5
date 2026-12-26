// 780 obf: bootstrap.bdl.e
// 780 obf: bootstrap.bdl
export class GradientPerlinNoise {
    // 780 obf: bootstrap.bdl.i
    static #field_5397: number[];

    private constructor() {}

    // 780 obf: bootstrap.bdl._ecz
    static method_1990(arg0: number, arg1: number, arg2: number): number[] {
        const var1 = new Array<number>(arg0);
        GradientPerlinNoise.#method_4449();
        for (let var2 = 0; var2 < arg0; var2++) {
            var1[var2] = GradientPerlinNoise.#method_4450((var2 / arg0) * arg2, 0.6, 0.8);
        }
        return var1;
    }

    // 780 obf: bootstrap.bdl._eda
    static method_1991(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 780 obf: bootstrap.bdl.a
    static #method_4449(): void {
        GradientPerlinNoise.#field_5397 = new Array<number>(512);
        for (let var1 = 0; var1 < 255; var1++) {
            GradientPerlinNoise.#field_5397[var1] = var1;
        }
        for (let var2 = 0; var2 < 255; var2++) {
            const var3 = 255 - var2;
            const var4 = Math.floor(Math.random() * var3);
            const var5 = GradientPerlinNoise.#field_5397[var4];
            GradientPerlinNoise.#field_5397[var4] = GradientPerlinNoise.#field_5397[var3];
            GradientPerlinNoise.#field_5397[var3] = GradientPerlinNoise.#field_5397[511 - var2] = var5;
        }
    }

    // 780 obf: bootstrap.bdl.h
    static #method_4450(arg0: number, arg1: number, arg2: number): number {
        const var1 = Math.floor(arg0) & 255;
        const var2 = Math.floor(arg1) & 255;
        const var3 = Math.floor(arg2) & 255;
        arg0 -= Math.floor(arg0);
        arg1 -= Math.floor(arg1);
        arg2 -= Math.floor(arg2);
        const var4 = GradientPerlinNoise.#method_4451(arg0);
        const var5 = GradientPerlinNoise.#method_4451(arg1);
        const var6 = GradientPerlinNoise.#method_4451(arg2);
        const var7 = GradientPerlinNoise.#field_5397[var1] + var2;
        const var8 = GradientPerlinNoise.#field_5397[var7] + var3;
        const var9 = GradientPerlinNoise.#field_5397[var7 + 1] + var3;
        const var10 = GradientPerlinNoise.#field_5397[var1 + 1] + var2;
        const var11 = GradientPerlinNoise.#field_5397[var10] + var3;
        const var12 = GradientPerlinNoise.#field_5397[var10 + 1] + var3;
        return GradientPerlinNoise.#method_4454(
            GradientPerlinNoise.#method_4452(
                var6,
                GradientPerlinNoise.#method_4452(
                    var5,
                    GradientPerlinNoise.#method_4452(
                        var4,
                        GradientPerlinNoise.#method_4453(GradientPerlinNoise.#field_5397[var8], arg0, arg1, arg2),
                        GradientPerlinNoise.#method_4453(GradientPerlinNoise.#field_5397[var11], arg0 - 1, arg1, arg2)
                    ),
                    GradientPerlinNoise.#method_4452(
                        var4,
                        GradientPerlinNoise.#method_4453(GradientPerlinNoise.#field_5397[var9], arg0, arg1 - 1, arg2),
                        GradientPerlinNoise.#method_4453(GradientPerlinNoise.#field_5397[var12], arg0 - 1, arg1 - 1, arg2)
                    )
                ),
                GradientPerlinNoise.#method_4452(
                    var5,
                    GradientPerlinNoise.#method_4452(
                        var4,
                        GradientPerlinNoise.#method_4453(GradientPerlinNoise.#field_5397[var8 + 1], arg0, arg1, arg2 - 1),
                        GradientPerlinNoise.#method_4453(GradientPerlinNoise.#field_5397[var11 + 1], arg0 - 1, arg1, arg2 - 1)
                    ),
                    GradientPerlinNoise.#method_4452(
                        var4,
                        GradientPerlinNoise.#method_4453(GradientPerlinNoise.#field_5397[var9 + 1], arg0, arg1 - 1, arg2 - 1),
                        GradientPerlinNoise.#method_4453(GradientPerlinNoise.#field_5397[var12 + 1], arg0 - 1, arg1 - 1, arg2 - 1)
                    )
                )
            )
        );
    }

    // 780 obf: bootstrap.bdl.d
    static #method_4451(arg0: number): number {
        return arg0 * arg0 * arg0 * (arg0 * (arg0 * 6 - 15) + 10);
    }

    // 780 obf: bootstrap.bdl.f
    static #method_4452(arg0: number, arg1: number, arg2: number): number {
        return arg1 + arg0 * (arg2 - arg1);
    }

    // 780 obf: bootstrap.bdl.j
    static #method_4453(arg0: number, arg1: number, arg2: number, arg3: number): number {
        const var1 = arg0 & 15;
        const var2 = var1 < 8 ? arg1 : arg2;
        const var3 = var1 < 4 ? arg2 : var1 == 12 || var1 == 14 ? arg1 : arg3;
        return ((var1 & 1) == 0 ? var2 : -var2) + ((var1 & 2) == 0 ? var3 : -var3);
    }

    // 780 obf: bootstrap.bdl.c
    static #method_4454(arg0: number): number {
        return (1 + arg0) / 2;
    }
}
