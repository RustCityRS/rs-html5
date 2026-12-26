import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 789 obf: bootstrap.boq
export interface SequencePlayback {
    // 789 obf: bootstrap.boq._vhk
    method_1507: () => boolean;

    // 789 obf: bootstrap.boq._ia
    method_1237: () => boolean;

    // 789 obf: bootstrap.boq._bkk
    method_1508: () => number;

    // 789 obf: bootstrap.boq._bkl
    method_1509: (arg0: number) => void;

    // 789 obf: bootstrap.boq._vhl
    method_1250: () => boolean;

    // 789 obf: bootstrap.boq._vhm
    method_1251: () => number;

    // 789 obf: bootstrap.boq._vhn
    method_1253: () => number;

    // 789 obf: bootstrap.boq._bkh
    method_444: (arg0: number, arg1?: number) => void;

    // 789 obf: bootstrap.boq._bkj
    method_1510: () => void;

    // 789 obf: bootstrap.boq._vho
    method_1511: (arg0: number) => void;

    // 789 obf: bootstrap.boq._jw
    method_1512: (arg0: number) => undefined;

    // 789 obf: bootstrap.boq._vhu
    method_1252: () => number;
}

// 789 obf: bootstrap.boq.a
// 789 obf: bootstrap.boq
export const SequencePlayback = (arg0: {
    // 789 obf: bootstrap._bjz
    field_1526: number[];
    // 789 obf: bootstrap._ik
    field_1527: number;
    // 789 obf: bootstrap._hs
    field_1528: number;
    // 789 obf: bootstrap._bkb
    field_1529: number;
    // 789 obf: bootstrap._bir
    field_1530: boolean;
    // 789 obf: bootstrap._bkd
    field_1531: number;
    // 789 obf: bootstrap._bke
    field_1532: number;
    // 789 obf: bootstrap._biv
    field_1533: boolean;
}) => {
    let var1: number[] | null = null;
    let var2 = AnimationConstants.field_644;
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

    if (arg0.field_1526 === undefined || arg0.field_1527 === undefined || arg0.field_1528 === undefined || arg0.field_1529 === undefined || arg0.field_1530 === undefined || arg0.field_1531 === undefined || arg0.field_1532 === undefined || arg0.field_1533 === undefined) {
        throw new Error('1292 ');
    }
    var1 = arg0.field_1526;
    var2 = arg0.field_1527;
    var8 = arg0.field_1528;
    var11 = arg0.field_1529;
    var10 = var11;
    var3 = arg0.field_1531;
    var6 = arg0.field_1532;
    var4 = arg0.field_1533;
    if (arg0.field_1530) {
        var12 = Math.floor(Math.random() * var1.length);
        var10 -= Math.floor(Math.random() * var1[var12]);
    } else {
        var12 = 0;
    }
    var13 = var12 + 1;
    if (var13 >= var1.length) {
        var13 = var12;
    }

    const method_7660 = (): void => {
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
        // 789 obf: bootstrap.boq._vhk
        method_1507(): boolean {
            return var4;
        },

        // 789 obf: bootstrap.boq._ia
        method_1237(): boolean {
            return var7;
        },

        // 789 obf: bootstrap.boq._bkk
        method_1508(): number {
            return var8;
        },

        // 789 obf: bootstrap.boq._bkl
        method_1509(arg0: number): void {
            var8 = arg0;
        },

        // 789 obf: bootstrap.boq._vhl
        method_1250(): boolean {
            return var8 !== 0;
        },

        // 789 obf: bootstrap.boq._vhm
        method_1251(): number {
            return var12;
        },

        // 789 obf: bootstrap.boq._vhn
        method_1253(): number {
            return var13;
        },

        // 789 obf: bootstrap.boq._bkh
        method_444(arg0: number, arg1?: number): void {
            var12 = 0;
            var13 = var1.length > 1 ? 1 : 0;
            var10 = arg0;
            var5 = 0;
            var7 = false;
            var8 = arg1 ?? 0;
        },

        // 789 obf: bootstrap.boq._bkj
        method_1510(): void {
            var5 = 0;
        },

        // 789 obf: bootstrap.boq._vho
        method_1511(arg0: number): void {
            var8 = arg0 - var10;
        },

        // 789 obf: bootstrap.boq._jw
        method_1512(arg0: number) {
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
                    if (var2 === AnimationConstants.field_644) {
                        var5 += Math.floor(var1_2 / var3_2);
                    }
                    var1_2 %= var3_2;
                }
                method_7660();
            }
            while (var1_2 > var1[var12]) {
                var1_2 -= var1[var12];
                var12++;
                if (var12 >= var1.length) {
                    if (var3 !== -1 && var2 !== AnimationConstants.field_646) {
                        var12 -= var3;
                        if (var2 === AnimationConstants.field_644) {
                            var5++;
                        }
                    }
                    if (var5 >= var6 || var12 < 0 || var12 >= var1.length) {
                        var7 = true;
                        return;
                    }
                }
                method_7660();
            }
            var10 = var11 - var1_2;
        },

        // 789 obf: bootstrap.boq._vhu
        method_1252(): number {
            return var11 - var10;
        }
    };
    return var15;
};
