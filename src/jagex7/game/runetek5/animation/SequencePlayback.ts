import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 780 obf: bootstrap.uu
export interface SequencePlayback {
    // 780 obf: bootstrap.uu._utw
    method_1440: () => boolean;

    // 780 obf: bootstrap.uu._hu
    method_1139: () => boolean;

    // 780 obf: bootstrap.uu._bku
    method_1441: () => number;

    // 780 obf: bootstrap.uu._bkv
    method_1442: (arg0: number) => void;

    // 780 obf: bootstrap.uu._uty
    method_1248: () => boolean;

    // 780 obf: bootstrap.uu._uua
    method_1249: () => number;

    // 780 obf: bootstrap.uu._uub
    method_1251: () => number;

    // 780 obf: bootstrap.uu._bkr
    method_179: (arg0: number, arg1?: number) => void;

    // 780 obf: bootstrap.uu._bks
    method_1443: () => void;

    // 780 obf: bootstrap.uu._uuc
    method_1444: (arg0: number) => void;

    // 780 obf: bootstrap.uu._jl
    method_60: (arg0: number) => undefined;

    // 780 obf: bootstrap.uu._uuh
    method_1250: () => number;
}

// 780 obf: bootstrap.uu.a
// 780 obf: bootstrap.uu
export const SequencePlayback = (arg0: {
    // 780 obf: bootstrap._bkk
    field_1418: number[];
    // 780 obf: bootstrap._ic
    field_1419: number;
    // 780 obf: bootstrap._hm
    field_1420: number;
    // 780 obf: bootstrap._bkm
    field_1421: number;
    // 780 obf: bootstrap._bjj
    field_1422: boolean;
    // 780 obf: bootstrap._bko
    field_1423: number;
    // 780 obf: bootstrap._bkp
    field_1424: number;
    // 780 obf: bootstrap._bjl
    field_1425: boolean;
}) => {
    let var1: number[] | null = null;
    let var2 = AnimationConstants.field_485;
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

    if (arg0.field_1418 === undefined || arg0.field_1419 === undefined || arg0.field_1420 === undefined || arg0.field_1421 === undefined || arg0.field_1422 === undefined || arg0.field_1423 === undefined || arg0.field_1424 === undefined || arg0.field_1425 === undefined) {
        throw new Error('1466 ');
    }
    var1 = arg0.field_1418;
    var2 = arg0.field_1419;
    var8 = arg0.field_1420;
    var11 = arg0.field_1421;
    var10 = var11;
    var3 = arg0.field_1423;
    var6 = arg0.field_1424;
    var4 = arg0.field_1425;
    if (arg0.field_1422) {
        var12 = Math.floor(Math.random() * var1.length);
        var10 -= Math.floor(Math.random() * var1[var12]);
    } else {
        var12 = 0;
    }
    var13 = var12 + 1;
    if (var13 >= var1.length) {
        var13 = var12;
    }

    const method_7542 = (): void => {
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
        // 780 obf: bootstrap.uu._utw
        method_1440(): boolean {
            return var4;
        },

        // 780 obf: bootstrap.uu._hu
        method_1139(): boolean {
            return var7;
        },

        // 780 obf: bootstrap.uu._bku
        method_1441(): number {
            return var8;
        },

        // 780 obf: bootstrap.uu._bkv
        method_1442(arg0: number): void {
            var8 = arg0;
        },

        // 780 obf: bootstrap.uu._uty
        method_1248(): boolean {
            return var8 !== 0;
        },

        // 780 obf: bootstrap.uu._uua
        method_1249(): number {
            return var12;
        },

        // 780 obf: bootstrap.uu._uub
        method_1251(): number {
            return var13;
        },

        // 780 obf: bootstrap.uu._bkr
        method_179(arg0: number, arg1?: number): void {
            var12 = 0;
            var13 = var1.length > 1 ? 1 : 0;
            var10 = arg0;
            var5 = 0;
            var7 = false;
            var8 = arg1 ?? 0;
        },

        // 780 obf: bootstrap.uu._bks
        method_1443(): void {
            var5 = 0;
        },

        // 780 obf: bootstrap.uu._uuc
        method_1444(arg0: number): void {
            var8 = arg0 - var10;
        },

        // 780 obf: bootstrap.uu._jl
        method_60(arg0: number) {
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
                    if (var2 === AnimationConstants.field_485) {
                        var5 += Math.floor(var1_2 / var3_2);
                    }
                    var1_2 %= var3_2;
                }
                method_7542();
            }
            while (var1_2 > var1[var12]) {
                var1_2 -= var1[var12];
                var12++;
                if (var12 >= var1.length) {
                    if (var3 !== -1 && var2 !== AnimationConstants.field_487) {
                        var12 -= var3;
                        if (var2 === AnimationConstants.field_485) {
                            var5++;
                        }
                    }
                    if (var5 >= var6 || var12 < 0 || var12 >= var1.length) {
                        var7 = true;
                        return;
                    }
                }
                method_7542();
            }
            var10 = var11 - var1_2;
        },

        // 780 obf: bootstrap.uu._uuh
        method_1250(): number {
            return var11 - var10;
        }
    };
    return var15;
};
