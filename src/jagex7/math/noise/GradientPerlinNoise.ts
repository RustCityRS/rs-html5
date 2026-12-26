// 855 obf: bootstrap.btt.g
// 855 obf: bootstrap.btt
export class GradientPerlinNoise {
    // 855 obf: bootstrap.btt.j
    static #field_5840: number[];

    private constructor() {}

    // 855 obf: bootstrap.btt._eeo
    static method_2535(arg0: number, arg1: number, arg2: number): number[] {
        const var1 = new Array<number>(arg0);
        GradientPerlinNoise.#method_4755();
        for (let var2 = 0; var2 < arg0; var2++) {
            var1[var2] = GradientPerlinNoise.#method_4756((var2 / arg0) * arg2, 0.6, 0.8);
        }
        return var1;
    }

    // 855 obf: bootstrap.btt._eep
    static method_2536(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 855 obf: bootstrap.btt.a
    static #method_4755(): void {
        GradientPerlinNoise.#field_5840 = new Array<number>(512);
        for (let var1 = 0; var1 < 255; var1++) {
            GradientPerlinNoise.#field_5840[var1] = var1;
        }
        for (let var2 = 0; var2 < 255; var2++) {
            const var3 = 255 - var2;
            const var4 = Math.floor(Math.random() * var3);
            const var5 = GradientPerlinNoise.#field_5840[var4];
            GradientPerlinNoise.#field_5840[var4] = GradientPerlinNoise.#field_5840[var3];
            GradientPerlinNoise.#field_5840[var3] = GradientPerlinNoise.#field_5840[511 - var2] = var5;
        }
    }

    // 855 obf: bootstrap.btt.h
    static #method_4756(arg0: number, arg1: number, arg2: number): number {
        const var1 = Math.floor(arg0) & 255;
        const var2 = Math.floor(arg1) & 255;
        const var3 = Math.floor(arg2) & 255;
        arg0 -= Math.floor(arg0);
        arg1 -= Math.floor(arg1);
        arg2 -= Math.floor(arg2);
        const var4 = GradientPerlinNoise.#method_4757(arg0);
        const var5 = GradientPerlinNoise.#method_4757(arg1);
        const var6 = GradientPerlinNoise.#method_4757(arg2);
        const var7 = GradientPerlinNoise.#field_5840[var1] + var2;
        const var8 = GradientPerlinNoise.#field_5840[var7] + var3;
        const var9 = GradientPerlinNoise.#field_5840[var7 + 1] + var3;
        const var10 = GradientPerlinNoise.#field_5840[var1 + 1] + var2;
        const var11 = GradientPerlinNoise.#field_5840[var10] + var3;
        const var12 = GradientPerlinNoise.#field_5840[var10 + 1] + var3;
        return GradientPerlinNoise.#method_4760(
            GradientPerlinNoise.#method_4758(
                var6,
                GradientPerlinNoise.#method_4758(
                    var5,
                    GradientPerlinNoise.#method_4758(
                        var4,
                        GradientPerlinNoise.#method_4759(GradientPerlinNoise.#field_5840[var8], arg0, arg1, arg2),
                        GradientPerlinNoise.#method_4759(GradientPerlinNoise.#field_5840[var11], arg0 - 1, arg1, arg2)
                    ),
                    GradientPerlinNoise.#method_4758(
                        var4,
                        GradientPerlinNoise.#method_4759(GradientPerlinNoise.#field_5840[var9], arg0, arg1 - 1, arg2),
                        GradientPerlinNoise.#method_4759(GradientPerlinNoise.#field_5840[var12], arg0 - 1, arg1 - 1, arg2)
                    )
                ),
                GradientPerlinNoise.#method_4758(
                    var5,
                    GradientPerlinNoise.#method_4758(
                        var4,
                        GradientPerlinNoise.#method_4759(GradientPerlinNoise.#field_5840[var8 + 1], arg0, arg1, arg2 - 1),
                        GradientPerlinNoise.#method_4759(GradientPerlinNoise.#field_5840[var11 + 1], arg0 - 1, arg1, arg2 - 1)
                    ),
                    GradientPerlinNoise.#method_4758(
                        var4,
                        GradientPerlinNoise.#method_4759(GradientPerlinNoise.#field_5840[var9 + 1], arg0, arg1 - 1, arg2 - 1),
                        GradientPerlinNoise.#method_4759(GradientPerlinNoise.#field_5840[var12 + 1], arg0 - 1, arg1 - 1, arg2 - 1)
                    )
                )
            )
        );
    }

    // 855 obf: bootstrap.btt.e
    static #method_4757(arg0: number): number {
        return arg0 * arg0 * arg0 * (arg0 * (arg0 * 6 - 15) + 10);
    }

    // 855 obf: bootstrap.btt.i
    static #method_4758(arg0: number, arg1: number, arg2: number): number {
        return arg1 + arg0 * (arg2 - arg1);
    }

    // 855 obf: bootstrap.btt.k
    static #method_4759(arg0: number, arg1: number, arg2: number, arg3: number): number {
        const var1 = arg0 & 15;
        const var2 = var1 < 8 ? arg1 : arg2;
        const var3 = var1 < 4 ? arg2 : var1 == 12 || var1 == 14 ? arg1 : arg3;
        return ((var1 & 1) == 0 ? var2 : -var2) + ((var1 & 2) == 0 ? var3 : -var3);
    }

    // 855 obf: bootstrap.btt.d
    static #method_4760(arg0: number): number {
        return (1 + arg0) / 2;
    }
}
