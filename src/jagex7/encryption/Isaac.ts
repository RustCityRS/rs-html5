// 783 obf: bootstrap.bam
export interface Isaac {
    // 783 obf: bootstrap.bam._kmb
    method_543: () => number;

    // 783 obf: bootstrap.bam._kmd
    method_544: () => number;
}

// 783 obf: bootstrap.bam.b
// 783 obf: bootstrap.bam
export const Isaac = (arg0: {
    // 783 obf: bootstrap._kxc
    field_3195: number[];
}) => {
    let method_7615: () => void;

    const var2 = 8;
    const var3 = 1 << var2;
    const var4 = (var3 - 1) << 2;
    let var5 = 0;
    let var6: number[] | null = null;
    let var7: number[] | null = null;
    let var8 = 0;
    let var9 = 0;
    let var10 = 0;

    const var11: Isaac = {
        // 783 obf: bootstrap.bam._kmb
        method_543(): number {
            if (var5 === 0) {
                method_7615();
                var5 = var3;
            }
            return var6![--var5];
        },

        method_544(): number {
            if (var5 === 0) {
                method_7615();
                var5 = var3;
            }
            return var6![var5 - 1];
        }
    };

    const var12 = var11.method_543;

    const var13 = var11.method_544;
    method_7615 = (): void => {
        let var3_2: number;
        var9 = (var9 + ++var10) | 0;
        for (let var1 = 0; var1 < var3; ++var1) {
            const var2_2 = var7![var1];
            if ((var1 & 2) === 0) {
                if ((var1 & 1) === 0) {
                    var8 ^= var8 << 13;
                } else {
                    var8 ^= var8 >>> 6;
                }
            } else if ((var1 & 1) === 0) {
                var8 ^= var8 << 2;
            } else {
                var8 ^= var8 >>> 16;
            }

            var8 = (var8 + var7![(var1 + var3 / 2) & (var3 - 1)]) | 0;
            var7![var1] = var3_2 = (var7![(var2_2 & var4) >> 2] + var8 + var9) | 0;
            var6![var1] = var9 = (var7![((var3_2 >> var2) & var4) >> 2] + var2_2) | 0;
        }
    };
    if (arg0.field_3195 !== undefined) {
        var7 = new Array<number>(var3);
        var6 = new Array<number>(var3);
        for (let var14 = 0; var14 < var3; var14++) {
            var7[var14] = 0;
            var6[var14] = 0;
        }
        for (let var15 = 0; var15 < arg0.field_3195.length; var15++) {
            var6[var15] = arg0.field_3195[var15];
        }

        let var17: number;
        let var18: number;
        let var19: number;
        let var20: number;
        let var21: number;
        let var22: number;
        let var23: number;
        let var16: number = (var17 = var18 = var19 = var20 = var21 = var22 = var23 = -0x61c88647);
        for (let var24 = 0; var24 < 4; ++var24) {
            var16 ^= var17 << 11;
            var19 = (var19 + var16) | 0;
            var17 = (var17 + var18) | 0;
            var17 ^= var18 >>> 2;
            var20 = (var20 + var17) | 0;
            var18 = (var18 + var19) | 0;
            var18 ^= var19 << 8;
            var21 = (var21 + var18) | 0;
            var19 = (var19 + var20) | 0;
            var19 ^= var20 >>> 16;
            var22 = (var22 + var19) | 0;
            var20 = (var20 + var21) | 0;
            var20 ^= var21 << 10;
            var23 = (var23 + var20) | 0;
            var21 = (var21 + var22) | 0;
            var21 ^= var22 >>> 4;
            var16 = (var16 + var21) | 0;
            var22 = (var22 + var23) | 0;
            var22 ^= var23 << 8;
            var17 = (var17 + var22) | 0;
            var23 = (var23 + var16) | 0;
            var23 ^= var16 >>> 9;
            var18 = (var18 + var23) | 0;
            var16 = (var16 + var17) | 0;
        }
        for (let var25 = 0; var25 < var3; var25 += 8) {
            var16 = (var16 + var6[var25]) | 0;
            var17 = (var17 + var6[var25 + 1]) | 0;
            var18 = (var18 + var6[var25 + 2]) | 0;
            var19 = (var19 + var6[var25 + 3]) | 0;
            var20 = (var20 + var6[var25 + 4]) | 0;
            var21 = (var21 + var6[var25 + 5]) | 0;
            var22 = (var22 + var6[var25 + 6]) | 0;
            var23 = (var23 + var6[var25 + 7]) | 0;
            var16 ^= var17 << 11;
            var19 = (var19 + var16) | 0;
            var17 = (var17 + var18) | 0;
            var17 ^= var18 >>> 2;
            var20 = (var20 + var17) | 0;
            var18 = (var18 + var19) | 0;
            var18 ^= var19 << 8;
            var21 = (var21 + var18) | 0;
            var19 = (var19 + var20) | 0;
            var19 ^= var20 >>> 16;
            var22 = (var22 + var19) | 0;
            var20 = (var20 + var21) | 0;
            var20 ^= var21 << 10;
            var23 = (var23 + var20) | 0;
            var21 = (var21 + var22) | 0;
            var21 ^= var22 >>> 4;
            var16 = (var16 + var21) | 0;
            var22 = (var22 + var23) | 0;
            var22 ^= var23 << 8;
            var17 = (var17 + var22) | 0;
            var23 = (var23 + var16) | 0;
            var23 ^= var16 >>> 9;
            var18 = (var18 + var23) | 0;
            var16 = (var16 + var17) | 0;
            var7[var25] = var16;
            var7[var25 + 1] = var17;
            var7[var25 + 2] = var18;
            var7[var25 + 3] = var19;
            var7[var25 + 4] = var20;
            var7[var25 + 5] = var21;
            var7[var25 + 6] = var22;
            var7[var25 + 7] = var23;
        }
        for (let var26 = 0; var26 < var3; var26 += 8) {
            var16 = (var16 + var7[var26]) | 0;
            var17 = (var17 + var7[var26 + 1]) | 0;
            var18 = (var18 + var7[var26 + 2]) | 0;
            var19 = (var19 + var7[var26 + 3]) | 0;
            var20 = (var20 + var7[var26 + 4]) | 0;
            var21 = (var21 + var7[var26 + 5]) | 0;
            var22 = (var22 + var7[var26 + 6]) | 0;
            var23 = (var23 + var7[var26 + 7]) | 0;
            var16 ^= var17 << 11;
            var19 = (var19 + var16) | 0;
            var17 = (var17 + var18) | 0;
            var17 ^= var18 >>> 2;
            var20 = (var20 + var17) | 0;
            var18 = (var18 + var19) | 0;
            var18 ^= var19 << 8;
            var21 = (var21 + var18) | 0;
            var19 = (var19 + var20) | 0;
            var19 ^= var20 >>> 16;
            var22 = (var22 + var19) | 0;
            var20 = (var20 + var21) | 0;
            var20 ^= var21 << 10;
            var23 = (var23 + var20) | 0;
            var21 = (var21 + var22) | 0;
            var21 ^= var22 >>> 4;
            var16 = (var16 + var21) | 0;
            var22 = (var22 + var23) | 0;
            var22 ^= var23 << 8;
            var17 = (var17 + var22) | 0;
            var23 = (var23 + var16) | 0;
            var23 ^= var16 >>> 9;
            var18 = (var18 + var23) | 0;
            var16 = (var16 + var17) | 0;
            var7[var26] = var16;
            var7[var26 + 1] = var17;
            var7[var26 + 2] = var18;
            var7[var26 + 3] = var19;
            var7[var26 + 4] = var20;
            var7[var26 + 5] = var21;
            var7[var26 + 6] = var22;
            var7[var26 + 7] = var23;
        }
        method_7615();
        var5 = var3;
    } else {
        throw new Error('1309 ');
    }
    return var11;
};
