// 858 obf: bootstrap.bdr.h
// 858 obf: bootstrap.bdr
export class GradientPerlinNoise {
    // 858 obf: bootstrap.bdr.j
    static #field_3762: number[];

    private constructor() {}

    // 858 obf: bootstrap.bdr._efd
    static method_1366(arg0: number, arg1: number, arg2: number): number[] {
        const var1 = new Array<number>(arg0);
        GradientPerlinNoise.#method_3460();
        for (let var2 = 0; var2 < arg0; var2++) {
            var1[var2] = GradientPerlinNoise.#method_3461((var2 / arg0) * arg2, 0.6, 0.8);
        }
        return var1;
    }

    // 858 obf: bootstrap.bdr._efe
    static method_1367(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 858 obf: bootstrap.bdr.a
    static #method_3460(): void {
        GradientPerlinNoise.#field_3762 = new Array<number>(512);
        for (let var1 = 0; var1 < 255; var1++) {
            GradientPerlinNoise.#field_3762[var1] = var1;
        }
        for (let var2 = 0; var2 < 255; var2++) {
            const var3 = 255 - var2;
            const var4 = Math.floor(Math.random() * var3);
            const var5 = GradientPerlinNoise.#field_3762[var4];
            GradientPerlinNoise.#field_3762[var4] = GradientPerlinNoise.#field_3762[var3];
            GradientPerlinNoise.#field_3762[var3] = GradientPerlinNoise.#field_3762[511 - var2] = var5;
        }
    }

    // 858 obf: bootstrap.bdr.i
    static #method_3461(arg0: number, arg1: number, arg2: number): number {
        const var1 = Math.floor(arg0) & 255;
        const var2 = Math.floor(arg1) & 255;
        const var3 = Math.floor(arg2) & 255;
        arg0 -= Math.floor(arg0);
        arg1 -= Math.floor(arg1);
        arg2 -= Math.floor(arg2);
        const var4 = GradientPerlinNoise.#method_3462(arg0);
        const var5 = GradientPerlinNoise.#method_3462(arg1);
        const var6 = GradientPerlinNoise.#method_3462(arg2);
        const var7 = GradientPerlinNoise.#field_3762[var1] + var2;
        const var8 = GradientPerlinNoise.#field_3762[var7] + var3;
        const var9 = GradientPerlinNoise.#field_3762[var7 + 1] + var3;
        const var10 = GradientPerlinNoise.#field_3762[var1 + 1] + var2;
        const var11 = GradientPerlinNoise.#field_3762[var10] + var3;
        const var12 = GradientPerlinNoise.#field_3762[var10 + 1] + var3;
        return GradientPerlinNoise.#method_3465(
            GradientPerlinNoise.#method_3463(
                var6,
                GradientPerlinNoise.#method_3463(
                    var5,
                    GradientPerlinNoise.#method_3463(
                        var4,
                        GradientPerlinNoise.#method_3464(GradientPerlinNoise.#field_3762[var8], arg0, arg1, arg2),
                        GradientPerlinNoise.#method_3464(GradientPerlinNoise.#field_3762[var11], arg0 - 1, arg1, arg2)
                    ),
                    GradientPerlinNoise.#method_3463(
                        var4,
                        GradientPerlinNoise.#method_3464(GradientPerlinNoise.#field_3762[var9], arg0, arg1 - 1, arg2),
                        GradientPerlinNoise.#method_3464(GradientPerlinNoise.#field_3762[var12], arg0 - 1, arg1 - 1, arg2)
                    )
                ),
                GradientPerlinNoise.#method_3463(
                    var5,
                    GradientPerlinNoise.#method_3463(
                        var4,
                        GradientPerlinNoise.#method_3464(GradientPerlinNoise.#field_3762[var8 + 1], arg0, arg1, arg2 - 1),
                        GradientPerlinNoise.#method_3464(GradientPerlinNoise.#field_3762[var11 + 1], arg0 - 1, arg1, arg2 - 1)
                    ),
                    GradientPerlinNoise.#method_3463(
                        var4,
                        GradientPerlinNoise.#method_3464(GradientPerlinNoise.#field_3762[var9 + 1], arg0, arg1 - 1, arg2 - 1),
                        GradientPerlinNoise.#method_3464(GradientPerlinNoise.#field_3762[var12 + 1], arg0 - 1, arg1 - 1, arg2 - 1)
                    )
                )
            )
        );
    }

    // 858 obf: bootstrap.bdr.d
    static #method_3462(arg0: number): number {
        return arg0 * arg0 * arg0 * (arg0 * (arg0 * 6 - 15) + 10);
    }

    // 858 obf: bootstrap.bdr.b
    static #method_3463(arg0: number, arg1: number, arg2: number): number {
        return arg1 + arg0 * (arg2 - arg1);
    }

    // 858 obf: bootstrap.bdr.k
    static #method_3464(arg0: number, arg1: number, arg2: number, arg3: number): number {
        const var1 = arg0 & 15;
        const var2 = var1 < 8 ? arg1 : arg2;
        const var3 = var1 < 4 ? arg2 : var1 == 12 || var1 == 14 ? arg1 : arg3;
        return ((var1 & 1) == 0 ? var2 : -var2) + ((var1 & 2) == 0 ? var3 : -var3);
    }

    // 858 obf: bootstrap.bdr.c
    static #method_3465(arg0: number): number {
        return (1 + arg0) / 2;
    }
}
