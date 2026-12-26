// 783 obf: bootstrap.cav.e
// 783 obf: bootstrap.cav
export class GradientPerlinNoise {
    // 783 obf: bootstrap.cav.h
    static #field_5854: number[];

    private constructor() {}

    // 783 obf: bootstrap.cav._eck
    static method_2947(arg0: number, arg1: number, arg2: number): number[] {
        const var1 = new Array<number>(arg0);
        GradientPerlinNoise.#method_4649();
        for (let var2 = 0; var2 < arg0; var2++) {
            var1[var2] = GradientPerlinNoise.#method_4650((var2 / arg0) * arg2, 0.6, 0.8);
        }
        return var1;
    }

    // 783 obf: bootstrap.cav._ecm
    static method_2948(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 783 obf: bootstrap.cav.a
    static #method_4649(): void {
        GradientPerlinNoise.#field_5854 = new Array<number>(512);
        for (let var1 = 0; var1 < 255; var1++) {
            GradientPerlinNoise.#field_5854[var1] = var1;
        }
        for (let var2 = 0; var2 < 255; var2++) {
            const var3 = 255 - var2;
            const var4 = Math.floor(Math.random() * var3);
            const var5 = GradientPerlinNoise.#field_5854[var4];
            GradientPerlinNoise.#field_5854[var4] = GradientPerlinNoise.#field_5854[var3];
            GradientPerlinNoise.#field_5854[var3] = GradientPerlinNoise.#field_5854[511 - var2] = var5;
        }
    }

    // 783 obf: bootstrap.cav.g
    static #method_4650(arg0: number, arg1: number, arg2: number): number {
        const var1 = Math.floor(arg0) & 255;
        const var2 = Math.floor(arg1) & 255;
        const var3 = Math.floor(arg2) & 255;
        arg0 -= Math.floor(arg0);
        arg1 -= Math.floor(arg1);
        arg2 -= Math.floor(arg2);
        const var4 = GradientPerlinNoise.#method_4651(arg0);
        const var5 = GradientPerlinNoise.#method_4651(arg1);
        const var6 = GradientPerlinNoise.#method_4651(arg2);
        const var7 = GradientPerlinNoise.#field_5854[var1] + var2;
        const var8 = GradientPerlinNoise.#field_5854[var7] + var3;
        const var9 = GradientPerlinNoise.#field_5854[var7 + 1] + var3;
        const var10 = GradientPerlinNoise.#field_5854[var1 + 1] + var2;
        const var11 = GradientPerlinNoise.#field_5854[var10] + var3;
        const var12 = GradientPerlinNoise.#field_5854[var10 + 1] + var3;
        return GradientPerlinNoise.#method_4654(
            GradientPerlinNoise.#method_4652(
                var6,
                GradientPerlinNoise.#method_4652(
                    var5,
                    GradientPerlinNoise.#method_4652(
                        var4,
                        GradientPerlinNoise.#method_4653(GradientPerlinNoise.#field_5854[var8], arg0, arg1, arg2),
                        GradientPerlinNoise.#method_4653(GradientPerlinNoise.#field_5854[var11], arg0 - 1, arg1, arg2)
                    ),
                    GradientPerlinNoise.#method_4652(
                        var4,
                        GradientPerlinNoise.#method_4653(GradientPerlinNoise.#field_5854[var9], arg0, arg1 - 1, arg2),
                        GradientPerlinNoise.#method_4653(GradientPerlinNoise.#field_5854[var12], arg0 - 1, arg1 - 1, arg2)
                    )
                ),
                GradientPerlinNoise.#method_4652(
                    var5,
                    GradientPerlinNoise.#method_4652(
                        var4,
                        GradientPerlinNoise.#method_4653(GradientPerlinNoise.#field_5854[var8 + 1], arg0, arg1, arg2 - 1),
                        GradientPerlinNoise.#method_4653(GradientPerlinNoise.#field_5854[var11 + 1], arg0 - 1, arg1, arg2 - 1)
                    ),
                    GradientPerlinNoise.#method_4652(
                        var4,
                        GradientPerlinNoise.#method_4653(GradientPerlinNoise.#field_5854[var9 + 1], arg0, arg1 - 1, arg2 - 1),
                        GradientPerlinNoise.#method_4653(GradientPerlinNoise.#field_5854[var12 + 1], arg0 - 1, arg1 - 1, arg2 - 1)
                    )
                )
            )
        );
    }

    // 783 obf: bootstrap.cav.d
    static #method_4651(arg0: number): number {
        return arg0 * arg0 * arg0 * (arg0 * (arg0 * 6 - 15) + 10);
    }

    // 783 obf: bootstrap.cav.f
    static #method_4652(arg0: number, arg1: number, arg2: number): number {
        return arg1 + arg0 * (arg2 - arg1);
    }

    // 783 obf: bootstrap.cav.i
    static #method_4653(arg0: number, arg1: number, arg2: number, arg3: number): number {
        const var1 = arg0 & 15;
        const var2 = var1 < 8 ? arg1 : arg2;
        const var3 = var1 < 4 ? arg2 : var1 == 12 || var1 == 14 ? arg1 : arg3;
        return ((var1 & 1) == 0 ? var2 : -var2) + ((var1 & 2) == 0 ? var3 : -var3);
    }

    // 783 obf: bootstrap.cav.c
    static #method_4654(arg0: number): number {
        return (1 + arg0) / 2;
    }
}
