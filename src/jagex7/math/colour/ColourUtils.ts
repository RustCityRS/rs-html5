// 789 obf: bootstrap.bth.d
// 789 obf: bootstrap.bth
export class ColourUtils {
    // 789 obf: bootstrap.bth.c
    static #field_4339: Uint32Array | null = null;

    // 789 obf: bootstrap.bth.f
    static #method_3985(): void {
        let var1: number;

        ColourUtils.#field_4339 = new Uint32Array(65536);
        const var2 = 0.7 + (Math.random() * 0.03 - 0.015);
        for (let var3 = 0; var3 < 65536; var3++) {
            const var4 = ((var3 >> 10) & 63) / 64 + 1 / 128;
            const var5 = ((var3 >> 7) & 7) / 8 + 1 / 16;
            const var6 = (var3 & 127) / 128;
            let var7 = var6;
            let var8 = var6;
            let var9 = var6;
            if (var5 != 0) {
                if (var6 < 0.5) {
                    var1 = var6 * (1 + var5);
                } else {
                    var1 = var6 + var5 - var6 * var5;
                }
                const var10 = 2 * var6 - var1;
                let var11 = var4 + 1 / 3;
                if (var11 > 1) {
                    var11 -= 1;
                }
                const var12 = var4;
                let var13 = var4 - 1 / 3;
                if (var13 < 0) {
                    var13 += 1;
                }
                if (6 * var11 < 1) {
                    var7 = var10 + (var1 - var10) * 6 * var11;
                } else if (2 * var11 < 1) {
                    var7 = var1;
                } else if (3 * var11 < 2) {
                    var7 = var10 + (var1 - var10) * (2 / 3 - var11) * 6;
                } else {
                    var7 = var10;
                }

                if (6 * var12 < 1) {
                    var8 = var10 + (var1 - var10) * 6 * var12;
                } else if (2 * var12 < 1) {
                    var8 = var1;
                } else if (3 * var12 < 2) {
                    var8 = var10 + (var1 - var10) * (2 / 3 - var12) * 6;
                } else {
                    var8 = var10;
                }

                if (6 * var13 < 1) {
                    var9 = var10 + (var1 - var10) * 6 * var13;
                } else if (2 * var13 < 1) {
                    var9 = var1;
                } else if (3 * var13 < 2) {
                    var9 = var10 + (var1 - var10) * (2 / 3 - var13) * 6;
                } else {
                    var9 = var10;
                }
            }
            var7 = Math.pow(var7, var2);
            var8 = Math.pow(var8, var2);
            var9 = Math.pow(var9, var2);
            const var14 = Math.floor(var7 * 256);
            const var15 = Math.floor(var8 * 256);
            const var16 = Math.floor(var9 * 256);
            const var17 = (var14 << 16) + (var15 << 8) + var16;
            ColourUtils.#field_4339[var3] = var17 & 0xffffff;
        }
    }

    private constructor() {}

    // 789 obf: bootstrap.bth._hma
    static method_109(arg0: number): number {
        if (ColourUtils.#field_4339 === null) {
            ColourUtils.#method_3985();
        }
        return ColourUtils.#field_4339![arg0];
    }

    // 789 obf: bootstrap.bth._hmb
    static method_110(arg0: number): number {
        const var1 = ((arg0 >> 16) & 255) / 256;
        const var2 = ((arg0 >> 8) & 255) / 256;
        const var3 = (arg0 & 255) / 256;
        let var4 = var1;
        if (var2 < var4) {
            var4 = var2;
        }
        if (var3 < var4) {
            var4 = var3;
        }
        let var5 = var1;
        if (var2 > var5) {
            var5 = var2;
        }
        if (var3 > var5) {
            var5 = var3;
        }
        let var6 = 0;
        let var7 = 0;
        let var8 = (var4 + var5) / 2;
        if (var4 !== var5) {
            if (var8 < 0.5) {
                var7 = (var5 - var4) / (var5 + var4);
            }
            if (var8 >= 0.5) {
                var7 = (var5 - var4) / (2 - var5 - var4);
            }
            if (var1 === var5) {
                var6 = (var2 - var3) / (var5 - var4);
            } else if (var2 === var5) {
                var6 = 2 + (var3 - var1) / (var5 - var4);
            } else if (var3 === var5) {
                var6 = 4 + (var1 - var2) / (var5 - var4);
            }
        }
        var6 /= 6;
        let var9 = Math.floor(var6 * 256);
        let var10 = Math.floor(var7 * 256);
        let var11 = Math.floor(var8 * 256);
        if (var10 < 0) {
            var10 = 0;
        } else if (var10 > 255) {
            var10 = 255;
        }

        if (var11 < 0) {
            var11 = 0;
        } else if (var11 > 255) {
            var11 = 255;
        }

        if (var11 > 243) {
            var10 >>= 4;
        } else if (var11 > 217) {
            var10 >>= 3;
        } else if (var11 > 192) {
            var10 >>= 2;
        } else if (var11 > 179) {
            var10 >>= 1;
        }

        return (((var9 & 255) >> 2) << 10) + ((var10 >> 5) << 7) + (var11 >> 1);
    }

    // 789 obf: bootstrap.bth._hmd
    static method_111(arg0: number, arg1: number, arg2: number): number {
        return (arg0 << 10) | (arg1 << 7) | arg2;
    }

    // 789 obf: bootstrap.bth._hmg
    static method_112(arg0: number, arg1: number, arg2: number, arg3: number): number {
        if (arg2 !== 0) {
            let var1: number;
            if (arg1 < 0) {
                var1 = 0;
            } else if (arg1 > 127) {
                var1 = 0xffffff;
            } else {
                var1 = 131586 * arg1;
            }

            if (arg2 === 256) {
                arg0 = var1;
            } else {
                const var2 = arg2;
                const var3 = 256 - arg2;
                arg0 =
                    ((((var1 & 0xff00ff) * var2 + (arg0 & 0xff00ff) * var3) & 0xff00ff00) +
                        (((var1 & 65280) * var2 + (arg0 & 65280) * var3) & 0xff0000)) >>
                    8;
            }
        }
        if (arg3 !== 0) {
            arg3 += 256;
            let var4 = ((arg0 & 0xff0000) >> 16) * arg3;
            if (var4 > 65535) {
                var4 = 65535;
            }
            let var5 = ((arg0 & 65280) >> 8) * arg3;
            if (var5 > 65535) {
                var5 = 65535;
            }
            let var6 = (arg0 & 255) * arg3;
            if (var6 > 65535) {
                var6 = 65535;
            }
            arg0 = ((var4 << 8) & 0xff0000) + (var5 & 65280) + (var6 >> 8);
        }
        return arg0;
    }

    // 789 obf: bootstrap.bth._hmh
    static method_113(arg0: number, arg1: number, arg2: number): number {
        const var1 = (arg0 & 0xff000000) >> 24;
        const var2 = (var1 + (((arg1 & 0xff000000) >> 24) - var1) * arg2) & 255;
        const var3 = (arg0 & 0xff0000) >> 16;
        const var4 = (var3 + (((arg1 & 0xff0000) >> 16) - var3) * arg2) & 255;
        const var5 = (arg0 & 65280) >> 8;
        const var6 = (var5 + (((arg1 & 65280) >> 8) - var5) * arg2) & 255;
        const var7 = arg0 & 255;
        const var8 = (var7 + ((arg1 & 255) - var7) * arg2) & 255;
        return (var2 << 24) | (var4 << 16) | (var6 << 8) | var8;
    }
}
