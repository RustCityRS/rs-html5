import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 783 obf: bootstrap.gq
export interface SequencePlayback {
    // 783 obf: bootstrap.gq._uuw
    method_1944: () => boolean;

    // 783 obf: bootstrap.gq._hy
    method_1350: () => boolean;

    // 783 obf: bootstrap.gq._bkl
    method_1945: () => number;

    // 783 obf: bootstrap.gq._bkm
    method_1946: (arg0: number) => void;

    // 783 obf: bootstrap.gq._uuy
    method_1523: () => boolean;

    // 783 obf: bootstrap.gq._uuz
    method_1524: () => number;

    // 783 obf: bootstrap.gq._uva
    method_1526: () => number;

    // 783 obf: bootstrap.gq._bki
    method_388: (arg0: number, arg1?: number) => void;

    // 783 obf: bootstrap.gq._bkk
    method_1947: () => void;

    // 783 obf: bootstrap.gq._uvc
    method_1948: (arg0: number) => void;

    // 783 obf: bootstrap.gq._jq
    method_1497: (arg0: number) => undefined;

    // 783 obf: bootstrap.gq._uvh
    method_1525: () => number;
}

// 783 obf: bootstrap.gq.a
// 783 obf: bootstrap.gq
export const SequencePlayback = (arg0: {
    // 783 obf: bootstrap._bka
    field_2258: number[];
    // 783 obf: bootstrap._ih
    field_2259: number;
    // 783 obf: bootstrap._hs
    field_2260: number;
    // 783 obf: bootstrap._bkc
    field_2261: number;
    // 783 obf: bootstrap._bix
    field_2262: boolean;
    // 783 obf: bootstrap._bkd
    field_2263: number;
    // 783 obf: bootstrap._bkf
    field_2264: number;
    // 783 obf: bootstrap._biz
    field_2265: boolean;
}) => {
    let var1: number[] | null = null;
    let var2 = AnimationConstants.field_861;
    let var3 = 0;
    let var4 = false;

    let var5 = 0;
    let var6 = 0;
    let var7 = false;

    let var8 = 0;

    const var9 = -1;
    let var10 = 0;
    let var11 = 0;
    let var12: number;

    let var13: number;

    if (arg0.field_2258 === undefined || arg0.field_2259 === undefined || arg0.field_2260 === undefined || arg0.field_2261 === undefined || arg0.field_2262 === undefined || arg0.field_2263 === undefined || arg0.field_2264 === undefined || arg0.field_2265 === undefined) {
        throw new Error('1751 ');
    }
    var1 = arg0.field_2258;
    var2 = arg0.field_2259;
    var8 = arg0.field_2260;
    var11 = arg0.field_2261;
    var10 = var11;
    var3 = arg0.field_2263;
    var6 = arg0.field_2264;
    var4 = arg0.field_2265;
    if (arg0.field_2262) {
        var12 = Math.floor(Math.random() * var1.length);
        var10 -= Math.floor(Math.random() * var1[var12]);
    } else {
        var12 = 0;
    }
    var13 = var12 + 1;
    if (var13 >= var1.length) {
        var13 = var12;
    }

    const method_7577 = (): void => {
        var13 = var12 + 1;
        if (var13 >= var1.length) {
            if (var3 === -1 && var4) {
                var13 = 0;
            } else {
                var13 -= var3;
            }
            if (var13 < 0 || var13 >= var1.length) {
                var13 = var12;
            }
        }
    };
    const var15: SequencePlayback = {
        // 783 obf: bootstrap.gq._uuw
        method_1944(): boolean {
            return var4;
        },

        // 783 obf: bootstrap.gq._hy
        method_1350(): boolean {
            return var7;
        },

        // 783 obf: bootstrap.gq._bkl
        method_1945(): number {
            return var8;
        },

        // 783 obf: bootstrap.gq._bkm
        method_1946(arg0: number): void {
            var8 = arg0;
        },

        // 783 obf: bootstrap.gq._uuy
        method_1523(): boolean {
            return var8 !== 0;
        },

        // 783 obf: bootstrap.gq._uuz
        method_1524(): number {
            return var12;
        },

        // 783 obf: bootstrap.gq._uva
        method_1526(): number {
            return var13;
        },

        // 783 obf: bootstrap.gq._bki
        method_388(arg0: number, arg1?: number): void {
            var12 = 0;
            var13 = var1.length > 1 ? 1 : 0;
            var10 = arg0;
            var5 = 0;
            var7 = false;
            var8 = arg1 ?? 0;
        },

        // 783 obf: bootstrap.gq._bkk
        method_1947(): void {
            var5 = 0;
        },

        // 783 obf: bootstrap.gq._uvc
        method_1948(arg0: number): void {
            var8 = arg0 - var10;
        },

        // 783 obf: bootstrap.gq._jq
        method_1497(arg0: number) {
            if (arg0 === var11) {
                return;
            }
            if (var7) {
                return;
            }
            var11 = arg0;
            let var1_2 = var11 - var10;
            if (var8 > 0) {
                if (var8 >= var1_2) {
                    var8 -= var1_2;
                    var10 = var11;
                    return;
                }
                var1_2 -= var8;
                var8 = 0;
            }
            if (var1_2 > 100 && var3 > 0) {
                const var2_2 = var1.length - var3;
                while (var12 < var2_2 && var1_2 > var1[var12]) {
                    var1_2 -= var1[var12];
                    var12++;
                }
                if (var12 >= var2_2) {
                    let var3_2 = 0;
                    for (let var4 = var2_2; var4 < var1.length; var4++) {
                        var3_2 += var1[var4];
                    }
                    if (var2 === AnimationConstants.field_861) {
                        var5 += Math.floor(var1_2 / var3_2);
                    }
                    var1_2 %= var3_2;
                }
                method_7577();
            }
            while (var1_2 > var1[var12]) {
                var1_2 -= var1[var12];
                var12++;
                if (var12 >= var1.length) {
                    if (var3 !== -1 && var2 !== AnimationConstants.field_863) {
                        var12 -= var3;
                        if (var2 === AnimationConstants.field_861) {
                            var5++;
                        }
                    }
                    if (var5 >= var6 || var12 < 0 || var12 >= var1.length) {
                        var7 = true;
                        return;
                    }
                }
                method_7577();
            }
            var10 = var11 - var1_2;
        },

        // 783 obf: bootstrap.gq._uvh
        method_1525(): number {
            return var11 - var10;
        }
    };
    return var15;
};
