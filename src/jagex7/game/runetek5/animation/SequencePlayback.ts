import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 858 obf: bootstrap.boe
export interface SequencePlayback {
    // 858 obf: bootstrap.boe._wji
    method_1204: () => boolean;

    // 858 obf: bootstrap.boe._hu
    method_587: () => boolean;

    // 858 obf: bootstrap.boe._blp
    method_1205: () => number;

    // 858 obf: bootstrap.boe._blq
    method_1206: (arg0: number) => void;

    // 858 obf: bootstrap.boe._wjj
    method_588: () => boolean;

    // 858 obf: bootstrap.boe._wjl
    method_589: () => number;

    // 858 obf: bootstrap.boe._wjn
    method_591: () => number;

    // 858 obf: bootstrap.boe._bff
    reset: (arg0: number, arg1?: number) => void;

    // 858 obf: bootstrap.boe._bln
    method_1207: () => void;

    // 858 obf: bootstrap.boe._wjp
    method_1208: (arg0: number) => void;

    // 858 obf: bootstrap.boe._jp
    update: (arg0: number) => undefined;

    // 858 obf: bootstrap.boe._wju
    method_590: () => number;
}

// 858 obf: bootstrap.boe.a
// 858 obf: bootstrap.boe
export const SequencePlayback = (arg0: {
    // 858 obf: bootstrap._blg
    field_1157: number[];
    // 858 obf: bootstrap._ic
    field_1158: number;
    // 858 obf: bootstrap._hm
    field_1159: number;
    // 858 obf: bootstrap._bli
    field_1160: number;
    // 858 obf: bootstrap._bke
    field_1161: boolean;
    // 858 obf: bootstrap._blk
    field_1162: number;
    // 858 obf: bootstrap._bll
    field_1163: number;
    // 858 obf: bootstrap._bkf
    field_1164: boolean;
}) => {
    let var1: number[] | null = null;
    let var2 = AnimationConstants.field_275;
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

    if (arg0.field_1157 === undefined || arg0.field_1158 === undefined || arg0.field_1159 === undefined || arg0.field_1160 === undefined || arg0.field_1161 === undefined || arg0.field_1162 === undefined || arg0.field_1163 === undefined || arg0.field_1164 === undefined) {
        throw new Error('1754 ');
    }
    var1 = arg0.field_1157;
    var2 = arg0.field_1158;
    var8 = arg0.field_1159;
    var11 = arg0.field_1160;
    var10 = var11;
    var3 = arg0.field_1162;
    var6 = arg0.field_1163;
    var4 = arg0.field_1164;
    if (arg0.field_1161) {
        var12 = Math.floor(Math.random() * var1.length);
        var10 -= Math.floor(Math.random() * var1[var12]);
    } else {
        var12 = 0;
    }
    var13 = var12 + 1;
    if (var13 >= var1.length) {
        var13 = var12;
    }

    const method_6542 = (): void => {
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
        // 858 obf: bootstrap.boe._wji
        method_1204(): boolean {
            return var4;
        },

        // 858 obf: bootstrap.boe._hu
        method_587(): boolean {
            return var7;
        },

        // 858 obf: bootstrap.boe._blp
        method_1205(): number {
            return var8;
        },

        // 858 obf: bootstrap.boe._blq
        method_1206(arg0: number): void {
            var8 = arg0;
        },

        // 858 obf: bootstrap.boe._wjj
        method_588(): boolean {
            return var8 !== 0;
        },

        // 858 obf: bootstrap.boe._wjl
        method_589(): number {
            return var12;
        },

        // 858 obf: bootstrap.boe._wjn
        method_591(): number {
            return var13;
        },

        // 858 obf: bootstrap.boe._bff
        reset(arg0: number, arg1?: number): void {
            var12 = 0;
            var13 = var1.length > 1 ? 1 : 0;
            var10 = arg0;
            var5 = 0;
            var7 = false;
            var8 = arg1 ?? 0;
        },

        // 858 obf: bootstrap.boe._bln
        method_1207(): void {
            var5 = 0;
        },

        // 858 obf: bootstrap.boe._wjp
        method_1208(arg0: number): void {
            var8 = arg0 - var10;
        },

        // 858 obf: bootstrap.boe._jp
        update(arg0: number) {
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
                    if (var2 === AnimationConstants.field_275) {
                        var5 += Math.floor(var1_2 / var3_2);
                    }
                    var1_2 %= var3_2;
                }
                method_6542();
            }
            while (var1_2 > var1[var12]) {
                var1_2 -= var1[var12];
                var12++;
                if (var12 >= var1.length) {
                    if (var3 !== -1 && var2 !== AnimationConstants.field_277) {
                        var12 -= var3;
                        if (var2 === AnimationConstants.field_275) {
                            var5++;
                        }
                    }
                    if (var5 >= var6 || var12 < 0 || var12 >= var1.length) {
                        var7 = true;
                        return;
                    }
                }
                method_6542();
            }
            var10 = var11 - var1_2;
        },

        // 858 obf: bootstrap.boe._wju
        method_590(): number {
            return var11 - var10;
        }
    };
    return var15;
};
