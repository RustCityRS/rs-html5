import { class_113 } from './class_113';

// 780 obf: bootstrap.bmk.b
// 780 obf: bootstrap.bmk
export class class_54 {
    private constructor() {}

    // 780 obf: bootstrap.bmk.load
    static load(arg0: {
        // 780 obf: bootstrap._itl
        g1: () => number;

        // 780 obf: bootstrap._itm
        method_70: () => number;
    }): class_113 {
        const var1 = arg0.g1();
        if (var1 !== 0) {
            throw new Error('1129 ' + var1);
        }
        const var2 = arg0.g1() === 1;
        const var3 = new Array<number>(256);
        for (let var4 = 0; var4 < 256; var4++) {
            var3[var4] = arg0.g1();
        }
        let var5: number;
        let var6: number[][] | null = null;
        if (var2) {
            const var7 = new Array<number>(256);
            const var8 = new Array<number>(256);
            for (let var9 = 0; var9 < 256; var9++) {
                var7[var9] = arg0.g1();
            }
            for (let var10 = 0; var10 < 256; var10++) {
                var8[var10] = arg0.g1();
            }
            const var11 = new Array<number[]>(256);
            for (let var12 = 0; var12 < 256; var12++) {
                var11[var12] = new Array<number>(var7[var12]);
                let var13 = 0;
                for (let var14 = 0; var14 < var11[var12].length; var14++) {
                    var13 += arg0.method_70();
                    var11[var12][var14] = var13;
                }
            }
            const var15 = new Array<number[]>(256);
            for (let var16 = 0; var16 < 256; var16++) {
                var15[var16] = new Array<number>(var7[var16]);
                let var17 = 0;
                for (let var18 = 0; var18 < var15[var16].length; var18++) {
                    var17 += arg0.method_70();
                    var15[var16][var18] = var17;
                }
            }
            var6 = new Array<number[]>(256);
            for (let var19 = 0; var19 < 256; var19++) {
                var6[var19] = new Array<number>(256);
                if ((var19 as number | string) === ' ' || (var19 as number | string) === '\xA0') {
                    continue;
                }
                for (let var20 = 0; var20 < 256; var20++) {
                    if ((var20 as number | string) === ' ' || (var20 as number | string) === '\xA0') {
                        continue;
                    }
                    var6[var19][var20] = class_54.#method_4586(var11, var15, var8, var3, var7, var19, var20);
                }
            }
            var5 = var8[32] + var7[32];
        } else {
            var5 = arg0.g1();
        }
        const var21 = arg0.g1();
        const var22 = arg0.g1();
        const var23 = arg0.g1();
        const var24 = arg0.g1();
        return new class_113({
            field_3149: var3,
            field_3155: var6,
            field_3150: var5,
            field_3151: var23,
            field_3152: var24,
            field_3153: var21,
            field_3154: var22
        });
    }

    // 780 obf: bootstrap.bmk.d
    static #method_4586(
        arg0: number[][],
        arg1: number[][],
        arg2: number[],
        arg3: number[],
        arg4: number[],
        arg5: number,
        arg6: number
    ): number {
        const var1 = arg2[arg5];
        const var2 = var1 + arg4[arg5];
        const var3 = arg2[arg6];
        const var4 = var3 + arg4[arg6];
        let var5 = var1;
        if (var3 > var1) {
            var5 = var3;
        }
        let var6 = var2;
        if (var4 < var2) {
            var6 = var4;
        }
        let var7 = arg3[arg5] & 255;
        if ((arg3[arg6] & 255) < var7) {
            var7 = arg3[arg6] & 255;
        }
        const var8 = arg1[arg5];
        const var9 = arg0[arg6];
        let var10 = var5 - var1;
        let var11 = var5 - var3;
        for (let var12 = var5; var12 < var6; var12++) {
            const var13 = var8[var10++] + var9[(globalThis as typeof globalThis & { lOff: number }).lOff++];
            if (var13 < var7) {
                var7 = var13;
            }
        }
        return -var7;
    }
}
